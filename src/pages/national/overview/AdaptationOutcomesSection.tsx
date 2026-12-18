import { StagePanelGrid } from '@/lib/mukhda/components/bespoke/stage-dashboard/shell/StagePanelGrid';

import {
  DRY_PROOFING_DESCRIPTION,
  DRY_PROOFING_TITLE,
} from '@/pages/national/adaptation-outcomes/dry-proofing/dryProofingCopy';
import { DryProofingOverview } from '@/pages/national/adaptation-outcomes/dry-proofing/DryProofingOverview';
import {
  FLOOD_PROTECTION_DESCRIPTION,
  FLOOD_PROTECTION_TITLE,
} from '@/pages/national/adaptation-outcomes/flood-protection/floodProtectionCopy';
import { FloodProtectionOverview } from '@/pages/national/adaptation-outcomes/flood-protection/FloodProtectionOverview';
import {
  RELOCATION_DESCRIPTION,
  RELOCATION_TITLE,
} from '@/pages/national/adaptation-outcomes/relocation/relocationCopy';
import { RelocationOverview } from '@/pages/national/adaptation-outcomes/relocation/RelocationOverview';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { NATIONAL_LAYER_IDS } from '@/pages/national/catalogue/nationalLayers';
import { LayerIntro } from '@/pages/national/overview/LayerIntro';

/**
 * Adaptation Outcomes country briefing.
 * Each scenario Overview mounts one controls tile matching its Map card
 * (scenario knobs + shared metric/appraisal atoms), then the shared chart
 * tree (Overview + Top 10 ranking).
 */
export function AdaptationOutcomesSection({ iso3 }: { iso3: NationalIso3 }) {
  return (
    <StagePanelGrid>
      <LayerIntro
        title={DRY_PROOFING_TITLE}
        description={DRY_PROOFING_DESCRIPTION}
        layerId={NATIONAL_LAYER_IDS.dryProofing}
      />
      <DryProofingOverview iso3={iso3} />
      <LayerIntro
        follow
        title={FLOOD_PROTECTION_TITLE}
        description={FLOOD_PROTECTION_DESCRIPTION}
        layerId={NATIONAL_LAYER_IDS.floodProtection}
      />
      <FloodProtectionOverview iso3={iso3} />
      <LayerIntro
        follow
        title={RELOCATION_TITLE}
        description={RELOCATION_DESCRIPTION}
        layerId={NATIONAL_LAYER_IDS.relocation}
      />
      <RelocationOverview iso3={iso3} />
    </StagePanelGrid>
  );
}
