import type { ReactNode } from 'react';

import { ScrollArea } from '@/lib/mukhda/components/shadcn/scroll-area';
import { hasRenderableContent } from '@/lib/mukhda/utils/hasRenderableContent';

/** True when the opaque half has a body or a header. An empty fragment still counts as a body. */
export function hasOpaquePaneContent(opaque?: ReactNode, header?: ReactNode): boolean {
  return opaque != null || hasRenderableContent(header);
}

type OpaquePaneShellProps = {
  /** Title block above the body. Omitted when empty. */
  header?: ReactNode;
  children?: ReactNode;
};

/**
 * Opaque split-panel half — filled surface with an optional header and body.
 * `ScrollArea` is the pane; padding and wells go inside the viewport so this
 * is the only scroller. Bottom pad uses
 * `--muk-stage-opaque-pane-padding-bottom` so the last content clears the fold
 * and stacked hover readouts have room. Header and body share one full-width
 * content column (figure comfort comes from caller packing, not a pane max).
 * Uses pointer-events-auto because SplitPanel chrome is pointer-events-none.
 */
export function OpaquePaneShell({ header, children }: OpaquePaneShellProps) {
  const hasHeader = hasRenderableContent(header);

  return (
    <div className="pointer-events-auto flex h-full min-h-0 w-full min-w-0 flex-col overflow-hidden bg-(--muk-stage-opaque-pane-surface-bg)">
      <ScrollArea className="min-h-0 flex-1">
        <div className="px-(--muk-stage-opaque-pane-padding) pt-(--muk-stage-opaque-pane-padding) pb-(--muk-stage-opaque-pane-padding-bottom)">
          <div className="flex w-full min-w-0 flex-col gap-(--muk-stage-opaque-pane-header-body-gap)">
            {hasHeader ? <div className="shrink-0">{header}</div> : null}
            {children}
          </div>
        </div>
      </ScrollArea>
    </div>
  );
}
