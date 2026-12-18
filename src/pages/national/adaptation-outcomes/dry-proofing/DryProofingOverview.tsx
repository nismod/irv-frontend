import { useDryProofingLayerControls } from '@/pages/national/adaptation-outcomes/dry-proofing/dryProofingAtoms';
import { DryProofingControlsPanel } from '@/pages/national/adaptation-outcomes/dry-proofing/DryProofingControlsPanel';
import { OutcomeFiguresBody } from '@/pages/national/adaptation-outcomes/shared/OutcomeFiguresBody';
import { useOutcomesFill } from '@/pages/national/adaptation-outcomes/shared/useOutcomesFill';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { NATIONAL_LAYER_IDS } from '@/pages/national/catalogue/nationalLayers';

/**
 * Overview dry-proofing: one controls tile matching `DryProofingCard`, then
 * the shared chart tree. Same jotai atoms as the drawer.
 */
export function DryProofingOverview({ iso3 }: { iso3: NationalIso3 }) {
  const { unitCost } = useDryProofingLayerControls();
  const fill = useOutcomesFill(iso3, NATIONAL_LAYER_IDS.dryProofing);

  return (
    <OutcomeFiguresBody
      iso3={iso3}
      card={NATIONAL_LAYER_IDS.dryProofing}
      fill={fill}
      scenario={{}}
      unitCost={unitCost}
      controls={<DryProofingControlsPanel />}
    />
  );
}
