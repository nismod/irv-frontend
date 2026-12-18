import type { ReactNode } from 'react';

import {
  LabelWithInfo,
  type LabelWithInfoLayout,
} from '@/lib/mukhda/components/bespoke/label/LabelWithInfo';
import { FieldLabel, FieldLegend } from '@/lib/mukhda/components/shadcn/field';

/** Full-width row so the trailing accessory (e.g. slider readout) can sit at end. */
const fieldHeaderTitleAccessoryRowClassName =
  'flex w-full max-w-full flex-wrap items-center gap-x-2 gap-y-1';

/** Trailing slot — same line box and flex alignment as FieldLabel. */
const fieldHeaderAccessoryClassName =
  'ms-auto inline-flex min-w-0 shrink-0 items-center leading-snug';

function FieldHeaderAccessory({ children }: { children: ReactNode }) {
  return <span className={fieldHeaderAccessoryClassName}>{children}</span>;
}

type ComposeFieldHeaderWithInfoProps = {
  title?: ReactNode;
  info?: ReactNode;
  labelAccessory?: ReactNode;
  infoLayout?: LabelWithInfoLayout;
  srLabel?: string;
  showTitle: boolean;
  showInfo: boolean;
  showAccessory: boolean;
  /**
   * Wraps title text only (FieldLabel / FieldLegend). Must not wrap the
   * LabelWithInfo hug row — nesting that row inside FieldLabel’s
   * `flex items-center` drops the inline info icon.
   */
  renderTitle: (content: ReactNode) => ReactNode;
};

/**
 * Composes field/legend header chrome with optional info and accessory.
 *
 * - **inline** — `LabelWithInfo` owns the hug row; `renderTitle` supplies
 *   text-only chrome as the `label` child (same ownership as LegendTitle).
 *   The tip sits outside `<label>` / legend text, matching edge.
 * - **edge** — full-width grid; icon in its own cell; title chrome stays
 *   inside the label slot of that grid.
 */
function composeFieldHeaderWithInfo({
  title,
  info,
  labelAccessory,
  infoLayout = 'edge',
  srLabel,
  showTitle,
  showInfo,
  showAccessory,
  renderTitle,
}: ComposeFieldHeaderWithInfoProps) {
  if (!showTitle && !showInfo && !showAccessory) {
    return null;
  }

  const titleChrome = showTitle ? renderTitle(title) : null;

  if (infoLayout === 'inline') {
    // LabelWithInfo outer; renderTitle only wraps text (not the tip).
    const inlineTitleAndInfo = showInfo ? (
      <LabelWithInfo label={titleChrome} info={info} infoLayout="inline" srLabel={srLabel} />
    ) : (
      titleChrome
    );

    return (
      <div className={fieldHeaderTitleAccessoryRowClassName}>
        {inlineTitleAndInfo}
        {showAccessory ? <FieldHeaderAccessory>{labelAccessory}</FieldHeaderAccessory> : null}
      </div>
    );
  }

  if (showInfo) {
    const edgeTitle =
      showTitle || showAccessory ? (
        <div className={fieldHeaderTitleAccessoryRowClassName}>
          {titleChrome}
          {showAccessory ? <FieldHeaderAccessory>{labelAccessory}</FieldHeaderAccessory> : null}
        </div>
      ) : undefined;

    return <LabelWithInfo label={edgeTitle} info={info} infoLayout="edge" srLabel={srLabel} />;
  }

  if (showTitle || showAccessory) {
    return (
      <div className={fieldHeaderTitleAccessoryRowClassName}>
        {titleChrome}
        {showAccessory ? <FieldHeaderAccessory>{labelAccessory}</FieldHeaderAccessory> : null}
      </div>
    );
  }

  return null;
}

type FieldLabelWithInfoProps = {
  label?: ReactNode;
  info?: ReactNode;
  labelAccessory?: ReactNode;
  htmlFor?: string;
  labelId?: string;
  srLabel?: string;
  infoLayout?: LabelWithInfoLayout;
  showLabel: boolean;
  showInfo: boolean;
  showAccessory: boolean;
  /** Passed to FieldLabel — e.g. cursor-pointer beside checkbox/radio. */
  labelClassName?: string;
};

/**
 * Field label row with optional info and accessory.
 * Inline layout: LabelWithInfo owns the hug row; FieldLabel wraps text only.
 * Edge layout: LabelWithInfo owns the full-width grid; icon in its own cell.
 */
export function FieldLabelWithInfo({
  label,
  info,
  labelAccessory,
  htmlFor,
  labelId,
  srLabel,
  infoLayout = 'edge',
  showLabel,
  showInfo,
  showAccessory,
  labelClassName,
}: FieldLabelWithInfoProps) {
  return composeFieldHeaderWithInfo({
    title: label,
    info,
    labelAccessory,
    infoLayout,
    srLabel,
    showTitle: showLabel,
    showInfo,
    showAccessory,
    renderTitle: (content) => (
      <FieldLabel id={labelId} htmlFor={htmlFor} className={labelClassName}>
        {content}
      </FieldLabel>
    ),
  });
}

type FieldLegendWithInfoProps = {
  label?: ReactNode;
  info?: ReactNode;
  labelAccessory?: ReactNode;
  srLabel?: string;
  infoLayout?: LabelWithInfoLayout;
  showLabel: boolean;
  showInfo: boolean;
  showAccessory: boolean;
};

/**
 * Group label row for fieldsets — same layout ownership as FieldLabelWithInfo,
 * rendered as `<legend variant="label">`.
 */
export function FieldLegendWithInfo({
  label,
  info,
  labelAccessory,
  srLabel,
  infoLayout = 'edge',
  showLabel,
  showInfo,
  showAccessory,
}: FieldLegendWithInfoProps) {
  return composeFieldHeaderWithInfo({
    title: label,
    info,
    labelAccessory,
    infoLayout,
    srLabel,
    showTitle: showLabel,
    showInfo,
    showAccessory,
    renderTitle: (content) => <FieldLegend variant="label">{content}</FieldLegend>,
  });
}
