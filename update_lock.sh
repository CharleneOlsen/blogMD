#!/bin/sh
set -eu
docker run --rm \
  -v "$PWD":/app:Z \
  -w /app \
  -e HOST_UID="$(id -u)" \
  -e HOST_GID="$(id -g)" \
  node:26.14.0 sh -c 'npm install -g "$(node -p "require(\"./package.json\").packageManager")" && pnpm install --lockfile-only && chown "$HOST_UID:$HOST_GID" pnpm-lock.yaml'
