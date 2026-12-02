import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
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
export const ArticleTable: FC<{
  head: ReactNode[];
  rows: ReactNode[][];
  title?: string;
  note?: ReactNode;
}> = ({ head, rows, title, note }) => (
  <Paper
    variant="outlined"
    sx={{
      p: 2,
      mt: 2,
      mb: 4,
      maxWidth: '50rem',
      mx: 'auto',
      width: '100%',
      borderLeftWidth: 4,
      borderLeftColor: 'primary.main',
    }}
  >
    {title ? (
      <Typography variant="subtitle2" gutterBottom component="div" sx={{ color: 'text.secondary' }}>
        {title}
      </Typography>
    ) : null}
    <Box sx={{ '& p:last-child': { mb: 0 } }}>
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
    </Box>
    {note ? (
      <Typography variant="body2" sx={{ color: 'text.secondary', mt: 1.5 }}>
        {note}
      </Typography>
    ) : null}
  </Paper>
);
