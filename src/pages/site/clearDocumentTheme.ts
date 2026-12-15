const THEME_CLASSES = ['light', 'dark'] as const;

/**
 * Removes mukhda theme classes from `<html>` so an island visit does not leave
 * `dark` (or `light`) on the document when the user returns to MUI routes.
 */
export function clearDocumentTheme() {
  const root = document.documentElement;
  root.classList.remove(...THEME_CLASSES);
  root.style.removeProperty('color-scheme');
}
