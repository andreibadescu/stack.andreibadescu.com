# Proposal: a page for plexus-mesh

## Why

plexus-mesh, the service mesh in Rust, is public but has no page on the
stack site. Visitors find the CNI and nothing about the mesh that runs on top of it.

## Who benefits

Visitors evaluating the stack: they see what the mesh does, how it works, how to try it,
how it is tested and what is next, in the same shape as the CNI page.

## What changes

- A page at `/mesh` in the existing style. It covers the features, an architecture diagram
  (control plane, sidecars, mTLS), how to try it locally and on kind, policy examples, the
  Kubernetes checks the project runs, its engineering practices, the roadmap and links to the
  documentation.
- The index lists the mesh next to the CNI.
- Facts live in `src/data/mesh.ts`, one home per fact.
- Build tests cover the new page, and the local-asset check runs on every page instead of only
  `/cni`.

## Observable outcome

`https://stack.andreibadescu.com/mesh` serves the plexus-mesh page, with no scripts and the
same security headers, and `/` links to it.

## Out of scope

- Restyling the site or the CNI page; other agents own those.
- Pages for projects that are not public.
- Install commands for published images: plexus-mesh has no released images yet, so the page
  shows how to build and run it from source.
