#!/usr/bin/env bash
# Automated script to discover beneficial Three.js / Rapier3D / GameModule repos on GitHub
echo "🔍 Searching GitHub for Three.js + Rapier3D + Low-Poly Game Modules..."
gh search repos "threejs rapier3d" --sort stars --limit 5 --json fullName,stargazersCount,url
gh search repos "threejs particles vfx" --sort stars --limit 5 --json fullName,stargazersCount,url
gh search repos "threejs low poly cc0" --sort stars --limit 5 --json fullName,stargazersCount,url
