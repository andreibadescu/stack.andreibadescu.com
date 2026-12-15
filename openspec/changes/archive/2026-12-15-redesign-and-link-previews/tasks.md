<!-- markdownlint-disable-file MD013 -- ./flow reads every task and evidence row as one line. -->

# Tasks: a platform design and link previews

## 1. Foundations

- [x] 1.1 Registry `src/data/stack.ts` with layers, built systems, planned slots, totals and an icon per layer and entry; summaries in each `src/data/<system>.ts`; lumen's facts in `src/data/lumen.ts`
- [x] 1.2 Icons: `lucide-static` (published at least seven days ago, pinned), `src/data/icons.ts` and `src/components/Icon.astro`, inlined at build time
- [x] 1.3 Fonts: Fontsource Inter (optical size) and JetBrains Mono, loaded from the layout

## 2. Design

- [x] 2.1 Stylesheet: layer colours, type, header and systems menu, footer, terminals, drawings, motion inside the reduced-motion guard, phone layout
- [x] 2.2 Layout: systems menu, footer and Open Graph and Twitter tags from the registry
- [x] 2.3 Home page: hero, platform map, catalogue by layer, real output, practices
- [x] 2.4 Project template with layer bar, hero, facts, sections, generated roadmap and where it sits; /cni, /mesh, /tidedb and /perfcache on it with their diagrams restyled and looping
- [x] 2.5 /lumen on the template from `src/data/lumen.ts`, with honest empty states

## 3. Link previews

- [x] 3.1 Development image: Debian `fonts-inter`, `fonts-jetbrains-mono` and `fontconfig` from the pinned snapshot
- [x] 3.2 `tools/og/render.mjs` and `npm run og`: one 1200×630 PNG per page in the white style and the touch icon, from the registry; images committed under `public/og/`
- [x] 3.3 README: the pages, and how to regenerate the images after changing a fact

## 4. Verification

- [x] 4.1 Build tests: map, planned slots, navigation, template, lumen, previews, fonts, motion guard, totals, wording
- [x] 4.2 Failure scenarios broken on purpose once and restored
- [x] 4.3 Local preview checked at 1440 and 390 pixels for all six pages
- [x] 4.4 Live site checked after deployment; record evidence for every scenario below

## Evidence

- PASS | The platform map is drawn from the registry | scripts/dev ./check at 5d7fa28 (astro build, html-validate, node --test) | test "the platform map has a tile with an icon for every registry entry, in its layer" passes: 12 tiles for 12 registry entries, each inside its layer's section in registry order with an inline Lucide icon; the 5 built tiles link /cni, /mesh, /tidedb, /perfcache and /lumen and name Released or In development; 18 of 18 tests pass
- PASS | Planned slots show only their scope | test at 5d7fa28 and reading dist/index.html | test "planned slots show only their scope, with no link, name, version or figures" passes: the 7 planned tiles read exactly "Planned" plus their scope with no link and no digit, and the systems menu on all six pages lists the 7 planned slots without links; the catalogue shows them the same way
- PASS | A planned slot with a link fails the build tests | .local/break.sh in scripts/dev at 5d7fa28: the planned tile's scope rendered as a link to /, astro build and node --test, then the file restored | 17 pass, 1 fail ("planned slots show only their scope, with no link, name, version or figures"); after restoring, 18 pass
- PASS | One registry entry adds a system everywhere | added one planned observability entry to src/data/stack.ts and nothing else, rebuilt in scripts/dev, counted it in dist, then restored the file | the entry appears 4 times on / (map tile, catalogue row, systems menu, footer) and 4 times on /cni and /lumen (menu, footer, the where-it-sits map and its neighbours); / says 13 systems in 5 layers and the menu 5 built · 8 planned; 18 of 18 tests still pass
- PASS | The home page totals follow the project facts | test at 5d7fa28 | test "the home page totals equal the sums of the project facts" passes: id="total-rust" 55,600 and id="total-tests" 610 equal the sums of rustLines and tests in plexus.ts, mesh.ts, tidedb.ts, perfcache.ts and lumen.ts
- PASS | Every page navigates by layer without scripts | test at 5d7fa28, and headless Chromium (pinned shot image) opening the menu on /tidedb at 1440 and 390 pixels against wrangler pages dev | test "every page navigates by layer without scripts" passes: each of the six pages has a details menu linking all five layers (/#foundation to /#delivery), the five built systems and the seven planned scopes, and each project page has a layer bar linking the built systems of its layer; the opened menu shows five layer columns at 1440 and one column at 390, the current page underlined, with no script on any page
- PASS | Every system page follows the template | test at 5d7fa28 | test "every system page follows the template, in its layer colour" passes: /cni and /mesh carry l-network, /tidedb and /perfcache l-data, /lumen l-observability, and each has does, works, try, tested, engineering, roadmap, docs and platform in that order (extras: yaml on /mesh, performance on /tidedb, benchmark and settings on /perfcache; limits on /tidedb and /perfcache)
- PASS | The lumen page is at /lumen | curl -I and curl `http://127.0.0.1:8788/lumen` from scripts/dev wrangler pages dev at 5d7fa28, and the build test | HTTP/1.1 200, title "lumen · An observability stack in Rust", the CSP header served; test "the lumen page is served at /lumen with its facts and the index lists it" passes: tagline, In development, 17,100 lines, 167 automated tests and all 9 roadmap steps from src/data/lumen.ts, and / links /lumen
- PASS | The lumen page links no repository | test at 5d7fa28, and .local/break.sh adding a link to github.com/andreibadescu/lumen then restoring | test "the lumen page links no repository and says what is not public yet" passes: the only GitHub link is the owner's profile in the header and footer, and the page says No public repository yet, Nothing to install yet and No public documentation yet; with the link added, 17 pass and 1 fails; restored, 18 pass
- PASS | Every page has a link preview | test at 5d7fa28 and the six images opened | test "every page has a link preview with its own 1200×630 PNG" passes for all six pages, each with its own `https://stack.andreibadescu.com/og/NAME.png`; public/og holds index, cni, mesh, tidedb, perfcache and lumen, 1200×630, rendered by scripts/dev npm run og in the white style (the home card is the 2D platform map, project cards show layer, icon, name, tagline, points, figures and a small map with their tile marked)
- PASS | A page without its preview image fails the build tests | .local/break.sh at 5d7fa28: public/og/lumen.png moved away, astro build and node --test, then moved back | 17 pass, 1 fail ("every page has a link preview with its own 1200×630 PNG"); after restoring, 18 pass
- PASS | Link crawlers get the preview from the live site | after the owner approved publishing, main was pushed at 477fc23 and Cloudflare served it within ~75 s; curl with the user agent `LinkedInBot/1.0 (compatible; Mozilla/5.0; Apache-HttpClient +http://www.linkedin.com)` fetched `https://stack.andreibadescu.com/` and its og:image, and the og images of the five project pages | page 200 with og:type, og:site_name, og:locale, og:title, og:description, og:url, og:image `https://stack.andreibadescu.com/og/index.png` with type, width 1200, height 630 and alt, and twitter:card summary_large_image with title, description, image and alt; the image answered 200 image/png, 95,533 bytes, a 1200 x 630 PNG showing the white platform card; /og/cni.png, mesh.png, tidedb.png, perfcache.png and lumen.png all answered 200 to the same user agent
- PASS | Fonts come from this origin | test at 5d7fa28 | test "fonts come from this origin" passes: every @font-face source is a /_astro/ woff2 file present in dist (Inter with its optical-size axis and JetBrains Mono from Fontsource)
- PASS | Motion stops when the visitor asks for less | test at 5d7fa28, and headless Chromium against wrangler pages dev with prefers-reduced-motion emulated as no-preference and as reduce, counting document.getAnimations() on all six pages at 390 and 1440 pixels | test "motion lives only inside the reduced-motion guard" passes; with no preference the pages run 9 to 70 animations, with reduce 0 on every page and width, every section is visible, and the only elements left at opacity 0 are the map's decorative request and telemetry dots
- PASS | An animation outside the motion guard fails the build tests | .local/break.sh at 5d7fa28: ".hero { animation: fade 1s both; }" appended outside the guard, astro build and node --test, then the stylesheet restored | 17 pass, 1 fail ("motion lives only inside the reduced-motion guard"); after restoring, 18 pass
- PASS | Every page reads well on a phone | headless Chromium (puppeteer-core in the pinned shot image) against wrangler pages dev at 5d7fa28, all six pages at 390 and 1440 pixels, screenshots reviewed in three rounds | scrollWidth 390 of 390 and 1440 of 1440 on all six pages, with and without reduced motion; at 390 only pre blocks, the benchmark table and the system drawings extend past the viewport, inside their scrolling frames
- PASS | No page describes a project as derived from another | test at 5d7fa28 | test "no page describes a project as derived from another" passes on all six pages
- PASS | The live site serves the new design | curl -I and curl of `https://stack.andreibadescu.com/`, /cni, /mesh, /tidedb, /perfcache and /lumen after Cloudflare built 477fc23 | every page answered HTTP/2 200; the home page carries the new headline "A Kubernetes platform, built from scratch, layer by layer"; the response carries `content-security-policy: default-src 'none'; style-src 'self'; img-src 'self'; font-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'; upgrade-insecure-requests`; 0 `<script` tags on all six pages
