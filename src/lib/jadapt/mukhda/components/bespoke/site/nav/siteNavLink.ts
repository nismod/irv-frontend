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
  children?: SiteNavLink[];
  /**
   * Mobile sheet only: replaces `children` there and may nest. Desktop keeps
   * `children` (or a plain link when it has none).
   */
  mobileChildren?: SiteNavLink[];
  /** Active only on this exact path, not its descendants (nested catalogues). */
  exact?: boolean;
};
