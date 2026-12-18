import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { RiverFloodingFiguresBody } from '@/pages/national/hazard/river-flooding/RiverFloodingFiguresBody';

type RiverFloodingDetailPanelProps = {
  iso3: NationalIso3;
};

/**
 * Opaque-pane body for the River Flooding layer: profile, return-period
 * curve, ranking. Figure tree lives in `RiverFloodingFiguresBody` (shared with
 * Overview). Profile and curve swap country ↔ pin; ranking stays the
 * choropleth series.
 */
export function RiverFloodingDetailPanel({ iso3 }: RiverFloodingDetailPanelProps) {
  return <RiverFloodingFiguresBody iso3={iso3} />;
}
