# stack.andreibadescu.com

Infrastructure projects by Andrei Badescu, one page each: <https://stack.andreibadescu.com>.
Today: [plexus CNI](https://stack.andreibadescu.com/cni), a Kubernetes CNI in Rust;
[plexus-mesh](https://stack.andreibadescu.com/mesh), a service mesh in Rust; and
[TideDB](https://stack.andreibadescu.com/tidedb), a distributed key-value database in Rust;
and [PerfCache](https://stack.andreibadescu.com/perfcache), a two-tier cache in Rust.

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
`src/styles/global.css`.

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
