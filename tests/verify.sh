#!/usr/bin/env bash
# Runs the same checks documented in tests/verification.md.
# Usage:
#   ./tests/verify.sh                                   # checks http://localhost:3000
#   BASE_URL=https://leo-wawrzyniak.dev ./tests/verify.sh  # checks the live site instead
set -e

BASE_URL="${BASE_URL:-http://localhost:3000}"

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

echo "== TypeScript check =="
npx tsc --noEmit

echo ""
echo "== ESLint =="
npx eslint .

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
echo "All checks passed against $BASE_URL"
