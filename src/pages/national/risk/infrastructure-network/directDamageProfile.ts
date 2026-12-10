import { barMarkValue } from '@/lib/playfair/charts/band/bar/barMarkValue';
import { shareOfTotalPercent } from '@/lib/playfair/charts/shared/shareOfTotal';

import {
  DIRECT_DAMAGE_METRIC_LABEL,
  directDamageInfrastructureLabel,
} from '@/pages/national/risk/infrastructure-network/directDamageCopy';
import type { DirectDamageProfileClasses } from '@/pages/national/risk/infrastructure-network/fetchDirectDamage';
import { FLOODING_INFRASTRUCTURE_TYPES } from '@/pages/national/risk/infrastructure-network/infrastructureType';
import type {
  PlaceCompositionRow,
  PlaceCompositionSlot,
} from '@/pages/national/shared/composition/PlaceCompositionChart';
import { ROAD_CLASS_BANDS, roadClassLabel } from '@/pages/national/shared/controls/roadClass';
import { longUsdFormatter } from '@/pages/national/shared/format/usdFormat';

function emptyClasses(): DirectDamageProfileClasses {
  const fact = { value: null };
  return {
    all: fact,
    motorway: fact,
    trunk: fact,
    primary: fact,
    secondary: fact,
    tertiary: fact,
  };
}

type DirectDamageProfileCell = {
  key: string;
  label: string;
  /** Formatted USD, or null when the fact is missing. */
  valueText: string | null;
};

/**
 * Thin cyclone/power Regional Profile — one EAD cell from published All.
 * Flooding uses Damage by Infrastructure Type instead of this tile.
 */
export function buildDirectDamageProfileCells(
  classes: DirectDamageProfileClasses,
): DirectDamageProfileCell[] {
  const amount = barMarkValue(classes.all.value);
  return [
    {
      key: 'ead',
      label: DIRECT_DAMAGE_METRIC_LABEL,
      valueText: amount == null ? null : longUsdFormatter(amount),
    },
  ];
}

/** Empty EAD cell — holds layout while the profile fetches. */
export function directDamageProfilePendingCells(): DirectDamageProfileCell[] {
  return buildDirectDamageProfileCells(emptyClasses());
}

/** Published All as a formatted USD figure — overview network peers, not a class cell. */
export function directDamageNetworkTotalValueText(
  classes: DirectDamageProfileClasses | undefined,
): string | null {
  const amount = barMarkValue(classes?.all.value);
  return amount == null ? null : longUsdFormatter(amount);
}

/**
 * Flooding Roads vs Rail from each published All EAD.
 * Peer bars only — not a partition of a network whole (share stays null).
 * A missing type is omitted. Zero stays a bar.
 */
export function buildDirectDamageInfrastructureRows(
  road: DirectDamageProfileClasses | undefined,
  rail: DirectDamageProfileClasses | undefined,
): PlaceCompositionRow[] {
  const byType: Partial<
    Record<(typeof FLOODING_INFRASTRUCTURE_TYPES)[number], DirectDamageProfileClasses>
  > = { road, rail };

  const rows: PlaceCompositionRow[] = [];
  for (const type of FLOODING_INFRASTRUCTURE_TYPES) {
    const value = barMarkValue(byType[type]?.all.value);
    if (value == null) {
      continue;
    }
    const label = directDamageInfrastructureLabel(type);
    rows.push({
      id: type,
      axisLabel: label,
      tooltipLabel: label,
      value,
      share: null,
    });
  }
  return rows;
}

/** Roads and Rail labels, flooding order, and no amounts. */
export function directDamageInfrastructurePendingSlots(): PlaceCompositionSlot[] {
  return FLOODING_INFRASTRUCTURE_TYPES.map((type) => ({
    id: type,
    axisLabel: directDamageInfrastructureLabel(type),
  }));
}

/**
 * Motorway through Tertiary, highest class first.
 * Share is of published All. A missing class is omitted.
 * A null All drops every share. Zero stays a bar.
 */
export function buildDirectDamageClassRows(
  classes: DirectDamageProfileClasses,
): PlaceCompositionRow[] {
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

/** Five class labels, highest first, and no amounts. */
export function directDamageClassPendingSlots(): PlaceCompositionSlot[] {
  return ROAD_CLASS_BANDS.map((roadClass) => ({
    id: roadClass,
    axisLabel: roadClassLabel(roadClass),
  }));
}
