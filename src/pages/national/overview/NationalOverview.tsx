import { ChevronUp } from 'lucide-react';
import { useEffect, useRef, useState, type ReactNode, type RefObject } from 'react';
import { useLocation } from 'react-router-dom';

import { LinkRow } from '@/lib/mukhda/components/bespoke/link/LinkRow';
import { TextLink } from '@/lib/mukhda/components/bespoke/link/TextLink';
import { SelectField } from '@/lib/mukhda/components/bespoke/select/SelectField';
import { getDesktopNavLinkClassName } from '@/lib/mukhda/components/bespoke/site/nav/siteNavChrome';
import { SegmentedControlField } from '@/lib/mukhda/components/bespoke/toggle/SegmentedControlField';
import { SurfaceTitle } from '@/lib/mukhda/components/bespoke/typography/SurfaceTitle';
import { TypeText } from '@/lib/mukhda/components/bespoke/typography/TypeText';
import { cn } from '@/lib/mukhda/utils/shadcn/utils';
import { drawerParamHref } from '@/lib/pawehe/session/drawerParam';

import { docSectionHref } from '@/pages/docs/docCatalogue';
import { ADAPTATION_OUTCOMES_DRAWER_TITLE } from '@/pages/national/adaptation-outcomes/AdaptationOutcomesPanelCopy';
import { ADAPTATION_POTENTIAL_DRAWER_TITLE } from '@/pages/national/adaptation-potential/AdaptationPotentialPanelCopy';
import {
  nationalAdminLevelOptionId,
  parseNationalAdminLevel,
  useNationalAdminLevel,
} from '@/pages/national/catalogue/nationalAdminLevel';
import {
  nationalDrawerParam,
  type NationalDrawerId,
} from '@/pages/national/catalogue/nationalDrawers';
import {
  ADMIN_LEVEL_LABEL,
  COUNTRY_LABEL,
  NATIONAL_ADMIN_LEVEL_OPTIONS,
} from '@/pages/national/catalogue/nationalGeographyCopy';
import {
  NATIONAL_ISO3_IDS,
  NATIONAL_ISO3_LABELS,
  type NationalIso3,
} from '@/pages/national/catalogue/nationalIso3';
import { useNationalIso3Navigation } from '@/pages/national/catalogue/useNationalIso3Navigation';
import { EXPOSURE_DRAWER_TITLE } from '@/pages/national/exposure/ExposurePanelCopy';
import { HAZARD_DRAWER_TITLE } from '@/pages/national/hazard/HazardPanelCopy';
import { AdaptationOutcomesSection } from '@/pages/national/overview/AdaptationOutcomesSection';
import { AdaptationPotentialSection } from '@/pages/national/overview/AdaptationPotentialSection';
import { ExposureSection } from '@/pages/national/overview/ExposureSection';
import { HazardSection } from '@/pages/national/overview/HazardSection';
import {
  OVERVIEW_ADAPTATION_OUTCOMES_DESCRIPTION,
  OVERVIEW_ADAPTATION_POTENTIAL_DESCRIPTION,
  OVERVIEW_EXPOSURE_DESCRIPTION,
  OVERVIEW_HAZARD_DESCRIPTION,
  OVERVIEW_NAV_ADAPTATION_LABEL,
  OVERVIEW_NAV_OUTCOMES_LABEL,
  OVERVIEW_NAV_TOP_LABEL,
  OVERVIEW_RISK_DESCRIPTION,
  OVERVIEW_SUBTITLE,
  OVERVIEW_VULNERABILITY_DESCRIPTION,
} from '@/pages/national/overview/overviewCopy';
import { useOverviewSectionShown } from '@/pages/national/overview/overviewDeferredBody';
import { RiskSection } from '@/pages/national/overview/RiskSection';
import { VulnerabilitySection } from '@/pages/national/overview/VulnerabilitySection';
import { RISK_DRAWER_TITLE } from '@/pages/national/risk/RiskPanelCopy';
import { NationalFigureScope } from '@/pages/national/shared/profile/nationalFigureScope';
import {
  LAYER_RESOURCE_DOCUMENTATION_LABEL,
  LAYER_RESOURCE_MAP_LABEL,
} from '@/pages/national/stage/layerResourceCopy';
import { VULNERABILITY_DRAWER_TITLE } from '@/pages/national/vulnerability/VulnerabilityPanelCopy';

import '@/pages/national/shared/detail/nationalStagePacking.css';

const SECTION_LINKS = [
  ['overview-hazard', HAZARD_DRAWER_TITLE],
  ['overview-exposure', EXPOSURE_DRAWER_TITLE],
  ['overview-vulnerability', VULNERABILITY_DRAWER_TITLE],
  ['overview-risk', RISK_DRAWER_TITLE],
  ['overview-adaptation-potential', OVERVIEW_NAV_ADAPTATION_LABEL],
  ['overview-adaptation-outcomes', OVERVIEW_NAV_OUTCOMES_LABEL],
] as const;

const SECTION_IDS = SECTION_LINKS.map(([id]) => id);

const COUNTRY_OPTIONS = NATIONAL_ISO3_IDS.map((id) => ({
  value: id,
  label: NATIONAL_ISO3_LABELS[id],
}));

const OVERVIEW_PAD_X = 'px-(--muk-padding-comfortable)';

/** Which in-page section is in view. Same current-item treatment as the site nav. */
function useActiveSection(ids: readonly string[]) {
  const [activeId, setActiveId] = useState(ids[0] ?? '');

  useEffect(() => {
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section != null);
    if (sections.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((left, right) => right.intersectionRatio - left.intersectionRatio)[0];
        if (visible?.target.id) {
          setActiveId(visible.target.id);
        }
      },
      { rootMargin: '-20% 0px -55% 0px', threshold: [0, 0.25, 0.5, 1] },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [ids]);

  return activeId;
}

/**
 * Hash jumps land below the sticky bar. The bar can wrap, so its height
 * is measured onto the overview root (`--overview-nav-block`) — sections
 * inherit that for `scroll-margin-top`. Fallback before measure: one line
 * plus the bar's vertical padding.
 */
function useOverviewNavOffset(
  root: RefObject<HTMLElement | null>,
  nav: RefObject<HTMLElement | null>,
) {
  useEffect(() => {
    const rootElement = root.current;
    const element = nav.current;
    if (!rootElement || !element) {
      return;
    }

    const apply = () => {
      rootElement.style.setProperty('--overview-nav-block', `${element.offsetHeight}px`);
    };
    apply();
    const observer = new ResizeObserver(apply);
    observer.observe(element);
    return () => {
      observer.disconnect();
      rootElement.style.removeProperty('--overview-nav-block');
    };
  }, [root, nav]);
}

function useDrawerHref(drawer: Exclude<NationalDrawerId, 'overview'>) {
  const { pathname, search } = useLocation();
  const query = search.startsWith('?') ? search.slice(1) : search;
  const current = query.length > 0 ? `${pathname}?${query}` : pathname;
  return drawerParamHref(current, drawer, nationalDrawerParam.defaultValue);
}

/**
 * One section. The title is plain text. Map is same-tab overlay;
 * Documentation opens in a new tab. Chart bodies wait until the section is on
 * screen unless `eager`.
 */
function OverviewSection({
  id,
  title,
  href,
  docsHref,
  description,
  eager = false,
  children,
}: {
  id: string;
  title: string;
  href: string;
  docsHref: string;
  description: string;
  eager?: boolean;
  children: ReactNode;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const shown = useOverviewSectionShown(sectionRef, id, eager);
  return (
    <section
      ref={sectionRef}
      id={id}
      className="national-overview__section flex flex-col"
      style={{
        scrollMarginTop:
          'calc(var(--overview-nav-block, calc(2 * var(--muk-size-space-sm) + 2.25rem)) + var(--muk-size-space-md))',
      }}
    >
      <SurfaceTitle
        level="primary"
        as="h2"
        style={{ marginBottom: 'var(--muk-drawer-title-description-gap)' }}
      >
        {title}
      </SurfaceTitle>
      <TypeText as="p" step="body" emphasis="muted" className="max-w-[65ch]">
        {description}
      </TypeText>
      <div className="mt-(--muk-size-space-xs)">
        <LinkRow>
          <TextLink href={href}>{LAYER_RESOURCE_MAP_LABEL}</TextLink>
          <TextLink href={docsHref} openInNewTab>
            {LAYER_RESOURCE_DOCUMENTATION_LABEL}
          </TextLink>
        </LinkRow>
      </div>
      {shown ? (
        <div
          className="flex flex-col gap-(--muk-size-space-sm)"
          style={{ marginTop: 'var(--muk-size-space-lg)' }}
        >
          {children}
        </div>
      ) : null}
    </section>
  );
}

/** Country briefing for the scroll stage. */
export function NationalOverview({ iso3 }: { iso3: NationalIso3 }) {
  const navigateToIso3 = useNationalIso3Navigation(iso3);
  const { adminLevel, setAdminLevel } = useNationalAdminLevel();
  const hazardHref = useDrawerHref('hazard');
  const exposureHref = useDrawerHref('exposure');
  const vulnerabilityHref = useDrawerHref('vulnerability');
  const riskHref = useDrawerHref('risk');
  const adaptationPotentialHref = useDrawerHref('adaptation-potential');
  const adaptationOutcomesHref = useDrawerHref('adaptation-outcomes');
  const activeSection = useActiveSection(SECTION_IDS);

  const rootRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  useOverviewNavOffset(rootRef, navRef);

  return (
    <NationalFigureScope mode="country">
      <div ref={rootRef} className="national-overview flex flex-col">
        <div
          className={cn(
            'national-overview__chrome',
            OVERVIEW_PAD_X,
            'pt-(--muk-padding-comfortable)',
          )}
        >
          <header className="flex flex-wrap items-start justify-between gap-(--muk-size-space-sm)">
            <div>
              <SurfaceTitle level="display" className="leading-none">
                {NATIONAL_ISO3_LABELS[iso3]}
              </SurfaceTitle>
              <TypeText
                as="p"
                step="body"
                emphasis="muted"
                className="mt-(--muk-stage-opaque-pane-title-subtitle-gap)"
              >
                {OVERVIEW_SUBTITLE}
              </TypeText>
            </div>
            <div className="flex max-w-full flex-wrap items-end gap-(--muk-size-space-base)">
              <div className="w-96 max-w-full">
                <SelectField
                  label={COUNTRY_LABEL}
                  value={iso3}
                  onValueChange={navigateToIso3}
                  options={COUNTRY_OPTIONS}
                />
              </div>
              <div className="shrink-0">
                <SegmentedControlField
                  label={ADMIN_LEVEL_LABEL}
                  ariaLabel={ADMIN_LEVEL_LABEL}
                  options={NATIONAL_ADMIN_LEVEL_OPTIONS}
                  value={nationalAdminLevelOptionId(adminLevel)}
                  onValueChange={(id) => setAdminLevel(parseNationalAdminLevel(id))}
                />
              </div>
            </div>
          </header>
        </div>
        {/* Sibling of chrome — sticky must not live inside the short chrome box. */}
        <nav
          ref={navRef}
          aria-label="On this page"
          className={cn(
            'national-overview__chrome sticky top-0 z-10 flex flex-wrap items-center gap-x-(--muk-size-space-base)',
            OVERVIEW_PAD_X,
            'py-(--muk-size-space-sm)',
          )}
        >
          {SECTION_LINKS.map(([id, label]) => {
            const current = id === activeSection;
            return (
              <a
                key={id}
                href={`#${id}`}
                aria-current={current ? 'true' : undefined}
                className={cn(getDesktopNavLinkClassName(current), 'cursor-pointer px-0')}
              >
                {label}
              </a>
            );
          })}
          <button
            type="button"
            className={cn(
              getDesktopNavLinkClassName(false),
              'ml-auto inline-flex cursor-pointer items-center gap-1 px-0',
            )}
            aria-label={OVERVIEW_NAV_TOP_LABEL}
            onClick={() => {
              rootRef.current?.scrollIntoView({
                behavior: 'smooth',
                block: 'start',
              });
            }}
          >
            <ChevronUp className="size-3.5 shrink-0" aria-hidden />
            {OVERVIEW_NAV_TOP_LABEL}
          </button>
        </nav>
        <div
          className="flex flex-col pb-(--muk-padding-comfortable)"
          style={{ gap: 'var(--muk-drawer-panel-stack-gap)' }}
        >
          <OverviewSection
            id="overview-hazard"
            title={HAZARD_DRAWER_TITLE}
            href={hazardHref}
            docsHref={docSectionHref('hazard')}
            description={OVERVIEW_HAZARD_DESCRIPTION}
            eager
          >
            <HazardSection iso3={iso3} />
          </OverviewSection>
          <OverviewSection
            id="overview-exposure"
            title={EXPOSURE_DRAWER_TITLE}
            href={exposureHref}
            docsHref={docSectionHref('exposure')}
            description={OVERVIEW_EXPOSURE_DESCRIPTION}
          >
            <ExposureSection iso3={iso3} />
          </OverviewSection>
          <OverviewSection
            id="overview-vulnerability"
            title={VULNERABILITY_DRAWER_TITLE}
            href={vulnerabilityHref}
            docsHref={docSectionHref('vulnerability')}
            description={OVERVIEW_VULNERABILITY_DESCRIPTION}
          >
            <VulnerabilitySection iso3={iso3} />
          </OverviewSection>
          <OverviewSection
            id="overview-risk"
            title={RISK_DRAWER_TITLE}
            href={riskHref}
            docsHref={docSectionHref('risk')}
            description={OVERVIEW_RISK_DESCRIPTION}
          >
            <RiskSection iso3={iso3} />
          </OverviewSection>
          <OverviewSection
            id="overview-adaptation-potential"
            title={ADAPTATION_POTENTIAL_DRAWER_TITLE}
            href={adaptationPotentialHref}
            docsHref={docSectionHref('adaptation-potential')}
            description={OVERVIEW_ADAPTATION_POTENTIAL_DESCRIPTION}
          >
            <AdaptationPotentialSection iso3={iso3} />
          </OverviewSection>
          <OverviewSection
            id="overview-adaptation-outcomes"
            title={ADAPTATION_OUTCOMES_DRAWER_TITLE}
            href={adaptationOutcomesHref}
            docsHref={docSectionHref('adaptation-outcomes')}
            description={OVERVIEW_ADAPTATION_OUTCOMES_DESCRIPTION}
          >
            <AdaptationOutcomesSection iso3={iso3} />
          </OverviewSection>
        </div>
      </div>
    </NationalFigureScope>
  );
}
