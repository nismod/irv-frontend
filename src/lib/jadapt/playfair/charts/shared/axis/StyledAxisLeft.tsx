import type { ComponentProps } from 'react';

import { AxisLeft } from '@/lib/playfair/charts/shared/visxComposedExports';
import { chartStyledAxisLeftProps } from '@/lib/playfair/charts/theme/chartStyleRecipes';

type StyledAxisLeftProps = ComponentProps<typeof AxisLeft>;

/** Left axis with chart token defaults; passthrough for scale and layout props. */
export function StyledAxisLeft({ tickLabelProps, tickLineProps, ...props }: StyledAxisLeftProps) {
  const defaults = chartStyledAxisLeftProps();

  return (
    <AxisLeft
      {...defaults}
      {...props}
      tickLineProps={{ ...defaults.tickLineProps, ...tickLineProps }}
      tickLabelProps={tickLabelProps ?? defaults.tickLabelProps}
    />
  );
}
