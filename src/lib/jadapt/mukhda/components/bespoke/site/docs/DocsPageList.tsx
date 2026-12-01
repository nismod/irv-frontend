import { TextLink } from '@/lib/mukhda/components/bespoke/link/TextLink';

/**
 * Page links in a docs hub or section index.
 * Uses `TextLink` `presentation="reading"` so list items match reading-column
 * type (not dense stage UI). In-article citations stay plain anchors in
 * `DocsArticle`.
 */
export function DocsPageList({ pages }: { pages: readonly { href: string; title: string }[] }) {
  return (
    <div className="flex flex-col items-start gap-(--muk-size-space-xs)">
      {pages.map((page) => (
        <TextLink key={page.href} href={page.href} presentation="reading">
          {page.title}
        </TextLink>
      ))}
    </div>
  );
}
