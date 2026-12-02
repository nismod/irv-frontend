/**
 * Product-agnostic docs hierarchy shapes for {@link createDocsKit}.
 * Apps supply these maps; the kit owns hrefs, loaders, trail, and nav tree.
 */

import type { DocSource } from '@/lib/mukhda/components/bespoke/site/docs/content/parseDocMarkdown';

/** One leaf article under a section. */
export type DocsPageDef = {
  /** URL segment and markdown basename (`{page}.md`). */
  page: string;
  /** Rail / trail / page-list label (not the article `#` heading). */
  navTitle: string;
  /**
   * When `false`, the page is catalogue-only (no markdown file).
   * `loadDoc` throws if called. Default `true`.
   */
  hasMarkdown?: boolean;
};

/** One section hub with child pages. */
export type DocsSectionDef = {
  id: string;
  title: string;
  /** Optional hub blurbs under the section title. */
  description?: readonly string[];
  pages: readonly DocsPageDef[];
};

/**
 * Optional URL prefix above sections (e.g. `/docs/national`).
 * File paths mirror the URL after the hub: `{scope}/{section}/{page}.md`.
 */
export type DocsScopeDef = {
  id: string;
  label: string;
  /** Absolute path to the scope hub, e.g. `/docs/national`. */
  href: string;
  description?: string;
  sections: readonly DocsSectionDef[];
};

/**
 * Loads a docs markdown file by relative kit path
 * (`{section}/{page}.md` or `{scope}/{section}/{page}.md`).
 * Apps inject this — typically via `createDocsMarkdownLoaderFromGlob`.
 */
export type DocsMarkdownLoader = (relativePath: string) => Promise<DocSource>;

/** Shared hub fields for every kit. */
export type DocsKitHubConfig = {
  /** Docs root path, e.g. `/docs`. */
  hubHref: string;
  /** Trail label for the hub crumb. */
  hubLabel: string;
  /** Rail label for the Overview leaf (default `"Overview"`). */
  overviewLabel?: string;
  /**
   * How the kit reads markdown. Required so the island does not claim a
   * bundled `content/markdown/` tree that product apps own.
   */
  loadMarkdown: DocsMarkdownLoader;
};

/** Unscoped tree: `/docs/{section}/{page}`. */
export type DocsKitUnscopedConfig = DocsKitHubConfig & {
  sections: readonly DocsSectionDef[];
  scopes?: never;
};

/** Scoped tree: `/docs/{scope}/{section}/{page}`. */
export type DocsKitScopedConfig = DocsKitHubConfig & {
  scopes: readonly DocsScopeDef[];
  sections?: never;
};

export type DocsKitConfig = DocsKitUnscopedConfig | DocsKitScopedConfig;

/** Resolved catalogue page for hubs and nav. */
export type LoadedDocPage = {
  scopeId?: string;
  section: string;
  page: string;
  title: string;
  href: string;
  hasMarkdown: boolean;
};

/** Resolved catalogue section for hubs and nav. */
export type LoadedDocSection = {
  scopeId?: string;
  id: string;
  title: string;
  description: readonly string[];
  href: string;
  pages: LoadedDocPage[];
};

/** Resolved scope hub (scoped kits only). */
export type LoadedDocScope = {
  id: string;
  label: string;
  description?: string;
  href: string;
  sections: LoadedDocSection[];
};

/** Coordinates for a leaf page inside the kit. */
export type DocsPageRef = {
  scopeId?: string;
  section: string;
  page: string;
};
