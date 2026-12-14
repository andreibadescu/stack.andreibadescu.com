# site

## ADDED Requirements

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
