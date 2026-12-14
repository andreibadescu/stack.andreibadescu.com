// Checks on the built site: pages exist at their URLs, no scripts ship, every asset is local,
// and the security headers are in place.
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

test('stylesheets and images come from this origin', () => {
  const html = page('cni.html');
  for (const [, url] of html.matchAll(/(?:href|src)="([^"]+\.(?:css|svg|png|jpg|webp))"/g)) {
    assert.ok(url.startsWith('/'), `${url} is not local`);
    assert.ok(existsSync(new URL(`../dist${url}`, import.meta.url)), `${url} is missing`);
  }
});

test('security headers forbid scripts and framing', () => {
  const headers = page('_headers');
  assert.match(headers, /Content-Security-Policy: default-src 'none';/);
  assert.doesNotMatch(headers, /script-src/);
  assert.match(headers, /frame-ancestors 'none'/);
  assert.match(headers, /X-Content-Type-Options: nosniff/);
});
