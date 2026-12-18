import { useId, type CSSProperties, type ReactNode } from 'react';

import { LabelWithInfo } from '@/lib/mukhda/components/bespoke/label/LabelWithInfo';
import { BusySpinner } from '@/lib/mukhda/components/bespoke/progress/BusySpinner';
import { UnavailableStatus } from '@/lib/mukhda/components/bespoke/progress/UnavailableStatus';
import { SurfaceTitle } from '@/lib/mukhda/components/bespoke/typography/SurfaceTitle';
import { TypeText } from '@/lib/mukhda/components/bespoke/typography/TypeText';
import { hasRenderableContent } from '@/lib/mukhda/utils/hasRenderableContent';
import { cn } from '@/lib/mukhda/utils/shadcn/utils';

type StatBlockProps = {
  title?: string;
  /** Tooltip beside the title. */
  info?: ReactNode;
  /**
   * Supporting line under the title — place and series filters.
   * Keep presentation toggles on `view` (e.g. ChartViewCaption).
   */
  subtitle?: ReactNode;
  /**
   * Optional readouts after subtitle for non-chart scoreboards.
   * Sit above `view` / `selected`. Chart panels mount meta StatCells on
   * `figures` (after Selected) instead — not here.
   */
  metrics?: ReactNode;
  /**
   * Presentation controls under the subtitle (chart-local View: row).
   * Pass a node such as ChartViewCaption — not a plain string.
   */
  view?: ReactNode;
  /**
   * Selection pin caption under `view` (e.g. ChartSelectedCaption).
   * Chart-local; omit on plain scoreboards.
   */
  selected?: ReactNode;
  /**
   * Meta StatCell readouts after View/Selected (chart panels via ChartSection).
   * Stay in the copy column so `--play-stat-header-body-gap` separates them
   * from the legend/plot body — not ChartFigure’s legend band.
   */
  figures?: ReactNode;
  /**
   * End-aligned control beside the title+subtitle column.
   * Title→subtitle spacing does not depend on action height.
   * Shown after busy / error when those are set.
   */
  action?: ReactNode;
  /**
   * Compact header spinner. No reserved gutter when false; title uses full width.
   */
  busy?: boolean;
  /**
   * Settled failure mark. Suppressed while `busy`.
   * Pass `errorDetail` for the tooltip sentence.
   */
  error?: boolean;
  /** Tooltip sentence when `error` is set. */
  errorDetail?: ReactNode;
  children?: ReactNode;
  className?: string;
};

/**
 * Titled figure section. Scoreboards use `StatBlockGrid` as the body; chart
 * panels use `ChartSection` (StatBlock chrome wrapping `ChartFigure`).
 * Optional `busy` / `error` marks sit in the title-row end cluster. Status is
 * not reserved when absent — long titles wrap only beside a present end mark
 * or `action`.
 *
 * Copy column groups: identity (title + subtitle), optional `metrics`,
 * captions (`view` + `selected`), then optional `figures`. Gaps use
 * `--play-stat-identity-gap`, `--play-stat-caption-gap`, and
 * `--play-stat-identity-caption-gap` between consecutive groups.
 * Header→body uses `--play-stat-header-body-gap` (clears the legend/plot).
 */
export function StatBlock({
  title,
  info,
  subtitle,
  metrics,
  view,
  selected,
  figures,
  action,
  busy = false,
  error = false,
  errorDetail,
  children,
  className,
}: StatBlockProps) {
  const titleId = useId();
  const hasTitle = hasRenderableContent(title);
  const hasSubtitle = hasRenderableContent(subtitle);
  const hasMetrics = hasRenderableContent(metrics);
  const hasView = hasRenderableContent(view);
  const hasSelected = hasRenderableContent(selected);
  const hasFigures = hasRenderableContent(figures);
  const hasAction = hasRenderableContent(action);
  const showError = error && !busy;
  const hasEnd = busy || showError || hasAction;
  const hasIdentity = hasTitle || hasSubtitle;
  const hasCaptions = hasView || hasSelected;
  const hasHeader = hasIdentity || hasMetrics || hasCaptions || hasFigures || hasEnd;
  const hasBody = hasRenderableContent(children);

  if (!hasHeader && !hasBody) {
    return null;
  }

  const heading = hasTitle ? (
    <SurfaceTitle id={titleId} level="secondary" as="h3" className="min-w-0">
      <LabelWithInfo
        label={title}
        info={info}
        srLabel={hasRenderableContent(info) ? `About ${title}` : undefined}
        infoLayout="inline"
      />
    </SurfaceTitle>
  ) : null;

  // Strings get caption type; nodes compose their own type so a control is not
  // trapped in TypeText.
  const sub = !hasSubtitle ? null : typeof subtitle === 'string' ? (
    <TypeText as="div" step="body" emphasis="muted" className="leading-5">
      {subtitle}
    </TypeText>
  ) : (
    <div className="leading-5">{subtitle}</div>
  );

  const identityStyle: CSSProperties | undefined =
    hasTitle && hasSubtitle ? { gap: 'var(--play-stat-identity-gap)' } : undefined;
  const identityStack = hasIdentity ? (
    <div className="flex flex-col" style={identityStyle}>
      {heading}
      {sub}
    </div>
  ) : null;

  const metricsStack = hasMetrics ? <div className="min-w-0">{metrics}</div> : null;

  const captionStyle: CSSProperties | undefined =
    hasView && hasSelected ? { gap: 'var(--play-stat-caption-gap)' } : undefined;
  const captionStack = hasCaptions ? (
    <div className="flex flex-col leading-5" style={captionStyle}>
      {hasView ? view : null}
      {hasSelected ? selected : null}
    </div>
  ) : null;

  const figuresStack = hasFigures ? <div className="min-w-0">{figures}</div> : null;

  // Identity → metrics → captions → figures as siblings (not an array) so
  // React does not warn about missing keys. Null stacks omit; flex gap only
  // spans the rendered groups.
  const copyGroupCount =
    Number(hasIdentity) + Number(hasMetrics) + Number(hasCaptions) + Number(hasFigures);
  const copyStyle: CSSProperties | undefined =
    copyGroupCount > 1 ? { gap: 'var(--play-stat-identity-caption-gap)' } : undefined;
  const copyColumn =
    copyGroupCount > 0 ? (
      <div className="flex min-w-0 flex-1 flex-col" style={copyStyle}>
        {identityStack}
        {metricsStack}
        {captionStack}
        {figuresStack}
      </div>
    ) : null;

  const end = hasEnd ? (
    <div className="flex shrink-0 items-center gap-(--play-size-space-xs)">
      {busy ? <BusySpinner /> : null}
      {showError ? <UnavailableStatus detail={errorDetail ?? 'Unavailable'} /> : null}
      {hasAction ? action : null}
    </div>
  ) : null;

  // One node so header–body gap does not sit between title and subtitle.
  const header =
    copyColumn && end ? (
      <div className="flex min-w-0 items-start justify-between gap-(--play-size-space-sm)">
        {copyColumn}
        {end}
      </div>
    ) : copyColumn ? (
      copyColumn
    ) : end ? (
      <div className="flex justify-end">{end}</div>
    ) : null;

  return (
    <section
      className={cn('min-w-0', className)}
      aria-labelledby={hasTitle ? titleId : undefined}
      aria-busy={busy || undefined}
    >
      {hasHeader && hasBody ? (
        <div
          className="flex h-auto min-w-0 flex-col overflow-visible"
          style={{ gap: 'var(--play-stat-header-body-gap)' }}
        >
          {header}
          {children}
        </div>
      ) : (
        <>
          {header}
          {hasBody ? children : null}
        </>
      )}
    </section>
  );
}
