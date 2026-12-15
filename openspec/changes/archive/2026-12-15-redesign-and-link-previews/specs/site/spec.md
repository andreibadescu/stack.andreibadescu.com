# site

## ADDED Requirements

### Requirement: Platform home page

The home page SHALL present the projects as layers of one platform: a flat 2D map and a
catalogue generated from the registry in `src/data/stack.ts`, with every built system linked
and every planned slot shown by its scope alone, the totals, and the shared practices.

#### Scenario: The platform map is drawn from the registry

- **WHEN** the build tests read / and the registry
- **THEN** the map has one tile with an icon per registry entry, inside its layer, and every
  built system's tile links its page and names its status

#### Scenario: Planned slots show only their scope

- **WHEN** the build tests read the planned tiles on / and in the systems menu
- **THEN** each one says "Planned" and its scope, with no link, no name, no version and no
  figures

#### Scenario: A planned slot with a link fails the build tests

- **WHEN** a planned tile on / is rendered with a link
- **THEN** `node --test tests/` fails, so a planned slot cannot be published as a system

#### Scenario: One registry entry adds a system everywhere

- **WHEN** a planned entry is added to the registry and the site is rebuilt, with no other
  file changed
- **THEN** it appears in the map, the catalogue, the systems menu and the footer, and the
  counts on / include it

#### Scenario: The home page totals follow the project facts

- **WHEN** the build tests read the totals on /
- **THEN** the lines of Rust and the automated tests equal the sums of the facts of every
  built system in `src/data/`, lumen included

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
sections in the same order.

#### Scenario: Every system page follows the template

- **WHEN** the build tests read /cni, /mesh, /tidedb, /perfcache and /lumen
- **THEN** each carries its layer's colour class and has the sections what it does, how it
  works, try it, tested, engineering, roadmap, documentation and where it sits, in that order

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
in Open Graph and Twitter card tags, so shared links show a preview card.

#### Scenario: Every page has a link preview

- **WHEN** the build tests inspect every built page, /lumen included
- **THEN** each has `og:title`, `og:description`, `og:url`, `og:site_name`, an absolute
  `https://stack.andreibadescu.com/og/` `og:image` of its own with its width, height and alt
  text, and `twitter:card` `summary_large_image`, and the image is a 1200×630 PNG in the build

#### Scenario: A page without its preview image fails the build tests

- **WHEN** a page's preview image is missing from the build
- **THEN** `node --test tests/` fails, so the page cannot be published without it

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
