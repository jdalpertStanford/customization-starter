# FlashFocus

A tiny React flashcard study app. Starter repo for Claude Code Parts 4 and 5. Part 4 activities add a `CLAUDE.md`, a slash command, and a skill; Part 5 adds hooks, MCP servers, and subagents on top of the same repo.

## Run it

```
npm install
npm run dev       # http://localhost:5173
npm test          # Vitest
npm run build     # production build
```

> ⚠️ The dev command is `npm run dev`, **not** `npm start`. This is the kind of thing your CLAUDE.md should capture.

## What it does

- Create and delete flashcard decks
- Add and delete cards in a deck
- Study a deck card-by-card (flip, next, shuffle)
- Persists everything in `localStorage` — no backend, no account

Two demo decks (US State Capitals, Common Spanish Verbs) are seeded on first launch so you see something immediately.

## Project tour

- `src/main.jsx` — ReactDOM entry point
- `src/App.jsx` — top-level view switching (list / deck / study)
- `src/components/` — UI components, all functional, all destructure props
- `src/hooks/` — `useDecks` (CRUD + persistence), `useStudySession` (study flow)
- `src/lib/storage.js` — localStorage wrapper, namespaced with `flashfocus:`
- `src/lib/shuffle.js` — pure Fisher–Yates shuffle
- `src/lib/seed.js` — demo decks
- `src/styles/app.css` — plain CSS, no framework
- `src/__tests__/` — Vitest tests

## Part 4 activity map

**Before you start:** skim `WORKSHOP_HOOKS.md`. It lists facts about this repo that aren't obvious from the code alone — the raw material you'll pick from for each activity below.

- **Activity 02 — First CLAUDE.md.** Use this repo as your real codebase. See `WORKSHOP_HOOKS.md` for non-derivable facts worth capturing.
- **Activity 03 — First slash command.** `WORKSHOP_HOOKS.md` lists candidate repetitions with a clear `$ARGUMENTS` slot.
- **Activity 04 — First skill.** `WORKSHOP_HOOKS.md` lists auto-trigger candidates — things you'd want to fire reflexively, not on invocation.

## Part 5 activity map

Continues on the same repo. By now you should have a `CLAUDE.md`, a slash command under `.claude/commands/`, and a skill under `.claude/skills/`. See `PART_5_HOOKS.md` for curated candidates.

- **Activity 02 — First hook.** Build a `PreToolUse` hook (the canonical `rm -rf /` block, then stretch candidates in `PART_5_HOOKS.md`).
- **Activity 03 — Wire an MCP server.** Official filesystem MCP; FlashFocus-specific experiments in `PART_5_HOOKS.md`.
- **Activity 04 — Lab 5: Harden Your Workflow.** Build a hook + subagent for a real workflow. Candidates in `PART_5_HOOKS.md`.

Do **not** peek at `INSTRUCTOR_ANSWERS.md` before you've done the activities yourself.
