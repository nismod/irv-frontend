import type { ReactNode } from 'react';

import { cn } from '@/lib/mukhda/utils/shadcn/utils';
import { typeGroupLabelClassName } from '@/lib/mukhda/utils/typography/typeClassName';

/** Centered group-header eyebrow inside a layer card. */
export function ParameterGroupTitle({ children }: { children: ReactNode }) {
  return <p className={cn(typeGroupLabelClassName, 'text-center')}>{children}</p>;
}
