/**
 * Collapsed Top/Bottom window for Map Detail ranking charts.
 * Map fill still uses every region in the series.
 */
export const NATIONAL_RANKING_LIMIT = 25;

/**
 * Overview Top/Bottom window — no Show all / expand.
 * Same choropleth series as Detail; only the paint window differs.
 */
export const NATIONAL_OVERVIEW_RANKING_LIMIT = 10;

/**
 * Soft cap on expanded ranking paint (Show more).
 * Below this finite count, expand is Show all (full list).
 * Series/boundaries fetches stay uncapped. Overview never expands.
 */
export const NATIONAL_RANKING_EXPAND_LIMIT = 100;
