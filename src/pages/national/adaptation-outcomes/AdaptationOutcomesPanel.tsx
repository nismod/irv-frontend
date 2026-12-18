import { DrawerSection } from '@/lib/mukhda/components/bespoke/stage-dashboard/sidebar/drawer/DrawerSection';

import {
  ADAPTATION_SCENARIOS_DESCRIPTION,
  ADAPTATION_SCENARIOS_SECTION_TITLE,
} from '@/pages/national/adaptation-outcomes/AdaptationOutcomesPanelCopy';
import { DryProofingCard } from '@/pages/national/adaptation-outcomes/dry-proofing/DryProofingCard';
import { FloodProtectionCard } from '@/pages/national/adaptation-outcomes/flood-protection/FloodProtectionCard';
import { RelocationCard } from '@/pages/national/adaptation-outcomes/relocation/RelocationCard';
import { NATIONAL_LAYER_IDS } from '@/pages/national/catalogue/nationalLayers';
import {
  nationalLayerCardChrome,
  type NationalStageCardChrome,
} from '@/pages/national/stage/nationalStageLayers';

/**
 * Adaptation Outcomes layer cards in one named section.
 * Opening a card marks that layer visible. Only one Outcomes layer can be on.
 * Metric and appraisal session is drawer-wide; intervention knobs stay on the card.
 */
export function AdaptationOutcomesPanel({ chrome }: { chrome: NationalStageCardChrome }) {
  const dryProofing = nationalLayerCardChrome(chrome, NATIONAL_LAYER_IDS.dryProofing);
  const floodProtection = nationalLayerCardChrome(chrome, NATIONAL_LAYER_IDS.floodProtection);
  const relocation = nationalLayerCardChrome(chrome, NATIONAL_LAYER_IDS.relocation);
  return (
    <DrawerSection
      title={ADAPTATION_SCENARIOS_SECTION_TITLE}
      description={ADAPTATION_SCENARIOS_DESCRIPTION}
    >
      <DryProofingCard
        legend={dryProofing.legend}
        busy={dryProofing.busy}
        error={dryProofing.error}
      />
      <FloodProtectionCard
        legend={floodProtection.legend}
        busy={floodProtection.busy}
        error={floodProtection.error}
      />
      <RelocationCard legend={relocation.legend} busy={relocation.busy} error={relocation.error} />
    </DrawerSection>
  );
}
