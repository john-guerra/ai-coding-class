# Week 11: Claude Code Extensibility Quiz

## Quiz Settings (Configure in Canvas)

| Setting | Value |
|---------|-------|
| **Quiz Type** | Graded Quiz |
| **Points** | 22 points |
| **Time Limit** | 15 minutes |
| **Allowed Attempts** | 1 |
| **Shuffle Answers** | Yes |
| **Show One Question at a Time** | Yes |
| **Lock Questions After Answering** | Yes |
| **Due Date** | Before the week's first class: Tue 10:35 AM PT (Oak/Hybrid) · Wed 1:00 PM PT (San Jose) |
| **Available From** | Start of the week (quiz + readings are pre-class) |
| **Published** | No (until ready) |

---

## Quiz Instructions

This quiz assesses your understanding of the Week 11 required readings on Claude Code extensibility.

**Instructions:**
- **Time Limit:** 15 minutes
- **Questions:** 15 questions (22 points total)
- **Attempts:** One attempt only

**Topics Covered:**
- Skills vs CLAUDE.md (.claude/skills/)
- disable-model-invocation
- Hook events (PreToolUse, PostToolUse, Stop)
- Hook exit codes and deterministic enforcement
- Hooks vs CLAUDE.md (deterministic vs advisory)
- MCP (Model Context Protocol) architecture and setup
- .mcp.json for team sharing
- MCP Tool Search
- Custom sub-agents (.claude/agents/) and isolation
- Sub-agents vs skills
- Parallel development with worktrees (--worktree)
- Plugins
- Hallucinated APIs

**Academic Integrity:** This is an individual assessment. Do not use AI assistants to answer questions. Questions are designed to test your understanding, not your ability to look up answers.

---

## Questions

### Section 1: Foundational Concepts (Q1-Q6, mix of 1-2 points)

---

#### Q1: Skills vs CLAUDE.md (1 point)
**Type:** Multiple Choice

What is the key difference between putting instructions in CLAUDE.md versus creating a skill file in `.claude/skills/`?

- A) CLAUDE.md is read only when you run /init to scaffold a project, while skills are re-read on every tool call so their rules are never dropped mid-task
- B) Skills are compiled into deterministic scripts the first time they run, so they behave identically every time, while CLAUDE.md is reinterpreted by the model
- C) There is no real difference: both are concatenated into the system prompt at startup; skills just split a long CLAUDE.md into files
- D) CLAUDE.md is loaded automatically every session for universal project context, while skills are loaded on demand for specific task workflows

---

#### Q2: disable-model-invocation (1 point)
**Type:** Multiple Choice

A skill file includes `disable-model-invocation: true` in its frontmatter. What does this do?

- A) It ensures the skill can only be triggered by typing the slash command manually — Claude will never auto-invoke it based on prompt matching
- B) It stops the skill from calling the model at all, so its numbered steps run as a plain shell script, which suits fast, token-free tasks like formatting
- C) It disables the skill for the current session only; Claude Code re-enables it automatically after a restart or when /clear resets the conversation
- D) It hides the skill from teammates who clone the repo, so only the person who wrote it sees it in their slash-command menu and can run it locally

---

#### Q3: Hook Events (1 point)
**Type:** Multiple Choice

Claude Code has many hook events. Which list names three real ones?

- A) BeforeEdit, AfterEdit, OnSave
- B) OnStart, OnEdit, OnCommit
- C) PreToolUse, PostToolUse, Stop
- D) Init, Execute, Cleanup

---

#### Q4: Hook Exit Codes (1 point)
**Type:** Multiple Choice

In a PreToolUse hook script, what does exit code 2 mean?

- A) The hook hit a fatal error, so Claude Code ends the whole session and discards any edits not yet committed
- B) The hook passed with warnings: the tool call runs, and the warning goes only to the debug log
- C) The tool call is blocked, and the hook's stderr is sent back to Claude as feedback explaining why
- D) The hook timed out, so Claude Code waits a short backoff and reruns it up to three times before skipping it

---

#### Q5: MCP Architecture (2 points)
**Type:** Multiple Choice

Your team wants Claude Code to directly query your PostgreSQL database during development. Using MCP, what is the correct architecture?

- A) Claude Code reads the connection string from CLAUDE.md, opens its own database driver connection, and runs the SQL through its built-in Read tool
- B) You export the schema and rows to a JSON snapshot that the MCP config points to, and Claude Code loads that snapshot into context at startup
- C) Claude Code's built-in Database tool connects with the DATABASE_URL in .mcp.json, so PostgreSQL needs no separate server process
- D) Claude Code, as the MCP host, sends requests to a PostgreSQL MCP server, which queries the database and returns results over MCP

---

#### Q6: Hooks vs CLAUDE.md (1 point)
**Type:** Multiple Choice

You want to ensure that Prettier always runs after Claude Code edits a file — no exceptions. Should you use CLAUDE.md or a hook?

- A) A hook, because hooks are deterministic (always execute) while CLAUDE.md instructions are advisory (Claude might forget)
- B) CLAUDE.md, because its instructions are re-injected after every tool call, so Claude re-reads the rule before each edit
- C) Either works, since Claude Code converts imperative CLAUDE.md lines like "always run X" into hooks when it loads the file
- D) Neither, because Claude Code's Edit tool already applies the project's Prettier config on every write it makes

---

### Section 2: Applied Knowledge (Q7-Q12, mix of 1-2 points)

---

#### Q7: .mcp.json for Teams (1 point)
**Type:** Multiple Choice

Your P3 team has two members, and you want both to have the same MCP server connections. What is the correct approach?

- A) Each member runs `claude mcp add` with the default local scope, which syncs the server entry to teammates through their Anthropic account login
- B) Commit a `.mcp.json` file with the shared MCP server configurations — each teammate approves the project servers once, then gets the same connections
- C) Add the server configurations to CLAUDE.md, since Claude Code parses any mcpServers block it finds there and starts those servers when it launches
- D) Commit your `~/.claude.json` to the repo root, since Claude Code reads that user-level file from the project directory for every teammate who clones it

---

#### Q8: Tool Search (2 points)
**Type:** Multiple Choice

You've connected 15 MCP servers with hundreds of tools. With default settings, how does Claude Code keep their definitions from filling the context window?

- A) Claude Code disconnects the least recently used MCP servers once their definitions pass 10% of the window, then reconnects on request
- B) Claude Code summarizes each server's tools into one compressed description, and expands a server's full tool list only after you approve it
- C) Nothing is automatic: every connected tool definition is always loaded, so you must run /mcp and disable servers by hand to reclaim context
- D) Tool Search defers MCP tool definitions: only tool names load at session start, and Claude searches for and loads full definitions on demand

---

#### Q9: Sub-agents vs Skills (2 points)
**Type:** Multiple Choice

You want a security reviewer that explores the codebase for vulnerabilities without filling your main conversation with everything it reads along the way. Should you create a skill or a sub-agent?

- A) A sub-agent, because it runs in its own context window, so its exploration stays out of your main conversation and only its findings come back
- B) A skill, because skills run in a sandboxed copy of the repository, so the reviewer can't accidentally modify any files while it scans the code
- C) Neither, because Claude Code's permission system blocks the model from reading auth files, so an AI reviewer can't see the risky code
- D) A skill, because sub-agents can only read files inside .claude/agents/, so a sub-agent could never open the source code it is meant to review

---

#### Q10: Parallel Sessions with Worktrees (2 points)
**Type:** Multiple Choice

You're unsure whether to implement caching with Redis or an in-memory LRU cache, and you want to try both before choosing. What setup lets two Claude Code sessions build both versions without their edits colliding?

- A) Run two sessions in the same checkout on one branch, so each one sees the other's edits as they happen and can build on them
- B) Run one session with both approaches in a single prompt; Claude Code forks the conversation and auto-merges whichever version passes tests
- C) Start each session with `claude --worktree <name>`, so each gets its own copy of the files on its own branch, then compare the two branches
- D) Ask two sub-agents to debate the two designs in one shared context window until they agree, then let the main session write the winner

---

#### Q11: Plugins (1 point)
**Type:** Multiple Choice

Your team has two skills, a sub-agent and a PostToolUse hook that work well in your repo. Another team wants the same setup in their projects. What does packaging them as a plugin add?

- A) Plugins are required before skills or hooks run at all; without a `.claude-plugin/plugin.json` manifest, Claude Code ignores the `.claude/` folder
- B) It bundles the skills, sub-agent and hook into one unit the other team can install with one command and update from a marketplace
- C) It compiles the skills and hook into a single binary extension, so they run outside the model and use no tokens in any session
- D) It converts the hook into a skill so Claude decides when to run it, since plugins can only contain skills and sub-agents, not hooks

---

#### Q12: Sub-agent Isolation (2 points)
**Type:** Multiple Choice

You define a custom sub-agent in `.claude/agents/` that applies refactors across many files, and you plan to run several at once. By default, where does each one edit files, and how do you keep their edits from colliding?

- A) Each sub-agent automatically gets a temporary git worktree, so parallel edits never collide and no frontmatter setting is needed
- B) It edits in the main conversation's working directory; add `isolation: worktree` to its frontmatter so each run gets its own worktree
- C) It edits a sandboxed in-memory copy of the repo, and Claude Code writes the changes back only after you approve the final diff
- D) It edits under `.claude/agents/` only, so you must copy source files there first and set `cwd:` in its frontmatter to point back

---

### Section 3: Scenario-Based Questions (Q13-Q15, mix of 1-2 points)

---

#### Q13: Choosing the Right Extension Point (2 points)
**Type:** Multiple Choice

Your team has three requirements: (1) enforce that all TypeScript files use semicolons, (2) provide a standardized workflow for creating new API routes, and (3) prevent any edits to the production database migration files. Which combination of extension points should you use?

- A) Hook (PostToolUse → run linter), Skill (add-api-route workflow), Hook (PreToolUse → block migration edits with exit code 2)
- B) CLAUDE.md for all three — Claude Code turns rules marked MUST into blocking checks, so each is enforced on every edit
- C) Skills for all three — skills with disable-model-invocation: true run on every edit, so each rule fires without Claude choosing to
- D) Sub-agents for all three — a linter agent, a routes agent, and a migrations guard, each in its own worktree so none of them conflict

---

#### Q14: Parallel Development for P3 (2 points)
**Type:** Multiple Choice

Your P3 pair is starting Sprint 2. You have 12 issues on your scrumboard. What is the recommended approach for parallel development with Claude Code?

- A) One person drives Claude Code while the other reviews its output live, because two sessions in one repo corrupt the shared .claude/ session state
- B) Each teammate takes 6 issues and runs them in one session, since Claude Code allows only one active session per git repo
- C) Both teammates prompt one shared Claude Code session, since Claude Code merges two users' prompts into a single plan covering all 12 issues
- D) Each teammate uses `claude --worktree` to work on their assigned issues in parallel, with each worktree on its own branch, merging via PRs

---

#### Q15: Hallucinated APIs (1 point)
**Type:** Multiple Choice

Claude Code generates code that calls `response.safeParseJSON()`, a method that doesn't exist on the Response object. Why are hallucinated APIs often called "the least dangerous" kind of hallucination?

- A) Because Claude Code runs its output in a sandbox before showing it, so calls to missing methods are filtered out
- B) Because they cause immediate, visible errors (the code won't compile or run), making them easy to catch
- C) Because hallucinated APIs mostly appear in test files, which never ship, so a fake method can't reach users
- D) Because TypeScript and ESLint auto-insert a stub for any unknown method, so the code runs while you fix it

---

## Canvas Import Instructions

1. **Create New Quiz** in Canvas under "Quizzes" using `canvas-extras` MCP tools
2. **Configure Settings** as shown in the Settings table above
3. **Add Questions** using `canvas_create_quiz_question` for each question
4. **Set Correct Answers** (see answer key - instructor only)
5. **Save and Preview** before publishing

## Anti-Cheating Measures Implemented

1. **Time pressure** - 15 minutes for 15 questions limits research time
2. **Answer shuffling** - Different order for each student
3. **Scenario-based** - Requires understanding and application, not just recall
4. **Single attempt** - No retakes
5. **Locked questions** - Can't go back and change answers
6. **Progressive difficulty** - Easier concepts first, harder application last
