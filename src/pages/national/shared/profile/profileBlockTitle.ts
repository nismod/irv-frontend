/**
 * Shared national profile chrome and chart subtitle helpers.
 * Layer identity and measure titles live on each chart / figure header.
 * The place and admin level sit on a subtitle, not in the title.
 */

export const NATIONAL_PROFILE_TITLE = 'National Profile';
export const REGIONAL_PROFILE_TITLE = 'Regional Profile';

/** Status panel / StatBlock — layer identity is already in the figure header. */
export const NATIONAL_PROFILE_EMPTY = 'No profile for this place.';
export const NATIONAL_PROFILE_ERROR = 'Could not load the profile.';

export const NATIONAL_RETURN_PERIOD_CURVE_ERROR = 'Could not load the return-period curve.';

/** Pin-aware profile title. The place name is `placeScopeSubtitle`, not this string. */
export function profileBlockTitle(selectedAdmId: string | null): string {
  return selectedAdmId == null ? NATIONAL_PROFILE_TITLE : REGIONAL_PROFILE_TITLE;
}

/**
 * One subtitle line: ``North Horr · Admin 2`` or ``Kenya · Admin 0``.
 * Falls back to the level alone while a pinned name is still loading,
 * so the header stays one subtitle tall.
 */
export function placeScopeSubtitle(
  placeName: string | null | undefined,
  levelLabel: string,
): string {
  const name = placeName?.trim();
  return name ? `${name} · ${levelLabel}` : levelLabel;
}

/**
 * Place and admin level, then each control this chart follows.
 * ``Kenya · Admin 0 · RP10`` or ``Kenya · Admin 0 · Average Annual Exposure``.
 * Blank parts are dropped, so an overview chart can pass an empty place
 * and keep only the control (`RP10`).
 */
export function chartSubtitle(placeScope: string, ...details: readonly string[]): string {
  return [placeScope, ...details]
    .map((part) => part.trim())
    .filter((part) => part.length > 0)
    .join(' · ');
}

/**
 * Ranking panel title: measure + region category axis.
 * Pass the same measure noun used for map / Size legend (`Flooded Area`),
 * not a precomposed “by Region” string. Admin grain stays on the subtitle.
 */
export function rankingChartTitle(measure: string): string {
  return `${measure} by Region`;
}
