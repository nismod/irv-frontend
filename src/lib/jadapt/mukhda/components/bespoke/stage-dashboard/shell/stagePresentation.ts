/** Where drawer content renders — overlay panel beside rail, or scroll panel on the primary surface. */
export type StagePresentation = 'overlay' | 'scroll';

/** Which surface mode applies to a drawer key — route registry passes scroll drawer keys. */
export function presentationForDrawer<T extends string>(
  drawer: T,
  scrollDrawers: ReadonlySet<T>,
): StagePresentation {
  return scrollDrawers.has(drawer) ? 'scroll' : 'overlay';
}

/** True when the primary surface is the scroll panel beside the rail. */
export function isScrollPresentation(presentation: StagePresentation): boolean {
  return presentation === 'scroll';
}
