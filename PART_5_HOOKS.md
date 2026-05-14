# Part 5 Hooks

Curated starting material for Part 5 Activities 02, 03, and 04. Use these if your own Activity 01 ("Three Times I Wished") inventory didn't produce strong candidates, or as a sanity check on the ones you picked.

Part 5 continues from Part 4: by now you should already have a `CLAUDE.md`, at least one slash command under `.claude/commands/`, and one skill under `.claude/skills/` in this repo (from Activities 02/03/04 of Part 4). Part 5 layers hooks, MCP servers, and subagents on top.

## For Activity 02 — Candidate hooks

The activity asks you to build a `PreToolUse` hook that blocks `rm -rf /`. That's the canonical first hook. Once you've done that one, here are three FlashFocus-specific hooks worth trying as stretch exercises:

### 1. Block writes to seed data (PreToolUse)
**Why:** `src/lib/seed.js` is demo content that should never be edited by Claude mid-session — if Claude adds cards there, the next user's first launch looks wrong.

**Shape:**
- Event: `PreToolUse`
- Matches: Write/Edit/MultiEdit where `file_path` contains `src/lib/seed.js`
- Action: block with a message telling Claude to edit via the UI or via `useDecks` instead.

### 2. Run tests on stop (Stop hook)
**Why:** You have 17 tests that should stay green. A stop hook that runs `npm test` and warns if it fails catches "works for me but breaks CI" drift.

**Shape:**
- Event: `Stop`
- Script: shells out to `npm test`, exits non-zero if it fails
- Trade-off: slow. Only worth it on this repo if you're cycling rapidly.

### 3. Log every Write to a session log (PostToolUse)
**Why:** Makes Claude's session visible. Great for the Activity 07 (Liability Ledger) audit later — you can review what Claude actually touched.

**Shape:**
- Event: `PostToolUse`
- Matches: Write, Edit, MultiEdit
- Script: appends file_path + timestamp to `~/.claude/flashfocus-session.log`

## For Activity 03 — Candidate MCP servers

The activity walks you through the official filesystem MCP server. That's the required baseline. FlashFocus-specific MCP experiments worth trying:

### 1. Filesystem MCP pointed at a flashcard content sandbox
**Why:** The filesystem MCP gives Claude read/write access to a directory. Pointing it at `~/flashfocus-content/` (a directory of markdown study notes) lets Claude generate decks from your real notes — a real workflow, not a toy.

**Setup sketch:**
```
mkdir -p ~/flashfocus-content
echo "# Capitals\n- Oregon: Salem\n- Washington: Olympia" > ~/flashfocus-content/geography.md
claude mcp add filesystem -- npx @modelcontextprotocol/server-filesystem ~/flashfocus-content
```

Then ask Claude: *"Read the geography notes and propose a new deck I could add to FlashFocus."*

### 2. A Playwright/browser MCP for end-to-end verification
**Why:** FlashFocus is a webapp — an MCP server that can open a browser and click through the study flow closes the loop. This is advanced and optional.

**Setup sketch:** see the Playwright MCP docs (`npx @playwright/mcp`). The activity does not require this — it's an exploratory stretch.

### 3. Fetch MCP for pulling deck data
**Why:** Imagine turning a Wikipedia list into a deck. The fetch MCP lets Claude pull a URL; combine with FlashFocus's `useDecks.addCard` and you've got an end-to-end demo.

## For Activity 04 — Candidate subagents

The Lab 5 capstone asks you to build **both a hook and a subagent** for one real workflow you care about. Pick one from your Activity 01 list, or use one of these:

### 1. The "review-this-jsx" subagent
**Job:** audit one JSX file for FlashFocus conventions (functional, destructured props, named export, no inline styles, no default export).

**YAML sketch:**
```yaml
name: review-jsx
description: Audits a single JSX file for FlashFocus conventions. Invoke explicitly when you want a second pass on a component you just wrote.
tools: [Read, Grep]
model: sonnet
```

**Why it's subagent-shaped:** isolated read-only task, clear stopping condition, doesn't need your main context window polluted with all the files it looks at.

### 2. The "draft-deck-from-notes" subagent
**Job:** takes a path to a markdown file, returns a proposed deck shape (JSON matching the `seed.js` format).

**YAML sketch:**
```yaml
name: draft-deck
description: Convert a markdown study-notes file into a FlashFocus deck (JSON with {id, name, cards: [{id, front, back}]}). Invoke when the user points you at notes and asks for a deck.
tools: [Read]
model: sonnet
```

**Why it's subagent-shaped:** focused input/output, bounded by the file contents, your main agent just takes the returned JSON and calls `addCard`.

### 3. The "verify-localStorage-compat" subagent
**Job:** reads any change to `src/hooks/useDecks.js` or `src/lib/storage.js` and confirms the data shape still loads under the `flashfocus:` namespace.

**YAML sketch:**
```yaml
name: storage-compat-check
description: Run after edits to useDecks.js or storage.js. Confirms the stored shape still matches what existing localStorage entries would contain. Prevents silent breakage for users upgrading.
tools: [Read, Bash]
model: sonnet
```

**Why it's subagent-shaped:** narrow, repeatable, has a clear success/fail output.

## What *not* to make into Part 5 customizations

- **"Always run tests."** Covered by a hook (above), not a subagent. Subagents are overkill for "run a command."
- **"Format my code."** That's a prettier/editor config. If Claude keeps producing mis-formatted code, add the convention to `CLAUDE.md`, not a skill and definitely not a subagent.
- **"Generate a component."** You already have a `/new-component` slash command from Part 4. Don't rebuild it as a subagent.

If a candidate feels like "I want it to happen automatically on a specific tool call," it's a hook. If it's "I want Claude to offload a focused sub-task," it's a subagent. If it's "I want to extend Claude's tools," it's an MCP.
