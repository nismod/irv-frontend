import { useRiverNetworkContextLayerControls } from '@/pages/national/adaptation-potential/river-network-context/riverNetworkContextAtoms';
import { RiverNetworkContextFields } from '@/pages/national/adaptation-potential/river-network-context/RiverNetworkContextFields';
import { OverviewFigureControls } from '@/pages/national/overview/OverviewFigureControls';

/**
 * Overview River Network Context controls (urbanisation class). Same jotai atom
 * as `RiverNetworkContextCard` so Map and Overview stay in sync. Rendered as
 * the first mosaic tile via `FloodFiguresBody` `controls`.
 */
export function RiverNetworkContextControlsPanel() {
  const { urbanisation, setUrbanisation } = useRiverNetworkContextLayerControls();

  return (
    <OverviewFigureControls ariaLabel="River network context display controls">
      <RiverNetworkContextFields
        urbanisation={urbanisation}
        onUrbanisationChange={setUrbanisation}
      />
    </OverviewFigureControls>
  );
}
