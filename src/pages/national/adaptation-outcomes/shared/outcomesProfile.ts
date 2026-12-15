import type { OutcomesAppraisalFigures } from '@/pages/national/adaptation-outcomes/shared/outcomesAppraisalFigures';
import {
  OUTCOMES_BCR_INFO,
  OUTCOMES_BCR_LABEL,
  OUTCOMES_CER_INFO,
  OUTCOMES_CER_LABEL,
  OUTCOMES_CER_UNIT,
} from '@/pages/national/adaptation-outcomes/shared/outcomesCopy';
import { formatOutcomesBcr } from '@/pages/national/adaptation-outcomes/shared/outcomesFormat';
import {
  CONCENTRATION_ADAPTED_CI_INFO,
  CONCENTRATION_ADAPTED_CI_LABEL,
  CONCENTRATION_BASELINE_CI_INFO,
  CONCENTRATION_BASELINE_CI_LABEL,
  CONCENTRATION_CI_CHANGE_INFO,
  CONCENTRATION_CI_CHANGE_LABEL,
} from '@/pages/national/shared/concentration/concentrationCopy';
import { formatConcentrationIndex } from '@/pages/national/shared/concentration/formatConcentrationIndex';
import { compactUsdFormatter } from '@/pages/national/shared/format/usdFormat';
import { profileFigureUnit } from '@/pages/national/shared/profile/profileCellLabels';

const OUTCOMES_CI_BASELINE_CELL_KEY = 'ci-baseline';
const OUTCOMES_CI_ADAPTED_CELL_KEY = 'ci-adapted';
const OUTCOMES_CI_CHANGE_CELL_KEY = 'ci-change';

/**
 * Inline ChartSection figure payload (Economic BCR / Social CER).
 * Mount with `StatCell layout="inline"`; pending value is chosen at the call
 * site (`PROFILE_PENDING_VALUE`).
 */
export type OutcomesAppraisalFigureCell = {
  label: string;
  info: string;
  valueText: string | null;
  unit?: string;
};

type CiMetricCell = {
  id:
    | typeof OUTCOMES_CI_BASELINE_CELL_KEY
    | typeof OUTCOMES_CI_ADAPTED_CELL_KEY
    | typeof OUTCOMES_CI_CHANGE_CELL_KEY;
  label: string;
  info: string;
  valueText: string | null;
};

function formatOrNull(value: number | null, format: (value: number) => string): string | null {
  if (value == null || !Number.isFinite(value)) {
    return null;
  }
  return format(value);
}

/**
 * Benefit–Cost Ratio figure for Economic Benefits of Adaptation.
 * Uses economic `total` avoided (not the map Sector control).
 */
export function buildOutcomesBcrFigure(
  figures: OutcomesAppraisalFigures | null,
): OutcomesAppraisalFigureCell {
  const valueText = figures == null ? null : formatOrNull(figures.bcr, formatOutcomesBcr);
  return {
    label: OUTCOMES_BCR_LABEL,
    info: OUTCOMES_BCR_INFO,
    valueText,
  };
}

/**
 * Cost-Effectiveness figure for Social Benefits of Adaptation.
 * Unit is USD per person-year of avoided exposure.
 */
export function buildOutcomesCerFigure(
  figures: OutcomesAppraisalFigures | null,
): OutcomesAppraisalFigureCell {
  const valueText = figures == null ? null : formatOrNull(figures.cer, compactUsdFormatter);
  return {
    label: OUTCOMES_CER_LABEL,
    info: OUTCOMES_CER_INFO,
    valueText,
    unit: profileFigureUnit(OUTCOMES_CER_UNIT, valueText),
  };
}

/**
 * Baseline / Adapted / Change CI for Flood Risk Inequality `ChartSection`
 * figures. Country scalars from the concentration endpoint — ADM0 only.
 */
export function buildOutcomesCiMetricCells(figures: {
  baseline: number | null;
  adapted: number | null;
  change: number | null;
}): CiMetricCell[] {
  return [
    {
      id: OUTCOMES_CI_BASELINE_CELL_KEY,
      label: CONCENTRATION_BASELINE_CI_LABEL,
      info: CONCENTRATION_BASELINE_CI_INFO,
      valueText: formatOrNull(figures.baseline, formatConcentrationIndex),
    },
    {
      id: OUTCOMES_CI_ADAPTED_CELL_KEY,
      label: CONCENTRATION_ADAPTED_CI_LABEL,
      info: CONCENTRATION_ADAPTED_CI_INFO,
      valueText: formatOrNull(figures.adapted, formatConcentrationIndex),
    },
    {
      id: OUTCOMES_CI_CHANGE_CELL_KEY,
      label: CONCENTRATION_CI_CHANGE_LABEL,
      info: CONCENTRATION_CI_CHANGE_INFO,
      valueText: formatOrNull(figures.change, formatConcentrationIndex),
    },
  ];
}

/** Em-dash CI trio while the concentration figure fetches. */
export function outcomesCiMetricPendingCells(): CiMetricCell[] {
  return [
    {
      id: OUTCOMES_CI_BASELINE_CELL_KEY,
      label: CONCENTRATION_BASELINE_CI_LABEL,
      info: CONCENTRATION_BASELINE_CI_INFO,
      valueText: null,
    },
    {
      id: OUTCOMES_CI_ADAPTED_CELL_KEY,
      label: CONCENTRATION_ADAPTED_CI_LABEL,
      info: CONCENTRATION_ADAPTED_CI_INFO,
      valueText: null,
    },
    {
      id: OUTCOMES_CI_CHANGE_CELL_KEY,
      label: CONCENTRATION_CI_CHANGE_LABEL,
      info: CONCENTRATION_CI_CHANGE_INFO,
      valueText: null,
    },
  ];
}
