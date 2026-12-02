export type SiteNavIconId =
  'home' | 'map' | 'chart-column' | 'book-open' | 'newspaper' | 'download';

/** Primary nav config entry; optional `children` renders as a desktop dropdown and mobile accordion branch. */
export type SiteNavLink = {
  name: string;
  pathname: string;
  openInNewTab?: boolean;
  /** String id resolved to a Lucide icon in `SiteNavBar` (keeps nav config serializable). */
  icon?: SiteNavIconId;
  children?: SiteNavLink[];
};
