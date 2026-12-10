import { createNumberFormatter } from '@/lib/playfair/format/spec/createNumberFormatter';

const concentrationIndexFormatter = createNumberFormatter({
  kind: 'signed',
  of: { kind: 'decimal', places: 3 },
});

/** Signed concentration index. Neutral — positive is not “good”. */
export function formatConcentrationIndex(value: number): string {
  return concentrationIndexFormatter(value);
}
