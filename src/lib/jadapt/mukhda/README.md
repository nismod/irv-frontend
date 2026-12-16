# mukhda

Independent UI toolkit — shadcn catalogue plus bespoke layout and controls,
including full-bleed stage-dashboard chrome and the site docs kit.

## Owns

- Styled shadcn components and shared hooks/utils
- Bespoke recipes (fields, panels, site chrome, stage-dashboard shell, docs UI)
- Site docs content kit (`components/bespoke/site/docs/content/`) — hierarchy
  helpers, trail/nav materialization; `createDocsKit` requires injected
  `loadMarkdown` (optional `createDocsMarkdownLoaderFromGlob` for apps that
  ship markdown). A section with no child pages is the article; markdown then
  lives at `{section}.md` or `{scope}/{section}.md`.
- Design tokens under `--muk-*` (consumed via island `jadapt.css`, not a
  separate app-wide stylesheet). Semantic shadcn vars live in `jadapt.css`.
- Stage-toolbar catalog buttons are presentational chrome (pawehe wires them)

## Layout

```
mukhda/
  components/
    shadcn/       # CLI catalogue
    bespoke/      # Thematic recipes (stage-dashboard, field, site/docs, …)
  hooks/
  utils/
  styles/         # tokens.css
```

## Constraints

- Controlled props only — no session store, URL sync, or product/API data fetching
- Docs kits do not bundle a markdown tree; the app injects `loadMarkdown`
- Must not import application routes or other product libraries
- Components consume `--muk-*` client tokens; shadcn utilities use semantic vars from `jadapt.css`
- Product-agnostic: no product names or map/session jargon in public API

## Develop

Storybook from the repo root: `npm run storybook`
