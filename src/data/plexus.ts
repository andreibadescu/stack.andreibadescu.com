// Facts about plexus shown on /cni. One home per fact: change them here.
export const plexus = {
  name: 'plexus',
  tagline: 'A Kubernetes CNI written in Rust.',
  version: '0.2.0',
  repo: 'https://github.com/andreibadescu/plexus',
  image: 'ghcr.io/andreibadescu/plexus',
  chart: 'oci://ghcr.io/andreibadescu/charts/plexus',
  clusterCIDR: '10.244.0.0/16',
  rustLines: '3,500',
  tests: 64,
};

export const docs = {
  installation: `${plexus.repo}/blob/main/docs/installation.md`,
  configuration: `${plexus.repo}/blob/main/docs/configuration.md`,
  architecture: `${plexus.repo}/blob/main/docs/architecture.md`,
  observability: `${plexus.repo}/blob/main/docs/observability.md`,
  troubleshooting: `${plexus.repo}/blob/main/docs/troubleshooting.md`,
  development: `${plexus.repo}/blob/main/docs/development.md`,
  cli: `${plexus.repo}/blob/main/docs/cli.md`,
  releases: `${plexus.repo}/releases`,
  ci: `${plexus.repo}/actions/workflows/verify.yml`,
};

// The example session in plexus's docs/cli.md.
export const cliExample = {
  status: `NODE                  AGENT  VERSION  POD CIDR       ADDRESSES  ROUTES  LAST SYNC
plexus-control-plane  ready  0.2.0    10.244.0.0/24  3/253      2       ok, 12s ago
plexus-worker         ready  0.2.0    10.244.1.0/24  2/253      2       ok, 12s ago
plexus-worker2        ready  0.2.0    10.244.2.0/24  1/253      2       ok, 12s ago`,
  routes: `NODE                  DESTINATION    VIA
plexus-control-plane  10.244.1.0/24  172.18.0.4`,
};

// The end-to-end checks every push runs on a three-node cluster (tests/e2e/run.sh in plexus).
export const checks = [
  'Nodes become Ready after install',
  "Pod gets an address from its node's CIDR",
  'Same-node pods connect',
  'Pods on different nodes connect',
  'The peer sees the real pod address',
  'Pods reach a service by name',
  'Traffic leaving the cluster is masqueraded',
  'Routes follow nodes',
  'Settings reach the datapath',
  'Metrics are exposed',
  'The CLI reports every node',
  'The CLI lists endpoints',
  'The CLI lists routes',
  'Stale routes are removed',
  'Deleting a pod frees its interface and address',
  'Agent restart keeps pod addresses',
  'DEL is idempotent and STATUS reports ready',
  'Pods wait for the agent',
  'The CLI reports missing agents',
];

export const roadmap: { name: string; status: 'done' | 'next' | 'planned' }[] = [
  { name: 'Pod networking: IPAM, routed veths, routes between nodes, masquerade', status: 'done' },
  { name: 'Distribution: Helm, signed multi-arch images, metrics, settings, docs', status: 'done' },
  { name: 'plexus CLI: status, endpoints, routes', status: 'done' },
  { name: 'Flow observer in eBPF: plexus observe', status: 'next' },
  { name: 'NetworkPolicy in eBPF with label identities', status: 'planned' },
  { name: 'kube-proxy replacement in eBPF', status: 'planned' },
  { name: 'Overlay (VXLAN, Geneve) and WireGuard encryption', status: 'planned' },
];

// The home page card for plexus.
export const summary = {
  category: 'Kubernetes networking',
  points: [
    'Routed pod networking: per-node IPAM, veth pairs, routes between nodes',
    'A CLI, Prometheus metrics and a Helm chart that validates every setting',
    'Signed multi-arch releases, each proven on a fresh kind cluster',
  ],
};
