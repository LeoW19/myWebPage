# Verification

Manual checks run against the v1 scaffold to confirm the site builds, type-checks, lints,
and every route actually renders. All of this is also runnable in one go via
[`tests/verify.sh`](./verify.sh).

`BASE_URL` is the one thing that changes between environments — it defaults to localhost
for local development, and just needs to be swapped for the real domain once the site goes live.

```bash
# Local (default)
BASE_URL="http://localhost:3000"

# Once deployed
BASE_URL="https://your-domain.tld"
```

---

## 1. TypeScript check

```bash
npx tsc --noEmit
```

No output = no type errors.

## 2. Lint check

```bash
npx eslint .
```

No output = no lint violations.

## 3. Start the dev server

```bash
npm run dev
```

Runs on `$BASE_URL` (`http://localhost:3000` by default).

## 4. Route checks

Every page should respond `200 OK`. Loop over all known routes and check the status code
of each, using `$BASE_URL` instead of a hardcoded host:

```bash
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
)

for route in "${ROUTES[@]}"; do
  code=$(curl -s -o /dev/null -w "%{http_code}" "$BASE_URL$route")
  echo "$route -> $code"
done
```

Expected result — every route returns `200`:

```
/ -> 200
/about -> 200
/projects -> 200
/cv -> 200
/hobbies -> 200
/hobbies/beispiel-beitrag-1 -> 200
/contact -> 200
/imprint -> 200
```

## 5. Spot-check rendered content

Beyond the status code, confirm actual page content is present (not just an empty shell or
an error page that happens to return 200), e.g. the page `<title>` and a post heading:

```bash
curl -s "$BASE_URL/" | grep -o '<title>[^<]*</title>'
# <title>Leo Wawrzyniak – Softwareentwickler</title>

curl -s "$BASE_URL/hobbies/beispiel-beitrag-1" | grep -o '<h1[^>]*>[^<]*'
# <h1 class="...">Beispiel-Beitrag 1
```

---

## 6. `sitemap.xml` / `robots.txt`

Generated dynamically (`src/app/sitemap.ts`, `src/app/robots.ts`) from `NEXT_PUBLIC_SITE_URL`
(see `.env.example`) — defaults to `http://localhost:3000` locally, must be set to the real
domain in the host's environment variables once deployed.

```bash
curl -s "$BASE_URL/sitemap.xml"
curl -s "$BASE_URL/robots.txt"
```

Both should list URLs starting with `$BASE_URL`, not `localhost` (once deployed with
`NEXT_PUBLIC_SITE_URL` set correctly).

---

## Running everything at once

```bash
./tests/verify.sh                                      # against localhost
BASE_URL="https://your-domain.tld" ./tests/verify.sh   # against a live deployment
```

---

## 7. `npm start` is NOT a dev server (unlike Create React App)

The default React docs say `npm install` then `npm start` gives you a local dev server.
**This does not hold for this project** — it's Next.js, not Create React App. Confirmed by
running `npm start` fresh, with no prior build:

```bash
npm start
```

```
> next start
   ▲ Next.js 15.5.20
 ⨯ Failed to start server
[Error: Could not find a production build in the '.next' directory. Try building your
app with 'next build' before starting the production server.]
```

`npm start` (`next start`) only serves an already-built production bundle. The correct
commands are:

| Goal | Command |
|---|---|
| Local development (dev server, hot reload) | `npm run dev` |
| Production build | `npm run build` |
| Serve the production build | `npm start` (only works after `npm run build`) |

Verified the full production flow works end-to-end:

```bash
npm run build   # ✓ Generating static pages (16/16)
npm start       # ✓ Ready in 691ms
curl -s -o /dev/null -w "%{http_code}\n" http://localhost:3000/   # 200
```

This full sequence (build → start → check all routes → shut down) is automated in
[`tests/verify-prod.sh`](./verify-prod.sh), parameterized by `PORT` instead of `BASE_URL`
since it always targets whatever `next start` is currently serving:

```bash
./tests/verify-prod.sh          # build + start + check all routes on port 3000
PORT=4000 ./tests/verify-prod.sh
```

This is documented in the root [`README.md`](../README.md) so anyone cloning the repo sees
the correct commands instead of the Create React App defaults.
