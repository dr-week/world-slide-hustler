#!/usr/bin/env bash
set -euo pipefail

ASSETS_DIR="public/assets"
mkdir -p "$ASSETS_DIR/avatars" "$ASSETS_DIR/world" "$ASSETS_DIR/props" "$ASSETS_DIR/animations"

BASE="https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/models/gltf"
curl -fsSL "$BASE/Flamingo.glb" -o "$ASSETS_DIR/props/flamingo.glb"
curl -fsSL "$BASE/Parrot.glb" -o "$ASSETS_DIR/props/parrot.glb"
curl -fsSL "$BASE/Flower/Flower.glb" -o "$ASSETS_DIR/props/flower.glb"
curl -fsSL "$BASE/RobotExpressive/RobotExpressive.glb" -o "$ASSETS_DIR/avatars/robot_expressive.glb"

echo "✅ Downloaded reusable CC0/MIT 3D GLB assets into $ASSETS_DIR"
