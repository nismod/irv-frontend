import type { ReactNode } from 'react';

import { SurfaceTitle } from '@/lib/mukhda/components/bespoke/typography/SurfaceTitle';
import { hasRenderableContent } from '@/lib/mukhda/utils/hasRenderableContent';

import type { DrawerDescriptionContent } from './drawerContentTypes';
import { DrawerDescription, hasDrawerDescription } from './drawerDescription';

export type { DrawerDescriptionContent };

type DrawerHeaderProps = {
  title?: ReactNode;
  description?: DrawerDescriptionContent;
  /** Beside the title on the title row; description renders full width below. */
  action?: ReactNode;
  /** Block below the title and description (fields, filters). */
  children?: ReactNode;
  className?: string;
};

const DRAWER_TITLE_CLASS = 'min-w-0 leading-none';

/** Title block at the top of the drawer. Filled band; the column fill sits behind the body. */
export function DrawerHeader({
  title,
  description,
  action,
  children,
  className,
}: DrawerHeaderProps) {
  const hasTitle = hasRenderableContent(title);
  const hasDescription = hasDrawerDescription(description);
  const hasHeader = hasTitle || hasDescription || hasRenderableContent(action);
  const hasControls = hasRenderableContent(children);

  if (!hasHeader && !hasControls) {
    return null;
  }

  const titleDescriptionGapStyle = hasDescription
    ? { marginBottom: 'var(--muk-drawer-title-description-gap)' }
    : undefined;

  return (
    <div
      className={className}
      style={{
        background: 'var(--muk-drawer-header-bg)',
        padding: 'var(--muk-drawer-header-padding)',
      }}
    >
      <div
        className={hasHeader && hasControls ? 'flex flex-col' : undefined}
        style={
          hasHeader && hasControls ? { gap: 'var(--muk-drawer-header-controls-gap)' } : undefined
        }
      >
        {hasHeader ? (
          <div className="flex flex-col">
            {hasTitle && hasRenderableContent(action) ? (
              <div
                className="flex items-start justify-between gap-(--muk-size-space-sm)"
                style={titleDescriptionGapStyle}
              >
                <SurfaceTitle level="primary" className={DRAWER_TITLE_CLASS}>
                  {title}
                </SurfaceTitle>
                <div className="shrink-0">{action}</div>
              </div>
            ) : hasTitle ? (
              <SurfaceTitle
                level="primary"
                className={DRAWER_TITLE_CLASS}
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
        {hasControls ? children : null}
      </div>
    </div>
  );
}
