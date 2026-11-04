---
title: "CS 6983: Claude Code Foundations"
theme: white
revealOptions:
  transition: convex
  hash: true
  history: true
---

<!-- .slide: id="title" -->

<span class="course-week">CS 6983 · Week 9 · [Class](https://johnguerra.co/classes/aiCoding_fall_2026/) · [Slides](https://johnguerra.co/lectures/aiCoding_fall2026/09_Claude_Code_Foundations/)</span>

## Claude Code Foundations

### Agentic Loop · CLAUDE.md · Tools · Context

<div class="title-footer">

**John Alexis Guerra Gómez** · [johnguerra.co](http://johnguerra.co/)

<small>jguerra at northeastern.edu · Northeastern University · Khoury College</small>

<img src="../img/seal_logotype-768x252.png" alt="Northeastern University" class="nu-seal">

<small class="cc-license">© 2026 John A. Guerra Gómez · Licensed <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></small>

</div>

---

# What We'll Cover Today

1. Where We Are -- Week 9 checkpoint
2. How Claude Code Works
3. Installation & Setup
4. CLAUDE.md Deep Dive
5. Tool Use System & Permissions
6. Context Management
7. Thinking & Planning Modes
8. Hands-on Lab

---

# Where We Are

> Week 9 -- Entering Harness 3: Claude Code

<!-- vertical -->

## Recap: The Journey So Far

**Harness 1 (Weeks 2-5):** Claude Web -- architecture, prototyping, brainstorming

**Harness 2 (Weeks 6-8):** Antigravity -- production code in the IDE, Agile workflow, pair programming

**Now -- Harness 3 (Weeks 9-11):** Claude Code -- autonomous agents in your terminal

<!-- vertical -->

## This Week: The Transition

- **P2 wraps up** -- due **Thu, Nov 12**: finish strong
- **P3 pair formation** -- form your pairs this week
- **New tool, new mental model** -- Claude Code is fundamentally different from IDE chat

P2 is teaching you pair workflow and IDE AI. P3 will push you into production-scale development with agentic tools.

---

# How Claude Code Works

> An agent, not a chatbot

<!-- vertical -->

## The Agentic Loop

Claude Code runs in a **continuous loop** -- it reads, thinks, acts, and verifies on its own.

<pre class="mermaid">
%%{init: {'theme': 'default', 'flowchart': {'nodeSpacing': 15, 'rankSpacing': 20}}}%%
flowchart LR
    A["Prompt"] --> B["Think"]
    B --> C["Tool"]
    C --> D["Observe"]
    D --> E{"Done?"}
    E -- No --> B
    E -- Yes --> F["Answer"]
</pre>

<!-- vertical -->

## Built-in Tools

<!-- .slide: class="dense" -->

| Tool | Purpose | Example |
| ------ | --------- | --------- |
| **Read** | Read file contents | Read a config file to understand project setup |
| **Edit** | Make targeted edits | Replace a function, fix a bug |
| **Write** | Create or overwrite files | Generate a new component from scratch |
| **Bash** | Run shell commands | `npm test`, `git status`, `curl` |
| **Glob** | Find files by pattern | `**/*.test.ts` to find all test files |
| **Grep** | Search file contents | Find all imports of a module |
| **WebFetch** | Fetch URLs | Pull documentation, check an API |

Claude Code selects and chains these tools autonomously to complete your task.

<!-- vertical -->

## IDE Chat vs Claude Code

<!-- .slide: class="dense" -->

| Dimension | IDE Chat (Antigravity) | Claude Code |
| ----------- | ---------------------- | ------------- |
| **Interface** | Editor sidebar | Terminal |
| **Interaction** | Turn-based (you prompt, it responds) | Agentic loop (it keeps going) |
| **File access** | Current file + context you provide | Full project via tools |
| **Shell access** | Limited or none | Full Bash access |
| **Workflow** | You drive each step | It drives, you approve |
| **Best for** | Focused edits, inline changes | Multi-file tasks, refactoring, automation |

<!-- vertical -->

## Key Insight

**Claude Code is an _agent_, not a chatbot.**

- A chatbot waits for you after every response
- An agent takes initiative -- it reads files, runs tests, fixes errors, and keeps going until the task is done

You shift from **driving** to **supervising**.

This is a different skill. You need to get good at:
- Writing clear goals (not step-by-step instructions)
- Reviewing changes (not writing code yourself)
- Knowing when to intervene vs letting it continue

---

# Installation & Setup

> Install the CLI, sign in, start a session

<!-- vertical -->

## Native Install (Recommended)

<!-- .slide: class="dense" -->

```bash
# macOS, Linux, WSL
curl -fsSL https://claude.ai/install.sh | bash
```

```powershell
# Windows PowerShell (prompt shows PS C:\)
irm https://claude.ai/install.ps1 | iex
```

<pre><code class="language-bat" style="white-space: pre-wrap;">:: Windows CMD (prompt shows C:\ without PS)
curl -fsSL https://claude.ai/install.cmd -o install.cmd &amp;&amp; install.cmd &amp;&amp; del install.cmd</code></pre>

No Node.js needed. Auto-updates in the background. Native Windows: install [Git for Windows](https://git-scm.com/downloads/win) so Claude can use Bash.

<small>Docs: [code.claude.com/docs/en/quickstart](https://code.claude.com/docs/en/quickstart)</small>

<!-- vertical -->

## Other Install Paths & Surfaces

<!-- .slide: class="dense" -->

| Method | How |
| --- | --- |
| **Homebrew** | `brew install --cask claude-code` (no auto-update by default: `brew upgrade claude-code`) |
| **WinGet** | `winget install Anthropic.ClaudeCode` (no auto-update by default: `winget upgrade Anthropic.ClaudeCode`) |
| **VS Code / JetBrains** | Search "Claude Code" in the extensions marketplace |
| **Desktop App** | Download from [claude.ai/download](https://claude.ai/download) |

All use the same engine. Needs a Pro, Max, Ultra, Team, Enterprise, or Console account (the free plan doesn't include Claude Code).

<small>npm still works (`npm install -g @anthropic-ai/claude-code`, Node 22+) but is no longer the default. See [advanced setup](https://code.claude.com/docs/en/setup).</small>

<!-- vertical -->

## Your First Session

<!-- .slide: class="dense" -->

```bash
cd ~/your-project
claude
```

What happens:

1. First run only: log in through your browser (credentials are saved)
2. Reads any `CLAUDE.md` files it finds
3. Presents a prompt -- you type your task
4. It begins the agentic loop, reading project files as needed

<!-- vertical -->

## First Time Prompts

Try something simple:

```text
> Explain the architecture of this project
```

```text
> What does the test suite cover?
```

<!-- vertical -->

## Quick Demo Setup

For today's lab, make sure you have:

```bash
# Install Claude Code (Windows: see the PowerShell/CMD commands above)
curl -fsSL https://claude.ai/install.sh | bash

# Open a NEW terminal, then verify
claude --version   # prints e.g. "2.1.x (Claude Code)"
claude doctor      # install + settings health check

# Navigate to your project
cd ~/your-p3-repo
claude
```

---

# CLAUDE.md Deep Dive

> Persistent project instructions across sessions

<!-- vertical -->

## What Is CLAUDE.md?

A markdown file in your project root that Claude Code reads **every session**.

It is your project's **onboarding document for the AI** -- the same way you'd onboard a new teammate.

```text
your-project/
  CLAUDE.md        <-- Claude Code reads this automatically
  package.json
  src/
  tests/
```

Without a CLAUDE.md, Claude Code starts every session with zero project context. With one, it immediately knows your stack, conventions, and constraints.

<!-- vertical -->

## What to Include

```markdown
# CLAUDE.md

## Tech Stack
- Next.js 14, TypeScript 5.3, Tailwind CSS
- PostgreSQL with Prisma ORM
- Jest for unit tests, Playwright for E2E

## Build Commands
npm run dev        # Start development server
npm test           # Run all tests
npm run lint       # Lint check

## Architecture
- src/app/         -- Next.js App Router pages
- src/components/  -- Reusable React components
- src/lib/         -- Business logic, DB queries
- prisma/          -- Database schema and migrations

## Conventions
- All components use TypeScript strict mode
- API routes return { data, error } shape
- Tests live next to source files (*.test.ts)
- Never use `any` type -- use `unknown` and narrow

## Do NOT
- Modify the database schema without a migration
- Skip writing tests for new API routes
- Use client components unless interactivity requires it
```

<!-- vertical -->

## What NOT to Include


**Too much content defeats the purpose.** CLAUDE.md is read every session and consumes context.

**Rule of thumb:** Keep it concise. Context files that grow beyond a few hundred lines tend to see Claude deprioritize instructions — it has too much to track.

<!-- vertical -->

# Avoid on CLAUDE.md

- **Entire codebases** -- Claude Code can read files on its own
- **Secrets or credentials** -- CLAUDE.md is committed to git
- **Long tutorials** -- Link to docs instead
- **Non-universal instructions** -- Claude wraps CLAUDE.md in "this may or may not be relevant", so non-universal rules get deprioritized

**Rule of thumb:** Keep it under 200 lines. Use @imports for detailed reference material.

<!-- vertical -->

<!-- .slide: class="dense" -->

## @imports -- Referencing Other Files

Use `@import` to pull in content from other files without duplicating it:

```markdown
# CLAUDE.md

## API Documentation
@docs/api-spec.md

## Database Schema
@prisma/schema.prisma

## Testing Patterns
@docs/testing-guide.md
```

This keeps your CLAUDE.md concise while giving Claude Code access to detailed reference material when it needs it.

<!-- vertical -->

<!-- .slide: class="dense" -->

## The CLAUDE.md Hierarchy

Claude Code merges multiple CLAUDE.md files from different locations:

```text
~/.claude/CLAUDE.md          (1) Global -- applies to ALL projects
  |
  +-- your-project/
        CLAUDE.md            (2) Project root -- main project context
        |
        +-- src/
        |     CLAUDE.md      (3) Directory -- src-specific rules
        |
        +-- tests/
              CLAUDE.md      (4) Directory -- test-specific rules
```

**Load order:** Global -> Root -> Subdirectories. Nothing overrides: files are **concatenated**, closer ones read last. Keep them consistent, since contradictions resolve unpredictably.

Global: personal preferences. Project: team rules.

<!-- vertical -->

## Auto-Memory

Claude Code can **remember things across sessions** on its own.

When you tell it something important, it may save it to its **auto memory**, a separate folder from CLAUDE.md:

```text
You: "Always use vitest instead of jest in this project"
Claude Code: saves it to ~/.claude/projects/<project>/memory/
```

You can also explicitly ask:

```text
You: "Remember that our API rate limit is 100 req/min"
```

`MEMORY.md` indexes that folder and loads every session. Review it with `/memory`, since memories accumulate and may need pruning.

<!-- vertical -->

## The /init Command

**Starting a new project?** Let Claude Code generate the initial CLAUDE.md:

```bash
cd ~/your-new-project
claude

> /init
```

<!-- vertical -->

## The /init Command (II)

Claude Code will:
1. Scan your project structure
2. Read package.json, config files, etc.
3. Generate a CLAUDE.md with tech stack, build commands, and architecture

**Always review and edit the output.** The auto-generated version is a starting point, not a finished product.

---

# Tool Use System

> How Claude Code selects tools and how you control it

<!-- vertical -->

## How Claude Selects Tools

Claude Code decides which tools to use based on the task:

- "Read the config file" -> **Read** tool
- "Find all TODO comments" -> **Grep** tool
- "Run the tests" -> **Bash** tool (`npm test`)
- "Fix the import in UserList.tsx" -> **Read** (understand) -> **Edit** (fix)
- "Add a new API route" -> **Read** (existing patterns) -> **Write** (new file) -> **Bash** (test it)

It chains tools naturally. A single prompt can trigger 10+ tool calls in sequence.

<!-- vertical -->

## The Permission Model

<!-- .slide: class="dense" -->

Claude asks before acting unless the **permission mode** or an **allow rule** says otherwise.

**Permission modes** (Shift+Tab cycles; `auto` is the default from v2.1.283):

| Mode | Runs without asking |
| ------- | ---------- |
| `default` (shown as **Manual**) | Reads only |
| `acceptEdits` | Reads, file edits, mkdir/mv/cp |
| `plan` | Reads and explores; no source edits until you approve |
| `auto` | Everything, with background safety checks |
| `dontAsk` | Pre-approved tools only; the rest is denied |
| `bypassPermissions` | Everything (isolated VMs/containers only) |

Allowlists are **rules** layered on top of any mode (next slide).

<!-- vertical -->

## Configuring Allowlists

<!-- .slide: class="dense" -->

Add trusted commands to your settings so Claude Code doesn't ask every time:

```json
{
  "permissions": {
    "allow": [
      "Read",
      "Glob",
      "Grep",
      "Bash(npm test)",
      "Bash(git status)"
    ]
  }
}
```

**Start restrictive, widen as trust builds.**

Allow read-only tools first. Add write tools after you're comfortable reviewing changes.

<!-- vertical -->

## Sandboxing

<!-- .slide: class="dense" -->

**Built-in Bash sandbox** (off by default): the OS limits which files and network domains Claude's shell commands can reach.

```text
> /sandbox        # turn it on inside a session
```

Or set `"sandbox": { "enabled": true }` in `~/.claude/settings.json`. Covers Bash commands only; file tools, MCP servers and hooks run outside it. macOS, Linux, WSL2.

**Dev container**: every command Claude runs executes inside the container.

```json
{ "image": "mcr.microsoft.com/devcontainers/base:ubuntu",
  "features": {
    "ghcr.io/anthropics/devcontainer-features/claude-code:1.0": {} } }
```

<small>Docs: [sandboxing](https://code.claude.com/docs/en/sandboxing) · [dev containers](https://code.claude.com/docs/en/devcontainer)</small>

<!-- vertical -->

## Why sandbox?

- Claude Code has full Bash access -- it can `rm -rf`, install packages, make network calls
- A sandbox limits the blast radius of mistakes
- Skipping permission prompts (`--dangerously-skip-permissions`) belongs inside a non-root dev container, and even there a malicious project can still exfiltrate what's in the container

**Best practice:** Use sandboxing for unfamiliar codebases and during learning.

---

# Context Management

> The context window is your most important resource

<!-- vertical -->

## Why Context Matters

Current models give Claude Code a 1M-token context window. That sounds like a lot, but:

- Every file read, tool output, and conversation message consumes tokens
- Long sessions still fill it up
- Near the limit, Claude **auto-compacts** into a summary, and detailed early instructions may be lost

**Context is like RAM -- you need to manage it actively.**

<!-- vertical -->

## /clear -- Reset Context

```text
> /clear
```

Wipes the conversation history. Claude Code starts fresh but still reads CLAUDE.md.

**When to use:**
- Switching to a completely different task
- Context is cluttered with irrelevant file contents
- Claude Code starts giving confused or inconsistent answers

**Think of it as closing all browser tabs and starting over.**

<!-- vertical -->

## /compact -- Summarize and Compress

<!-- .slide: class="dense" -->

```text
> /compact
```

Claude Code summarizes the conversation so far into a compressed form, freeing up context space.

**When to use:**
- Mid-task when context is getting full
- After a long exploration phase, before starting implementation
- You want to keep the thread but reclaim space

**/compact keeps the important context. /clear throws everything away.**

<!-- vertical -->

## Checkpoints and /rewind

Claude Code creates **checkpoints** at key moments (before major edits, after commits).

```text
> /rewind
```

Shows recent checkpoints and lets you roll back to a previous state -- both the conversation and file changes.

**This is your undo button.** If Claude Code makes a bad edit or goes down the wrong path, `/rewind` takes you back.

<!-- vertical -->

## Session Management

**Resume your last session:**

```bash
claude --continue
```

Picks up exactly where you left off -- same context, same files.

**Browse and pick a session:**

```bash
claude --resume
```

Shows a list of recent sessions. Useful when juggling multiple tasks.

**Key insight:** Sessions persist automatically. You don't lose work when you close the terminal.

<!-- vertical -->

## Visualizing Your Context

<!-- .slide: class="dense" -->

Use `/context` to see what's in your session window. It shows:

```bash
> /context
```

- Current token usage vs. limit
- What files and conversations are loaded
- Whether CLAUDE.md is active

**Why it matters:** near the limit, Claude auto-compacts, and early instructions can get lost unnoticed. `/context` makes the invisible visible.

> Rule of thumb: if responses start feeling "off," check `/context` first.

<!-- vertical -->

## Switching Models with /model

<!-- .slide: class="dense" -->

<div class="columns">
<div class="column">

**Switch mid-session:**
```bash
> /model opus
> /model sonnet
> /model haiku
```

Or at launch:
```bash
claude --model claude-opus-4-6
```

</div>
<div class="column">

| Model | Best for |
| ------- | ---------- |
| **Opus** | Complex refactors, architecture decisions |
| **Sonnet** | Daily coding, default balance |
| **Haiku** | Quick lookups, fast iteration |

</div>
</div>

> **Cost tip:** Use Sonnet by default. Switch to Opus when the task genuinely requires deeper reasoning.

<!-- vertical -->

## The "Context Stuffing" Anti-Pattern

<!-- .slide: class="dense" -->

**Bad:** Dumping everything into context upfront.

```text
> Read all files in src/, then read all tests, then read
> the README, then read package.json, then...
```

This fills your context window before you've done any real work.

**Good:** Let Claude Code pull in context as needed.

```text
> Add input validation to the user registration endpoint
```

Claude Code will read only the files it needs. Trust the agentic loop.

<!-- vertical -->

## The Document-then-Implement Workflow

<!-- .slide: class="dense" -->

For complex tasks, use `/clear` as a **context reset tool**:

```text
Phase 1: EXPLORE
> Explore the auth system and summarize findings

Phase 2: DOCUMENT
> Write your findings to docs/auth-analysis.md

Phase 3: /clear  (reset context -- findings are saved in the file)

Phase 4: PLAN
> Read docs/auth-analysis.md and plan the refactoring

Phase 5: /clear  (reset context again)

Phase 6: IMPLEMENT
> Read docs/auth-analysis.md and implement the plan
```

Your **findings persist in files**, not in context. This lets you tackle tasks larger than the context window.

<!-- vertical -->

## Best Practices for Context

1. **One task per session** -- start fresh for each distinct task
2. **Use /clear between tasks** -- don't carry stale context
3. **Use /compact for long sessions** -- preserve context, reclaim space
4. **Trust the agent** -- let it read files as needed, don't pre-load
5. **Keep CLAUDE.md concise** -- it's read every session, bloat wastes tokens
6. **Document then implement** -- save findings to files, /clear, then implement from the file

---

# Thinking & Planning Modes

> When to plan vs when to just do

<!-- vertical -->

## Auto Mode vs Plan Mode

**Auto mode** (where sessions start): Claude reads, edits, and runs commands without prompting; a classifier model blocks risky actions first.

```text
> Fix the broken import in UserList.tsx
```

Good for small, well-defined tasks.

**Plan mode:** Claude Code creates a plan first, then waits for your approval before executing.

```text
> /plan Refactor the authentication system to use JWT
```

Good for large, multi-file changes where you want to review the approach first.

<!-- vertical -->

## Switching Between Modes

<!-- .slide: class="dense" -->

<div class="columns">
<div class="column">

**Enter Plan mode:**
- Prefix one prompt with `/plan`
- Or press `Shift+Tab` to cycle: auto → manual → accept edits → plan

You can edit the plan before approving, redirect the approach, or cancel entirely.

</div>
<div class="column">

**In Plan mode, Claude Code will:**
1. Analyze the codebase
2. Create a step-by-step plan
3. Show you the plan
4. Wait for your approval
5. Execute the plan

</div>
</div>

<!-- vertical -->

## Extended Thinking

<!-- .slide: class="dense" -->

<div class="columns">
<div class="column">


Claude Code uses **extended thinking** for complex reasoning -- it "thinks out loud" before responding.

You'll see a thinking indicator while it works through the problem.

</div>
<div class="column">

**Helps with:**
- Complex debugging (tracing through multiple files)
- Architecture decisions (weighing tradeoffs)
- Multi-step refactoring (ordering changes to avoid breakage)

</div>
</div>

**You don't need to enable it.** On current models thinking is always on, and the model decides how much to think. Add `ultrathink` to a prompt for deeper reasoning on one turn.


<!-- vertical -->

## When to Plan vs When to Do

<!-- .slide: class="dense" -->

| Task | Mode | Why |
| ------ | ------ | ----- |
| Fix a typo | Normal | One file, obvious change |
| Add a test | Normal | Well-scoped, single file |
| New API endpoint | Plan | Multiple files (route, handler, test, types) |
| Refactor auth system | Plan | Cross-cutting, many dependencies |
| Debug a failing test | Normal | Start exploring, plan if complex |
| Set up CI/CD pipeline | Plan | Multiple config files, need to verify approach |

**Rule of thumb:** If the task touches more than 3 files, use Plan mode.

---

# Hands-on Lab

> Get Claude Code running on your P3 repo

<!-- vertical -->

## Step 1: Install Claude Code

```bash
# Install (macOS, Linux, WSL)
curl -fsSL https://claude.ai/install.sh | bash

# Windows PowerShell
irm https://claude.ai/install.ps1 | iex

# Verify (in a new terminal)
claude --version
```

`claude` not found? The install directory isn't on your PATH yet: see [Troubleshoot installation](https://code.claude.com/docs/en/troubleshoot-install).

If you already have it installed, update to the latest version:

```bash
claude update
```

<!-- vertical -->

## Step 2: Initialize Your P3 Repo

<!-- .slide: class="dense" -->

```bash
cd ~/your-p3-repo
claude

> /init
```

Review the generated CLAUDE.md. Does it accurately capture your project?

Edit it to add:
- Your team's conventions
- Testing strategy
- Branch naming rules
- Anything from your P2 experience that you want to carry forward

<!-- vertical -->

## Step 3: Write a Real CLAUDE.md

<!-- .slide: class="dense" -->

Based on what we covered, enhance the auto-generated CLAUDE.md:

- Add your tech stack with specific versions
- Add build and test commands
- Add architecture notes (where things live)
- Add conventions (naming, patterns, do's/don'ts)
- Add @imports for any reference docs

Commit it to your repo. This is a living document -- you'll update it throughout P3.

<!-- vertical -->

## Step 4: The Explore-Plan-Implement-Commit Workflow

<!-- .slide: class="dense" -->

Try this four-step workflow on a simple task:

```text
1. > Explore the codebase and explain the project structure

2. > (plan) Add a health check endpoint at GET /api/health
   >  that returns { status: "ok", timestamp: ... }

3. Review the plan, approve it, let Claude Code implement

4. > Create a commit for the health check endpoint
```

This is the workflow you'll use daily in P3.

<small>For features too big to describe in one sentence, a **written spec** sits one altitude above this loop -- next week.</small>

---

# This Week's Deliverables

<!-- vertical -->

## Due Soon

**Project 2** -- due **Thursday, November 12** (next week)

**Weekly Quiz 10** -- Claude Code Foundations concepts

**P3 Pair Formation:**
- Form your pairs
- Create your P3 GitHub repo
- Run `/init` and commit your initial CLAUDE.md

---

# Next Week Preview

<!-- .slide: class="dense" -->

## Week 10: Claude Code Workflows & TDD

- **Specs before plans** -- writing the spec the plan is generated from
- **Explore -> Plan -> Implement -> Commit** workflow in depth
- **TDD with Claude Code** -- red-green-refactor with AI assistance
- **Git & GitHub integration** -- commits, PRs, code review through Claude Code
- **CI/CD via Claude Code** -- GitHub Actions setup and automation
- **Non-interactive mode** -- scripting with `claude -p`, JSON output

**HW4 (Claude Code Workflow & TDD) will be assigned.**

---

# Resources

<!-- vertical -->

## Required Reading

<!-- .slide: class="dense" -->

| Resource | URL |
| ---------- | ----- |
| Claude Code in Action (Intro, Setup, Context) | [anthropic.skilljar.com/claude-code-in-action](https://anthropic.skilljar.com/claude-code-in-action) |
| Claude Code Overview | [code.claude.com/docs/en/overview](https://code.claude.com/docs/en/overview) |
| CLAUDE.md Documentation | [code.claude.com/docs/en/claude-md](https://code.claude.com/docs/en/claude-md) |
| How Claude Code Works | [code.claude.com/docs/en/how-claude-code-works](https://code.claude.com/docs/en/how-claude-code-works) |
| Permissions & Security | [code.claude.com/docs/en/permissions](https://code.claude.com/docs/en/permissions) |

<!-- vertical -->

## Recommended Reading

<!-- .slide: class="dense" -->

| Resource | URL |
| ---------- | ----- |
| Claude Code Best Practices | [code.claude.com/docs/en/best-practices](https://code.claude.com/docs/en/best-practices) |
| Writing a Good CLAUDE.md | [humanlayer.dev/blog/writing-a-good-claude-md](https://humanlayer.dev/blog/writing-a-good-claude-md) |
| Effective Context Engineering | [anthropic.com/engineering/effective-context-engineering-for-ai-agents](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) |
| My AI Coding Workflow (Addy Osmani) | [addyosmani.com/blog/ai-coding-workflow](https://addyosmani.com/blog/ai-coding-workflow) |
| Trail of Bits: claude-code-config | [github.com/trailofbits/claude-code-config](https://github.com/trailofbits/claude-code-config) |
