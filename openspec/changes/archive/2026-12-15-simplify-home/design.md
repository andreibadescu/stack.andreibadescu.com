# Design: a simpler home page

## Logo

- One mark: three horizontal strokes joined by half turns into a single "S", so it reads both
  as the letter of "Stack" and as layers stacked on each other. A white stroke on a dark
  rounded square, with the three runs in the colours of the three core layers from the bottom
  up (foundation, network, data). It is plain SVG (`public/favicon.svg`), with no text, so it
  renders the same at 16 px in a tab, at 180 px as the touch icon and in the preview cards.
- The header shows it next to the name, as before, through an `<img>` of the same file; the
  hero shows it large through the same file. `tools/og/render.mjs` embeds it in every card and
  renders the touch icon from it, so there is one source.

## Home page

- Hero, left aligned on a white page: the mark, an eyebrow, one headline, one paragraph naming
  the owner and his role from `owner`, the primary links and one line of totals in plain text
  (`#total-rust` and `#total-tests` keep their ids, so the totals test still applies). The
  large mark sits to the right on wide screens and above the headline on a phone.
- Systems (`#systems`): one block per layer with its id (the menu and the layer bars link
  `/#<layer>`), its icon, name and scope, then one row per registry entry. A built row is a
  grid: icon badge, name and tagline, status with release, lines of Rust and tests, an arrow;
  the whole row is one link to the page. A planned row is one muted line: a dashed mark,
  "Planned" and its scope, with no link, name or figures. It is a list, not a `<table>`, so it
  reflows into one column on a phone without scrolling sideways.
- Practices: the six shared practices from the registry in a compact grid. Then the footer.
- Removed: `PlatformMap.astro`, `Glyph.astro`, `src/data/glyphs.ts`, the "real output" and
  closing sections, and their styles. Their components that project pages still use (`Term`,
  `BenchChart`) stay.

## Project pages

- The template keeps its sections and order. "Where it sits in the platform" lists, as text:
  the layer and its scope, the other systems of the same layer, and the neighbouring layers
  with their systems, built ones linked and planned ones by scope. The mini map (`.mm`) and its
  styles go. Each page's own explanatory drawing stays: they show the system itself, not the
  platform.

## Navigation

- The systems menu, the layer bars and the footer stay generated from the registry. The
  header's "Catalogue" link becomes "All systems", pointing at `/#systems`.

## Motion

- On load, the hero fades up; rows fade in as they scroll into view where scroll timelines are
  supported; rows and links get short hover transitions. All of it sits inside
  `@media (prefers-reduced-motion: no-preference)` as before, so the guard test still applies.

## Link previews

- Home card: the mark and site name, the headline, one line of totals and a list of the built
  systems (icon in its layer colour, name, tagline, status). Project card: the mark and site
  name, the layer, the system's icon, name, tagline, points and figure pills, with no map.

## Risks and recovery

- No state is stored; every page and image is rebuilt from `src/data/` and the committed PNGs,
  so a bad change is undone by reverting its commit.
- Shared links already cached by LinkedIn keep the old card until its cache expires or the URL
  is refreshed in its Post Inspector.
