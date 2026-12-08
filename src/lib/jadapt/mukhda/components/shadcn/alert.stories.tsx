import type { Meta, StoryObj } from '@storybook/react-vite';
import { CircleAlert, CircleSlash, Info, TriangleAlert } from 'lucide-react';

import { Alert, AlertDescription, AlertTitle } from './alert';

const meta = {
  component: Alert,
  title: 'components/shadcn/alert',
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'destructive', 'warning', 'plain'],
    },
    mark: {
      control: 'select',
      options: ['triangle', 'circle'],
    },
  },
  args: {
    variant: 'default',
    mark: 'triangle',
  },
} satisfies Meta<typeof Alert>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default = {
  render: (args) => (
    <Alert {...args}>
      <Info />
      <AlertTitle>Heads up</AlertTitle>
      <AlertDescription>
        You can add components and dependencies to your app using the CLI.
      </AlertDescription>
    </Alert>
  ),
} satisfies Story;

export const Destructive = {
  args: {
    variant: 'destructive',
  },
  render: (args) => (
    <Alert {...args}>
      <CircleAlert />
      <AlertTitle>Could not read the similarity matrix</AlertTitle>
      <AlertDescription>
        The CSV is missing the empty top-left corner cell, or is not square.
      </AlertDescription>
    </Alert>
  ),
} satisfies Story;

export const Warning = {
  args: {
    variant: 'warning',
    role: 'note',
  },
  render: (args) => (
    <Alert {...args}>
      <TriangleAlert />
      <AlertDescription>
        1 image file in the folder is not used by the matrix and will be ignored.
      </AlertDescription>
    </Alert>
  ),
} satisfies Story;

export const Plain = {
  args: {
    variant: 'plain',
    role: 'note',
  },
  render: (args) => (
    <Alert {...args}>
      <TriangleAlert />
      <AlertDescription>Requires Google Chrome or Microsoft Edge on desktop.</AlertDescription>
    </Alert>
  ),
} satisfies Story;

export const PlainCircle = {
  args: {
    variant: 'plain',
    mark: 'circle',
    role: 'note',
  },
  render: (args) => (
    <Alert {...args}>
      <CircleSlash />
      <AlertDescription>None</AlertDescription>
    </Alert>
  ),
} satisfies Story;
