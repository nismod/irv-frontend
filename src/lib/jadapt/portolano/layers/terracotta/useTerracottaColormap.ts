import { useQueries, useQuery } from '@tanstack/react-query';
import { useMemo } from 'react';

import { fetchTerracottaColormap } from '@/lib/portolano/layers/terracotta/fetchTerracottaColormap';
import type { TerracottaColormapStop } from '@/lib/portolano/layers/terracotta/terracottaTypes';

/** Colormap schemes do not change at runtime. */
const TERRACOTTA_COLORMAP_STALE_MS = 24 * 60 * 60 * 1000;

export function terracottaColormapQueryKey(colormapUrl: string, scheme: string) {
  return ['portolano', 'terracotta-colormap', colormapUrl, scheme] as const;
}

function terracottaColormapQuery(colormapUrl: string, scheme: string) {
  return {
    queryKey: terracottaColormapQueryKey(colormapUrl, scheme),
    queryFn: ({ signal }: { signal: AbortSignal }) =>
      fetchTerracottaColormap({ colormapUrl, scheme, signal }),
    staleTime: TERRACOTTA_COLORMAP_STALE_MS,
  };
}

export type UseTerracottaColormapArgs = {
  colormapUrl: string;
  scheme: string;
  /** When false, skip the fetch. Default true. */
  enabled?: boolean;
};

export type UseTerracottaColormapResult = {
  stops: TerracottaColormapStop[] | null;
  error: Error | null;
  isPending: boolean;
};

/**
 * Cached Terracotta `/colormap` fetch for one scheme.
 * Stops stay normalized to `[0, 1]` — stretch with
 * `stretchTerracottaColormapStops` before lookup or a legend.
 */
export function useTerracottaColormap({
  colormapUrl,
  scheme,
  enabled = true,
}: UseTerracottaColormapArgs): UseTerracottaColormapResult {
  const { data, error, isPending } = useQuery({
    ...terracottaColormapQuery(colormapUrl, scheme),
    enabled: enabled && scheme.length > 0,
  });

  return {
    stops: data ?? null,
    error: error instanceof Error ? error : null,
    isPending,
  };
}

export type UseTerracottaColormapsArgs = {
  colormapUrl: string;
  schemes: readonly string[];
};

/**
 * Cached colormap fetch for several schemes. Shares the single-scheme query key
 * so a legend and a tooltip do not double-fetch the same ramp.
 */
export function useTerracottaColormaps({
  colormapUrl,
  schemes,
}: UseTerracottaColormapsArgs): ReadonlyMap<string, TerracottaColormapStop[]> {
  const unique = useMemo(
    () => [...new Set(schemes.filter((scheme) => scheme.length > 0))],
    [schemes],
  );
  const results = useQueries({
    queries: unique.map((scheme) => terracottaColormapQuery(colormapUrl, scheme)),
  });

  const stopsByScheme = new Map<string, TerracottaColormapStop[]>();
  unique.forEach((scheme, index) => {
    const stops = results[index]?.data;
    if (stops) {
      stopsByScheme.set(scheme, stops);
    }
  });
  return stopsByScheme;
}
