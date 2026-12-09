import {
  DEMOGRAPHIC_SEX_COLOR,
  type DemographicSex,
} from '@/pages/national/shared/controls/demographicGroups';

function isDemographicSex(id: string): id is DemographicSex {
  return id === 'female' || id === 'male';
}

type WithOptionalColor = { id: string; color?: string };

/**
 * Attach Sex peer fills so Share/Compare and the doughnut keep Female =
 * yellow and Male = purple (not Age paint-order indices).
 */
export function withDemographicSexColors<T extends WithOptionalColor>(rows: readonly T[]): T[] {
  return rows.map((row) =>
    isDemographicSex(row.id) ? { ...row, color: DEMOGRAPHIC_SEX_COLOR[row.id] } : row,
  );
}
