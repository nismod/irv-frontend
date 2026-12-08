/** Site wordmark. Uses the product brand font from the National layout. */
export function SiteWordmark() {
  return (
    <>
      <svg
        aria-hidden="true"
        viewBox="0 0 300 36"
        className="h-7 w-auto shrink-0"
        fill="currentColor"
      >
        <text
          x="0"
          y="27"
          className="fill-foreground"
          style={{
            fontFamily: 'var(--font-brand), var(--font-ui), sans-serif',
            fontSize: 28,
            fontWeight: 800,
            letterSpacing: 0.6,
          }}
        >
          GRI Risk Viewer
        </text>
      </svg>
      <span className="sr-only">GRI Risk Viewer home</span>
    </>
  );
}
