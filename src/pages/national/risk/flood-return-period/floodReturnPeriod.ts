import {
  FLOOD_RETURN_PERIOD_OPTIONS,
  type FloodReturnPeriod,
} from '@/pages/national/shared/controls/returnPeriod';

export type { FloodReturnPeriod };

export const RISK_METRIC_LABEL = 'Risk Metric';

export const RISK_METRIC_INFO =
  'A return period describes an annual probability, not a regular schedule: a 100-year flood has a 1% chance of occurring in any given year. Average annual is the long-run mean per year; it does not mean that amount occurs every year.';

export const FLOOD_SCENARIO_LABEL = 'Flood Scenario';

/** Same year list as flood RP selects; the field title stays “Flood Scenario”. */
export const FLOOD_SCENARIO_OPTIONS = FLOOD_RETURN_PERIOD_OPTIONS;
