<!-- markdownlint-disable-file MD013 -- ./flow reads every task and evidence row as one line. -->

# Tasks: a page for PerfCache

## 1. Page

- [x] 1.1 Facts in `src/data/perfcache.ts`: tagline, version, image, repository and documentation links, size, tests, benchmark results, settings, checks, practices, roadmap
- [x] 1.2 Logo `public/perfcache/perfcache.svg` and an architecture diagram component in the site's diagram style
- [x] 1.3 `src/pages/perfcache.astro` with features, architecture, try it, benchmarks, settings, observability, tests, engineering, limits, roadmap and docs; index card; README lists every page

## 2. Verification

- [x] 2.1 Build test for /perfcache (title, commands, limits, security link, repository link, index link)
- [x] 2.2 Local preview checked on desktop and at 390 pixels
- [ ] 2.3 Live site checked after deployment; record evidence for every scenario below

- [ ] R1 Correct the claims the review disproved (latency histograms, worst-case staleness, the perfcache-core crate, which tests start servers, which changes are planned, "proven" worst case), make the try-it commands wait for the server, and fix the review's smaller points

## Evidence

- PASS | The PerfCache page is at /perfcache | scripts/dev ./check at 1aa6667; scripts/dev --port 8788 wrangler pages dev dist, curl /perfcache | test "the PerfCache page is served at /perfcache and the index lists it" passes (title, image tag, helm install from oci://ghcr.io/andreibadescu/charts/perfcache with --version, kubectl apply of the tagged raw manifest, limits, SECURITY.md and repository links, / links /perfcache); wrangler answers 200; 7 of 7 tests pass; the Rust snippet compiles unchanged against perfcache's API with a stub loader (cargo check in PerfCache's dev container); the container, Helm and kubectl commands match PerfCache's Deploy page and kind test but run only once v0.1.0 is published
- PASS | The benchmark numbers match the project's documentation | compared src/data/perfcache.ts and the rendered table with PerfCache docs/src/benchmarks.md, l1-cache.md, tuning.md and deploy.md at PerfCache be965a1 | the 28 table values, the 81.43% ceiling and 59% in process equal benchmarks.md (run dfb4047, Apple M4 Pro, every target on 2 CPUs); 334 ns and 416 ns p50, 10.7 M and 6.9 M reads/s equal l1-cache.md; 1.4 M requests/s on 2 CPUs and the settings' defaults and advice equal tuning.md; 516 MiB and 1320 MiB equal deploy.md; the page says PerfCache trails all three at 1 GiB and that Dragonfly reached the best hit rate, and links the method
- PASS | The PerfCache page states its limits | build test and reading the built page | the Limits section says no authentication and no TLS, a single server with no replicas whose restart loses its contents, its own protocol and a Rust-only client, and links SECURITY.md and the trust model; the test asserts the TLS sentence, "single server" and the SECURITY.md link
- PASS | A PerfCache page without its limits fails the build tests | removed "and no TLS" from the Limits paragraph, astro build and node --test in scripts/dev, then restored the file | 6 pass, 1 fail ("the PerfCache page is served at /perfcache and the index lists it"); after restoring, 7 pass
- PASS | The PerfCache page reads well on a phone | headless Chromium (puppeteer-core 26.0.0, the pinned shot image) at 390 and 1280 pixels against wrangler pages dev at 1aa6667 | scrollWidth 390 of 390 and 1280 of 1280 for /perfcache and /; at 390 pixels only the benchmark table extends past the viewport, inside its scrolling frame, and no other element outside pre blocks
- BLOCKED | The live site serves /perfcache | waits for the owner to make PerfCache public, release v0.1.0 and approve pushing main, which deploys | not deployed
