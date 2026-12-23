#!/usr/bin/env bash
# Run in the management cluster, after scripts/setup-staging.sh on the target.
set -euo pipefail
cd "$(dirname "$0")/.."
argo() { kubectl -n argocd "$@"; }
cluster=${1:?Usage: bash scripts/argocd-staging.sh CLUSTER_SECRET}
server=$(argo get secret "$cluster" -o jsonpath='{.data.server}' | base64 -d)
[[ $server =~ ^https://[a-zA-Z0-9.:-]+$ ]]
namespaces=$(argo get secret "$cluster" -o jsonpath='{.data.namespaces}' | base64 -d)
[[ ",$namespaces," == *,stickerxi,* || ",$namespaces," == *,stickerxi-stg,* ]]
# Pause the legacy Application. Never cascade-delete its resources.
legacy=$(argo get application stickerxi -o name --ignore-not-found)
if [[ -n $legacy ]]; then
  [[ $(argo get application stickerxi -o jsonpath='{.spec.destination.namespace}') == stickerxi ]]
  [[ $(argo get application stickerxi -o jsonpath='{.spec.destination.server}') == "$server" ]]
  [[ -z $(argo get application stickerxi -o jsonpath='{.operation}') ]] || { echo 'Wait for the current sync to finish.' >&2; exit 1; }
  argo patch application stickerxi --type=merge -p '{"spec":{"syncPolicy":{"automated":{"enabled":false}}}}'
fi
if [[ ",$namespaces," != *,stickerxi-stg,* ]]; then
  argo patch secret "$cluster" --type=merge -p "{\"stringData\":{\"namespaces\":\"$namespaces,stickerxi-stg\"}}"
fi
sed "s|https://replace-with-cluster-api|$server|" deploy/argocd.yaml.example | argo apply -f -
argo get applications -o wide
