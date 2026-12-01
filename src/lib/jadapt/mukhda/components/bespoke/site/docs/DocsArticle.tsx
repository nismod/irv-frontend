import type { ReactNode } from 'react';
import type { Components } from 'react-markdown';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

import { AppLink as Link } from '@/lib/mukhda/components/bespoke/link/AppLink';
import { siteFocusRingClassName } from '@/lib/mukhda/components/bespoke/site/chrome/siteFocusRing';
import { remarkDocHeadingIds } from '@/lib/mukhda/components/bespoke/site/docs/content/parseDocMarkdown';
import {
  siteProseBodyType,
  siteProseH2SurfaceLevel,
  siteProseH3Type,
  siteProseStrongType,
} from '@/lib/mukhda/components/bespoke/site/siteReadingType';
import { SurfaceTitle } from '@/lib/mukhda/components/bespoke/typography/SurfaceTitle';
import { TypeText } from '@/lib/mukhda/components/bespoke/typography/TypeText';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/lib/mukhda/components/shadcn/table';
import { cn } from '@/lib/mukhda/utils/shadcn/utils';

/**
 * Keeps a jumped heading clear of the sticky site header.
 * Clearance matches `DOCS_READING_LINE_BELOW_HEADER_PX` / `--muk-size-space-md`.
 */
const HEADING_SCROLL = 'scroll-mt-[calc(var(--muk-header-height)+var(--muk-size-space-md))]';

const docLinkClassName = cn(
  siteFocusRingClassName,
  'break-words text-(--muk-text-link-fg) underline underline-offset-2 hover:text-(--muk-text-link-hover-fg)',
);

/**
 * Renders the body of a documentation note.
 * The route renders the `#` title, so this component starts at the first `##`.
 * Heading ids come from `remarkDocHeadingIds`, the same slugs as
 * `collectDocHeadings`, so the outline links land on these elements.
 * Prose size/weight come from `siteReadingType` (site reading recipe). Tables
 * keep the Table shell’s `body` size — denser than reading prose.
 * Links are citations (link fg tokens), not hub page lists — those use
 * `DocsPageList` at reading size.
 */
export function DocsArticle({ markdown }: { markdown: string }) {
  return (
    <div className="flex flex-col gap-(--muk-size-space-sm) [&>h2]:pt-(--muk-size-space-lg) [&>h2:first-child]:pt-0 [&>h3]:pt-(--muk-size-space-sm)">
      <ReactMarkdown remarkPlugins={[remarkGfm, remarkDocHeadingIds]} components={docComponents}>
        {markdown}
      </ReactMarkdown>
    </div>
  );
}

const docComponents: Components = {
  h2: ({ children, id }) => (
    <SurfaceTitle id={id} level={siteProseH2SurfaceLevel} as="h2" className={HEADING_SCROLL}>
      {children}
    </SurfaceTitle>
  ),
  h3: ({ children, id }) => (
    <TypeText id={id} as="h3" {...siteProseH3Type} className={HEADING_SCROLL}>
      {children}
    </TypeText>
  ),
  p: ({ children }) => (
    <TypeText as="p" {...siteProseBodyType}>
      {children}
    </TypeText>
  ),
  ul: ({ children }) => (
    <TypeText as="ul" {...siteProseBodyType} className="list-disc pl-(--muk-size-space-md)">
      {children}
    </TypeText>
  ),
  ol: ({ children }) => (
    <TypeText as="ol" {...siteProseBodyType} className="list-decimal pl-(--muk-size-space-md)">
      {children}
    </TypeText>
  ),
  a: ({ href, children }) => <DocLink href={href}>{children}</DocLink>,
  strong: ({ children }) => (
    <TypeText as="strong" {...siteProseStrongType}>
      {children}
    </TypeText>
  ),
  em: ({ children }) => <em className="italic">{children}</em>,
  code: ({ className, children }) => <code className={cn('font-mono', className)}>{children}</code>,
  pre: ({ children }) => (
    <pre className="overflow-x-auto bg-muted p-(--muk-padding-compact) font-mono text-[length:var(--muk-type-size-meta)]">
      {children}
    </pre>
  ),
  table: ({ children }) => <Table>{children}</Table>,
  thead: ({ children }) => <TableHeader>{children}</TableHeader>,
  tbody: ({ children }) => <TableBody>{children}</TableBody>,
  tr: ({ children }) => <TableRow>{children}</TableRow>,
  th: ({ children }) => <TableHead>{children}</TableHead>,
  // Wrap citations. The table shell still scrolls when a row is wider.
  td: ({ children }) => <TableCell className="align-top whitespace-normal">{children}</TableCell>,
};

/**
 * Inline citation. Same-origin `/…` paths use `AppLink`; http(s) open in a
 * new tab; hash and other hrefs stay plain anchors.
 */
function DocLink({ href, children }: { href?: string; children?: ReactNode }) {
  if (href != null && /^https?:\/\//i.test(href)) {
    return (
      <a href={href} className={docLinkClassName} target="_blank" rel="noreferrer noopener">
        {children}
      </a>
    );
  }

  if (href != null && href.startsWith('/') && !href.startsWith('//')) {
    return (
      <Link href={href} className={docLinkClassName}>
        {children}
      </Link>
    );
  }

  return (
    <a href={href} className={docLinkClassName}>
      {children}
    </a>
  );
}
