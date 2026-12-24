"""Run from the repo root: python3 -B -m unittest discover -s test -p '*_test.py'."""
import contextlib
import io
import json
import subprocess
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

from scripts import history as h


def release(digit):
    ref = h.LEGACY.split(":")[0] + ":" + digit * 64
    pod = {"containers": [{"name": "app", "image": ref}],
           "initContainers": [{"name": "migrate", "image": ref}]}
    return {"Deployment": {"replicas": 1, "template": {"spec": pod}},
            "Service": {"clusterIP": "10.0.0.1", "type": "ClusterIP", "selector": {"app": "sticker-xi"},
                        "ports": [{"port": 8787, "targetPort": "http"}]}}


class RollbackTests(unittest.TestCase):
    def setUp(self):
        stack = contextlib.ExitStack()
        self.addCleanup(stack.close)
        stack.enter_context(contextlib.redirect_stdout(io.StringIO()))
        root = Path(stack.enter_context(tempfile.TemporaryDirectory()))
        stack.enter_context(patch.multiple(h, ROOT=root, HISTORY=root / "history"))
        for name in ("kube", "pg", "release", "identity", "schema", "version", "restore_copy", "swap"):
            stack.enter_context(patch.object(h, name))
        self.current, self.previous = release("2"), release("1")
        h.release.return_value = self.current
        h.version.return_value = "1.0.7"
        h.identity.return_value = "volume"
        h.schema.return_value = {"migrations": [], "ddl": "same"}
        self.record()

    def record(self):
        h.release.return_value = self.previous
        target = {"version": "1.0.7", "image": h.image(self.current)}
        h.snapshot(self.previous, "1.0.6", target, "volume", h.schema())
        h.release.return_value = self.current
        h.pg.reset_mock()

    def test_check_does_not_apply_or_restore(self):
        h.rollback(["--check"])
        h.rollback(["1.0.6", "--restore-db", "--check"])
        for call in h.kube.call_args_list:
            self.assertIn("--dry-run=server", call.args)
        h.restore_copy.assert_not_called()
        h.swap.assert_not_called()
        self.assertEqual(len(list(h.HISTORY.iterdir())), 1)

    def test_previous_release_pins_both_containers_and_preserves_db(self):
        def apply(*args, **kw):
            if args[:2] == ("apply", "-f"):
                items = json.loads(kw["input"])["items"]
                h.release.return_value = {item["kind"]: item["spec"] for item in items}
                self.assertNotIn("clusterIP", h.release.return_value["Service"])
                h.release.return_value["Service"]["clusterIP"] = "10.0.0.1"
                h.version.return_value = "1.0.6"
        h.kube.side_effect = apply
        h.rollback([])
        self.assertEqual(h.release(), self.previous)
        h.swap.assert_not_called()
        self.assertEqual(len(list(h.records("volume"))), 2)

    def test_schema_or_migration_drift_blocks_default(self):
        for state in ({"migrations": ["new"], "ddl": "same"}, {"migrations": [], "ddl": "different"}):
            h.schema.return_value = state
            with self.assertRaisesRegex(ValueError, "schema differs"):
                h.rollback([])
        h.pg.assert_not_called()
        h.swap.assert_not_called()

    def test_wrong_version_volume_and_stale_history(self):
        for version in ("1.0.7", "1.0.8"):
            with self.assertRaisesRegex(ValueError, "No matching"):
                h.rollback([version])
        h.release.return_value = release("3")
        with self.assertRaisesRegex(ValueError, "No matching"):
            h.rollback([])
        h.identity.return_value = "another"
        with self.assertRaisesRegex(ValueError, "No matching"):
            h.rollback(["1.0.6"])
        h.kube.assert_not_called()

    def test_interactive_confirmation_and_checksum_required(self):
        with patch.object(h.sys.stdin, "isatty", return_value=True), patch("builtins.input", return_value="yes"):
            with self.assertRaisesRegex(ValueError, "cancelled"):
                h.rollback(["1.0.6", "--restore-db"])
        next(h.ROOT.glob("*.dump")).write_bytes(b"corrupt")
        with self.assertRaisesRegex(ValueError, "checksum"):
            h.rollback(["1.0.6", "--restore-db"])
        h.restore_copy.assert_not_called()
        h.swap.assert_not_called()

    def test_safety_backup_failure_restarts_current_release_without_swap(self):
        h.kube.return_value = b""
        h.pg.side_effect = [b"", subprocess.CalledProcessError(1, "pg_dump")]
        with patch.object(h.sys.stdin, "isatty", return_value=True), \
                patch("builtins.input", return_value="RESTORE stickerxi 1.0.6"):
            with self.assertRaises(subprocess.CalledProcessError):
                h.rollback(["1.0.6", "--restore-db"])
        h.kube.assert_called_with("scale", h.DEPLOY, "--replicas=1")
        h.swap.assert_not_called()
