"""Local production recovery points. Invoked under the shared shell lock."""
import argparse
import hashlib
import json
import os
import re
import subprocess
import sys
import time
from datetime import datetime, timezone
from pathlib import Path
from uuid import uuid4

PROD = "stickerxi"
DEPLOY = "deployment/sticker-xi"
ROOT = Path(os.environ.get("STICKERXI_BACKUP_DIR") or Path.home() / ".local/share/stickerxi/backups")
HISTORY = ROOT / "history"
IMAGE = r"ghcr\.io/daavidstefan/sticker-xi@sha256:[a-f0-9]{64}"
VERSION = r"\d+\.\d+\.\d+"
LEGACY = "ghcr.io/daavidstefan/sticker-xi@sha256:ab6117f0a9b52b95c0f48a25e910a3a6e8dcdbfe4c1ded5b1221247bfaa4a6dc"


def require(condition, message):
    if not condition:
        raise ValueError(message)


def kube(*args, **kwargs):
    kwargs.setdefault("stdout", subprocess.PIPE)
    return subprocess.run(["kubectl", "-n", PROD, *args], check=True, **kwargs).stdout


def pg(*args, **kwargs):
    interactive = ["-i"] if "stdin" in kwargs else []
    return kube("exec", *interactive, "postgres-0", "--", *args, **kwargs)


def sql(statement, db=PROD):
    return pg("psql", "-XAt", "-v", "ON_ERROR_STOP=1", "-U", "postgres",
              "-d", db, "-c", statement).decode().strip()


def schema(db=PROD):
    rows = []
    if sql("SELECT to_regclass('public.schema_migrations') IS NOT NULL", db) == "t":
        rows = sql("SELECT name || ':' || checksum FROM public.schema_migrations ORDER BY name", db).splitlines()
    # The first promotion creates the ledger and changes table owners, not the album structure.
    ddl = pg("pg_dump", "-U", "postgres", "-d", db, "--schema-only", "--no-owner",
             "--no-privileges", "--exclude-table=public.schema_migrations")
    stable = b"\n".join(line for line in ddl.splitlines()
                        if not line.startswith((b"\\restrict ", b"\\unrestrict ", b"-- Dumped ")))
    return {"migrations": rows, "ddl": hashlib.sha256(stable).hexdigest()}


def identity():
    pvc = json.loads(kube("get", "pvc/postgres-data", "-o", "json"))
    require(pvc["spec"]["volumeName"] == "stickerxi-postgres" and pvc["status"]["phase"] == "Bound",
            "Unexpected production PVC.")
    return pvc["metadata"]["uid"]


def release():
    resources = json.loads(kube("get", "service/sticker-xi", DEPLOY, "-o", "json"))["items"]
    # Only declarative specs. Do not copy status, resource versions or Argo tracking annotations.
    return {item["kind"]: item["spec"] for item in resources}


def image(specs):
    pod = specs["Deployment"]["template"]["spec"]
    app, = pod["containers"]
    ref = app["image"]
    require(app["name"] == "app" and re.fullmatch(IMAGE, ref), "Unexpected application image.")
    init = pod.get("initContainers", [])
    if ref == LEGACY:
        require(not init, "Unexpected legacy init container.")
    else:
        require(len(init) == 1 and init[0]["name"] == "migrate" and init[0]["image"] == ref,
                "Migration image mismatch.")
    return ref


def version(specs):
    ip = specs["Service"]["clusterIP"]

    def get(path):
        return subprocess.check_output(["curl", "-fsS", "--noproxy", "*", "--max-time", "8",
                                        "--retry", "2", "--retry-connrefused",
                                        f"http://{ip}:8787/{path}"])

    get("readyz")
    if image(specs) == LEGACY:
        return "legacy"
    info = json.loads(get("api/version"))
    require(info["staging"] is False and re.fullmatch(VERSION, info["version"]),
            "Unexpected production version.")
    return info["version"]


def checksum(path):
    digest = hashlib.sha256()
    with path.open("rb") as stream:
        for chunk in iter(lambda: stream.read(1024 * 1024), b""):
            digest.update(chunk)
    return digest.hexdigest()


def snapshot(specs, source, target, uid, state):
    HISTORY.mkdir(parents=True, exist_ok=True, mode=0o700)
    stamp = datetime.now(timezone.utc).strftime("%Y%m%dT%H%M%S.%fZ")
    partial = ROOT / (stamp + ".partial")
    archive = ROOT / (stamp + ".dump")
    with partial.open("xb") as stream:
        pg("pg_dump", "-U", "postgres", "-d", PROD, "-Fc", stdout=stream)
    with partial.open("rb") as stream:
        pg("pg_restore", "--list", stdin=stream, stdout=subprocess.DEVNULL)
    require(identity() == uid and schema() == state and image(release()) == image(specs),
            "Production changed during backup. Aborting.")
    partial.replace(archive)
    entry = {"version": source, "image": image(specs), "specs": specs, "pvc": uid,
             "target": target, "schema": state, "sha256": checksum(archive)}
    path = HISTORY / (stamp + ".json")
    tmp = path.with_suffix(".partial")
    tmp.write_text(json.dumps(entry, indent=2) + "\n", encoding="utf-8")
    tmp.replace(path)
    print("Production backup:", archive, flush=True)


def source_version(specs):
    # A broken rollout must not block a corrective release. Keep a safety
    # backup but don't advertise an unhealthy revision as a rollback target.
    try:
        kube("rollout", "status", DEPLOY, "--timeout=5s")
        return version(specs)
    except (subprocess.CalledProcessError, ValueError, KeyError):
        print("Current release unverified. Taking a safety backup only.", file=sys.stderr)
        return None


def promote(current, candidate, number):
    uid = identity()
    specs = release()
    require(image(specs) == current and re.fullmatch(IMAGE, candidate) and re.fullmatch(VERSION, number),
            "Unexpected release or production changed.")
    snapshot(specs, source_version(specs), {"image": candidate, "version": number}, uid, schema())


def records(uid):
    for path in sorted(HISTORY.glob("*.json"), reverse=True):
        entry = json.loads(path.read_text(encoding="utf-8"))
        if entry["pvc"] == uid:
            yield path.stem, entry


def select(entries, current, requested):
    for stamp, item in entries:
        if not item["version"] or item["image"] == current:
            continue
        if requested and item["version"] != requested:
            continue
        if not requested and item["target"]["image"] != current:
            continue
        require(image(item["specs"]) == item["image"], "Invalid recovery point.")
        return stamp, item
    raise ValueError("No matching previous production release. See --list.")


def manifest(specs, live):
    require(specs["Service"]["clusterIP"] == live["Service"]["clusterIP"]
            and specs["Service"]["type"] == "ClusterIP"
            and specs["Deployment"]["replicas"] == 1, "Unexpected service or replica count.")
    # Keep IP allocation under Kubernetes control on this and future applies.
    service = {key: specs["Service"][key] for key in ("type", "selector", "ports")}
    return json.dumps({"apiVersion": "v1", "kind": "List", "items": [
        {"apiVersion": api, "kind": kind, "metadata": {"name": "sticker-xi", "namespace": PROD},
         "spec": spec} for kind, api, spec in [("Service", "v1", service),
                                              ("Deployment", "apps/v1", specs["Deployment"])]
    ]}).encode()


def restore_copy(archive, expected):
    db = "stickerxi_restore_" + uuid4().hex[:12]
    print("Restoring to isolated database:", db, flush=True)
    sql(f"CREATE DATABASE {db} TEMPLATE template0", "postgres")
    with archive.open("rb") as stream:
        pg("pg_restore", "-U", "postgres", "--single-transaction", "-d", db, stdin=stream)
    require(schema(db) == expected, "Restored schema mismatch. Production database unchanged.")
    sql("SET ROLE sticker_app; SELECT counts FROM albums LIMIT 0; SELECT owner_id FROM personal_album LIMIT 0", db)
    return db


def swap(db):
    old = "stickerxi_before_" + uuid4().hex[:12]
    print("Retaining previous database as", old, flush=True)
    sql(f"""BEGIN;
        SET LOCAL lock_timeout='10s';
        ALTER DATABASE stickerxi RENAME TO {old};
        ALTER DATABASE {old} ALLOW_CONNECTIONS false;
        ALTER DATABASE {db} RENAME TO stickerxi;
        COMMIT;""", "postgres")


def wait_for_shutdown():
    for _ in range(90):
        if not kube("get", "pods", "-l", "app=sticker-xi", "-o", "name").strip():
            return
        time.sleep(1)
    raise ValueError("Timed out waiting for the application pod to stop.")


def rollback(argv):
    parser = argparse.ArgumentParser(prog="bash scripts/rollback.sh", allow_abbrev=False)
    parser.add_argument("version", nargs="?", help="X.Y.Z or legacy")
    parser.add_argument("--list", action="store_true")
    parser.add_argument("--check", action="store_true")
    parser.add_argument("--restore-db", action="store_true")
    args = parser.parse_args(argv)
    if args.list and (args.version or args.check or args.restore_db):
        parser.error("--list must be used alone")
    if args.restore_db and not args.version:
        parser.error("--restore-db requires an explicit version")
    if args.version and not re.fullmatch(VERSION + "|legacy", args.version):
        parser.error("Expected X.Y.Z or legacy")

    uid = identity()
    specs = release()
    current = image(specs)
    entries = records(uid)
    print("Current production image:", current)
    if args.list:
        print("UTC | Production version -> target | Image | Migrations | Backup")
        for stamp, item in entries:
            print(stamp, (item["version"] or "unverified") + " -> " + item["target"]["version"],
                  item["image"], len(item["schema"]["migrations"]), ROOT / (stamp + ".dump"), sep=" | ")
        return

    stamp, item = select(entries, current, args.version)
    target = {"version": item["version"], "image": item["image"]}
    print("Rollback to:", target["version"], target["image"], "from", stamp)
    payload = manifest(item["specs"], specs)
    kube("apply", "--dry-run=server", "-f", "-", input=payload)
    state = schema()
    archive = ROOT / (stamp + ".dump")
    if args.restore_db:
        print("WARNING: production data will revert to", archive)
        require(checksum(archive) == item["sha256"], "Backup checksum mismatch.")
        with archive.open("rb") as stream:
            pg("pg_restore", "--list", stdin=stream, stdout=subprocess.DEVNULL)
    else:
        require(state == item["schema"],
                "Migration history or schema differs. Stopping without touching production.")
    if args.check:
        print("Checks passed. No changes applied.")
        return

    db = None
    if args.restore_db:
        phrase = "RESTORE stickerxi " + item["version"]
        require(sys.stdin.isatty() and input(f"Type '{phrase}' to continue: ") == phrase,
                "Restore cancelled. Interactive confirmation required.")
        db = restore_copy(archive, item["schema"])

    source = source_version(specs)
    require(identity() == uid and release() == specs and schema() == state,
            "Production changed. Check again.")
    if db:
        kube("scale", DEPLOY, "--current-replicas=1", "--replicas=0")
        try:
            wait_for_shutdown()
            snapshot(specs, source, target, uid, state)
        except (Exception, KeyboardInterrupt):
            if image(release()) == current:
                kube("scale", DEPLOY, "--replicas=1")
            raise
        # A lost connection during COMMIT leaves the outcome uncertain.
        # Never start the old app against an unverified database in that case.
        try:
            swap(db)
        except (Exception, KeyboardInterrupt):
            print("Check database names before resuming the scaled-down deployment.", file=sys.stderr)
            raise
    else:
        snapshot(specs, source, target, uid, state)

    kube("apply", "-f", "-", input=payload)
    kube("rollout", "status", DEPLOY, "--timeout=180s", stdout=None)
    live = release()
    require(image(live) == item["image"] and version(live) == item["version"],
            "Unexpected production release after rollback.")
    print("Production ready:", item["version"])


if __name__ == "__main__":
    os.umask(0o077)
    try:
        if sys.argv[1] == "promote":
            promote(*sys.argv[2:])
        elif sys.argv[1] == "rollback":
            rollback(sys.argv[2:])
        else:
            raise ValueError("Use promote.sh or rollback.sh")
    except (OSError, ValueError, KeyError, subprocess.CalledProcessError, EOFError) as error:
        sys.exit(f"Release stopped: {error}")
