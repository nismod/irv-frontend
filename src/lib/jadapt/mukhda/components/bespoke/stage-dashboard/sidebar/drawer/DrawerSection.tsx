import { useId, type ReactNode } from 'react';

import { SurfaceTitle } from '@/lib/mukhda/components/bespoke/typography/SurfaceTitle';
import { hasRenderableContent } from '@/lib/mukhda/utils/hasRenderableContent';

import { DrawerCardStack } from './DrawerCardStack';
import type { DrawerDescriptionContent } from './drawerContentTypes';
import { DrawerDescription, hasDrawerDescription } from './drawerDescription';

type DrawerSectionProps = {
  title?: ReactNode;
  description?: DrawerDescriptionContent;
  /** Beside the title on the title row; description renders full width below. */
  action?: ReactNode;
  children?: ReactNode;
};

const DRAWER_SECTION_TITLE_CLASS = 'min-w-0';

/**
 * Titled block inside DrawerPanel or TabbedForegroundPanel body.
 * The body stacks its children with the card gap.
 */
export function DrawerSection({ title, description, action, children }: DrawerSectionProps) {
  const titleId = useId();
  const hasTitle = hasRenderableContent(title);
  const hasDescription = hasDrawerDescription(description);
  const hasHeader = hasTitle || hasDescription || hasRenderableContent(action);
  const hasBody = hasRenderableContent(children);

  if (!hasHeader && !hasBody) {
    return null;
  }

  const titleDescriptionGapStyle = hasDescription
    ? { marginBottom: 'var(--muk-drawer-title-description-gap)' }
    : undefined;

  return (
    <section aria-labelledby={hasTitle ? titleId : undefined}>
      <div
        className={hasHeader && hasBody ? 'flex flex-col' : undefined}
        style={
          hasHeader && hasBody ? { gap: 'var(--muk-drawer-section-header-body-gap)' } : undefined
        }
      >
        {hasHeader ? (
          <div className="flex flex-col">
            {hasTitle && hasRenderableContent(action) ? (
              <div
                className="flex items-start justify-between gap-(--muk-size-space-sm)"
                style={titleDescriptionGapStyle}
              >
                <SurfaceTitle
                  id={titleId}
                  level="secondary"
                  as="h3"
                  className={DRAWER_SECTION_TITLE_CLASS}
                >
                  {title}
                </SurfaceTitle>
                <div className="shrink-0">{action}</div>
              </div>
            ) : hasTitle ? (
              <SurfaceTitle
                id={titleId}
                level="secondary"
                as="h3"
                className={DRAWER_SECTION_TITLE_CLASS}
                style={titleDescriptionGapStyle}
              >
                {title}
              </SurfaceTitle>
            ) : hasRenderableContent(action) ? (
              <div className="flex justify-end">{action}</div>
            ) : null}
            {hasDescription ? <DrawerDescription content={description} /> : null}
          </div>
        ) : null}
        {hasBody ? <DrawerCardStack>{children}</DrawerCardStack> : null}
      </div>
    </section>
  );
}
