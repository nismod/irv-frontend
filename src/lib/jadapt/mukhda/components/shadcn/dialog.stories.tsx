import type { Meta, StoryObj } from '@storybook/react-vite';

import { Button } from '@/lib/mukhda/components/shadcn/button';
import { Field, FieldLabel } from '@/lib/mukhda/components/shadcn/field';
import { Input } from '@/lib/mukhda/components/shadcn/input';
import { Spinner } from '@/lib/mukhda/components/shadcn/spinner';

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from './dialog';

const meta = {
  component: Dialog,
  title: 'components/shadcn/dialog',
  tags: ['autodocs'],
} satisfies Meta<typeof Dialog>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Title, one text field, and two actions. */
export const Default = {
  render: () => (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>Edit name</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit name</DialogTitle>
        </DialogHeader>
        <Field>
          <FieldLabel htmlFor="dialog-name">Name</FieldLabel>
          <Input id="dialog-name" defaultValue="Alpha" />
        </Field>
        <DialogFooter>
          <DialogClose render={<Button variant="outline" size="lg" />}>Cancel</DialogClose>
          <Button variant="default" size="lg">
            Save
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
} satisfies Story;

/** The same dialog with a wait at the start of the action row. */
export const WithStatus = {
  render: () => (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>Edit name</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit name</DialogTitle>
        </DialogHeader>
        <Field>
          <FieldLabel htmlFor="dialog-name-saving">Name</FieldLabel>
          <Input id="dialog-name-saving" defaultValue="Alpha" />
        </Field>
        <DialogFooter
          status={
            <span role="status" className="inline-flex items-center gap-(--muk-size-space-sm)">
              <Spinner aria-hidden role="presentation" aria-label={undefined} />
              Saving
            </span>
          }
        >
          <DialogClose render={<Button variant="outline" size="lg" />}>Cancel</DialogClose>
          <Button variant="default" size="lg">
            Save
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
} satisfies Story;
