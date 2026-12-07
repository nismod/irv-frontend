import type { TypeTone } from './typeScale';

const TONE_FG: Record<TypeTone, string> = {
  positive: 'text-[color:var(--muk-color-delta-positive)]',
  negative: 'text-[color:var(--muk-color-delta-negative)]',
  neutral: 'text-[color:var(--muk-color-delta-neutral)]',
};

/** Foreground class for signed or status tone. */
export function typeToneClassName(tone: TypeTone) {
  return TONE_FG[tone];
}
