<!-- markdownlint-disable-file MD013 -- ./flow reads every task and evidence row as one line. -->

# Tasks: bootstrap the stack site

## 1. Site

- [x] 1.1 Astro site with `build.format: file` so /cni is cni.html; layout, index, /cni with the datapath diagram, install commands, checks, practices, roadmap and docs links
- [x] 1.2 Facts in `src/data/plexus.ts`; no client JavaScript; `_headers` with a strict CSP and security headers
- [x] 1.3 Build tests (`tests/build.test.mjs`) for pages, scripts, local assets and headers

## 2. Tooling and hosting

- [x] 2.1 Pinned dev container, `scripts/dev`, locked dependencies at least 7 days old, `quality` with Prettier, markdownlint, shellcheck, hadolint, actionlint, zizmor, astro check, html-validate and tests
- [x] 2.2 CI (`site.yml`); Cloudflare Pages Git integration in the homelab repository (`tofu/stack-pages.tf`, applied)

## Evidence

- PASS | The CNI page is at /cni | scripts/dev wrangler pages dev dist, curl /cni; node --test | 200; test "the CNI page is served at /cni and the index lists it" passes
- PASS | Pages carry no scripts | node --test tests/ | "no page ships a script or an inline style" and "stylesheets and images come from this origin" pass
- PASS | The CSP is served | curl -I `http://127.0.0.1:8788/cni` under wrangler pages dev | content-security-policy: default-src 'none'; ... frame-ancestors 'none'
- PASS | The live site serves /cni | curl -I and curl `https://stack.andreibadescu.com/cni` after Cloudflare's first build | HTTP/2 200, title "plexus · A Kubernetes CNI in Rust", CSP default-src 'none' ... frame-ancestors 'none', no script tags
