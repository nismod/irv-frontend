import { Plus } from 'lucide-react';
import type { ComponentPropsWithoutRef } from 'react';

import { ControlButton } from '@/lib/mukhda/components/bespoke/stage-dashboard/controls/ControlButton';

type ZoomInButtonProps = Omit<
  ComponentPropsWithoutRef<typeof ControlButton>,
  'ariaLabel' | 'children' | 'tooltipLabel'
>;

/**
 * Presentational stage-toolbar zoom-in control.
 * Not a camera API — callers own the click handler; pawehe wraps this for product stages.
 */
export function ZoomInButton(props: ZoomInButtonProps) {
  return (
    <ControlButton ariaLabel="Zoom in" {...props}>
      <Plus />
    </ControlButton>
  );
}
