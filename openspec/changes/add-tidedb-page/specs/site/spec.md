# site

## ADDED Requirements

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

#### Scenario: The TideDB page reads well on a phone

- **WHEN** /tidedb is rendered 390 pixels wide
- **THEN** the page does not scroll sideways; only code blocks scroll inside their frames

#### Scenario: The live site serves /tidedb

- **WHEN** main has been pushed and Cloudflare's build finished
- **THEN** `https://stack.andreibadescu.com/tidedb` answers 200 with the TideDB page and the
  Content-Security-Policy
