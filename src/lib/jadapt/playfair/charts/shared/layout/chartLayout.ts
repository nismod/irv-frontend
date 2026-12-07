import type { YearSeriesPoint } from '@/lib/playfair/charts/shared/interaction/chartTypes';

export const DEFAULT_LABEL_MAX_LENGTH = 18;

const LABEL_ELLIPSIS = '…';

/**
 * Minimum letters an ellipsis must replace. One or two (`Stor…` for `Storm`)
 * reads longer than the full word and is often wider to paint.
 */
const MIN_ELLIPSIS_OMITTED_CHARS = 3;

function ellipsisOmitsEnough(label: string, fit: number): boolean {
  return label.length - fit >= MIN_ELLIPSIS_OMITTED_CHARS;
}

export function truncateLabel(label: string, maxLength: number) {
  if (label.length <= maxLength) {
    return label;
  }

  const fit = Math.max(1, maxLength - 1);
  if (!ellipsisOmitsEnough(label, fit)) {
    return label;
  }

  return `${label.slice(0, fit)}${LABEL_ELLIPSIS}`;
}

/**
 * Ellipsis `label` so `measureWidth` is at most `maxWidthPx`.
 * SVG ticks cannot CSS-truncate; this is the layout-time equivalent.
 * Keeps the full label when the ellipsis would not shorten it.
 */
export function truncateToWidth(
  label: string,
  maxWidthPx: number,
  measureWidth: (text: string) => number,
): string {
  if (maxWidthPx <= 0) {
    return '';
  }

  const fullWidth = measureWidth(label);
  if (fullWidth <= maxWidthPx) {
    return label;
  }

  if (measureWidth(LABEL_ELLIPSIS) >= maxWidthPx) {
    return LABEL_ELLIPSIS;
  }

  let low = 0;
  let high = label.length;
  let fit = 0;

  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    const candidate = `${label.slice(0, mid)}${LABEL_ELLIPSIS}`;
    if (measureWidth(candidate) <= maxWidthPx) {
      fit = mid;
      low = mid + 1;
    } else {
      high = mid - 1;
    }
  }

  if (fit === 0) {
    return LABEL_ELLIPSIS;
  }

  const truncated = `${label.slice(0, fit)}${LABEL_ELLIPSIS}`;
  if (!ellipsisOmitsEnough(label, fit) || measureWidth(truncated) >= fullWidth) {
    return label;
  }

  return truncated;
}

type WrapTextToWidthOptions = {
  maxWidthPx: number;
  /** Cap wrapped lines; remainder ellipsizes on the last line. Default 1. */
  maxLines?: number;
  measureWidth: (text: string) => number;
};

/**
 * Word-wrap `text` to `maxWidthPx` for up to `maxLines`.
 * SVG `<text>` does not wrap — callers paint each string as a `<tspan>`.
 * Oversized tokens and overflow past `maxLines` use `truncateToWidth`.
 * `maxLines <= 1` matches single-line `truncateToWidth`.
 */
export function wrapTextToWidth(
  text: string,
  { maxWidthPx, maxLines = 1, measureWidth }: WrapTextToWidthOptions,
): string[] {
  const linesCap = Math.max(1, Math.floor(maxLines));
  if (maxWidthPx <= 0) {
    return [''];
  }

  if (linesCap === 1) {
    return [truncateToWidth(text, maxWidthPx, measureWidth)];
  }

  const trimmed = text.trim();
  if (trimmed === '') {
    return [''];
  }

  if (measureWidth(trimmed) <= maxWidthPx) {
    return [trimmed];
  }

  const words = trimmed.split(/\s+/);
  const lines: string[] = [];
  let current = '';

  const pushCurrent = () => {
    if (current !== '') {
      lines.push(current);
      current = '';
    }
  };

  for (let i = 0; i < words.length; i += 1) {
    const word = words[i];
    const remainingSlots = linesCap - lines.length;
    const isLastSlot = remainingSlots <= 1;
    const restFromHere = words.slice(i).join(' ');

    if (isLastSlot) {
      const candidate = current === '' ? restFromHere : `${current} ${restFromHere}`;
      lines.push(truncateToWidth(candidate, maxWidthPx, measureWidth));
      current = '';
      break;
    }

    if (measureWidth(word) > maxWidthPx) {
      pushCurrent();
      if (lines.length >= linesCap - 1) {
        const rest = words.slice(i).join(' ');
        lines.push(truncateToWidth(rest, maxWidthPx, measureWidth));
        current = '';
        break;
      }
      lines.push(truncateToWidth(word, maxWidthPx, measureWidth));
      continue;
    }

    const next = current === '' ? word : `${current} ${word}`;
    if (measureWidth(next) <= maxWidthPx) {
      current = next;
      continue;
    }

    pushCurrent();
    current = word;
  }

  pushCurrent();

  return lines.length > 0 ? lines : [''];
}

export function adaptiveLabelMaxLength(
  leftMargin: number,
  characterWidth: number,
  fallback = DEFAULT_LABEL_MAX_LENGTH,
) {
  return Math.max(
    fallback,
    Math.min(48, Math.floor(Math.max(0, leftMargin - 22) / characterWidth)),
  );
}

export function isDefinedYearSeriesPoint(point: YearSeriesPoint): point is {
  year: number;
  value: number;
} {
  return point.value !== null && Number.isFinite(point.value);
}

export function normalizeYearSeriesPoints(points: YearSeriesPoint[]) {
  const byYear = new Map<number, number | null>();

  for (const point of points) {
    byYear.set(point.year, point.value);
  }

  return [...byYear.entries()]
    .sort(([leftYear], [rightYear]) => leftYear - rightYear)
    .map(([year, value]) => ({ year, value }));
}
