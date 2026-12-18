import { useDryProofingLayerControls } from '@/pages/national/adaptation-outcomes/dry-proofing/dryProofingAtoms';
import { useFloodProtectionLayerControls } from '@/pages/national/adaptation-outcomes/flood-protection/floodProtectionAtoms';
import { useRelocationLayerControls } from '@/pages/national/adaptation-outcomes/relocation/relocationAtoms';
import type { OutcomesScenarioDims } from '@/pages/national/adaptation-outcomes/shared/fetchOutcomes';
import { OutcomeFiguresBody } from '@/pages/national/adaptation-outcomes/shared/OutcomeFiguresBody';
import type { OutcomesCardId } from '@/pages/national/adaptation-outcomes/shared/outcomesCard';
import { useOutcomesFill } from '@/pages/national/adaptation-outcomes/shared/useOutcomesFill';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { NATIONAL_LAYER_IDS } from '@/pages/national/catalogue/nationalLayers';

type OutcomeDetailPanelProps = {
  iso3: NationalIso3;
  card: OutcomesCardId;
};

/**
 * Opaque-pane body for one Adaptation Outcomes card.
 * Chart tree lives in `OutcomeFiguresBody` (shared with Overview).
 * Pin re-scopes economic/social stacks and BCR / CER figures.
 * Flood Risk Inequality stays country-only.
 */
export function OutcomeDetailPanel({ iso3, card }: OutcomeDetailPanelProps) {
  switch (card) {
    case NATIONAL_LAYER_IDS.dryProofing:
      return <DryProofingDetail iso3={iso3} />;
    case NATIONAL_LAYER_IDS.floodProtection:
      return <FloodProtectionOutcomeDetail iso3={iso3} />;
    case NATIONAL_LAYER_IDS.relocation:
      return <RelocationDetail iso3={iso3} />;
  }
}

function DryProofingDetail({ iso3 }: { iso3: NationalIso3 }) {
  const { unitCost } = useDryProofingLayerControls();
  const fill = useOutcomesFill(iso3, NATIONAL_LAYER_IDS.dryProofing);
  return (
    <OutcomeFiguresBody
      iso3={iso3}
      card={NATIONAL_LAYER_IDS.dryProofing}
      fill={fill}
      scenario={{}}
      unitCost={unitCost}
    />
  );
}

function FloodProtectionOutcomeDetail({ iso3 }: { iso3: NationalIso3 }) {
  const controls = useFloodProtectionLayerControls();
  const fill = useOutcomesFill(iso3, NATIONAL_LAYER_IDS.floodProtection);
  const scenario: OutcomesScenarioDims = {
    urbanisation: controls.urbanisation,
    designFlood: controls.designFlood,
  };
  return (
    <OutcomeFiguresBody
      iso3={iso3}
      card={NATIONAL_LAYER_IDS.floodProtection}
      fill={fill}
      scenario={scenario}
      floodCost={controls.cost}
    />
  );
}

function RelocationDetail({ iso3 }: { iso3: NationalIso3 }) {
  const controls = useRelocationLayerControls();
  const fill = useOutcomesFill(iso3, NATIONAL_LAYER_IDS.relocation);
  const scenario: OutcomesScenarioDims = {
    urbanisation: controls.urbanisation,
  };
  return (
    <OutcomeFiguresBody
      iso3={iso3}
      card={NATIONAL_LAYER_IDS.relocation}
      fill={fill}
      scenario={scenario}
      costMultiplier={controls.costMultiplier}
    />
  );
}
