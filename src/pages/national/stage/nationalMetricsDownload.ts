import { nationalApiOrigin } from '@/pages/national/api/nationalApi';
import type { NationalAdminLevel } from '@/pages/national/catalogue/nationalAdminLevel';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import {
  NATIONAL_LAYER_IDS,
  type NationalLayerId,
} from '@/pages/national/catalogue/nationalLayers';

/**
 * Published metrics CSV slug for each layer card that has a download.
 * Matches `{ISO3}_adm{level}_{slug}_metrics.csv` in the research drop.
 * Indirect impacts has no file — omit it.
 */
export const NATIONAL_METRICS_DOWNLOAD_SLUG: {
  readonly [K in Exclude<NationalLayerId, typeof NATIONAL_LAYER_IDS.indirectImpacts>]: string;
} = {
  [NATIONAL_LAYER_IDS.riverFlooding]: 'hazard_river_flooding',
  [NATIONAL_LAYER_IDS.tropicalCycloneWind]: 'hazard_tropical_cyclone_wind',
  [NATIONAL_LAYER_IDS.population]: 'exposure_population',
  [NATIONAL_LAYER_IDS.capitalStock]: 'exposure_capital_stock',
  [NATIONAL_LAYER_IDS.roads]: 'exposure_roads',
  [NATIONAL_LAYER_IDS.rail]: 'exposure_rail',
  [NATIONAL_LAYER_IDS.power]: 'exposure_power',
  [NATIONAL_LAYER_IDS.healthcareFacilities]: 'exposure_healthcare_facilities',
  [NATIONAL_LAYER_IDS.educationalFacilities]: 'exposure_educational_facilities',
  [NATIONAL_LAYER_IDS.relativeWealthIndex]: 'vulnerability_relative_wealth_index',
  [NATIONAL_LAYER_IDS.wealthDistribution]: 'vulnerability_wealth_distribution',
  [NATIONAL_LAYER_IDS.accessibility]: 'vulnerability_accessibility',
  [NATIONAL_LAYER_IDS.riskPopulation]: 'risk_population',
  [NATIONAL_LAYER_IDS.riskCapitalStock]: 'risk_capital_stock',
  [NATIONAL_LAYER_IDS.directDamage]: 'risk_direct_damage',
  [NATIONAL_LAYER_IDS.socialFacilities]: 'risk_social_facilities',
  [NATIONAL_LAYER_IDS.riskAccessibility]: 'risk_social_accessibility',
  [NATIONAL_LAYER_IDS.slopeVegetation]: 'adaptation_potential_slope_vegetation',
  [NATIONAL_LAYER_IDS.mangroves]: 'adaptation_potential_mangroves',
  [NATIONAL_LAYER_IDS.riverCatchmentRestoration]:
    'adaptation_potential_river_catchment_restoration',
  [NATIONAL_LAYER_IDS.existingFloodProtection]: 'adaptation_potential_existing_flood_protection',
  [NATIONAL_LAYER_IDS.riverNetworkContext]: 'adaptation_potential_river_network_context',
  [NATIONAL_LAYER_IDS.dryProofing]: 'adaptation_outcomes_dry_proofing',
  [NATIONAL_LAYER_IDS.floodProtection]: 'adaptation_outcomes_flood_protection',
  [NATIONAL_LAYER_IDS.relocation]: 'adaptation_outcomes_relocation',
};

/**
 * Host-agnostic download origin (no trailing slash).
 * Defaults to `{national API}/downloads`.
 */
export function nationalMetricsDownloadOrigin(): string {
  const configured = import.meta.env.VITE_NATIONAL_METRICS_DOWNLOAD_BASE_URL?.replace(/\/$/, '');
  if (configured) {
    return configured;
  }
  return `${nationalApiOrigin()}/downloads`;
}

/** Uppercase ISO3 used in published filenames (`ken` → `KEN`). */
export function nationalMetricsDownloadIso3(iso3: NationalIso3): string {
  return iso3.toUpperCase();
}

/**
 * Published filename for one card × country × map admin level.
 * Example: `KEN_adm1_exposure_population_metrics.csv`.
 */
export function nationalMetricsDownloadFilename(
  iso3: NationalIso3,
  adminLevel: NationalAdminLevel,
  slug: string,
): string {
  const country = nationalMetricsDownloadIso3(iso3);
  return `${country}_adm${adminLevel}_${slug}_metrics.csv`;
}

type DownloadableLayerId = Exclude<NationalLayerId, typeof NATIONAL_LAYER_IDS.indirectImpacts>;

/**
 * Full URL for a layer card CSV.
 * Host is {@link nationalMetricsDownloadOrigin}. Indirect impacts has no file.
 */
export function nationalMetricsDownloadHref(
  layerId: DownloadableLayerId,
  iso3: NationalIso3,
  adminLevel: NationalAdminLevel,
): string;
export function nationalMetricsDownloadHref(
  layerId: NationalLayerId,
  iso3: NationalIso3,
  adminLevel: NationalAdminLevel,
): string | null;
export function nationalMetricsDownloadHref(
  layerId: NationalLayerId,
  iso3: NationalIso3,
  adminLevel: NationalAdminLevel,
): string | null {
  if (layerId === NATIONAL_LAYER_IDS.indirectImpacts) {
    return null;
  }
  const slug = NATIONAL_METRICS_DOWNLOAD_SLUG[layerId];
  const country = nationalMetricsDownloadIso3(iso3);
  const filename = nationalMetricsDownloadFilename(iso3, adminLevel, slug);
  return `${nationalMetricsDownloadOrigin()}/${country}/${filename}`;
}
