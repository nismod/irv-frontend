/**
 * Card header spinner for map-path chrome (geography + fill).
 * Detail panels use StatBlock / ChartSection `busy` for their own queries.
 *
 * Active fill: geography or metrics pending. Other visible cards: metrics only.
 */
export function nationalLayerBusy({
  layerVisible,
  isActiveFill,
  geographyPending,
  metricsPending,
}: {
  layerVisible: boolean;
  isActiveFill: boolean;
  geographyPending: boolean;
  metricsPending: boolean;
}): boolean {
  if (!layerVisible) {
    return false;
  }
  if (isActiveFill) {
    return geographyPending || metricsPending;
  }
  return metricsPending;
}
