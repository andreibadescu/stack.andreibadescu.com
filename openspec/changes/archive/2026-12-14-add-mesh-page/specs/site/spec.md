# site

## ADDED Requirements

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
