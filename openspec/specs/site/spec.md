# site Specification

## Purpose

What stack.andreibadescu.com serves and guarantees: one page per project, no scripts and a
strict security policy, published by Cloudflare Pages from `main`.

## Requirements

### Requirement: Project pages

The site SHALL serve an index of projects at / and the plexus page at /cni with its install
commands.

#### Scenario: The CNI page is at /cni

- **WHEN** the site is built and served
- **THEN** /cni answers 200 with the plexus page, its kubectl and Helm commands, and / links to it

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
