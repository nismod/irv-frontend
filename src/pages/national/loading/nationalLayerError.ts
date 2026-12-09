/**
 * Card header settled-failure mark for map-path chrome — peer of `nationalLayerBusy`.
 * Detail panels use StatBlock / ChartSection `error` for their own queries.
 *
 * Active fill: geography or metrics failed. Other visible cards: metrics only.
 */
export function nationalLayerError({
  layerVisible,
  isActiveFill,
  geographyError,
  metricsError,
}: {
  layerVisible: boolean;
  isActiveFill: boolean;
  geographyError: boolean;
  metricsError: boolean;
}): boolean {
  if (!layerVisible) {
    return false;
  }
  if (isActiveFill) {
    return geographyError || metricsError;
  }
  return metricsError;
}
