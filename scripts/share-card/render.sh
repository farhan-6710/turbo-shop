#!/usr/bin/env bash
# Renders the share card and icon set with headless Chrome, then sizes them with Python Pillow.
# Outputs: public/brand/share-card.jpg, src/app/icon.png, src/app/apple-icon.png, src/app/favicon.ico
# Needs: Google Chrome (macOS path below or $CHROME), python3 with Pillow, network for Google Fonts.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
DIR="$ROOT/scripts/share-card"
APP="$ROOT/src/app"
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT

shoot() { # html width height out.png
  "$CHROME" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 \
    --default-background-color=00000000 --allow-file-access-from-files \
    --virtual-time-budget=8000 --window-size="$2,$3" --screenshot="$4" "file://$1" >/dev/null 2>&1
}

shoot "$DIR/card.html" 1200 630 "$TMP/card.png"
shoot "$DIR/icon.html" 512 512 "$TMP/icon.png"

python3 - "$TMP" "$APP" "$ROOT/public/brand" <<'PY'
import sys
from PIL import Image
tmp, app, brand_dir = sys.argv[1], sys.argv[2], sys.argv[3]
Image.open(f"{tmp}/card.png").convert("RGB").save(f"{brand_dir}/share-card.jpg", "JPEG", quality=84, optimize=True, progressive=True)
icon = Image.open(f"{tmp}/icon.png").convert("RGBA")
icon.save(f"{app}/icon.png", optimize=True)
icon.resize((180, 180), Image.LANCZOS).save(f"{app}/apple-icon.png", optimize=True)
icon.save(f"{app}/favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)])
PY

echo "Wrote public/brand/share-card.jpg and src/app/{icon.png,apple-icon.png,favicon.ico}"
