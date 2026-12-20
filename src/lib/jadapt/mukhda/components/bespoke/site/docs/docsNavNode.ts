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
