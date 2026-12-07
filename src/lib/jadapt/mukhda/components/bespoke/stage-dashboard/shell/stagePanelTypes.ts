/**
 * Grid inline size at which role mins can sit side-by-side (pair mode).
 * Below this, `stagePanelGrid.css` stack-fills non-full panels to 100% width.
 * Hardcoded in the CQ as `50.999rem` — container queries often ignore `var()`.
 */
export const STAGE_PANEL_PAIR_MIN = '51rem';
