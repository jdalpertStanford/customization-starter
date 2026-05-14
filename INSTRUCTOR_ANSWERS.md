# Instructor Answer Key — Parts 4 and 5 Activities on FlashFocus

Do not share with students. Reference material for grading and coaching. Part 4 activities are below; Part 5 material is at the bottom of the file.

## Activity 02 — CLAUDE.md

### What good looks like

A terse, fact-dense file. 10–20 lines. Every bullet is *true on every prompt* and *not derivable* from the code.

**Reference CLAUDE.md for this repo:**

```markdown
# FlashFocus — Notes for Claude

## Stack
- React 18 + Vite. Plain JSX (no TypeScript).
- Tests run with Vitest: `npm test`. NOT Jest.
- Dev server: `npm run dev`. NOT `npm start`.

## Conventions
- All components are functional components with destructured props.
- Named exports only; no default exports.
- Styling is plain CSS in `src/styles/app.css`. No Tailwind, no CSS-in-JS.
- Global state: `localStorage` via `src/lib/storage.js`. No Redux, Zustand, or Context.

## Out of scope
- Spaced-repetition algorithms, account sync, backend APIs, mobile-native code.
- Do not propose features in these areas unless explicitly asked.

## Before declaring done
- `npm test` passes.
- `npm run build` succeeds.
```

### Common student mistakes

- **Mushy preferences.** "We value clean code." "Be concise in comments." → These don't change behavior. Flag for rewrite.
- **Derivable facts.** "This project uses React." "Components live in `src/components`." → Claude reads this from the code. Flag for cut.
- **Aspirational rules.** "Always add TypeScript types." (but the repo is JSX.) → Flag as false.
- **Over-long.** If it's >30 lines on a codebase this small, it's too long. Every line should earn its place.
- **No "out of scope" section.** Students often write only positive rules. Negatives ("do not propose X") are often more valuable because they stop known bad suggestions.

### Grading rubric

| Check | Pass |
|---|---|
| At least one fact about the build/test command | ✓ |
| At least one fact about the storage/state choice | ✓ |
| At least one "out of scope" rule | ✓ |
| No derivable facts | ✓ |
| Under 30 lines | ✓ |

### Before/after test

The activity asks students to run a prompt twice — before and after the CLAUDE.md exists. Good prompts to use for the A/B:
- "Add a button to the Card component that marks it as mastered."
- "Add a way to persist progress to a server."
- "Refactor the deck state to use Redux."

All three should produce visibly different outputs with vs. without a good CLAUDE.md.

## Activity 03 — Slash Command

### Reference command: `/new-component <Name>`

File: `.claude/commands/new-component.md`

```markdown
---
description: Scaffold a new React component with the FlashFocus conventions.
allowed-tools: Write, Read
---

Create a new functional component named `$ARGUMENTS` following the conventions of this repo.

1. Create `src/components/$ARGUMENTS.jsx` with:
   - A named export (not default).
   - Functional component with destructured props.
   - No inline styles; use a className that maps into `src/styles/app.css`.
2. Create `src/__tests__/$ARGUMENTS.test.jsx` with:
   - A single `describe` block for the component.
   - One rendering test using `@testing-library/react`.
3. Do NOT modify existing files. Do NOT add a route or wire the component in — that's for a follow-up prompt.
4. Do NOT add TypeScript — this is plain JSX.

Output what you created, then stop.
```

### Grading rubric

| Check | Pass |
|---|---|
| Has a `description` frontmatter field | ✓ |
| Uses `$ARGUMENTS` (not a hardcoded name) | ✓ |
| Body is structured (numbered steps or clear sections), not prose | ✓ |
| Student ran it twice with different arguments | ✓ |
| Committed to the repo (`.claude/commands/<name>.md` tracked in git) | ✓ |

### Common mistakes

- **Prose command.** "Please create a new component for me with the usual conventions." → Too narrative. Round 2 with a different argument will fail.
- **Hardcoded specifics.** Command works only for one specific name because the student wrote the name into the body instead of using `$ARGUMENTS`.
- **No `allowed-tools`.** Not required, but a good security habit — flag it as a stretch goal.
- **Doing too much.** Command tries to also wire the component into routing, update tests, etc. Scope creep. First slash commands should do *one* thing.

## Activity 04 — Skill

### Reference skill: state-management redirect

Folder: `.claude/skills/redirect-state-management/`

**`SKILL.md`:**

```markdown
---
name: redirect-state-management
description: Use this skill when the user asks to add global state management, a state store, Redux, Zustand, MobX, React Context, or any shared-state library to the FlashFocus codebase. Covers phrases like "add a store", "set up Context for X", "use Redux for decks", "add global state". Redirects toward useState + localStorage via src/lib/storage.js. NOT for local component state (useState within a single component) or for form input state.
---

# Redirect State Management

FlashFocus uses `useState` + `localStorage` via `src/lib/storage.js` as its only state-management approach. Do not introduce Redux, Zustand, MobX, or React Context.

## When this applies

The user is asking to share state across components or persist state. Examples:
- "Add a store for the decks"
- "Set up Context for the active deck"
- "How do I share study progress across pages?"

## What to do instead

1. Find or create a custom hook in `src/hooks/` that owns the state (see `useDecks.js` for the pattern).
2. Use `useState` inside the hook, and `read`/`write` from `src/lib/storage.js` for persistence.
3. Return the state and its updaters from the hook.
4. Components call the hook where they need the state.

See `src/hooks/useDecks.js` for the canonical example.

## If the user pushes back

Acknowledge the trade-off (prop drilling can get noisy) and offer to extract the shared state into a custom hook rather than adding a library.
```

**Supporting file `examples.md`:**

```markdown
# State management examples in this repo

- `src/hooks/useDecks.js` — CRUD over decks, persists to localStorage. The canonical pattern.
- `src/hooks/useStudySession.js` — transient study state, no persistence. Lives in the component tree.
- `src/lib/storage.js` — the approved persistence layer.
```

### Trigger description rubric — the five rules

1. **Leads with the user's verb.** "Use this skill when the user asks to..." ✓
2. **Lists 3+ synonyms.** Redux, Zustand, MobX, Context, store, global state. ✓
3. **Names the domain.** FlashFocus codebase. ✓
4. **Gives example phrasings verbatim.** "add a store", "set up Context for X", etc. ✓
5. **Ends with a NOT clause.** "NOT for local component state..." ✓

### Grading rubric

| Check | Pass |
|---|---|
| SKILL.md has frontmatter with `name` and `description` | ✓ |
| Description follows all 5 trigger rules | ✓ |
| At least one supporting file in the folder (not just SKILL.md) | ✓ |
| Student iterated on the trigger description 3–5 times | ✓ |
| Positive test: skill fires on "add a Redux store" or similar | ✓ |
| Negative test: skill stays quiet on "add useState to NewDeckForm" | ✓ |

### Common mistakes

- **Trigger too broad.** "Use when working with React state." → Fires on every useState. Teach: add a NOT clause and list specific phrases.
- **Trigger too narrow.** "Use when user says 'add Redux'." → Misses Zustand, MobX, Context. Teach: synonyms.
- **Should have been a slash command.** Student built "review my code" as a skill — but review is always invoked, never auto-triggered. Push them to convert.
- **No supporting file.** Just a SKILL.md. The folder-not-file model expects at least one supporting file (examples, reference, template). Not a failure, but flag as a stretch goal.
- **Skill body is the trigger description again.** The description is for routing; the body is what Claude reads *after* the skill has been selected. They should say different things.

## Debrief prompts

Good closing questions for Activity 07 (Personal Kit Audit):

- Which of your three artifacts (CLAUDE.md, command, skill) do you think you'll actually use this week?
- Look at your skill's trigger description. If you deleted the NOT clause, what would it incorrectly fire on?
- Your slash command — does its body read like prose or like a checklist? If prose, rewrite as numbered steps.
- Of the three primitives (memory / command / skill), which one did you reach for first, and was it the right fit? A common audit finding: "I made it a skill but I always invoke it by name — should be a command."

---

# Part 5 Instructor Answers

## Activity 02 — First Hook

### Reference hook (the canonical `rm -rf /` block)

File: `~/.claude/hooks/block-rm-rf-root.sh`

```bash
#!/usr/bin/env bash
# PreToolUse hook: block `rm -rf /` and close variants.
set -euo pipefail

# The hook gets the tool call as JSON on stdin.
input=$(cat)

command=$(echo "$input" | python3 -c "import json,sys; d=json.load(sys.stdin); print(d.get('tool_input',{}).get('command',''))")

if echo "$command" | grep -qE '(^|[^a-zA-Z0-9_])rm[[:space:]]+(-[a-zA-Z]*r[a-zA-Z]*f[a-zA-Z]*|-[a-zA-Z]*f[a-zA-Z]*r[a-zA-Z]*)[[:space:]]+/([[:space:]]|$)'; then
  echo "Blocked: 'rm -rf /' pattern detected. If this is intentional, run it manually outside Claude." >&2
  exit 2
fi

exit 0
```

Wired in `~/.claude/settings.json`:

```json
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Bash",
        "hooks": [{ "type": "command", "command": "~/.claude/hooks/block-rm-rf-root.sh" }]
      }
    ]
  }
}
```

### Grading rubric

| Check | Pass |
|---|---|
| Script is executable (`chmod +x`) | ✓ |
| Exits 2 (not 1) to signal a block | ✓ |
| Matches `rm -rf /` AND close variants like `rm -fr /`, `rm -rf /*` | ✓ |
| Under 30 lines | ✓ |
| Wired in `settings.json` under `PreToolUse` with a Bash matcher | ✓ |
| Student demonstrated the hook firing on a fake `rm -rf /` input | ✓ |

### Common mistakes

- **Matches too much.** A pattern that blocks any `rm` call locks students out of `rm some-local-file.tmp`. The win condition is blocking `/` root deletion, not all deletion.
- **Matches too little.** Regex only matches `rm -rf /` literal, misses `rm -fr /` or `rm -rf  /` (double space). Push students to think about variants.
- **Wrong exit code.** Exit 1 fails the hook but doesn't block. Exit 2 is the block signal.
- **Trusts stdin shape.** The JSON structure for tool calls is well-defined — students who write their own parser from scratch miss fields. Prefer `jq` or Python one-liners.

## Activity 03 — MCP Server

The activity is mostly setup-and-observe. Grading is minimal:

| Check | Pass |
|---|---|
| `claude mcp add filesystem -- npx @modelcontextprotocol/server-filesystem ~/mcp-sandbox` succeeds | ✓ |
| `/mcp` command shows the server | ✓ |
| Student called at least one tool from the server | ✓ |
| Student can articulate why the server is in **local scope** and not promoted | ✓ |

The "why not promote" answer: promotion adds to `~/.claude.json`, affecting every project. Local scope is a safe experiment. A student who promotes the filesystem MCP server globally has missed the point.

## Activity 04 — Lab 5: Harden Your Workflow

The capstone. Student ships one hook AND one subagent tied to a real workflow from Activity 01.

### Reference pair (using the FlashFocus "block edits to seed.js" hook + "review-jsx" subagent)

**Hook:** `~/.claude/hooks/protect-flashfocus-seed.sh`

```bash
#!/usr/bin/env bash
set -euo pipefail
input=$(cat)
path=$(echo "$input" | python3 -c "import json,sys; print(json.load(sys.stdin).get('tool_input',{}).get('file_path',''))")
if [[ "$path" == *"flashfocus"*"src/lib/seed.js" ]]; then
  echo "Blocked: seed.js is demo content. Edit via the UI or useDecks, not directly." >&2
  exit 2
fi
exit 0
```

Wired under `PreToolUse` with matcher `Write|Edit|MultiEdit`.

**Subagent:** `~/.claude/agents/review-jsx.md`

```markdown
---
name: review-jsx
description: Audits one JSX file for FlashFocus conventions (functional components, destructured props at parameter, named export only, no inline styles, no default export). Invoke when the user wants a second pass on a component they just wrote or edited.
tools: [Read, Grep]
model: sonnet
---

You are a strict reviewer for FlashFocus JSX components.

Given a single `.jsx` file path, check:

1. Uses a **named** export (`export function Foo`, not `export default`).
2. Takes **destructured** props at the parameter, not `props.x` access.
3. Uses a **function** component, not a class.
4. Has **no inline styles** (no `style={{...}}` attributes). Uses className only.
5. Has **no `React.FC`** or TypeScript annotations — this repo is plain JSX.

Return a short report:
- Line-by-line violations (with line numbers).
- One-sentence verdict: "passes" or "needs changes".

Do NOT modify the file. Do NOT comment on logic, only on conventions.
```

### Grading rubric

| Check | Pass |
|---|---|
| Hook has a one-sentence job | ✓ |
| Hook is under 30 lines | ✓ |
| Subagent has YAML frontmatter with name + description | ✓ |
| Subagent's `tools` list is **narrow** (2–4 tools, not "all") | ✓ |
| Subagent's description follows the five-rule trigger format (even though subagents don't auto-fire, the description disciplines invocation) | ✓ |
| Student demonstrated the hook firing AND the subagent running, end to end | ✓ |
| Both tied to a **real** workflow from the student's Activity 01 list | ✓ |

### The two failure modes to watch for

1. **"Just in case" tools.** Subagent's tool list includes `Write` or `Bash` because "what if I need it?" Push back: every extra tool is a drift vector. If it's not used, remove it.
2. **Hook that does too much.** Hook is 80 lines, does linting + type-checking + log rotation. Flag as scope creep — a hook's job is one sentence. Extract the other work to a script the hook calls, or drop it.

## Activity 05 — Subagent Design Review

Grading is on the quality of **critiques**, not on creating a new subagent. The three knobs (tools, model, system prompt) are the rubric.

**Strong critique looks like:**
- "The `tools` list has `Write` but the job description says 'audit only' — these contradict. Drop `Write`."
- "The system prompt is 400 words; the job is a 3-bullet checklist. The length invites drift. Compress to 100 words."
- "Using `opus` for this — is any of this work hard enough to need it? Sonnet or haiku is probably right."

**Weak critique looks like:**
- "Looks fine." (no engagement)
- "Could use more detail." (not tied to a knob)
- "I would have done it differently." (not actionable)

## Activity 06 — Customization Triage

The five scenarios and the answer key are in the docx. No repo involvement.

The one coaching note: a student who picked "do nothing" for fewer than 1 out of 5 scenarios is almost certainly over-customizing. The right answer to at least one scenario in a 5-scenario drill is usually "this isn't painful enough yet."

## Activity 07 — Liability Ledger

Audit rubric:

| Student claim | What to probe |
|---|---|
| "Everything is ASSET." | Probably a LIABILITY denial. Ask: which one have you invoked in the last 7 days? |
| "I have 10+ skills." | Too many. Most first-pass skills should be demoted to commands or deleted. |
| "I have zero UNCERTAIN." | Either a mature kit or zero self-reflection. Check whether they set test conditions. |
| "Biggest liability is my CLAUDE.md." | Usually correct — first CLAUDE.md's often have aspirational rules that aren't enforced. |

The single most useful line in the audit is the one-sentence honest statement about their customization tendency (over/under-engineer). That line is the artifact. Grade nothing else as hard.
