import { atom, useAtomValue, useSetAtom } from 'jotai';
import { useMemo } from 'react';

import {
  APPRAISAL_PERIOD_DEFAULT,
  DISCOUNT_RATE_DEFAULT,
  type AppraisalPeriod,
  type DiscountRate,
} from '@/pages/national/adaptation-outcomes/appraisal-parameters/appraisalParameters';
import {
  BENEFIT_KIND_OPTIONS,
  OUTCOME_METRIC_OPTIONS,
  OUTCOME_SECTOR_OPTIONS,
  OUTCOME_WEALTH_GROUP_OPTIONS,
  type BenefitKind,
  type OutcomeMetric,
  type OutcomeSector,
  type OutcomeWealthGroup,
} from '@/pages/national/adaptation-outcomes/outcome-metric/outcomeMetric';

/** Session: map metric for the Adaptation Outcomes drawer. Not URL-mirrored. */
export const outcomeDisplayMetricAtom = atom<OutcomeMetric>(OUTCOME_METRIC_OPTIONS[0].value);

/** Session: benefit kind for the Adaptation Outcomes drawer. Not URL-mirrored. */
export const outcomeDisplayBenefitKindAtom = atom<BenefitKind>(BENEFIT_KIND_OPTIONS[0].id);

/** Session: economic sector for the Adaptation Outcomes drawer. Not URL-mirrored. */
export const outcomeDisplaySectorAtom = atom<OutcomeSector>(OUTCOME_SECTOR_OPTIONS[0].value);

/** Session: wealth group for the Adaptation Outcomes drawer. Not URL-mirrored. */
export const outcomeDisplayWealthGroupAtom = atom<OutcomeWealthGroup>(
  OUTCOME_WEALTH_GROUP_OPTIONS[0].value,
);

/** Session: discount rate for the Adaptation Outcomes drawer. Not URL-mirrored. */
export const outcomeDisplayDiscountRateAtom = atom<DiscountRate>(DISCOUNT_RATE_DEFAULT);

/** Session: appraisal period for the Adaptation Outcomes drawer. Not URL-mirrored. */
export const outcomeDisplayAppraisalPeriodAtom = atom<AppraisalPeriod>(APPRAISAL_PERIOD_DEFAULT);

/**
 * Drawer-wide metric and appraisal session. Switching scenario keeps Metric
 * and appraisal; intervention knobs stay on the card. Discount and appraisal
 * stay when Metric is Adaptation Cost (year-0 capital ignores them) so
 * Benefits / BCR keep a stable form.
 */
export function useOutcomeDisplayControls() {
  const metric = useAtomValue(outcomeDisplayMetricAtom);
  const setMetric = useSetAtom(outcomeDisplayMetricAtom);
  const benefitKind = useAtomValue(outcomeDisplayBenefitKindAtom);
  const setBenefitKind = useSetAtom(outcomeDisplayBenefitKindAtom);
  const sector = useAtomValue(outcomeDisplaySectorAtom);
  const setSector = useSetAtom(outcomeDisplaySectorAtom);
  const wealthGroup = useAtomValue(outcomeDisplayWealthGroupAtom);
  const setWealthGroup = useSetAtom(outcomeDisplayWealthGroupAtom);
  const discountRate = useAtomValue(outcomeDisplayDiscountRateAtom);
  const setDiscountRate = useSetAtom(outcomeDisplayDiscountRateAtom);
  const appraisalPeriod = useAtomValue(outcomeDisplayAppraisalPeriodAtom);
  const setAppraisalPeriod = useSetAtom(outcomeDisplayAppraisalPeriodAtom);

  return useMemo(
    () => ({
      metric,
      setMetric,
      benefitKind,
      setBenefitKind,
      sector,
      setSector,
      wealthGroup,
      setWealthGroup,
      discountRate,
      setDiscountRate,
      appraisalPeriod,
      setAppraisalPeriod,
    }),
    [
      appraisalPeriod,
      benefitKind,
      discountRate,
      metric,
      sector,
      setAppraisalPeriod,
      setBenefitKind,
      setDiscountRate,
      setMetric,
      setSector,
      setWealthGroup,
      wealthGroup,
    ],
  );
}
