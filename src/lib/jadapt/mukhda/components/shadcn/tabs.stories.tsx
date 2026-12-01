import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import { TypeText } from '@/lib/mukhda/components/bespoke/typography/TypeText';

import { Tabs, TabsContent, TabsList, TabsTrigger } from './tabs';

function TabsExample({
  value,
  onValueChange,
}: {
  value: string;
  onValueChange: (value: string) => void;
}) {
  return (
    <Tabs value={value} onValueChange={onValueChange} className="w-[400px]">
      <TabsList>
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger value="password">Password</TabsTrigger>
      </TabsList>
      <TabsContent value="account">
        <TypeText as="p" step="body" emphasis="muted">
          Make changes to your account here.
        </TypeText>
      </TabsContent>
      <TabsContent value="password">
        <TypeText as="p" step="body" emphasis="muted">
          Change your password here.
        </TypeText>
      </TabsContent>
    </Tabs>
  );
}

const meta = {
  component: Tabs,
  title: 'components/shadcn/tabs',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
  render: () => <TabsExample value="account" onValueChange={() => undefined} />,
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default = {} satisfies Story;

function ControlledStory() {
  const [value, setValue] = useState('account');
  return <TabsExample value={value} onValueChange={setValue} />;
}

export const Controlled = {
  render: () => <ControlledStory />,
} satisfies Story;
