# Workshop Hooks

Curated starting material for Part 4 Activities 02, 03, and 04. Use these if your own Activity 01 inventory didn't produce good candidates, or as a sanity check for the ones you picked.

## For Activity 02 — Facts worth capturing in CLAUDE.md

Non-derivable facts about *this* repo. Claude can read the code — it can't read your intent.

1. **Dev command is `npm run dev`, not `npm start`.** Claude defaults to `npm start` because most tutorials use it. This repo uses Vite, so it's `dev`.
2. **Tests run with Vitest, not Jest.** The imports look Jest-ish (`describe`, `it`, `expect`) but the runner is different. `vitest run` for CI, `vitest` for watch mode.
3. **State lives in `localStorage` via `src/lib/storage.js`.** Do not suggest Redux, Zustand, React Context for global state, or any backend. If persistence is needed, extend `storage.js`.
4. **All components are functional components with destructured props.** No class components. No `React.FC` annotations (this is plain JSX, not TypeScript).
5. **Styling is plain CSS in `src/styles/app.css`.** No Tailwind, no CSS-in-JS, no CSS Modules. Global class names only.
6. **Out of scope for this codebase:** spaced-repetition scheduling algorithms, user accounts, cloud sync, mobile-native UI, authentication. Don't propose features in these areas.
7. **IDs are generated client-side** via `Math.random().toString(36)` in `useDecks.js`. Good enough for a localStorage app; don't introduce `uuid` or `nanoid`.

Pick the ones that are *true on every prompt* for your CLAUDE.md. Drop the ones that aren't.

## For Activity 03 — Candidate slash commands

Each of these is a repetition that takes an argument — a clear `$ARGUMENTS` slot. Good shape for a first slash command.

### `/new-component <Name>`
Scaffold a new component following repo conventions.
- Variable: component name
- Body should tell Claude: create `src/components/<Name>.jsx` with a named export (not default), destructured props, and create a matching `src/__tests__/<Name>.test.jsx` with one render assertion.

### `/new-hook <name>`
Scaffold a custom hook.
- Variable: hook name (without the `use` prefix — command adds it)
- Body should tell Claude: create `src/hooks/use<Name>.js` with a named export, and a matching test file using `renderHook`.

### `/add-card-action <description>`
Extend the Card or StudySession flow with a new action button (e.g., "mark as known", "report bad card").
- Variable: plain-English description of the new action
- Body should force a plan first: list files touched, behavior, and a test — before writing code.

## For Activity 04 — Candidate skill triggers

Things that should fire **automatically** when the pattern appears — not on explicit invocation. These are skill-shaped, not command-shaped.

### Auto-trigger: editing JSX components
Fires when editing any `src/components/*.jsx`. Reminds Claude:
- Use functional components only
- Destructure props at the parameter
- Named export, not default

**Trigger description idea:** *"Use when the user asks to create, modify, or refactor a React component file in src/components/ (e.g., 'add a button to the Card', 'refactor DeckList', 'fix the prop types in StudySession'). Applies to any .jsx file under src/components/. NOT for test files or non-component code."*

### Auto-trigger: state management keywords
Fires when the user says things like "add state management", "use Redux", "add a store", "set up Context".
- Redirects toward `useState` + `localStorage` via `storage.js`
- Names the specific files to edit (`useDecks.js` or a new hook)

**Trigger description idea:** *"Use when the user asks to add global state, a state store, Redux, Zustand, MobX, React Context, or any shared-state library in this repo. Covers phrases like 'add a store', 'set up Context', 'use Redux for X'. Redirects toward useState + localStorage. NOT for local component state."*

### Auto-trigger: persistence keywords
Fires when the user talks about saving, syncing, or backend.
- Redirects toward extending `storage.js`
- Names localStorage as the approved mechanism

**Trigger description idea:** *"Use when the user asks to persist data, sync to a server, add a backend, save to a database, or add an API endpoint. Covers phrases like 'save this to the server', 'add a backend', 'sync across devices'. Points to src/lib/storage.js as the only approved persistence layer."*

## What *not* to make a skill out of

These are tempting but wrong:

- **"Always use semicolons"** — derivable from the code. CLAUDE.md at most, probably nothing.
- **"Run `npm test` before finishing"** — a hook fits better than a skill.
- **"Review my PR"** — that's a slash command (you invoke it), not a skill (auto-fires).

If a candidate feels like "I'd want to type the name to invoke it," it's a command, not a skill.
