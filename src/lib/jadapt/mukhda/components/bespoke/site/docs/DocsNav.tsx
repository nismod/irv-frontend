import { Fragment, useEffect, useMemo, useRef } from 'react';
import { useLocation } from 'react-router-dom';

import { AppLink as Link } from '@/lib/mukhda/components/bespoke/link/AppLink';
import { siteFocusRingClassName } from '@/lib/mukhda/components/bespoke/site/chrome/siteFocusRing';
import { docsNavSurfaceClassName } from '@/lib/mukhda/components/bespoke/site/docs/docsChrome';
import {
  docsNavNodeMatches,
  type DocsNavNode,
} from '@/lib/mukhda/components/bespoke/site/docs/docsNavNode';
import {
  mobileNavAccordionClassName,
  mobileNavAccordionContentClassName,
  mobileNavAccordionItemClassName,
  mobileNavAccordionTriggerClassName,
} from '@/lib/mukhda/components/bespoke/site/nav/siteNavChrome';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/lib/mukhda/components/shadcn/accordion';
import { ScrollArea } from '@/lib/mukhda/components/shadcn/scroll-area';
import { Separator } from '@/lib/mukhda/components/shadcn/separator';
import { cn } from '@/lib/mukhda/utils/shadcn/utils';
import { typeClassName } from '@/lib/mukhda/utils/typography/typeClassName';

type DocsNavProps = {
  /** Catalogue tree. Documentation hub is a normal first leaf when included. */
  tree: readonly DocsNavNode[];
  /**
   * `rail` is the desktop side column. `panel` fills a mobile Sheet body.
   * Both render the same tree; panel uses Accordion for branched top-level nodes.
   */
  variant?: 'rail' | 'panel';
  /** Called after a leaf/section link is activated (e.g. close the mobile Sheet). */
  onNavigate?: () => void;
};

/**
 * Documentation catalogue links as a recursive tree.
 * Sticky bounded rail/panel uses `ScrollArea`: thin overlay thumbs on the
 * catalogue, while the article still uses native document scroll. Catalogue
 * chrome uses `docsNavSurfaceClassName`; the article stays plain. The current
 * page is scrolled into the rail viewport — `Link` does not forward a ref.
 * Panel Accordion remounts on `pathname` (`key`) so open sections follow soft
 * navigations while `DocsShell` stays mounted. Type density stays local here
 * (comfortable / label|body) — not `siteChromeType` footer/pager recipes.
 */
export function DocsNav({ tree, variant = 'rail', onNavigate }: DocsNavProps) {
  const pathname = useLocation().pathname;
  const navRef = useRef<HTMLElement>(null);

  const openAccordionIds = useMemo(
    () =>
      tree
        .filter((node) => (node.children?.length ?? 0) > 0 && docsNavNodeMatches(node, pathname))
        .map((node) => node.id),
    [tree, pathname],
  );

  useEffect(() => {
    if (variant !== 'rail') {
      return;
    }
    const nav = navRef.current;
    if (!nav) {
      return;
    }

    let frame = 0;
    const alignCurrent = () => {
      const viewport = nav.querySelector<HTMLElement>('[data-slot="scroll-area-viewport"]');
      const link = viewport?.querySelector<HTMLElement>('a[aria-current="page"]');
      if (!viewport || !link || viewport.clientHeight === 0) {
        return;
      }

      const linkRect = link.getBoundingClientRect();
      const viewportRect = viewport.getBoundingClientRect();
      const fullyVisible =
        linkRect.top >= viewportRect.top && linkRect.bottom <= viewportRect.bottom;
      if (fullyVisible) {
        return;
      }

      const next =
        viewport.scrollTop +
        (linkRect.top - viewportRect.top) -
        (viewport.clientHeight - linkRect.height) / 2;
      viewport.scrollTop = Math.max(0, next);
    };

    alignCurrent();
    frame = requestAnimationFrame(alignCurrent);
    const observer = new ResizeObserver(alignCurrent);
    observer.observe(nav);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [pathname, variant]);

  if (variant === 'panel') {
    return (
      <nav aria-label="Documentation" className={cn('min-h-0 flex-1', docsNavSurfaceClassName)}>
        <ScrollArea className="h-full">
          <Accordion
            key={pathname}
            defaultValue={openAccordionIds}
            className={mobileNavAccordionClassName}
          >
            {tree.map((node) => {
              const children = node.children ?? [];
              if (children.length === 0) {
                return (
                  <div key={node.id} className={mobileNavAccordionItemClassName}>
                    {node.href != null ? (
                      <Link
                        href={node.href}
                        aria-current={pathname === node.href ? 'page' : undefined}
                        onClick={onNavigate}
                        className={panelTopLinkClassName(pathname === node.href)}
                      >
                        {node.label}
                      </Link>
                    ) : (
                      <span className={panelTopLinkClassName(false)}>{node.label}</span>
                    )}
                  </div>
                );
              }

              return (
                <AccordionItem
                  key={node.id}
                  value={node.id}
                  className={mobileNavAccordionItemClassName}
                >
                  <AccordionTrigger
                    className={cn(
                      mobileNavAccordionTriggerClassName,
                      docsNavNodeMatches(node, pathname)
                        ? 'text-primary'
                        : 'text-muted-foreground hover:text-foreground',
                    )}
                  >
                    {node.label}
                  </AccordionTrigger>
                  <AccordionContent className={mobileNavAccordionContentClassName}>
                    <div className="flex flex-col">
                      {node.href != null ? (
                        <Link
                          href={node.href}
                          aria-current={pathname === node.href ? 'page' : undefined}
                          onClick={onNavigate}
                          className={navClassName(pathname === node.href, 'body', 1)}
                        >
                          {node.label}
                        </Link>
                      ) : null}
                      {children.map((child) => (
                        <DocsNavBranch
                          key={child.id}
                          node={child}
                          depth={1}
                          pathname={pathname}
                          onNavigate={onNavigate}
                        />
                      ))}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              );
            })}
          </Accordion>
        </ScrollArea>
      </nav>
    );
  }

  return (
    <nav
      ref={navRef}
      aria-label="Documentation"
      className={cn(
        'sticky top-(--muk-header-height) hidden h-[calc(100svh-var(--muk-header-height))] w-72 shrink-0 flex-col overflow-hidden md:flex',
        docsNavSurfaceClassName,
      )}
    >
      <ScrollArea className="min-h-0 flex-1">
        <div className="flex flex-col gap-(--muk-size-space-sm) p-(--muk-padding-comfortable)">
          {tree.map((node, index) => (
            <Fragment key={node.id}>
              {index > 0 ? <Separator /> : null}
              <DocsNavBranch node={node} depth={0} pathname={pathname} onNavigate={onNavigate} />
            </Fragment>
          ))}
        </div>
      </ScrollArea>
    </nav>
  );
}

function DocsNavBranch({
  node,
  depth,
  pathname,
  onNavigate,
}: {
  node: DocsNavNode;
  depth: number;
  pathname: string;
  onNavigate?: () => void;
}) {
  const current = node.href != null && pathname === node.href;
  const children = node.children ?? [];
  const step = depth === 0 ? 'label' : 'body';

  return (
    <div className="flex flex-col">
      {node.href != null ? (
        <Link
          href={node.href}
          aria-current={current ? 'page' : undefined}
          onClick={onNavigate}
          className={navClassName(current, step, depth)}
        >
          {node.label}
        </Link>
      ) : (
        <span
          className={cn(
            typeClassName({ step: 'label', emphasis: 'muted' }),
            'block w-full px-(--muk-size-space-sm) py-(--muk-size-space-xs)',
            depthPadding(depth),
          )}
        >
          {node.label}
        </span>
      )}
      {children.map((child) => (
        <DocsNavBranch
          key={child.id}
          node={child}
          depth={depth + 1}
          pathname={pathname}
          onNavigate={onNavigate}
        />
      ))}
    </div>
  );
}

function panelTopLinkClassName(current: boolean) {
  return cn(
    typeClassName({ step: 'label', presentation: 'comfortable' }),
    'flex w-full items-center px-4 py-3 transition-colors',
    siteFocusRingClassName,
    current
      ? 'bg-(--muk-menu-item-active-bg) text-primary'
      : 'text-muted-foreground hover:bg-(--muk-menu-item-hover-bg) hover:text-foreground',
  );
}

function depthPadding(depth: number) {
  if (depth <= 0) {
    return undefined;
  }
  if (depth === 1) {
    return 'pl-(--muk-size-space-md)';
  }
  return 'pl-(--muk-size-space-lg)';
}

function navClassName(current: boolean, step: 'label' | 'body', depth: number) {
  return cn(
    typeClassName({ step, emphasis: current ? 'default' : 'muted' }),
    'block w-full rounded-md px-(--muk-size-space-sm) py-(--muk-size-space-xs) transition-colors',
    siteFocusRingClassName,
    depthPadding(depth),
    // Shared menu-item washes: hover is the lighter fill, current is stronger.
    current
      ? 'bg-(--muk-menu-item-active-bg) text-primary'
      : 'hover:bg-(--muk-menu-item-hover-bg) hover:text-foreground',
  );
}
