# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

```bash
npm run dev      # Start dev server (Turbopack) at http://localhost:3000
npm run build    # Production build
npm run lint     # ESLint (eslint-config-next core-web-vitals + typescript)
```

There are no tests. TypeScript type checking runs implicitly via the build.

## Architecture

This is a **Next.js 16 App Router** project. The entire app is a single page: `src/app/page.tsx` renders `<Game />`.

### State layers

Two React contexts sit at the root:

| Context | File | Owns |
|---|---|---|
| `ThemeProvider` | `src/context/ThemeContext.tsx` | `theme` (`'light'`/`'dark'`), `toggleTheme()`. Persists to `localStorage` key `"sudoku-theme"`. Toggles `.dark` class on `<html>`. |
| `SudokuProvider` | `src/context/SudokuContext.tsx` | All game state: `gameArray`, `initArray`, `cellSelected`, `numberSelected`, `difficulty`, `fastMode`, `won`, `timeGameStarted`. |

`ThemeProvider` wraps the body in `layout.tsx`. `SudokuProvider` wraps `GameInner` inside `Game.tsx`.

### Game logic — `src/components/Game.tsx`

`Game.tsx` is the only place with business logic. It is intentionally kept as a single file. Key internals:

- `initArray` — the starting puzzle (cells not in here are user-editable)
- `gameArray` — current board state; `'0'` means empty
- `solvedArray` — full solution, used only for hint and mistakes-mode validation
- `history: string[][]` — stack of previous `gameArray` snapshots; Undo pops it
- **Mistakes Mode**: rejects fills that don't match `solvedArray`
- **Fast Mode**: clicking a number highlights matching cells; clicking a cell fills it directly

`_createNewGame()` calls `getUniqueSudoku()` from `src/solver/UniqueSudoku.tsx`, which wraps `src/solver/sudoku.ts` (the robatron sudoku.js library). Difficulty controls how many cells are pre-filled (Easy: 45, Medium: 40, Hard: 30).

### Styling

**No Tailwind utilities are used in game components** — styling is entirely via `src/app/game.css` using semantic CSS class names. Tailwind is available for future use (configured in `globals.css`).

`src/app/game.css` defines the full design token system:
- `:root` — light theme CSS custom properties
- `html.dark` — dark theme overrides
- Key tokens: `--bg`, `--on-surface`, `--primary`, `--secondary-accent`, `--cell-highlight`, `--cell-selected-bg`, `--font-display` (Libre Caslon Text), `--font-ui` (Hanken Grotesk)

Fonts are loaded via `next/font/google` in `layout.tsx` and exposed as CSS variables `--font-display` and `--font-ui`.

### Cell class naming

`GameSection.tsx` applies CSS classes to each `<td>` that drive all visual states. Never change these class names without updating `game.css`:

- `game__cell` — base
- `game__cell--filled` — pre-filled clue (from `initArray`)
- `game__cell--userfilled` — entered by user
- `game__cell--selected` — currently selected cell
- `game__cell--highlightselected` — same row/col/box as selected, or same number

### Component tree

```
layout.tsx  →  ThemeProvider
  page.tsx  →  <Game />
    SudokuProvider
      GameInner
        Header        (theme toggle + new game)
        GameSection   (9×9 table, pure rendering)
        StatusSection (composes all status components)
          Difficulty / Timer / Numbers / Action / Mode
        Footer
```

`StatusSection`, `GameSection` and all leaf components contain **no logic** — they are pure renderers that receive callbacks from `Game.tsx`.
