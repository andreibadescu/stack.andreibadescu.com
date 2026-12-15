# Proposal: a page for PerfCache

## Why

PerfCache, a two-tier cache in Rust, now has a container image, a Helm chart, a plain
Kubernetes manifest, signed releases and a reproducible benchmark against Redis, Valkey and
Dragonfly, but the stack site doesn't show it.

## Who benefits

Visitors evaluating the stack, such as employers and engineers: they see what PerfCache does,
how it keeps in-process caches coherent, how to run it (container, Helm, `kubectl apply`), what
the benchmark measured and where it falls short, which settings to tune, and what is next, in
the same shape as the other project pages.

## What changes

- A page at `/perfcache` in the existing style. It covers:
  - the features and an architecture diagram (application instances with their L1, the L2
    server, writes and invalidations)
  - how to try it with the image, Helm and the plain manifest, and the CLI
  - the benchmark results with their method, including where PerfCache trails
  - recommended settings and how to size a deployment
  - observability, how it is tested, its engineering practices, its limits, the roadmap and
    documentation links
- The index lists PerfCache next to the other projects.
- Facts live in `src/data/perfcache.ts`, one home per fact.
- Build tests cover the new page.
- The README lists every page.

## Observable outcome

`https://stack.andreibadescu.com/perfcache` serves the PerfCache page, with no scripts and the
same security headers, and `/` links to it.

## Out of scope

- Restyling the site or the other pages.
- Changes to PerfCache itself; the page links to its repository, image and documentation.
- Publishing: the page goes live only after PerfCache's repository is public and its first
  release is out, with the owner's approval for each step.
