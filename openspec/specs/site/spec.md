# site Specification

## Purpose

What stack.andreibadescu.com serves and guarantees: one page per project (the plexus CNI at
/cni, plexus-mesh at /mesh and TideDB at /tidedb), no scripts and a strict security policy,
published by Cloudflare Pages from `main`.

## Requirements

### Requirement: Project pages

The site SHALL serve an index of projects at / and the plexus page at /cni with its install
commands.

#### Scenario: The CNI page is at /cni

- **WHEN** the site is built and served
- **THEN** /cni answers 200 with the plexus page, its kubectl and Helm commands, and / links to it

### Requirement: Service mesh page

The site SHALL serve the plexus-mesh page at /mesh, with its try-it commands, and the index
SHALL link to it.

#### Scenario: The mesh page is at /mesh

- **WHEN** the site is built and served
- **THEN** /mesh answers 200 with the plexus-mesh page, its local demo and kind commands, and
  / links to it

#### Scenario: Every page loads only local assets

- **WHEN** the build tests inspect the stylesheets and images of every built page
- **THEN** each one is a path on this origin that exists in the build

#### Scenario: The mesh page reads well on a phone

- **WHEN** /mesh is rendered 390 pixels wide
- **THEN** the page does not scroll sideways; only code blocks scroll inside their frames

#### Scenario: The live site serves /mesh

- **WHEN** main has been pushed and Cloudflare's build finished
- **THEN** `https://stack.andreibadescu.com/mesh` answers 200 with the plexus-mesh page and the
  Content-Security-Policy

### Requirement: No scripts, strict policy

Pages SHALL ship no scripts, inline styles or third-party assets, and the CSP SHALL forbid
them.

#### Scenario: Pages carry no scripts

- **WHEN** the build tests inspect every built page
- **THEN** none has a script, a style block or a style attribute, and every asset is local

#### Scenario: The CSP is served

- **WHEN** a page is requested from the Pages runtime
- **THEN** the response carries a Content-Security-Policy with `default-src 'none'` and
  `frame-ancestors 'none'`

### Requirement: Deployment

Pushes to main SHALL be built and published by Cloudflare Pages at stack.andreibadescu.com,
with the same security headers as locally.

#### Scenario: The live site serves /cni

- **WHEN** main has been pushed and Cloudflare's build finished
- **THEN** `https://stack.andreibadescu.com/cni` answers 200 with the plexus page and the
  Content-Security-Policy

### Requirement: Database page

The site SHALL serve the TideDB page at /tidedb, with its install commands and its known limits,
and the index SHALL link to it.

#### Scenario: The TideDB page is at /tidedb

- **WHEN** the site is built and served
- **THEN** /tidedb answers 200 with the TideDB page, its container, Helm and docker compose
  commands, and / links to it

#### Scenario: The TideDB page states its limits

- **WHEN** a visitor reads /tidedb
- **THEN** the page says that TideDB has no authentication or TLS yet and is not meant for
  production, and links to its security policy

#### Scenario: A TideDB page without its limits fails the build tests

- **WHEN** the statement that TideDB has no authentication or TLS is removed from /tidedb
- **THEN** `node --test tests/` fails, so the page cannot be published without it

#### Scenario: The TideDB page reads well on a phone

- **WHEN** /tidedb is rendered 390 pixels wide
- **THEN** the page does not scroll sideways; only code blocks scroll inside their frames

#### Scenario: The live site serves /tidedb

- **WHEN** main has been pushed and Cloudflare's build finished
- **THEN** `https://stack.andreibadescu.com/tidedb` answers 200 with the TideDB page and the
  Content-Security-Policy

### Requirement: Cache page

The site SHALL serve the PerfCache page at /perfcache, with its install commands, its
benchmark results and its known limits, and the index SHALL link to it.

#### Scenario: The PerfCache page is at /perfcache

- **WHEN** the site is built and served
- **THEN** /perfcache answers 200 with the PerfCache page, its container, Helm and kubectl
  commands, and / links to it

#### Scenario: The benchmark numbers match the project's documentation

- **WHEN** a visitor reads the benchmark section of /perfcache
- **THEN** every number equals the one in PerfCache's benchmark and tuning pages, the method
  and hardware are stated, and the page says where PerfCache trails the others

#### Scenario: The PerfCache page states its limits

- **WHEN** a visitor reads /perfcache
- **THEN** the page says that PerfCache has no authentication or TLS and runs as a single
  server whose contents a restart loses, and links to its security policy

#### Scenario: A PerfCache page without its limits fails the build tests

- **WHEN** the statement that PerfCache has no authentication or TLS is removed from /perfcache
- **THEN** `node --test tests/` fails, so the page cannot be published without it

#### Scenario: The PerfCache page reads well on a phone

- **WHEN** /perfcache is rendered 390 pixels wide
- **THEN** the page does not scroll sideways; only code blocks and the benchmark table scroll
  inside their frames

#### Scenario: The live site serves /perfcache

- **WHEN** main has been pushed and Cloudflare's build finished
- **THEN** `https://stack.andreibadescu.com/perfcache` answers 200 with the PerfCache page and
  the Content-Security-Policy
