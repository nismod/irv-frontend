# jadapt UI libraries

UI kit libraries under `src/lib/jadapt`, reviewed in Storybook and adopted into
product routes when ready. Kept separate from the existing MUI shell until then.

## Libraries

| On disk   | Import path        | Role                                     |
| --------- | ------------------ | ---------------------------------------- |
| `mukhda/` | `@/lib/mukhda/...` | UI kit (components, tokens, docs chrome) |

Mukhda here uses react-router (`AppLink`) and a Vite docs markdown loader.

## Supporting paths

- Repo-root `.storybook/` — Storybook config and shared story helpers

## Usage

- Review with `npm run storybook`
- Do not import into product routes until that integration is intentional
