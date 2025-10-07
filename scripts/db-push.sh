#!/bin/bash

set -a
source apps/api/.env
set +a

cd apps/api
bunx drizzle-kit push