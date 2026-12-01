type ChartCaptionKeyProps = {
  /** Keyed caption label including the trailing colon — e.g. `View:` / `Selected:`. */
  children: string;
};

/**
 * Semibold body key for chart caption rows under the subtitle.
 * Shared by `ChartViewCaption` and `ChartSelectedCaption`.
 */
export function ChartCaptionKey({ children }: ChartCaptionKeyProps) {
  return (
    <span className="font-semibold text-foreground text-[length:var(--play-type-size-body)]">
      {children}
    </span>
  );
}
