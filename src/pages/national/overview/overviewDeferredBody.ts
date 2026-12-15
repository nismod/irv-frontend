import { useEffect, useState, type RefObject } from 'react';

/** Start fetching when the section is this close to the viewport. */
const OVERVIEW_DEFER_ROOT_MARGIN = '320px 0px';

/** True when this section's charts should mount without waiting for scroll. */
function overviewSectionShouldMountEager({
  eager,
  sectionId,
  hash,
}: {
  eager: boolean;
  sectionId: string;
  hash: string;
}): boolean {
  return eager || hash === `#${sectionId}`;
}

/**
 * Mounts Overview chart bodies once, then keeps them.
 * Hazard is eager. Other sections wait until they approach the viewport or
 * the URL hash points at them. Observes the section chrome so in-page nav
 * still has a target while the charts are unmounted.
 */
export function useOverviewSectionShown(
  sectionRef: RefObject<HTMLElement | null>,
  sectionId: string,
  eager: boolean,
): boolean {
  const [shown, setShown] = useState(eager);

  useEffect(() => {
    const showIfHash = () => {
      if (
        overviewSectionShouldMountEager({
          eager,
          sectionId,
          hash: window.location.hash,
        })
      ) {
        setShown(true);
      }
    };
    showIfHash();
    window.addEventListener('hashchange', showIfHash);
    return () => window.removeEventListener('hashchange', showIfHash);
  }, [eager, sectionId]);

  useEffect(() => {
    if (shown) {
      return;
    }
    const node = sectionRef.current;
    if (!node) {
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShown(true);
        }
      },
      { rootMargin: OVERVIEW_DEFER_ROOT_MARGIN },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [sectionRef, shown]);

  return shown;
}
