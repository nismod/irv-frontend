import type { SiteFooterSponsor } from './SiteFooterSponsors';

/**
 * Tiny SVG data-URI marks for SiteFooter Storybook only.
 * Avoids network fetches and product `public/brands` paths.
 */
function markDataUri(label: string, fill: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="160" height="48" viewBox="0 0 160 48" role="img"><rect width="160" height="48" rx="4" fill="${fill}"/><text x="80" y="30" text-anchor="middle" fill="#fff" font-family="system-ui,sans-serif" font-size="14">${label}</text></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

const STORY_COLUMNS = [
  {
    title: 'Explore',
    links: [
      { href: '/global', label: 'Global' },
      { href: '/national', label: 'National' },
      { href: '/docs', label: 'Documentation' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { href: '/privacy', label: 'Privacy' },
      {
        href: 'https://example.com',
        label: 'External',
        external: true,
      },
    ],
  },
] as const;

/** Shared columns + legal for sponsor layout stories. */
export const storyFooterChrome = {
  columns: STORY_COLUMNS,
  legal: '© 2026 Example Research Lab',
} as const;

/**
 * Extra link columns so the mark cluster is likelier to wrap to its own row
 * at medium Storybook widths (content-driven layout demo).
 */
export const storyFooterWideColumns = {
  columns: [
    ...STORY_COLUMNS,
    {
      title: 'Resources',
      links: [
        { href: '/guides', label: 'Guides' },
        { href: '/api', label: 'API' },
        { href: '/changelog', label: 'Changelog' },
      ],
    },
    {
      title: 'Project',
      links: [
        { href: '/about', label: 'About' },
        { href: '/contact', label: 'Contact' },
      ],
    },
  ],
  legal: storyFooterChrome.legal,
} as const;

export const storySponsorsOne: readonly SiteFooterSponsor[] = [
  {
    href: 'https://example.com/a',
    src: markDataUri('Org A', '#334155'),
    alt: 'Organisation A',
  },
];

export const storySponsorsThree: readonly SiteFooterSponsor[] = [
  {
    href: 'https://example.com/a',
    src: markDataUri('Org A', '#334155'),
    srcDark: markDataUri('Org A', '#94a3b8'),
    alt: 'Organisation A',
  },
  {
    href: 'https://example.com/b',
    src: markDataUri('Org B', '#0f766e'),
    srcDark: markDataUri('Org B', '#5eead4'),
    alt: 'Organisation B',
  },
  {
    href: 'https://example.com/c',
    src: markDataUri('Org C', '#9a3412'),
    alt: 'Organisation C',
  },
];

/** Five+ marks — wide cluster (drops as a unit; may wrap marks when tight). */
export const storySponsorsMany: readonly SiteFooterSponsor[] = [
  ...storySponsorsThree,
  {
    href: 'https://example.com/d',
    src: markDataUri('Org D', '#1d4ed8'),
    alt: 'Organisation D',
  },
  {
    href: 'https://example.com/e',
    src: markDataUri('Org E', '#7e22ce'),
    alt: 'Organisation E',
  },
  {
    href: 'https://example.com/f',
    src: markDataUri('Org F', '#be123c'),
    alt: 'Organisation F',
  },
];
