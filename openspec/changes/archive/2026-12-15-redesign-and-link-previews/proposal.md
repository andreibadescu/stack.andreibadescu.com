# Proposal: a platform design and link previews

## Why

The site works but looks plain: a small header, a single column of identical cards and the
same layout on every page. It does not show that the projects are layers of one platform the
owner is building from scratch, with more systems planned; lumen, the observability stack in
development, has no page; and links shared on LinkedIn, Slack or X show no preview, because no
page names a preview image. A dark redesign was planned first and rejected by the owner; this
change replaces that plan with the white design he chose.

## Who benefits

Employers, recruiters and engineers who open the site or see a link to it: they get a clear
first impression of the whole platform (which layers exist, what each system does, what is
planned, how it is built) and a preview card wherever a link is shared. The owner benefits
too: adding a system to the map, the catalogue, the menus, the footer and the totals means one
entry in the registry.

## What changes

- A white design for every page, coloured by layer (five layer colours), with self-hosted
  Inter and JetBrains Mono, one coherent icon set inlined at build time, and calm CSS motion
  that stops when the visitor asks for reduced motion.
- A home page with a flat 2D platform map generated from the registry in `src/data/stack.ts`:
  every system is a tile in its layer, planned slots show only their scope, a request climbs
  the core layers and telemetry flows to observability. Below it a catalogue by layer, the
  practices every system shares, and a footer listing the whole registry.
- Navigation by layer without JavaScript: a `<details>` menu of every layer and system on
  every page, and on project pages a bar with the systems of the same layer.
- One shared project template for `/cni`, `/mesh`, `/tidedb` and `/perfcache`, keeping each
  page's content, commands, diagrams and limits, and a new `/lumen` page with lumen's facts
  only: no repository link, because the repository is private.
- Link previews on every page: Open Graph and Twitter card tags with a 1200×630 PNG per page
  in the new white style, generated from the facts by `tools/og/render.mjs` and committed
  under `public/og/`, plus an Apple touch icon.
- Wording that describes each project in its own terms: no "inspired by", "X-like",
  "X-style", "in the role of X" or "the design behind X". Benchmarks against other systems
  stay.
- Build tests for the map, the navigation, the template, lumen, the previews, the fonts, the
  motion guard, the totals and the wording.

## Observable outcome

Every page at `https://stack.andreibadescu.com`, including the new `/lumen`, shows the new
design with no scripts and the same security headers, and sharing any page's URL shows a
preview card with its own image.

## Out of scope

- Changes to the projects themselves, and pages for planned systems: they get a page when
  work on them starts.
- A dark theme or a theme toggle.
- A live copy button on commands: it would need JavaScript.
