<!-- markdownlint-disable-file MD013 -- ./flow reads every task and evidence row as one line. -->

# Tasks: a simpler home page

## 1. Logo

- [ ] 1.1 Logo mark in `public/favicon.svg`, used by the header brand and the touch icon

## 2. Home page

- [ ] 2.1 Hero with the logo, the general statement, the links and the totals as text
- [ ] 2.2 Systems list by layer from the registry; planned rows with their scope only
- [ ] 2.3 Practices kept; the map, glyphs, real output and closing sections removed with their components and styles
- [ ] 2.4 Header link to `/#systems`; menu and footer still generated from the registry

## 3. Project pages

- [ ] 3.1 "Where it sits in the platform" as a text list of the layer and its neighbours; the mini map and its styles removed

## 4. Link previews

- [ ] 4.1 `tools/og/render.mjs`: home card with the logo, headline and built systems; project cards with the logo and no map; images and touch icon regenerated
- [ ] 4.2 README: the home page and the registry's outputs

## 5. Verification

- [ ] 5.1 Build tests: systems list, planned rows, no diagram on /, logo, where it sits as text; map tests removed
- [ ] 5.2 Failure scenarios broken on purpose once and restored
- [ ] 5.3 Local preview screenshotted at 1440 and 390 pixels for all six pages, reviewed in at least two rounds
- [ ] 5.4 Live site checked after deployment

## Evidence

- BLOCKED | The systems list is generated from the registry | not run yet | -
- BLOCKED | Planned slots show only their scope | not run yet | -
- BLOCKED | A planned slot with a link fails the build tests | not run yet | -
- BLOCKED | One registry entry adds a system everywhere | not run yet | -
- BLOCKED | The home page totals follow the project facts | not run yet | -
- BLOCKED | The home page draws no diagram | not run yet | -
- BLOCKED | A diagram on the home page fails the build tests | not run yet | -
- BLOCKED | Every page reads well on a phone after the change | not run yet | -
- BLOCKED | The live site serves the simpler home page | waits for deployment | -
- BLOCKED | One logo everywhere | not run yet | -
- BLOCKED | A page without its logo fails the build tests | not run yet | -
- BLOCKED | Every system page follows the template | not run yet | -
- BLOCKED | Where it sits is a list, not a map | not run yet | -
- BLOCKED | A map in where it sits fails the build tests | not run yet | -
- BLOCKED | Every page has a link preview | not run yet | -
- BLOCKED | A page without its preview image fails the build tests | not run yet | -
- BLOCKED | Preview cards carry the logo and no map | not run yet | -
- BLOCKED | Link crawlers get the preview from the live site | waits for deployment | -
