# stack.andreibadescu.com

A Kubernetes platform built from scratch in Rust by Andrei Badescu, one system per layer, one
page each: <https://stack.andreibadescu.com>. Today: [plexus CNI](https://stack.andreibadescu.com/cni),
a Kubernetes CNI; [plexus-mesh](https://stack.andreibadescu.com/mesh), a service mesh;
[TideDB](https://stack.andreibadescu.com/tidedb), a distributed key-value database;
[PerfCache](https://stack.andreibadescu.com/perfcache), a two-tier cache; and
[lumen](https://stack.andreibadescu.com/lumen), an observability stack in development. The home
page lists every system by layer, planned ones included.

A static [Astro](https://astro.build) site with no JavaScript in the browser, a strict
Content-Security-Policy (`public/_headers`) and no third-party requests. It is hosted on
Cloudflare Pages.

## Develop

Nothing runs on the workstation beyond Git and a Docker engine; `scripts/dev` runs every
command in a pinned container (no network unless `--net`).

```sh
scripts/dev --net npm ci                     # install the locked dependencies (scripts off)
scripts/dev npm run build                    # build into dist/
scripts/dev --port 8788 wrangler pages dev dist --ip 0.0.0.0 --port 8788   # http://127.0.0.1:8788
scripts/dev ./check                          # format, lint, types, build, HTML validation, tests
```

Page content lives in `src/data/` (one home per fact), pages in `src/pages/`, styles in
`src/styles/global.css`. The platform registry is `src/data/stack.ts`: the home page's systems
list, the systems menu, the layer bars, each page's "where it sits" list, the footer, the totals
and the preview images are generated from it. To add a planned system, add one entry there; a
built system also gets its facts in `src/data/<system>.ts` and a page in `src/pages/` that uses
`src/components/ProjectPage.astro`. Icons come from Lucide (`lucide-static`), inlined at build
time; `src/data/icons.ts` lists the ones the site uses. The logo is `public/favicon.svg`: the
header, the favicon, the touch icon and the preview images all use it. All motion is CSS inside
`@media (prefers-reduced-motion: no-preference)`.

The link preview images in `public/og/` and the touch icon are generated from the registry and
committed. After changing a fact, a system, a layer colour or the logo, regenerate and commit
them:

```sh
scripts/dev npm run og                       # public/og/*.png (1200×630) and apple-touch-icon.png
```

## Verify

| When                      | Command                              |
| ------------------------- | ------------------------------------ |
| Formatting and lint       | `scripts/dev ./check style`          |
| Any change                | `scripts/dev ./check`                |
| Dependencies and scanners | `scripts/dev --net ./check security` |

## Deploy

Pushing `main` deploys: Cloudflare Pages builds the repository itself (Node from
`.node-version`, `npm ci --ignore-scripts && npm run build`, output `dist/`). Preview
deployments are off. The Pages project, its build settings, the DNS record and the custom domain
are code in the homelab repository (`tofu/stack-pages.tf`). CI (`.github/workflows/site.yml`)
runs every check on each push.
