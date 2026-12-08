import type { Meta, StoryObj } from '@storybook/react-vite';
import { CircleAlert, CircleSlash } from 'lucide-react';
import type { ReactNode } from 'react';

import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from '@/lib/mukhda/components/shadcn/table';

import { LoadingNote, StatusNote } from './StatusNote';
import { TableStatusRow } from './TableStatusRow';

/** Real headers stay, so the table keeps its shape while the body waits. */
function StatusTable({ columns, children }: { columns: number; children: ReactNode }) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Name</TableHead>
          <TableHead>Created</TableHead>
          <TableHead>Status</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableStatusRow columns={columns}>{children}</TableStatusRow>
      </TableBody>
    </Table>
  );
}

const meta = {
  component: TableStatusRow,
  title: 'components/bespoke/status/TableStatusRow',
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
  render: (args) => <StatusTable {...args} />,
} satisfies Meta<typeof TableStatusRow>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Loading = {
  args: { columns: 3, children: <LoadingNote /> },
} satisfies Story;

export const Empty = {
  args: {
    columns: 3,
    children: <StatusNote icon={<CircleSlash />}>None</StatusNote>,
  },
} satisfies Story;

export const Unavailable = {
  args: {
    columns: 3,
    children: (
      <StatusNote icon={<CircleAlert />} role="status">
        Unavailable
      </StatusNote>
    ),
  },
} satisfies Story;
