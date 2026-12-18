import { useCallback } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';

import { nationalIso3Href, type NationalIso3 } from '@/pages/national/catalogue/nationalIso3';

/** Push `/national/{iso3}` and keep the current query. */
export function useNationalIso3Navigation(iso3: NationalIso3) {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  return useCallback(
    (next: NationalIso3) => {
      if (next === iso3) {
        return;
      }

      navigate(nationalIso3Href(next, searchParams.toString()));
    },
    [iso3, navigate, searchParams],
  );
}
