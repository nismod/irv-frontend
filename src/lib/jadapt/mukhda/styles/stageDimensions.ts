/** Primitive layout sizes — must match `--muk-stage-size-*` in `lib/mukhda/styles/tokens.css`. */
export const MUK_STAGE_SIZE_RAIL_WIDTH = '3rem';
export const MUK_STAGE_SIZE_SIDEBAR_WIDTH = '32rem';
export const MUK_STAGE_SPLIT_OPAQUE_MIN_WIDTH_PX = 490;
export const MUK_STAGE_SPLIT_OPAQUE_DEFAULT_WIDTH_PX = 490;
export const MUK_STAGE_SPLIT_OPAQUE_MIN_HEIGHT_PX = 120;
export const MUK_STAGE_SPLIT_OPAQUE_DEFAULT_HEIGHT_PX = 320;

/** Matches `--muk-stage-size-chrome-transition-ms`. */
export const MUK_STAGE_CHROME_TRANSITION_MS = 200;

export const mukStageCssVars = {
  railWidth: '--muk-stage-rail-width',
  sidebarWidth: '--muk-stage-sidebar-width',
  chromeTransitionDuration: '--muk-stage-chrome-transition-duration',
} as const;

const stageChromeTransitionClass =
  'ease-linear duration-[var(--muk-stage-chrome-transition-duration)]';

/** Width animation for drawer column shell. */
export const stageWidthTransitionClass = `transition-[width] ${stageChromeTransitionClass}`;

/** Slide transform for desktop drawer beside rail. */
export const stageDrawerSlideTransitionClass = `md:transition-transform ${stageChromeTransitionClass}`;
