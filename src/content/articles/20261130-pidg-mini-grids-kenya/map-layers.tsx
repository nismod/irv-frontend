import Typography from '@mui/material/Typography';
import { GeoJsonLayer } from 'deck.gl';

import { InteractionGroupConfig, InteractionTarget } from '@/lib/data-map/interactions/types';
import { ViewLayer } from '@/lib/data-map/view-layers';

import { HAZARD_DOMAINS_CONFIG } from '@/config/hazards/domains';
import { hazardViewLayer } from '@/config/hazards/hazard-view-layer';
import { INTERACTION_GROUPS } from '@/config/interaction-groups';

import sites from './sites.json';

/**
 * Figure 1: mini-grid site locations.
 *
 * `sites.json` is a GeoJSON FeatureCollection of Point features (WGS84, [lon, lat]).
 * Expected properties per feature:
 *   - `name`        site name or ID (shown in tooltip)
 *   - `sub_county`  sub-county name (shown in tooltip)
 *   - `county`      county name (optional)
 */
export const MINI_GRID_SITES_GROUP_ID = 'pidg_mini_grid_sites';

interface SiteProperties {
  name?: string;
  sub_county?: string;
  county?: string;
}

function siteTooltip(hover: InteractionTarget) {
  const props = (hover.target as { feature?: { properties?: SiteProperties } })?.feature
    ?.properties;
  if (!props) return null;
  return (
    <>
      <Typography variant="body2">
        <strong>{props.name ?? 'Mini-grid site'}</strong>
      </Typography>
      {props.sub_county ? (
        <Typography variant="body2">
          {props.sub_county}
          {props.county ? `, ${props.county}` : ''}
        </Typography>
      ) : null}
    </>
  );
}

const miniGridSitesLayer: ViewLayer = {
  id: 'pidg_mini_grid_sites',
  interactionGroup: MINI_GRID_SITES_GROUP_ID,
  fn: ({ deckProps }) =>
    new GeoJsonLayer({
      ...deckProps,
      data: sites as any,
      pointType: 'circle',
      getPointRadius: 6,
      pointRadiusUnits: 'pixels',
      getFillColor: [230, 160, 30, 230],
      getLineColor: [90, 60, 0, 255],
      lineWidthMinPixels: 1,
    }),
  renderTooltip: siteTooltip,
};

export const sitesInteractionGroups: InteractionGroupConfig[] = [
  { id: MINI_GRID_SITES_GROUP_ID, type: 'vector', pickingRadius: 8 },
];

export const sitesViewLayers: ViewLayer[] = [miniGridSitesLayer];

/**
 * Figure 3: hazards at an illustrative (hypothetical) site in Turkana.
 * JRC river flooding, 1-in-100-year return period.
 */
export const hazardInteractionGroups: InteractionGroupConfig[] = [INTERACTION_GROUPS.hazards];

export const siteHazardViewLayers: ViewLayer[] = [
  hazardViewLayer('jrc_flood', HAZARD_DOMAINS_CONFIG.jrc_flood.defaults),
];
