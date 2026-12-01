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

Mukhda here uses react-router (`AppLink`) and a Vite docs markdown loader.
Pawehe URL sync also uses react-router; `PaweheProvider` is jotai-only.

## Styles

`jadapt.css` is the island stylesheet: Tailwind + shadcn + mukhda tokens +
playfair `--play-*` tokens + semantic theme + IRV house fonts (`Inter` /
`InterDisplay` from `/fonts`) and site-header chrome. Storybook loads it via
`@/lib/jadapt/jadapt.css`. Do not import it from the global MUI shell
(`src/index.css` / App) until a product surface needs it.

## Supporting paths

- Repo-root `.storybook/` — Storybook config and shared story helpers
- `@/lib/jadapt` — island root (CSS entry and future shared assets)

## Usage

- Review with `npm run storybook` (sidebar groups: `mukhda`, `playfair`, `portolano`, `pawehe`)
- Do not import into product routes until that integration is intentional
