// Renders the link preview images (public/og/NAME.png, 1200×630) and the Apple touch icon from
// the registry and the logo, in the site's white style: the home card lists the built systems;
// a project card shows its layer, icon, name, tagline, points and figures.
// Run it in the development container after changing a fact:
//   scripts/dev npm run og
// The container's Debian fonts (Inter, Inter Display, JetBrains Mono) make the output
// reproducible. Layer colours are read from src/styles/global.css, where they are defined.
import { mkdirSync, readFileSync } from 'node:fs';
import sharp from 'sharp';
import {
  owner,
  layers,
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

// The home card: the headline, the totals and every built system as a list, one row each.
function homeCard() {
  const top = 262;
  const rowH = 66;
  const rows = projects
    .map((p, i) => {
      const c = palette[p.layer];
      const y = top + i * rowH;
      const k = statusKey(p);
      const rel = releaseLabel(p);
      const status = rel ? `${statusText[k]} · ${rel}` : statusText[k];
      return `${i ? `<path d="M72 ${y - 11} H${W - 72}" stroke="${RULE}" stroke-width="1"/>` : ''}
<rect x="72" y="${y}" width="44" height="44" rx="11" fill="${c.tint}"/>
${icon(p.icon, 82, y + 10, 24, c.ink, 1.9)}
${text(136, y + 20, p.name, { size: 21, weight: 650 })}
${text(136, y + 41, p.tagline.replace(/:.*$/, '.'), { size: 16, fill: INK3 })}
${text(W - 72, y + 28, status, { size: 15, weight: 500, family: 'JetBrains Mono', fill: c.ink, anchor: 'end' })}`;
    })
    .join('\n');
  const body = `
${text(72, 168, 'A Kubernetes platform, built from scratch in Rust', { size: 46, weight: 700, family: 'Inter Display' })}
${text(72, 208, `${totals.projects} systems built · ${totals.planned} planned · ${totals.rustLines} lines of Rust · ${totals.tests} tests`, { size: 17, family: 'JetBrains Mono', fill: INK3 })}
${rows}`;
  return frame(body);
}

function projectCard(p) {
  const l = layers.find((x) => x.id === p.layer);
  const c = palette[l.id];
  const tagline = wrap(p.tagline, 60, 3);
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
    const lines = wrap(point, 84);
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
${pillSvg}`;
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
