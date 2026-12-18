import { createNumberFormatter } from '@/lib/playfair/format/spec/createNumberFormatter';
import type { NumberFormatter } from '@/lib/playfair/format/spec/numberFormatSpec';

import type { FloodCardId } from '@/pages/national/adaptation-potential/flood/floodCard';
import { NATIONAL_LAYER_IDS } from '@/pages/national/catalogue/nationalLayers';
import { compactKmFormatter, kmFormatter } from '@/pages/national/shared/format/kmFormat';

/** Size-legend unit for FLOPROS protection standard. */
export const YEARS_LABEL = 'years';

/**
 * Protection standard (return-period years) — one decimal.
 * Values are fractional modes, not discrete RP ladder ids.
 */
export const yearsFormatter = createNumberFormatter({
  kind: 'decimal',
  places: 1,
});

/** Formatters keyed by flood card — map hover, ranking, and profile cells. */
export function floodValueFormatter(card: FloodCardId): NumberFormatter {
  switch (card) {
    case NATIONAL_LAYER_IDS.existingFloodProtection:
      return yearsFormatter;
    case NATIONAL_LAYER_IDS.riverNetworkContext:
      return kmFormatter;
  }
}

/** Bar-end marks keyed by flood card. */
export function floodBarEndFormatter(card: FloodCardId): NumberFormatter {
  switch (card) {
    case NATIONAL_LAYER_IDS.existingFloodProtection:
      return yearsFormatter;
    case NATIONAL_LAYER_IDS.riverNetworkContext:
      return compactKmFormatter;
  }
}
