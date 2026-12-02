import { useCallback, useLayoutEffect, type ReactNode, type Ref } from 'react';
import { usePanelRef } from 'react-resizable-panels';

import {
  hasOpaquePaneContent,
  OpaquePaneShell,
} from '@/lib/mukhda/components/bespoke/stage-dashboard/split-panel/opaque/OpaquePaneShell';
import { shouldPersistOpaquePaneSize } from '@/lib/mukhda/components/bespoke/stage-dashboard/split-panel/shouldPersistOpaquePaneSize';
import {
  DEFAULT_OPAQUE_HEIGHT_PX,
  DEFAULT_OPAQUE_WIDTH_PX,
  resolveOpaqueDragMinPx,
  SPLIT_PANEL_GROUP_ID,
  SPLIT_PANEL_OPAQUE_ID,
  SPLIT_PANEL_TRANSPARENT_ID,
  type SplitPanelPlacement,
} from '@/lib/mukhda/components/bespoke/stage-dashboard/split-panel/splitPanelDefaults';
import {
  SlotFrame,
  type SlotFrameSlots,
} from '@/lib/mukhda/components/bespoke/stage-dashboard/split-panel/transparent/SlotFrame';
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from '@/lib/mukhda/components/shadcn/resizable';
import {
  MUK_STAGE_SPLIT_OPAQUE_MIN_HEIGHT_PX,
  MUK_STAGE_SPLIT_OPAQUE_MIN_WIDTH_PX,
} from '@/lib/mukhda/styles/stageDimensions';
import { cn } from '@/lib/mukhda/utils/shadcn/utils';

export type SplitPanelProps = SlotFrameSlots & {
  /** Opaque pane body — when omitted or closed, only SlotFrame renders. */
  opaque?: ReactNode;
  /** Title block above the pane scroll. Mounts the pane when `opaque` is omitted. */
  opaqueHeader?: ReactNode;
  opaqueOpen?: boolean;
  /** Which edge hosts the opaque pane. */
  placement?: SplitPanelPlacement;
  opaqueWidthPx?: number;
  /**
   * Drag floor for the right-edge pane. Default is the catalogue 490.
   * Pass a lower value when the route seeds a narrower pane.
   */
  opaqueMinWidthPx?: number;
  onOpaqueWidthChange?: (widthPx: number) => void;
  opaqueHeightPx?: number;
  onOpaqueHeightChange?: (heightPx: number) => void;
  /** Ref to the SlotFrame viewport hole for layout / padding measure. */
  slotViewportRef?: Ref<HTMLDivElement | null>;
  /**
   * True while the sibling drawer width is transitioning.
   * Blocks persist so a mid-transition group width cannot be stored.
   */
  animate?: boolean;
  className?: string;
};

/**
 * Splits the chrome area beside the sidebar into SlotFrame and an optional
 * opaque scroll pane. Controlled only — callers supply slots, open state, and
 * which edge hosts the pane. Pass the pane body and optional header; this
 * shell wraps them. An empty fragment mounts an empty pane. A header alone
 * also mounts the pane. Omit both to leave the slot empty.
 * Stored pane pixels persist only from a finished handle drag (`onLayoutChanged`
 * fires on pointer up), not on every move and not when the group redistributes
 * (drawer close). Pass `animate` while the drawer width transitions so those
 * ticks cannot be stored.
 */
export function SplitPanel({
  opaque,
  opaqueHeader,
  opaqueOpen = false,
  placement = 'right',
  opaqueWidthPx,
  opaqueMinWidthPx,
  onOpaqueWidthChange,
  opaqueHeightPx,
  onOpaqueHeightChange,
  slotViewportRef,
  animate = false,
  className,
  ...slotProps
}: SplitPanelProps) {
  const opaquePanelRef = usePanelRef();
  const showOpaquePane = opaqueOpen && hasOpaquePaneContent(opaque, opaqueHeader);
  const sidePlacement = placement === 'right';
  const requestedSizePx = sidePlacement
    ? (opaqueWidthPx ?? DEFAULT_OPAQUE_WIDTH_PX)
    : (opaqueHeightPx ?? DEFAULT_OPAQUE_HEIGHT_PX);
  const catalogueMinPx = sidePlacement
    ? (opaqueMinWidthPx ?? MUK_STAGE_SPLIT_OPAQUE_MIN_WIDTH_PX)
    : MUK_STAGE_SPLIT_OPAQUE_MIN_HEIGHT_PX;
  const minSizePx = resolveOpaqueDragMinPx(requestedSizePx, catalogueMinPx);
  const onOpaqueSizeChange = sidePlacement ? onOpaqueWidthChange : onOpaqueHeightChange;
  const opaqueSizePx = sidePlacement ? opaqueWidthPx : opaqueHeightPx;

  useLayoutEffect(() => {
    if (!showOpaquePane) {
      return;
    }

    opaquePanelRef.current?.resize(requestedSizePx);
  }, [opaquePanelRef, requestedSizePx, showOpaquePane]);

  const handleLayoutChanged = useCallback(
    (_layout: unknown, meta: { isUserInteraction: boolean }) => {
      if (
        !shouldPersistOpaquePaneSize({
          isUserInteraction: meta.isUserInteraction,
          animate,
        }) ||
        !onOpaqueSizeChange
      ) {
        return;
      }

      const panelSizePx = opaquePanelRef.current?.getSize().inPixels;

      if (panelSizePx === undefined) {
        return;
      }

      const nextSizePx = Math.max(Math.round(panelSizePx), minSizePx);

      if (nextSizePx === opaqueSizePx) {
        return;
      }

      onOpaqueSizeChange(nextSizePx);
    },
    [animate, minSizePx, onOpaqueSizeChange, opaquePanelRef, opaqueSizePx],
  );

  const transparentRegion = <SlotFrame ref={slotViewportRef} {...slotProps} />;

  return (
    <div className={cn('relative z-10 flex min-h-0 flex-1 overflow-hidden', className)}>
      <div className="pointer-events-none absolute inset-0">
        {showOpaquePane ? (
          <ResizablePanelGroup
            key={placement}
            id={SPLIT_PANEL_GROUP_ID}
            orientation={sidePlacement ? 'horizontal' : 'vertical'}
            onLayoutChanged={handleLayoutChanged}
            className="h-full w-full"
          >
            <ResizablePanel
              id={SPLIT_PANEL_TRANSPARENT_ID}
              groupResizeBehavior="preserve-relative-size"
            >
              {transparentRegion}
            </ResizablePanel>
            <ResizableHandle withHandle className="pointer-events-auto bg-muted" />
            <ResizablePanel
              id={SPLIT_PANEL_OPAQUE_ID}
              panelRef={opaquePanelRef}
              className="h-full min-h-0 w-full min-w-0"
              defaultSize={requestedSizePx}
              minSize={minSizePx}
              groupResizeBehavior="preserve-pixel-size"
            >
              <OpaquePaneShell header={opaqueHeader}>{opaque}</OpaquePaneShell>
            </ResizablePanel>
          </ResizablePanelGroup>
        ) : (
          transparentRegion
        )}
      </div>
    </div>
  );
}
