import type { NationalAdminLevel } from '@/pages/national/catalogue/nationalAdminLevel';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';

/**
 * Magnitude ranking hold key — encoding domain only.
 *
 * Include Absolute/% and the size-legend unit so Absolute counts are never
 * held under a 0–100 % axis (long-bar bug). Append `encoding` for charts
 * whose unit is not fully described by `sizeLegendLabel` alone (facility
 * metric, NBS metric, outcomes scale kind, etc.).
 *
 * Exclude return period, wind threshold, and categorical group when the
 * unit stays the same — those switches should keep the last coherent bars.
 */
export function rankingMagnitudeHoldKey({
  iso3,
  adminLevel,
  isPercentage,
  sizeLegendLabel,
  encoding,
}: {
  iso3: NationalIso3;
  adminLevel: NationalAdminLevel;
  isPercentage?: boolean;
  sizeLegendLabel: string;
  /** Extra unit / metric dims not covered by `sizeLegendLabel`. */
  encoding?: string;
}): string {
  const parts = [
    iso3,
    String(adminLevel),
    `pct:${isPercentage === true}`,
    `unit:${sizeLegendLabel}`,
  ];
  if (encoding != null && encoding !== '') {
    parts.push(encoding);
  }
  return parts.join('|');
}

/**
 * Mix ranking hold key — grain + Mix segment identity.
 * Segment-set changes (wind threshold bands, age vs sex partition) clear the
 * hold so stacks are not painted with the wrong parts. RP alone does not.
 */
export function rankingMixHoldKey({
  iso3,
  adminLevel,
  segmentIds,
}: {
  iso3: NationalIso3;
  adminLevel: NationalAdminLevel;
  segmentIds: readonly string[];
}): string {
  return `${iso3}|${adminLevel}|mix:${segmentIds.join(',')}`;
}
