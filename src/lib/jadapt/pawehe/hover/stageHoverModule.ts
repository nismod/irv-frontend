import type { CursorTooltipSwatchGeometry } from '@/lib/mukhda/components/bespoke/tooltip/cursor/CursorTooltipSwatch';

/**
 * Geometry kind for a stage hover readout.
 * `raster` is a sampled fill; `polygon` / `line` / `point` are discrete features.
 */
export type StageHoverGlyphKind = 'raster' | 'polygon' | 'line' | 'point';

const GLYPH_GEOMETRY = {
  raster: 'chip',
  polygon: 'diamond',
  line: 'line',
  point: 'circle',
} as const satisfies Record<StageHoverGlyphKind, CursorTooltipSwatchGeometry>;

export function stageHoverGlyphGeometry(kind: StageHoverGlyphKind): CursorTooltipSwatchGeometry {
  return GLYPH_GEOMETRY[kind];
}

export type StageHoverGlyph = {
  kind: StageHoverGlyphKind;
  /** CSS colour for the mark. */
  color: string;
};

export type StageHoverValueRow = {
  /** Optional row label. Omit when `value` is already self-describing. */
  label?: string;
  value: string;
};

/**
 * One readout in a stage hover card.
 * `title` is the encoding or layer name. `value` is the first formatted
 * line (beside the glyph). `valueSuffix` is a muted inline parenthesis.
 * `caption` is a muted counterpart under the value. `rows` add labeled
 * facts in the same module — no hairline.
 */
export type StageHoverModule = {
  key: string;
  title?: string;
  glyph?: StageHoverGlyph;
  value: string;
  /** Muted inline after `value` — already wrapped (e.g. ` (5.34K km²)`). */
  valueSuffix?: string;
  /** Muted line under `value` (e.g. dual-encoding second line). */
  caption?: string;
  rows?: readonly StageHoverValueRow[];
};
