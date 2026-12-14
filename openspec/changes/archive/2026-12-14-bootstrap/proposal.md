# Bootstrap the stack site

## Why

The projects need a public page that presents them and shows how to install them:
stack.andreibadescu.com, starting with /cni for plexus.

## What changes

- A static Astro site with an index of projects and the /cni page: what plexus does, how it
  works (a datapath diagram), install commands, the end-to-end checks, engineering practices,
  the roadmap and links to the documentation.
- Zero client JavaScript and a strict CSP; build tests enforce it.
- A pinned dev container and checks (Prettier, astro check, html-validate, markdownlint,
  shellcheck, hadolint, actionlint, zizmor, Trivy).
- CI that checks every push; Cloudflare Pages builds and deploys `main` (Git integration).

## Who benefits

People evaluating plexus or its author: one page with the pitch, the evidence and the
install commands.

## Out of scope

Other projects' pages, analytics, a blog, and the hosting resources themselves (homelab
repository).
