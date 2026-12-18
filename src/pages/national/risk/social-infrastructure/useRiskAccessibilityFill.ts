import { useMemo } from 'react';

import { buildSequentialColorScale } from '@/lib/playfair/scales/channels/color/colorScale';
import type { SequentialColorScale } from '@/lib/playfair/scales/channels/color/colorScaleTypes';

import type { NationalAdminRow } from '@/pages/national/boundaries/fetchBoundaries';
import { useNationalAdminLevel } from '@/pages/national/catalogue/nationalAdminLevel';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import {
  NATIONAL_LAYER_IDS,
  useNationalLayerSeriesEnabled,
} from '@/pages/national/catalogue/nationalLayers';
import { nationalFillQueryPending } from '@/pages/national/loading/nationalFillQueryPending';
import type { NationalQueryPendingInput } from '@/pages/national/loading/nationalQueryPending';
import { useRiskAccessibilityLayerControls } from '@/pages/national/risk/social-infrastructure/riskAccessibilityAtoms';
import {
  riskAccessibilitySizeLegendLabel,
  riskAccessibilitySliceLabel,
} from '@/pages/national/risk/social-infrastructure/riskAccessibilityCopy';
import { useSocialInfrastructureScenarioControls } from '@/pages/national/risk/social-infrastructure/socialInfrastructureScenarioAtoms';
import { useRiskAccessibilityMetrics } from '@/pages/national/risk/social-infrastructure/useRiskAccessibilityMetrics';
import {
  compactPeopleFormatter,
  peopleCountFormatter,
} from '@/pages/national/shared/format/peopleFormat';
import { NO_DATA_LABEL } from '@/pages/national/shared/profile/profileCellLabels';
import { EMPTY_NATIONAL_REGIONS } from '@/pages/national/shared/series/emptyNationalRegions';
import type { NationalFillValueDisplay } from '@/pages/national/shared/series/nationalFillValueDisplay';

export type RiskAccessibilityFill = {
  data: readonly NationalAdminRow[];
  scale: SequentialColorScale | null;

  /**
   * Map color-legend / hover / callout / ranking measure
   * (`riskAccessibilitySliceLabel`). Measure-only — population group stays
   * on the card control and ranking subtitle. Units on `sizeLegendLabel`.
   */
  sliceLabel: string;
  /** Map figure trail / tooltip / Size unit (`people/year` / `person-min/year`). */
  sizeLegendLabel: string;
} & NationalFillValueDisplay &
  NationalQueryPendingInput;

/**
 * Risk-accessibility encoding for the shared country choropleth.
 * Facility, mode, group, disruption type, and measure drive the map and
 * ranking. Color scale is observed min–max, zeros included.
 */
export function useRiskAccessibilityFill(iso3: NationalIso3): RiskAccessibilityFill {
  const fillEnabled = useNationalLayerSeriesEnabled(NATIONAL_LAYER_IDS.riskAccessibility);
  const { adminLevel } = useNationalAdminLevel();
  const { facilityType } = useSocialInfrastructureScenarioControls();
  const { travelMode, populationGroup, disruptionType, measure } =
    useRiskAccessibilityLayerControls();
  const metrics = useRiskAccessibilityMetrics(
    iso3,
    adminLevel,
    facilityType,
    travelMode,
    populationGroup,
    disruptionType,
    measure,
    fillEnabled,
  );
  const data = metrics.data?.regions ?? EMPTY_NATIONAL_REGIONS;
  const sliceLabel = riskAccessibilitySliceLabel(measure);
  // Expected annual units — CSV `people_per_year` / `person_minutes_per_year`.
  const sizeLegendLabel = riskAccessibilitySizeLegendLabel(measure);

  const scale = useMemo(() => {
    const values = data.flatMap((row) =>
      row.value == null || !Number.isFinite(row.value) ? [] : [row.value],
    );
    if (values.length === 0) {
      return null;
    }
    // Published zeros are real. A positive filter would leave the map empty.
    return buildSequentialColorScale(values, {
      domainSpec: {
        kind: 'continuous',
        mode: 'observed',
        filter: 'non-negative',
      },
    });
  }, [data]);

  return {
    data,
    scale,
    formatValue: peopleCountFormatter,
    formatBarEnd: compactPeopleFormatter,
    noDataLabel: NO_DATA_LABEL,
    sliceLabel,
    sizeLegendLabel,
    ...nationalFillQueryPending(fillEnabled, metrics),
  };
}
