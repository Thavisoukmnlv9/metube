#!/bin/bash

# Exit on any error
set -e

# Resolve the absolute path to the project root and then apps/api
PROJECT_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
API_DIR="$PROJECT_ROOT/apps/api"

# Load environment variables from .env
if [ -f "$API_DIR/.env" ]; then
  set -a
  source "$API_DIR/.env"
  set +a
else
  echo "Missing .env file in $API_DIR"
  exit 1
fi

# Navigate to the API directory
cd "$API_DIR"

# Check if bunx is available
if ! command -v bunx &> /dev/null; then
  echo "bunx is not installed or not in PATH."
  echo "Install it from https://bun.sh/"
  exit 1
fi

# Run drizzle generate with the specified config file
bunx drizzle-kit generate --config drizzle.config.ts
