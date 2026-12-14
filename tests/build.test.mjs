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
  assert.ok(pages.length >= 5, 'expected the index, /cni, /mesh, /tidedb and /perfcache');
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
