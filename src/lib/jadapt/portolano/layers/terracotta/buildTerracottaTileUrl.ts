import type { TerracottaColormapSpec } from '@/lib/portolano/layers/terracotta/terracottaTypes';

export type BuildTerracottaTileUrlArgs = {
  /** Origin + tiles prefix, e.g. `/api/tiles`. Trailing slashes are stripped. */
  baseUrl: string;
  /** Caller-owned dataset path, e.g. `population/2020`. Leading slashes are stripped. */
  datasetPath: string;
  colormap: TerracottaColormapSpec;
};

/**
 * Terracotta XYZ tile template (`{z}/{x}/{y}.png` plus colormap query).
 * This is the Terracotta query contract, not a product catalogue — `baseUrl`
 * and `datasetPath` stay with the caller.
 */
export function buildTerracottaTileUrl({
  baseUrl,
  datasetPath,
  colormap,
}: BuildTerracottaTileUrlArgs): string {
  const params =
    colormap.kind === 'explicit'
      ? new URLSearchParams({ colormap: 'explicit' })
      : new URLSearchParams({
          colormap: colormap.scheme,
          stretch_range: `[${colormap.range[0]},${colormap.range[1]}]`,
        });

  const origin = baseUrl.replace(/\/$/, '');
  const path = datasetPath.replace(/^\//, '');
  return `${origin}/${path}/{z}/{x}/{y}.png?${params.toString()}`;
}
