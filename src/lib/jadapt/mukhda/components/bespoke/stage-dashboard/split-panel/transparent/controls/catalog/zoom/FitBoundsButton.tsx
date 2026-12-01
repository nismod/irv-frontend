import { Maximize2 } from 'lucide-react';
import type { ComponentPropsWithoutRef } from 'react';

import { ControlButton } from '../../generic/ControlButton';

type FitBoundsButtonProps = Omit<
  ComponentPropsWithoutRef<typeof ControlButton>,
  'ariaLabel' | 'children' | 'tooltipLabel'
>;

/** Presentational fit-to-bounds control for stage control stacks. */
export function FitBoundsButton(props: FitBoundsButtonProps) {
  return (
    <ControlButton ariaLabel="Fit to bounds" {...props}>
      <Maximize2 />
    </ControlButton>
  );
}
