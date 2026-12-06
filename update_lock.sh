#!/bin/sh
set -eu
docker run --rm \
  -v "$PWD":/app:Z \
  -w /app \
  -e COREPACK_ENABLE_DOWNLOAD_PROMPT=0 \
  node:24.23.0 sh -c "corepack enable && pnpm install --lockfile-only"
