/** Site wordmark. Original IRV nav brand type. */
export function SiteWordmark() {
  return (
    <>
      <span
        aria-hidden="true"
        className="[font-family:var(--font-brand),var(--font-ui),sans-serif] text-[1.5rem] font-semibold leading-none tracking-[-1px]"
      >
        GRI Risk Viewer
      </span>
      <span className="sr-only">GRI Risk Viewer home</span>
    </>
  );
}
