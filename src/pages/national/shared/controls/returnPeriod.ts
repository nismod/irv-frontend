import type { SelectOption } from '@/lib/mukhda/components/bespoke/select/selectOption';

/**
 * Return-period years shared by Hazard, Risk, and Adaptation Outcomes.
 * Values are the linked-data ids (`return_period_years` as a decimal string).
 * Product copy for those ids is `returnPeriodLabel` only.
 */

export const RETURN_PERIOD_LABEL = 'Return period';

/** Continuous RP-curve X-axis (sentence-case measure + unit). Not for sidebar controls. */
export const RETURN_PERIOD_AXIS_LABEL = 'Return period (years)';

export type ReturnPeriodYears = '10' | '20' | '50' | '75' | '100' | '200' | '500' | '1000';

/**
 * Chart panel title: measure + RP.
 * Title Case `Return Period` stays on sidebar controls; curve axes use
 * `RETURN_PERIOD_AXIS_LABEL`.
 */
export function chartTitleWithRp(measure: string): string {
  return `${measure} by RP`;
}

/** Flood tables use every year except 1,000. */
export const FLOOD_RETURN_PERIOD_YEARS = [
  '10',
  '20',
  '50',
  '75',
  '100',
  '200',
  '500',
] as const satisfies readonly ReturnPeriodYears[];

export type FloodReturnPeriod = (typeof FLOOD_RETURN_PERIOD_YEARS)[number];

/** Numeric X-axis ticks for flood return-period curves. */
export const FLOOD_RETURN_PERIOD_X_TICKS = FLOOD_RETURN_PERIOD_YEARS.map((years) => Number(years));

/**
 * Wind hazard RPs — includes 1,000; omits 75 (not in the STORM wind tables).
 */
export const WIND_RETURN_PERIOD_YEARS = [
  '10',
  '20',
  '50',
  '100',
  '200',
  '500',
  '1000',
] as const satisfies readonly ReturnPeriodYears[];

export type WindReturnPeriod = (typeof WIND_RETURN_PERIOD_YEARS)[number];

/** Numeric X-axis ticks for wind return-period curves. */
export const WIND_RETURN_PERIOD_X_TICKS = WIND_RETURN_PERIOD_YEARS.map((years) => Number(years));

/** Design-standard slider: no 75- or 500-year step. */
export const DESIGN_FLOOD_YEARS = [
  '10',
  '20',
  '50',
  '100',
  '200',
] as const satisfies readonly ReturnPeriodYears[];

export type DesignFlood = (typeof DESIGN_FLOOD_YEARS)[number];

/**
 * Numeric year for a return-period id (`"50"`).
 * Undefined when the value is not a year, such as expected annual.
 */
export function returnPeriodYearNumber(metric: string): number | undefined {
  if (!/^\d+$/.test(metric)) {
    return undefined;
  }
  return Number(metric);
}

/**
 * Next return-period control value after a curve year click.
 * Re-click on the selected year returns `clearTo` when set (risk AAL/AAE);
 * otherwise the year sticks (hazard has no non-year option).
 * Prefer `nextAllowedReturnPeriodSelection` at chart call sites.
 */
export function nextReturnPeriodSelection<T extends string>(
  current: T,
  clickedYear: number,
  clearTo?: T,
): T {
  const clicked = String(Math.round(clickedYear)) as T;
  if (clicked === current) {
    return clearTo ?? current;
  }
  return clicked;
}

/**
 * Like `nextReturnPeriodSelection`, but only when `clickedYear` is in
 * `allowedYears` (flood vs wind ladders). Undefined when the click is off-ladder.
 */
export function nextAllowedReturnPeriodSelection<T extends string>(
  current: T,
  clickedYear: number,
  allowedYears: readonly string[],
  clearTo?: T,
): T | undefined {
  const year = String(Math.round(clickedYear));
  if (!allowedYears.some((allowed) => allowed === year)) {
    return undefined;
  }
  return nextReturnPeriodSelection(current, clickedYear, clearTo);
}

/** Product copy for a return-period year id (`RP10`, `RP1000`) — no thousands comma. */
export function returnPeriodLabel(years: ReturnPeriodYears): string {
  return `RP${years}`;
}

/**
 * `RP…` label for a numeric ladder year, or undefined when nothing is marked
 * (e.g. risk AAE / AAL). Chart subtitles use this for the trailing readout.
 */
export function returnPeriodLabelFromYear(year: number | null | undefined): string | undefined {
  if (year == null || !Number.isFinite(year)) {
    return undefined;
  }
  return returnPeriodLabel(String(Math.round(year)) as ReturnPeriodYears);
}

/**
 * Tooltip figure for a return-period curve abscissa (`50 years`).
 * Hover lands on a ladder tick; short control ids stay on `returnPeriodLabel`
 * (`RP50`). Pair with `RETURN_PERIOD_LABEL` when the tooltip uses labeled rows.
 */
export function formatReturnPeriodTooltipX(years: number): string {
  return `${Math.round(years)} years`;
}

/** Select options for a year ladder — labels from `returnPeriodLabel`. */
export function returnPeriodOptions<T extends ReturnPeriodYears>(
  years: readonly T[],
): SelectOption<T>[] {
  return years.map((value) => ({
    value,
    label: returnPeriodLabel(value),
  }));
}

export const FLOOD_RETURN_PERIOD_OPTIONS = returnPeriodOptions(FLOOD_RETURN_PERIOD_YEARS);

export const WIND_RETURN_PERIOD_OPTIONS = returnPeriodOptions(WIND_RETURN_PERIOD_YEARS);
