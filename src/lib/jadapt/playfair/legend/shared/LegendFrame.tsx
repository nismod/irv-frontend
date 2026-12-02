import {
  Children,
  cloneElement,
  isValidElement,
  useId,
  type ReactElement,
  type ReactNode,
} from 'react';

import { cn } from '@/lib/mukhda/utils/shadcn/utils';

type LegendFrameProps = {
  header?: ReactNode;
  children: ReactNode;
  className?: string;
};

function injectLegendHeaderId(
  header: ReactNode,
  fallbackId: string,
): { header: ReactNode; labelId: string | undefined } {
  if (!header) {
    return { header: undefined, labelId: undefined };
  }

  if (isValidElement<{ id?: string }>(header)) {
    const labelId = header.props.id ?? fallbackId;
    return {
      header:
        header.props.id != null
          ? header
          : cloneElement(header as ReactElement<{ id?: string }>, { id: labelId }),
      labelId,
    };
  }

  const childArray = Children.toArray(header);
  if (childArray.length === 1 && isValidElement<{ id?: string }>(childArray[0])) {
    const onlyChild = childArray[0];
    const labelId = onlyChild.props.id ?? fallbackId;
    return {
      header: onlyChild.props.id != null ? onlyChild : cloneElement(onlyChild, { id: labelId }),
      labelId,
    };
  }

  return { header, labelId: undefined };
}

/** Vertical stack for optional legend header and encoding body. Pass LegendTitle in header for info tooltips. */
export function LegendFrame({ header, children, className }: LegendFrameProps) {
  const fallbackId = useId();
  const { header: resolvedHeader, labelId } = injectLegendHeaderId(header, fallbackId);

  return (
    <div
      className={cn('flex flex-col gap-1', className)}
      role={labelId ? 'group' : undefined}
      aria-labelledby={labelId}
    >
      {resolvedHeader}
      {children}
    </div>
  );
}
