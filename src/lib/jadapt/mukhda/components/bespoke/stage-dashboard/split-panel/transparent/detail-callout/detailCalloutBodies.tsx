import type { DescriptionListRow } from '@/lib/mukhda/components/bespoke/description/DescriptionList';
import { TypeText } from '@/lib/mukhda/components/bespoke/typography/TypeText';
import { typeClassName } from '@/lib/mukhda/utils/typography/typeClassName';

import type { DetailCalloutMetricRow } from './detailCalloutTypes';

type DetailCalloutMetricsProps = {
  rows: readonly DetailCalloutMetricRow[];
};

/**
 * Opinionated callout body: semibold value, then label. Optional year-style
 * prefix, muted inline `valueSuffix`, and muted caption under the value row.
 * Inline flow so long units wrap mid-phrase. Pass as `DetailCallout` children.
 */
export function DetailCalloutMetrics({ rows }: DetailCalloutMetricsProps) {
  if (rows.length === 0) {
    return null;
  }

  return (
    <div className="flex flex-col gap-(--muk-size-space-xs)">
      {rows.map((row, index) => (
        <div
          key={`${row.prefix ?? ''}-${row.value}-${row.label}-${index}`}
          className="flex min-w-0 flex-col gap-(--muk-size-space-xs)"
        >
          <div className="min-w-0 leading-none break-words">
            {row.prefix ? (
              <TypeText as="span" step="body" className="tabular-nums">
                {row.prefix}{' '}
              </TypeText>
            ) : null}
            <span
              className={typeClassName({
                step: 'body',
                weight: 'semibold',
                tabular: true,
              })}
            >
              {row.value}
            </span>
            {row.label ? (
              <TypeText as="span" step="body">
                {' '}
                {row.label}
              </TypeText>
            ) : null}
            {row.valueSuffix ? (
              <TypeText as="span" step="body" emphasis="muted" tabular>
                {row.valueSuffix}
              </TypeText>
            ) : null}
          </div>
          {row.caption ? (
            <TypeText as="p" step="meta" emphasis="muted" className="min-w-0 break-words">
              {row.caption}
            </TypeText>
          ) : null}
        </div>
      ))}
    </div>
  );
}

type DetailCalloutFieldsProps = {
  rows: readonly DescriptionListRow[];
};

/**
 * Opinionated callout body: muted `Label:` then value.
 * Same row type as `DescriptionList` — different layout. Pass as `DetailCallout` children.
 */
export function DetailCalloutFields({ rows }: DetailCalloutFieldsProps) {
  if (rows.length === 0) {
    return null;
  }

  return (
    <div className="flex flex-col gap-(--muk-size-space-xs)">
      {rows.map((row) => (
        <p key={row.label} className="min-w-0 leading-none break-words">
          <TypeText as="span" step="body" emphasis="muted">
            {row.label}:{' '}
          </TypeText>
          <span
            className={typeClassName({
              step: 'body',
              weight: 'medium',
            })}
            title={row.value}
          >
            {row.value}
          </span>
        </p>
      ))}
    </div>
  );
}
