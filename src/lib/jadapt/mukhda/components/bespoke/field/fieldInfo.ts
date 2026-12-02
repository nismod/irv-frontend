import type { ReactNode } from 'react';

import type { LabelWithInfoLayout } from '@/lib/mukhda/components/bespoke/label/LabelWithInfo';

export type { LabelWithInfoLayout };

/**
 * Shared info-tooltip props for field recipes.
 * `infoLayout` only applies when `info` is non-empty.
 * Field recipes compose via `FieldLabelWithInfo` / `FieldLegendWithInfo`, which
 * put text chrome inside `LabelWithInfo` (inline) or beside it (edge).
 */
export type FieldInfoProps = {
  /** Tooltip body — omit or leave empty to hide the info icon. */
  info?: ReactNode;
  /** Icon placement relative to the field label. Requires non-empty `info`. */
  infoLayout?: LabelWithInfoLayout;
  /** Screen-reader label for the info trigger; defaults to a generic phrase when omitted. */
  srLabel?: string;
};
