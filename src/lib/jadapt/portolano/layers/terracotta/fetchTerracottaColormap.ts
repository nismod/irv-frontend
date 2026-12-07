import type { TerracottaColormapStop } from '@/lib/portolano/layers/terracotta/terracottaTypes';

type TerracottaColormapResponse = {
  colormap: TerracottaColormapStop[];
};

/** Terracotta `/colormap` returns stops normalized to `[0, 1]`. */
const NORMALIZED_STRETCH_RANGE = '[0,1]';

function parseColormapResponse(payload: unknown): TerracottaColormapStop[] {
  if (payload == null || typeof payload !== 'object') {
    throw new Error('Terracotta colormap response is not an object');
  }

  const colormap = (payload as TerracottaColormapResponse).colormap;
  if (!Array.isArray(colormap) || colormap.length === 0) {
    throw new Error('Terracotta colormap response is missing stops');
  }

  return colormap;
}

export type FetchTerracottaColormapArgs = {
  /** Same-origin or absolute colormap endpoint, e.g. `/api/colormap`. */
  colormapUrl: string;
  scheme: string;
  signal?: AbortSignal;
};

/**
 * Fetches Terracotta colormap stops.
 * The colormap API always uses `stretch_range=[0,1]` — returned `value`s are
 * normalized. Stretch to data units with `stretchTerracottaColormapStops`
 * before lookup or a later legend.
 */
export async function fetchTerracottaColormap({
  colormapUrl,
  scheme,
  signal,
}: FetchTerracottaColormapArgs): Promise<TerracottaColormapStop[]> {
  const params = new URLSearchParams({
    colormap: scheme,
    stretch_range: NORMALIZED_STRETCH_RANGE,
  });

  const response = await fetch(`${colormapUrl}?${params.toString()}`, {
    signal,
  });

  if (!response.ok) {
    throw new Error(`Terracotta colormap request failed (${response.status})`);
  }

  const payload: unknown = await response.json();
  return parseColormapResponse(payload);
}
