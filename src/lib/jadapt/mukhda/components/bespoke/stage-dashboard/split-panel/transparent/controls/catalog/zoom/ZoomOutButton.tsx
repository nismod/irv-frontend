import { Minus } from 'lucide-react';
import type { ComponentPropsWithoutRef } from 'react';

import { ControlButton } from '@/lib/mukhda/components/bespoke/stage-dashboard/controls/ControlButton';

type ZoomOutButtonProps = Omit<
  ComponentPropsWithoutRef<typeof ControlButton>,
  'ariaLabel' | 'children' | 'tooltipLabel'
>;

/**
 * Presentational stage-toolbar zoom-out control.
 * Not a camera API — callers own the click handler; pawehe wraps this for product stages.
 */
export function ZoomOutButton(props: ZoomOutButtonProps) {
  return (
    <ControlButton ariaLabel="Zoom out" {...props}>
      <Minus />
    </ControlButton>
  );
}
