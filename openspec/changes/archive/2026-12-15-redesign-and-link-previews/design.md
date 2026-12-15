# Design: a platform design and link previews

## Look

- White page, dark text, hairline rules, and colour by layer, never by project: five layer
  colours (foundation indigo, network cyan, storage and data green, observability amber,
  delivery pink) are defined once as CSS custom properties. Any element inside an
  `.l-<layer>` scope reads the same roles (stroke, ink, tint, line, wash, edge), so a new
  system picks up its layer's colours from its registry entry alone.
- Drawings are flat 2D inline SVG in one language: 1.5 px structure, 2 px for paths that carry
  something, solid for what exists, dashed and still for what is planned, a half-filled mark
  for "in development". No gradient text, glows, bento grids or a pill above a centred hero.
- Inter (variable, with its optical-size axis, so headings get the display cut without a
  third family) for text and JetBrains Mono for commands, labels and figures, both from the
  Fontsource packages already in the project. Astro bundles their `woff2` files into
  `/_astro/`, so the CSP's `font-src 'self'` stays as it is.

## Icons

- Lucide (`lucide-static`, ISC, a version published at least seven days earlier, pinned
  exactly) gives one consistent 24 px stroke set. `src/data/icons.ts` imports the icons the
  site uses by name, keeps only their inner SVG, and types the names, so a registry entry can
  only name an icon that exists. `src/components/Icon.astro` inlines it as `<svg>` with
  `currentColor`; nothing is fetched at runtime. The GitHub mark is the one icon Lucide does
  not ship; it is kept from the current layout.
- One icon per layer, per system (planned slots too), per shared practice, and for the
  interface: external links, GitHub, terminals, status, documentation, facts.

## Registry

- `src/data/stack.ts` is the only list of layers and systems. Each entry names its layer,
  status and icon; built systems also carry their facts from `src/data/<system>.ts`; planned
  slots carry only their scope. The platform map, the catalogue, the systems menu, the layer
  bar, the footer, the totals and the preview images are generated from it, so adding a
  system to all of them is one entry. A built system's page is one file using the template.
- Each system may have a small looping drawing (its "glyph") keyed by its accent; a system
  without one shows its icon instead, so a new entry never needs a drawing to render.

## Pages

- Home: hero, the platform map, a catalogue by layer (built systems with status, release,
  tagline, points, lines of Rust and tests as bars, source link; planned slots with their
  scope only), real output from the released systems, the shared practices, footer.
- The map is a CSS grid, not an image: core layers (foundation, network, data) stack bottom
  to top in the middle; cross-cutting layers become columns (delivery left, observability
  right). A request lane climbs the core layers; ports carry telemetry to observability and,
  once delivery has a system, rollouts from delivery. On a phone the layers stack in one
  column and the side ports are hidden.
- Navigation: a `<details>` "Systems" menu on every page lists every layer with its systems
  and planned slots; project pages add a layer bar with the systems of their layer and the
  neighbouring layers. Both are generated from the registry; neither needs a script.
- Template: `src/components/ProjectPage.astro` renders the hero (layer, icon, name, tagline,
  status, primary command or an honest empty state, actions, hero artefact), a facts row, an
  on-page contents list and the sections in a fixed order: what it does, how it works, try
  it, page-specific extras (YAML, benchmark, settings, performance), tested, engineering,
  roadmap (generated from the facts), limits when a page has them, documentation, and where
  it sits in the platform (a small map and its neighbours, generated from the registry).
  Pages fill the sections through named slots.
- `/lumen` uses only `src/data/lumen.ts`. Its repository is private, so it has no repository
  link and its try-it and documentation sections say there is nothing public yet.

## Motion

- Everything is CSS in the external stylesheet: entrance animations on load (hero, map
  layers bottom to top, tiles in turn), the map's request, telemetry and rollout flows on a
  shared calm clock, a loop per system drawing (packets along routes, mTLS, replicas
  acknowledging, invalidations, scrape to query), hover micro-interactions, and scroll
  reveals with `animation-timeline: view()` inside `@supports`.
- Every `animation` and `transition` lives inside
  `@media (prefers-reduced-motion: no-preference)`, so a visitor who asks for reduced motion
  gets a still page. The still frame shows each flow mid-way, so the drawings explain
  themselves without motion. Content is fully visible by default; reveals only animate from
  the visible state where scroll timelines are supported. A build test enforces the guard.

## Link previews

- Crawlers (LinkedIn, Slack, X, iMessage) need an absolute `og:image` URL to a raster image.
  LinkedIn's minimum is 1200×627, so every page gets a 1200×630 PNG.
- `tools/og/render.mjs` builds one SVG per page from the registry and renders it with sharp
  (already installed by Astro): the home card is a 2D platform map with every layer and
  system; a project card shows its layer colour, icon, name, tagline and figures. sharp's
  FreeType cannot read `woff2`, so the development image installs Debian's `fonts-inter` and
  `fonts-jetbrains-mono` from the dated snapshot, which makes the output reproducible.
- The PNGs are committed under `public/og/`, so Cloudflare Pages serves them without running
  sharp. After changing a fact, run `scripts/dev npm run og` and commit the images; the README
  says so.
- Tags on every page: `og:type`, `og:site_name`, `og:title`, `og:description`, `og:url`,
  `og:image` (+ `:width`, `:height`, `:alt`, `:type`), `og:locale`, `twitter:card`
  `summary_large_image` with title, description and image, and `author`.

## Risks and recovery

- No state is stored: every page and image is rebuilt from `src/data/`, so a bad deployment
  is undone by reverting the commit.
- LinkedIn caches a failed preview for about a week. After deployment the URL may need a
  refresh in LinkedIn's Post Inspector.
- A Cloudflare bot setting could still block crawlers. The tofu for the zone sets none; the
  live check fetches the page and image with LinkedIn's user agent.
- Browsers without scroll-driven animations show every section at once, which is the
  intended fallback.
