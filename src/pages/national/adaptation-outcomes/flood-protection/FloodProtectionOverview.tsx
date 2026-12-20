import { useFloodProtectionLayerControls } from '@/pages/national/adaptation-outcomes/flood-protection/floodProtectionAtoms';
import { FloodProtectionControlsPanel } from '@/pages/national/adaptation-outcomes/flood-protection/FloodProtectionControlsPanel';
import { OutcomeFiguresBody } from '@/pages/national/adaptation-outcomes/shared/OutcomeFiguresBody';
import { useOutcomesFill } from '@/pages/national/adaptation-outcomes/shared/useOutcomesFill';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { NATIONAL_LAYER_IDS } from '@/pages/national/catalogue/nationalLayers';

/**
 * Overview flood-protection: one controls tile matching `FloodProtectionCard`,
 * then the shared chart tree. Same jotai atoms as the drawer.
 */
export function FloodProtectionOverview({ iso3 }: { iso3: NationalIso3 }) {
  const { urbanisation, designFlood, cost } = useFloodProtectionLayerControls();
  const fill = useOutcomesFill(iso3, NATIONAL_LAYER_IDS.floodProtection);

  return (
    <OutcomeFiguresBody
      iso3={iso3}
      card={NATIONAL_LAYER_IDS.floodProtection}
      fill={fill}
      scenario={{ urbanisation, designFlood }}
      floodCost={cost}
      controls={<FloodProtectionControlsPanel />}
    />
  );
}
