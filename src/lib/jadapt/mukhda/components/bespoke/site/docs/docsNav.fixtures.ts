import type { DocsNavNode } from '@/lib/mukhda/components/bespoke/site/docs/docsNavNode';

/**
 * Two-level catalogue: Documentation hub leaf beside section groups
 * (same sibling shape as the product docs rail).
 */
export const DOCS_NAV_TREE_FIXTURE: readonly DocsNavNode[] = [
  { id: 'documentation', label: 'Overview', href: '/docs' },
  {
    id: 'guides',
    label: 'Guides',
    href: '/docs/guides',
    children: [
      { id: 'install', label: 'Install', href: '/docs/guides/install' },
      { id: 'configure', label: 'Configure', href: '/docs/guides/configure' },
      { id: 'deploy', label: 'Deploy', href: '/docs/guides/deploy' },
    ],
  },
  {
    id: 'reference',
    label: 'Reference',
    href: '/docs/reference',
    children: [
      { id: 'fields', label: 'Fields', href: '/docs/reference/fields' },
      { id: 'layout', label: 'Layout', href: '/docs/reference/layout' },
      { id: 'tokens', label: 'Tokens', href: '/docs/reference/tokens' },
    ],
  },
];

/**
 * Three-level catalogue for nesting stories (group → section → page).
 * Product-agnostic — not a stand-in for any real docs tree.
 */
export const DOCS_NAV_DEEP_TREE_FIXTURE: readonly DocsNavNode[] = [
  { id: 'documentation', label: 'Overview', href: '/docs' },
  {
    id: 'alpha',
    label: 'Alpha',
    href: '/docs/alpha',
    children: [
      {
        id: 'alpha-one',
        label: 'Section one',
        href: '/docs/alpha/one',
        children: [
          {
            id: 'alpha-one-a',
            label: 'Page A',
            href: '/docs/alpha/one/a',
          },
          {
            id: 'alpha-one-b',
            label: 'Page B',
            href: '/docs/alpha/one/b',
          },
        ],
      },
      {
        id: 'alpha-two',
        label: 'Section two',
        href: '/docs/alpha/two',
        children: [
          {
            id: 'alpha-two-a',
            label: 'Page C',
            href: '/docs/alpha/two/c',
          },
        ],
      },
    ],
  },
  {
    id: 'beta',
    label: 'Beta',
    href: '/docs/beta',
    children: [
      {
        id: 'beta-one',
        label: 'Section three',
        href: '/docs/beta/three',
        children: [
          {
            id: 'beta-one-a',
            label: 'Page D',
            href: '/docs/beta/three/d',
          },
        ],
      },
    ],
  },
];
