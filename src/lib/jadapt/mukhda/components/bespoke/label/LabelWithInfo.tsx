import type { ReactNode } from 'react';

import { InfoTooltip } from '@/lib/mukhda/components/bespoke/tooltip/info/InfoTooltip';
import { cn } from '@/lib/mukhda/utils/shadcn/utils';

import {
  labelWithInfoEdgeRowClassName,
  labelWithInfoIconRowClassName,
  labelWithInfoInlineIconClassName,
  labelWithInfoInlineIconOpticalClassName,
  labelWithInfoInlineRowClassName,
} from './labelWithInfoStyles';

export type LabelWithInfoLayout = 'edge' | 'inline';

/**
 * Vertical alignment of the inline info tip relative to the label line.
 * - `center` — hug-row `items-center` (default; field labels, surface titles).
 * - `optical` — 2px down for meta/small type vs the fixed tip hit-box.
 * Ignored when `infoLayout` is `edge`.
 */
export type LabelWithInfoIconAlign = 'center' | 'optical';

type LabelWithInfoLayoutProps = {
  label: ReactNode;
  info: ReactNode;
  srLabel?: string;
  className?: string;
};

function LabelWithInfoInfoIcon({
  info,
  srLabel,
  triggerClassName,
}: {
  info: ReactNode;
  srLabel?: string;
  triggerClassName?: string;
}) {
  return (
    <span className={labelWithInfoIconRowClassName}>
      <InfoTooltip content={info} srLabel={srLabel} triggerClassName={triggerClassName} />
    </span>
  );
}

function labelWithInfoInline({
  label,
  info,
  srLabel,
  className,
  infoIconAlign,
}: LabelWithInfoLayoutProps & { infoIconAlign: LabelWithInfoIconAlign }) {
  const triggerClassName =
    infoIconAlign === 'optical'
      ? labelWithInfoInlineIconOpticalClassName
      : labelWithInfoInlineIconClassName;

  return (
    <span className={cn(labelWithInfoInlineRowClassName, className)}>
      <span className="min-w-0">{label}</span>
      <InfoTooltip content={info} srLabel={srLabel} triggerClassName={triggerClassName} />
    </span>
  );
}

function labelWithInfoEdgeRow({
  label,
  info,
  srLabel,
  className,
}: LabelWithInfoLayoutProps & { label?: ReactNode }) {
  if (!label) {
    return (
      <div
        className={cn(labelWithInfoEdgeRowClassName, 'grid-cols-1 justify-items-end', className)}
      >
        <LabelWithInfoInfoIcon info={info} srLabel={srLabel} />
      </div>
    );
  }

  return (
    <div className={cn(labelWithInfoEdgeRowClassName, 'grid-cols-[minmax(0,1fr)_auto]', className)}>
      {label}
      <LabelWithInfoInfoIcon info={info} srLabel={srLabel} />
    </div>
  );
}

type LabelWithInfoProps = {
  label: ReactNode;
  info?: ReactNode;
  srLabel?: string;
  infoLayout?: LabelWithInfoLayout;
  /**
   * Inline tip vertical align. Default `center`. Pass `optical` for meta/small
   * labels (e.g. StatCell). No effect when `infoLayout` is `edge`.
   */
  infoIconAlign?: LabelWithInfoIconAlign;
  className?: string;
};

/** Label row with optional info tooltip — edge (line end) or inline (hugs label). */
export function LabelWithInfo({
  label,
  info,
  srLabel,
  infoLayout = 'edge',
  infoIconAlign = 'center',
  className,
}: LabelWithInfoProps) {
  if (!info) {
    return label;
  }

  if (infoLayout === 'inline') {
    return labelWithInfoInline({
      label,
      info,
      srLabel,
      className,
      infoIconAlign,
    });
  }

  return labelWithInfoEdgeRow({ label, info, srLabel, className });
}
