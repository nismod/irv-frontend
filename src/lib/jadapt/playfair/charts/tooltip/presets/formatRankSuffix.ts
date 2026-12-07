/**
 * Muted parenthesis with a leading space.
 * Rank marks, composition shares, and dual counterparts use this spelling.
 */
export function formatParenthetical(text: string): string {
  return ` (${text})`;
}

/**
 * Muted rank mark — the only `(#n)` spelling.
 * Used on chart tooltip titles (Size / Mix ranking), Total value rows when
 * `showTotal` is on, and selected ranking panel captions.
 */
export function formatRankSuffix(rank: number | null | undefined): string | undefined {
  return rank != null ? formatParenthetical(`#${rank}`) : undefined;
}
