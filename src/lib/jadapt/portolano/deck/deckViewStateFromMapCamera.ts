/** Map camera fields deck's interleaved picker actually uses. */
export type DeckMapViewState = {
  longitude: number;
  latitude: number;
  zoom: number;
  bearing: number;
  pitch: number;
  padding: { top: number; bottom: number; left: number; right: number };
  repeat: boolean;
};

/**
 * Same view state `@deck.gl/maplibre` copies on map `move`.
 * Longitude is wrapped into [-180, 180] — deck does this because MapLibre
 * can report values outside that range near the antimeridian.
 */
export function deckViewStateFromMapCamera(input: {
  lng: number;
  lat: number;
  zoom: number;
  bearing: number;
  pitch: number;
  padding: DeckMapViewState['padding'];
  repeat: boolean;
}): DeckMapViewState {
  return {
    longitude: ((input.lng + 540) % 360) - 180,
    latitude: input.lat,
    zoom: input.zoom,
    bearing: input.bearing,
    pitch: input.pitch,
    padding: input.padding,
    repeat: input.repeat,
  };
}
