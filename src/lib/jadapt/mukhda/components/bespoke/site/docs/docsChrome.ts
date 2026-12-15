/**
 * Docs catalogue rail/panel surface.
 * Light: muted wash. Dark: `--muk-drawer-header-bg` so the rail reads quieter
 * against page background. No border — wash alone separates from the reading
 * column. Do not apply to prose or “On this page”.
 */
export const docsNavSurfaceClassName = 'bg-muted/40 dark:bg-(--muk-drawer-header-bg)';

/**
 * Mobile docs catalogue Sheet body.
 * Same size contract as the site nav sheet, but page/docs surface — not the
 * green `--muk-shell-navbar-bg` bar (that bar remaps text via
 * `[data-site-nav-sheet]` and must not wrap DocsNav muted links).
 */
export const docsMobileCatalogueSheetClassName =
  'gap-0 rounded-none p-0 shadow-none w-[20rem] max-w-[85vw] border-border bg-background sm:max-w-[20rem] [&_[data-slot=sheet-close]]:rounded-none [&_[data-slot=sheet-close]]:text-muted-foreground [&_[data-slot=sheet-close]]:hover:text-foreground';
