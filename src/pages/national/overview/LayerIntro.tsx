import { useLocation } from 'react-router-dom';

import { StagePanel } from '@/lib/mukhda/components/bespoke/stage-dashboard/shell/StagePanelGrid';
import { SurfaceTitle } from '@/lib/mukhda/components/bespoke/typography/SurfaceTitle';
import { TypeText } from '@/lib/mukhda/components/bespoke/typography/TypeText';

import type { NationalLayerId } from '@/pages/national/catalogue/nationalLayers';
import { nationalLayerOverlayHref } from '@/pages/national/session/nationalLayerOverlayHref';
import { NationalLayerResourceLinks } from '@/pages/national/stage/NationalLayerResourceLinks';

type LayerIntroProps = {
  title: string;
  /** Same sentence as the layer card — do not fork overview copy. */
  description: string;
  /** Layer Map / Download target. Indirect impacts is not on Overview. */
  layerId: Exclude<NationalLayerId, 'indirect-impacts'>;
  /** Extra space above when this intro follows another layer block. */
  follow?: boolean;
};

/**
 * Overview layer block chrome: title, card description, Map / Download /
 * Documentation. Description is capped at ~65ch for a readable measure; title
 * and links span the column. Map sets `?drawer=` and selects this id in
 * `?layers=` via `nationalLayerOverlayHref`.
 */
export function LayerIntro({ title, description, layerId, follow = false }: LayerIntroProps) {
  const { pathname, search } = useLocation();
  const mapHref = nationalLayerOverlayHref(pathname, search, layerId);

  return (
    <StagePanel min="100%">
      <div style={follow ? { marginTop: 'var(--muk-size-space-lg)' } : undefined}>
        <SurfaceTitle level="secondary" as="h3">
          {title}
        </SurfaceTitle>
        <TypeText
          as="p"
          step="body"
          emphasis="muted"
          className="mt-(--muk-drawer-title-description-gap) max-w-[65ch]"
        >
          {description}
        </TypeText>
        <div className="mt-(--muk-size-space-xs)">
          <NationalLayerResourceLinks layerId={layerId} mapHref={mapHref} />
        </div>
      </div>
    </StagePanel>
  );
}
