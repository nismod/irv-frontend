import type { AttributionEntry } from '@/lib/mukhda/components/bespoke/stage-dashboard/split-panel/transparent/attribution/attributionTypes';
import type { DetailCalloutMetricRow } from '@/lib/mukhda/components/bespoke/stage-dashboard/split-panel/transparent/detail-callout/detailCalloutTypes';
import type { CursorTooltipSection } from '@/lib/mukhda/components/bespoke/tooltip/cursor/CursorTooltipSections';
import { TypeText } from '@/lib/mukhda/components/bespoke/typography/TypeText';

/** Sample attribution entries for SlotFrame stories. */
export const storyAttributionEntries: AttributionEntry[] = [
  {
    label: 'OpenStreetMap contributors',
    url: 'https://www.openstreetmap.org/copyright',
    detail: '© OpenStreetMap contributors',
  },
  {
    label: 'Basemap',
    url: 'https://maplibre.org/',
  },
];

/** Sample detail callout title for SlotFrame stories. */
export const storyDetailCalloutTitle = {
  title: 'Region A',
  subtitle: 'Example grouping · Demo dataset',
} as const;

/** Sample multi-metric rows for detail callout stories. */
export const storyDetailCalloutMetrics = [
  {
    prefix: '2022',
    value: '128',
    label: 'Units',
    caption: '12.4% of 1,024 units',
  },
  { prefix: '2023', value: '142', label: 'Units' },
] as const satisfies readonly DetailCalloutMetricRow[];

/** Sample tooltip sections for cursor tooltip stories on the stage surface. */
export function storyTooltipSections(): CursorTooltipSection[] {
  return [
    {
      key: 'primary',
      content: (
        <div className="flex flex-col gap-0.5">
          <TypeText as="span" step="meta" emphasis="muted">
            Primary series
          </TypeText>
          <TypeText as="span" step="meta" weight="medium">
            128 units
          </TypeText>
        </div>
      ),
    },
    {
      key: 'detail',
      content: (
        <TypeText as="span" step="meta" weight="medium">
          Hover readout
        </TypeText>
      ),
    },
  ];
}
