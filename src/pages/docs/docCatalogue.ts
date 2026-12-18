import type { DrawerDescriptionContent } from '@/lib/mukhda/components/bespoke/stage-dashboard/sidebar/drawer/drawerContentTypes';

import {
  ADAPTATION_OUTCOMES_DRAWER_DESCRIPTION,
  ADAPTATION_OUTCOMES_DRAWER_TITLE,
} from '@/pages/national/adaptation-outcomes/AdaptationOutcomesPanelCopy';
import {
  ADAPTATION_POTENTIAL_DRAWER_DESCRIPTION,
  ADAPTATION_POTENTIAL_DRAWER_TITLE,
} from '@/pages/national/adaptation-potential/AdaptationPotentialPanelCopy';
import {
  NATIONAL_LAYER_IDS,
  type NationalLayerId,
} from '@/pages/national/catalogue/nationalLayers';
import {
  EXPOSURE_DRAWER_DESCRIPTION,
  EXPOSURE_DRAWER_TITLE,
} from '@/pages/national/exposure/ExposurePanelCopy';
import {
  HAZARD_DRAWER_DESCRIPTION,
  HAZARD_DRAWER_TITLE,
} from '@/pages/national/hazard/HazardPanelCopy';
import { RISK_DRAWER_DESCRIPTION, RISK_DRAWER_TITLE } from '@/pages/national/risk/RiskPanelCopy';
import {
  VULNERABILITY_DRAWER_DESCRIPTION,
  VULNERABILITY_DRAWER_TITLE,
} from '@/pages/national/vulnerability/VulnerabilityPanelCopy';
import { PRODUCT_SURFACE_NAME } from '@/pages/site/productCopy';

/** Docs root hub blurb — `/docs`. */
export const DOC_HUB_DESCRIPTION = `Concepts and terminology for the GRI Risk Viewer, and technical documentation of the data and methods used in ${PRODUCT_SURFACE_NAME}.`;

/** Guide scope hub path — `/docs/guide`. */
export const DOC_GUIDE_SCOPE_HREF = '/docs/guide';

/** Hub blurb under the Guide scope title. */
export const DOC_GUIDE_SCOPE_DESCRIPTION =
  'This page introduces key concepts and terminology used throughout the GRI Risk Viewer.';

/**
 * Guide sections. Each section is a leaf article at `/docs/guide/{section}`.
 * Markdown lives at `src/content/docs/guide/{section}.md`.
 * The glossary rail / hub label is Glossary; the article title comes from
 * the markdown `#` heading.
 */
export const DOC_GUIDE_SECTIONS = [
  { id: 'risk-analysis', title: 'Risk analysis' },
  { id: 'glossary', title: 'Glossary' },
] as const;

/** Scope hub path — `/docs/national` (id stays national; UI label is product copy). */
export const DOC_NATIONAL_SCOPE_HREF = '/docs/national';

/**
 * Hub blurb under the scope title.
 * Notes cover the full ladder (including risk and adaptation).
 */
export const DOC_NATIONAL_SCOPE_DESCRIPTION =
  'Data and methods for country and subnational assessments covering hazard, exposure, vulnerability, risk, and adaptation.';

/**
 * Methodology sections, in national drawer order.
 * The Documentation hub (`/docs`) is not a section: it has no layer notes.
 */
export const DOC_SECTION_ORDER = [
  'hazard',
  'exposure',
  'vulnerability',
  'risk',
  'adaptation-potential',
  'adaptation-outcomes',
] as const;

export type DocSectionId = (typeof DOC_SECTION_ORDER)[number];

/**
 * One page per layer card that has a note, in family order.
 * `section` is the drawer id. `page` is the layer id.
 * `navTitle` is the short rail / trail / page-list label (not the article H1 —
 * that comes from the note’s `#` heading).
 * Indirect impacts is omitted: that card has no note.
 * Slug is `/docs/national/{section}` or `/docs/national/{section}/{page}`.
 * Markdown lives at `src/content/docs/national/{section}/{page}.md`.
 */
export const DOC_PAGES = [
  {
    section: 'hazard',
    page: 'river-flooding',
    navTitle: 'River Flooding',
  },
  {
    section: 'hazard',
    page: 'tropical-cyclone-wind',
    navTitle: 'Tropical Cyclone Wind',
  },
  { section: 'exposure', page: 'population', navTitle: 'Population' },
  { section: 'exposure', page: 'capital-stock', navTitle: 'Capital Stock' },
  { section: 'exposure', page: 'roads', navTitle: 'Roads' },
  { section: 'exposure', page: 'rail', navTitle: 'Rail' },
  { section: 'exposure', page: 'power', navTitle: 'Power Network' },
  {
    section: 'exposure',
    page: 'healthcare-facilities',
    navTitle: 'Healthcare Facilities',
  },
  {
    section: 'exposure',
    page: 'educational-facilities',
    navTitle: 'Educational Facilities',
  },
  {
    section: 'vulnerability',
    page: 'relative-wealth-index',
    navTitle: 'Relative Wealth Index',
  },
  {
    section: 'vulnerability',
    page: 'wealth-distribution',
    navTitle: 'Wealth Distribution',
  },
  { section: 'vulnerability', page: 'accessibility', navTitle: 'Accessibility' },
  { section: 'risk', page: 'risk-population', navTitle: 'Population Risk' },
  {
    section: 'risk',
    page: 'risk-capital-stock',
    navTitle: 'Capital Stock Loss',
  },
  {
    section: 'risk',
    page: 'direct-damage',
    navTitle: 'Infrastructure Direct Damage',
  },
  { section: 'risk', page: 'social-facilities', navTitle: 'Facility Damage' },
  { section: 'risk', page: 'risk-accessibility', navTitle: 'Disrupted Access' },
  {
    section: 'adaptation-potential',
    page: 'slope-vegetation',
    navTitle: 'Slope Vegetation',
  },
  {
    section: 'adaptation-potential',
    page: 'mangroves',
    navTitle: 'Mangrove Restoration',
  },
  {
    section: 'adaptation-potential',
    page: 'river-catchment-restoration',
    navTitle: 'River Catchment Restoration',
  },
  {
    section: 'adaptation-potential',
    page: 'existing-flood-protection',
    navTitle: 'Existing Flood Protection',
  },
  {
    section: 'adaptation-potential',
    page: 'river-network-context',
    navTitle: 'River Network Context',
  },
  {
    section: 'adaptation-outcomes',
    page: 'dry-proofing',
    navTitle: 'Dry Proofing',
  },
  {
    section: 'adaptation-outcomes',
    page: 'flood-protection',
    navTitle: 'Flood Protection',
  },
  { section: 'adaptation-outcomes', page: 'relocation', navTitle: 'Relocation' },
] as const satisfies readonly {
  section: DocSectionId;
  page: Exclude<NationalLayerId, typeof NATIONAL_LAYER_IDS.indirectImpacts>;
  navTitle: string;
}[];

export type DocPageId = (typeof DOC_PAGES)[number]['page'];

export type DocSectionCopy = {
  title: string;
  description: readonly string[];
};

function textParagraphs(description: DrawerDescriptionContent): readonly string[] {
  if (typeof description === 'string') {
    return [description];
  }
  if (
    Array.isArray(description) &&
    description.every((paragraph) => typeof paragraph === 'string')
  ) {
    return description;
  }
  throw new Error('Documentation section description must be text.');
}

/** Drawer title and blurb for each methodology section. */
export const DOC_SECTION_COPY = {
  hazard: {
    title: HAZARD_DRAWER_TITLE,
    description: textParagraphs(HAZARD_DRAWER_DESCRIPTION),
  },
  exposure: {
    title: EXPOSURE_DRAWER_TITLE,
    description: textParagraphs(EXPOSURE_DRAWER_DESCRIPTION),
  },
  vulnerability: {
    title: VULNERABILITY_DRAWER_TITLE,
    description: textParagraphs(VULNERABILITY_DRAWER_DESCRIPTION),
  },
  risk: {
    title: RISK_DRAWER_TITLE,
    description: textParagraphs(RISK_DRAWER_DESCRIPTION),
  },
  'adaptation-potential': {
    title: ADAPTATION_POTENTIAL_DRAWER_TITLE,
    description: textParagraphs(ADAPTATION_POTENTIAL_DRAWER_DESCRIPTION),
  },
  'adaptation-outcomes': {
    title: ADAPTATION_OUTCOMES_DRAWER_TITLE,
    description: textParagraphs(ADAPTATION_OUTCOMES_DRAWER_DESCRIPTION),
  },
} as const satisfies Record<DocSectionId, DocSectionCopy>;

/** `/docs/national/{section}` — safe for client components (no async kit). */
export function docSectionHref(section: DocSectionId): string {
  return `${DOC_NATIONAL_SCOPE_HREF}/${section}`;
}

/**
 * `/docs/national/{section}/{page}` from a layer id alone.
 * Looks up the owning section so cards need not know the drawer.
 */
export function docPageHref(page: DocPageId): string {
  const entry = DOC_PAGES.find((item) => item.page === page);
  if (entry == null) {
    throw new Error(`No methodology page for ${page}.`);
  }
  return `${DOC_NATIONAL_SCOPE_HREF}/${entry.section}/${entry.page}`;
}
