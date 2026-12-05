#!/usr/bin/env bash
set -euo pipefail

ASSETS_DIR="public/assets"
mkdir -p "$ASSETS_DIR/avatars" "$ASSETS_DIR/world" "$ASSETS_DIR/props" "$ASSETS_DIR/animations"

echo "📦 Asset directories ready under $ASSETS_DIR"
echo "💡 Drop or curl CC0 .glb packs (Kenney, Quaternius, Poly Pizza, Mixamo) into:"
echo "   - $ASSETS_DIR/avatars"
echo "   - $ASSETS_DIR/world"
echo "   - $ASSETS_DIR/props"
echo "   - $ASSETS_DIR/animations"
