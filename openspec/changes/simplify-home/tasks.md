<!-- markdownlint-disable-file MD013 -- ./flow reads every task and evidence row as one line. -->

# Tasks: a simpler home page

## 1. Logo

- [x] 1.1 Logo mark in `public/favicon.svg`, used by the header brand and the touch icon

## 2. Home page

- [x] 2.1 Hero with the logo, the general statement, the links and the totals as text
- [x] 2.2 Systems list by layer from the registry; planned rows with their scope only
- [x] 2.3 Practices kept; the map, glyphs, real output and closing sections removed with their components and styles
- [x] 2.4 Header link to `/#systems`; menu and footer still generated from the registry

## 3. Project pages

- [x] 3.1 "Where it sits in the platform" as a text list of the layer and its neighbours; the mini map and its styles removed

## 4. Link previews

- [x] 4.1 `tools/og/render.mjs`: home card with the logo, headline and built systems; project cards with the logo and no map; images and touch icon regenerated
- [x] 4.2 README: the home page and the registry's outputs

## 5. Verification

- [x] 5.1 Build tests: systems list, planned rows, no diagram on /, logo, where it sits as text; map tests removed
- [x] 5.2 Failure scenarios broken on purpose once and restored
- [x] 5.3 Local preview screenshotted at 1440 and 390 pixels for all six pages, reviewed in at least two rounds
- [x] 5.4 Live site checked after deployment

## Evidence

- PASS | The systems list is generated from the registry | scripts/dev ./check at 982b5a1 (astro check, prettier, markdownlint, astro build, html-validate, node --test) | test "the systems list on / has a row for every registry entry, in its layer" passes: 5 layer sections with ids foundation to delivery, 12 rows for 12 registry entries in registry order; each of the 5 built rows has a Lucide icon, links /cni, /mesh, /tidedb, /perfcache or /lumen, and shows its name, tagline, status, lines of Rust and tests; 21 of 21 tests pass
- PASS | Planned slots show only their scope | test at 982b5a1 and reading dist/index.html | test "planned slots show only their scope, with no link, name, version or figures" passes: the 7 planned rows read exactly "Planned" plus their scope with no link and no digit, and the systems menu on all six pages lists the 7 planned slots without links
- PASS | A planned slot with a link fails the build tests | .local/break-simplify.sh in scripts/dev at 982b5a1: the planned row's scope rendered as a link to /, astro build and node --test, then the file restored | 20 pass, 1 fail ("planned slots show only their scope, with no link, name, version or figures"); restored, 21 pass
- PASS | One registry entry adds a system everywhere | .local/break-simplify.sh at 982b5a1: one planned observability entry added to src/data/stack.ts and nothing else, rebuilt, counted in dist, then the file restored | the entry appears 3 times on / (systems list, menu, footer) and 3 times on /cni and /lumen (menu, footer, where it sits); / says "5 systems built · 8 planned", "5 built and 8 planned", the menu "5 built · 8 planned" and the footer "13 systems in five layers"; 21 of 21 tests still pass
- PASS | The home page totals follow the project facts | test at 982b5a1 | test "the home page totals equal the sums of the project facts" passes: id="total-rust" 55,600 and id="total-tests" 610 in the intro equal the sums of rustLines and tests in plexus.ts, mesh.ts, tidedb.ts, perfcache.ts and lumen.ts
- PASS | The home page draws no diagram | test at 982b5a1 | test "the home page draws no diagram" passes: every svg in main on / is an inline icon (class "icon"), the only image is /favicon.svg and there is no figure; PlatformMap.astro, Glyph.astro and src/data/glyphs.ts are deleted
- PASS | A diagram on the home page fails the build tests | .local/break-simplify.sh at 982b5a1: an svg drawing inserted before the intro logo, astro build and node --test, then restored | 20 pass, 1 fail ("the home page draws no diagram"); restored, 21 pass
- PASS | Every page reads well on a phone after the change | headless Chromium (stack-shot image, .local/designs/site-shot.mjs) against scripts/dev wrangler pages dev on :8788 at 982b5a1, all six pages at 1440 and 390 pixels, with and without reduced motion, screenshots reviewed in three rounds (r1, r3, r5) | no errors: scrollWidth equals the viewport on every page and width, and no element outside pre, tables or drawings extends past it; at 390 the systems list is one column (icon, name and tagline, status, figures) and planned rows show scope then status
- PASS | The live site serves the simpler home page | after the owner approved publishing, main was pushed at 82d68ac and Cloudflare served it within ~105 s; curl -I and curl of `https://stack.andreibadescu.com/`, /cni, /mesh, /tidedb, /perfcache and /lumen | every page answered HTTP/2 200; the home page h1 reads "A Kubernetes platform, built from scratch in Rust." and carries the systems list (`id="systems"`); the response carries `content-security-policy: default-src 'none'; style-src 'self'; img-src 'self'; font-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'; upgrade-insecure-requests`; 0 `<script` tags on all six pages
- PASS | One logo everywhere | test at 982b5a1 and the images opened | test "one logo everywhere" passes: all six pages link /favicon.svg as icon, /apple-touch-icon.png as touch icon and show /favicon.svg in the header brand; the touch icon is a 180×180 PNG; tools/og/render.mjs reads public/favicon.svg for the cards and the touch icon; the six cards and the touch icon show the stacked S mark
- PASS | A page without its logo fails the build tests | .local/break-simplify.sh at 982b5a1: public/favicon.svg moved away, astro build and node --test, then moved back | 19 pass, 2 fail ("one logo everywhere", "stylesheets and images on every page come from this origin"); restored, 21 pass
- PASS | Every system page follows the template | test at 982b5a1 | test "every system page follows the template, in its layer colour" passes: /cni and /mesh carry l-network, /tidedb and /perfcache l-data, /lumen l-observability, and each has does, works, try, tested, engineering, roadmap, docs and platform in that order
- PASS | Where it sits is a list, not a map | test at 982b5a1 and screenshots | test "where it sits is a list of the layer and its neighbours, not a map" passes on all five system pages: the section names the layer, links every other built system of the layer and its neighbouring layers, lists their planned scopes, and every svg in it is an icon; the .mm styles are gone
- PASS | A map in where it sits fails the build tests | .local/break-simplify.sh at 982b5a1: an svg drawing inserted before the neighbours list in ProjectPage.astro, astro build and node --test, then restored | 20 pass, 1 fail ("where it sits is a list of the layer and its neighbours, not a map"); restored, 21 pass
- PASS | Every page has a link preview | test at 982b5a1 | test "every page has a link preview with its own 1200×630 PNG" passes for all six pages, each with its own `https://stack.andreibadescu.com/og/NAME.png`, a 1200×630 PNG in the build
- PASS | A page without its preview image fails the build tests | .local/break-simplify.sh at 982b5a1: public/og/lumen.png moved away, astro build and node --test, then moved back | 20 pass, 1 fail ("every page has a link preview with its own 1200×630 PNG"); restored, 21 pass
- PASS | Preview cards carry the logo and no map | scripts/dev npm run og at 2ece592 and the six images opened | the home card shows the logo, "A Kubernetes platform, built from scratch in Rust", the totals and the 5 built systems as rows (icon, name, short tagline, status); each project card shows the logo, its layer, icon, name, tagline, points and figure pills; no card draws a map
- PASS | Link crawlers get the preview from the live site | curl with the user agent `LinkedInBot/1.0 (compatible; Mozilla/5.0; Apache-HttpClient +http://www.linkedin.com)` fetched `https://stack.andreibadescu.com/` and its og:image after Cloudflare built 82d68ac | page 200 with og:type, og:site_name, og:locale, og:title, og:description, og:url, og:image with type, width, height and alt, and twitter:card, title, description, image and alt; the image `https://stack.andreibadescu.com/og/index.png` answered 200 image/png, 70,015 bytes, a 1200 x 630 PNG showing the logo, the headline and the five built systems as a list, with no map
