import Box from '@mui/material/Box';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';
import type { FC, ReactNode } from 'react';

/**
 * Simple data table for article MDX. The MDX setup has no GFM plugin, so
 * pipe-style markdown tables don't render; use this instead.
 * The first column is rendered as a row header.
 */
export const ArticleTable: FC<{ head: ReactNode[]; rows: ReactNode[][]; note?: ReactNode }> = ({
  head,
  rows,
  note,
}) => (
  <Box sx={{ maxWidth: '50rem', mx: 'auto', mt: 2, mb: 4 }}>
    <TableContainer>
      <Table size="small">
        <TableHead>
          <TableRow>
            {head.map((h, i) => (
              <TableCell key={i} sx={{ fontWeight: 'bold', verticalAlign: 'bottom' }}>
                {h}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row, r) => (
            <TableRow key={r}>
              {row.map((cell, c) => (
                <TableCell
                  key={c}
                  component={c === 0 ? 'th' : 'td'}
                  scope={c === 0 ? 'row' : undefined}
                  sx={{ verticalAlign: 'top', fontWeight: c === 0 ? 'bold' : undefined }}
                >
                  {cell}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
    {note ? (
      <Typography variant="body2" sx={{ color: 'text.secondary', mt: 1.5 }}>
        {note}
      </Typography>
    ) : null}
  </Box>
);
