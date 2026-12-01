import type { SlotFrameSlots } from '@/lib/mukhda/components/bespoke/stage-dashboard/split-panel/transparent/SlotFrame';
import { SurfaceTitle } from '@/lib/mukhda/components/bespoke/typography/SurfaceTitle';
import { TypeText } from '@/lib/mukhda/components/bespoke/typography/TypeText';
import { typeClassName } from '@/lib/mukhda/utils/typography/typeClassName';

function StorySlotLabel({ name }: { name: string }) {
  return (
    <span
      className={`rounded bg-background/80 px-2 py-1 ${typeClassName({ step: 'meta', emphasis: 'muted' })}`}
    >
      {name}
    </span>
  );
}

/** Anchor labels for SplitPanel and SlotFrame stories. */
export const storySplitPanelSlots = {
  topLeft: <StorySlotLabel name="top-left" />,
  topRight: <StorySlotLabel name="top-right" />,
  bottomLeft: <StorySlotLabel name="bottom-left" />,
  bottomRight: <StorySlotLabel name="bottom-right" />,
  center: <StorySlotLabel name="center" />,
} satisfies SlotFrameSlots;

/** Scrollable filler for opaque-pane stories. Pass `title={null}` when a header already names the pane. */
export function StoryOpaquePaneBody({ title = 'Opaque pane' }: { title?: string | null }) {
  return (
    <div>
      {title ? <SurfaceTitle level="secondary">{title}</SurfaceTitle> : null}
      <div className={title ? 'mt-6 space-y-2' : 'space-y-2'}>
        {Array.from({ length: 24 }, (_, index) => (
          <TypeText key={index} as="p" step="body" emphasis="muted">
            Scroll row {index + 1}
          </TypeText>
        ))}
      </div>
    </div>
  );
}
