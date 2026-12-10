import type { ProfileScoreboardCell } from '@/pages/national/shared/profile/ProfileScoreboard';

export const REGION_RANK_PROFILE_CELL_KEY = 'region-rank';

export const REGION_RANK_PROFILE_LABEL = 'Region Rank';

type BuildRegionRankProfileCellInput = {
  /** 1-based rank among finite peers at this grain (highest = 1). */
  rank: number | null;
  /**
   * Finite peer count at this grain — shown as muted `of N` via `shareText`
   * (same secondary style as percent shares; not the measure unit).
   */
  peerCount: number;
  /**
   * While the places series is still loading, keep a Rank slot with an em dash
   * so the scoreboard does not jump when the rank arrives.
   */
  pending?: boolean;
  /**
   * When true (default), omit the cell if rank is missing and not pending —
   * same spirit as a tied Top. When false, always return a Rank cell (null
   * figure → No data) so pinned boards keep a stable third slot.
   */
  omitWhenUnranked?: boolean;
};

/**
 * Optional Region Rank cell for a thin Regional Profile (pinned place total +
 * peer standing). Value is the rank; `shareText` carries muted
 * `of {peerCount}` when there are at least two finite peers.
 *
 * Default omits the cell when unranked. Pass `omitWhenUnranked: false` to keep
 * the slot when the map metric is null for that place (e.g. no eligible
 * adaptation). National (unpinned) profiles use Top instead.
 */
export function buildRegionRankProfileCell({
  rank,
  peerCount,
  pending = false,
  omitWhenUnranked = true,
}: BuildRegionRankProfileCellInput): ProfileScoreboardCell | null {
  // `of N` only beside a real rank — not next to No data / pending em dash.
  const ofPeers = rank != null && peerCount >= 2 ? `of ${peerCount}` : null;
  if (pending) {
    return {
      key: REGION_RANK_PROFILE_CELL_KEY,
      label: REGION_RANK_PROFILE_LABEL,
      valueText: rank == null ? null : String(rank),
      shareText: ofPeers,
      pending: true,
    };
  }
  if (rank == null || peerCount < 2) {
    if (omitWhenUnranked) {
      return null;
    }
    return {
      key: REGION_RANK_PROFILE_CELL_KEY,
      label: REGION_RANK_PROFILE_LABEL,
      valueText: null,
    };
  }
  return {
    key: REGION_RANK_PROFILE_CELL_KEY,
    label: REGION_RANK_PROFILE_LABEL,
    valueText: String(rank),
    shareText: ofPeers,
  };
}

/** Append Region Rank after total (or any leading cells) when the helper returns a cell. */
export function withRegionRankProfileCell(
  cells: readonly ProfileScoreboardCell[],
  rankCell: ProfileScoreboardCell | null,
): ProfileScoreboardCell[] {
  if (rankCell == null) {
    return [...cells];
  }
  return [...cells, rankCell];
}
