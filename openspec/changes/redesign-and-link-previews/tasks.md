<!-- markdownlint-disable-file MD013 -- ./flow reads every task and evidence row as one line. -->

# Tasks: a platform design and link previews

## 1. Foundations

- [ ] 1.1 Registry `src/data/stack.ts` with layers, built systems, planned slots, totals and an icon per layer and entry; summaries in each `src/data/<system>.ts`; lumen's facts in `src/data/lumen.ts`
- [ ] 1.2 Icons: `lucide-static` (published at least seven days ago, pinned), `src/data/icons.ts` and `src/components/Icon.astro`, inlined at build time
- [ ] 1.3 Fonts: Fontsource Inter (optical size) and JetBrains Mono, loaded from the layout

## 2. Design

- [ ] 2.1 Stylesheet: layer colours, type, header and systems menu, footer, terminals, drawings, motion inside the reduced-motion guard, phone layout
- [ ] 2.2 Layout: systems menu, footer and Open Graph and Twitter tags from the registry
- [ ] 2.3 Home page: hero, platform map, catalogue by layer, real output, practices
- [ ] 2.4 Project template with layer bar, hero, facts, sections, generated roadmap and where it sits; /cni, /mesh, /tidedb and /perfcache on it with their diagrams restyled and looping
- [ ] 2.5 /lumen on the template from `src/data/lumen.ts`, with honest empty states

## 3. Link previews

- [ ] 3.1 Development image: Debian `fonts-inter`, `fonts-jetbrains-mono` and `fontconfig` from the pinned snapshot
- [ ] 3.2 `tools/og/render.mjs` and `npm run og`: one 1200×630 PNG per page in the white style and the touch icon, from the registry; images committed under `public/og/`
- [ ] 3.3 README: the pages, and how to regenerate the images after changing a fact

## 4. Verification

- [ ] 4.1 Build tests: map, planned slots, navigation, template, lumen, previews, fonts, motion guard, totals, wording
- [ ] 4.2 Failure scenarios broken on purpose once and restored
- [ ] 4.3 Local preview checked at 1440 and 390 pixels for all six pages
- [ ] 4.4 Live site checked after deployment; record evidence for every scenario below

## Evidence
