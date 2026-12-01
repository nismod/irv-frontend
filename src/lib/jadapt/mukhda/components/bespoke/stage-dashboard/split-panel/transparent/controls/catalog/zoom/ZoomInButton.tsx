import { Plus } from 'lucide-react';
import type { ComponentPropsWithoutRef } from 'react';

import { ControlButton } from '../../generic/ControlButton';

type ZoomInButtonProps = Omit<
  ComponentPropsWithoutRef<typeof ControlButton>,
  'ariaLabel' | 'children' | 'tooltipLabel'
>;

/** Presentational zoom-in control for stage control stacks. */
export function ZoomInButton(props: ZoomInButtonProps) {
  return (
    <ControlButton ariaLabel="Zoom in" {...props}>
      <Plus />
    </ControlButton>
  );
}
