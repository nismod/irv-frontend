import { useAtomValue } from 'jotai';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import { usePaweheStore } from '@/lib/pawehe/session/routeSessionParamAtoms';

import { nationalIso3Href } from '@/pages/national/nationalIso3';
import { nationalLastIso3Atom } from '@/pages/national/nationalLastIso3Atom';
import { nationalSessionSearchFromStore } from '@/pages/national/nationalSessionSeed';

/**
 * Bare `/national` → last session ISO3 plus National-scoped query.
 * Shareable URLs are `/national/{iso3}?drawer=&layers=&admin=`. Restores
 * country from `nationalLastIso3Atom` and drawer/layers/admin from the
 * Pawehe store so site-nav round-trips do not land on a queryless URL that
 * live hydrate could treat as Overview. Request query is ignored so other
 * surfaces' overlapping `?drawer=` cannot leak.
 */
export function NationalEntryRedirect() {
  const navigate = useNavigate();
  const store = usePaweheStore();
  const iso3 = useAtomValue(nationalLastIso3Atom);

  useEffect(() => {
    const search = nationalSessionSearchFromStore(store);
    navigate(nationalIso3Href(iso3, search), { replace: true });
  }, [iso3, navigate, store]);

  return null;
}
