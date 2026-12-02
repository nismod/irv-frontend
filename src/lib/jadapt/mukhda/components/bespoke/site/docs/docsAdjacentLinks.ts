import type { DocsNavNode } from '@/lib/mukhda/components/bespoke/site/docs/docsNavNode';

/** One neighbour in catalogue order for `DocsPager`. */
export type DocsAdjacentLink = {
  href: string;
  label: string;
};

export type DocsAdjacentLinks = {
  prev: DocsAdjacentLink | null;
  next: DocsAdjacentLink | null;
};

/**
 * Prev/next links for the current pathname from a docs catalogue tree.
 * Flattens every node with `href` in DFS preorder (section hub, then children)—
 * the same order as the catalogue rail. Product-agnostic; pair with `DocsPager`.
 */
export function docsAdjacentLinks(
  tree: readonly DocsNavNode[],
  pathname: string,
): DocsAdjacentLinks {
  const flat: DocsAdjacentLink[] = [];

  function walk(nodes: readonly DocsNavNode[]) {
    for (const node of nodes) {
      if (node.href != null) {
        flat.push({ href: node.href, label: node.label });
      }
      if (node.children) {
        walk(node.children);
      }
    }
  }

  walk(tree);

  const index = flat.findIndex((item) => item.href === pathname);
  if (index < 0) {
    return { prev: null, next: null };
  }

  return {
    prev: index > 0 ? (flat[index - 1] ?? null) : null,
    next: index < flat.length - 1 ? (flat[index + 1] ?? null) : null,
  };
}
