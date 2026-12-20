import { Maximize2 } from 'lucide-react';
import type { ComponentPropsWithoutRef } from 'react';

import { ControlButton } from '@/lib/mukhda/components/bespoke/stage-dashboard/controls/ControlButton';

type FitBoundsButtonProps = Omit<
  ComponentPropsWithoutRef<typeof ControlButton>,
  'ariaLabel' | 'children' | 'tooltipLabel'
>;

/**
 * Presentational stage-toolbar fit-to-bounds control.
 * Not a camera API — callers own the click handler; pawehe wraps this for product stages.
 */
export function FitBoundsButton(props: FitBoundsButtonProps) {
  return (
    <ControlButton ariaLabel="Fit to bounds" {...props}>
      <Maximize2 />
    </ControlButton>
  );
}
