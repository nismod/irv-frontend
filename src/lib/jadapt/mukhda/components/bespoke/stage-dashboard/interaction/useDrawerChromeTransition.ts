import { useCallback, useLayoutEffect, useState } from 'react';

import { MUK_STAGE_CHROME_TRANSITION_MS } from '@/lib/mukhda/styles/stageDimensions';

/** Short-lived animate flag for drawer width/slide transitions. */
export function useDrawerChromeTransition() {
  const [animate, setAnimate] = useState(false);

  const armTransition = useCallback(() => {
    setAnimate(true);
  }, []);

  useLayoutEffect(() => {
    if (!animate) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      setAnimate(false);
    }, MUK_STAGE_CHROME_TRANSITION_MS);

    return () => window.clearTimeout(timeoutId);
  }, [animate]);

  return { animate, armTransition };
}
