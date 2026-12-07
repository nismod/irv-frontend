type LumaTaggedGl = {
  luma?: { device?: { destroy: () => void } };
};

type MapWithInterleavedDeck = {
  painter?: { context?: { gl?: LumaTaggedGl } };
  __deck?: { finalize: () => void } | null;
};

/**
 * Interleaved `MapLibreOverlay.onAdd` always constructs `new Deck({ gl })`.
 * luma 9.4 throws if that WebGL context already has a Device (React remount
 * of the control on a live map, leftover after finalize). Drop the stale
 * deck and Device so the next attach can succeed.
 */
export function releaseStaleInterleavedDevice(map: unknown): void {
  if (map == null || typeof map !== 'object') {
    return;
  }
  const withDeck = map as MapWithInterleavedDeck;
  if (withDeck.__deck) {
    withDeck.__deck.finalize();
    withDeck.__deck = null;
  }

  const device = withDeck.painter?.context?.gl?.luma?.device;
  if (device) {
    device.destroy();
  }
}
