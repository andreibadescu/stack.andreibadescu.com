// The platform as a whole: the owner, the layers, and every system in them, built or planned.
// Adding a system means adding one entry to `projects` (built) or `planned`; the home page's
// systems list, the menus, the "where it sits" lists, the footer, the totals and the preview
// images are generated from `catalogue`, so they cannot drift from the project pages.
import { plexus, roadmap as plexusRoadmap, summary as plexusSummary } from './plexus.ts';
import { mesh, roadmap as meshRoadmap, summary as meshSummary } from './mesh.ts';
import { tidedb, roadmap as tidedbRoadmap, summary as tidedbSummary } from './tidedb.ts';
import {
  perfcache,
  roadmap as perfcacheRoadmap,
  summary as perfcacheSummary,
} from './perfcache.ts';
import { lumen, roadmap as lumenRoadmap, summary as lumenSummary } from './lumen.ts';
import type { IconName } from './icons.ts';

export const owner = {
  name: 'Andrei Badescu',
  role: 'Senior DevOps Engineer and Golden Kubestronaut',
  site: 'https://andreibadescu.com',
  github: 'https://github.com/andreibadescu',
};

export type LayerId = 'foundation' | 'network' | 'data' | 'observability' | 'delivery';

// Core layers stack from the bottom up in this order; cross-cutting layers (left, right) span
// all of them. A project page's "where it sits" list names its neighbours from it.
export type Place = 'core' | 'left' | 'right';

export interface Layer {
  id: LayerId;
  name: string;
  icon: IconName;
  place: Place;
  scope: string;
}

// From the bottom of the platform to the top.
export const layers: Layer[] = [
  {
    id: 'foundation',
    name: 'Foundation',
    icon: 'server',
    place: 'core',
    scope: 'The operating system on every node and the Kubernetes distribution itself',
  },
  {
    id: 'network',
    name: 'Network',
    icon: 'network',
    place: 'core',
    scope: 'How pods get addresses, reach each other and talk securely',
  },
  {
    id: 'data',
    name: 'Storage and data',
    icon: 'cylinder',
    place: 'core',
    scope: 'Where state lives: volumes, databases and caches',
  },
  {
    id: 'observability',
    name: 'Observability',
    icon: 'activity',
    place: 'right',
    scope: 'Metrics, logs, traces, alerts and dashboards',
  },
  {
    id: 'delivery',
    name: 'Delivery',
    icon: 'rocket',
    place: 'left',
    scope: 'From source to running software: images, pipelines, rollouts',
  },
];

export type Accent = 'cni' | 'mesh' | 'tidedb' | 'perfcache' | 'lumen';
export type Status = 'released' | 'in development';

export interface Project {
  kind: 'built';
  accent: Accent;
  layer: LayerId;
  status: Status;
  href: string;
  name: string;
  icon: IconName;
  // Absent while the repository is private.
  repo?: string;
  tagline: string;
  category: string;
  points: string[];
  release: string;
  rustLines: string;
  tests: number;
  roadmap: Step[];
}

export interface Step {
  name: string;
  status: 'done' | 'next' | 'planned';
}

// A system on the roadmap: no name, facts or links until work starts.
export interface Planned {
  kind: 'planned';
  layer: LayerId;
  icon: IconName;
  what: string;
}

export const projects: Project[] = [
  {
    kind: 'built',
    accent: 'cni',
    layer: 'network',
    status: 'released',
    href: '/cni',
    name: 'plexus CNI',
    icon: 'route',
    repo: plexus.repo,
    tagline: plexus.tagline,
    ...plexusSummary,
    release: `v${plexus.version}`,
    rustLines: plexus.rustLines,
    tests: plexus.tests,
    roadmap: plexusRoadmap,
  },
  {
    kind: 'built',
    accent: 'mesh',
    layer: 'network',
    status: 'in development',
    href: '/mesh',
    name: 'plexus-mesh',
    icon: 'waypoints',
    repo: mesh.repo,
    tagline: mesh.tagline,
    ...meshSummary,
    release: mesh.status,
    rustLines: mesh.rustLines,
    tests: mesh.tests,
    roadmap: meshRoadmap,
  },
  {
    kind: 'built',
    accent: 'tidedb',
    layer: 'data',
    status: 'released',
    href: '/tidedb',
    name: 'TideDB',
    icon: 'database',
    repo: tidedb.repo,
    tagline: tidedb.tagline,
    ...tidedbSummary,
    release: `v${tidedb.version}`,
    rustLines: tidedb.rustLines,
    tests: tidedb.tests,
    roadmap: tidedbRoadmap,
  },
  {
    kind: 'built',
    accent: 'perfcache',
    layer: 'data',
    status: 'released',
    href: '/perfcache',
    name: 'PerfCache',
    icon: 'zap',
    repo: perfcache.repo,
    tagline: perfcache.tagline,
    ...perfcacheSummary,
    release: `v${perfcache.version}`,
    rustLines: perfcache.rustLines,
    tests: perfcache.tests,
    roadmap: perfcacheRoadmap,
  },
  {
    kind: 'built',
    accent: 'lumen',
    layer: 'observability',
    status: 'in development',
    href: '/lumen',
    name: 'lumen',
    icon: 'chart-line',
    tagline: lumen.tagline,
    ...lumenSummary,
    release: lumen.status,
    rustLines: lumen.rustLines,
    tests: lumen.tests,
    roadmap: lumenRoadmap,
  },
];

const planned: Planned[] = [
  {
    kind: 'planned',
    layer: 'foundation',
    icon: 'cpu',
    what: 'Immutable operating system for Kubernetes nodes',
  },
  { kind: 'planned', layer: 'foundation', icon: 'ship-wheel', what: 'Kubernetes distribution' },
  { kind: 'planned', layer: 'data', icon: 'hard-drive', what: 'CSI storage driver' },
  { kind: 'planned', layer: 'data', icon: 'table', what: 'SQL database' },
  { kind: 'planned', layer: 'delivery', icon: 'package', what: 'Container image builder' },
  { kind: 'planned', layer: 'delivery', icon: 'workflow', what: 'CI/CD system' },
  {
    kind: 'planned',
    layer: 'delivery',
    icon: 'git-pull-request-arrow',
    what: 'GitOps and progressive delivery',
  },
];

export const catalogue: (Project | Planned)[] = [...projects, ...planned];

export const inLayer = (id: LayerId) => catalogue.filter((entry) => entry.layer === id);
export const layerOf = (entry: Project | Planned) => layers.find((l) => l.id === entry.layer)!;

const count = (text: string) => Number(text.replaceAll(',', ''));
const format = (n: number) => n.toLocaleString('en-US');

export const totals = {
  systems: catalogue.length,
  layers: layers.length,
  projects: projects.length,
  released: projects.filter((p) => p.status === 'released').length,
  inDevelopment: projects.filter((p) => p.status === 'in development').length,
  planned: planned.length,
  rustLines: format(projects.reduce((sum, p) => sum + count(p.rustLines), 0)),
  tests: format(projects.reduce((sum, p) => sum + p.tests, 0)),
};

// What every published system shares; each page lists its own practices in full.
export const practices: { title: string; icon: IconName; text: string }[] = [
  {
    title: 'Strict Rust',
    icon: 'shield-check',
    text: 'Clippy warnings fail the build, and the code is formatted and linted on every change.',
  },
  {
    title: 'Specified first',
    icon: 'list-checks',
    text: 'Every change starts as an OpenSpec plan with scenarios, and ends with recorded evidence that each one passes.',
  },
  {
    title: 'Tested on real clusters',
    icon: 'flask-conical',
    text: 'Each system is installed on a fresh kind cluster and checked end to end, with real pods and real traffic.',
  },
  {
    title: 'Pinned supply chain',
    icon: 'package-check',
    text: 'Dependencies locked and at least seven days old, container images pinned by digest, CI actions pinned by commit.',
  },
  {
    title: 'Signed and scanned',
    icon: 'fingerprint',
    text: 'Every commit is signed. Released images are scanned with Trivy and published for amd64 and arm64 with an SBOM.',
  },
  {
    title: 'Written down',
    icon: 'book-open',
    text: 'Each design is explained with its trade-offs, alongside install guides and notes for operating it.',
  },
];

export const byAccent = (accent: Accent) => projects.find((p) => p.accent === accent)!;

export type StatusKey = 'released' | 'dev' | 'planned';

export const statusKey = (entry: Project | Planned): StatusKey =>
  entry.kind === 'planned' ? 'planned' : entry.status === 'released' ? 'released' : 'dev';

export const statusText: Record<StatusKey, string> = {
  released: 'Released',
  dev: 'In development',
  planned: 'Planned',
};

// A release worth showing next to the status: a version, or a milestone such as "MVP".
export const releaseLabel = (p: Project) => (p.release.toLowerCase() === p.status ? '' : p.release);

// "A Kubernetes CNI written in Rust." becomes "a Kubernetes CNI".
export const noun = (p: Project) => {
  const what = p.tagline.split(/ written /)[0] ?? p.tagline;
  return what.charAt(0).toLowerCase() + what.slice(1);
};
