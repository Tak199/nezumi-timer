# CLAUDE.md

## Project Overview

**Nezumi Timer** (ねずみタイマー / "Mouse Timer") is a Pomodoro timer web application with an animated mouse character that eats cheese during focus sessions. The UI is in Japanese. It is a purely client-side single-page application with no backend, database, or API integrations.

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript 5 (strict mode)
- **UI**: React 19
- **Styling**: Tailwind CSS 4 + inline styles for dynamic/theme-driven values
- **Font**: Nunito (Google Fonts, weights 700/800/900)
- **Linting**: ESLint 9 (flat config) with `eslint-config-next/core-web-vitals` and `eslint-config-next/typescript`

## Commands

```sh
npm run dev      # Start development server (http://localhost:3000)
npm run build    # Production build
npm run start    # Run production server
npm run lint     # Run ESLint
```

No test runner is configured.

## Project Structure

```
src/
├── app/                          # Next.js App Router
│   ├── layout.tsx                # Root layout (font, metadata, lang="ja")
│   ├── page.tsx                  # Main page — "use client", orchestrates all components
│   ├── globals.css               # Tailwind CSS import only
│   └── favicon.ico
├── components/
│   ├── Cheese/                   # SVG cheese & mouse animation
│   │   ├── CheeseBar.tsx         # Animated cheese bar (progress visualization)
│   │   ├── CheeseScene.tsx       # Composes CheeseBar + MouseCharacter + Crumbs
│   │   ├── Crumbs.tsx            # Cheese crumb particles
│   │   └── MouseCharacter.tsx    # Animated mouse SVG with eating/sleeping states
│   ├── Settings/
│   │   └── DurationPicker.tsx    # Focus/break duration preset buttons
│   ├── Timer/
│   │   ├── ActionButtons.tsx     # Start/pause/reset controls
│   │   ├── PhaseLabel.tsx        # Current phase label with emoji
│   │   └── TimerDisplay.tsx      # MM:SS countdown display
│   └── SessionDots.tsx           # Completed session counter (cheese emojis)
├── hooks/
│   └── useTimer.ts               # Core timer logic (state machine, intervals)
├── lib/
│   └── theme.ts                  # All design constants, color themes, SVG geometry
└── types/
    └── timer.ts                  # TimerState, TimerControls, Phase type definitions
```

## Architecture

### Data Flow

`useTimer` hook (single source of truth) → `page.tsx` (container) → child components (presentational)

All timer state lives in `useTimer`. Components receive data and callbacks via props. There is no external state management library.

### Timer State Machine

Phases: `idle` → `focusing` ↔ `breaking`, any active phase → `paused` → resume, any → `idle` (reset)

Phase type: `"idle" | "focusing" | "breaking" | "paused"`

When `focusing` completes, `completedSessions` increments and phase switches to `breaking`. When `breaking` completes, phase returns to `focusing`.

### Theme System

Four visual themes (`focus`, `breaking`, `idle`, `paused`) defined in `src/lib/theme.ts`. Each theme provides colors for backgrounds, text, cheese, buttons, etc. The `THEME_KEY_MAP` maps phase strings to theme keys. Themes are applied via Tailwind classes for gradients and inline `style` props for dynamic colors.

### SVG Animations

The mouse character and cheese bar use native SVG animation elements (`<animate>`, `<animateTransform>`), not CSS animations. All SVG geometry constants (dimensions, positions, hole coordinates) are centralized in `src/lib/theme.ts`.

## Code Conventions

- **Components**: PascalCase filenames and names, function declarations (not arrow functions), `export default`
- **Hooks**: `use` prefix, camelCase, named exports
- **Types**: PascalCase, defined in `src/types/`. Every component defines a `Props` interface
- **Constants**: UPPER_SNAKE_CASE, centralized in `src/lib/theme.ts`
- **Imports**: Use `@/*` path alias (maps to `src/*`). Types imported with `import type`
- **Comments**: Written in Japanese
- **State updates**: Immutable via spread operator, functional `setState` pattern throughout
- **No testing framework** is currently set up

## Path Alias

`@/*` → `./src/*` (configured in `tsconfig.json`)

## Key Files for Common Changes

| Change | File(s) |
|--------|---------|
| Timer durations/presets | `src/lib/theme.ts` (constants at top) |
| Timer logic/transitions | `src/hooks/useTimer.ts` |
| Visual themes/colors | `src/lib/theme.ts` (`THEMES` object) |
| Phase labels/emoji | `src/lib/theme.ts` (`PHASE_LABELS`) |
| Mouse animation | `src/components/Cheese/MouseCharacter.tsx` + `theme.ts` (`MOUSE_ANIM`) |
| Cheese appearance | `src/components/Cheese/CheeseBar.tsx` + `theme.ts` (`CHEESE`, `CHEESE_HOLES`) |
| Page layout | `src/app/page.tsx` |
| Metadata/font | `src/app/layout.tsx` |
