import { useEffect, useMemo, useRef, useState } from 'react';

import {
  Brush,
  type BrushProps,
  type ScaleBand,
  type ScaleLinear,
} from '@/lib/playfair/charts/shared/visxComposedExports';
import { chartBrushOverlayStyle } from '@/lib/playfair/charts/theme/chartStyleRecipes';

import { CustomBrushHandle } from '../../shared/brushHandle';
import { BrushRangeHandleLabels } from '../../shared/BrushRangeHandleLabels';
import {
  createBrushExtentUpdater,
  finishRangeBrushDrag,
  handleRangeBrushChange,
  resolveBandRangeBrushLabels,
  type RangeBrushDisplayExtent,
  type RangeBrushRuntimeApi,
} from '../../shared/rangeBrushSelection';
import { bandRangeToPixels } from '../../shared/utils/bands';
import type { BrushLabelPixels } from '../../shared/utils/brushLabels';

type RangeBarBrushSelectionProps = {
  selectedRange: [number, number];
  fullRange: [number, number];
  innerWidth: number;
  innerHeight: number;
  xScale: ScaleLinear<number, number>;
  xBand: ScaleBand<string>;
  bandYears: number[];
  yScale: ScaleLinear<number, number>;
  snapTargets: number[] | null;
  formatValue: (value: number) => string;
  onRangeCommit: (range: [number, number]) => void;
};

export function RangeBarBrushSelection({
  selectedRange,
  fullRange,
  innerWidth,
  innerHeight,
  xScale,
  xBand,
  bandYears,
  yScale,
  snapTargets,
  formatValue,
  onRangeCommit,
}: RangeBarBrushSelectionProps) {
  const brushRef = useRef<RangeBrushRuntimeApi | null>(null);
  const isBrushingRef = useRef(false);
  const brushAnchorRef = useRef<{ x0: number; x1: number } | null>(null);
  // Preview is keyed to the controlled range so an external commit drops it
  // without a setState-in-effect clear.
  const selectedRangeKey = `${selectedRange[0]}\0${selectedRange[1]}`;
  const [previewState, setPreviewState] = useState<{
    rangeKey: string;
    pixels: BrushLabelPixels;
  } | null>(null);
  const previewLabelPixels =
    previewState?.rangeKey === selectedRangeKey ? previewState.pixels : null;
  const setPreviewLabelPixels = (pixels: BrushLabelPixels | null) => {
    if (pixels == null) {
      setPreviewState(null);
      return;
    }
    setPreviewState({ rangeKey: selectedRangeKey, pixels });
  };

  const [displayExtent, setDisplayExtent] = useState<RangeBrushDisplayExtent>({
    x0: selectedRange[0],
    x1: selectedRange[1],
  });

  const { labelPixels, rangeStart, rangeEnd } = useMemo(
    () =>
      resolveBandRangeBrushLabels({
        previewLabelPixels,
        displayExtent,
        xBand,
        bandYears,
      }),
    [previewLabelPixels, displayExtent, xBand, bandYears],
  );

  const initialBrushPosition = useMemo(() => {
    const { startX, endX } = bandRangeToPixels(selectedRange, xBand);

    return {
      start: { x: startX },
      end: { x: endX },
    };
  }, [selectedRange, xBand]);

  useEffect(() => {
    if (!brushRef.current) {
      return;
    }

    const { startX, endX } = bandRangeToPixels(selectedRange, xBand);
    brushRef.current.updateBrush(
      createBrushExtentUpdater(startX, endX, brushRef.current.getExtent),
    );

    if (!isBrushingRef.current) {
      setDisplayExtent({
        x0: selectedRange[0],
        x1: selectedRange[1],
      });
    }
  }, [selectedRange, xBand]);

  if (innerWidth <= 0 || innerHeight <= 0) {
    return null;
  }

  return (
    <>
      <Brush
        xScale={xScale}
        yScale={yScale}
        width={innerWidth}
        height={innerHeight}
        margin={{ top: 10, bottom: 15, left: 0, right: 0 }}
        handleSize={8}
        innerRef={brushRef as unknown as NonNullable<BrushProps['innerRef']>}
        resizeTriggerAreas={['left', 'right']}
        brushDirection="horizontal"
        initialBrushPosition={initialBrushPosition}
        onBrushStart={() => {
          isBrushingRef.current = true;
          brushAnchorRef.current = null;
          setPreviewLabelPixels(null);
        }}
        onChange={(domain) =>
          handleRangeBrushChange(domain, {
            isBrushingRef,
            brushAnchorRef,
            brushRef: brushRef.current,
            setPreviewLabelPixels,
          })
        }
        onBrushEnd={(domain) => {
          isBrushingRef.current = false;
          brushAnchorRef.current = null;

          if (!domain) {
            setPreviewLabelPixels(null);
            return;
          }

          finishRangeBrushDrag({
            domain,
            snapTargets,
            fullRange,
            rangeToLabelPixels: (range) => bandRangeToPixels(range, xBand),
            brushRef: brushRef.current,
            setDisplayExtent,
            setPreviewLabelPixels,
            onRangeCommit,
          });
        }}
        selectedBoxStyle={chartBrushOverlayStyle({ variant: 'range' })}
        disableDraggingOverlay={true}
        useWindowMoveEvents
        renderBrushHandle={(props) => <CustomBrushHandle {...props} />}
      />
      <BrushRangeHandleLabels
        labelPixels={labelPixels}
        rangeStart={rangeStart}
        rangeEnd={rangeEnd}
        formatValue={formatValue}
        innerWidth={innerWidth}
      />
    </>
  );
}
