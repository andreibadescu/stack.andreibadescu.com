// Renders the link preview images (public/og/NAME.png, 1200×630) and the Apple touch icon from
// the registry, in the site's white style: the home card is the platform map, a project card
// shows its layer, icon, name, tagline and figures next to a small map with its tile marked.
// Run it in the development container after changing a fact:
//   scripts/dev npm run og
// The container's Debian fonts (Inter, Inter Display, JetBrains Mono) make the output
// reproducible. Layer colours are read from src/styles/global.css, where they are defined.
import { mkdirSync, readFileSync } from 'node:fs';
import sharp from 'sharp';
import {
  owner,
  layers,
  inLayer,
  projects,
  totals,
  statusKey,
  statusText,
  releaseLabel,
} from '../../src/data/stack.ts';
import { icons } from '../../src/data/icons.ts';

const root = new URL('../../', import.meta.url);
const W = 1200;
const H = 630;
const INK = '#111418';
const INK2 = '#353a42';
const INK3 = '#555b64';
const INK4 = '#6a7079';
const RULE = '#d9dce1';
const PLATE = '#f7f8f9';

// --network, --network-ink, --network-tint, ... from the stylesheet.
const css = readFileSync(new URL('src/styles/global.css', root), 'utf8');
const colour = (name) => {
  const m = css.match(new RegExp(`--${name}:\\s*(#[0-9a-f]{6})`, 'i'));
  if (!m) throw new Error(`no --${name} in global.css`);
  return m[1];
};
const palette = Object.fromEntries(
  layers.map((l) => [
    l.id,
    {
      main: colour(l.id),
      ink: colour(`${l.id}-ink`),
      tint: colour(`${l.id}-tint`),
      line: colour(`${l.id}-line`),
      wash: colour(`${l.id}-wash`),
      edge: colour(`${l.id}-edge`),
    },
  ]),
);

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const pad = (i) => String(i + 1).padStart(2, '0');
const favicon = `data:image/svg+xml;base64,${readFileSync(new URL('public/favicon.svg', root)).toString('base64')}`;

const icon = (name, x, y, size, color, width = 2) =>
  `<g transform="translate(${x} ${y}) scale(${size / 24})" color="${color}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round">${icons[name]}</g>`;

// Greedy word wrap by an estimated character budget per line, with an ellipsis past `max` lines.
function wrap(text, budget, max = Infinity) {
  const lines = [];
  let line = '';
  for (const word of text.split(' ')) {
    if (line && `${line} ${word}`.length > budget) {
      lines.push(line);
      line = word;
    } else line = line ? `${line} ${word}` : word;
  }
  if (line) lines.push(line);
  if (lines.length > max) {
    const kept = lines.slice(0, max);
    kept[max - 1] = `${kept[max - 1].replace(/[,;:]?$/, '')}…`;
    return kept;
  }
  return lines;
}

const text = (x, y, s, { size = 16, weight = 400, fill = INK, family = 'Inter', anchor } = {}) =>
  `<text x="${x}" y="${y}" font-family="${family}" font-size="${size}" font-weight="${weight}" fill="${fill}"${anchor ? ` text-anchor="${anchor}"` : ''}>${esc(s)}</text>`;

function header() {
  return `<image href="${favicon}" x="72" y="54" width="38" height="38"/>
${text(124, 81, owner.name, { size: 23, weight: 600 })}
${text(124 + owner.name.length * 12.6 + 14, 81, '/ Stack', { size: 23, weight: 400, fill: INK4 })}
${text(W - 72, 80, 'stack.andreibadescu.com', { size: 18, family: 'JetBrains Mono', fill: INK4, anchor: 'end' })}`;
}

const frame = (
  body,
) => `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<rect width="${W}" height="${H}" fill="#ffffff"/>
${header()}
${body}
</svg>`;

// The platform map in a box: core layers stacked bottom to top in the middle, cross-cutting
// layers as columns. Compact maps draw icons only and mark one system.
function platformMap(x, y, w, h, { compact = false, mark } = {}) {
  const gap = compact ? 12 : 24;
  const side = compact ? Math.round(w * 0.17) : 172;
  const coreX = x + side + gap;
  const coreW = w - 2 * (side + gap);
  const core = layers.filter((l) => l.place === 'core');
  const rowGap = compact ? 8 : 10;
  const rowH = (h - rowGap * (core.length - 1)) / core.length;
  const out = [];

  const head = (l, lx, ly) => {
    const p = palette[l.id];
    if (compact) return icon(l.icon, lx + 10, ly + 9, 13, p.main);
    return `${icon(l.icon, lx + 12, ly + 11, 16, p.main)}
${text(lx + 34, ly + 24, pad(layers.indexOf(l)), { size: 12, weight: 500, family: 'JetBrains Mono', fill: p.ink })}
${text(lx + 58, ly + 24, l.name, { size: 15, weight: 650 })}`;
  };

  const tile = (e, l, tx, ty, tw, th) => {
    const p = palette[l.id];
    const marked = mark && e.kind === 'built' && e.accent === mark;
    if (e.kind === 'planned') {
      const box = `<rect x="${tx}" y="${ty}" width="${tw}" height="${th}" rx="${compact ? 6 : 9}" fill="#ffffff" stroke="${p.line}" stroke-width="1.5" stroke-dasharray="5 4"/>`;
      if (compact)
        return `${box}${icon(e.icon, tx + tw / 2 - 7, ty + th / 2 - 7, 14, '#9aa0a8', 1.8)}`;
      const scope = wrap(e.what, Math.floor((tw - 24) / 6.4), 2)
        .map((line, i) => text(tx + 12, ty + 48 + i * 15, line, { size: 12.5, fill: INK3 }))
        .join('');
      return `${box}${icon(e.icon, tx + 12, ty + 11, 17, '#8a9099', 1.8)}
${text(tx + 36, ty + 25, 'Planned', { size: 12, family: 'JetBrains Mono', fill: INK4 })}${scope}`;
    }
    const fill = marked ? p.main : '#ffffff';
    const box = `<rect x="${tx}" y="${ty}" width="${tw}" height="${th}" rx="${compact ? 6 : 9}" fill="${fill}" stroke="${marked ? p.main : p.main}" stroke-width="${marked ? 2 : 1.5}"/>`;
    if (compact)
      return `${box}${icon(e.icon, tx + tw / 2 - 8, ty + th / 2 - 8, 16, marked ? '#ffffff' : p.main, 2)}`;
    const k = statusKey(e);
    const rel = releaseLabel(e);
    const status = k === 'released' && rel ? `${statusText[k]} ${rel}` : statusText[k];
    const done = e.roadmap.filter((s) => s.status === 'done').length;
    const cw = (tw - 24 - (e.roadmap.length - 1) * 3) / e.roadmap.length;
    const steps =
      th > 120
        ? `${e.roadmap
            .map(
              (s, i) =>
                `<rect x="${tx + 12 + i * (cw + 3)}" y="${ty + th - 54}" width="${cw}" height="7" rx="2" fill="${s.status === 'done' ? p.main : '#ffffff'}" stroke="${s.status === 'done' ? p.main : p.line}" stroke-width="1"${s.status === 'done' ? '' : ' stroke-dasharray="3 2"'}/>`,
            )
            .join(
              '',
            )}${text(tx + 12, ty + th - 34, `${done} of ${e.roadmap.length} steps done`, { size: 12, family: 'JetBrains Mono', fill: INK4 })}`
        : '';
    const dot =
      k === 'released'
        ? `<circle cx="${tx + 17}" cy="${ty + th - 17}" r="4.5" fill="${p.main}"/>`
        : `<circle cx="${tx + 17}" cy="${ty + th - 17}" r="4" fill="#ffffff" stroke="${p.main}" stroke-width="1.5"/><path d="M${tx + 17} ${ty + th - 21} a4 4 0 0 0 0 8 z" fill="${p.main}"/>`;
    return `${box}${icon(e.icon, tx + 12, ty + 12, 19, p.main)}
${text(tx + 38, ty + 28, e.name, { size: 16, weight: 650 })}
${steps}${dot}${text(tx + 28, ty + th - 13, status, { size: 12, family: 'JetBrains Mono', fill: p.ink })}`;
  };

  // Core layers, bottom to top, with the request lane on their left.
  core.forEach((l, i) => {
    const ly = y + h - (i + 1) * rowH - i * rowGap;
    const p = palette[l.id];
    const live = inLayer(l.id).some((e) => e.kind === 'built');
    out.push(
      `<rect x="${coreX}" y="${ly}" width="${coreW}" height="${rowH}" rx="${compact ? 8 : 12}" fill="${live ? p.wash : '#ffffff'}" stroke="${live ? p.edge : p.line}" stroke-width="1.5"${live ? '' : ' stroke-dasharray="6 5"'}/>`,
      head(l, coreX + (compact ? 0 : 26), ly),
    );
    const entries = inLayer(l.id);
    if (compact) {
      const size = Math.min((coreW - 30 - 10 - 3 * 8) / 4, rowH - 16);
      entries.forEach((e, j) =>
        out.push(tile(e, l, coreX + 30 + j * (size + 8), ly + (rowH - size) / 2, size, size)),
      );
    } else {
      const tw = (coreW - 52 - (entries.length - 1) * 10) / Math.max(entries.length, 4);
      entries.forEach((e, j) =>
        out.push(tile(e, l, coreX + 40 + j * (tw + 10), ly + 36, tw, rowH - 48)),
      );
    }
    // telemetry out to observability, rollout in from delivery
    const mid = ly + rowH / 2;
    const obs = layers.find((x2) => x2.place === 'right');
    const del = layers.find((x2) => x2.place === 'left');
    if (obs)
      out.push(
        `<path d="M${coreX + coreW} ${mid} H${coreX + coreW + gap - 3}" stroke="${live ? palette[obs.id].main : RULE}" stroke-width="1.5"/>`,
      );
    if (del)
      out.push(
        `<path d="M${x + side} ${mid} H${coreX - 3}" stroke="${palette[del.id].line}" stroke-width="1.5" stroke-dasharray="4 4"/>`,
      );
  });
  const laneX = coreX + 20;
  if (!compact)
    out.push(
      `<path d="M${laneX} ${y + h - 14} V${y + 18}" stroke="${INK2}" stroke-width="2"/><path d="M${laneX - 5} ${y + 24} L${laneX} ${y + 15} L${laneX + 5} ${y + 24}" fill="none" stroke="${INK2}" stroke-width="2"/>`,
      `<rect x="${laneX - 6}" y="${y + h / 2 - 6}" width="12" height="12" rx="3" fill="${INK}" stroke="#ffffff" stroke-width="3"/>`,
    );

  // Cross-cutting columns.
  for (const l of layers.filter((x2) => x2.place !== 'core')) {
    const lx = l.place === 'left' ? x : x + w - side;
    const p = palette[l.id];
    const entries = inLayer(l.id);
    const live = entries.some((e) => e.kind === 'built');
    out.push(
      `<rect x="${lx}" y="${y}" width="${side}" height="${h}" rx="${compact ? 8 : 12}" fill="${live ? p.wash : '#ffffff'}" stroke="${live ? p.edge : p.line}" stroke-width="1.5"${live ? '' : ' stroke-dasharray="6 5"'}/>`,
      compact
        ? head(l, lx, y)
        : `${icon(l.icon, lx + 12, y + 11, 16, p.main)}${text(lx + 34, y + 24, pad(layers.indexOf(l)), { size: 12, weight: 500, family: 'JetBrains Mono', fill: p.ink })}${text(lx + 58, y + 24, l.name, { size: 15, weight: 650 })}`,
    );
    const top = compact ? 30 : 38;
    const gapY = 8;
    if (compact) {
      const size = side - 16;
      entries.forEach((e, j) =>
        out.push(tile(e, l, lx + 8, y + top + j * (size + gapY), size, size)),
      );
    } else {
      const th = (h - top - 10 - (entries.length - 1) * gapY) / entries.length;
      entries.forEach((e, j) =>
        out.push(tile(e, l, lx + 10, y + top + j * (th + gapY), side - 20, th)),
      );
    }
  }
  return out.join('\n');
}

function homeCard() {
  const body = `
${text(72, 162, 'A Kubernetes platform, built layer by layer', { size: 46, weight: 700, family: 'Inter Display' })}
${text(72, 200, `${totals.systems} systems in ${totals.layers} layers · ${totals.released} released · ${totals.inDevelopment} in development · ${totals.planned} planned · written from scratch in Rust`, { size: 17, family: 'JetBrains Mono', fill: INK3 })}
${platformMap(72, 228, W - 144, 366)}`;
  return frame(body);
}

function projectCard(p) {
  const l = layers.find((x) => x.id === p.layer);
  const c = palette[l.id];
  const tagline = wrap(p.tagline, 38, 4);
  const taglineY = 330;
  const k = statusKey(p);
  const rel = releaseLabel(p);
  const pills = [
    rel ? `${statusText[k]} · ${rel}` : statusText[k],
    `${p.rustLines} lines of Rust`,
    `${p.tests} tests`,
  ];
  let px = 72;
  const pillY = 536;
  const pillSvg = pills
    .map((label) => {
      const w = Math.round(label.length * 18 * 0.6 + 32);
      const svg = `<rect x="${px}" y="${pillY}" width="${w}" height="40" rx="20" fill="${c.wash}" stroke="${c.line}" stroke-width="1.5"/>
${text(px + 16, pillY + 26, label, { size: 18, weight: 500, family: 'JetBrains Mono', fill: c.ink })}`;
      px += w + 12;
      return svg;
    })
    .join('\n');
  // Fill the room a short tagline leaves with the card's points, whole points only.
  let py = taglineY + (tagline.length - 1) * 40 + 54;
  const points = [];
  for (const point of p.points) {
    const lines = wrap(point, 54);
    if (py + (lines.length - 1) * 28 > 500) break;
    points.push(`<rect x="74" y="${py - 9}" width="12" height="2.5" rx="1" fill="${c.main}"/>
<text x="100" y="${py}" font-family="Inter" font-size="21" font-weight="450" fill="${INK3}">${lines
      .map((line, i) => `<tspan x="100" dy="${i ? 28 : 0}">${esc(line)}</tspan>`)
      .join('')}</text>`);
    py += lines.length * 28 + 14;
  }
  const body = `
${points.join('\n')}
<rect x="72" y="128" width="4" height="26" rx="2" fill="${c.main}"/>
${icon(l.icon, 88, 129, 24, c.main)}
${text(122, 150, `${pad(layers.indexOf(l))} · ${l.name}${p.category === l.name ? '' : ` · ${p.category}`}`, { size: 21, weight: 600, fill: c.ink })}
<rect x="72" y="178" width="96" height="96" rx="22" fill="${c.tint}" stroke="${c.line}" stroke-width="2"/>
${icon(p.icon, 94, 200, 52, c.ink, 1.7)}
${text(192, 252, p.name, { size: 74, weight: 700, family: 'Inter Display' })}
<text x="72" y="${taglineY}" font-family="Inter" font-size="29" font-weight="500" fill="${INK2}">${tagline
    .map((line, i) => `<tspan x="72" dy="${i ? 40 : 0}">${esc(line)}</tspan>`)
    .join('')}</text>
${pillSvg}
${platformMap(768, 150, 360, 426, { compact: true, mark: p.accent })}`;
  return frame(body);
}

const cards = [['index', homeCard()], ...projects.map((p) => [p.accent, projectCard(p)])];

mkdirSync(new URL('public/og/', root), { recursive: true });
for (const [name, svg] of cards) {
  const file = new URL(`public/og/${name}.png`, root);
  await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(file.pathname);
  console.log(`public/og/${name}.png`);
}

// iOS draws its own rounded corners, so the touch icon fills the square.
const touch = readFileSync(new URL('public/favicon.svg', root), 'utf8').replace(
  /rx="\d+"/,
  'rx="0"',
);
await sharp(Buffer.from(touch), { density: 1200 })
  .resize(180, 180)
  .png({ compressionLevel: 9 })
  .toFile(new URL('public/apple-touch-icon.png', root).pathname);
console.log('public/apple-touch-icon.png');
