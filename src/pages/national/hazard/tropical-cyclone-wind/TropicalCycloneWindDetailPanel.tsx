import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { TropicalCycloneWindFiguresBody } from '@/pages/national/hazard/tropical-cyclone-wind/TropicalCycloneWindFiguresBody';

type TropicalCycloneWindDetailPanelProps = {
  iso3: NationalIso3;
};

/**
 * Opaque-pane body: cumulative threshold bars, exclusive category bars,
 * return-period curve, ranking. Chart tree lives in
 * `TropicalCycloneWindFiguresBody` (shared with Overview). Threshold +
 * category share the profile endpoint (country ↔ pin); ranking stays choropleth.
 */
export function TropicalCycloneWindDetailPanel({ iso3 }: TropicalCycloneWindDetailPanelProps) {
  return <TropicalCycloneWindFiguresBody iso3={iso3} />;
}
