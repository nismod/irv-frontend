import { barMarkValue } from '@/lib/playfair/charts/band/bar/barMarkValue';
import { shareOfTotalPercent } from '@/lib/playfair/charts/shared/shareOfTotal';

import type { RoadsProfileClasses } from '@/pages/national/exposure/roads/fetchRoads';
import type {
  PlaceCompositionRow,
  PlaceCompositionSlot,
} from '@/pages/national/shared/composition/PlaceCompositionChart';
import { ROAD_CLASS_BANDS, roadClassLabel } from '@/pages/national/shared/controls/roadClass';

/**
 * Motorway through Tertiary, highest class first.
 * Share is of published All, which may be more than these five classes.
 * A missing class is omitted. A null All drops every share.
 */
export function buildRoadsClassRows(classes: RoadsProfileClasses): PlaceCompositionRow[] {
  const total = barMarkValue(classes.all.value);
  const rows: PlaceCompositionRow[] = [];

  for (const roadClass of ROAD_CLASS_BANDS) {
    const value = barMarkValue(classes[roadClass].value);
    if (value == null) {
      continue;
    }
    const label = roadClassLabel(roadClass);
    rows.push({
      id: roadClass,
      axisLabel: label,
      tooltipLabel: label,
      value,
      share: shareOfTotalPercent(value, total),
    });
  }

  return rows;
}

/** Five class labels, highest first, and no lengths. */
export function roadsClassPendingSlots(): PlaceCompositionSlot[] {
  return ROAD_CLASS_BANDS.map((roadClass) => ({
    id: roadClass,
    axisLabel: roadClassLabel(roadClass),
  }));
}
