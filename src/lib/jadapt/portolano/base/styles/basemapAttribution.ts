/** Credit entry returned from basemap resolve — presentation lives outside portolano. */
export type BasemapAttribution = {
  label: string;
  url: string;
  /** Full credit text — shown as link title when label is abbreviated. */
  detail?: string;
};
