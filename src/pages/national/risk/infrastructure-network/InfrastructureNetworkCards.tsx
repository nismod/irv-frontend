import type { ReactNode } from 'react';

import { DirectDamageCard } from '@/pages/national/risk/infrastructure-network/DirectDamageCard';
import { IndirectImpactsCard } from '@/pages/national/risk/infrastructure-network/IndirectImpactsCard';

/**
 * Direct Damage and Indirect Impacts share one infrastructure type.
 * Session lives in `infrastructureNetworkRiskAtoms`.
 */
export function InfrastructureNetworkCards({
  directDamageLegend,
  directDamageBusy,
  directDamageError,
}: {
  directDamageLegend?: ReactNode;
  directDamageBusy?: boolean;
  directDamageError?: boolean;
}) {
  return (
    <>
      <DirectDamageCard
        legend={directDamageLegend}
        busy={directDamageBusy}
        error={directDamageError}
      />
      <IndirectImpactsCard />
    </>
  );
}
