/**
 * Discount rate and appraisal period for the Adaptation Outcomes drawer.
 * These are user inputs. The spec names no linked-data id, so the value is the number.
 * The spec names a default for each slider. That default wins over the first option.
 */

export const DISCOUNT_RATE_LABEL = 'Discount Rate';

export const DISCOUNT_RATE_INFO =
  'Select the discount rate used to calculate the present value of future adaptation costs and benefits.';

export const DISCOUNT_RATE_LABELS = ['1%', '3%', '5%', '7%', '9%'] as const;

export type DiscountRate = (typeof DISCOUNT_RATE_LABELS)[number];

export const DISCOUNT_RATE_DEFAULT = '3%' satisfies DiscountRate;

export const APPRAISAL_PERIOD_LABEL = 'Appraisal Period';

export const APPRAISAL_PERIOD_INFO =
  'Select the number of years over which adaptation costs and benefits are included in the cost-benefit analysis.';

export const APPRAISAL_PERIOD_LABELS = ['5', '10', '20', '30', '50', '70'] as const;

export type AppraisalPeriod = (typeof APPRAISAL_PERIOD_LABELS)[number];

export const APPRAISAL_PERIOD_DEFAULT = '20' satisfies AppraisalPeriod;

export function formatAppraisalPeriodReadout(years: string): string {
  return `${years} years`;
}
