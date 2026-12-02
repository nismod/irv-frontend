/**
 * Finite bar length. `null` and non-finite values keep the category tick and
 * draw no bar and no end number. Zero is a real length.
 */
export function barMarkValue(value: number | null | undefined): number | null {
  if (value == null || !Number.isFinite(value)) {
    return null;
  }
  return value;
}

/** Finite lengths from a category list. Null rows are omitted. */
export function markedBarValues(items: readonly { value: number | null }[]): number[] {
  return items.flatMap((item) => {
    const value = barMarkValue(item.value);
    return value == null ? [] : [value];
  });
}

/** Rows that draw a bar, with `value` narrowed to a finite number. */
export function markedBarRows<T extends { value: number | null }>(
  items: readonly T[],
): (T & { value: number })[] {
  return items.flatMap((item) => {
    const value = barMarkValue(item.value);
    return value == null ? [] : [{ ...item, value }];
  });
}
