# Proposal: a page for TideDB

## Why

TideDB, a distributed key-value database in Rust, is public and released, but the stack site
only shows the plexus CNI and plexus-mesh. Visitors don't find the database or the deployment
work around it.

## Who benefits

Visitors evaluating the stack, such as employers and engineers: they see what TideDB does, how
it works, how to run it (container, Kubernetes, local stack), how it is tested and what is next,
in the same shape as the other project pages.

## What changes

- A page at `/tidedb` in the existing style. It covers:
  - the features and an architecture diagram (nodes, replication and gossip)
  - how to try it with the published image, Helm and docker compose
  - a failure demo with its real output
  - how it is tested, including the chaos and Kubernetes numbers
  - measured performance, its engineering practices, its limits, the roadmap and documentation links
- The index lists TideDB next to the CNI and the mesh.
- Facts live in `src/data/tidedb.ts`, one home per fact.
- Build tests cover the new page.
- The README lists every page.

## Observable outcome

`https://stack.andreibadescu.com/tidedb` serves the TideDB page, with no scripts and the same
security headers, and `/` links to it.

## Out of scope

- Restyling the site or the other pages.
- Changes to TideDB itself; the page only links to its repository, image and documentation.
