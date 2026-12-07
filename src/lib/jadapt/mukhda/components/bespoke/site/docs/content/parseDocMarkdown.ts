/**
 * Parse and transform helpers for docs markdown.
 * Splits titles, collects outline headings, and stamps heading ids for articles.
 * Not a file loader and not where on-disk `.md` content lives.
 */

/**
 * Shared heading depth for outline links and markdown collectors.
 * `2` is `##`. `3` is `###`.
 */
export type DocsHeadingDepth = 2 | 3;

export type DocSource = {
  title: string;
  /** Markdown after the title line. The title is not repeated here. */
  body: string;
};

const TITLE_HEADING = /^#\s+(.+?)\s*$/;
const BODY_HEADING = /^(#{2,3})(?!#)\s+(.+?)\s*$/;
const FENCE = /^```/;

/** One `##` or `###` in a docs body, in document order. */
export type DocHeading = {
  id: string;
  label: string;
  depth: DocsHeadingDepth;
};

/**
 * `##` and `###` lines in a docs body, in document order.
 * Headings are plain text at the start of the line. A fenced block is not a heading.
 * `remarkDocHeadingIds` uses this same slug, so an outline link matches the article.
 * The slug is lowercase, with spaces and hyphens collapsed to one hyphen and
 * other punctuation dropped. A repeated slug gains `-2`, then `-3`.
 */
export function collectDocHeadings(markdown: string): DocHeading[] {
  const seen = new Map<string, number>();
  const headings: DocHeading[] = [];
  let fenced = false;

  for (const line of markdown.split('\n')) {
    if (FENCE.test(line)) {
      fenced = !fenced;
      continue;
    }
    if (fenced) {
      continue;
    }

    const match = BODY_HEADING.exec(line);
    if (match == null) {
      continue;
    }

    const label = match[2];
    if (label == null || label.length === 0) {
      continue;
    }

    headings.push({
      id: uniqueDocHeadingId(label, seen),
      label,
      depth: match[1]?.length === 2 ? 2 : 3,
    });
  }

  return headings;
}

type MdastNode = {
  type: string;
  depth?: number;
  value?: string;
  children?: MdastNode[];
  data?: { hProperties?: Record<string, string> };
};

/**
 * Remark plugin. Stamps the same ids as `collectDocHeadings` onto `h2` and `h3`.
 * The article reads the id from the node, so a second render cannot advance the count.
 */
export function remarkDocHeadingIds() {
  const seen = new Map<string, number>();
  return (tree: MdastNode) => {
    stampDocHeadingIds(tree, seen);
  };
}

function stampDocHeadingIds(node: MdastNode, seen: Map<string, number>) {
  if (node.type === 'heading' && (node.depth === 2 || node.depth === 3)) {
    const label = mdastText(node).trim();
    if (label.length > 0) {
      node.data = {
        ...node.data,
        hProperties: {
          ...node.data?.hProperties,
          id: uniqueDocHeadingId(label, seen),
        },
      };
    }
  }

  for (const child of node.children ?? []) {
    stampDocHeadingIds(child, seen);
  }
}

function mdastText(node: MdastNode): string {
  if (node.value != null) {
    return node.value;
  }
  return (node.children ?? []).map(mdastText).join('');
}

function uniqueDocHeadingId(label: string, seen: Map<string, number>): string {
  const base = label
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  const count = seen.get(base) ?? 0;
  seen.set(base, count + 1);
  return count === 0 ? base : `${base}-${count + 1}`;
}

/**
 * Splits a markdown doc into the page title and the body.
 * The title is the first line, and it must be a `#` heading, so the
 * page can render that heading once in the article header.
 */
export function splitDocTitle(markdown: string): DocSource {
  const newline = markdown.indexOf('\n');
  const firstLine = newline === -1 ? markdown : markdown.slice(0, newline);
  const match = TITLE_HEADING.exec(firstLine);
  const title = match?.[1];
  if (title == null || title.length === 0) {
    throw new Error('Documentation note is missing a title heading.');
  }

  const rest = newline === -1 ? '' : markdown.slice(newline + 1);
  return { title, body: rest.replace(/^\n/, '') };
}
