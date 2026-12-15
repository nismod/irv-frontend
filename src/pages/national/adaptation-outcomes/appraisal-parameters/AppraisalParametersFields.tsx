import { DiscreteSliderField } from '@/lib/mukhda/components/bespoke/slider/DiscreteSliderField';

import {
  APPRAISAL_PERIOD_INFO,
  APPRAISAL_PERIOD_LABEL,
  APPRAISAL_PERIOD_LABELS,
  DISCOUNT_RATE_INFO,
  DISCOUNT_RATE_LABEL,
  DISCOUNT_RATE_LABELS,
  formatAppraisalPeriodReadout,
  type AppraisalPeriod,
  type DiscountRate,
} from '@/pages/national/adaptation-outcomes/appraisal-parameters/appraisalParameters';

/** Discount rate and appraisal period. Session is drawer-wide, not per scenario. */
export function AppraisalParametersFields({
  discountRate,
  onDiscountRateChange,
  appraisalPeriod,
  onAppraisalPeriodChange,
}: {
  discountRate: DiscountRate;
  onDiscountRateChange: (rate: DiscountRate) => void;
  appraisalPeriod: AppraisalPeriod;
  onAppraisalPeriodChange: (period: AppraisalPeriod) => void;
}) {
  return (
    <>
      <DiscreteSliderField
        label={DISCOUNT_RATE_LABEL}
        info={DISCOUNT_RATE_INFO}
        ariaLabel={DISCOUNT_RATE_LABEL}
        stepCount={DISCOUNT_RATE_LABELS.length}
        labels={DISCOUNT_RATE_LABELS}
        value={DISCOUNT_RATE_LABELS.indexOf(discountRate)}
        onValueChange={(index) => onDiscountRateChange(DISCOUNT_RATE_LABELS[index])}
      />
      <DiscreteSliderField
        label={APPRAISAL_PERIOD_LABEL}
        info={APPRAISAL_PERIOD_INFO}
        ariaLabel={APPRAISAL_PERIOD_LABEL}
        stepCount={APPRAISAL_PERIOD_LABELS.length}
        labels={APPRAISAL_PERIOD_LABELS}
        formatValueReadout={formatAppraisalPeriodReadout}
        value={APPRAISAL_PERIOD_LABELS.indexOf(appraisalPeriod)}
        onValueChange={(index) => onAppraisalPeriodChange(APPRAISAL_PERIOD_LABELS[index])}
      />
    </>
  );
}
