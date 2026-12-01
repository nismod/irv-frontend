import type { Meta, StoryObj } from '@storybook/react-vite';

import { SiteStepRail, type SiteStepRailItem } from './SiteStepRail';

const pipelineFixture: SiteStepRailItem[] = [
  { label: 'Prepare', href: '/prepare', status: 'done' },
  { label: 'Compute', href: '/compute', status: 'done' },
  {
    label: 'Cluster',
    status: 'current',
  },
  {
    label: 'Validate',
    href: '/validate',
    status: 'ahead',
    title: 'Usually after Cluster',
  },
  {
    label: 'Analyse',
    href: '/analyse',
    status: 'ahead',
    title: 'Usually after Validate',
  },
  {
    label: 'Upload',
    href: '/upload',
    status: 'ahead',
    title: 'Usually after Analyse',
  },
];

const meta = {
  component: SiteStepRail,
  title: 'components/bespoke/site/chrome/SiteStepRail',
  tags: ['autodocs'],
  args: {
    items: pipelineFixture,
  },
} satisfies Meta<typeof SiteStepRail>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Mid-pipeline: earlier steps done, later steps quieter but still linked. */
export const MidPipeline: Story = {};

export const FirstStep: Story = {
  args: {
    items: [
      { label: 'Prepare', status: 'current' },
      {
        label: 'Compute',
        href: '/compute',
        status: 'ahead',
        title: 'Usually after Prepare',
      },
      {
        label: 'Cluster',
        href: '/cluster',
        status: 'ahead',
        title: 'Usually after Compute',
      },
    ],
  },
};

export const LastStep: Story = {
  args: {
    items: [
      { label: 'Prepare', href: '/prepare', status: 'done' },
      { label: 'Compute', href: '/compute', status: 'done' },
      { label: 'Upload', status: 'current' },
    ],
  },
};
