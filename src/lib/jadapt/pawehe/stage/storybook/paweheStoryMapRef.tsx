import { createContext, useContext, type ReactNode } from 'react';

import type { BaseMapRef } from '@/lib/portolano/shared/mapRefTypes';

const PaweheStoryMapRefContext = createContext<BaseMapRef | null>(null);

/** Provides the story host map ref to custom `topLeft` chrome. */
export function PaweheStoryMapRefProvider({
  mapRef,
  children,
}: {
  mapRef: BaseMapRef;
  children: ReactNode;
}) {
  return (
    <PaweheStoryMapRefContext.Provider value={mapRef}>{children}</PaweheStoryMapRefContext.Provider>
  );
}

/**
 * Live map ref from the nearest `PaweheStageStoryHost`.
 * Story-only — product routes pass `mapRef` explicitly into controls.
 */
export function usePaweheStoryMapRef(): BaseMapRef {
  const mapRef = useContext(PaweheStoryMapRefContext);
  if (!mapRef) {
    throw new Error('usePaweheStoryMapRef requires a PaweheStageStoryHost ancestor');
  }
  return mapRef;
}
