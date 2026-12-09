import type { ReactNode } from 'react';

import { ForegroundPanel } from '@/lib/mukhda/components/bespoke/foreground-panel/ForegroundPanel';
import { TypeText } from '@/lib/mukhda/components/bespoke/typography/TypeText';
import { cn } from '@/lib/mukhda/utils/shadcn/utils';
import { StatBlock } from '@/lib/playfair/figure/StatBlock';
import { StatBlockGrid } from '@/lib/playfair/figure/StatBlockGrid';
import { StatCell } from '@/lib/playfair/figure/StatCell';

import {
  NATIONAL_PROFILE_ERROR,
  NATIONAL_PROFILE_TITLE,
} from '@/pages/national/shared/profile/profileBlockTitle';
import {
  NO_DATA_LABEL,
  PROFILE_PENDING_VALUE,
  profileFigureUnit,
} from '@/pages/national/shared/profile/profileCellLabels';

/**
 * One figure on a National / Regional Profile scoreboard.
 * Omit `emphasized` / `onLabelSelect` for read-only cells (Total, Top Region,
 * Region Rank). Callers own selection policy (`profileCellEmphasized`).
 */
export type ProfileScoreboardCell = {
  key: string;
  label: string;
  valueText: string | null;
  unit?: string;
  shareText?: string | null;
  /**
   * When true, `shareText` sits on its own line under the figure (`basis-full`).
   * Opt-in — Region Rank `of N` and other inline shares stay beside the value.
   * While pending, a stacked cell keeps an invisible share strut so pin
   * transitions do not collapse then grow the mosaic tile.
   */
  shareStacked?: boolean;
  /** When set, this cell settles on its own. Otherwise the panel busy flag applies. */
  pending?: boolean;
  /** Selected sibling — semibold + underline. Omit on a one-cell row. */
  emphasized?: boolean;
  /**
   * When set, the label is a control that changes selection.
   * Omit while pending or for non-selectable siblings.
   */
  onLabelSelect?: () => void;
};

/**
 * Figure text for one cell.
 * Pending or hard-error with a null figure → em dash (interactive profiles).
 * Settled missing fact (no error) → `No data`.
 */
export function profileScoreboardFigureText(
  pending: boolean,
  text: string | null,
  error = false,
): string {
  if (pending || (error && text == null)) {
    return PROFILE_PENDING_VALUE;
  }
  return text ?? NO_DATA_LABEL;
}

/**
 * Secondary context beside (or under) the figure — muted meta (`of N`,
 * `N% of total`). Not the measure unit (`StatCell.unit` matches the figure
 * weight). Pass `stacked` so the share takes a full flex line under the
 * figure (Risk Population `% of total`); leave off for inline `of N`.
 * When `reserve` is set (pending + stacked), paint an invisible meta strut
 * so the cell keeps share-line height without showing a fake percentage.
 */
function shareDelta(
  shareText: string | null | undefined,
  stacked = false,
  reserve = false,
): ReactNode {
  if (reserve) {
    return (
      <TypeText
        as="span"
        step="meta"
        emphasis="muted"
        tabular
        aria-hidden
        className="invisible basis-full"
      >
        {'\u00a0'}
      </TypeText>
    );
  }
  if (shareText == null) {
    return undefined;
  }
  return (
    <TypeText
      as="span"
      step="meta"
      emphasis="muted"
      tabular
      className={stacked ? 'basis-full' : undefined}
    >
      {shareText}
    </TypeText>
  );
}

type ProfileScoreboardProps = {
  title?: string;
  subtitle: string;
  busy: boolean;
  error: boolean;
  cells: readonly ProfileScoreboardCell[];
};

/**
 * National / Regional Profile scoreboard — one StatBlock for Admin 0 or pinned
 * place figures. Cell columns come from `StatBlockGrid` auto-fit
 * (`--play-stat-cell-min`); the mosaic host does not force 1-col. Totals may
 * append Top Region (`buildTopRegionProfileCell`) or Region Rank
 * (`buildRegionRankProfileCell`). Interactive class cells pass `emphasized` /
 * `onLabelSelect`; omit for read-only.
 */
export function ProfileScoreboard({
  title = NATIONAL_PROFILE_TITLE,
  subtitle,
  busy,
  error,
  cells,
}: ProfileScoreboardProps) {
  return (
    <ForegroundPanel className={cn('national-profile-scoreboard', 'min-w-0')} aria-label={title}>
      <StatBlock
        title={title}
        subtitle={subtitle}
        busy={busy}
        error={error}
        errorDetail={NATIONAL_PROFILE_ERROR}
      >
        <StatBlockGrid>
          {cells.map((cell) => {
            const pending = cell.pending ?? busy;
            const valueText = profileScoreboardFigureText(pending, cell.valueText, error);
            const showUnitAndShare = !pending && !(error && cell.valueText == null);
            const stacked = cell.shareStacked === true;
            return (
              <StatCell
                key={cell.key}
                label={cell.label}
                value={valueText}
                unit={profileFigureUnit(cell.unit, showUnitAndShare ? cell.valueText : null)}
                delta={shareDelta(
                  showUnitAndShare ? cell.shareText : null,
                  stacked,
                  pending && stacked,
                )}
                emphasized={cell.emphasized}
                onLabelSelect={cell.onLabelSelect}
              />
            );
          })}
        </StatBlockGrid>
      </StatBlock>
    </ForegroundPanel>
  );
}
