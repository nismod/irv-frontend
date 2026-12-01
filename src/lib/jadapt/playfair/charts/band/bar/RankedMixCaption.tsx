import { ChartViewCaptionIcon } from './ChartViewCaptionIcon';
import { RankedCaptionButton } from './RankedCaptionButton';

type RankedMixCaptionProps = {
  label: string;
  ariaLabel: string;
  /** True when Mix is showing. */
  pressed: boolean;
  onClick: () => void;
};

/**
 * Caption-line Size / Mix toggle. Pair with ranking-view copy. Icon follows
 * the current view (columns = Size, pie = Mix). Same chrome as sort. Does not
 * own view state.
 */
export function RankedMixCaption({ label, ariaLabel, pressed, onClick }: RankedMixCaptionProps) {
  return (
    <RankedCaptionButton
      label={label}
      ariaLabel={ariaLabel}
      pressed={pressed}
      onClick={onClick}
      icon={<ChartViewCaptionIcon composition={pressed} />}
    />
  );
}
