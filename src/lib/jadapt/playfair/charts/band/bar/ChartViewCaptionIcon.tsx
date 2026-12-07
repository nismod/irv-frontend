import { ChartNoAxesColumnIncreasing, ChartPie } from 'lucide-react';

const CAPTION_ICON_CLASS = 'size-3.5';

type ChartViewCaptionIconProps = {
  /**
   * True for Share / Mix (parts of a whole). False for Size / Compare
   * (absolute magnitudes).
   */
  composition: boolean;
};

/**
 * Caption-line glyph for chart view toggles. Matches the current view label:
 * pie for composition views, columns for magnitude views. Replaces the generic
 * horizontal-swap arrow so the control shows what is on screen.
 */
export function ChartViewCaptionIcon({ composition }: ChartViewCaptionIconProps) {
  const Icon = composition ? ChartPie : ChartNoAxesColumnIncreasing;
  return <Icon aria-hidden className={CAPTION_ICON_CLASS} />;
}
