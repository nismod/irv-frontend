import type {
  DocsKitConfig,
  DocsPageDef,
  DocsPageRef,
  DocsScopeDef,
  DocsSectionDef,
  DocsSectionRef,
  LoadedDocScope,
  LoadedDocSection,
} from '@/lib/mukhda/components/bespoke/site/docs/content/docsContentTypes';
import type { DocSource } from '@/lib/mukhda/components/bespoke/site/docs/content/parseDocMarkdown';
import type { DocsNavNode } from '@/lib/mukhda/components/bespoke/site/docs/docsNavNode';
import type { DocsTrailItem } from '@/lib/mukhda/components/bespoke/site/docs/DocsTrail';

/** Join relative docs path segments with `/`. */
function joinPosix(...parts: string[]): string {
  return parts.filter((part) => part.length > 0).join('/');
}

/**
 * Builds a product docs content kit from a hierarchy map.
 *
 * Apps supply sections (or scopes + sections), relative markdown paths that
 * mirror the URL after `hubHref`, and a {@link DocsKitConfig.loadMarkdown}
 * loader (use {@link createDocsMarkdownLoaderFromGlob} when bundling with Vite):
 * - unscoped nested article: `{section}/{page}.md`
 * - unscoped leaf section: `{section}.md`
 * - scoped nested article: `{scope}/{section}/{page}.md`
 * - scoped leaf section: `{scope}/{section}.md`
 *
 * A section with no child pages is the article. The kit owns href helpers,
 * catalogue materialization, nav tree, trail, and async markdown loading.
 * Article display titles come from the markdown `#` heading; rail/trail
 * labels come from `navTitle` or the section title.
 */
export function createDocsKit(config: DocsKitConfig) {
  const overviewLabel = config.overviewLabel ?? 'Overview';
  const scopes: readonly DocsScopeDef[] | null = config.scopes ?? null;
  const unscopedSections: readonly DocsSectionDef[] | null = config.sections ?? null;
  const isScoped = scopes != null;

  if (isScoped && scopes.length === 0) {
    throw new Error('createDocsKit: scoped config requires at least one scope.');
  }
  if (!isScoped && (unscopedSections == null || unscopedSections.length === 0)) {
    throw new Error('createDocsKit: unscoped config requires at least one section.');
  }

  function pageRefKey(ref: DocsPageRef): string {
    return ref.scopeId != null && ref.scopeId !== ''
      ? `${ref.scopeId}/${ref.section}/${ref.page}`
      : `${ref.section}/${ref.page}`;
  }

  function sectionRefKey(ref: DocsSectionRef): string {
    return ref.scopeId != null && ref.scopeId !== ''
      ? `${ref.scopeId}/${ref.section}`
      : ref.section;
  }

  function requireScope(scopeId: string | undefined): DocsScopeDef {
    if (scopes == null) {
      throw new Error('createDocsKit: this kit has no scopes.');
    }
    if (scopeId == null || scopeId === '') {
      throw new Error('createDocsKit: scopeId is required for a scoped kit.');
    }
    const scope = scopes.find((item) => item.id === scopeId);
    if (scope == null) {
      throw new Error(`createDocsKit: unknown scope "${scopeId}".`);
    }
    return scope;
  }

  function sectionsFor(scopeId?: string): readonly DocsSectionDef[] {
    if (scopes != null) {
      return requireScope(scopeId).sections;
    }
    return unscopedSections ?? [];
  }

  function baseHref(scopeId?: string): string {
    if (scopes != null) {
      return requireScope(scopeId).href.replace(/\/+$/, '');
    }
    return config.hubHref.replace(/\/+$/, '');
  }

  /** Section hub href — `/docs/prepare` or `/docs/national/hazard`. */
  function sectionHref(section: string, scopeId?: string): string {
    return `${baseHref(scopeId)}/${section}`;
  }

  /**
   * Article href — `/docs/prepare/dolor-sit-amet` or
   * `/docs/national/hazard/river-flooding`.
   */
  function pageHref(ref: DocsPageRef): string {
    return `${sectionHref(ref.section, ref.scopeId)}/${ref.page}`;
  }

  function findSectionDef(ref: DocsSectionRef): DocsSectionDef | null {
    return sectionsFor(ref.scopeId).find((item) => item.id === ref.section) ?? null;
  }

  function findPageDef(ref: DocsPageRef): { section: DocsSectionDef; page: DocsPageDef } | null {
    const section = findSectionDef(ref);
    if (section == null) {
      return null;
    }
    const page = section.pages.find((item) => item.page === ref.page);
    if (page == null) {
      return null;
    }
    return { section, page };
  }

  /** Rail / trail / page-list label for a catalogue page. */
  function pageNavTitle(ref: DocsPageRef): string {
    const found = findPageDef(ref);
    if (found == null) {
      throw new Error(`No documentation page for ${pageRefKey(ref)}.`);
    }
    return found.page.navTitle;
  }

  function parseSectionId(value: string, scopeId?: string): string | null {
    return sectionsFor(scopeId).find((section) => section.id === value)?.id ?? null;
  }

  function parsePageId(section: string, value: string, scopeId?: string): string | null {
    return findPageDef({ scopeId, section, page: value })?.page.page ?? null;
  }

  function materializeSection(section: DocsSectionDef, scopeId?: string): LoadedDocSection {
    return {
      scopeId,
      id: section.id,
      title: section.title,
      description: section.description ?? [],
      href: sectionHref(section.id, scopeId),
      pages: section.pages.map((page) => ({
        scopeId,
        section: section.id,
        page: page.page,
        title: page.navTitle,
        href: pageHref({ scopeId, section: section.id, page: page.page }),
        hasMarkdown: page.hasMarkdown !== false,
      })),
    };
  }

  /**
   * Sync section catalogue. Unscoped kits omit `scopeId`.
   * Scoped kits require `scopeId`.
   */
  function getSections(scopeId?: string): LoadedDocSection[] {
    return sectionsFor(scopeId).map((section) =>
      materializeSection(section, scopes != null ? scopeId : undefined),
    );
  }

  /** Sync scope catalogue. Empty for unscoped kits. */
  function getScopes(): LoadedDocScope[] {
    if (scopes == null) {
      return [];
    }
    return scopes.map((scope) => ({
      id: scope.id,
      label: scope.label,
      description: scope.description,
      href: scope.href,
      sections: scope.sections.map((section) => materializeSection(section, scope.id)),
    }));
  }

  function sectionBranch(section: LoadedDocSection): DocsNavNode {
    const node: DocsNavNode = {
      id: section.scopeId != null ? `${section.scopeId}-${section.id}` : section.id,
      label: section.title,
      href: section.href,
    };
    if (section.pages.length === 0) {
      return node;
    }
    return {
      ...node,
      children: section.pages.map((page) => ({
        id: page.href,
        label: page.title,
        href: page.href,
      })),
    };
  }

  function buildNavTree(): DocsNavNode[] {
    const overview: DocsNavNode = {
      id: 'documentation',
      label: overviewLabel,
      href: config.hubHref,
    };

    if (scopes == null) {
      return [overview, ...getSections().map(sectionBranch)];
    }

    return [
      overview,
      ...getScopes().map((scope) => ({
        id: scope.id,
        label: scope.label,
        href: scope.href,
        children: scope.sections.map(sectionBranch),
      })),
    ];
  }

  /** Relative markdown path mirroring the URL after the hub. */
  function relativeMarkdownPath(ref: DocsPageRef): string {
    const parts = [
      ...(ref.scopeId != null && ref.scopeId !== '' ? [ref.scopeId] : []),
      ref.section,
      `${ref.page}.md`,
    ];
    return joinPosix(...parts);
  }

  /** Relative markdown path for a leaf section article. */
  function relativeSectionMarkdownPath(ref: DocsSectionRef): string {
    const parts = [
      ...(ref.scopeId != null && ref.scopeId !== '' ? [ref.scopeId] : []),
      `${ref.section}.md`,
    ];
    return joinPosix(...parts);
  }

  /**
   * Reads and splits the markdown note for a catalogue page.
   * Throws when the page is missing, marked `hasMarkdown: false`, or has no `#` title.
   */
  async function loadDoc(ref: DocsPageRef): Promise<DocSource> {
    const found = findPageDef(ref);
    if (found == null) {
      throw new Error(`No documentation page for ${pageRefKey(ref)}.`);
    }
    if (found.page.hasMarkdown === false) {
      throw new Error(`Documentation page ${pageRefKey(ref)} has no markdown file.`);
    }
    return config.loadMarkdown(relativeMarkdownPath(ref));
  }

  /**
   * Reads and splits the markdown note for a leaf section.
   * Throws when the section is missing, has child pages, or has no `#` title.
   */
  async function loadSectionDoc(ref: DocsSectionRef): Promise<DocSource> {
    const section = findSectionDef(ref);
    if (section == null) {
      throw new Error(`No documentation section for ${sectionRefKey(ref)}.`);
    }
    if (section.pages.length > 0) {
      throw new Error(`Documentation section ${sectionRefKey(ref)} is a hub, not an article.`);
    }
    return config.loadMarkdown(relativeSectionMarkdownPath(ref));
  }

  /**
   * Crumbs for a docs pathname. Follows the URL (not the sidebar tree):
   * hub → optional scope → section → page.
   * Ancestors are links; the last crumb uses `currentLabel` with no href.
   * The hub path returns `[]` so the page title stands alone.
   */
  function docsTrail(pathname: string, options: { currentLabel: string }): DocsTrailItem[] {
    const normalized = pathname.replace(/\/+$/, '') || '/';
    const hub = config.hubHref.replace(/\/+$/, '') || '/';
    if (normalized === hub) {
      return [];
    }

    const hubCrumb: DocsTrailItem = {
      href: config.hubHref,
      label: config.hubLabel,
    };
    const prefix = `${hub}/`;
    if (!normalized.startsWith(prefix)) {
      return [];
    }

    const segments = normalized
      .slice(prefix.length)
      .split('/')
      .filter((part) => part.length > 0);

    if (scopes != null) {
      if (segments.length === 0 || segments.length > 3) {
        return [];
      }
      const [scopeRaw, sectionRaw, pageRaw] = segments;
      const scope = scopes.find((item) => item.id === scopeRaw);
      if (scope == null) {
        return [];
      }
      return scopedTrailCrumbs(hubCrumb, scope, sectionRaw, pageRaw, options.currentLabel);
    }

    if (segments.length === 0 || segments.length > 2) {
      return [];
    }
    const [sectionRaw, pageRaw] = segments;
    const sectionId = parseSectionId(sectionRaw);
    if (sectionId == null) {
      return [];
    }
    const sectionLabel = getSections().find((item) => item.id === sectionId)?.title ?? sectionId;
    if (pageRaw == null || pageRaw === '') {
      return [hubCrumb, { label: options.currentLabel }];
    }
    return [
      hubCrumb,
      { href: sectionHref(sectionId), label: sectionLabel },
      { label: options.currentLabel },
    ];
  }

  function scopedTrailCrumbs(
    hubCrumb: DocsTrailItem,
    scope: DocsScopeDef,
    sectionRaw: string | undefined,
    pageRaw: string | undefined,
    currentLabel: string,
  ): DocsTrailItem[] {
    const scopeCrumb: DocsTrailItem = {
      href: scope.href,
      label: scope.label,
    };
    if (sectionRaw == null || sectionRaw === '') {
      return [hubCrumb, { label: currentLabel }];
    }
    const sectionId = parseSectionId(sectionRaw, scope.id);
    if (sectionId == null) {
      return [];
    }
    const sectionLabel =
      getSections(scope.id).find((item) => item.id === sectionId)?.title ?? sectionId;
    if (pageRaw == null || pageRaw === '') {
      return [hubCrumb, scopeCrumb, { label: currentLabel }];
    }
    return [
      hubCrumb,
      scopeCrumb,
      { href: sectionHref(sectionId, scope.id), label: sectionLabel },
      { label: currentLabel },
    ];
  }

  /** Rail / sheet catalogue tree. */
  function getDocsNavTree(): DocsNavNode[] {
    return buildNavTree();
  }

  return {
    hubHref: config.hubHref,
    hubLabel: config.hubLabel,
    overviewLabel,
    isScoped,
    sectionHref,
    pageHref,
    pageNavTitle,
    parseSectionId,
    parsePageId,
    getSections,
    getScopes,
    getDocsNavTree,
    loadDoc,
    loadSectionDoc,
    docsTrail,
  };
}

export type DocsKit = ReturnType<typeof createDocsKit>;
