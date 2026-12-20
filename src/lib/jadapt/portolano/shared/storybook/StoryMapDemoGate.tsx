import type { ReactNode } from 'react';

import { TypeText } from '@/lib/mukhda/components/bespoke/typography/TypeText';
import { isStoryMapDemoOriginConfigured } from '@/lib/portolano/shared/storybook/storyMapDemoOrigin';
import { StoryMapHost } from '@/lib/portolano/shared/storybook/StoryMapHost';

type StoryMapDemoGateProps = {
  children: ReactNode;
  /** Host height when the demo map is shown. */
  heightPx?: number;
  /**
   * When true, require `ARM_MAP_DEMO_ORIGIN` so same-origin tile routes can
   * proxy. Choropleth / basemap stories leave this false.
   */
  needsTileProxy?: boolean;
};

/**
 * Story-only gate for demos that fetch same-origin tile routes.
 * When the env origin is unset, shows muted chrome instead of a blank map.
 */
export function StoryMapDemoGate({
  children,
  heightPx = 420,
  needsTileProxy = false,
}: StoryMapDemoGateProps) {
  if (needsTileProxy && !isStoryMapDemoOriginConfigured()) {
    return (
      <StoryMapHost heightPx={heightPx}>
        <div className="flex h-full w-full items-center justify-center bg-muted/40 px-6 text-center">
          <TypeText as="p" step="body" emphasis="muted">
            Set ARM_MAP_DEMO_ORIGIN and restart Storybook to load tile demos.
          </TypeText>
        </div>
      </StoryMapHost>
    );
  }

  return <StoryMapHost heightPx={heightPx}>{children}</StoryMapHost>;
}
