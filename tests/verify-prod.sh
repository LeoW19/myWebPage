#!/usr/bin/env bash
# Verifies the *production* flow: `npm run build` then `npm start` (as opposed to
# `npm run dev`, which tests/verify.sh checks). This is what `npm start` actually
# requires in a Next.js project - unlike Create React App, it does NOT start a dev
# server and will fail if there is no prior build.
# Usage:
#   ./tests/verify-prod.sh
#   PORT=4000 ./tests/verify-prod.sh
set -e

PORT="${PORT:-3000}"
BASE_URL="http://localhost:${PORT}"

ROUTES=(
  "/"
  "/about"
  "/projects"
  "/cv"
  "/hobbies"
  "/hobbies/beispiel-beitrag-1"
  "/contact"
  "/imprint"
  "/sitemap.xml"
  "/robots.txt"
)

echo "== Production build =="
npm run build

echo ""
echo "== Starting production server on $BASE_URL =="
PORT="$PORT" npm start &
SERVER_PID=$!
trap 'kill $SERVER_PID 2>/dev/null' EXIT

# Wait for the server to accept connections instead of a fixed sleep.
for _ in $(seq 1 30); do
  if curl -s -o /dev/null "$BASE_URL"; then
    break
  fi
  sleep 0.5
done

echo ""
echo "== Route checks against $BASE_URL =="
for route in "${ROUTES[@]}"; do
  code=$(curl -s -o /dev/null -w "%{http_code}" "$BASE_URL$route")
  echo "$route -> $code"
  if [ "$code" != "200" ]; then
    echo "FAILED: $route returned $code (expected 200)"
    exit 1
  fi
done

echo ""
echo "All production checks passed against $BASE_URL"
