/**
 * One node in a documentation catalogue tree.
 * Leaves and section indexes set `href`. Groups may nest via `children`.
 */
export type DocsNavNode = {
  id: string;
  label: string;
  href?: string;
  children?: readonly DocsNavNode[];
};

/** True when `pathname` is this node or any descendant. */
export function docsNavNodeMatches(node: DocsNavNode, pathname: string): boolean {
  if (node.href != null && pathname === node.href) {
    return true;
  }
  return (node.children ?? []).some((child) => docsNavNodeMatches(child, pathname));
}

/**
 * Label for the mobile chrome strip: deepest matching node label, or fallback.
 */
export function docsNavActiveLabel(
  tree: readonly DocsNavNode[],
  pathname: string,
  fallback: string,
): string {
  let best: string | null = null;
  let bestDepth = -1;

  function walk(nodes: readonly DocsNavNode[], depth: number) {
    for (const node of nodes) {
      if (node.href != null && pathname === node.href) {
        if (depth >= bestDepth) {
          best = node.label;
          bestDepth = depth;
        }
      }
      if (node.children) {
        walk(node.children, depth + 1);
      }
    }
  }

  walk(tree, 0);
  return best ?? fallback;
}
