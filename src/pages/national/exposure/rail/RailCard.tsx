import type { ReactNode } from 'react';

import { NetworkLengthCard } from '@/pages/national/exposure/network/NetworkLengthCard';
import { RAIL_DESCRIPTION, RAIL_TITLE } from '@/pages/national/exposure/rail/railCopy';

export function RailCard({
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
      card="rail"
      title={RAIL_TITLE}
      description={RAIL_DESCRIPTION}
      legend={legend}
      busy={busy}
      error={error}
    />
  );
}
