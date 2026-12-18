import type { Meta, StoryObj } from '@storybook/react-vite';
import { CircleAlert } from 'lucide-react';

import { Field, FieldContent, FieldDescription, FieldError, FieldGroup, FieldLabel } from './field';
import { Input } from './input';

const meta = {
  component: Field,
  title: 'components/shadcn/field',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
} satisfies Meta<typeof Field>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Vertical = {
  render: () => (
    <FieldGroup className="max-w-sm">
      <Field>
        <FieldLabel htmlFor="field-name">Name</FieldLabel>
        <FieldContent>
          <Input id="field-name" placeholder="Enter your name" />
          <FieldDescription>Shown on your profile.</FieldDescription>
        </FieldContent>
      </Field>
      <Field data-invalid>
        <FieldLabel htmlFor="field-email">Email</FieldLabel>
        <FieldContent>
          <Input id="field-email" aria-invalid defaultValue="not-an-email" />
          <FieldError>Enter a valid email address.</FieldError>
        </FieldContent>
      </Field>
    </FieldGroup>
  ),
} satisfies Story;

export const WithIcon = {
  render: () => (
    <FieldGroup className="max-w-sm">
      <Field data-invalid>
        <FieldLabel htmlFor="field-title">Title</FieldLabel>
        <FieldContent>
          <Input id="field-title" aria-invalid defaultValue="" />
          <FieldError icon={CircleAlert}>Enter a title.</FieldError>
        </FieldContent>
      </Field>
    </FieldGroup>
  ),
} satisfies Story;
