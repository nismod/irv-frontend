import Box from '@mui/material/Box';
import Collapse from '@mui/material/Collapse';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import Stack from '@mui/material/Stack';
import { Boundary, ProcessorVersionMetadata } from '@nismod/irv-autopkg-client';
import { atom, useAtom } from 'jotai';
import { atomFamily } from 'jotai-family';
import { useCallback, useRef } from 'react';

import { firstNonEmptyString } from '@/lib/helpers';

import { stickyHeaderOffsetPx, stickyHeaderOffsetSx } from '@/pages/site/stickyHeaderOffset';

import { DatasetDetails } from './dataset-details/DatasetDetails';
import { DatasetStatusIndicator } from './dataset-indicator/DatasetStatusIndicator';

const INITIAL_EXPANDED_DATASET: string | null = null;

const expandedDatasetByRegionAtomFamily = atomFamily((_boundaryName: string) =>
  atom(INITIAL_EXPANDED_DATASET),
);

function useOpen(boundaryName: string, processorVersion: string) {
  const [expandedDataset, setExpandedDataset] = useAtom(
    expandedDatasetByRegionAtomFamily(boundaryName),
  );

  const open = expandedDataset === processorVersion;

  const setOpen = useCallback(
    (newOpen: boolean) => {
      if (newOpen) {
        setExpandedDataset(processorVersion);
      } else {
        if (open) {
          setExpandedDataset(null);
        }
      }
    },
    [open, setExpandedDataset, processorVersion],
  );

  return [open, setOpen] as const;
}

export function ProcessorVersionListItem({
  processorVersion,
  boundary,
}: {
  processorVersion: ProcessorVersionMetadata;
  boundary: Boundary;
}) {
  const meta = processorVersion;

  const [open, setOpen] = useOpen(boundary.name, processorVersion.name);

  const listItemRef = useRef<HTMLDivElement | null>(null);

  const title = firstNonEmptyString(
    meta.data_title,
    meta.data_title_long,
    meta.name,
    '[Dataset Title]',
  );

  return (
    <>
      <ListItemButton
        ref={listItemRef}
        onClick={() => setOpen(!open)}
        disableRipple
        sx={{
          flexDirection: 'column',
          borderTop: '1px solid gainsboro',
          scrollMarginTop: stickyHeaderOffsetSx(),
        }}
      >
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={{ xs: 1, sm: 2 }}
          sx={{
            mb: 1,
            width: '100%',
            alignItems: { xs: 'start', sm: 'center' },
            justifyContent: 'space-between',
          }}
        >
          <ListItemText primary={title} sx={{ flexGrow: 1 }} />

          <Box
            sx={{
              alignSelf: { xs: 'end', sm: 'center' },
            }}
          >
            <DatasetStatusIndicator
              boundary={boundary}
              processorVersion={processorVersion}
              onGoToDownload={() => setOpen(true)}
            />
          </Box>
        </Stack>
        <ListItemText secondary={`${meta.description}`} sx={{ textAlign: 'left', width: '100%' }} />
      </ListItemButton>
      <Collapse
        in={open}
        onTransitionEnd={() => {
          if (open && listItemRef.current) {
            scrollIntoViewIfNeeded(listItemRef.current);
          }
        }}
      >
        <Box
          sx={{
            bgcolor: '#fafafa',
            minHeight: '200px',
          }}
        >
          <DatasetDetails meta={meta} boundary={boundary} />
        </Box>
      </Collapse>
    </>
  );
}

/**
 * Simple function to scroll into view if the list item is not visible
 * Relies on the nav bar height to prevent element being obscured
 */
function scrollIntoViewIfNeeded(elem: HTMLElement) {
  const { top } = elem.getBoundingClientRect();

  if (top < stickyHeaderOffsetPx()) {
    elem.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
      inline: 'start',
    });
  }
}
