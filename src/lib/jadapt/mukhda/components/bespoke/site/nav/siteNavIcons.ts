import {
  BookOpen,
  ChartColumn,
  Database,
  Download,
  Home,
  Info,
  Library,
  Map,
  Newspaper,
  type LucideIcon,
} from 'lucide-react';

import type { SiteNavIconId } from '@/lib/mukhda/components/bespoke/site/nav/siteNavLink';

/** Maps `SiteNavLink.icon` ids to Lucide components. */
const SITE_NAV_ICONS: Record<SiteNavIconId, LucideIcon> = {
  home: Home,
  map: Map,
  'chart-column': ChartColumn,
  'book-open': BookOpen,
  newspaper: Newspaper,
  download: Download,
  info: Info,
  database: Database,
  library: Library,
};

export function resolveSiteNavIcon(icon?: SiteNavIconId) {
  return icon ? SITE_NAV_ICONS[icon] : undefined;
}
