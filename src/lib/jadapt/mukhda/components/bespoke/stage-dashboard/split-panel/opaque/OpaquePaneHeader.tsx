import type { ReactNode } from 'react';

import { BusySpinner } from '@/lib/mukhda/components/bespoke/progress/BusySpinner';
import { UnavailableStatus } from '@/lib/mukhda/components/bespoke/progress/UnavailableStatus';
import { SurfaceTitle } from '@/lib/mukhda/components/bespoke/typography/SurfaceTitle';
import { TypeText } from '@/lib/mukhda/components/bespoke/typography/TypeText';
import { hasRenderableContent } from '@/lib/mukhda/utils/hasRenderableContent';

type OpaquePaneHeaderProps = {
  title?: ReactNode;
  subtitle?: ReactNode;
  /** End of the title row (actions). Shown after busy / error when set. */
  trailing?: ReactNode;
  /** Compact header spinner — does not replace `trailing`. */
  busy?: boolean;
  /**
   * Settled failure mark before `trailing`. Suppressed while `busy`.
   * Pass `errorDetail` for the tooltip sentence.
   */
  error?: boolean;
  /** Tooltip sentence when `error` is set. */
  errorDetail?: ReactNode;
};

/**
 * Title row for the opaque split-panel. No inset — the shell pads the pane.
 * `trailing` sits at the end of the title row; subtitle stacks under the title.
 * When `busy`, a spinner precedes trailing actions and the root is `aria-busy`.
 * Settled `error` shows UnavailableStatus when not busy.
 * No reserved status gutter — long titles wrap only when an end mark is present.
 */
export function OpaquePaneHeader({
  title,
  subtitle,
  trailing,
  busy = false,
  error = false,
  errorDetail,
}: OpaquePaneHeaderProps) {
  const hasTitle = hasRenderableContent(title);
  const hasSubtitle = hasRenderableContent(subtitle);
  const hasTrailing = hasRenderableContent(trailing);
  const showError = error && !busy;
  const hasEnd = busy || showError || hasTrailing;

  if (!hasTitle && !hasSubtitle && !hasEnd) {
    return null;
  }

  const heading = hasTitle ? (
    <SurfaceTitle level="primary" className="min-w-0 leading-none">
      {title}
    </SurfaceTitle>
  ) : null;

  const sub = hasSubtitle ? (
    <TypeText className="min-w-0" step="meta" emphasis="muted">
      {subtitle}
    </TypeText>
  ) : null;

  const identity =
    heading && sub ? (
      <div className="flex min-w-0 flex-1 flex-col gap-(--muk-stage-opaque-pane-title-subtitle-gap)">
        {heading}
        {sub}
      </div>
    ) : heading || sub ? (
      <div className="min-w-0 flex-1">{heading ?? sub}</div>
    ) : null;

  const end = hasEnd ? (
    <div className="flex shrink-0 items-center gap-(--muk-size-space-xs)">
      {busy ? <BusySpinner /> : null}
      {showError ? <UnavailableStatus detail={errorDetail ?? 'Unavailable'} /> : null}
      {hasTrailing ? trailing : null}
    </div>
  ) : null;

  if (identity && end) {
    return (
      <div
        className="flex items-start justify-between gap-(--muk-size-space-sm)"
        aria-busy={busy || undefined}
      >
        {identity}
        {end}
      </div>
    );
  }

  if (end) {
    return (
      <div className="flex justify-end" aria-busy={busy || undefined}>
        {end}
      </div>
    );
  }

  return identity;
}
