import { useAtomValue, useSetAtom } from 'jotai';
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';

import { DrawerHeader } from '@/lib/mukhda/components/bespoke/stage-dashboard/sidebar/drawer/DrawerHeader';
import { DrawerPanel } from '@/lib/mukhda/components/bespoke/stage-dashboard/sidebar/drawer/DrawerPanel';
import { OpaquePaneHeader } from '@/lib/mukhda/components/bespoke/stage-dashboard/split-panel/opaque/OpaquePaneHeader';
import {
  choroplethHoverModule,
  choroplethHoverTitle,
  StageChoroplethLayer,
  StageChoroplethLegend,
  StageSelectionCallout,
  useStageChoropleth,
} from '@/lib/pawehe/choropleth/StageChoropleth';
import { useChoroplethReadiness } from '@/lib/pawehe/choropleth/useChoroplethReadiness';
import { searchPlaces } from '@/lib/pawehe/geocode/searchPlaces';
import { StageHoverTooltip } from '@/lib/pawehe/hover/StageHoverTooltip';
import { clearDashboardCameraAtom } from '@/lib/pawehe/session/dashboardCameraAtoms';
import { clearDashboardHoverAtom } from '@/lib/pawehe/session/dashboardHoverAtoms';
import { clearDashboardSelectionAtom } from '@/lib/pawehe/session/dashboardSelectionAtoms';
import {
  seedPaweheStore,
  usePaweheStore,
  useRouteSessionParam,
} from '@/lib/pawehe/session/routeSessionParamAtoms';
import { useDashboardSelection } from '@/lib/pawehe/session/useDashboardSelection';
import { PaweheStage } from '@/lib/pawehe/stage/PaweheStage';
import { resolveMapCursor } from '@/lib/portolano/interaction/resolveMapCursor';
import type { NullableMapRef } from '@/lib/portolano/shared/mapRefTypes';

import { AdaptationOutcomesPanel } from '@/pages/national/adaptation-outcomes/AdaptationOutcomesPanel';
import { ADAPTATION_OUTCOMES_DRAWER_DESCRIPTION } from '@/pages/national/adaptation-outcomes/AdaptationOutcomesPanelCopy';
import { AdaptationPotentialPanel } from '@/pages/national/adaptation-potential/AdaptationPotentialPanel';
import { ADAPTATION_POTENTIAL_DRAWER_DESCRIPTION } from '@/pages/national/adaptation-potential/AdaptationPotentialPanelCopy';
import {
  nationalAdminRowId,
  nationalAdminRowName,
  nationalAdminRowValue,
  nationalFeatureAdmId,
  type NationalAdminRow,
} from '@/pages/national/boundaries/fetchBoundaries';
import { NATIONAL_GEOBOUNDARIES_ATTRIBUTIONS } from '@/pages/national/boundaries/nationalMapAttribution';
import {
  NATIONAL_GEOGRAPHY_LAYER_ID,
  useNationalGeography,
} from '@/pages/national/boundaries/useNationalGeography';
import { useNationalAdminLevel } from '@/pages/national/catalogue/nationalAdminLevel';
import {
  NATIONAL_SCOPE,
  NATIONAL_SCROLL_DRAWERS,
  nationalDrawerLabels,
  nationalDrawerParam,
  nationalOverlayDescriptions,
  type NationalDrawerId,
} from '@/pages/national/catalogue/nationalDrawers';
import {
  NATIONAL_ISO3_FOCUS,
  NATIONAL_ISO3_LABELS,
  NATIONAL_MAX_ZOOM,
  NATIONAL_MIN_ZOOM,
  NATIONAL_OPENING_MIN_ZOOM,
  type NationalIso3,
} from '@/pages/national/catalogue/nationalIso3';
import {
  nationalLayersParam,
  resolveNationalActiveLayer,
} from '@/pages/national/catalogue/nationalLayers';
import { ExposurePanel } from '@/pages/national/exposure/ExposurePanel';
import { EXPOSURE_DRAWER_DESCRIPTION } from '@/pages/national/exposure/ExposurePanelCopy';
import { HazardPanel } from '@/pages/national/hazard/HazardPanel';
import { HAZARD_DRAWER_DESCRIPTION } from '@/pages/national/hazard/HazardPanelCopy';
import { nationalLayerBusy } from '@/pages/national/loading/nationalLayerBusy';
import { nationalLayerError } from '@/pages/national/loading/nationalLayerError';
import {
  isNationalQueryPending,
  nationalQueryPendingFromResult,
} from '@/pages/national/loading/nationalQueryPending';
import { NationalOverview } from '@/pages/national/overview/NationalOverview';
import { RiskPanel } from '@/pages/national/risk/RiskPanel';
import { RISK_DRAWER_DESCRIPTION } from '@/pages/national/risk/RiskPanelCopy';
import { nationalLastIso3Atom } from '@/pages/national/session/nationalLastIso3Atom';
import {
  NATIONAL_SESSION_PARAMS,
  nationalMountSeeds,
  type NationalSearchParams,
} from '@/pages/national/session/nationalSessionSeed';
import { resolveNationalChoroplethMapReadout } from '@/pages/national/shared/series/nationalChoroplethMapReadout';
import { nationalChoroplethLegendTitle } from '@/pages/national/shared/series/nationalFillValueDisplay';
import { NationalGeographyFields } from '@/pages/national/stage/NationalGeographyFields';
import { NATIONAL_LAYER_LABELS } from '@/pages/national/stage/nationalLayerLabels';
import { nationalRailGroups } from '@/pages/national/stage/nationalRail';
import {
  NATIONAL_STAGE_LAYERS,
  nationalStageLayerById,
  useNationalStageFills,
  type NationalStageCardChrome,
} from '@/pages/national/stage/nationalStageLayers';
import { VulnerabilityPanel } from '@/pages/national/vulnerability/VulnerabilityPanel';
import { VULNERABILITY_DRAWER_DESCRIPTION } from '@/pages/national/vulnerability/VulnerabilityPanelCopy';

type NationalStageProps = {
  iso3: NationalIso3;
  /** Request query. `drawer`, `layers`, and `admin` seed the first paint. */
  initialSearch: NationalSearchParams;
};

/**
 * National metrics chrome.
 * `iso3` comes from the page path — session does not own the country.
 * One dashboard camera. Country change discards it and fits the current hole.
 * Present query keys hydrate the app store before the first child read so a
 * map drawer does not paint Overview. Seeding runs in layout effect — never
 * during render — so URL sync is not updated while this component renders.
 */
export function NationalStage({ iso3, initialSearch }: NationalStageProps) {
  const store = usePaweheStore();
  const [ready, setReady] = useState(() => nationalMountSeeds(initialSearch) == null);
  const didHydrate = useRef(false);

  useLayoutEffect(() => {
    if (didHydrate.current) {
      return;
    }
    didHydrate.current = true;
    const seeds = nationalMountSeeds(initialSearch);
    if (!seeds) {
      return;
    }
    seedPaweheStore(store, seeds);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-shot mount gate after store seed
    setReady(true);
  }, [initialSearch, store]);

  if (!ready) {
    return null;
  }

  return <NationalStageView iso3={iso3} />;
}

function NationalStageView({ iso3 }: { iso3: NationalIso3 }) {
  const lastIso3 = useAtomValue(nationalLastIso3Atom);
  const setLastIso3 = useSetAtom(nationalLastIso3Atom);
  const mapRef = useRef<NullableMapRef>(null);
  const clearDashboardCamera = useSetAtom(clearDashboardCameraAtom);
  const clearDashboardHover = useSetAtom(clearDashboardHoverAtom);
  const clearDashboardSelection = useSetAtom(clearDashboardSelectionAtom);
  const { selection, clearSelection } = useDashboardSelection(NATIONAL_SCOPE);
  const { adminLevel } = useNationalAdminLevel();
  const lastAdminLevelRef = useRef(adminLevel);
  const focus = NATIONAL_ISO3_FOCUS[iso3];
  const [drawer] = useRouteSessionParam(NATIONAL_SCOPE, nationalDrawerParam);
  const [layers] = useRouteSessionParam(NATIONAL_SCOPE, nationalLayersParam);
  const activeLayer = resolveNationalActiveLayer(drawer, layers);
  const stageLayer = nationalStageLayerById(activeLayer);
  const fills = useNationalStageFills(iso3);
  const fill = stageLayer ? fills[stageLayer.id] : null;
  const DetailPanel = stageLayer?.DetailPanel;
  const geography = useNationalGeography(iso3, drawer !== 'overview');
  const selectionFeatureId =
    selection?.layerId === NATIONAL_GEOGRAPHY_LAYER_ID ? selection.featureId : null;
  const geographyPending = isNationalQueryPending(geography);
  const geographyError = geography.isError;
  const readiness = useChoroplethReadiness<NationalAdminRow>({
    fillActive: fill != null,
    boundaries: geography.boundaries,
    geography: nationalQueryPendingFromResult(geography),
    fill:
      fill == null
        ? null
        : {
            data: fill.data,
            scale: fill.scale,
            formatValue: fill.formatValue,
            noDataLabel: fill.noDataLabel,
            ...nationalQueryPendingFromResult(fill),
          },
    outlineRows: geography.outlineRows,
    holdKey: `${iso3}:${adminLevel}`,
  });
  const choropleth = useStageChoropleth({
    scope: NATIONAL_SCOPE,
    layerId: NATIONAL_GEOGRAPHY_LAYER_ID,
    boundaries: readiness.paint.boundaries,
    data: readiness.paint.data,
    getFeatureId: nationalFeatureAdmId,
    getDataId: nationalAdminRowId,
    getValue: nationalAdminRowValue,
    getLabel: nationalAdminRowName,
    scale: readiness.paint.scale,
    formatValue: readiness.paint.formatValue,
    noDataLabel: readiness.paint.noDataLabel,
    scaleStatus: readiness.scaleStatus,
    selectionFeatureId,
  });
  const layerBusy = (layerId: string, metricsPending: boolean) =>
    nationalLayerBusy({
      layerVisible: layers.includes(layerId),
      isActiveFill: activeLayer === layerId,
      geographyPending,
      metricsPending,
    });
  const layerError = (layerId: string, metricsError: boolean) =>
    nationalLayerError({
      layerVisible: layers.includes(layerId),
      isActiveFill: activeLayer === layerId,
      geographyError,
      metricsError,
    });
  const chrome = useMemo(() => {
    const next: NationalStageCardChrome = {};
    for (const layer of NATIONAL_STAGE_LAYERS) {
      const layerFill = fills[layer.id];
      const isActive = activeLayer === layer.id;
      next[layer.id] = {
        legend: isActive ? (
          <StageChoroplethLegend
            model={choropleth}
            title={nationalChoroplethLegendTitle(
              layerFill.sliceLabel,
              layerFill.mapLegendUnit ?? layerFill.sizeLegendLabel,
            )}
          />
        ) : null,
        busy: layerBusy(layer.id, isNationalQueryPending(layerFill)),
        error: layerError(layer.id, layerFill.isError),
      };
    }
    return next;
    // eslint-disable-next-line react-hooks/exhaustive-deps -- layerBusy/layerError close over geography + layers
  }, [activeLayer, choropleth, fills, geographyError, geographyPending, layers]);

  useLayoutEffect(() => {
    if (lastIso3 !== iso3) {
      clearDashboardCamera(NATIONAL_SCOPE);
      clearDashboardHover(NATIONAL_SCOPE);
      clearDashboardSelection(NATIONAL_SCOPE);
    }
    setLastIso3(iso3);
  }, [
    clearDashboardCamera,
    clearDashboardHover,
    clearDashboardSelection,
    iso3,
    lastIso3,
    setLastIso3,
  ]);

  useEffect(() => {
    if (lastAdminLevelRef.current === adminLevel) {
      return;
    }
    lastAdminLevelRef.current = adminLevel;
    clearDashboardSelection(NATIONAL_SCOPE);
  }, [adminLevel, clearDashboardSelection]);

  const stageLayerLabel = stageLayer != null ? NATIONAL_LAYER_LABELS[stageLayer.id] : undefined;

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <PaweheStage
        scope={NATIONAL_SCOPE}
        drawerParam={nationalDrawerParam}
        sessionParams={NATIONAL_SESSION_PARAMS.slice(1)}
        scrollDrawers={NATIONAL_SCROLL_DRAWERS}
        mapRef={mapRef}
        initialBounds={focus.bounds}
        initialBoundsMinZoom={NATIONAL_OPENING_MIN_ZOOM}
        minZoom={NATIONAL_MIN_ZOOM}
        maxZoom={NATIONAL_MAX_ZOOM}
        doubleClickZoom={false}
        fitBounds={{
          bounds: focus.bounds,
          maxZoom: NATIONAL_MAX_ZOOM,
          minZoom: NATIONAL_OPENING_MIN_ZOOM,
        }}
        groups={nationalRailGroups}
        getCursor={({ isHovering }) => resolveMapCursor(isHovering, 'pointer')}
        additionalAttributions={NATIONAL_GEOBOUNDARIES_ATTRIBUTIONS}
        searchPlaces={searchPlaces}
        featureSelection
        persistFeaturePaneOpen={false}
        opaquePaneDefaults={{ open: true, heightPx: 400 }}
        primaryScrollPanel={<NationalOverview iso3={iso3} />}
        mapChildren={({ mapChroma }) => (
          <StageChoroplethLayer
            key={`${iso3}-${adminLevel}`}
            model={choropleth}
            mapChroma={mapChroma}
          />
        )}
        mapOverlay={
          <StageHoverTooltip
            scope={NATIONAL_SCOPE}
            title={choroplethHoverTitle(choropleth)}
            modules={[
              choroplethHoverModule(
                choropleth,
                fill != null
                  ? {
                      readoutForDatum: (row) =>
                        resolveNationalChoroplethMapReadout(
                          fill,
                          nationalAdminRowId(row),
                          nationalAdminRowValue(row),
                          'hover',
                        ),
                    }
                  : undefined,
              ),
            ]}
          />
        }
        topRight={
          <StageSelectionCallout
            model={choropleth}
            title={nationalAdminRowName}
            onClose={clearSelection}
            readout={
              fill != null
                ? (row) =>
                    resolveNationalChoroplethMapReadout(
                      fill,
                      nationalAdminRowId(row),
                      nationalAdminRowValue(row),
                      'callout',
                    )
                : undefined
            }
          />
        }
        drawer={({ activeDrawer }) => (
          <NationalDrawer iso3={iso3} drawer={activeDrawer} chrome={chrome} />
        )}
        opaqueHeader={
          stageLayer != null && stageLayerLabel != null ? (
            <OpaquePaneHeader title={`${NATIONAL_ISO3_LABELS[iso3]}: ${stageLayerLabel}`} />
          ) : undefined
        }
        opaque={DetailPanel != null ? <DetailPanel iso3={iso3} /> : undefined}
      />
    </div>
  );
}

function NationalDrawer({
  iso3,
  drawer,
  chrome,
}: {
  iso3: NationalIso3;
  drawer: NationalDrawerId;
  chrome: NationalStageCardChrome;
}) {
  if (drawer === 'overview') {
    return null;
  }

  const description =
    drawer === 'hazard'
      ? HAZARD_DRAWER_DESCRIPTION
      : drawer === 'exposure'
        ? EXPOSURE_DRAWER_DESCRIPTION
        : drawer === 'vulnerability'
          ? VULNERABILITY_DRAWER_DESCRIPTION
          : drawer === 'risk'
            ? RISK_DRAWER_DESCRIPTION
            : drawer === 'adaptation-potential'
              ? ADAPTATION_POTENTIAL_DRAWER_DESCRIPTION
              : drawer === 'adaptation-outcomes'
                ? ADAPTATION_OUTCOMES_DRAWER_DESCRIPTION
                : nationalOverlayDescriptions[drawer];
  const panel =
    drawer === 'hazard' ? (
      <HazardPanel chrome={chrome} />
    ) : drawer === 'exposure' ? (
      <ExposurePanel chrome={chrome} />
    ) : drawer === 'vulnerability' ? (
      <VulnerabilityPanel chrome={chrome} />
    ) : drawer === 'risk' ? (
      <RiskPanel chrome={chrome} />
    ) : drawer === 'adaptation-potential' ? (
      <AdaptationPotentialPanel chrome={chrome} />
    ) : drawer === 'adaptation-outcomes' ? (
      <AdaptationOutcomesPanel chrome={chrome} />
    ) : null;

  return (
    <>
      <DrawerHeader title={nationalDrawerLabels[drawer]} description={description}>
        <NationalGeographyFields iso3={iso3} />
      </DrawerHeader>
      <DrawerPanel>{panel}</DrawerPanel>
    </>
  );
}
