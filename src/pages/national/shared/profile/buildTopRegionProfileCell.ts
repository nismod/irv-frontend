import { PROFILE_PENDING_VALUE } from '@/pages/national/shared/profile/profileCellLabels';
import type { ProfileScoreboardCell } from '@/pages/national/shared/profile/ProfileScoreboard';
import type { PlaceRankRow } from '@/pages/national/shared/ranking/placeRankRows';

export const TOP_REGION_PROFILE_CELL_KEY = 'top-region';

/** Role prefix before the place name — change here to retitle every Top peer cell. */
export const TOP_REGION_PROFILE_LABEL_PREFIX = 'Top Region';

type BuildTopRegionProfileCellInput = {
  /** Unique-max place from `uniqueTopRegion`, or null when tied/sparse. */
  top: PlaceRankRow | null;
  formatValue: (value: number) => string;
  unit?: string;
  /**
   * While the places series is still loading, keep a Top Region slot with an em
   * dash so the scoreboard does not jump when the unique max arrives.
   */
  pending?: boolean;
};

/** `{TOP_REGION_PROFILE_LABEL_PREFIX}: {place}` — place is not a metric noun. */
export function topRegionProfileLabel(placeName: string): string {
  return `${TOP_REGION_PROFILE_LABEL_PREFIX}: ${placeName}`;
}

/**
 * Optional Top Region peer cell for a thin National Profile (Admin 0 total +
 * standout place). Label from `topRegionProfileLabel`; value uses the same
 * series as Top 10. Returns null when there is no unique max and the series is
 * not pending — omit the cell rather than a second “Highest …” panel. Pinned
 * Regional Profiles never call this (they use Region Rank instead).
 */
export function buildTopRegionProfileCell({
  top,
  formatValue,
  unit,
  pending = false,
}: BuildTopRegionProfileCellInput): ProfileScoreboardCell | null {
  const amount = top?.value != null && Number.isFinite(top.value) ? top.value : null;
  const placeName = top?.label ?? PROFILE_PENDING_VALUE;

  if (pending) {
    return {
      key: TOP_REGION_PROFILE_CELL_KEY,
      label: topRegionProfileLabel(placeName),
      valueText: amount == null ? null : formatValue(amount),
      unit,
      pending: true,
    };
  }
  if (top == null || amount == null) {
    return null;
  }
  return {
    key: TOP_REGION_PROFILE_CELL_KEY,
    label: topRegionProfileLabel(top.label),
    valueText: formatValue(amount),
    unit,
  };
}

/** Append Top Region after total (or any leading cells) when the helper returns a cell. */
export function withTopRegionProfileCell(
  cells: readonly ProfileScoreboardCell[],
  topCell: ProfileScoreboardCell | null,
): ProfileScoreboardCell[] {
  if (topCell == null) {
    return [...cells];
  }
  return [...cells, topCell];
}
