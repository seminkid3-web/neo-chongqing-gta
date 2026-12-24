#!/usr/bin/env bash
# Usage: ./scripts/import-glb.sh <slot> <input.glb>
# Slots: protagonist | police_char | gang | citizen_m | citizen_f | taxi | hypercar | police_car | swat
set -euo pipefail

SLOT="${1:-}"
SRC="${2:-}"
if [[ -z "$SLOT" || -z "$SRC" || ! -f "$SRC" ]]; then
  echo "Usage: ./scripts/import-glb.sh <protagonist|police_char|gang|citizen_m|citizen_f|taxi|hypercar|police_car|swat> <path/to/model.glb>"
  exit 1
fi

OUT="public/assets/models/custom_${SLOT}.glb"
TMP1="/tmp/import_${SLOT}_1.glb"
TMP2="/tmp/import_${SLOT}_2.glb"

echo "[1/3] Optimizing textures to 512px WebP (iPhone Safari safe, zero Draco)..."
npx --yes @gltf-transform/cli resize "$SRC" "$TMP1" --width 512 --height 512
npx --yes @gltf-transform/cli webp "$TMP1" "$TMP2" --quality 80
npx --yes @gltf-transform/cli simplify "$TMP2" "$OUT" --ratio 0.5 --error 0.003
rm -f "$TMP1" "$TMP2"

echo "[2/3] Registering slot '${SLOT}' in public/assets/custom-manifest.json..."
node -e "
const fs = require('fs');
const p = 'public/assets/custom-manifest.json';
const m = fs.existsSync(p) ? JSON.parse(fs.readFileSync(p, 'utf8')) : {};
m['${SLOT}'] = './assets/models/custom_${SLOT}.glb';
fs.writeFileSync(p, JSON.stringify(m, null, 2) + '\n');
"

echo "[3/3] Done! Installed ${OUT} ($(du -h "$OUT" | cut -f1)). Run 'npm run build' to bundle."
