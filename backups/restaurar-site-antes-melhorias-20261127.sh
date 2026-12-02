#!/bin/sh
set -eu

SCRIPT_DIR=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)
SITE_DIR=$(dirname -- "$SCRIPT_DIR")
ARCHIVE="$SCRIPT_DIR/site-antes-melhorias-20261127-190656.tar.gz"

if [ ! -f "$ARCHIVE" ]; then
  echo "Backup não encontrado: $ARCHIVE" >&2
  exit 1
fi

tar -xzf "$ARCHIVE" -C "$SITE_DIR" \
  ./index.html \
  ./js/tracao.js \
  ./css/tracao.css

echo "Site restaurado para o estado anterior às melhorias de 27/11/2026."
