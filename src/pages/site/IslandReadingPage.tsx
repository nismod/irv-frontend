import type { ReactNode } from 'react';

import {
  sitePageContentBottomPadClassName,
  sitePageContentPadXClassName,
  sitePageContentTopPadClassName,
  siteReadingMaxWidthClassName,
} from '@/lib/mukhda/components/bespoke/site/siteReadingPad';
import {
  siteReadingStackClassName,
  siteReadingTitleGapClassName,
} from '@/lib/mukhda/components/bespoke/site/siteReadingStack';
import { SurfaceTitle } from '@/lib/mukhda/components/bespoke/typography/SurfaceTitle';
import { cn } from '@/lib/mukhda/utils/shadcn/utils';

type IslandReadingPageProps = {
  title: string;
  children: ReactNode;
};

/** Reading column under island site chrome (error and simple document pages). */
export function IslandReadingPage({ title, children }: IslandReadingPageProps) {
  return (
    <div
      className={cn(
        'flex flex-1 flex-col bg-background text-foreground',
        sitePageContentPadXClassName,
        sitePageContentTopPadClassName,
        sitePageContentBottomPadClassName,
      )}
    >
      <div
        className={cn(
          'flex w-full flex-col',
          siteReadingMaxWidthClassName,
          siteReadingTitleGapClassName,
        )}
      >
        <SurfaceTitle level="display" as="h1">
          {title}
        </SurfaceTitle>
        <div className={siteReadingStackClassName}>{children}</div>
      </div>
    </div>
  );
}
