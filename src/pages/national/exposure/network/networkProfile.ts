import type { NetworkCard } from '@/pages/national/exposure/network/networkCard';
import { NETWORK_UNIT_LABEL } from '@/pages/national/exposure/network/networkCopy';
import { POWER_PROFILE_CELL_LABEL } from '@/pages/national/exposure/power/powerCopy';
import { RAIL_PROFILE_CELL_LABEL } from '@/pages/national/exposure/rail/railCopy';
import { kmFormatter } from '@/pages/national/shared/format/kmFormat';
import type { MetricFact } from '@/pages/national/shared/series/metricFact';

/** Single-cell label. Rail and power have no class split. */
export function networkProfileCellLabel(card: NetworkCard): string {
  return card === 'rail' ? RAIL_PROFILE_CELL_LABEL : POWER_PROFILE_CELL_LABEL;
}

export type NetworkProfileCell = {
  label: string;
  /** Formatted absolute km, or null when the fact is missing. */
  valueText: string | null;
  /** `km` beside the figure. */
  unit: string;
};

/** One StatCell from a thin profile `length` fact. `km` sits beside the figure. */
export function buildNetworkProfileCell(length: MetricFact, label: string): NetworkProfileCell {
  const amount = length.value;
  const valueText = amount == null || !Number.isFinite(amount) ? null : kmFormatter(amount);
  return {
    label,
    valueText,
    unit: NETWORK_UNIT_LABEL,
  };
}

/** Empty cell — holds layout while the profile fetches. */
export function networkProfilePendingCell(label: string): NetworkProfileCell {
  return {
    label,
    valueText: null,
    unit: NETWORK_UNIT_LABEL,
  };
}
