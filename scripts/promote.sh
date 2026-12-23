#!/usr/bin/env bash
# Run on the production node. Only the image reference crosses environments.
set -euo pipefail
umask 077
cd "$(dirname "$0")/.."
source scripts/database-role.sh
stg=stickerxi-stg
prod=stickerxi
backup_dir=${STICKERXI_BACKUP_DIR:-"$HOME/.local/share/stickerxi/backups"}
[[ $# -eq 0 || ( $# -eq 1 && ( $1 == --check || $1 =~ ^[0-9]+\.[0-9]+\.[0-9]+$ ) ) ]] || { echo 'Usage: bash scripts/promote.sh [--check|X.Y.Z]' >&2; exit 2; }
fail() { echo "$*" >&2; exit 1; }

image() {
  kubectl -n "$1" get deployment sticker-xi -o jsonpath='{.spec.template.spec.containers[?(@.name=="app")].image}'
}
probe() {
  local ip
  ip=$(kubectl -n "$1" get service sticker-xi -o jsonpath='{.spec.clusterIP}')
  curl -fsS --max-time 8 "http://$ip:8787/$2"
}
check_stage() {
  kubectl -n "$stg" rollout status deployment/sticker-xi --timeout=30s
  [[ $(image "$stg") == "$candidate" ]] || fail 'Staging changed. Test again.'
  [[ $(kubectl -n "$stg" get deployment sticker-xi -o jsonpath='{.spec.template.spec.initContainers[0].image}') == "$candidate" ]] || fail 'Migration image mismatch.'
  probe "$stg" readyz >/dev/null
}

exec 9<scripts/promote.sh
flock -n 9 || fail 'Another promotion is in progress.'
candidate=$(image "$stg")
[[ $candidate =~ ^ghcr\.io/daavidstefan/sticker-xi@sha256:[0-9a-f]{64}$ ]] || fail 'Expected a pinned Sticker XI image.'
check_stage
stage_version=$(probe "$stg" api/version)
version_pattern='^\{"version":"([0-9]+\.[0-9]+\.[0-9]+)","staging":true\}$'
[[ $stage_version =~ $version_pattern ]] || fail 'Wrong staging environment or version.'
version=${BASH_REMATCH[1]}
[[ $# -eq 0 || $1 == --check || $1 == "$version" ]] || fail "Staging is now $version. Test again."
current=$(image "$prod")
printf 'Staging: %s\nTarget: %s\nCurrent: %s\n' "$stage_version" "$candidate" "$current"
if [[ $candidate == "$current" ]]; then
  kubectl -n "$prod" rollout status deployment/sticker-xi --timeout=60s
  probe "$prod" readyz >/dev/null
  echo 'Production is already up to date.'
  exit 0
fi
[[ $(kubectl -n "$prod" get pvc postgres-data -o jsonpath='{.spec.volumeName}') == stickerxi-postgres ]] || fail 'Unexpected production volume.'
[[ $(kubectl -n "$stg" get pvc postgres-data -o jsonpath='{.spec.volumeName}') == stickerxi-stg-postgres ]] || fail 'Unexpected staging volume.'
work=$(mktemp -d)
trap 'rm -f "$work/app.yaml"; rmdir "$work"' EXIT
# Use the versioned manifest, never import live objects or secrets from staging.
cp deploy/staging/app.yaml "$work/app.yaml"
if [[ $(grep -Fxc "          image: $candidate" "$work/app.yaml") != 2 ]]; then
  git fetch --quiet origin main
  git show FETCH_HEAD:deploy/staging/app.yaml > "$work/app.yaml"
fi
[[ $(grep -Fxc "          image: $candidate" "$work/app.yaml") == 2 ]] || fail 'Staging does not match Git. Check Argo CD.'
resources=$(kubectl -n "$prod" apply --dry-run=server -f "$work/app.yaml" -o name)
[[ $resources == $'service/sticker-xi\ndeployment.apps/sticker-xi' ]] || fail 'Unexpected resources or invalid manifest.'
if [[ ${1:-} == --check ]]; then echo 'Checks passed. No changes applied.'; exit 0; fi

mkdir -p "$backup_dir"
tmp_backup=$(mktemp "$backup_dir/$(date -u +%Y%m%dT%H%M%SZ)-XXXXXX.partial")
kubectl -n "$prod" exec postgres-0 -- pg_dump -U postgres -d stickerxi -Fc > "$tmp_backup"
kubectl -n "$prod" exec -i postgres-0 -- pg_restore --list < "$tmp_backup" >/dev/null
backup=${tmp_backup%.partial}.dump
mv "$tmp_backup" "$backup"
echo "Production backup: $backup"
check_stage
[[ $(image "$prod") == "$current" ]] || fail 'Production changed during promotion.'
prepare_migrator "$prod"
kubectl -n "$prod" apply -f "$work/app.yaml"
kubectl -n "$prod" rollout status deployment/sticker-xi --timeout=180s
probe "$prod" readyz >/dev/null
[[ $(image "$prod") == "$candidate" ]] || fail 'Unexpected image after rollout.'
live=$(probe "$prod" api/version)
[[ $live == "${stage_version/true/false}" ]] || fail "Version mismatch: $live"
echo "Production ready: $live"
