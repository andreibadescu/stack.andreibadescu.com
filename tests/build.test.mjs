// Checks on the built site: pages exist at their URLs, no scripts ship, every asset is local,
// the security headers are in place, and the home page and navigation follow the registry.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';

const page = (name) => readFileSync(new URL(`../dist/${name}`, import.meta.url), 'utf8');

test('the CNI page is served at /cni and the index lists it', () => {
  const cni = page('cni.html');
  assert.match(cni, /<title>plexus · A Kubernetes CNI in Rust<\/title>/);
  assert.match(cni, /releases\/latest\/download\/plexus\.yaml/);
  assert.match(cni, /oci:\/\/ghcr\.io\/andreibadescu\/charts\/plexus/);
  assert.match(page('index.html'), /href="\/cni"/);
});

test('the mesh page is served at /mesh and the index lists it', () => {
  const mesh = page('mesh.html');
  assert.match(mesh, /<title>plexus-mesh · A service mesh in Rust<\/title>/);
  assert.match(mesh, /examples\/local\/demo\.sh/);
  assert.match(mesh, /kubectl label namespace demo plexus-injection=enabled/);
  assert.match(mesh, /href="https:\/\/github\.com\/andreibadescu\/plexus-mesh"/);
  assert.match(page('index.html'), /href="\/mesh"/);
});

test('the TideDB page is served at /tidedb and the index lists it', () => {
  const tidedb = page('tidedb.html');
  assert.match(tidedb, /<title>TideDB · A distributed key-value database in Rust<\/title>/);
  assert.match(tidedb, /ghcr\.io\/andreibadescu\/tidedb:\d+\.\d+\.\d+/);
  assert.match(tidedb, /helm install tidedb deploy\/helm\/tidedb/);
  assert.match(tidedb, /docker compose up -d --wait/);
  assert.match(tidedb, /no\s+authentication and no TLS/);
  assert.match(
    tidedb,
    /href="https:\/\/github\.com\/andreibadescu\/tidedb\/blob\/main\/SECURITY\.md"/,
  );
  assert.match(tidedb, /href="https:\/\/github\.com\/andreibadescu\/tidedb"/);
  assert.match(page('index.html'), /href="\/tidedb"/);
});

test('the PerfCache page is served at /perfcache and the index lists it', () => {
  const perfcache = page('perfcache.html');
  assert.match(perfcache, /<title>PerfCache · A two-tier cache in Rust<\/title>/);
  assert.match(perfcache, /ghcr\.io\/andreibadescu\/perfcache:\d+\.\d+\.\d+/);
  assert.match(
    perfcache,
    /helm install perfcache \\\s+oci:\/\/ghcr\.io\/andreibadescu\/charts\/perfcache \\\s+--version \d+\.\d+\.\d+/,
  );
  assert.match(
    perfcache,
    /kubectl --namespace cache apply -f\s+(?:\\\s+)?https:\/\/raw\.githubusercontent\.com\/andreibadescu\/perfcache\/v\d+\.\d+\.\d+\/deploy\/kubernetes\/perfcache\.yaml/,
  );
  assert.match(perfcache, /no\s+authentication and no TLS/);
  assert.match(perfcache, /single\s+server/);
  assert.match(
    perfcache,
    /href="https:\/\/github\.com\/andreibadescu\/perfcache\/blob\/main\/SECURITY\.md"/,
  );
  assert.match(perfcache, /href="https:\/\/github\.com\/andreibadescu\/perfcache"/);
  assert.match(page('index.html'), /href="\/perfcache"/);
});

test('no page ships a script or an inline style', () => {
  for (const name of readdirSync(new URL('../dist/', import.meta.url)).filter((f) =>
    f.endsWith('.html'),
  )) {
    const html = page(name);
    assert.doesNotMatch(html, /<script/i, `${name} has a script`);
    assert.doesNotMatch(html, /<style/i, `${name} has an inline style block`);
    assert.doesNotMatch(html, /\sstyle="/i, `${name} has a style attribute`);
  }
});

test('stylesheets and images on every page come from this origin', () => {
  const pages = readdirSync(new URL('../dist/', import.meta.url)).filter((f) =>
    f.endsWith('.html'),
  );
  assert.ok(pages.length >= 6, 'expected the index, /cni, /mesh, /tidedb, /perfcache and /lumen');
  for (const name of pages) {
    for (const [, url] of page(name).matchAll(
      /(?:href|src)="([^"]+\.(?:css|svg|png|jpg|webp))"/g,
    )) {
      assert.ok(url.startsWith('/'), `${name}: ${url} is not local`);
      assert.ok(
        existsSync(new URL(`../dist${url}`, import.meta.url)),
        `${name}: ${url} is missing`,
      );
    }
  }
});

test('security headers forbid scripts and framing', () => {
  const headers = page('_headers');
  assert.match(headers, /Content-Security-Policy: default-src 'none';/);
  assert.doesNotMatch(headers, /script-src/);
  assert.match(headers, /frame-ancestors 'none'/);
  assert.match(headers, /X-Content-Type-Options: nosniff/);
});

const pages = () =>
  readdirSync(new URL('../dist/', import.meta.url)).filter((f) => f.endsWith('.html'));
const meta = (html, key) =>
  html.match(new RegExp(`<meta (?:property|name)="${key}" content="([^"]*)"`))?.[1];

test('every page has a link preview with its own 1200×630 PNG', () => {
  for (const name of pages()) {
    const html = page(name);
    for (const key of ['og:title', 'og:description', 'og:url', 'og:site_name', 'og:image:alt']) {
      assert.ok(meta(html, key), `${name} has no ${key}`);
    }
    assert.equal(meta(html, 'twitter:card'), 'summary_large_image', `${name}: twitter:card`);
    assert.equal(meta(html, 'og:image:width'), '1200', `${name}: og:image:width`);
    assert.equal(meta(html, 'og:image:height'), '630', `${name}: og:image:height`);
    const image = meta(html, 'og:image');
    assert.match(image ?? '', /^https:\/\/stack\.andreibadescu\.com\/og\/[a-z]+\.png$/, name);
    assert.equal(meta(html, 'twitter:image'), image, `${name}: twitter:image`);
    const file = new URL(`../dist${new URL(image).pathname}`, import.meta.url);
    assert.ok(existsSync(file), `${name}: ${image} is missing from the build`);
    const png = readFileSync(file);
    assert.equal(png.toString('latin1', 1, 4), 'PNG', `${name}: ${image} is not a PNG`);
    assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [1200, 630], image);
  }
  const images = new Set(pages().map((name) => meta(page(name), 'og:image')));
  assert.equal(images.size, pages().length, 'each page has its own preview image');
});

test('fonts come from this origin', () => {
  const dir = new URL('../dist/_astro/', import.meta.url);
  const css = readdirSync(dir)
    .filter((f) => f.endsWith('.css'))
    .map((f) => readFileSync(new URL(f, dir), 'utf8'))
    .join('\n');
  const sources = [...css.matchAll(/@font-face\s*{[^}]*?src:\s*([^;}]+)/g)].flatMap(([, src]) =>
    [...src.matchAll(/url\(([^)]+)\)/g)].map(([, url]) => url.replace(/["']/g, '')),
  );
  assert.ok(sources.length > 0, 'expected self-hosted fonts');
  for (const url of sources) {
    assert.match(url, /^\/_astro\/[^/]+\.woff2$/, `${url} is not a local woff2 file`);
    assert.ok(existsSync(new URL(`../dist${url}`, import.meta.url)), `${url} is missing`);
  }
});

test('the home page totals equal the sums of the project facts', async () => {
  const projects = await Promise.all(
    Object.entries({
      plexus: 'plexus',
      mesh: 'mesh',
      tidedb: 'tidedb',
      perfcache: 'perfcache',
      lumen: 'lumen',
    }).map(async ([file, name]) => (await import(`../src/data/${file}.ts`))[name]),
  );
  const lines = projects.reduce((sum, p) => sum + Number(p.rustLines.replaceAll(',', '')), 0);
  const tests = projects.reduce((sum, p) => sum + p.tests, 0);
  const index = page('index.html');
  assert.match(index, new RegExp(`id="total-rust">${lines.toLocaleString('en-US')}<`));
  assert.match(index, new RegExp(`id="total-tests">${tests.toLocaleString('en-US')}<`));
});

test('no page describes a project as derived from another', () => {
  for (const name of pages()) {
    const text = page(name)
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ');
    assert.doesNotMatch(
      text,
      /inspired by|in the role of|clone of|the design behind|\b[A-Z][\w-]*-(?:like|style)\b/i,
      `${name} compares a project to another`,
    );
  }
});

const registry = () => import('../src/data/stack.ts');
const text = (html) =>
  html
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
// The HTML of the element that starts at the first match of `open`, up to its closing tag.
const element = (html, open) => {
  const start = html.search(open);
  assert.ok(start >= 0, `no element matching ${open}`);
  const tag = html.slice(start + 1).match(/^[a-z]+/)[0];
  const re = new RegExp(`<(/?)${tag}[\\s>]`, 'g');
  re.lastIndex = start;
  let depth = 0;
  for (let m; (m = re.exec(html));) {
    depth += m[1] ? -1 : 1;
    if (depth === 0) return html.slice(start, html.indexOf('>', m.index) + 1);
  }
  assert.fail(`unclosed ${tag} for ${open}`);
};
const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

test('the systems list on / has a row for every registry entry, in its layer', async () => {
  const { layers, inLayer, catalogue, statusText, statusKey } = await registry();
  const list = element(page('index.html'), /<section class="systems"/);
  let rows = 0;
  for (const layer of layers) {
    const section = element(list, new RegExp(`<section class="layer l-${layer.id}[ "]`));
    assert.match(section, new RegExp(`id="${layer.id}"`), `${layer.name} has its anchor`);
    const items = [...section.matchAll(/<li class="row [^"]*"[^>]*>[\s\S]*?<\/li>/g)].map(
      ([li]) => li,
    );
    assert.equal(items.length, inLayer(layer.id).length, `${layer.name}: one row per entry`);
    inLayer(layer.id).forEach((entry, i) => {
      const li = items[i];
      if (entry.kind !== 'built') return;
      assert.match(li, /<svg class="icon /, `${entry.name} has an icon`);
      assert.match(li, new RegExp(`<a class="row-name" href="${entry.href}"`), entry.name);
      const words = text(li);
      for (const fact of [
        entry.name,
        entry.tagline,
        statusText[statusKey(entry)],
        `${entry.rustLines} lines`,
        `${entry.tests} tests`,
      ])
        assert.match(words, new RegExp(escape(fact)), `${entry.name}: ${fact}`);
    });
    rows += items.length;
  }
  assert.equal(rows, catalogue.length);
});

test('planned slots show only their scope, with no link, name, version or figures', async () => {
  const { catalogue } = await registry();
  const planned = catalogue.filter((e) => e.kind === 'planned');
  const list = element(page('index.html'), /<section class="systems"/);
  const rows = [...list.matchAll(/<li class="row s-planned"[^>]*>([\s\S]*?)<\/li>/g)];
  assert.equal(rows.length, planned.length);
  rows.forEach(([, li], i) => {
    assert.doesNotMatch(li, /<a[\s>]/, `planned row ${i + 1} has a link`);
    assert.equal(text(li), `Planned ${planned[i].what}`);
    assert.doesNotMatch(text(li), /\d/, `planned row ${i + 1} shows a figure`);
  });
  for (const name of pages()) {
    const menu = element(page(name), /<details class="menu"/);
    const items = [...menu.matchAll(/<li class="is-planned"[^>]*>([\s\S]*?)<\/li>/g)];
    assert.equal(items.length, planned.length, `${name}: planned slots in the menu`);
    for (const [, li] of items) assert.doesNotMatch(li, /<a[\s>]/, `${name}: a planned link`);
  }
});

// Every <svg> in the HTML is an inline icon, and every image is the logo: no drawing.
const noDrawing = (html, where) => {
  for (const [svg] of html.matchAll(/<svg[^>]*>/g))
    assert.match(svg, /^<svg class="icon /, `${where} has a drawing: ${svg}`);
  for (const [, src] of html.matchAll(/<img [^>]*src="([^"]+)"/g))
    assert.equal(src, '/favicon.svg', `${where} shows an image other than the logo: ${src}`);
  assert.doesNotMatch(html, /<figure[\s>]/, `${where} has a figure`);
};

test('the home page draws no diagram', () => {
  noDrawing(element(page('index.html'), /<main id="main"/), '/');
});

test('one logo everywhere', () => {
  for (const name of pages()) {
    const html = page(name);
    assert.match(html, /<link rel="icon" href="\/favicon\.svg" type="image\/svg\+xml"/, name);
    assert.match(html, /<link rel="apple-touch-icon" href="\/apple-touch-icon\.png"/, name);
    const brand = element(html, /<a class="brand"/);
    assert.match(brand, /<img class="brand-mark" src="\/favicon\.svg"/, `${name}: header logo`);
  }
  assert.ok(existsSync(new URL('../dist/favicon.svg', import.meta.url)), 'favicon.svg is built');
  const touch = readFileSync(new URL('../dist/apple-touch-icon.png', import.meta.url));
  assert.equal(touch.toString('latin1', 1, 4), 'PNG');
  assert.deepEqual([touch.readUInt32BE(16), touch.readUInt32BE(20)], [180, 180]);
  const render = readFileSync(new URL('../tools/og/render.mjs', import.meta.url), 'utf8');
  assert.equal(
    render.match(/public\/favicon\.svg/g)?.length,
    2,
    'the cards and the touch icon are rendered from public/favicon.svg',
  );
});

test('every page navigates by layer without scripts', async () => {
  const { layers, inLayer, projects, layerOf } = await registry();
  for (const name of pages()) {
    const html = page(name);
    const menu = element(html, /<details class="menu"/);
    for (const layer of layers) {
      assert.match(menu, new RegExp(`href="/#${layer.id}"`), `${name}: ${layer.name} in the menu`);
      for (const entry of inLayer(layer.id)) {
        if (entry.kind === 'built')
          assert.match(menu, new RegExp(`href="${entry.href}"`), `${name}: ${entry.name}`);
        else assert.match(text(menu), new RegExp(escape(entry.what)), `${name}: ${entry.what}`);
      }
    }
  }
  for (const project of projects) {
    const html = page(`${project.href.slice(1)}.html`);
    const layer = layerOf(project);
    const bar = element(html, new RegExp(`<nav class="layerbar l-${layer.id}"`));
    for (const entry of inLayer(layer.id).filter((e) => e.kind === 'built'))
      assert.match(bar, new RegExp(`href="${entry.href}"`), `${project.name}: ${entry.name}`);
  }
});

test('every system page follows the template, in its layer colour', async () => {
  const { projects, layerOf } = await registry();
  const order = ['does', 'works', 'try', 'tested', 'engineering', 'roadmap', 'docs', 'platform'];
  for (const project of projects) {
    const name = `${project.href.slice(1)}.html`;
    const html = page(name);
    assert.match(html, new RegExp(`<main id="main" class="project l-${layerOf(project).id}"`));
    const ids = [...html.matchAll(/<section class="slot" id="([a-z-]+)"/g)].map(([, id]) => id);
    assert.deepEqual(
      ids.filter((id) => order.includes(id)),
      order,
      `${name} has the template's sections in order`,
    );
  }
});

test('where it sits is a list of the layer and its neighbours, not a map', async () => {
  const { projects, layers, inLayer, layerOf } = await registry();
  const core = layers.filter((l) => l.place === 'core');
  for (const project of projects) {
    const name = `${project.href.slice(1)}.html`;
    const section = element(page(name), /<section class="slot" id="platform"/);
    const layer = layerOf(project);
    const i = core.indexOf(layer);
    const near =
      layer.place === 'core'
        ? [layer, core[i - 1], core[i + 1], ...layers.filter((l) => l.place !== 'core')]
        : layers;
    const words = text(section);
    assert.match(words, new RegExp(escape(layer.name)), `${name} names its layer`);
    for (const entry of near.filter(Boolean).flatMap((l) => inLayer(l.id))) {
      if (entry.kind === 'built' && entry.href !== project.href)
        assert.match(section, new RegExp(`<a href="${entry.href}"`), `${name}: ${entry.name}`);
      else if (entry.kind === 'planned')
        assert.match(words, new RegExp(escape(entry.what)), `${name}: ${entry.what}`);
    }
    noDrawing(section, `${name} where it sits`);
  }
});

test('the lumen page is served at /lumen with its facts and the index lists it', async () => {
  const { lumen, roadmap } = await import('../src/data/lumen.ts');
  const html = page('lumen.html');
  const words = text(html);
  assert.match(html, /<title>lumen · An observability stack in Rust<\/title>/);
  for (const fact of [lumen.tagline, lumen.status, lumen.rustLines, `${lumen.tests} automated`])
    assert.match(words, new RegExp(escape(fact)), fact);
  for (const step of roadmap) assert.match(words, new RegExp(escape(step.name)), step.name);
  assert.match(page('index.html'), /href="\/lumen"/);
});

test('the lumen page links no repository and says what is not public yet', () => {
  const html = page('lumen.html');
  const repos = [...html.matchAll(/href="(https:\/\/github\.com\/[^"]+)"/g)].map(([, u]) => u);
  for (const url of repos)
    assert.equal(url, 'https://github.com/andreibadescu', `/lumen links ${url}`);
  const words = text(html);
  for (const phrase of [
    'No public repository yet',
    'Nothing to install yet',
    'No public documentation yet',
  ])
    assert.match(words, new RegExp(phrase), phrase);
});

// Removes every block that starts with `open` (a regular expression ending at its "{").
const without = (css, open) => {
  let out = '';
  let rest = css;
  for (let m; (m = rest.match(open));) {
    let depth = 0;
    let i = m.index + m[0].length - 1;
    do {
      if (rest[i] === '{') depth++;
      else if (rest[i] === '}') depth--;
      i++;
    } while (depth > 0 && i < rest.length);
    out += rest.slice(0, m.index);
    rest = rest.slice(i);
  }
  return out + rest;
};

test('motion lives only inside the reduced-motion guard', () => {
  const dir = new URL('../dist/_astro/', import.meta.url);
  const css = readdirSync(dir)
    .filter((f) => f.endsWith('.css'))
    .map((f) => readFileSync(new URL(f, dir), 'utf8'))
    .join('\n')
    .replace(/\/\*[\s\S]*?\*\//g, '');
  const guard = /@media\s*\(\s*prefers-reduced-motion\s*:\s*no-preference\s*\)\s*\{/;
  assert.match(css, guard, 'expected motion inside the guard');
  const still = without(css, guard);
  for (const [declaration] of still.matchAll(/(?:animation|transition)[\w-]*\s*:[^;}]*/g))
    assert.match(declaration, /:\s*none\s*$/, `outside the reduced-motion guard: ${declaration}`);
  const guarded = without(css, /@supports\s*\(\s*animation-timeline\s*:[^{]*\{/);
  assert.doesNotMatch(guarded, /animation-timeline/, 'scroll-driven animation outside @supports');
});
