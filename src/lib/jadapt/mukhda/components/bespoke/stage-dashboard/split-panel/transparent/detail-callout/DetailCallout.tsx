import type { ReactNode } from 'react';

import { DismissButton } from '@/lib/mukhda/components/bespoke/button/DismissButton';
import { SurfaceTitle } from '@/lib/mukhda/components/bespoke/typography/SurfaceTitle';
import { TypeText } from '@/lib/mukhda/components/bespoke/typography/TypeText';
import { hasRenderableContent } from '@/lib/mukhda/utils/hasRenderableContent';
import { cn } from '@/lib/mukhda/utils/shadcn/utils';

import {
  detailCalloutHeaderBandClassName,
  detailCalloutPanelClassName,
} from './detailCalloutStyles';
import { StageCalloutShell } from './StageCalloutShell';

export type DetailCalloutProps = {
  title: string;
  /** Optional mark before the title (swatch, icon). */
  leading?: ReactNode;
  subtitle?: string;
  /** Body recipe — typically `DetailCalloutMetrics` or `DetailCalloutFields`. */
  children?: ReactNode;
  /** Full-width row after the body (caller-owned action). */
  footer?: ReactNode;
  showClose?: boolean;
  onClose?: () => void;
  /** Override the shell default `min-w-48 max-w-64 w-max`. */
  widthClassName?: string;
};

/**
 * Anchored stage callout: title, optional swatch and subtitle, close, body, footer.
 * Mount in a SlotFrame anchor. Body and footer are slots — use the metric or field
 * helpers, or pass custom children. Close sits in the header corner so a subtitle
 * does not pull it down.
 */
export function DetailCallout({
  title,
  leading,
  subtitle,
  children,
  footer,
  showClose = false,
  onClose,
  widthClassName,
}: DetailCalloutProps) {
  const onDismiss = showClose ? onClose : undefined;
  const showLeading = hasRenderableContent(leading);
  const showBody = hasRenderableContent(children);
  const showFooter = hasRenderableContent(footer);
  const interactive = Boolean(onDismiss || showFooter);

  return (
    <StageCalloutShell interactive={interactive} widthClassName={widthClassName}>
      <div className={cn(detailCalloutPanelClassName(), 'text-card-foreground')}>
        <div className={cn(detailCalloutHeaderBandClassName(), 'relative')}>
          <div className={cn('min-w-0', onDismiss && 'pe-(--muk-dismiss-button-size)')}>
            <div className="flex items-center gap-(--muk-size-space-xs)">
              {showLeading ? (
                <div className="flex shrink-0 items-center self-center">{leading}</div>
              ) : null}
              <SurfaceTitle
                level="secondary"
                className="min-w-0 flex-1 truncate leading-tight"
                title={title}
              >
                {title}
              </SurfaceTitle>
            </div>
            {subtitle ? (
              <TypeText
                as="div"
                step="micro"
                emphasis="muted"
                className="mt-0.5 line-clamp-2 leading-tight"
                title={subtitle}
              >
                {subtitle}
              </TypeText>
            ) : null}
          </div>
          {onDismiss ? (
            <div className="absolute top-1 right-2">
              <DismissButton onClick={onDismiss} ariaLabel="Close" />
            </div>
          ) : null}
        </div>
        {showBody || showFooter ? (
          <div className="flex flex-col gap-(--muk-size-space-xs) p-(--muk-stage-callout-padding)">
            {showBody ? children : null}
            {showFooter ? <div className="pt-0.5">{footer}</div> : null}
          </div>
        ) : null}
      </div>
    </StageCalloutShell>
  );
}
