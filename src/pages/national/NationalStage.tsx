import { useAtomValue, useSetAtom } from 'jotai';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';

import { DrawerHeader } from '@/lib/mukhda/components/bespoke/stage-dashboard/sidebar/drawer/DrawerHeader';
import { DrawerPanel } from '@/lib/mukhda/components/bespoke/stage-dashboard/sidebar/drawer/DrawerPanel';
import {
  choroplethHoverModule,
  choroplethHoverTitle,
  StageChoroplethLayer,
  StageSelectionCallout,
  useStageChoropleth,
} from '@/lib/pawehe/choropleth/StageChoropleth';
import { useChoroplethReadiness } from '@/lib/pawehe/choropleth/useChoroplethReadiness';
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
import { nationalQueryPendingFromResult } from '@/pages/national/loading/nationalQueryPending';
import { useNationalAdminLevel } from '@/pages/national/nationalAdminLevel';
import {
  NATIONAL_SCOPE,
  NATIONAL_SCROLL_DRAWERS,
  nationalDrawerLabels,
  nationalDrawerParam,
  nationalOverlayDescriptions,
  type NationalDrawerId,
} from '@/pages/national/nationalDrawers';
import { NationalGeographyFields } from '@/pages/national/NationalGeographyFields';
import {
  NATIONAL_ISO3_FOCUS,
  NATIONAL_MAX_ZOOM,
  NATIONAL_MIN_ZOOM,
  NATIONAL_OPENING_MIN_ZOOM,
  type NationalIso3,
} from '@/pages/national/nationalIso3';
import { nationalLastIso3Atom } from '@/pages/national/nationalLastIso3Atom';
import { nationalRailGroups } from '@/pages/national/nationalRail';
import {
  NATIONAL_SESSION_PARAMS,
  nationalMountSeeds,
  type NationalSearchParams,
} from '@/pages/national/nationalSessionSeed';

type NationalStageProps = {
  iso3: NationalIso3;
  /** Request query. `drawer`, `layers`, and `admin` seed the first paint. */
  initialSearch: NationalSearchParams;
};

/**
 * National metrics chrome (shell).
 * `iso3` comes from the page path — session does not own the country.
 * Outline choropleth only until overlay metric fills mount.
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
    // Seed before paint so the first drawer/map read sees URL session. Must
    // not run during render (URL sync). Then reveal the stage.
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
  const geography = useNationalGeography(iso3, drawer !== 'overview');
  const selectionFeatureId =
    selection?.layerId === NATIONAL_GEOGRAPHY_LAYER_ID ? selection.featureId : null;
  const readiness = useChoroplethReadiness<NationalAdminRow>({
    fillActive: false,
    boundaries: geography.boundaries,
    geography: nationalQueryPendingFromResult(geography),
    fill: null,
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

  useEffect(() => {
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
        restoreCamera={lastIso3 === iso3}
        groups={nationalRailGroups}
        getCursor={({ isHovering }) => resolveMapCursor(isHovering, 'pointer')}
        additionalAttributions={NATIONAL_GEOBOUNDARIES_ATTRIBUTIONS}
        featureSelection
        persistFeaturePaneOpen={false}
        opaquePaneDefaults={{ open: true, heightPx: 400 }}
        primaryScrollPanel={
          <div className="flex flex-col gap-(--muk-size-space-base) p-(--muk-size-space-base)">
            <NationalGeographyFields iso3={iso3} />
          </div>
        }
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
            modules={[choroplethHoverModule(choropleth)]}
          />
        }
        topRight={
          <StageSelectionCallout
            model={choropleth}
            title={nationalAdminRowName}
            onClose={clearSelection}
          />
        }
        drawer={({ activeDrawer }) => <NationalDrawer iso3={iso3} drawer={activeDrawer} />}
      />
    </div>
  );
}

function NationalDrawer({ iso3, drawer }: { iso3: NationalIso3; drawer: NationalDrawerId }) {
  if (drawer === 'overview') {
    return null;
  }

  return (
    <>
      <DrawerHeader
        title={nationalDrawerLabels[drawer]}
        description={nationalOverlayDescriptions[drawer]}
      >
        <NationalGeographyFields iso3={iso3} />
      </DrawerHeader>
      <DrawerPanel />
    </>
  );
}
