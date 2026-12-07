import { ScrollPanelBleed } from '@/lib/mukhda/components/bespoke/stage-dashboard/shared/storybook/StageBleed';
import { SurfaceTitle } from '@/lib/mukhda/components/bespoke/typography/SurfaceTitle';
import { TypeText } from '@/lib/mukhda/components/bespoke/typography/TypeText';

/**
 * Scroll-presentation landing mock for StageDashboard and Sidebar without-drawer
 * stories. Owns page fill — PrimaryScrollPanel viewport is transparent by
 * default. Storybook-only; not a product surface.
 */
export function StagePresentationLanding() {
  return (
    <div className="flex min-h-full flex-col bg-background">
      <div className="p-(--muk-padding-comfortable)">
        <SurfaceTitle level="secondary">Overview</SurfaceTitle>
        <TypeText as="p" step="meta" emphasis="muted" className="mt-1">
          Scrollable overview content for stage layout stories.
        </TypeText>
      </div>
      <ScrollPanelBleed className="min-h-[1200px]" />
    </div>
  );
}
