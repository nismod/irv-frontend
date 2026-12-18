import type { ReactNode } from 'react';

import type { AdaptationMetric } from '@/pages/national/adaptation-potential/adaptation-metric/adaptationMetric';
import type { ImplementationApproach } from '@/pages/national/adaptation-potential/implementation-approach/implementationApproach';
import { useMangrovesLayerControls } from '@/pages/national/adaptation-potential/mangroves/mangrovesAtoms';
import type { ShorelineCondition } from '@/pages/national/adaptation-potential/mangroves/mangrovesCopy';
import type { NbsCardId } from '@/pages/national/adaptation-potential/nbs/nbsCard';
import { NbsCatchmentCostChart } from '@/pages/national/adaptation-potential/nbs/NbsCatchmentCostChart';
import { NbsClassDetailChart } from '@/pages/national/adaptation-potential/nbs/NbsClassDetailChart';
import {
  NBS_COST_APPROACH_IDS,
  NBS_LAND_USE_BANDS,
  NBS_SHORELINE_BANDS,
} from '@/pages/national/adaptation-potential/nbs/nbsCopy';
import { NbsProfileBlock } from '@/pages/national/adaptation-potential/nbs/NbsProfileBlock';
import { NbsRankingChart } from '@/pages/national/adaptation-potential/nbs/NbsRankingChart';
import {
  useMangrovesDims,
  useMangrovesFill,
  useRiverCatchmentDims,
  useRiverCatchmentFill,
  useSlopeVegetationDims,
  useSlopeVegetationFill,
} from '@/pages/national/adaptation-potential/nbs/useNbsFill';
import { useRiverCatchmentRestorationLayerControls } from '@/pages/national/adaptation-potential/river-catchment-restoration/riverCatchmentRestorationAtoms';
import { useSlopeVegetationLayerControls } from '@/pages/national/adaptation-potential/slope-vegetation/slopeVegetationAtoms';
import type { LandUse } from '@/pages/national/adaptation-potential/slope-vegetation/slopeVegetationCopy';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { NATIONAL_LAYER_IDS } from '@/pages/national/catalogue/nationalLayers';
import { NationalFigureMosaic } from '@/pages/national/shared/detail/NationalFigureMosaic';
import {
  isCategoryOptionId,
  nextCategorySelection,
} from '@/pages/national/shared/series/nextCategorySelection';

type NbsFiguresBodyProps = {
  iso3: NationalIso3;
  card: NbsCardId;
  /**
   * Overview-only: first masonry tile. Detail omits — knobs stay on the
   * drawer card.
   */
  controls?: ReactNode;
};

/** Non-cost scoreboard metric cells. */
const NBS_METRIC_CELL_IDS = [
  'opportunity_area',
  'biodiversity_benefit',
  'carbon_benefit',
] as const satisfies readonly AdaptationMetric[];

/**
 * Scoreboard cell → metric / approach session writes.
 * Approach cells also force the cost metric. Unknown ids ignored.
 */
function selectNbsScoreboardCell(
  cellId: string,
  setMetric: (metric: AdaptationMetric) => void,
  setApproach: (approach: ImplementationApproach) => void,
) {
  if (isCategoryOptionId(cellId, NBS_COST_APPROACH_IDS)) {
    setMetric('implementation_cost');
    setApproach(cellId);
    return;
  }
  if (isCategoryOptionId(cellId, NBS_METRIC_CELL_IDS)) {
    setMetric(cellId);
  }
}

/**
 * Shared NBS chart tree for one card: five-metric scoreboard, then a compare
 * chart, then ranking, in one `NationalFigureMosaic` for Overview and Detail.
 * Slope Vegetation / Mangroves: class chart (Cost → dual approach subplots).
 * River Catchment Restoration: always-on Cost-by-Approach bars (no class
 * axis). Pin / ranking window come from `NationalFigureScope`. Class, metric, and approach are edited in the
 * layer's `*ControlsPanel` (Overview) and `*Card` (drawer) — same jotai
 * atoms. Each card branch reads only that card's session atoms.
 */
export function NbsFiguresBody({ iso3, card, controls }: NbsFiguresBodyProps) {
  switch (card) {
    case NATIONAL_LAYER_IDS.slopeVegetation:
      return <SlopeVegetationFigures iso3={iso3} controls={controls} />;
    case NATIONAL_LAYER_IDS.mangroves:
      return <MangrovesFigures iso3={iso3} controls={controls} />;
    case NATIONAL_LAYER_IDS.riverCatchmentRestoration:
      return <RiverCatchmentFigures iso3={iso3} controls={controls} />;
  }
}

/**
 * Profile | chart | ranking mosaic tiles. `chart` is the card's compare chart.
 */
function NbsMosaic({
  chartId,
  profile,
  chart,
  ranking,
  controls,
}: {
  chartId: string;
  profile: ReactNode;
  chart: ReactNode;
  ranking: ReactNode;
  controls?: ReactNode;
}) {
  return (
    <NationalFigureMosaic
      controls={controls}
      tiles={[
        { id: 'profile', role: 'profile', node: profile },
        { id: chartId, role: 'chart', node: chart },
        { id: 'ranking', role: 'ranking', node: ranking },
      ]}
    />
  );
}

function SlopeVegetationFigures({ iso3, controls }: { iso3: NationalIso3; controls?: ReactNode }) {
  const dims = useSlopeVegetationDims();
  const { landUse, setLandUse, setMetric, setApproach } = useSlopeVegetationLayerControls();
  const fill = useSlopeVegetationFill(iso3);
  return (
    <NbsMosaic
      controls={controls}
      chartId="land-use"
      profile={
        <NbsProfileBlock
          iso3={iso3}
          card={NATIONAL_LAYER_IDS.slopeVegetation}
          dims={dims}
          onScoreboardSelect={(cellId) => selectNbsScoreboardCell(cellId, setMetric, setApproach)}
        />
      }
      chart={
        <NbsClassDetailChart
          iso3={iso3}
          card={NATIONAL_LAYER_IDS.slopeVegetation}
          dims={dims}
          selectedCategory={landUse === 'total' ? null : landUse}
          onCategorySelect={(id) => setLandUse(nextCategorySelection(landUse, id, 'total'))}
          onSelectionDismiss={() => setLandUse('total')}
          onCostSelect={(categoryId, approach) => {
            if (!isCategoryOptionId(categoryId, NBS_LAND_USE_BANDS)) {
              return;
            }
            setLandUse(categoryId as LandUse);
            setApproach(approach);
            setMetric('implementation_cost');
          }}
        />
      }
      ranking={<NbsRankingChart iso3={iso3} dims={dims} fill={fill} />}
    />
  );
}

function MangrovesFigures({ iso3, controls }: { iso3: NationalIso3; controls?: ReactNode }) {
  const dims = useMangrovesDims();
  const { shoreline, setShoreline, setMetric, setApproach } = useMangrovesLayerControls();
  const fill = useMangrovesFill(iso3);
  return (
    <NbsMosaic
      controls={controls}
      chartId="shoreline"
      profile={
        <NbsProfileBlock
          iso3={iso3}
          card={NATIONAL_LAYER_IDS.mangroves}
          dims={dims}
          onScoreboardSelect={(cellId) => selectNbsScoreboardCell(cellId, setMetric, setApproach)}
        />
      }
      chart={
        <NbsClassDetailChart
          iso3={iso3}
          card={NATIONAL_LAYER_IDS.mangroves}
          dims={dims}
          selectedCategory={shoreline === 'total' ? null : shoreline}
          onCategorySelect={(id) => setShoreline(nextCategorySelection(shoreline, id, 'total'))}
          onSelectionDismiss={() => setShoreline('total')}
          onCostSelect={(categoryId, approach) => {
            if (!isCategoryOptionId(categoryId, NBS_SHORELINE_BANDS)) {
              return;
            }
            setShoreline(categoryId as ShorelineCondition);
            setApproach(approach);
            setMetric('implementation_cost');
          }}
        />
      }
      ranking={<NbsRankingChart iso3={iso3} dims={dims} fill={fill} />}
    />
  );
}

function RiverCatchmentFigures({ iso3, controls }: { iso3: NationalIso3; controls?: ReactNode }) {
  const dims = useRiverCatchmentDims();
  const { setMetric, setApproach } = useRiverCatchmentRestorationLayerControls();
  const fill = useRiverCatchmentFill(iso3);
  return (
    <NbsMosaic
      controls={controls}
      chartId="cost-approach"
      profile={
        <NbsProfileBlock
          iso3={iso3}
          card={NATIONAL_LAYER_IDS.riverCatchmentRestoration}
          dims={dims}
          onScoreboardSelect={(cellId) => selectNbsScoreboardCell(cellId, setMetric, setApproach)}
        />
      }
      chart={<NbsCatchmentCostChart iso3={iso3} />}
      ranking={<NbsRankingChart iso3={iso3} dims={dims} fill={fill} />}
    />
  );
}
