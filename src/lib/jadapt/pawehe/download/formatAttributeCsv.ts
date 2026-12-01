function escapeCsvCell(value: string): string {
  if (/[",\n\r]/.test(value)) {
    return `"${value.replace(/"/g, '""')}"`;
  }

  return value;
}

/**
 * Two-column `variable,value` CSV from a pick-time snapshot.
 * Keys stay as stored — callers own display labels.
 */
export function formatAttributeCsv(attributes: Readonly<Record<string, string>>): string {
  const header = 'variable,value';
  const body = Object.entries(attributes)
    .map(([variable, value]) => `${escapeCsvCell(variable)},${escapeCsvCell(value)}`)
    .join('\n');

  return body.length > 0 ? `${header}\n${body}` : header;
}
