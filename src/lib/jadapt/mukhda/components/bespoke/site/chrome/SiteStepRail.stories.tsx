import type { Meta, StoryObj } from '@storybook/react-vite';

import { SiteStepRail, type SiteStepRailItem } from './SiteStepRail';

const stepsFixture: SiteStepRailItem[] = [
  { label: 'Overview', href: '/overview', status: 'done' },
  { label: 'Details', href: '/details', status: 'done' },
  {
    label: 'Review',
    status: 'current',
  },
  {
    label: 'Confirm',
    href: '/confirm',
    status: 'ahead',
    title: 'Available after Review',
  },
  {
    label: 'Publish',
    href: '/publish',
    status: 'ahead',
    title: 'Available after Confirm',
  },
  {
    label: 'Done',
    href: '/done',
    status: 'ahead',
    title: 'Available after Publish',
  },
];

const meta = {
  component: SiteStepRail,
  title: 'components/bespoke/site/chrome/SiteStepRail',
  tags: ['autodocs'],
  args: {
    items: stepsFixture,
  },
} satisfies Meta<typeof SiteStepRail>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Mid sequence: earlier steps done, later steps quieter but still linked. */
export const MidSequence: Story = {};

export const FirstStep: Story = {
  args: {
    items: [
      { label: 'Overview', status: 'current' },
      {
        label: 'Details',
        href: '/details',
        status: 'ahead',
        title: 'Available after Overview',
      },
      {
        label: 'Review',
        href: '/review',
        status: 'ahead',
        title: 'Available after Details',
      },
    ],
  },
};

export const LastStep: Story = {
  args: {
    items: [
      { label: 'Overview', href: '/overview', status: 'done' },
      { label: 'Details', href: '/details', status: 'done' },
      { label: 'Done', status: 'current' },
    ],
  },
};
