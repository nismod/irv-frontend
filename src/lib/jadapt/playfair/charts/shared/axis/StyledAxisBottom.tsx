import type { ComponentProps } from 'react';

import { AxisBottom } from '@/lib/playfair/charts/shared/visxComposedExports';
import { chartStyledAxisBottomProps } from '@/lib/playfair/charts/theme/chartStyleRecipes';

type StyledAxisBottomProps = ComponentProps<typeof AxisBottom>;

/** Bottom axis with chart token defaults; passthrough for scale and layout props. */
export function StyledAxisBottom({
  tickLabelProps,
  tickLineProps,
  ...props
}: StyledAxisBottomProps) {
  const defaults = chartStyledAxisBottomProps();

  return (
    <AxisBottom
      {...defaults}
      {...props}
      tickLineProps={{ ...defaults.tickLineProps, ...tickLineProps }}
      tickLabelProps={tickLabelProps ?? defaults.tickLabelProps}
    />
  );
}
