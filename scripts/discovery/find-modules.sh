#!/usr/bin/env bash
# Department: Discovery — Find Three.js / Rapier3D / VFX / Audio modules on GitHub
echo "=== Three.js + Rapier3D ==="
gh search repos "threejs rapier" --sort stars --limit 5 --json fullName,stargazersCount,url --jq '.[] | "⭐ \(.stargazersCount) | \(.fullName) | \(.url)"'
echo "=== Three.js Particles & VFX ==="
gh search repos "threejs particles" --sort stars --limit 5 --json fullName,stargazersCount,url --jq '.[] | "⭐ \(.stargazersCount) | \(.fullName) | \(.url)"'
echo "=== Three.js Racing / Sledding ==="
gh search repos "threejs racing" --sort stars --limit 5 --json fullName,stargazersCount,url --jq '.[] | "⭐ \(.stargazersCount) | \(.fullName) | \(.url)"'
