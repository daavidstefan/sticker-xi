#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
source scripts/database-role.sh
ns=stickerxi-stg
argo_ns=${1:?Usage: bash scripts/setup-staging.sh ARGO_SERVICE_ACCOUNT_NAMESPACE}
[[ $argo_ns =~ ^[a-z0-9][a-z0-9-]*$ ]] || exit 1
kubectl -n "$argo_ns" get serviceaccount argocd-deployer
dir=/var/lib/stickerxi-stg/postgres
node=$(kubectl get pv stickerxi-postgres -o jsonpath='{.spec.nodeAffinity.required.nodeSelectorTerms[0].matchExpressions[0].values[0]}')
[[ "$node" == "$(hostname -s)" ]] || { echo 'Run on the PostgreSQL node.' >&2; exit 1; }
kubectl -n stickerxi get pvc postgres-data
if ! sudo test -e "$dir"; then
  sudo install -d -m 0700 -o 999 -g 999 "$dir"
fi
[[ $(sudo realpath "$dir") == "$dir" ]] || exit 1
[[ $(kubectl get pv stickerxi-postgres -o jsonpath='{.spec.local.path}') == /var/lib/stickerxi/postgres ]]
if sudo test "$dir" -ef /var/lib/stickerxi/postgres; then echo 'Shared storage detected.' >&2; exit 1; fi
kubectl create namespace "$ns" --dry-run=client -o yaml | kubectl apply -f -
bash deploy/render.sh "$node" storage | sed 's/stickerxi/stickerxi-stg/g' | kubectl apply -f -
kubectl -n "$ns" wait --for=jsonpath='{.status.phase}'=Bound pvc/postgres-data --timeout=60s
[[ $(kubectl -n "$ns" get pvc postgres-data -o jsonpath='{.spec.volumeName}') == stickerxi-stg-postgres ]]
[[ $(kubectl get pv stickerxi-stg-postgres -o jsonpath='{.spec.local.path}') == "$dir" ]]
db_secret=$(kubectl -n "$ns" get secret stickerxi-db --ignore-not-found -o name)
if [[ -z $db_secret ]]; then
  if sudo test -e "$dir/pgdata/PG_VERSION"; then echo 'Existing database without credentials.' >&2; exit 1; fi
  admin=$(openssl rand -hex 32)
  app=$(openssl rand -hex 32)
  kubectl -n "$ns" create secret generic stickerxi-db \
    --from-file=admin-password=<(printf %s "$admin") \
    --from-file=app-password=<(printf %s "$app")
  unset admin app
fi
kubectl -n "$ns" create configmap postgres-init \
  --from-file=01-schema.sql=db/schema.sql --from-file=02-permissions.sql=db/permissions.sql \
  --dry-run=client -o yaml | kubectl apply -f -
kubectl -n "$ns" apply -f deploy/postgres.yaml
kubectl -n "$ns" rollout status statefulset/postgres --timeout=180s
prepare_migrator "$ns"
sed "s/replace-with-sa-namespace/$argo_ns/g" deploy/staging-rbac.yaml | kubectl -n "$ns" apply -f -
kubectl -n "$ns" get pods,pvc
