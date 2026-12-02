/**
 * Canonical number-formatting entry for playfair and consumers (pawehe legends,
 * chart axes/tooltips). Compile a {@link NumberFormatSpec}; do not add parallel
 * resolve/policy layers.
 */

import { formatCompact, formatSignedCompact } from '../engine/compact';
import { createD3Formatter } from '../engine/d3Format';
import {
  formatCommas,
  formatDecimalLocale,
  formatInteger,
  formatPercentLocale,
} from '../engine/localeFormat';
import type { NumberFormatSpec, NumberFormatter } from './numberFormatSpec';

const formatterCache = new Map<string, NumberFormatter>();

/** Stable cache key for a spec object (order-sensitive for nested signed.of). */
function specCacheKey(spec: NumberFormatSpec): string {
  return JSON.stringify(spec);
}

/**
 * Returns a formatter for the given spec. Results are cached by spec shape.
 * Assumes finite numeric input; use formatOrMissing at UI boundaries.
 */
export function createNumberFormatter(spec: NumberFormatSpec): NumberFormatter {
  const key = specCacheKey(spec);
  const cached = formatterCache.get(key);

  if (cached) {
    return cached;
  }

  const formatter = compileNumberFormatter(spec);
  formatterCache.set(key, formatter);
  return formatter;
}

function compileNumberFormatter(spec: NumberFormatSpec): NumberFormatter {
  switch (spec.kind) {
    case 'compact':
      return (value) => {
        const core = formatCompact(value, {
          decimals: spec.decimals,
          trimZeros: spec.trimZeros,
        });
        return `${spec.prefix ?? ''}${core}${spec.suffix ?? ''}`;
      };
    case 'integer':
      return (value) => formatInteger(value, spec.locale);
    case 'decimal':
      return (value) => {
        if (spec.compactFrom !== undefined && Math.abs(value) >= spec.compactFrom) {
          const core = formatCompact(value, {
            decimals: spec.compactDecimals ?? spec.places,
          });
          return `${spec.prefix ?? ''}${core}${spec.suffix ?? ''}`;
        }

        const core = formatDecimalLocale(
          value,
          spec.places,
          spec.locale ?? 'en-US',
          spec.trimZeros ?? false,
        );
        return `${spec.prefix ?? ''}${core}${spec.suffix ?? ''}`;
      };
    case 'full':
      return (value) => formatCommas(value, spec.locale);
    case 'percent':
      return (value) => formatPercentLocale(value, spec.decimals ?? 0, spec.locale ?? 'en-US');
    case 'd3':
      return createD3Formatter(spec.pattern);
    case 'signed':
      return createSignedFormatter(spec.of);
    default: {
      const _exhaustive: never = spec;
      return _exhaustive;
    }
  }
}

function createSignedFormatter(of: NumberFormatSpec): NumberFormatter {
  const formatAbsolute = createNumberFormatter(of);

  return (value) => {
    if (value === 0) {
      return formatAbsolute(0);
    }

    if (of.kind === 'compact') {
      return formatSignedCompact(value, {
        decimals: of.decimals,
        trimZeros: of.trimZeros,
      });
    }

    const absolute = formatAbsolute(Math.abs(value));
    if (value > 0) {
      return `+${absolute}`;
    }

    return `-${absolute}`;
  };
}
