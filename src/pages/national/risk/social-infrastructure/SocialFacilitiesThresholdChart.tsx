import { ChartSelectedCaption } from '@/lib/playfair/charts/shared/ChartSelectedCaption';

import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { DamagedFacilitiesChart } from '@/pages/national/risk/social-infrastructure/DamagedFacilitiesChart';
import { useSocialFacilitiesLayerControls } from '@/pages/national/risk/social-infrastructure/socialFacilitiesAtoms';
import {
  DAMAGE_THRESHOLD_IDS,
  socialFacilitiesThresholdLabel,
} from '@/pages/national/risk/social-infrastructure/socialFacilitiesCopy';
import { useSocialInfrastructureScenarioControls } from '@/pages/national/risk/social-infrastructure/socialInfrastructureScenarioAtoms';
import { useSocialFacilitiesProfile } from '@/pages/national/risk/social-infrastructure/useSocialFacilitiesProfile';
import {
  facilityTypeLabel,
  type FacilityType,
} from '@/pages/national/shared/controls/facilityType';
import { returnPeriodLabel } from '@/pages/national/shared/controls/returnPeriod';
import { useNationalProfilePlace } from '@/pages/national/shared/profile/nationalFigureScope';
import { chartSubtitle } from '@/pages/national/shared/profile/profileBlockTitle';
import { usePlaceProfileSubtitle } from '@/pages/national/shared/profile/usePlaceProfileSubtitle';
import { isCategoryOptionId } from '@/pages/national/shared/series/nextCategorySelection';

/**
 * Map dual threshold chart (same figure as Overview). Mounted only while
 * Metric is Damaged Facility Count. Bar click writes facility type + damage
 * threshold; same pair re-click is sticky (no-op). Selected is sticky —
 * Metric control alone returns to EAD. Subtitle is place + flood RP.
 */
export function SocialFacilitiesThresholdChart({ iso3 }: { iso3: NationalIso3 }) {
  const { pin, admId } = useNationalProfilePlace(iso3);
  const place = usePlaceProfileSubtitle(iso3, pin);
  const { facilityType, setFacilityType, floodScenario } =
    useSocialInfrastructureScenarioControls();
  const { damageThreshold, setDamageThreshold } = useSocialFacilitiesLayerControls();

  const hospitals = useSocialFacilitiesProfile(iso3, admId, 'hospitals', floodScenario, true);
  const schools = useSocialFacilitiesProfile(iso3, admId, 'schools', floodScenario, true);
  const hospitalData =
    hospitals.data != null && hospitals.data.adm_id === admId ? hospitals.data : undefined;
  const schoolData =
    schools.data != null && schools.data.adm_id === admId ? schools.data : undefined;
  const busy =
    (hospitalData == null && (hospitals.isPending || hospitals.isFetching)) ||
    (schoolData == null && (schools.isPending || schools.isFetching));
  const error = hospitals.isError || schools.isError;

  const subtitle = chartSubtitle(place, returnPeriodLabel(floodScenario));

  const onThresholdSelect = (facility: FacilityType, thresholdId: string) => {
    if (!isCategoryOptionId(thresholdId, DAMAGE_THRESHOLD_IDS)) {
      return;
    }
    // Sticky — no metric flip; Metric control leaves Damaged Facility Count.
    if (facility === facilityType && thresholdId === damageThreshold) {
      return;
    }
    setFacilityType(facility);
    setDamageThreshold(thresholdId);
  };

  return (
    <DamagedFacilitiesChart
      subtitle={subtitle}
      healthcare={hospitalData?.thresholds}
      schools={schoolData?.thresholds}
      busy={busy}
      error={error}
      activeFacility={facilityType}
      activeThreshold={damageThreshold}
      onThresholdSelect={onThresholdSelect}
      selected={
        <ChartSelectedCaption
          valueLabel={`${facilityTypeLabel(facilityType)} · ${socialFacilitiesThresholdLabel(damageThreshold)}`}
        />
      }
    />
  );
}
