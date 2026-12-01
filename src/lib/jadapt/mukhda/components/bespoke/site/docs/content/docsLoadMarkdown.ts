import {
  splitDocTitle,
  type DocSource,
} from '@/lib/mukhda/components/bespoke/site/docs/content/parseDocMarkdown';

/**
 * Loads docs markdown for `createDocsKit`.
 * Bundles files under `./markdown` via `import.meta.glob`.
 * Layout: `{section}/{page}.md` or `{scope}/{section}/{page}.md`.
 */
const markdownModules = import.meta.glob('./markdown/**/*.md', {
  query: '?raw',
  import: 'default',
}) as Record<string, () => Promise<string>>;

const markdownCache = new Map<string, Promise<DocSource>>();

function normalizeRelativePath(relativePath: string): string {
  return relativePath.replace(/\\/g, '/').replace(/^\.\/+/, '');
}

function resolveMarkdownLoader(relativePath: string): (() => Promise<string>) | undefined {
  const normalized = normalizeRelativePath(relativePath);
  const exactSuffix = `/markdown/${normalized}`;

  for (const [moduleId, loader] of Object.entries(markdownModules)) {
    const posixId = moduleId.replace(/\\/g, '/');
    if (posixId.endsWith(exactSuffix) || posixId.endsWith(`/${normalized}`)) {
      return loader;
    }
  }

  return undefined;
}

/** Resolves markdown by relative kit path under `./markdown`. */
export async function docsLoadMarkdown(relativePath: string): Promise<DocSource> {
  const normalized = normalizeRelativePath(relativePath);
  const cached = markdownCache.get(normalized);
  if (cached) {
    return cached;
  }

  const loader = resolveMarkdownLoader(normalized);
  if (!loader) {
    throw new Error(`Missing documentation file: ${normalized}`);
  }

  const pending = loader()
    .then((markdown) => splitDocTitle(markdown))
    .catch((error: unknown) => {
      markdownCache.delete(normalized);
      throw error;
    });

  markdownCache.set(normalized, pending);
  return pending;
}
