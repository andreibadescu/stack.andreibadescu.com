// Facts about PerfCache shown on /perfcache. One home per fact: change them here.
const version = '0.1.1';

export const perfcache = {
  name: 'PerfCache',
  tagline:
    'A two-tier cache written in Rust: nanosecond reads in process, kept coherent by a shared server.',
  version,
  license: 'MIT or Apache-2.0',
  repo: 'https://github.com/andreibadescu/perfcache',
  image: `ghcr.io/andreibadescu/perfcache:${version}`,
  chart: 'oci://ghcr.io/andreibadescu/charts/perfcache',
  rustLines: '13,900',
  tests: 165,
};

const blob = `${perfcache.repo}/blob/main`;
const tree = `${perfcache.repo}/tree/main`;

export const docs = {
  readme: `${perfcache.repo}#readme`,
  release: `${perfcache.repo}/releases/tag/v${perfcache.version}`,
  manifest: `https://raw.githubusercontent.com/andreibadescu/perfcache/v${perfcache.version}/deploy/kubernetes/perfcache.yaml`,
  introduction: `${blob}/docs/src/introduction.md`,
  l1: `${blob}/docs/src/l1-cache.md`,
  server: `${blob}/docs/src/server.md`,
  trust: `${blob}/docs/src/server.md#trust-model`,
  cli: `${blob}/docs/src/cli.md`,
  client: `${blob}/docs/src/client.md`,
  benchmarks: `${blob}/docs/src/benchmarks.md`,
  tuning: `${blob}/docs/src/tuning.md`,
  observability: `${blob}/docs/src/observability.md`,
  deploy: `${blob}/docs/src/deploy.md`,
  verify: `${blob}/docs/src/verify.md`,
  security: `${blob}/SECURITY.md`,
  specs: `${tree}/openspec/specs`,
  changes: `${tree}/openspec/changes/archive`,
  chart: `${tree}/deploy/helm/perfcache`,
  kindTest: `${blob}/scripts/kind-test`,
  workflow: `${blob}/.github/workflows/release.yml`,
};

// PerfCache's row in the comparison below.
const own = {
  target: 'PerfCache',
  p50: '1.5',
  p99: '102.5',
  p999: '144.3',
  calls: '4',
  hit512: '75.50%',
  hit1g: '78.76%',
};

// The comparison in docs/src/benchmarks.md: one reviewed full run at commit 9f0c50a on
// 2026-12-13, Apple M4 Pro with 24 GiB, lab VM with 6 CPUs; every target on 2 CPUs.
export const benchmark = {
  ceiling: '81.43%',
  inProcess: '59%',
  own,
  rows: [
    own,
    {
      target: 'Redis',
      p50: '56.6',
      p99: '96.0',
      p999: '317.4',
      calls: '1,000',
      hit512: '74.81%',
      hit1g: '79.90%',
    },
    {
      target: 'Valkey',
      p50: '57.9',
      p99: '92.0',
      p999: '279.8',
      calls: '1,000',
      hit512: '74.86%',
      hit1g: '79.93%',
    },
    {
      target: 'Dragonfly',
      p50: '71.9',
      p99: '141.1',
      p999: '727.6',
      calls: '1,000',
      hit512: '75.81%',
      hit1g: '80.45%',
    },
  ],
};

// docs/src/l1-cache.md (L1 hit latency) and docs/src/tuning.md (server throughput).
export const performance = [
  {
    value: '334 ns',
    unit: 'p50',
    text: 'an L1 hit with 8 reader threads on 6 CPUs; moka 0.12 took 416 ns',
  },
  { value: '10.7 M', unit: 'reads/s', text: 'from one L1 in the same run, against 6.9 M for moka' },
  {
    value: '1.4 M',
    unit: 'requests/s',
    text: 'from one server on 2 CPUs, closed loop with perfcache bench',
  },
  {
    value: '4',
    unit: 'loads',
    text: 'when a hot key read by 1,000 readers on 4 instances expires; plain cache-aside made 1,000',
  },
];

// docs/src/tuning.md and docs/src/deploy.md.
export const settings = [
  {
    name: '--memory-limit',
    value: '256Mi',
    text: 'Always set it. Give the process twice this for a cache that churns: freed memory stays with the allocator',
  },
  {
    name: '--max-connections',
    value: '1024',
    text: 'Always set it to the connections you expect: it multiplies the worst-case memory',
  },
  {
    name: '--max-frame',
    value: '8Mi',
    text: '2Mi halves the worst case per connection with the default 1 MiB value limit',
  },
  {
    name: '--drain-timeout',
    value: '10s',
    text: "Keep it below Kubernetes' grace period; the chart sets 20 s against 30 s and refuses any value that is not shorter",
  },
  {
    name: 'l1_capacity',
    value: '64 MiB',
    text: 'Per application: size it to the hot keys; a larger L1 repeats more of what L2 holds',
  },
  {
    name: 'time_to_live',
    value: '5 min',
    text: 'The worst-case staleness if an invalidation is lost; refresh_after refreshes hot keys early',
  },
];

// What the tests prove: against a real server, the L1 alone (single-flight loads) or a kind
// cluster (the last).
export const checks = [
  "A write on one instance removes the other instances' copies",
  'An invalidation that races a fetch never leaves a stale value cached',
  'A client too slow for its invalidations gets a reset and clears its L1',
  'L1 keeps serving during an L2 outage, and misses go to the loader',
  'A reconnect clears L1, so nothing stale survives a lost connection',
  'Deleting a key the server has already evicted still reaches every client',
  'One load per key at a time when a hot key expires',
  'A client that stops reading cannot grow the server past its memory bound',
  'On Kubernetes, a deleted pod drains and its replacement takes over',
];

export const practices = [
  "Rust with no unsafe code and clippy's pedantic lints, warnings as errors",
  'Dependencies at least seven days old, pinned, and checked for advisories and licences',
  'Container images pinned by digest, GitHub Actions by commit SHA',
  'Requirements as OpenSpec scenarios, each with recorded evidence',
  'Key tests broken on purpose once, to prove they catch the bug',
  'An independent review of every planned change before it lands',
  'Images scanned with Trivy; releases signed with cosign, with an SBOM and provenance',
  'Signed commits and tags',
];

export const roadmap: { name: string; status: 'done' | 'next' | 'planned' }[] = [
  { name: 'L1: byte-bounded, sharded, W-TinyLFU eviction, single-flight loads', status: 'done' },
  { name: 'L2 server: versioned writes, pushed invalidations, bounded memory', status: 'done' },
  {
    name: 'Two-tier client, command line and benchmark against Redis, Valkey and Dragonfly',
    status: 'done',
  },
  {
    name: 'Operations: metrics, JSON logs, image, Helm chart, manifest, signed releases',
    status: 'done',
  },
  { name: 'Sharding across servers, persistence and warm restart', status: 'planned' },
  { name: 'A sidecar with bindings for Python, Go and Node', status: 'planned' },
  { name: 'Replicas with automatic failover', status: 'planned' },
];

// The home page card for PerfCache.
export const summary = {
  category: 'Caching',
  points: [
    'In-process L1 reads in nanoseconds, with W-TinyLFU eviction',
    'A shared L2 server that pushes invalidations to keep every L1 coherent',
    'Benchmarked against Redis, Valkey and Dragonfly, method published',
  ],
};
