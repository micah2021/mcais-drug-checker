#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$ROOT_DIR"

echo "Installing dependencies..."
npm ci

echo "Running tests..."
CI=true npm test -- --watchAll=false

echo "Creating production build..."
npm run build

echo "Creating Deliverables.zip..."
rm -f Deliverables.zip
zip -q -r Deliverables.zip \
  README.md \
  package.json \
  package-lock.json \
  public \
  build

echo "Created $ROOT_DIR/Deliverables.zip"
