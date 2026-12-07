import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import { ControlPanel } from '../generic/ControlPanel';
import {
  PlaceSearchControlButton,
  type PlaceSearchControlResult,
} from './PlaceSearchControlButton';

const mockResults: PlaceSearchControlResult[] = [
  { id: '1', label: 'Result A' },
  { id: '2', label: 'Result B' },
];

type PlaceSearchControlButtonStoryArgs = {
  defaultOpen: boolean;
  query: string;
  isLoading: boolean;
  showError: boolean;
  showResults: boolean;
  placeholder: string;
  emptyMessage: string;
  triggerAriaLabel: string;
};

function renderPlaceSearchControlButton({
  defaultOpen,
  query,
  isLoading,
  showError,
  showResults,
  placeholder,
  emptyMessage,
  triggerAriaLabel,
  onQueryChange,
  onSelect,
}: PlaceSearchControlButtonStoryArgs & {
  onQueryChange: (query: string) => void;
  onSelect: (result: PlaceSearchControlResult) => void;
}) {
  const results = showResults ? mockResults : [];

  return (
    <ControlPanel>
      <PlaceSearchControlButton
        defaultOpen={defaultOpen}
        query={query}
        onQueryChange={onQueryChange}
        results={results}
        onSelect={onSelect}
        isLoading={isLoading}
        error={showError ? 'Search failed.' : undefined}
        placeholder={placeholder}
        emptyMessage={emptyMessage}
        triggerAriaLabel={triggerAriaLabel}
      />
    </ControlPanel>
  );
}

const meta = {
  component: PlaceSearchControlButton,
  title:
    'components/bespoke/stage-dashboard/split-panel/transparent/controls/catalog/PlaceSearchControlButton',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    controls: {
      exclude: ['results', 'onQueryChange', 'onSelect', 'open', 'onOpenChange'],
    },
  },
  argTypes: {
    defaultOpen: { control: 'boolean' },
    query: { control: 'text' },
    isLoading: { control: 'boolean' },
    placeholder: { control: 'text' },
    emptyMessage: { control: 'text' },
    triggerAriaLabel: { control: 'text' },
    showError: {
      control: 'boolean',
      description: 'Story demo — maps to error.',
      table: { category: 'Story' },
    },
    showResults: {
      control: 'boolean',
      description: 'Story demo — toggles mock results.',
      table: { category: 'Story' },
    },
  },
  args: {
    defaultOpen: false,
    query: 'query',
    isLoading: false,
    showError: false,
    showResults: true,
    placeholder: 'Search places…',
    emptyMessage: 'No places found.',
    triggerAriaLabel: 'Search places',
  },
  render: (args: PlaceSearchControlButtonStoryArgs) =>
    renderPlaceSearchControlButton({
      ...args,
      onQueryChange: () => undefined,
      onSelect: () => undefined,
    }),
} satisfies Omit<Meta<PlaceSearchControlButtonStoryArgs>, 'component'> & {
  component: typeof PlaceSearchControlButton;
};

export default meta;
type Story = StoryObj<Meta<PlaceSearchControlButtonStoryArgs>>;

export const Default = {} satisfies Story;

export const Loading = {
  args: {
    defaultOpen: true,
    isLoading: true,
    showResults: false,
  },
} satisfies Story;

export const Empty = {
  args: {
    defaultOpen: true,
    showResults: false,
  },
} satisfies Story;

export const Error = {
  args: {
    defaultOpen: true,
    showError: true,
    showResults: false,
  },
} satisfies Story;

export const InputOnly = {
  args: {
    defaultOpen: true,
    query: '',
    showResults: false,
  },
} satisfies Story;

function ControlledStory(args: PlaceSearchControlButtonStoryArgs) {
  const [query, setQuery] = useState(args.query);

  return renderPlaceSearchControlButton({
    ...args,
    query,
    onQueryChange: setQuery,
    onSelect: () => undefined,
  });
}

export const Controlled = {
  render: (args: PlaceSearchControlButtonStoryArgs) => <ControlledStory {...args} />,
} satisfies Story;
