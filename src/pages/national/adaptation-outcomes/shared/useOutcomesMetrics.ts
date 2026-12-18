import { useQueries } from '@tanstack/react-query';

import type { FloodProtectionCost } from '@/pages/national/adaptation-outcomes/flood-protection/floodProtectionCopy';
import type {
  BenefitKind,
  OutcomeMetric,
  OutcomeSector,
  OutcomeWealthGroup,
} from '@/pages/national/adaptation-outcomes/outcome-metric/outcomeMetric';
import {
  fetchOutcomesSeries,
  type OutcomesScenarioDims,
  type OutcomesSeriesResponse,
} from '@/pages/national/adaptation-outcomes/shared/fetchOutcomes';
import type { OutcomesCardId } from '@/pages/national/adaptation-outcomes/shared/outcomesCard';
import { outcomesDisplayEncodings } from '@/pages/national/adaptation-outcomes/shared/outcomesSeriesEncoding';
import type { UrbanisationThreshold } from '@/pages/national/adaptation-outcomes/urbanisation-threshold/urbanisationThreshold';
import { NATIONAL_QUERY_CACHE } from '@/pages/national/api/nationalApi';
import { nationalQueryKeys } from '@/pages/national/api/nationalQueryKeys';
import type { NationalAdminLevel } from '@/pages/national/catalogue/nationalAdminLevel';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import type { DesignFlood } from '@/pages/national/shared/controls/returnPeriod';

export type OutcomesMetricSession = {
  metric: OutcomeMetric;
  benefitKind: BenefitKind;
  sector: OutcomeSector;
  wealthGroup: OutcomeWealthGroup;
  floodCost?: FloodProtectionCost;
  urbanisation?: UrbanisationThreshold;
  designFlood?: DesignFlood;
};

const IDLE_OUTCOMES_SERIES_KEY = ['national', 'metrics', 'adaptation-outcomes', 'idle'] as const;

/**
 * Published series for the active Metric encoding. BCR also loads economic
 * avoided benefits so the client can form the ratio.
 */
export function useOutcomesMetrics(
  card: OutcomesCardId,
  iso3: NationalIso3,
  adminLevel: NationalAdminLevel,
  session: OutcomesMetricSession,
  enabled: boolean,
) {
  const encodings = outcomesDisplayEncodings(
    card,
    session.metric,
    session.benefitKind,
    session.sector,
    session.wealthGroup,
    session.floodCost ?? 'central',
  );
  const scenario: OutcomesScenarioDims = {
    urbanisation: session.urbanisation,
    designFlood: session.designFlood,
  };
  const benefitEncoding = encodings.benefitForBcr;
  const benefitEnabled = enabled && benefitEncoding != null;

  const results = useQueries({
    queries: [
      {
        queryKey: nationalQueryKeys.outcomesSeries(
          card,
          iso3,
          adminLevel,
          encodings.primary,
          scenario,
        ),
        queryFn: ({ signal }: { signal?: AbortSignal }) =>
          fetchOutcomesSeries(card, iso3, adminLevel, encodings.primary, scenario, signal),
        enabled,
        ...NATIONAL_QUERY_CACHE,
      },
      {
        queryKey: benefitEncoding
          ? nationalQueryKeys.outcomesSeries(card, iso3, adminLevel, benefitEncoding, scenario)
          : IDLE_OUTCOMES_SERIES_KEY,
        queryFn: ({ signal }: { signal?: AbortSignal }) =>
          fetchOutcomesSeries(card, iso3, adminLevel, benefitEncoding!, scenario, signal),
        enabled: benefitEnabled,
        ...NATIONAL_QUERY_CACHE,
      },
    ],
  });

  const primary = results[0];
  const benefit = results[1];

  return {
    primary: primary.data as OutcomesSeriesResponse | undefined,
    benefit: benefitEnabled ? (benefit.data as OutcomesSeriesResponse | undefined) : undefined,
    isPending: primary.isPending || (benefitEnabled && benefit.isPending),
    isFetching: primary.isFetching || (benefitEnabled && benefit.isFetching),
    isError: primary.isError || (benefitEnabled && benefit.isError),
    isPlaceholderData: false as const,
    encodings,
  };
}
