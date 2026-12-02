import { forwardRef, type ReactNode } from 'react';

/** Five anchor slots on the transparent split-panel half. */
export type SlotFrameSlots = {
  topLeft?: ReactNode;
  topRight?: ReactNode;
  bottomLeft?: ReactNode;
  bottomRight?: ReactNode;
  center?: ReactNode;
};

/**
 * Transparent split-panel half — five anchored slots over the stage.
 * Anchor wrappers are pointer-events-none; interactive slot content needs
 * pointer-events-auto on its root.
 *
 * Ref targets the root viewport hole (`data-muk-stage-slot-viewport`) for
 * layout / padding measure consumers.
 */
export const SlotFrame = forwardRef<HTMLDivElement, SlotFrameSlots>(function SlotFrame(
  { topLeft, topRight, bottomLeft, bottomRight, center },
  ref,
) {
  return (
    <div ref={ref} className="relative h-full w-full" data-muk-stage-slot-viewport>
      <div className="pointer-events-none absolute inset-0">
        {topLeft ? <div className="absolute top-0 left-0">{topLeft}</div> : null}
        {topRight ? <div className="absolute top-0 right-0">{topRight}</div> : null}
        {bottomLeft ? (
          <div className="absolute bottom-0 left-0 min-w-0 max-w-full">{bottomLeft}</div>
        ) : null}
        {bottomRight ? (
          <div className="absolute right-0 bottom-0 shrink-0">{bottomRight}</div>
        ) : null}
        {center ? (
          <div className="absolute inset-0 flex items-center justify-center">{center}</div>
        ) : null}
      </div>
    </div>
  );
});
