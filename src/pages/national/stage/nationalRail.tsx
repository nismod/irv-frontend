import {
  CloudRainWind,
  FlaskConical,
  LayoutDashboard,
  Shield,
  TriangleAlert,
  Users,
  UtilityPole,
  type LucideIcon,
} from 'lucide-react';

import type {
  NavRailGroup,
  NavRailItem,
} from '@/lib/mukhda/components/bespoke/stage-dashboard/sidebar/rail/NavRail';

import {
  nationalDrawerLabels,
  type NationalDrawerId,
} from '@/pages/national/catalogue/nationalDrawers';

const NATIONAL_DRAWER_ICONS: Record<NationalDrawerId, LucideIcon> = {
  overview: LayoutDashboard,
  hazard: CloudRainWind,
  exposure: UtilityPole,
  vulnerability: Users,
  risk: TriangleAlert,
  'adaptation-potential': Shield,
  'adaptation-outcomes': FlaskConical,
};

function railItem(id: NationalDrawerId): NavRailItem<NationalDrawerId> {
  const Icon = NATIONAL_DRAWER_ICONS[id];

  return {
    value: id,
    label: nationalDrawerLabels[id],
    icon: <Icon />,
  };
}

export const nationalRailGroups: readonly NavRailGroup<NationalDrawerId>[] = [
  { items: [railItem('overview')] },
  {
    items: [
      railItem('hazard'),
      railItem('exposure'),
      railItem('vulnerability'),
      railItem('risk'),
      railItem('adaptation-potential'),
    ],
  },
  { items: [railItem('adaptation-outcomes')] },
];
