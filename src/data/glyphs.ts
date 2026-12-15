// A small looping drawing per system (src/components/Glyph.astro), keyed by its accent. The SVG
// uses classes only; the stylesheet colours and animates it.
import type { Accent } from './stack.ts';

export const glyphs: Partial<Record<Accent, { caption: string; svg: string }>> = {
  cni: {
    caption: 'pod to pod across nodes, routed, no tunnel',
    svg: '<rect class="gs" x="1" y="5" width="64" height="34" rx="7"/><rect class="gs" x="95" y="5" width="64" height="34" rx="7"/><rect class="gt" x="9" y="14" width="18" height="16" rx="4"/><rect class="gt" x="35" y="14" width="18" height="16" rx="4"/><rect class="gt" x="107" y="14" width="18" height="16" rx="4"/><rect class="gn" x="133" y="14" width="18" height="16" rx="4"/><path class="gl" d="M65 22 H95"/><path class="gp gp1" pathLength="100" d="M18 22 H116"/>',
  },
  mesh: {
    caption: 'mutual TLS between sidecar proxies',
    svg: '<rect class="gs" x="1" y="5" width="58" height="34" rx="7"/><rect class="gs" x="101" y="5" width="58" height="34" rx="7"/><rect class="gn" x="7" y="11" width="20" height="22" rx="4"/><rect class="gt" x="33" y="11" width="20" height="22" rx="4"/><rect class="gt" x="107" y="11" width="20" height="22" rx="4"/><rect class="gn" x="133" y="11" width="20" height="22" rx="4"/><path class="gl" d="M53 22 H107"/><rect class="gw" x="71" y="13" width="18" height="18" rx="3"/><path class="ga" d="M76 21 v-3 a4 4 0 0 1 8 0 v3"/><rect class="gf" x="74" y="20" width="12" height="9" rx="2"/><path class="gp gp1" pathLength="100" d="M43 22 H117"/><path class="gp gp2" pathLength="100" d="M117 22 H43"/>',
  },
  tidedb: {
    caption: 'every key on three nodes of a hash ring',
    svg: '<path class="gl" d="M4 22 H58"/><path class="gp gp1" pathLength="100" d="M4 22 H58"/><g class="ring"><circle class="gs" cx="80" cy="22" r="16"/><circle class="gr gr1" cx="80" cy="6" r="4.5"/><circle class="gr gr2" cx="93.9" cy="30" r="4.5"/><circle class="gr gr3" cx="66.1" cy="30" r="4.5"/></g><rect class="gt sst s1" x="112" y="9" width="44" height="5" rx="2.5"/><rect class="gt sst s2" x="112" y="19.5" width="32" height="5" rx="2.5"/><rect class="gt sst s3" x="112" y="30" width="40" height="5" rx="2.5"/>',
  },
  perfcache: {
    caption: 'a write, then pushed invalidations to every L1',
    svg: '<rect class="gt l1 l1a" x="6" y="3" width="40" height="12" rx="3"/><rect class="gt l1 l1b" x="60" y="3" width="40" height="12" rx="3"/><rect class="gt l1 l1c" x="114" y="3" width="40" height="12" rx="3"/><rect class="gf2" x="36" y="30" width="88" height="12" rx="3"/><path class="gl" d="M62 30 V23 H26 V15"/><path class="gl" d="M80 15 V30"/><path class="gl" d="M98 30 V23 H134 V15"/><path class="gp gp1" pathLength="100" d="M80 15 V30"/><path class="gp gp2" pathLength="100" d="M62 30 V23 H26 V15"/><path class="gp gp3" pathLength="100" d="M98 30 V23 H134 V15"/>',
  },
  lumen: {
    caption: 'scrape, store, query',
    svg: '<path class="gs" d="M2 40 H158"/><path class="gs tick" d="M10 40 v-3 M30 40 v-3 M50 40 v-3 M70 40 v-3 M90 40 v-3 M110 40 v-3 M130 40 v-3 M150 40 v-3"/><path class="gline" pathLength="100" d="M2 31 L18 27 L34 29 L50 19 L66 23 L82 15 L98 21 L114 12 L130 17 L146 9 L158 11"/><circle class="gdot d1" cx="50" cy="19" r="2.2"/><circle class="gdot d2" cx="98" cy="21" r="2.2"/><circle class="gdot d3" cx="146" cy="9" r="2.2"/>',
  },
};
