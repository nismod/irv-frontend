import {
  STAGE_MOSAIC_COLUMNS,
  STAGE_MOSAIC_SPAN_HALF,
  type StageMosaicSpan,
  type StageMosaicTile,
} from '@/lib/mukhda/components/bespoke/stage-dashboard/shell/stageMosaicTypes';
import { hasRenderableContent } from '@/lib/mukhda/utils/hasRenderableContent';

import '@/lib/mukhda/components/bespoke/stage-dashboard/shell/stageMosaic.css';

export type {
  StageMosaicSpan,
  StageMosaicTile,
} from '@/lib/mukhda/components/bespoke/stage-dashboard/shell/stageMosaicTypes';

export {
  STAGE_MOSAIC_COLUMNS,
  STAGE_MOSAIC_SPAN_HALF,
  STAGE_MOSAIC_WIDE_MIN,
} from '@/lib/mukhda/components/bespoke/stage-dashboard/shell/stageMosaicTypes';

type StageMosaicProps = {
  tiles: readonly StageMosaicTile[];
};

/** Map a span to the tile modifier class applied only when the mosaic is wide. */
function tileClassName(span: StageMosaicSpan = STAGE_MOSAIC_SPAN_HALF): string {
  if (span === 'full' || span === STAGE_MOSAIC_COLUMNS) {
    return 'muk-stage-mosaic__tile muk-stage-mosaic__tile--full';
  }
  return `muk-stage-mosaic__tile muk-stage-mosaic__tile--span-${span}`;
}

/**
 * Static CSS Grid mosaic of stage tiles.
 * Narrow containers stack one column (every tile full-width). At
 * `STAGE_MOSAIC_WIDE_MIN` the grid becomes `STAGE_MOSAIC_COLUMNS` equal
 * tracks; each tile takes `span` column units (default half) or `"full"`
 * for the whole row. Tiles are content-height (`align-items: start`) so a
 * tall neighbour — e.g. an expanded National ranking — does not reflow
 * siblings. Distinct from `StagePanelGrid` (flex wrap). Not session-aware.
 * Callers wrap tile children for figure packing (e.g. National detail
 * role slots).
 */
export function StageMosaic({ tiles }: StageMosaicProps) {
  const visible = tiles.filter((tile) => hasRenderableContent(tile.children));
  if (visible.length === 0) {
    return null;
  }

  return (
    <div className="muk-stage-mosaic">
      <div className="muk-stage-mosaic__grid">
        {visible.map((tile) => (
          <div key={tile.id} className={tileClassName(tile.span)}>
            {tile.children}
          </div>
        ))}
      </div>
    </div>
  );
}
