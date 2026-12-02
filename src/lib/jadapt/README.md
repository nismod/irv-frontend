# jadapt UI libraries

UI kit libraries under `src/lib/jadapt`, reviewed in Storybook and adopted into
product routes when ready. Kept separate from the existing MUI shell until then.

## Libraries

| On disk      | Import path           | Role                                                |
| ------------ | --------------------- | --------------------------------------------------- |
| `mukhda/`    | `@/lib/mukhda/...`    | UI kit (components, tokens, docs chrome)            |
| `playfair/`  | `@/lib/playfair/...`  | Charts, legends, figure helpers (visx + `--play-*`) |
| `portolano/` | `@/lib/portolano/...` | MapLibre + deck.gl map engine                       |
| `pawehe/`    | `@/lib/pawehe/...`    | Session, URL sync, stage joins, map recipes         |

Mukhda uses react-router (`AppLink`). Docs kits take an injected
`loadMarkdown` (apps that ship markdown can use
`createDocsMarkdownLoaderFromGlob`). Pawehe URL sync also uses react-router;
`PaweheProvider` is jotai-only. Place search is injected (`searchPlaces` or a
product proxy) — the stage does not silently call public Nominatim.

Portolano ships the product `BaseMap` (MapLibre + `MapLibreOverlay`) plus a
legacy `DeckGLOverlay` path used by older demos — prefer `BaseMap` +
`DeckLayers` for new work.

## Styles

`jadapt.css` is the island stylesheet: Tailwind + shadcn + mukhda `--muk-*`
component tokens + playfair `--play-*` + pawehe `--paw-*` + the semantic
theme layer (`--primary`, `--background`, … for shadcn utilities) + IRV house
fonts (`Inter` / `InterDisplay` from `/fonts`) and site-header chrome.
Storybook loads it via `@/lib/jadapt/jadapt.css`. Do not import it from the
global MUI shell (`src/index.css` / App) until a product surface needs it.

## Supporting paths

- Repo-root `.storybook/` — Storybook config and shared story helpers
- `@/lib/jadapt` — island root (CSS entry and future shared assets)

## Usage

- Review with `npm run storybook` (sidebar groups: `mukhda`, `playfair`, `portolano`, `pawehe`)
- Do not import into product routes until that integration is intentional
