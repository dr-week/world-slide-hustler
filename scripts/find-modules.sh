#!/usr/bin/env bash
# Automated script to discover beneficial Three.js / Rapier3D / GameModule repos on GitHub
echo "=== Three.js + Rapier3D ==="
gh search repos "threejs rapier" --sort stars --limit 5 --json fullName,stargazersCount,url --jq '.[] | "⭐ \(.stargazersCount) | \(.fullName) | \(.url)"'
echo "=== Three.js Particles & VFX ==="
gh search repos "threejs particles" --sort stars --limit 5 --json fullName,stargazersCount,url --jq '.[] | "⭐ \(.stargazersCount) | \(.fullName) | \(.url)"'
echo "=== Three.js Racing / Sledding ==="
gh search repos "threejs racing" --sort stars --limit 5 --json fullName,stargazersCount,url --jq '.[] | "⭐ \(.stargazersCount) | \(.fullName) | \(.url)"'
