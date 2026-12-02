import { useQuery } from '@tanstack/react-query';
import { useEffect, useState } from 'react';

import { PlaceSearchControlButton } from '@/lib/mukhda/components/bespoke/stage-dashboard/split-panel/transparent/controls/catalog/PlaceSearchControlButton';
import type { StageCameraFramingProps } from '@/lib/pawehe/controls/stageCameraFraming';
import type { PlaceSearchFn, PlaceSearchHit } from '@/lib/pawehe/geocode/searchPlaces';
import { resolveBoundsCameraCommand } from '@/lib/portolano/camera/boundsCameraPolicy';
import type { CameraFraming } from '@/lib/portolano/camera/cameraCommandTypes';
import { executeCameraCommand } from '@/lib/portolano/camera/executeCameraCommand';
import type { BaseMapRef } from '@/lib/portolano/shared/mapRefTypes';
import type { MapPadding } from '@/lib/portolano/viewport/mapPadding';

const PLACE_SEARCH_DEBOUNCE_MS = 400;
const PLACE_SEARCH_MIN_QUERY_LENGTH = 2;
const PLACE_SEARCH_MAX_ZOOM = 14;
const PLACE_SEARCH_DURATION_MS = 800;

type StagePlaceSearchControlProps = {
  mapRef: BaseMapRef;
  /**
   * Place lookup — inject `searchPlaces` (Nominatim adapter) or a product
   * proxy / mock. The control does not default to a public geocoder.
   */
  search: PlaceSearchFn;
} & StageCameraFramingProps;

function useDebouncedQuery(query: string) {
  const trimmed = query.trim();
  const active = trimmed.length >= PLACE_SEARCH_MIN_QUERY_LENGTH ? trimmed : '';
  const [debouncedQuery, setDebouncedQuery] = useState('');

  // Clear immediately when the query drops below the search threshold.
  if (!active && debouncedQuery !== '') {
    setDebouncedQuery('');
  }

  useEffect(() => {
    if (!active) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      setDebouncedQuery(active);
    }, PLACE_SEARCH_DEBOUNCE_MS);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [active]);

  return active === debouncedQuery ? debouncedQuery : '';
}

function flyToPlace(
  mapRef: BaseMapRef,
  hit: PlaceSearchHit,
  framing: CameraFraming,
  viewportPadding?: MapPadding,
) {
  const map = mapRef.current?.getMap() ?? null;
  if (!map) {
    return;
  }

  executeCameraCommand({
    map,
    framing,
    viewportPadding,
    command: resolveBoundsCameraCommand({
      bounds: hit.bounds,
      center: hit.center,
      maxZoom: PLACE_SEARCH_MAX_ZOOM,
      motion: { kind: 'fixed-duration', durationMs: PLACE_SEARCH_DURATION_MS },
    }),
  });
}

/**
 * Place search for the stage control stack.
 *
 * Requires an injected `search` fn (pass `searchPlaces` or a mock). On select,
 * fits the place with the caller's `StageCameraFramingProps`. Pass framing from
 * `stageCameraFraming` (or the same object `PaweheStage` spreads onto the
 * default control panel). Requires a parent `PaweheProvider`. Typing is
 * debounced before a search runs.
 */
export function StagePlaceSearchControl({
  mapRef,
  search,
  framing,
  viewportPadding,
}: StagePlaceSearchControlProps) {
  const [query, setQuery] = useState('');
  const trimmedQuery = query.trim();
  const debouncedQuery = useDebouncedQuery(query);
  const isDebouncing =
    trimmedQuery.length >= PLACE_SEARCH_MIN_QUERY_LENGTH && trimmedQuery !== debouncedQuery;

  const { data, error, isFetching } = useQuery({
    queryKey: ['pawehe', 'places', debouncedQuery],
    queryFn: ({ signal }) => search(debouncedQuery, signal),
    enabled: debouncedQuery.length >= PLACE_SEARCH_MIN_QUERY_LENGTH,
  });

  const hits = debouncedQuery.length >= PLACE_SEARCH_MIN_QUERY_LENGTH ? (data ?? []) : [];

  return (
    <PlaceSearchControlButton
      query={query}
      onQueryChange={setQuery}
      results={hits.map((hit) => ({ id: hit.id, label: hit.label }))}
      onSelect={(result) => {
        const hit = hits.find((item) => item.id === result.id);
        if (hit) {
          flyToPlace(mapRef, hit, framing, viewportPadding);
        }
      }}
      isLoading={isDebouncing || isFetching}
      error={error ? 'Place search failed.' : undefined}
    />
  );
}
