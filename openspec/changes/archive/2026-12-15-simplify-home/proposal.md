# Proposal: a simpler home page

## Why

The home page draws the whole platform as a 2D map: layers, tiles, a request lane and
telemetry ports. The owner finds a full diagram of how the systems work together hard to get
right and harder to read, and wants the page to say a few general things, show a good logo and
list the projects further down. The project pages repeat the idea in a small map under "Where it
sits in the platform", and the link preview cards carry the map too.

## Who benefits

Visitors (employers, recruiters, engineers) get a calm first screen that says what the
platform is and who builds it, then a plain list of what exists and what is planned. The owner
gets a page that stays right as systems are added, with nothing to redraw: the list, the menu,
the footer, the totals and the preview cards still come from the registry.

## What changes

- A logo mark for "Stack", one SVG used in the header, the favicon, the Apple touch icon and
  every preview card.
- The home page: a hero with the logo, a short general statement (a Kubernetes platform built
  from scratch in Rust, one system per layer, and who builds it), links to the systems, GitHub
  and andreibadescu.com, and the totals as plain text. Below it, the systems listed by layer
  from the registry: built systems with their icon, name, tagline, status, release and two
  figures, linking their pages; planned slots as quiet rows with their scope only. Then the
  shared practices and the footer. The platform map, the per-system loop drawings, the "real
  output" section and the closing section go.
- Project pages keep their content, template and their own explanatory drawings; "Where it
  sits in the platform" becomes a short text list of the layer and its neighbours, with no map.
- Link preview cards without maps: the home card shows the logo, the headline and the built
  systems as a list; a project card shows the logo and the system's icon, name, tagline and
  figures.
- Unused components, styles and tests for the map are removed; tests cover the new home page.

## Observable outcome

`/` shows no diagram: a hero with the logo and a list of every system by layer, generated from
the registry. Project pages show where a system sits as text. The preview images and icons
carry the new logo.

## Out of scope

- The content, commands, limits and explanatory drawings of the project pages.
- New diagrams anywhere, a dark theme, or any client-side script.
- Deployment: the live checks wait for the owner to publish.
