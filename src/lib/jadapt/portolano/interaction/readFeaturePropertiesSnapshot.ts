function readFeatureProperties(feature: unknown): Record<string, unknown> | undefined {
  if (!feature || typeof feature !== 'object') {
    return undefined;
  }

  const properties = (feature as { properties?: unknown }).properties;
  if (!properties || typeof properties !== 'object') {
    return undefined;
  }

  return properties as Record<string, unknown>;
}

function formatFeaturePropertyValue(raw: unknown): string | undefined {
  if (raw == null) {
    return '';
  }

  if (typeof raw === 'string') {
    return raw.trim();
  }

  if (typeof raw === 'number' || typeof raw === 'boolean') {
    return String(raw);
  }

  return undefined;
}

/**
 * String, number, and boolean GeoJSON / MVT properties as trimmed strings.
 * Null and empty strings stay as `""` so callers can show a dash.
 * Objects and arrays are omitted.
 */
export function readFeaturePropertiesSnapshot(feature: unknown): Readonly<Record<string, string>> {
  const properties = readFeatureProperties(feature);
  if (!properties) {
    return {};
  }

  const snapshot: Record<string, string> = {};

  for (const [key, raw] of Object.entries(properties)) {
    const value = formatFeaturePropertyValue(raw);
    if (value !== undefined) {
      snapshot[key] = value;
    }
  }

  return snapshot;
}
