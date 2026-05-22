#!/usr/bin/env bash
# Sets up an isolated Node.js environment for Inventra (project-local node_modules).
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT"

echo "→ Inventra — environment setup"
echo "  Project: $ROOT"
echo ""

if command -v node >/dev/null 2>&1; then
  echo "  Node: $(node -v)"
  echo "  npm:  $(npm -v)"
else
  echo "Error: Node.js is not installed."
  echo "Install Node 20+ from https://nodejs.org/ or use nvm: https://github.com/nvm-sh/nvm"
  exit 1
fi

if command -v nvm >/dev/null 2>&1 || [ -s "$HOME/.nvm/nvm.sh" ]; then
  # shellcheck source=/dev/null
  [ -s "$HOME/.nvm/nvm.sh" ] && . "$HOME/.nvm/nvm.sh"
  if [ -f .nvmrc ]; then
    echo ""
    echo "→ Using Node version from .nvmrc ($(cat .nvmrc))"
    nvm install
    nvm use
  fi
fi

echo ""
echo "→ Installing dependencies into ./node_modules (isolated to this project)"
npm install

echo ""
echo "✓ Environment ready."
echo ""
echo "  Activate / use this project:"
echo "    cd \"$ROOT\""
echo "    npm run dev          # development server"
echo ""
echo "  Optional: copy env template when you add secrets"
echo "    cp .env.example .env.local"
