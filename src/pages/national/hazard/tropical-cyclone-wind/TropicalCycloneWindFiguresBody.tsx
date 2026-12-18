import type { ReactNode } from 'react';

import { TypeText } from '@/lib/mukhda/components/bespoke/typography/TypeText';

import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { useTropicalCycloneWindLayerControls } from '@/pages/national/hazard/tropical-cyclone-wind/tropicalCycloneWindAtoms';
import { TROPICAL_CYCLONE_WIND_EMPTY } from '@/pages/national/hazard/tropical-cyclone-wind/tropicalCycloneWindCopy';
import { TropicalCycloneWindCurveBlock } from '@/pages/national/hazard/tropical-cyclone-wind/TropicalCycloneWindCurveBlock';
import { TropicalCycloneWindExposedAreaChart } from '@/pages/national/hazard/tropical-cyclone-wind/TropicalCycloneWindExposedAreaChart';
import { TropicalCycloneWindRankingChart } from '@/pages/national/hazard/tropical-cyclone-wind/TropicalCycloneWindRankingChart';
import { useTropicalCycloneWindLadder } from '@/pages/national/hazard/tropical-cyclone-wind/useTropicalCycloneWindLadder';
import { useTropicalCycloneWindProfile } from '@/pages/national/hazard/tropical-cyclone-wind/useTropicalCycloneWindProfile';
import { NationalFigureMosaic } from '@/pages/national/shared/detail/NationalFigureMosaic';
import { useNationalProfilePlace } from '@/pages/national/shared/profile/nationalFigureScope';

type TropicalCycloneWindFiguresBodyProps = {
  iso3: NationalIso3;
  /**
   * Overview-only: first masonry tile. Detail omits — knobs stay on the
   * drawer card. Kept on the empty gate so controls remain visible when the
   * country has no wind values.
   */
  controls?: ReactNode;
};

/**
 * Shared Tropical Cyclone Wind chart tree: cumulative threshold bars,
 * exclusive category bars, return-period curve, ranking, in one
 * `NationalFigureMosaic` for Overview and Detail. Pin / ranking window come
 * from `NationalFigureScope`. Return period, threshold, and display mode are
 * edited in `TropicalCycloneWindControlsPanel` (Overview) and
 * `TropicalCycloneWindCard` (drawer) — same jotai atoms.
 *
 * Empty gate: when the country has no wind values (and nothing is loading or
 * failing) one `TROPICAL_CYCLONE_WIND_EMPTY` message tile replaces the charts; controls
 * still prepend when provided.
 */
export function TropicalCycloneWindFiguresBody({
  iso3,
  controls,
}: TropicalCycloneWindFiguresBodyProps) {
  const { admId } = useNationalProfilePlace(iso3);
  const wind = useTropicalCycloneWindLayerControls();

  const windProfile = useTropicalCycloneWindProfile(
    iso3,
    admId,
    wind.returnPeriod,
    wind.displayMode,
    true,
  );
  const windLadder = useTropicalCycloneWindLadder(
    iso3,
    admId,
    wind.threshold,
    wind.displayMode,
    true,
  );

  const windProfileData =
    windProfile.data != null &&
    windProfile.data.adm_id === admId &&
    windProfile.data.return_period_years === wind.returnPeriod &&
    windProfile.data.display_mode === wind.displayMode
      ? windProfile.data
      : undefined;
  const windLadderData =
    windLadder.data != null && windLadder.data.adm_id === admId ? windLadder.data : undefined;
  const windPending =
    (windProfileData == null && (windProfile.isPending || windProfile.isFetching)) ||
    (windLadderData == null && (windLadder.isPending || windLadder.isFetching));
  const thresholdValues = windProfileData
    ? Object.values(windProfileData.thresholds).some(
        (fact) => fact.value != null && Number.isFinite(fact.value),
      )
    : false;
  const categoryValues = windProfileData
    ? Object.values(windProfileData.bands).some(
        (fact) => fact.value != null && Number.isFinite(fact.value),
      )
    : false;
  const curveValues = windLadderData
    ? Object.values(windLadderData.return_periods).some(
        (value) => value != null && Number.isFinite(value),
      )
    : false;
  const windEmpty =
    !windPending &&
    !windProfile.isError &&
    !windLadder.isError &&
    !thresholdValues &&
    !categoryValues &&
    !curveValues;

  if (windEmpty) {
    return (
      <NationalFigureMosaic
        controls={controls}
        tiles={[
          {
            id: 'empty',
            role: 'chart',
            node: (
              <TypeText as="p" step="body" emphasis="muted">
                {TROPICAL_CYCLONE_WIND_EMPTY}
              </TypeText>
            ),
          },
        ]}
      />
    );
  }

  return (
    <NationalFigureMosaic
      controls={controls}
      tiles={[
        {
          id: 'thresholds',
          role: 'chart',
          node: <TropicalCycloneWindExposedAreaChart iso3={iso3} series="threshold" />,
        },
        {
          id: 'categories',
          role: 'chart',
          node: <TropicalCycloneWindExposedAreaChart iso3={iso3} series="category" />,
        },
        {
          id: 'curve',
          role: 'chart',
          node: <TropicalCycloneWindCurveBlock iso3={iso3} />,
        },
        {
          id: 'ranking',
          role: 'ranking',
          node: <TropicalCycloneWindRankingChart iso3={iso3} />,
        },
      ]}
    />
  );
}
