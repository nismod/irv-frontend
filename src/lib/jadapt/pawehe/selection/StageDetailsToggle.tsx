import { ArrowLeft, ArrowRight } from 'lucide-react';

import { TextLink } from '@/lib/mukhda/components/bespoke/link/TextLink';
import type { RouteSessionScope } from '@/lib/pawehe/session/routeSessionParamAtoms';
import { useOpaquePaneChrome } from '@/lib/pawehe/session/useOpaquePaneChrome';

type StageDetailsToggleProps = {
  scope: RouteSessionScope;
  /** Label when the pane is closed. */
  openLabel?: string;
  /** Label when the pane is open. */
  closeLabel?: string;
};

/**
 * Callout footer control that opens or closes the opaque pane for this scope.
 */
export function StageDetailsToggle({
  scope,
  openLabel = 'View details',
  closeLabel = 'Hide details',
}: StageDetailsToggleProps) {
  const pane = useOpaquePaneChrome(scope);

  return (
    <TextLink icon={pane.open ? ArrowRight : ArrowLeft} onClick={pane.toggleOpen}>
      {pane.open ? closeLabel : openLabel}
    </TextLink>
  );
}
