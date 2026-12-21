#!/usr/bin/env bash
# Render only. The operator chooses the cluster and applies the output.
set -euo pipefail
cd "$(dirname "$0")/.."

node=${1:-}
target=${2:-}
if [[ $# != 2 || ! $node =~ ^[a-z0-9]([a-z0-9.-]{0,61}[a-z0-9])?$ ]]; then
  echo 'Usage: bash deploy/render.sh <kubernetes.io/hostname> <storage|full-image-commit-sha>' >&2
  exit 2
fi

if [[ $target == storage ]]; then
  sed "s/replace-with-node-hostname/$node/g" deploy/storage.yaml
elif [[ $target =~ ^[0-9a-f]{40}$ ]]; then
  manifest=$(kubectl kustomize .)
  sed -e "s/replace-with-node-hostname/$node/g" \
      -e "s/replace-with-commit-sha/$target/g" <<< "$manifest"
else
  echo 'Expected storage or the 40-character commit SHA published to GHCR.' >&2
  exit 2
fi
