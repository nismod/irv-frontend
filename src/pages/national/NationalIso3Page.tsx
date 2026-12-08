import { Navigate, useParams, useSearchParams } from 'react-router-dom';

import {
  DEFAULT_NATIONAL_ISO3,
  nationalIso3Href,
  parseNationalIso3,
} from '@/pages/national/nationalIso3';
import type { NationalSearchParams } from '@/pages/national/nationalSessionSeed';
import { NationalStage } from '@/pages/national/NationalStage';

/** Country stage route. Invalid or mis-cased ISO3 redirects to a canonical URL. */
export function NationalIso3Page() {
  const { iso3: raw } = useParams();
  const [searchParams] = useSearchParams();
  const parsed = parseNationalIso3(raw);
  const search = searchParamsToRecord(searchParams);
  const query = searchParams.toString();

  if (!parsed) {
    return <Navigate to={nationalIso3Href(DEFAULT_NATIONAL_ISO3, query)} replace />;
  }

  if (raw !== parsed) {
    return <Navigate to={nationalIso3Href(parsed, query)} replace />;
  }

  return <NationalStage iso3={parsed} initialSearch={search} />;
}

function searchParamsToRecord(searchParams: URLSearchParams): NationalSearchParams {
  const search: NationalSearchParams = {};

  for (const key of new Set(searchParams.keys())) {
    const all = searchParams.getAll(key);
    search[key] = all.length <= 1 ? (all[0] ?? undefined) : all;
  }

  return search;
}
