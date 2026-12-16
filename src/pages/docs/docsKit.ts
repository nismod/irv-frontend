import { createDocsKit } from '@/lib/mukhda/components/bespoke/site/docs/content/createDocsKit';
import { createDocsMarkdownLoaderFromGlob } from '@/lib/mukhda/components/bespoke/site/docs/content/docsLoadMarkdown';

import {
  DOC_GUIDE_SCOPE_DESCRIPTION,
  DOC_GUIDE_SCOPE_HREF,
  DOC_GUIDE_SECTIONS,
  DOC_NATIONAL_SCOPE_DESCRIPTION,
  DOC_NATIONAL_SCOPE_HREF,
  DOC_PAGES,
  DOC_SECTION_COPY,
  DOC_SECTION_ORDER,
} from '@/pages/docs/docCatalogue';
import { PRODUCT_SURFACE_NAME } from '@/pages/site/productCopy';

const loadMarkdown = createDocsMarkdownLoaderFromGlob(
  import.meta.glob('../../content/docs/**/*.md', {
    query: '?raw',
    import: 'default',
  }) as Record<string, () => Promise<string>>,
);

/**
 * Documentation under `/docs`: Guide (`guide`) then Metrics (`national`; UI
 * label from `PRODUCT_SURFACE_NAME`). Markdown is bundled via Vite glob from
 * `src/content/docs/`.
 */
export const docsKit = createDocsKit({
  hubHref: '/docs',
  hubLabel: 'Documentation',
  loadMarkdown,
  scopes: [
    {
      id: 'guide',
      label: 'Guide',
      href: DOC_GUIDE_SCOPE_HREF,
      description: DOC_GUIDE_SCOPE_DESCRIPTION,
      sections: DOC_GUIDE_SECTIONS.map((section) => ({
        id: section.id,
        title: section.title,
        pages: [],
      })),
    },
    {
      id: 'national',
      label: PRODUCT_SURFACE_NAME,
      href: DOC_NATIONAL_SCOPE_HREF,
      description: DOC_NATIONAL_SCOPE_DESCRIPTION,
      sections: DOC_SECTION_ORDER.map((id) => ({
        id,
        title: DOC_SECTION_COPY[id].title,
        description: DOC_SECTION_COPY[id].description,
        pages: DOC_PAGES.filter((entry) => entry.section === id).map((entry) => ({
          page: entry.page,
          navTitle: entry.navTitle,
        })),
      })),
    },
  ],
});
