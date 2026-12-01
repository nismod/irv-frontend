import type { ReactNode } from 'react';

import { CursorTooltipReadout } from '@/lib/mukhda/components/bespoke/tooltip/cursor/CursorTooltipReadout';
import { CursorTooltipSections } from '@/lib/mukhda/components/bespoke/tooltip/cursor/CursorTooltipSections';
import { cursorTooltipViewportBounds } from '@/lib/mukhda/components/bespoke/tooltip/cursor/cursorTooltipViewportBounds';
import { PortaledCursorTooltip } from '@/lib/mukhda/components/bespoke/tooltip/cursor/PortaledCursorTooltip';
import {
  stageHoverGlyphGeometry,
  type StageHoverModule,
} from '@/lib/pawehe/hover/stageHoverModule';
import { visibleHoverModules } from '@/lib/pawehe/hover/visibleHoverModules';
import type { RouteSessionScope } from '@/lib/pawehe/session/routeSessionParamAtoms';
import { useDashboardHover } from '@/lib/pawehe/session/useDashboardHover';

export type StageHoverTooltipProps = {
  /** Dashboard session scope. Pointer comes from that hover snapshot. */
  scope: RouteSessionScope;
  /**
   * Optional place-name card title (chart panel title scale).
   * Omit when the card is only readout rows (e.g. Global multi-layer hover).
   */
  title?: string | null;
  /** Readout rows. `null` / `undefined` entries are dropped. Top layer first. */
  modules?: readonly (StageHoverModule | null | undefined)[];
};

/**
 * One cursor card for the scoped hover.
 *
 * Hidden when there is no pointer, or when there is no title and no modules.
 * A null pointer still highlights — this join only paints the card.
 *
 * Portals via mukhda `PortaledCursorTooltip` so BaseMap `overflow-hidden` and
 * stage chrome (drawer / opaque pane) cannot clip or cover the card. Flip uses
 * the shared visual viewport frame (same as charts) so a small map hole does
 * not force premature flips; the card may overhang the detail panel. Default
 * below/right prefs — charts own above/left in `ChartPlotTooltip`.
 */
export function StageHoverTooltip({
  scope,
  title,
  modules = [],
}: StageHoverTooltipProps): ReactNode {
  const { pointer } = useDashboardHover(scope);
  const visible = visibleHoverModules(modules);
  const cardTitle = title || undefined;

  if (!pointer || (!cardTitle && visible.length === 0)) {
    return null;
  }

  return (
    <PortaledCursorTooltip position={pointer} getClientBounds={cursorTooltipViewportBounds}>
      <CursorTooltipSections
        title={cardTitle}
        sections={visible.map((module) => ({
          key: module.key,
          content: (
            <CursorTooltipReadout
              title={module.title}
              swatch={
                module.glyph
                  ? {
                      color: module.glyph.color,
                      geometry: stageHoverGlyphGeometry(module.glyph.kind),
                    }
                  : undefined
              }
              value={module.value}
              valueSuffix={module.valueSuffix}
              caption={module.caption}
              rows={module.rows}
            />
          ),
        }))}
      />
    </PortaledCursorTooltip>
  );
}
