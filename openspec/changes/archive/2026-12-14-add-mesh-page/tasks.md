<!-- markdownlint-disable-file MD013 -- ./flow reads every task and evidence row as one line. -->

# Tasks: a page for plexus-mesh

## 1. Page

- [x] 1.1 Facts in `src/data/mesh.ts`: tagline, repository links, size, checks, roadmap
- [x] 1.2 Logo `public/mesh/plexus-mesh.svg` and an architecture diagram component in the site's diagram style
- [x] 1.3 `src/pages/mesh.astro` with features, architecture, try it, policies, checks, engineering, roadmap and docs; index card

## 2. Verification

- [x] 2.1 Build tests for /mesh and local assets on every page
- [x] 2.2 Local preview checked on desktop and at 390 pixels
- [x] 2.3 Live site checked after deployment; record evidence for every scenario below

## Evidence

- PASS | The mesh page is at /mesh | scripts/dev wrangler pages dev dist, curl /mesh and /; node --test | 200 with the CSP and no script tags; / has href="/mesh"; test "the mesh page is served at /mesh and the index lists it" passes
- PASS | Every page loads only local assets | node --test tests/ | "stylesheets and images on every page come from this origin" passes for index, cni and mesh
- PASS | The mesh page reads well on a phone | headless Chromium (puppeteer-core 26.0.0) at 390 and 1280 pixels against wrangler pages dev | scrollWidth 390 of 390 and 1280 of 1280, no element past the viewport outside pre blocks
- PASS | The live site serves /mesh | curl -I and curl `https://stack.andreibadescu.com/mesh` and `/` after Cloudflare built 771e893 | HTTP/2 200, title "plexus-mesh · A service mesh in Rust", CSP default-src 'none' ... frame-ancestors 'none', no script tags, logo 200, / links /mesh; CI run for 771e893 succeeded
