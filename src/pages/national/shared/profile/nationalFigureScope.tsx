import { createContext, useContext, type ReactNode } from 'react';

import { useChartFeatureInteraction } from '@/lib/pawehe/session/useChartFeatureInteraction';

import { NATIONAL_GEOGRAPHY_LAYER_ID } from '@/pages/national/boundaries/useNationalGeography';
import { NATIONAL_SCOPE } from '@/pages/national/catalogue/nationalDrawers';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { profileAdmId } from '@/pages/national/shared/profile/profileAdmId';

/**
 * `stage` — Map Detail: follows the geography pin; ranking can pin the map.
 * `country` — Overview: always Admin 0; ranking is hover-only (no pin).
 * Category / metric / class session writes are shared in both modes.
 */
export type NationalFigureMode = 'stage' | 'country';

const NationalFigureModeContext = createContext<NationalFigureMode>('stage');

/** Pins `useNationalProfilePlace` / ranking window for a figure tree. */
export function NationalFigureScope({
  mode,
  children,
}: {
  mode: NationalFigureMode;
  children: ReactNode;
}) {
  return (
    <NationalFigureModeContext.Provider value={mode}>{children}</NationalFigureModeContext.Provider>
  );
}

export function useNationalFigureMode(): NationalFigureMode {
  return useContext(NationalFigureModeContext);
}

/**
 * Profile place for the mounted figure.
 * Country mode ignores a pin so the overview stays the national total.
 */
export function useNationalProfilePlace(iso3: NationalIso3): {
  pin: string | null;
  admId: string;
} {
  const mode = useNationalFigureMode();
  const { selectedId } = useChartFeatureInteraction(NATIONAL_SCOPE, NATIONAL_GEOGRAPHY_LAYER_ID);
  const pin = mode === 'country' ? null : (selectedId ?? null);
  return { pin, admId: profileAdmId(iso3, pin) };
}
