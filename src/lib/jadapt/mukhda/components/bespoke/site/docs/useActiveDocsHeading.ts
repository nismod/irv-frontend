import { useCallback, useSyncExternalStore } from 'react';

import { DOCS_READING_LINE_BELOW_HEADER_PX } from '@/lib/mukhda/components/bespoke/site/docs/docsReadingPad';

/**
 * Which in-page heading is current while the document (window) scrolls.
 *
 * Reads the DOM via `useSyncExternalStore` (scroll / hashchange / resize), so
 * active state stays outside React render instead of syncing with `useEffect`.
 *
 * Active id = last heading whose top has crossed the reading line (document
 * order). Near the end of the page the last id wins so the final outline item
 * still activates. Side chrome (`DocsNav` / `DocsOutline` `ScrollArea`) is
 * independent — this spy only watches the window.
 *
 * Header height comes from `[data-site-header]`; offset matches
 * `DOCS_READING_LINE_BELOW_HEADER_PX` / heading `scroll-margin`.
 */
export function useActiveDocsHeading(ids: readonly string[]): string {
  const subscribe = useCallback((onStoreChange: () => void) => {
    window.addEventListener('scroll', onStoreChange, { passive: true });
    window.addEventListener('hashchange', onStoreChange);
    window.addEventListener('resize', onStoreChange);
    return () => {
      window.removeEventListener('scroll', onStoreChange);
      window.removeEventListener('hashchange', onStoreChange);
      window.removeEventListener('resize', onStoreChange);
    };
  }, []);

  const getSnapshot = useCallback((): string => {
    return computeActiveDocsHeadingId(ids);
  }, [ids]);

  const getServerSnapshot = useCallback((): string => {
    return ids[0] ?? '';
  }, [ids]);

  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

function computeActiveDocsHeadingId(ids: readonly string[]): string {
  if (ids.length === 0) {
    return '';
  }

  const lastId = ids[ids.length - 1] ?? '';
  const doc = document.documentElement;
  const remaining = doc.scrollHeight - window.scrollY - window.innerHeight;
  if (remaining <= 1 && lastId.length > 0) {
    return lastId;
  }

  const header = document.querySelector('[data-site-header]');
  const headerBottom = header?.getBoundingClientRect().bottom ?? 0;
  const line = headerBottom + DOCS_READING_LINE_BELOW_HEADER_PX;

  let current = ids[0] ?? '';
  for (const id of ids) {
    const section = document.getElementById(id);
    if (section == null) {
      continue;
    }
    if (section.getBoundingClientRect().top <= line) {
      current = id;
    } else {
      break;
    }
  }
  return current;
}
