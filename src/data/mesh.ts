// Facts about plexus-mesh shown on /mesh. One home per fact: change them here.
export const mesh = {
  name: 'plexus-mesh',
  tagline: 'A service mesh written in Rust.',
  status: 'MVP',
  repo: 'https://github.com/andreibadescu/plexus-mesh',
  rustLines: '9,500',
  tests: 71,
  kubernetes: '1.29',
};

const blob = `${mesh.repo}/blob/main`;
const tree = `${mesh.repo}/tree/main`;

export const docs = {
  readme: `${mesh.repo}#readme`,
  install: `${mesh.repo}#install-on-kubernetes`,
  policies: `${mesh.repo}#policies`,
  ports: `${mesh.repo}#ports`,
  recovery: `${mesh.repo}#ca-backup-and-recovery`,
  develop: `${mesh.repo}#develop`,
  specs: `${tree}/openspec/specs`,
  changes: `${tree}/openspec/changes/archive`,
  demo: `${tree}/examples/local`,
  manifests: `${tree}/deploy`,
  kindTest: `${blob}/test/kind/in-vm.sh`,
  proto: `${blob}/crates/plexus-api/proto/plexus/mesh/v1/discovery.proto`,
};

// The Kubernetes checks test/kind/run.sh runs in a disposable VM before each change merges.
export const checks = [
  'Pods in a labelled namespace get the sidecar',
  'Pods that opt out are left alone',
  'Kubelet probes keep working in STRICT mode',
  'A TrafficRoute splits traffic 80/20 between versions',
  'Mesh pods reach mesh services over mTLS',
  'Pods outside the mesh are refused in STRICT mode',
  'Unknown destinations pass through unchanged',
  'Calls to a pod IP (headless Services) use mTLS',
  'The iptables setup is safe to run twice',
  'An AccessPolicy refuses another meshed identity',
];

export const roadmap: { name: string; status: 'done' | 'next' | 'planned' }[] = [
  {
    name: 'MVP: proxy, control plane, CA, sidecar injection, kind end-to-end test',
    status: 'done',
  },
  {
    name: 'Hardening: pod-IP mTLS, config retry, repeatable capture, probe fidelity',
    status: 'done',
  },
  { name: 'Policy: AccessPolicy and MtlsPolicy per namespace and workload', status: 'done' },
  { name: 'L7 policy: paths, methods and headers, JWT authentication', status: 'next' },
  { name: 'Ingress and egress gateways', status: 'planned' },
  { name: 'Delta config updates, sidecar scoping, HTTP/2 between proxies', status: 'planned' },
  { name: 'Ambient mode: a node-level L4 proxy integrated with the plexus CNI', status: 'planned' },
];

// The home page card for plexus-mesh.
export const summary = {
  category: 'Service mesh',
  points: [
    'Its own sidecar proxy, control plane, config protocol and certificate authority',
    'Automatic mTLS with SPIFFE identities, and access policies per workload',
    'HTTP routing, weighted splits, retries and circuit breaking',
  ],
};
