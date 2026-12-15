import type { UrbanisationThreshold } from '@/pages/national/adaptation-outcomes/urbanisation-threshold/urbanisationThreshold';

/** DUC codes for concentration-curve and scenario keys. */
export const URBANISATION_THRESHOLD_CODE: Record<UrbanisationThreshold, string> = {
  remote_area: '11',
  low_density_rural: '12',
  rural_settlement: '13',
  suburban_area: '21',
  semi_dense_urban_area: '22',
  dense_urban: '23',
  urban_centre: '30',
};
