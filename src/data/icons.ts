// The site's icon set: Lucide (lucide-static, ISC), inlined at build time. Only the icons named
// here ship, as inner SVG for a 24×24, stroke="currentColor" frame (src/components/Icon.astro).
// A registry entry can only name an icon listed here.
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  ChartLine,
  ChevronDown,
  CircleCheck,
  CircleDashed,
  CircleDot,
  Container,
  Cpu,
  Cylinder,
  Database,
  FileCode,
  FileText,
  FingerprintPattern,
  FlaskConical,
  GitPullRequestArrow,
  HardDrive,
  LayoutGrid,
  ListChecks,
  Map as MapIcon,
  Network,
  Package,
  PackageCheck,
  Rocket,
  Route,
  Scale,
  Server,
  ShieldCheck,
  ShipWheel,
  SquareTerminal,
  Table,
  Tag,
  Waypoints,
  Workflow,
  Zap,
} from 'lucide-static';

const inner = (svg: string) =>
  svg
    .replace(/^[\s\S]*?<svg[^>]*>/, '')
    .replace(/<\/svg>[\s\S]*$/, '')
    .replace(/\s*\n\s*/g, '')
    .trim();

// Lucide ships no brand marks; this is GitHub's own mark, scaled from 16 to 24 units.
const github =
  '<path transform="scale(1.5)" fill="currentColor" stroke="none" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/>';

export const icons = {
  // layers
  server: inner(Server),
  network: inner(Network),
  cylinder: inner(Cylinder),
  activity: inner(Activity),
  rocket: inner(Rocket),
  // systems, built and planned
  route: inner(Route),
  waypoints: inner(Waypoints),
  database: inner(Database),
  zap: inner(Zap),
  'chart-line': inner(ChartLine),
  cpu: inner(Cpu),
  'ship-wheel': inner(ShipWheel),
  'hard-drive': inner(HardDrive),
  table: inner(Table),
  package: inner(Package),
  workflow: inner(Workflow),
  'git-pull-request-arrow': inner(GitPullRequestArrow),
  // practices
  'shield-check': inner(ShieldCheck),
  'list-checks': inner(ListChecks),
  'flask-conical': inner(FlaskConical),
  'package-check': inner(PackageCheck),
  fingerprint: inner(FingerprintPattern),
  'book-open': inner(BookOpen),
  // interface
  github,
  'arrow-up-right': inner(ArrowUpRight),
  'arrow-right': inner(ArrowRight),
  'chevron-down': inner(ChevronDown),
  'square-terminal': inner(SquareTerminal),
  'circle-check': inner(CircleCheck),
  'circle-dashed': inner(CircleDashed),
  'circle-dot': inner(CircleDot),
  'file-text': inner(FileText),
  'file-code': inner(FileCode),
  'layout-grid': inner(LayoutGrid),
  map: inner(MapIcon),
  tag: inner(Tag),
  scale: inner(Scale),
  container: inner(Container),
} as const;

export type IconName = keyof typeof icons;
