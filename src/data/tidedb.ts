// Facts about TideDB shown on /tidedb. One home per fact: change them here.
export const tidedb = {
  name: 'TideDB',
  tagline: 'A distributed key-value database written in Rust.',
  version: '0.1.1',
  license: 'MIT or Apache-2.0',
  repo: 'https://github.com/andreibadescu/tidedb',
  image: 'ghcr.io/andreibadescu/tidedb:0.1.1',
  rustLines: '11,600',
  tests: 143,
  scenarios: 102,
  kubernetesTested: '1.37',
};

const blob = `${tidedb.repo}/blob/main`;
const tree = `${tidedb.repo}/tree/main`;

export const docs = {
  readme: `${tidedb.repo}#readme`,
  release: `${tidedb.repo}/releases/tag/v${tidedb.version}`,
  architecture: `${blob}/docs/architecture.md`,
  operations: `${blob}/docs/operations.md`,
  deployment: `${blob}/docs/deployment.md`,
  testing: `${blob}/docs/testing.md`,
  benchmarks: `${blob}/docs/benchmarks.md`,
  security: `${blob}/SECURITY.md`,
  specs: `${tree}/openspec/specs`,
  changes: `${tree}/openspec/changes/archive`,
  chart: `${tree}/deploy/helm/tidedb`,
  chaos: `${blob}/crates/tidedb-node/tests/chaos.rs`,
  kindTest: `${blob}/scripts/k8s-e2e.sh`,
  workflow: `${blob}/.github/workflows/ci.yml`,
};

// Recorded results; the sources are docs/testing.md, docs/deployment.md and docs/benchmarks.md.
export const results = {
  chaosSeconds: 120,
  chaosEvents: 77,
  chaosWrites: '954,433',
  podDeleteWrites: 300,
  rolloutWrites: '2,273',
  repairMoved: 2,
  repairKeys: '10,000',
};

// The five-minute demo in TideDB's README and what it printed (excerpt, wrapped).
export const demo = `scripts/cluster.sh up        # 3 nodes, built from source
export PATH="$PWD/target/release:$PATH"
scripts/cluster.sh kill 2    # crash a node
sleep 6                      # the others mark it down
tidedb put order:1 paid
tidedb put order:2 shipped --consistency all
scripts/cluster.sh start 2   # it returns and gets its hints
tidedb cluster repair`;

export const demoOutput = `ok: timestamp 1797269597197.0.25151394
    (2 replicas acknowledged)
error: insufficient_replicas (503):
    write: 3 replicas required, 2 answered
INFO tidedb_node::coordinator:
    delivered hints hints=2 target=65394965
repair finished: 518 ranges compared,
    518 already in sync, 0 records transferred,
    0 errors`;

// Measured on one laptop (Apple M4 Pro) running three nodes and the load generator.
export const performance = [
  { value: '49,000', unit: 'reads/s', text: 'at quorum, p99 3.2 ms' },
  { value: '3,500', unit: 'writes/s', text: 'at quorum, fsync before every acknowledgement' },
  { value: '20,000', unit: 'writes/s', text: 'at quorum, fsync every 100 ms' },
  { value: '2 of 10,000', unit: 'keys moved', text: 'by a repair that finds two differences' },
];

// What the cluster and Kubernetes tests prove, each against real nodes.
export const checks = [
  'A quorum read sees every quorum write, through any node',
  'Writes keep working with one of three replicas down',
  'A replica that was down gets the writes it missed',
  'Read repair fixes a stale replica',
  'Repair moves only the keys that differ',
  'A crash loses no acknowledged write',
  'A delete stays deleted when an old replica returns',
  'A new node holds its data before it serves reads',
  'Decommissioning hands every key to the new owners',
  'Deleting a pod or a rolling restart loses no write on Kubernetes',
];

export const practices = [
  'Rust with clippy warnings as errors',
  'Dependencies at least seven days old, pinned, and checked on every change',
  'Container images pinned by digest, GitHub Actions by commit SHA',
  'Requirements as OpenSpec scenarios, each mapped to a test or check',
  'Key tests broken on purpose once, to prove they catch the bug',
  'Images scanned with Trivy and published with an SBOM and provenance',
  'Signed commits and tags',
];

export const roadmap: { name: string; status: 'done' | 'next' | 'planned' }[] = [
  { name: 'Storage engine: write-ahead log, SSTables, bloom filters, compaction', status: 'done' },
  { name: 'Cluster: gossip, consistent hashing, quorum replication', status: 'done' },
  { name: 'Self-healing: hinted handoff, read repair, Merkle-tree repair', status: 'done' },
  { name: 'Topology: streaming joins, decommission, dead-node removal', status: 'done' },
  { name: 'Operations: metrics, image, compose stack, Helm chart, CI/CD', status: 'done' },
  { name: 'TLS between nodes and for clients, and authentication', status: 'next' },
  { name: 'A Kubernetes operator that decommissions nodes on scale-in', status: 'planned' },
];

// The home page card for TideDB.
export const summary = {
  category: 'Distributed database',
  points: [
    'Its own LSM storage engine: write-ahead log, SSTables, compaction',
    'Consistent hashing, quorum replication and tunable consistency',
    'Self-healing with hinted handoff, read repair and Merkle-tree repair',
  ],
};
