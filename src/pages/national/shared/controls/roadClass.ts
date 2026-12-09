import type { SelectOption } from '@/lib/mukhda/components/bespoke/select/selectOption';

/**
 * Road classes shared by Exposure and Risk.
 * Labels are the spec’s option lines. Values are the linked-data ids.
 * The spec names no default; the first option is the initial value.
 */
export type RoadClass = 'all' | 'motorway' | 'trunk' | 'primary' | 'secondary' | 'tertiary';

export const ROAD_CLASS_LABEL = 'Road Class';

export const ROAD_CLASS_INFO =
  'All is the sum of those five classes only. It does not include residential, service, unclassified or other lower-class roads.';

export const ROAD_CLASS_OPTIONS: SelectOption<RoadClass>[] = [
  { value: 'all', label: 'All' },
  { value: 'motorway', label: 'Motorway' },
  { value: 'trunk', label: 'Trunk' },
  { value: 'primary', label: 'Primary' },
  { value: 'secondary', label: 'Secondary' },
  { value: 'tertiary', label: 'Tertiary' },
];

/**
 * Classes drawn on composition charts and Mix, highest first.
 * Published All stays off the bars. The dropdown still lists All first.
 */
export const ROAD_CLASS_BANDS = [
  'motorway',
  'trunk',
  'primary',
  'secondary',
  'tertiary',
] as const satisfies readonly Exclude<RoadClass, 'all'>[];

/** Classes on the composition chart and Mix stack. All stays off both. */
export type RoadClassBand = (typeof ROAD_CLASS_BANDS)[number];

/**
 * Short class noun for selects, Mix stacks, profile cells, and ranking
 * subtitle. Map / ranking titles use `ROADS_MEASURE_TITLE`.
 */
export function roadClassLabel(roadClass: RoadClass): string {
  return ROAD_CLASS_OPTIONS.find((option) => option.value === roadClass)?.label ?? roadClass;
}

/**
 * Categorical Mix stack / legend — same order as the class chart.
 * Mix is 100% of these five class lengths; published All may be larger.
 * Ranking Mix is All-only; individual class map modes stay Size.
 */
export const ROADS_MIX_SEGMENTS = ROAD_CLASS_BANDS.map((id) => ({
  id,
  label: roadClassLabel(id),
}));

/**
 * Ranking Size|Mix is offered only for All roads (class composition stack).
 * Individual classes stay Magnitude-only.
 */
export function roadsAllowsRankingMix(roadClass: RoadClass): boolean {
  return roadClass === 'all';
}
