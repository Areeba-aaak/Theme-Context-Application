# React Hooks Guide (Theme Context Application)

A self-documenting React reference page: it explains all of React's core
hooks (`useState`, `useEffect`, `useContext`, `useRef`, `useMemo`,
`useCallback`, `useReducer`, and custom hooks), and it's themeable with a
light/dark switch built entirely with the Context API — so the page is both
the lesson and the live example.

## Features

- Light/dark theme toggle powered by React Context (`ThemeProvider` +
  `useTheme`), with the choice persisted to `localStorage` and the OS's
  `prefers-color-scheme` used as the initial default.
- One section per core hook, each with a plain-language description, where
  it's actually used in real frontend work, and a small interactive demo.
- Responsive layout: full inline navigation on desktop, collapsing to a
  hamburger-triggered dropdown menu on mobile.

## Tech stack

- React 19
- Vite (dev server + build)
- ESLint (`eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`)
- Plain CSS with custom properties (no CSS framework) — theme colors are
  driven by a `data-theme` attribute on `<html>`

## Getting started

```bash
npm install
npm run dev
```

The dev server prints a local URL (typically `http://localhost:5173`).

## Available scripts

| Command           | Description                              |
| ------------------ | ----------------------------------------- |
| `npm run dev`       | Start the Vite dev server with HMR        |
| `npm run build`     | Build a production bundle to `dist/`      |
| `npm run preview`   | Preview the production build locally      |
| `npm run lint`      | Run ESLint over the project               |

## Project structure

```
src/
├── components/
│   ├── Header.jsx          # Nav bar, brand link, hamburger toggle (mobile), ThemeToggle
│   ├── Intro.jsx            # Hero section; reads theme via useTheme()
│   ├── HooksGuide.jsx        # Renders one HookSection per hook, with a live demo
│   ├── HookSection.jsx       # Presentational: heading, signature, description, demo slot
│   ├── Footer.jsx            # Footer with a second ThemeToggle instance
│   ├── ThemeToggle.jsx        # Sun/moon animated switch UI
│   └── demos/
│       ├── CounterDemo.jsx    # useState
│       ├── TitleDemo.jsx      # useEffect
│       ├── FocusDemo.jsx      # useRef
│       ├── MemoDemo.jsx       # useMemo
│       ├── CallbackDemo.jsx   # useCallback
│       └── ReducerDemo.jsx    # useReducer
├── context/
│   ├── theme-context.js      # createContext(null) — kept separate for Fast Refresh
│   └── ThemeContext.jsx       # ThemeProvider: owns theme state, syncs localStorage + data-theme
├── hooks/
│   └── useTheme.js            # Custom hook: useContext(ThemeContext) with a Provider guard
├── App.jsx                    # Composes Header, Intro, HooksGuide, Footer
├── App.css                    # All styling, incl. light/dark CSS variables and responsive rules
└── main.jsx                   # Wraps <App /> in <ThemeProvider> and mounts it
```

## How the theming works

1. `main.jsx` wraps the whole app in `<ThemeProvider>` once, at the root.
2. `ThemeProvider` (in `context/ThemeContext.jsx`) holds `theme` in
   `useState`, initialized from `localStorage` (falling back to the OS
   preference). A `useEffect` writes `data-theme` onto `<html>` and persists
   the value to `localStorage` whenever `theme` changes.
3. Any component in the tree calls `useTheme()` to read `{ theme,
   toggleTheme, setLight, setDark }` — no props are passed down for this,
   which is the whole point of using Context here.
4. CSS variables scoped to `[data-theme="light"]` / `[data-theme="dark"]` in
   `App.css` handle the actual color changes; React only ever toggles the
   attribute.

## Responsive behavior

- **Desktop (`> 700px`):** nav links render inline in the header.
- **Mobile (`≤ 700px`):** the nav collapses behind a hamburger button in
  `Header.jsx`; tapping it opens a dropdown panel anchored under the header,
  and it auto-closes when a link is clicked.