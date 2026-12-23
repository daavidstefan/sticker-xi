#!/usr/bin/env bash
# Sourced by the two operator scripts. Passwords never go into Git or argv.
prepare_migrator() {
  local ns=$1 password secret exists
  secret=$(kubectl -n "$ns" get secret stickerxi-migrations --ignore-not-found -o name)
  exists=$(kubectl -n "$ns" exec postgres-0 -- psql -XAt -U postgres -d stickerxi \
    -c "SELECT EXISTS(SELECT FROM pg_roles WHERE rolname='sticker_migrator')")
  if [[ $exists == t ]]; then
    [[ -n $secret ]] || { echo 'Missing migration secret for existing role.' >&2; return 1; }
    return 0
  fi
  [[ $exists == f ]] || return 1
  if [[ -z $secret ]]; then
    password=$(openssl rand -hex 32)
    kubectl -n "$ns" create secret generic stickerxi-migrations --from-file=password=<(printf %s "$password")
  fi
  password=$(kubectl -n "$ns" get secret stickerxi-migrations -o jsonpath='{.data.password}' | base64 -d)
  [[ $password =~ ^[0-9a-f]{64}$ ]] || { echo "Invalid migration secret" >&2; return 1; }
  { printf '%s\n' "$password"; cat db/migrator.sql; } |
    kubectl -n "$ns" exec -i postgres-0 -- sh -ec '
      read -r MIGRATION_PASSWORD
      export MIGRATION_PASSWORD
      exec psql -X -v ON_ERROR_STOP=1 -U postgres -d stickerxi'
}
