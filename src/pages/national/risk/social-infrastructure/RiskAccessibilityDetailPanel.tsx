import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { RiskAccessibilityFiguresBody } from '@/pages/national/risk/social-infrastructure/RiskAccessibilityFiguresBody';

type RiskAccessibilityDetailPanelProps = {
  iso3: NationalIso3;
};

/**
 * Opaque-pane body segregated by Measure. Mosaic: facility×disruption full;
 * facility×mode | population-group half|half; ranking last (own row after
 * peers; content-height). Chart tree lives in `RiskAccessibilityFiguresBody`
 * (shared with Overview). Measure control alone switches mosaics —
 * charts never flip Measure.
 */
export function RiskAccessibilityDetailPanel({ iso3 }: RiskAccessibilityDetailPanelProps) {
  return <RiskAccessibilityFiguresBody iso3={iso3} />;
}
