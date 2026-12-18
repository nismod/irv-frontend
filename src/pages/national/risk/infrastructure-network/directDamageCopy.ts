import {
  INFRASTRUCTURE_TYPE_OPTIONS,
  NETWORK_HAZARD_LABELS,
  type InfrastructureType,
  type NetworkHazard,
} from '@/pages/national/risk/infrastructure-network/infrastructureType';
import { ROAD_CLASS_OPTIONS, type RoadClass } from '@/pages/national/shared/controls/roadClass';

export const DIRECT_DAMAGE_TITLE = 'Direct Damage';

export const DIRECT_DAMAGE_DESCRIPTION =
  'Direct damages to infrastructure networks. Impacts calculated using hazard maps and vulnerability curves. The metric reported is expected annual damages.';

/**
 * Ranking title, and the cyclone/power profile cell.
 * Hazard and infrastructure stay on the subtitle.
 */
export const DIRECT_DAMAGE_METRIC_LABEL = 'Expected Annual Damage';

/**
 * Road-class composition title. Hazard and infrastructure stay on the subtitle.
 * Does not repeat the road-class dropdown. Exposure length uses
 * `ROADS_CLASS_CHART_TITLE` instead.
 */
export const DIRECT_DAMAGE_CLASS_CHART_TITLE = 'Damage by Road Class';

export const DIRECT_DAMAGE_CLASS_CHART_EMPTY = 'No damage by road class for this place.';

/**
 * Flooding Roads vs Rail peer EAD bars (not a closed network whole).
 * Hazard stays on the subtitle; type is the chart axis and the card control.
 */
export const DIRECT_DAMAGE_INFRASTRUCTURE_CHART_TITLE = 'Damage by Infrastructure Type';

export const DIRECT_DAMAGE_INFRASTRUCTURE_CHART_EMPTY =
  'No damage by infrastructure type for this place.';

/** Display label for one hazard. */
export function directDamageHazardLabel(hazard: NetworkHazard): string {
  return NETWORK_HAZARD_LABELS[hazard];
}

/** Select label for one infrastructure type. */
export function directDamageInfrastructureLabel(type: InfrastructureType): string {
  return INFRASTRUCTURE_TYPE_OPTIONS.find((option) => option.value === type)?.label ?? type;
}

/** Select label for one road class. */
export function directDamageRoadClassLabel(roadClass: RoadClass): string {
  return ROAD_CLASS_OPTIONS.find((option) => option.value === roadClass)?.label ?? roadClass;
}

/**
 * Non-all road classes get a share-of-all caption.
 * Rail and power only publish ``all``, so they never show a share.
 */
export function directDamageShowsShareOfTotal(
  infrastructureType: InfrastructureType,
  roadClass: RoadClass,
): boolean {
  return infrastructureType === 'road' && roadClass !== 'all';
}

/**
 * Ranking Size|Mix for road Expected Annual Damage when road class is All
 * (class composition stack). Individual classes stay Magnitude-only. Rail
 * and power only publish All with no class partition, so they stay
 * Magnitude-only.
 */
export function directDamageAllowsRankingMix(
  infrastructureType: InfrastructureType,
  roadClass: RoadClass,
): boolean {
  return infrastructureType === 'road' && roadClass === 'all';
}
