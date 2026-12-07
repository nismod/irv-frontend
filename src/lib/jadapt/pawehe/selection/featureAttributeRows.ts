/** Shown when a preferred or snapshot attribute is missing or blank. */
export const EMPTY_ATTRIBUTE_VALUE = '—';

export type FeatureAttributeRow = {
  label: string;
  value: string;
};

export type FeatureAttributeRowsOptions = {
  attributes: Readonly<Record<string, string>>;
  /** Always listed first, even when absent from `attributes`. */
  preferredKeys: readonly string[];
  /** Overrides Title Case for specific keys. */
  labels?: Readonly<Record<string, string>>;
};

/**
 * Blank or missing pick values become an em dash so a row still renders.
 */
export function displayAttributeValue(value: string | undefined): string {
  return value != null && value.length > 0 ? value : EMPTY_ATTRIBUTE_VALUE;
}

/**
 * Label for a pick-time property key.
 * Known keys use `labels`; others are snake_case split into Title Case.
 */
export function formatAttributeLabel(
  key: string,
  labels?: Readonly<Record<string, string>>,
): string {
  if (labels && key in labels) {
    return labels[key]!;
  }

  return key
    .split('_')
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

/**
 * Preferred keys first (dashed when missing), then remaining snapshot keys A–Z.
 */
export function featureAttributeRows({
  attributes,
  preferredKeys,
  labels,
}: FeatureAttributeRowsOptions): FeatureAttributeRow[] {
  const preferred = new Set(preferredKeys);
  const extraKeys = Object.keys(attributes)
    .filter((key) => !preferred.has(key))
    .sort();
  const orderedKeys = [...preferredKeys, ...extraKeys];

  return orderedKeys.map((key) => ({
    label: formatAttributeLabel(key, labels),
    value: displayAttributeValue(attributes[key]),
  }));
}
