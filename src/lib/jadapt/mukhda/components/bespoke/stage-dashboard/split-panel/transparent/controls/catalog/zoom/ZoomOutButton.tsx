import { Minus } from 'lucide-react';
import type { ComponentPropsWithoutRef } from 'react';

import { ControlButton } from '../../generic/ControlButton';

type ZoomOutButtonProps = Omit<
  ComponentPropsWithoutRef<typeof ControlButton>,
  'ariaLabel' | 'children' | 'tooltipLabel'
>;

/** Presentational zoom-out control for stage control stacks. */
export function ZoomOutButton(props: ZoomOutButtonProps) {
  return (
    <ControlButton ariaLabel="Zoom out" {...props}>
      <Minus />
    </ControlButton>
  );
}
