import { VisibilityCard } from '@/lib/mukhda/components/bespoke/card/expandable/VisibilityCard';

import {
  INDIRECT_IMPACTS_DESCRIPTION,
  INDIRECT_IMPACTS_TITLE,
} from '@/pages/national/risk/infrastructure-network/indirectImpactsCopy';

/**
 * Placeholder layer card — sidebar spec leaves Indirect Impacts blank / coming soon
 * until linked data and controls are defined.
 */
export function IndirectImpactsCard() {
  return (
    <VisibilityCard
      visible={false}
      onVisibleChange={() => {}}
      title={INDIRECT_IMPACTS_TITLE}
      description={INDIRECT_IMPACTS_DESCRIPTION}
      disabled
    />
  );
}
