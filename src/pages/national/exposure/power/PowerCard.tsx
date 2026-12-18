import type { ReactNode } from 'react';

import { NetworkLengthCard } from '@/pages/national/exposure/network/NetworkLengthCard';
import { POWER_DESCRIPTION, POWER_TITLE } from '@/pages/national/exposure/power/powerCopy';

export function PowerCard({
  legend,
  busy,
  error,
}: {
  legend?: ReactNode;
  busy?: boolean;
  error?: boolean;
}) {
  return (
    <NetworkLengthCard
      card="power"
      title={POWER_TITLE}
      description={POWER_DESCRIPTION}
      legend={legend}
      busy={busy}
      error={error}
    />
  );
}
