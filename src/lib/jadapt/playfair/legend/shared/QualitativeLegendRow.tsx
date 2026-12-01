import { cn } from '@/lib/mukhda/utils/shadcn/utils';
import type { ColorLegendEntry } from '@/lib/playfair/scales/channels/color/colorScaleTypes';

import { DEFAULT_QUALITATIVE_SWATCH_CLASS, LEGEND_VALUE_LABEL_CLASS } from './legendLabelStyles';

type QualitativeLegendRowProps = {
  item: ColorLegendEntry;
  className?: string;
  swatchClassName?: string;
};

/** One swatch + label row in a qualitative legend list. */
export function QualitativeLegendRow({
  item,
  className,
  swatchClassName,
}: QualitativeLegendRowProps) {
  return (
    <div className={cn('flex min-w-0 items-center gap-1', item.muted && 'opacity-50', className)}>
      <div
        className={cn(DEFAULT_QUALITATIVE_SWATCH_CLASS, swatchClassName)}
        style={{ backgroundColor: item.color }}
      />
      <span
        className={cn(
          'min-w-0 whitespace-normal wrap-break-word',
          LEGEND_VALUE_LABEL_CLASS,
          item.muted && 'text-muted-foreground',
        )}
      >
        {item.label}
      </span>
    </div>
  );
}
