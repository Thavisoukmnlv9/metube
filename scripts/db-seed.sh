#!/bin/bash
set -a
source apps/api/.env
set +a

cd apps/api/src/lib

bun seed.ts
