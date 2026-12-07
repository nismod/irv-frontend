import { ChevronRight } from 'lucide-react';
import { Fragment } from 'react';

import { AppLink as Link } from '@/lib/mukhda/components/bespoke/link/AppLink';
import { siteChromeTextLinkClassName } from '@/lib/mukhda/components/bespoke/site/chrome/siteChromeTextLinkClassName';
import {
  siteChromeLabelType,
  siteChromeMutedLabelType,
} from '@/lib/mukhda/components/bespoke/site/chrome/siteChromeType';
import { cn } from '@/lib/mukhda/utils/shadcn/utils';
import { typeClassName } from '@/lib/mukhda/utils/typography/typeClassName';

/**
 * Soft progress cue for a multi-step product journey. Parent sets `status` —
 * this component does not infer completion. Statuses are orientation only:
 * `ahead` steps stay clickable when `href` is set (never a hard gate).
 *
 * Sibling journey rail — not an ancestor breadcrumb (`DocsTrail` / slash path).
 */
export type SiteStepRailStatus = 'done' | 'current' | 'ahead';

export type SiteStepRailItem = {
  label: string;
  /** Omit on the current step (rendered as text, not a link). */
  href?: string;
  status: SiteStepRailStatus;
  /** Optional native tooltip (e.g. soft hint on ahead steps). */
  title?: string;
};

type SiteStepRailProps = {
  items: readonly SiteStepRailItem[];
  /** Accessible name for the landmark (default: “Steps”). */
  'aria-label'?: string;
  className?: string;
};

/**
 * Horizontal chevron step rail for ordered product journeys.
 * Visual weight: `current` strongest, `done` readable, `ahead` quieter so
 * jumping forward is discouraged without disabling links.
 */
export function SiteStepRail({
  items,
  'aria-label': ariaLabel = 'Steps',
  className,
}: SiteStepRailProps) {
  if (items.length === 0) {
    return null;
  }

  return (
    <nav aria-label={ariaLabel} className={className}>
      <ol className="flex flex-wrap items-center gap-y-(--muk-size-space-xs)">
        {items.map((item, index) => (
          <Fragment key={`${item.status}-${item.label}`}>
            {index > 0 ? (
              <li aria-hidden className="flex items-center px-(--muk-size-space-xs)">
                <ChevronRight className="size-3.5 shrink-0 text-muted-foreground" aria-hidden />
              </li>
            ) : null}
            <li className="min-w-0">
              <StepRailLabel item={item} />
            </li>
          </Fragment>
        ))}
      </ol>
    </nav>
  );
}

function StepRailLabel({ item }: { item: SiteStepRailItem }) {
  const { label, href, status, title } = item;
  // Same chrome recipes as DocsTrail: muted list, current in foreground.
  // No extra weights/opacity — soft discourage is muted vs current only.
  const className = cn(
    status === 'current'
      ? cn(typeClassName(siteChromeLabelType), 'text-foreground')
      : typeClassName(siteChromeMutedLabelType),
    href != null && siteChromeTextLinkClassName,
  );

  if (status === 'current' || href == null) {
    return (
      <span
        className={className}
        aria-current={status === 'current' ? 'step' : undefined}
        title={title}
      >
        {label}
      </span>
    );
  }

  return (
    <Link href={href} className={className} title={title}>
      {label}
    </Link>
  );
}
