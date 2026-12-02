import type { Meta, StoryObj } from '@storybook/react-vite';

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './table';

const meta = {
  component: Table,
  title: 'components/shadcn/table',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
} satisfies Meta<typeof Table>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default = {
  render: () => (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Name</TableHead>
          <TableHead>Value</TableHead>
          <TableHead>Share</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell>Alpha</TableCell>
          <TableCell>1,240</TableCell>
          <TableCell>12.4%</TableCell>
        </TableRow>
        <TableRow>
          <TableCell>Beta</TableCell>
          <TableCell>860</TableCell>
          <TableCell>8.6%</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  ),
} satisfies Story;

/** First column muted; last column tabular and end-aligned. */
export const Numeric = {
  render: () => (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead variant="label">Name</TableHead>
          <TableHead>Value</TableHead>
          <TableHead variant="numeric">Share</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell variant="label">Alpha</TableCell>
          <TableCell>1,240</TableCell>
          <TableCell variant="numeric">12.4%</TableCell>
        </TableRow>
        <TableRow>
          <TableCell variant="label">Beta</TableCell>
          <TableCell>860</TableCell>
          <TableCell variant="numeric">8.6%</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  ),
} satisfies Story;
