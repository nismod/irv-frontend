import type { RoadClass } from '@/pages/national/shared/controls/roadClass';
import { KM_LABEL } from '@/pages/national/shared/format/kmFormat';

/**
 * Road-class chart title — measure + split.
 * Place stays on the subtitle; map / ranking / overview chrome use
 * `ROADS_MEASURE_TITLE` (class on ranking subtitle via `roadClassLabel`).
 */
export const ROADS_CLASS_CHART_TITLE = 'Road Length by Class';

export const ROADS_CLASS_CHART_EMPTY = 'No road lengths for this place.';

/** Card / layer label — asset category, not the km measure noun. */
export const ROADS_TITLE = 'Roads';

/**
 * Map hover/callout measure, color-legend title, and ranking title noun.
 * The map metric is length; card stays `ROADS_TITLE`. Class stays on the
 * ranking subtitle and card control via `roadClassLabel`.
 */
export const ROADS_MEASURE_TITLE = 'Road Length';

export const ROADS_DESCRIPTION =
  'Length of OpenStreetMap motorway, trunk, primary, secondary, and tertiary roads within each subnational area.';

/**
 * Map hover/callout unit (`mapInlineUnit`), color-legend paren
 * (`colorLegendUnit`), and ranking Size tip — always `km`.
 */
export const ROADS_UNIT_LABEL = KM_LABEL;

/** Non-``all`` classes get a Size dual share of All; ``all`` does not. */
export function roadsShowsShareOfTotal(roadClass: RoadClass): boolean {
  return roadClass !== 'all';
}
