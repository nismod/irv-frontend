import { useId, type ReactNode } from 'react';

import {
  expandableCardBodyInsetClassName,
  expandableCardBodyRegionClassName,
  expandableCardHeaderLinksClassName,
} from '@/lib/mukhda/components/bespoke/card/expandable/expandableCardLayout';
import {
  InteractiveCardContent,
  InteractiveCardDescription,
  InteractiveCardHeader,
  InteractiveCardShell,
  InteractiveCardTitle,
  InteractiveCardTrigger,
} from '@/lib/mukhda/components/bespoke/card/InteractiveCard';
import { BusySpinner } from '@/lib/mukhda/components/bespoke/progress/BusySpinner';
import { UnavailableStatus } from '@/lib/mukhda/components/bespoke/progress/UnavailableStatus';
import { hasRenderableContent } from '@/lib/mukhda/utils/hasRenderableContent';
import { cn } from '@/lib/mukhda/utils/shadcn/utils';

type ExpandableCardProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: ReactNode;
  description?: ReactNode;
  /** Row below the trigger, outside the button — e.g. resource links. */
  headerLinks?: ReactNode;
  /** Non-control detail beside the trailing icon (after `busy` / error). */
  headerAccessory?: ReactNode;
  /** Compact header spinner before `headerAccessory` and the trailing icon. */
  busy?: boolean;
  /**
   * Settled failure mark before `headerAccessory`. Suppressed while `busy`.
   * Pass `errorDetail` for the tooltip sentence.
   */
  error?: boolean;
  /** Tooltip sentence when `error` is set. */
  errorDetail?: ReactNode;
  /** Non-control block under the header when open — e.g. a legend. Sits above children. */
  detail?: ReactNode;
  iconOpen?: ReactNode;
  iconClosed?: ReactNode;
  disabled?: boolean;
  className?: string;
  children?: ReactNode;
};

/**
 * Controlled disclosure card — compose body sections with ExpandableCardSections.
 * Open paints the selected surface even when there is no body. `detail` sits
 * under the header; `children` are the controls below it. When `busy`, a
 * spinner precedes headerAccessory and the trigger is `aria-busy`. Settled
 * `error` shows UnavailableStatus when not busy. Status marks are not reserved
 * when absent — long titles wrap only beside a present end cluster.
 */
export function ExpandableCard({
  open,
  onOpenChange,
  title,
  description,
  headerLinks,
  headerAccessory,
  busy = false,
  error = false,
  errorDetail,
  detail,
  iconOpen,
  iconClosed,
  disabled,
  className,
  children,
}: ExpandableCardProps) {
  const id = useId();
  const triggerId = `expandable-card-trigger-${id}`;
  const panelId = `expandable-card-panel-${id}`;
  const hasDetail = hasRenderableContent(detail);
  const hasPanel = hasRenderableContent(children);
  const hasBody = hasDetail || hasPanel;
  const hasHeaderLinks = hasRenderableContent(headerLinks);
  const showError = error && !busy;
  const hasTrailing =
    busy ||
    showError ||
    iconOpen !== undefined ||
    iconClosed !== undefined ||
    hasRenderableContent(headerAccessory);
  const trailingIcon = open ? iconOpen : iconClosed;

  return (
    <InteractiveCardShell selected={open} disabled={disabled} className={className}>
      <InteractiveCardTrigger
        id={triggerId}
        aria-expanded={hasBody ? open : undefined}
        aria-controls={hasBody ? panelId : undefined}
        aria-busy={busy || undefined}
        disabled={disabled}
        onClick={() => onOpenChange(!open)}
      >
        <InteractiveCardContent>
          {hasTrailing ? (
            <InteractiveCardHeader>
              <InteractiveCardTitle>{title}</InteractiveCardTitle>
              <div className="flex shrink-0 items-center gap-2 pt-0.5">
                {busy ? <BusySpinner /> : null}
                {showError ? <UnavailableStatus detail={errorDetail ?? 'Unavailable'} /> : null}
                {headerAccessory}
                {trailingIcon ? <span aria-hidden="true">{trailingIcon}</span> : null}
              </div>
            </InteractiveCardHeader>
          ) : (
            <InteractiveCardTitle>{title}</InteractiveCardTitle>
          )}
          {hasRenderableContent(description) ? (
            <InteractiveCardDescription>{description}</InteractiveCardDescription>
          ) : null}
        </InteractiveCardContent>
      </InteractiveCardTrigger>

      {hasHeaderLinks ? (
        <div className={expandableCardHeaderLinksClassName}>{headerLinks}</div>
      ) : null}

      {hasBody ? (
        <div
          id={panelId}
          role="region"
          aria-labelledby={triggerId}
          hidden={!open}
          className={expandableCardBodyRegionClassName}
        >
          {hasDetail ? <div className={expandableCardBodyInsetClassName}>{detail}</div> : null}
          {hasPanel ? (
            <div
              className={cn(
                expandableCardBodyInsetClassName,
                hasDetail && 'border-t border-(--muk-card-border)',
              )}
            >
              {children}
            </div>
          ) : null}
        </div>
      ) : null}
    </InteractiveCardShell>
  );
}
