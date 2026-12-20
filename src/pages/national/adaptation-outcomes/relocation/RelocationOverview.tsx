import { useRelocationLayerControls } from '@/pages/national/adaptation-outcomes/relocation/relocationAtoms';
import { RelocationControlsPanel } from '@/pages/national/adaptation-outcomes/relocation/RelocationControlsPanel';
import { OutcomeFiguresBody } from '@/pages/national/adaptation-outcomes/shared/OutcomeFiguresBody';
import { useOutcomesFill } from '@/pages/national/adaptation-outcomes/shared/useOutcomesFill';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { NATIONAL_LAYER_IDS } from '@/pages/national/catalogue/nationalLayers';

/**
 * Overview relocation: one controls tile matching `RelocationCard`, then the
 * shared chart tree. Same jotai atoms as the drawer.
 */
export function RelocationOverview({ iso3 }: { iso3: NationalIso3 }) {
  const { urbanisation, costMultiplier } = useRelocationLayerControls();
  const fill = useOutcomesFill(iso3, NATIONAL_LAYER_IDS.relocation);

  return (
    <OutcomeFiguresBody
      iso3={iso3}
      card={NATIONAL_LAYER_IDS.relocation}
      fill={fill}
      scenario={{ urbanisation }}
      costMultiplier={costMultiplier}
      controls={<RelocationControlsPanel />}
    />
  );
}
