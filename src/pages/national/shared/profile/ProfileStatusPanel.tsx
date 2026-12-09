import type { ReactNode } from 'react';

import { ForegroundPanel } from '@/lib/mukhda/components/bespoke/foreground-panel/ForegroundPanel';
import { TypeText } from '@/lib/mukhda/components/bespoke/typography/TypeText';

/** Muted status body inside a ForegroundPanel — empty / error profile states. */
export function ProfileStatusPanel({ title, children }: { title: string; children: ReactNode }) {
  return (
    <ForegroundPanel aria-label={title}>
      <TypeText as="p" step="body" emphasis="muted">
        {children}
      </TypeText>
    </ForegroundPanel>
  );
}
