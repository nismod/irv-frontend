import Box from '@mui/material/Box';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';
import { FC, ReactNode } from 'react';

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

/** Table 1. Who the mini-grids serve: sub-county vulnerability profile */
export const table1 = {
  head: ['Metric', 'Loima', 'Turkana North', 'Turkana South', 'Turkana West', 'Turkana Central'],
  rows: [
    [
      'Population (% in bottom quintile)',
      '133K (87%)',
      '121K (82%)',
      '173K (55%)',
      '263K (35%)',
      '208K (21%)',
    ],
    [
      'Relative Wealth Index (rank)',
      '−0.53 (288)',
      '−0.42 (282)',
      '−0.30 (269)',
      '0.05 (169)',
      '0.30 (86)',
    ],
    [
      'Average walking time to school, minutes (rank)',
      '95 (4)',
      '118 (3)',
      '34 (41)',
      '59 (13)',
      '21 (72)',
    ],
    [
      'People exposed, 100-year flood (rank)',
      '8.3K (21)',
      '94 (158)',
      '8.1K (22)',
      '19K (13)',
      '45K (3)',
    ],
    ['% of 100-year flood exposure in bottom quintile', '71%', '100%', '49%', '9%', '3%'],
    [
      'Average annual children with flood disrupted school access (rank)',
      '1.2K (14)',
      '73 (112)',
      '579 (33)',
      '5.7K (1)',
      '1.7K (8)',
    ],
  ],
};

/** Table 2. Illustrative adaptation measures for mini-grid projects, by climate hazard */
export const table2 = {
  head: ['Hazard', 'Next steps', 'Adaptation measures'],
  rows: [
    [
      'River flooding',
      'Undertake a site-specific flood assessment to confirm flood depth, extent and drainage',
      'Locate critical equipment above the design flood level; consider flood protection or relocation',
    ],
    [
      'Extreme heat',
      'Confirm equipment temperature ratings and the expected impact on performance',
      'Specify heat-resilient equipment and design where required (e.g. enclosure ventilation, shading)',
    ],
    [
      'Drought',
      'Assess implications for water availability, demand and operations',
      'Adjust operations or water supply arrangements as needed',
    ],
    [
      'Earthquakes',
      'Undertake a site-specific seismic assessment and confirm applicable seismic design standards',
      'Ensure structures, foundations, batteries and other critical equipment are appropriately designed and anchored',
    ],
    [
      'Coastal flooding and tropical cyclones',
      'Not relevant to this investment (no exposure identified). Where exposure exists: assess storm surge, sea-level rise and design wind speeds',
      'Raise or relocate critical equipment above surge levels; specify wind-rated PV mounting, poles and enclosures; use corrosion-resistant materials; prepare storm response and restoration plans',
    ],
  ],
};

/** Table 3. Where each tool fits in the investment cycle */
export const table3 = {
  head: ['Investment stage', 'Investor question', 'Tool', 'Output'],
  rows: [
    [
      'Origination and pipeline',
      'Where is need highest and access lowest?',
      'National metric tool',
      'Ranked sub-counties; beneficiary profile',
    ],
    [
      'Pre-due diligence / DD scoping',
      'Which sites face material hazard?',
      'GRI Risk Viewer site inspection',
      'Red, amber, green or custom-threshold site screen',
    ],
    [
      'Informing design and operational approach',
      'What climate-proofing is worth it?',
      'Site-level modelling (commissioned)',
      'Adapted design; cost versus benefit',
    ],
    [
      'Impact reporting',
      'Who benefited, and did resilience improve?',
      'National metric tool and user survey',
      'Distributional and resilience metrics',
    ],
  ],
};
