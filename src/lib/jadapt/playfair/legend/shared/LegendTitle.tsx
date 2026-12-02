import { useId, type ReactNode } from 'react';

import { LabelWithInfo } from '@/lib/mukhda/components/bespoke/label/LabelWithInfo';
import type { LabelWithInfoLayout } from '@/lib/mukhda/components/bespoke/label/LabelWithInfo';
import { cn } from '@/lib/mukhda/utils/shadcn/utils';

import { LEGEND_TITLE_CLASS } from './legendLabelStyles';

type LegendTitleProps = {
  children: ReactNode;
  info?: ReactNode;
  infoLayout?: LabelWithInfoLayout;
  srLabel?: string;
  /** Set by LegendFrame when wiring aria-labelledby; may be passed explicitly. */
  id?: string;
  className?: string;
};

/** Field-label title for a legend encoding block — optional info via mukhda LabelWithInfo. Default info sits inline after the title; pass infoLayout="edge" to align info with a full-bleed body (e.g. measured continuous ramp). */
export function LegendTitle({
  children,
  info,
  infoLayout = 'inline',
  srLabel,
  id,
  className,
}: LegendTitleProps) {
  const generatedId = useId();
  const titleId = id ?? generatedId;
  const resolvedSrLabel =
    srLabel ?? (typeof children === 'string' ? `About ${children}` : undefined);

  return (
    <div id={titleId} className={cn('min-w-0', className)}>
      <LabelWithInfo
        label={<span className={LEGEND_TITLE_CLASS}>{children}</span>}
        info={info}
        infoLayout={infoLayout}
        srLabel={resolvedSrLabel}
      />
    </div>
  );
}
