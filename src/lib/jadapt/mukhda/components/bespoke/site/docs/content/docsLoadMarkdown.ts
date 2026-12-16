import type { DocsMarkdownLoader } from '@/lib/mukhda/components/bespoke/site/docs/content/docsContentTypes';
import {
  splitDocTitle,
  type DocSource,
} from '@/lib/mukhda/components/bespoke/site/docs/content/parseDocMarkdown';

function normalizeRelativePath(relativePath: string): string {
  return relativePath.replace(/\\/g, '/').replace(/^\.\/+/, '');
}

/**
 * Builds a {@link DocsMarkdownLoader} from a Vite `import.meta.glob` map of
 * raw markdown modules (typically under a product `markdown/` folder with
 * `query: '?raw'`). Call this in the app or Storybook that ships the files —
 * the island kit does not bundle a markdown tree.
 */
export function createDocsMarkdownLoaderFromGlob(
  markdownModules: Record<string, () => Promise<string>>,
): DocsMarkdownLoader {
  const markdownCache = new Map<string, Promise<DocSource>>();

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

  return async function loadMarkdown(relativePath: string): Promise<DocSource> {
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
      .then((markdown) => {
        if (typeof markdown !== 'string') {
          throw new Error(
            `Documentation file did not load as text: ${normalized} (got ${typeof markdown}). ` +
              'Plain .md notes need Vite `?raw` and must not be compiled as MDX.',
          );
        }
        return splitDocTitle(markdown);
      })
      .catch((error: unknown) => {
        markdownCache.delete(normalized);
        throw error;
      });

    markdownCache.set(normalized, pending);
    return pending;
  };
}
