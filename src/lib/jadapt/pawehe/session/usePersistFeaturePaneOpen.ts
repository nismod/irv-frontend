import { useEffect, useRef } from 'react';

import type { RouteSessionScope } from '@/lib/pawehe/session/routeSessionParamAtoms';
import { useOpaquePaneChrome } from '@/lib/pawehe/session/useOpaquePaneChrome';

/**
 * Remembers pane open/closed across deselect → reselect.
 * Unset preference is closed.
 */
export function usePersistFeaturePaneOpen(scope: RouteSessionScope, hasSelection: boolean): void {
  const { open, setOpen } = useOpaquePaneChrome(scope);
  const preferenceRef = useRef(false);
  const hadSelectionRef = useRef(false);

  useEffect(() => {
    const hadSelection = hadSelectionRef.current;

    if (!hasSelection && hadSelection) {
      preferenceRef.current = open;
    }

    if (hasSelection && !hadSelection) {
      setOpen(preferenceRef.current);
    }

    hadSelectionRef.current = hasSelection;
  }, [hasSelection, open, setOpen]);
}
