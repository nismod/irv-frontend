import type { Meta, StoryObj } from '@storybook/react-vite';

import { TypeText } from '@/lib/mukhda/components/bespoke/typography/TypeText';

import {
  InteractiveCard,
  InteractiveCardContent,
  InteractiveCardDescription,
  InteractiveCardHeader,
  InteractiveCardMedia,
  InteractiveCardTitle,
} from './InteractiveCard';

const meta = {
  component: InteractiveCard.Shell,
  title: 'components/bespoke/card/InteractiveCard',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
} satisfies Meta<typeof InteractiveCard.Shell>;

export default meta;
type Story = StoryObj<typeof meta>;

export const SlotComposition = {
  render: () => (
    <InteractiveCard.Shell className="max-w-sm">
      <div className="flex items-start gap-(--muk-card-body-section-gap) p-(--muk-card-padding)">
        <InteractiveCardMedia>
          <TypeText step="body" emphasis="muted">
            Icon
          </TypeText>
        </InteractiveCardMedia>
        <InteractiveCardContent>
          <InteractiveCardHeader>
            <InteractiveCardTitle>Card title</InteractiveCardTitle>
          </InteractiveCardHeader>
          <InteractiveCardDescription>
            Supporting copy for the interactive card slots.
          </InteractiveCardDescription>
        </InteractiveCardContent>
      </div>
    </InteractiveCard.Shell>
  ),
} satisfies Story;
