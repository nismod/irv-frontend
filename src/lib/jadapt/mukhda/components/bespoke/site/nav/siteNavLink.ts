export type SiteNavIconId =
  | 'home'
  | 'map'
  | 'chart-column'
  | 'book-open'
  | 'newspaper'
  | 'download'
  | 'info'
  | 'database'
  | 'library';

/** Primary nav config entry; optional `children` renders as a desktop dropdown and mobile accordion branch. */
export type SiteNavLink = {
  name: string;
  /**
   * Path used to mark the current item. `/` matches only itself. Any other
   * path also matches its descendants. The current path never includes a
   * hash, so a hash here stays inactive.
   */
  pathname: string;
  /**
   * Click destination when it differs from `pathname` — hash, query
   * (`?drawer=`), or another path. Leaf active matching uses this href’s
   * path + search (see `isNavLeafActive`). On a branch with `children`, the
   * desktop label links here and the dropdown still opens; the mobile sheet
   * label only toggles the children.
   */
  href?: string;
  openInNewTab?: boolean;
  /** String id resolved to a Lucide icon in `SiteNavBar` (keeps nav config serializable). */
  icon?: SiteNavIconId;
  children?: SiteNavLink[];
};
