import { cn } from '@/lib/mukhda/utils/shadcn/utils';

/**
 * Mark shape for a colour encoding — readout, callout, or option row.
 * Callers pick the shape that matches the encoding — not a product layer type.
 */
export type CursorTooltipSwatchGeometry = 'chip' | 'diamond' | 'line' | 'circle';

const GEOMETRY_CLASS: Record<CursorTooltipSwatchGeometry, string> = {
  chip: 'size-2.5 rounded-[1px]',
  diamond: 'size-2 rotate-45 rounded-[1px]',
  // Chunkier than a hairline so it reads as a path mark next to title text,
  // not an underscore.
  line: 'h-1.5 w-3 rounded-sm',
  circle: 'size-2.5 rounded-full',
};

export type CursorTooltipSwatchProps = {
  color: string;
  geometry?: CursorTooltipSwatchGeometry;
  className?: string;
};

/**
 * Shared colour mark for encoding readouts, callouts, and option rows.
 * `chip` is a solid tile; `line` is a short filled path segment; `circle`
 * and `diamond` are solid discs / rotated squares.
 */
export function CursorTooltipSwatch({
  color,
  geometry = 'chip',
  className,
}: CursorTooltipSwatchProps) {
  const isChip = geometry === 'chip';
  const isLine = geometry === 'line';

  return (
    <span
      aria-hidden="true"
      className={cn(
        // Fixed footprint so thin `line` bars center with title text — not
        // baseline like an underscore.
        'inline-flex size-2.5 shrink-0 items-center justify-center',
        className,
      )}
    >
      <span
        className={cn(
          'shrink-0',
          !isChip && !isLine && 'border border-border/40',
          GEOMETRY_CLASS[geometry],
        )}
        style={{ backgroundColor: color }}
      />
    </span>
  );
}
