// Facts about lumen shown on /lumen. One home per fact: change them here.
export const lumen = {
  name: 'lumen',
  tagline:
    'An observability stack written from scratch in Rust: metrics, logs and traces, from scraping and shipping to storage, queries and dashboards.',
  status: 'In development',
  rustLines: '17,100',
  tests: 167,
};

// The roadmap in lumen's README, in order, with the short label its drawing uses.
export const roadmap: { name: string; short: string; status: 'done' | 'next' | 'planned' }[] = [
  {
    name: 'Metrics scraper: exposition format, static targets, targets API',
    short: 'metrics scraper',
    status: 'done',
  },
  {
    name: 'Time-series database: WAL, compressed chunks, blocks, compaction, retention',
    short: 'time-series database',
    status: 'done',
  },
  {
    name: 'PromQL behind the Prometheus query API; Grafana as the first UI',
    short: 'PromQL',
    status: 'done',
  },
  {
    name: 'Kubernetes: images, manifests, pod discovery with relabeling',
    short: 'Kubernetes discovery',
    status: 'done',
  },
  {
    name: 'Alerting: recording and alerting rules, webhook notifications',
    short: 'alerting',
    status: 'next',
  },
  { name: 'Log agent and log store with a LogQL subset', short: 'logs', status: 'planned' },
  { name: 'Full-text index over log text', short: 'full-text index', status: 'planned' },
  { name: 'OTLP collector and trace store', short: 'traces', status: 'planned' },
  {
    name: 'Its own query UI, dashboards and metrics-to-traces-to-logs correlation',
    short: 'own UI',
    status: 'planned',
  },
];

// The home page card for lumen.
export const summary = {
  category: 'Observability',
  points: [
    'Its own time-series database: write-ahead log, compressed chunks, blocks, compaction',
    'PromQL through the Prometheus query API; works as a Grafana data source',
    'Kubernetes pod discovery with relabeling; alerting, logs and traces next',
  ],
};
