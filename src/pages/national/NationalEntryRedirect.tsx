import { useAtomValue } from 'jotai';
import { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';

import { usePaweheStore } from '@/lib/pawehe/session/routeSessionParamAtoms';

import { nationalIso3Href } from '@/pages/national/catalogue/nationalIso3';
import { nationalLastIso3Atom } from '@/pages/national/session/nationalLastIso3Atom';
import {
  nationalEntrySearch,
  nationalSearchParamsFromUrl,
} from '@/pages/national/session/nationalSessionSeed';

/**
 * Bare `/national` → last session ISO3 plus National-scoped query.
 * Shareable URLs are `/national/{iso3}?drawer=&layers=&admin=`. When the
 * request has any of those keys, they replace leftover session and the
 * country URL is serialized from that request. Queryless `/national`
 * restores leftover drawer/layers/admin so a site-nav round-trip does not
 * land on a URL that live hydrate would treat as Overview. Unknown query
 * keys are dropped.
 */
export function NationalEntryRedirect() {
  const navigate = useNavigate();
  const store = usePaweheStore();
  const iso3 = useAtomValue(nationalLastIso3Atom);
  const [searchParams] = useSearchParams();

  useEffect(() => {
    const search = nationalEntrySearch(nationalSearchParamsFromUrl(searchParams), store);
    navigate(nationalIso3Href(iso3, search), { replace: true });
  }, [iso3, navigate, searchParams, store]);

  return null;
}
