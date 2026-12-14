<!-- markdownlint-disable-file MD013 -- ./flow reads every task and evidence row as one line. -->

# Tasks: a page for TideDB

## 1. Page

- [x] 1.1 Facts in `src/data/tidedb.ts`: tagline, release, image, repository and documentation links, size, tests, measured numbers, checks, practices, roadmap
- [x] 1.2 Logo `public/tidedb/tidedb.svg` and an architecture diagram component in the site's diagram style
- [x] 1.3 `src/pages/tidedb.astro` with features, architecture, try it, failure demo, tests, performance, engineering, limits, roadmap and docs; index card; README lists every page

## 2. Verification

- [x] 2.1 Build test for /tidedb (title, commands, limits, repository link, index link)
- [x] 2.2 Local preview checked on desktop and at 390 pixels
- [x] 2.3 Live site checked after deployment; record evidence for every scenario below
- [x] R1 Back the "Signed commits and tags" claim with evidence in the TideDB repository

## Evidence

- PASS | The TideDB page is at /tidedb | scripts/dev ./check; scripts/dev wrangler pages dev dist, curl /tidedb and /; ran the page's container and compose blocks verbatim against ghcr.io/andreibadescu/tidedb:0.1.1 | test "the TideDB page is served at /tidedb and the index lists it" passes; 200 with the CSP and no script tags; / has href="/tidedb"; docker run then put/get printed ok and world; compose pull and up --wait gave 7070/7080/7090 ready, Grafana and Prometheus 200
- PASS | The TideDB page states its limits | build test and reading the built page | the Limits section says not meant for production and no authentication and no TLS yet, and links SECURITY.md; the test asserts both
- PASS | A TideDB page without its limits fails the build tests | removed "and no TLS" from the Limits paragraph, astro build and node --test in scripts/dev, then restored with git checkout | 5 pass, 1 fail ("the TideDB page is served at /tidedb and the index lists it"); after restoring, 6 pass
- PASS | The TideDB page reads well on a phone | headless Chromium (puppeteer-core 26.0.0) at 390 and 1280 pixels against wrangler pages dev | scrollWidth 390 of 390 and 1280 of 1280 for /tidedb and /, no element past the viewport outside pre blocks
- PASS | R1 | GitHub API for andreibadescu/tidedb: commits on main and tags v0.1.0, v0.1.1; TideDB commit 2bb73ea documents signing in CONTRIBUTING.md | 20 of 20 commits verified (reason valid), both tags verified; CONTRIBUTING.md says commits and release tags on main are signed and show as Verified
- PASS | The live site serves /tidedb | curl -I and curl `https://stack.andreibadescu.com/tidedb` and `/` after Cloudflare built eb7f3ed | HTTP/2 200, title "TideDB · A distributed key-value database in Rust", CSP default-src 'none' ... frame-ancestors 'none', no script tags, limits text and SECURITY.md link present, logo 200 image/svg+xml, / links /tidedb; CI run for eb7f3ed succeeded
