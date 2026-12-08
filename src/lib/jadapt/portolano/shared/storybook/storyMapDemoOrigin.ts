/**
 * Storybook-only tile demo origin. Set `ARM_MAP_DEMO_ORIGIN` when starting
 * Storybook so `/api/tiles`, `/api/colormap`, and `/vector/data` proxy to a
 * tile host. Shared map helpers never bake in a product hostname.
 *
 * Storybook `viteFinal` replaces `process.env.ARM_MAP_DEMO_ORIGIN` with a
 * string literal at build time — read it directly (no `typeof process` guard).
 */
export function resolveStoryMapDemoOrigin(): string | null {
  const origin = process.env.ARM_MAP_DEMO_ORIGIN?.trim();
  return origin ? origin.replace(/\/$/, '') : null;
}

export function isStoryMapDemoOriginConfigured(): boolean {
  return resolveStoryMapDemoOrigin() != null;
}
