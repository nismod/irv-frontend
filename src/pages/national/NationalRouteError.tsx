import { isRouteErrorResponse, useRouteError } from 'react-router-dom';

import {
  sitePageContentPadXClassName,
  sitePageContentTopPadClassName,
} from '@/lib/mukhda/components/bespoke/site/siteReadingPad';
import { TypeText } from '@/lib/mukhda/components/bespoke/typography/TypeText';

/** National-branch error UI. Nav comes from parent {@link AppChromeLayout}. */
export function NationalRouteError() {
  const error = useRouteError();
  const notFound = isRouteErrorResponse(error) && error.status === 404;

  return (
    <div className={`${sitePageContentPadXClassName} ${sitePageContentTopPadClassName}`}>
      <TypeText as="p" step="body">
        {notFound ? 'Page not found (404)' : 'There was an unexpected error'}
      </TypeText>
    </div>
  );
}
