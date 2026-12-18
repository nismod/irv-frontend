import type { SelectOption } from '@/lib/mukhda/components/bespoke/select/selectOption';

/**
 * Wealth groups shared by Vulnerability and Risk (and Outcomes q1–q5).
 * Closed control + map/ranking use the researcher primary label
 * (`Poorest Wealth Quintile`). The description is the Top/Bottom percentile
 * qualifier shown only in the select list. Values are linked-data ids.
 * The spec names no default; the first option is the initial value.
 */
export type WealthGroup = 'q1' | 'q2' | 'q3' | 'q4' | 'q5' | 'bottom_40';

export const WEALTH_GROUP_LABEL = 'Wealth Group';

export const WEALTH_GROUP_INFO =
  'One national wealth quintile, or the combined poorest 40% (Q1 and Q2).';

/**
 * Profile / scoreboard tip for Poorest 40%.
 * Same voice as the wealth-group option description.
 */
export const WEALTH_BOTTOM_40_INFO = 'Poorest two quintiles (Q1 and Q2).';

export const WEALTH_GROUP_OPTIONS: SelectOption<WealthGroup>[] = [
  {
    value: 'q1',
    label: 'Poorest Wealth Quintile',
    description: 'Bottom 20%',
  },
  {
    value: 'q2',
    label: 'Second Wealth Quintile',
    description: '20th-40th percentile',
  },
  {
    value: 'q3',
    label: 'Middle Wealth Quintile',
    description: '40th-60th percentile',
  },
  {
    value: 'q4',
    label: 'Fourth Wealth Quintile',
    description: '60th-80th percentile',
  },
  {
    value: 'q5',
    label: 'Richest Wealth Quintile',
    description: 'Top 20%',
  },
  {
    value: 'bottom_40',
    label: 'Poorest 40%',
    description: 'Poorest two quintiles',
  },
];

/** Quintile bars. Poorest 40% is a control option, not a bar. */
export const WEALTH_QUINTILE_IDS = WEALTH_GROUP_OPTIONS.flatMap((option) =>
  option.value === 'bottom_40' ? [] : [option.value],
);
