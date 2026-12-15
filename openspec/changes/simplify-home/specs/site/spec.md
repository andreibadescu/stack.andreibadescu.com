# site

## REMOVED Requirements

### Requirement: Platform home page

**Reason**: The owner does not want the platform drawn as a map; the home page lists the
systems instead.

**Migration**: Replaced by "Home page" below, which keeps the registry, planned-slot and totals
guarantees without the map.

## ADDED Requirements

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

## MODIFIED Requirements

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
