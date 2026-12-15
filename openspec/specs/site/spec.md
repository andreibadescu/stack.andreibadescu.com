# site Specification

## Purpose

What stack.andreibadescu.com serves and guarantees: a simple home page with the logo, a short
introduction and a list of every system by layer (built and planned), generated from one
registry; one page per system from a shared template (the plexus CNI at /cni, plexus-mesh at
/mesh, TideDB at /tidedb, PerfCache at /perfcache and lumen at /lumen); link previews for every
page; no scripts and a strict security policy, published by Cloudflare Pages from `main`.

## Requirements

### Requirement: Project pages

The site SHALL serve an index of projects at / and the plexus page at /cni with its install
commands.

#### Scenario: The CNI page is at /cni

- **WHEN** the site is built and served
- **THEN** /cni answers 200 with the plexus page, its kubectl and Helm commands, and / links to it

### Requirement: Service mesh page

The site SHALL serve the plexus-mesh page at /mesh, with its try-it commands, and the index
SHALL link to it.

#### Scenario: The mesh page is at /mesh

- **WHEN** the site is built and served
- **THEN** /mesh answers 200 with the plexus-mesh page, its local demo and kind commands, and
  / links to it

#### Scenario: Every page loads only local assets

- **WHEN** the build tests inspect the stylesheets and images of every built page
- **THEN** each one is a path on this origin that exists in the build

#### Scenario: The mesh page reads well on a phone

- **WHEN** /mesh is rendered 390 pixels wide
- **THEN** the page does not scroll sideways; only code blocks scroll inside their frames

#### Scenario: The live site serves /mesh

- **WHEN** main has been pushed and Cloudflare's build finished
- **THEN** `https://stack.andreibadescu.com/mesh` answers 200 with the plexus-mesh page and the
  Content-Security-Policy

### Requirement: No scripts, strict policy

Pages SHALL ship no scripts, inline styles or third-party assets, and the CSP SHALL forbid
them.

#### Scenario: Pages carry no scripts

- **WHEN** the build tests inspect every built page
- **THEN** none has a script, a style block or a style attribute, and every asset is local

#### Scenario: The CSP is served

- **WHEN** a page is requested from the Pages runtime
- **THEN** the response carries a Content-Security-Policy with `default-src 'none'` and
  `frame-ancestors 'none'`

### Requirement: Deployment

Pushes to main SHALL be built and published by Cloudflare Pages at stack.andreibadescu.com,
with the same security headers as locally.

#### Scenario: The live site serves /cni

- **WHEN** main has been pushed and Cloudflare's build finished
- **THEN** `https://stack.andreibadescu.com/cni` answers 200 with the plexus page and the
  Content-Security-Policy

### Requirement: Database page

The site SHALL serve the TideDB page at /tidedb, with its install commands and its known limits,
and the index SHALL link to it.

#### Scenario: The TideDB page is at /tidedb

- **WHEN** the site is built and served
- **THEN** /tidedb answers 200 with the TideDB page, its container, Helm and docker compose
  commands, and / links to it

#### Scenario: The TideDB page states its limits

- **WHEN** a visitor reads /tidedb
- **THEN** the page says that TideDB has no authentication or TLS yet and is not meant for
  production, and links to its security policy

#### Scenario: A TideDB page without its limits fails the build tests

- **WHEN** the statement that TideDB has no authentication or TLS is removed from /tidedb
- **THEN** `node --test tests/` fails, so the page cannot be published without it

#### Scenario: The TideDB page reads well on a phone

- **WHEN** /tidedb is rendered 390 pixels wide
- **THEN** the page does not scroll sideways; only code blocks scroll inside their frames

#### Scenario: The live site serves /tidedb

- **WHEN** main has been pushed and Cloudflare's build finished
- **THEN** `https://stack.andreibadescu.com/tidedb` answers 200 with the TideDB page and the
  Content-Security-Policy

### Requirement: Cache page

The site SHALL serve the PerfCache page at /perfcache, with its install commands, its
benchmark results and its known limits, and the index SHALL link to it.

#### Scenario: The PerfCache page is at /perfcache

- **WHEN** the site is built and served
- **THEN** /perfcache answers 200 with the PerfCache page, its container, Helm and kubectl
  commands, and / links to it

#### Scenario: The benchmark numbers match the project's documentation

- **WHEN** a visitor reads the benchmark section of /perfcache
- **THEN** every number equals the one in PerfCache's benchmark and tuning pages, the method
  and hardware are stated, and the page says where PerfCache trails the others

#### Scenario: The PerfCache page states its limits

- **WHEN** a visitor reads /perfcache
- **THEN** the page says that PerfCache has no authentication or TLS and runs as a single
  server whose contents a restart loses, and links to its security policy

#### Scenario: A PerfCache page without its limits fails the build tests

- **WHEN** the statement that PerfCache has no authentication or TLS is removed from /perfcache
- **THEN** `node --test tests/` fails, so the page cannot be published without it

#### Scenario: The PerfCache page reads well on a phone

- **WHEN** /perfcache is rendered 390 pixels wide
- **THEN** the page does not scroll sideways; only code blocks and the benchmark table scroll
  inside their frames

#### Scenario: The live site serves /perfcache

- **WHEN** main has been pushed and Cloudflare's build finished
- **THEN** `https://stack.andreibadescu.com/perfcache` answers 200 with the PerfCache page and
  the Content-Security-Policy

### Requirement: Layer navigation

Every page SHALL let a visitor reach every layer and every built system without JavaScript,
from navigation generated from the registry.

#### Scenario: Every page navigates by layer without scripts

- **WHEN** the build tests read each built page
- **THEN** it has a `<details>` systems menu listing every layer with its systems and planned
  slots, linking every built system, and each project page has a layer bar with the systems
  of its layer

### Requirement: Project page template

Every system page SHALL use one shared template, in its layer's colour, with the same
sections in the same order, and SHALL say where the system sits in the platform in text, with
no map.

#### Scenario: Every system page follows the template

- **WHEN** the build tests read /cni, /mesh, /tidedb, /perfcache and /lumen
- **THEN** each carries its layer's colour class and has the sections what it does, how it
  works, try it, tested, engineering, roadmap, documentation and where it sits, in that order

#### Scenario: Where it sits is a list, not a map

- **WHEN** the build tests read the "where it sits" section of every system page
- **THEN** it names the system's layer, links every other built system of that layer and of
  the neighbouring layers, lists planned slots by their scope only, and has no drawing: every
  `<svg>` in it is an inline icon

#### Scenario: A map in where it sits fails the build tests

- **WHEN** a drawing is added to the "where it sits" section of a system page
- **THEN** `node --test tests/` fails

### Requirement: Observability page

The site SHALL serve the lumen page at /lumen with lumen's facts from `src/data/lumen.ts`, and
the home page SHALL link to it.

#### Scenario: The lumen page is at /lumen

- **WHEN** the site is built and served
- **THEN** /lumen answers 200 with lumen's tagline, status, lines of Rust, tests and roadmap,
  and / links to it

#### Scenario: The lumen page links no repository

- **WHEN** the build tests read /lumen
- **THEN** it has no link to a lumen repository, and says that there is no public repository,
  nothing to install and no public documentation yet

### Requirement: Link previews

Every page SHALL name its title, description, canonical URL and a 1200×630 PNG preview image
in Open Graph and Twitter card tags, so shared links show a preview card. The cards SHALL carry
the logo and no map.

#### Scenario: Every page has a link preview

- **WHEN** the build tests inspect every built page, /lumen included
- **THEN** each has `og:title`, `og:description`, `og:url`, `og:site_name`, an absolute
  `https://stack.andreibadescu.com/og/` `og:image` of its own with its width, height and alt
  text, and `twitter:card` `summary_large_image`, and the image is a 1200×630 PNG in the build

#### Scenario: A page without its preview image fails the build tests

- **WHEN** a page's preview image is missing from the build
- **THEN** `node --test tests/` fails, so the page cannot be published without it

#### Scenario: Preview cards carry the logo and no map

- **WHEN** the six preview images are rendered by `npm run og` and opened
- **THEN** the home card shows the logo, the headline and the built systems as a list, each
  project card shows the logo and the system's icon, name and tagline, and no card draws a map

#### Scenario: Link crawlers get the preview from the live site

- **WHEN** main has been pushed and Cloudflare's build finished, and `/` and its preview image
  are requested with LinkedIn's crawler user agent
- **THEN** both answer 200, the page carries the Open Graph tags and the image is a 1200×630
  PNG

### Requirement: Site design

Every page SHALL share one white design coloured by layer, with self-hosted fonts, inline
icons, calm motion that stops on request, a phone layout and wording in each project's own
terms.

#### Scenario: Fonts come from this origin

- **WHEN** the build tests inspect every stylesheet
- **THEN** every `@font-face` source is a `woff2` path on this origin that exists in the build

#### Scenario: Motion stops when the visitor asks for less

- **WHEN** the build tests read the stylesheets
- **THEN** every animation and transition is inside
  `@media (prefers-reduced-motion: no-preference)`, and scroll-driven animations are also
  inside `@supports`, so reduced motion shows a still, fully visible page

#### Scenario: An animation outside the motion guard fails the build tests

- **WHEN** an animation is declared outside the reduced-motion guard
- **THEN** `node --test tests/` fails

#### Scenario: Every page reads well on a phone

- **WHEN** each of the six pages is rendered 390 pixels wide
- **THEN** no page scrolls sideways; only code blocks, tables and wide drawings scroll inside
  their frames

#### Scenario: No page describes a project as derived from another

- **WHEN** the build tests read every built page
- **THEN** none says "inspired by", "in the role of", "clone of", "the design behind", or an
  "X-like" or "X-style" comparison

#### Scenario: The live site serves the new design

- **WHEN** main has been pushed and Cloudflare's build finished
- **THEN** all six pages answer 200 with the new design, the Content-Security-Policy and no
  scripts

### Requirement: Home page

The home page SHALL introduce the platform in plain words, with the logo, the owner, his links
and the totals, and SHALL list every system by layer, generated from the registry in
`src/data/stack.ts`: built systems linked with their status and figures, planned slots by their
scope alone, then the shared practices. It SHALL draw no diagram.

#### Scenario: The systems list is generated from the registry

- **WHEN** the build tests read / and the registry
- **THEN** the list has one section per layer with the layer's id, and in it one row per
  registry entry in registry order; every built row links its page and shows its icon, name,
  tagline, status, lines of Rust and tests

#### Scenario: Planned slots show only their scope

- **WHEN** the build tests read the planned rows on / and in the systems menu
- **THEN** each one says "Planned" and its scope, with no link, no name, no version and no
  figures

#### Scenario: A planned slot with a link fails the build tests

- **WHEN** a planned row on / is rendered with a link
- **THEN** `node --test tests/` fails, so a planned slot cannot be published as a system

#### Scenario: One registry entry adds a system everywhere

- **WHEN** a planned entry is added to the registry and the site is rebuilt, with no other
  file changed
- **THEN** it appears in the list on /, the systems menu and the footer, and the counts on /
  include it

#### Scenario: The home page totals follow the project facts

- **WHEN** the build tests read the totals on /
- **THEN** the lines of Rust and the automated tests equal the sums of the facts of every
  built system in `src/data/`, lumen included

#### Scenario: The home page draws no diagram

- **WHEN** the build tests read /
- **THEN** it has no figure and no drawing: every `<svg>` on the page is an inline icon

#### Scenario: A diagram on the home page fails the build tests

- **WHEN** a drawing is added to /
- **THEN** `node --test tests/` fails

#### Scenario: Every page reads well on a phone after the change

- **WHEN** each of the six pages is rendered 390 and 1440 pixels wide
- **THEN** no page scrolls sideways; on a phone the systems list is one column and only code
  blocks, tables and the systems' own drawings scroll inside their frames

#### Scenario: The live site serves the simpler home page

- **WHEN** main has been pushed and Cloudflare's build finished
- **THEN** `https://stack.andreibadescu.com/` answers 200 with the systems list and no map,
  with the Content-Security-Policy and no scripts

### Requirement: Logo

The site SHALL have one logo mark, `public/favicon.svg`, used by the header, the favicon, the
Apple touch icon and every link preview card.

#### Scenario: One logo everywhere

- **WHEN** the build tests read every page and the touch icon
- **THEN** each page's header brand and icon link use `/favicon.svg`, the touch icon is a
  180×180 PNG, and the preview cards and touch icon are rendered from the same SVG

#### Scenario: A page without its logo fails the build tests

- **WHEN** `favicon.svg` is missing from the build
- **THEN** `node --test tests/` fails
