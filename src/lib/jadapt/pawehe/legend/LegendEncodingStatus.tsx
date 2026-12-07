import { CircleAlert } from 'lucide-react';

import { TypeText } from '@/lib/mukhda/components/bespoke/typography/TypeText';
import {
  LEGEND_STATUS_EMPTY,
  LEGEND_STATUS_LOADING,
  LEGEND_STATUS_UNAVAILABLE,
} from '@/lib/pawehe/legend/legendStatusCopy';
import { LegendStatusRow } from '@/lib/playfair/legend/shared/LegendStatusRow';

export type LegendEncodingStatusKind = 'pending' | 'empty' | 'error';

type LegendEncodingStatusProps = {
  kind: LegendEncodingStatusKind;
  /** Settled-empty copy when `kind` is `empty`. Defaults to “No data”. */
  emptyLabel?: string;
};

/**
 * Reserved encoding-slot body for Stage legends.
 * Error shows a muted alert mark; pending and empty are text-only.
 */
export function LegendEncodingStatus({ kind, emptyLabel }: LegendEncodingStatusProps) {
  const isError = kind === 'error';
  const label =
    kind === 'pending'
      ? LEGEND_STATUS_LOADING
      : isError
        ? LEGEND_STATUS_UNAVAILABLE
        : (emptyLabel ?? LEGEND_STATUS_EMPTY);

  return (
    <LegendStatusRow
      leading={
        isError ? (
          <CircleAlert className="size-3.5 shrink-0 text-muted-foreground" aria-hidden />
        ) : undefined
      }
    >
      <TypeText as="p" step="body" emphasis="muted">
        {label}
      </TypeText>
    </LegendStatusRow>
  );
}
