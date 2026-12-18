import { useMemo, type ReactNode } from 'react';

import { StatCell } from '@/lib/playfair/figure/StatCell';
import { COMPACT_BAR_END_OPTIONS } from '@/lib/playfair/format/engine/compact';
import { createNumberFormatter } from '@/lib/playfair/format/spec/createNumberFormatter';

import type { FloodProtectionCost } from '@/pages/national/adaptation-outcomes/flood-protection/floodProtectionCopy';
import { useOutcomeDisplayControls } from '@/pages/national/adaptation-outcomes/outcome-display/outcomeDisplayAtoms';
import type { OutcomesScenarioDims } from '@/pages/national/adaptation-outcomes/shared/fetchOutcomes';
import { OutcomeConcentrationCurve } from '@/pages/national/adaptation-outcomes/shared/OutcomeConcentrationCurve';
import {
  outcomesAppraisalFigures,
  type OutcomesAppraisalSession,
} from '@/pages/national/adaptation-outcomes/shared/outcomesAppraisalFigures';
import type { OutcomesCardId } from '@/pages/national/adaptation-outcomes/shared/outcomesCard';
import {
  OUTCOMES_ADAPTED_SEGMENT_LABEL,
  OUTCOMES_BEFORE_ADAPTATION_LABEL,
  OUTCOMES_ECONOMIC_AVOIDED_SEGMENT_LABEL,
  OUTCOMES_ECONOMIC_TITLE,
  OUTCOMES_SOCIAL_AVOIDED_SEGMENT_LABEL,
  OUTCOMES_SOCIAL_TITLE,
  OUTCOMES_STACK_EMPTY,
} from '@/pages/national/adaptation-outcomes/shared/outcomesCopy';
import { OUTCOMES_PEOPLE_PER_YEAR_LABEL } from '@/pages/national/adaptation-outcomes/shared/outcomesFormat';
import {
  buildOutcomesBcrFigure,
  buildOutcomesCerFigure,
  type OutcomesAppraisalFigureCell,
} from '@/pages/national/adaptation-outcomes/shared/outcomesProfile';
import { OutcomesRankingChart } from '@/pages/national/adaptation-outcomes/shared/OutcomesRankingChart';
import {
  OUTCOMES_ECONOMIC_PENDING_SLOTS,
  OUTCOMES_SOCIAL_PENDING_SLOTS,
  outcomesEconomicStackedRows,
  outcomesSocialStackedRows,
} from '@/pages/national/adaptation-outcomes/shared/outcomesStackedRows';
import type { OutcomesFill } from '@/pages/national/adaptation-outcomes/shared/useOutcomesFill';
import { useOutcomesProfile } from '@/pages/national/adaptation-outcomes/shared/useOutcomesProfile';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { useNationalLayerSeriesEnabled } from '@/pages/national/catalogue/nationalLayers';
import { PlaceStackedBenefitsChart } from '@/pages/national/shared/composition/PlaceStackedBenefitsChart';
import { NationalFigureMosaic } from '@/pages/national/shared/detail/NationalFigureMosaic';
import { compactUsdFormatter, USD_PER_YEAR_LABEL } from '@/pages/national/shared/format/usdFormat';
import { useNationalProfilePlace } from '@/pages/national/shared/profile/nationalFigureScope';
import {
  NO_DATA_LABEL,
  PROFILE_PENDING_VALUE,
} from '@/pages/national/shared/profile/profileCellLabels';
import { usePlaceProfileSubtitle } from '@/pages/national/shared/profile/usePlaceProfileSubtitle';

const peopleFormatter = createNumberFormatter({
  kind: 'compact',
  ...COMPACT_BAR_END_OPTIONS,
});

type OutcomeFiguresBodyProps = {
  iso3: NationalIso3;
  card: OutcomesCardId;
  fill: OutcomesFill;
  scenario: OutcomesScenarioDims;
  unitCost?: number;
  costMultiplier?: number;
  floodCost?: FloodProtectionCost;
  /**
   * Overview-only: first masonry tile (shared display + / or scenario
   * fields). Detail omits — knobs stay on the drawer cards.
   */
  controls?: ReactNode;
};

/** Inline appraisal KPI for stacked-benefits ChartSection `figures`. */
function OutcomesAppraisalInlineFigure({
  cell,
  pending,
}: {
  cell: OutcomesAppraisalFigureCell;
  pending: boolean;
}) {
  return (
    <dl className="m-0 w-fit">
      <StatCell
        layout="inline"
        label={cell.label}
        info={cell.info}
        value={pending ? PROFILE_PENDING_VALUE : (cell.valueText ?? NO_DATA_LABEL)}
        unit={pending ? undefined : cell.unit}
      />
    </dl>
  );
}

/**
 * Shared Outcomes chart tree: economic + BCR, social + CER, concentration,
 * ranking, in one `NationalFigureMosaic` for Overview and Detail. Pin /
 * ranking window come from `NationalFigureScope`.
 */
export function OutcomeFiguresBody({
  iso3,
  card,
  fill,
  scenario,
  unitCost,
  costMultiplier,
  floodCost,
  controls,
}: OutcomeFiguresBodyProps) {
  const { pin, admId } = useNationalProfilePlace(iso3);
  const seriesEnabled = useNationalLayerSeriesEnabled(card);
  const display = useOutcomeDisplayControls();
  const appraisalSession: OutcomesAppraisalSession = useMemo(
    () => ({
      unitCost,
      costMultiplier,
      floodCost,
      discountRate: display.discountRate,
      appraisalPeriod: display.appraisalPeriod,
    }),
    [costMultiplier, display.appraisalPeriod, display.discountRate, floodCost, unitCost],
  );
  const profileQuery = useOutcomesProfile(card, iso3, admId, scenario, seriesEnabled);
  const profile =
    profileQuery.data != null && profileQuery.data.adm_id === admId ? profileQuery.data : undefined;
  const profilePending = profile == null && (profileQuery.isPending || profileQuery.isFetching);
  const profileError = profile == null && profileQuery.isError;
  const placeSubtitle = usePlaceProfileSubtitle(iso3, pin, profile?.name);
  const economicRows = outcomesEconomicStackedRows(profile);
  const socialRows = outcomesSocialStackedRows(profile);
  const appraisalFigures = outcomesAppraisalFigures(card, profile, appraisalSession);
  const bcrFigure = buildOutcomesBcrFigure(appraisalFigures);
  const cerFigure = buildOutcomesCerFigure(appraisalFigures);

  const economic: ReactNode = (
    <PlaceStackedBenefitsChart
      title={OUTCOMES_ECONOMIC_TITLE}
      subtitle={placeSubtitle}
      rows={economicRows}
      pendingSlots={OUTCOMES_ECONOMIC_PENDING_SLOTS}
      busy={profilePending}
      error={profileError}
      emptyMessage={OUTCOMES_STACK_EMPTY}
      adaptedLabel={OUTCOMES_ADAPTED_SEGMENT_LABEL}
      avoidedLabel={OUTCOMES_ECONOMIC_AVOIDED_SEGMENT_LABEL}
      sizeLabel={USD_PER_YEAR_LABEL}
      sumLabel={OUTCOMES_BEFORE_ADAPTATION_LABEL}
      formatBarEnd={compactUsdFormatter}
      formatTooltipValue={compactUsdFormatter}
      figures={<OutcomesAppraisalInlineFigure cell={bcrFigure} pending={profilePending} />}
    />
  );
  const social: ReactNode = (
    <PlaceStackedBenefitsChart
      title={OUTCOMES_SOCIAL_TITLE}
      subtitle={placeSubtitle}
      rows={socialRows}
      pendingSlots={OUTCOMES_SOCIAL_PENDING_SLOTS}
      busy={profilePending}
      error={profileError}
      emptyMessage={OUTCOMES_STACK_EMPTY}
      adaptedLabel={OUTCOMES_ADAPTED_SEGMENT_LABEL}
      avoidedLabel={OUTCOMES_SOCIAL_AVOIDED_SEGMENT_LABEL}
      sizeLabel={OUTCOMES_PEOPLE_PER_YEAR_LABEL}
      sumLabel={OUTCOMES_BEFORE_ADAPTATION_LABEL}
      formatBarEnd={peopleFormatter}
      formatTooltipValue={peopleFormatter}
      figures={<OutcomesAppraisalInlineFigure cell={cerFigure} pending={profilePending} />}
    />
  );
  const concentration: ReactNode = (
    <OutcomeConcentrationCurve card={card} iso3={iso3} scenario={scenario} />
  );
  const ranking: ReactNode = <OutcomesRankingChart iso3={iso3} fill={fill} />;

  return (
    <NationalFigureMosaic
      controls={controls}
      tiles={[
        { id: 'economic', role: 'chart', node: economic },
        { id: 'social', role: 'chart', node: social },
        { id: 'concentration', role: 'chart', node: concentration },
        { id: 'ranking', role: 'ranking', node: ranking },
      ]}
    />
  );
}
