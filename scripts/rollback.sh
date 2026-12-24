#!/usr/bin/env bash
# Share the promotion lock, including during an interactive restore.
set -euo pipefail
umask 077
cd "$(dirname "$0")/.."
exec 9<scripts/promote.sh
flock -n 9 || { echo 'Another release is in progress.' >&2; exit 1; }
exec python3 -I -B scripts/history.py rollback "$@"
