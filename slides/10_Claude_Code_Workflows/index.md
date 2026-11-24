---
title: "CS 6983: Claude Code Workflows & Development Practices"
theme: white
revealOptions:
  transition: convex
  hash: true
  history: true
---

<!-- .slide: id="title" -->

<span class="course-week">CS 6983 · Week 10 · [Class](https://johnguerra.co/classes/aiCoding_fall_2026/) · [Slides](https://johnguerra.co/lectures/aiCoding_fall2026/10_Claude_Code_Workflows/)</span>

## Claude Code Workflows

### Spec · Explore · Plan · Implement · Commit

<div class="title-footer">

**John Alexis Guerra Gómez** · [johnguerra.co](http://johnguerra.co/)

<small>jguerra at northeastern.edu · Northeastern University · Khoury College</small>

<img src="../img/seal_logotype-768x252.png" alt="Northeastern University" class="nu-seal">

<small class="cc-license">© 2026 John A. Guerra Gómez · Licensed <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></small>

</div>

---

# What We'll Cover Today

1. Where We Are -- Week 10 checkpoint
2. **Specs Before Plans**
3. Explore -> Plan -> Implement -> Commit
4. TDD with Claude Code
5. Git & GitHub Integration
6. CI/CD as Claude Code Workflows
7. Hooks for Quality Enforcement
8. Visual Communication & Debugging
9. Non-Interactive Mode & Scripting
10. Evaluation Systems (LLM-as-Judge)
11. Hands-on Lab

---

# Where We Are

> Week 10 -- Professional Workflows with Claude Code

<!-- vertical -->

## Recap: Week 9 Foundations

Last week you learned the **what** of Claude Code:

- The agentic loop (think -> tool -> observe -> repeat)
- CLAUDE.md for persistent project context
- Context management (/clear, /compact, checkpoints)
- Permission model and sandboxing
- Thinking and plan modes

**This week:** The **how** -- professional workflows for real engineering.

<!-- vertical -->

## The P3 Journey

**P3 is now in Sprint 1.** Your pair should have:

- A GitHub repo with a CLAUDE.md
- A project board with issues
- A sprint backlog with assigned tasks

Today's workflows are what you'll use **daily** for the rest of P3.

---

# Specs Before Plans

> Where does the plan come from?

<!-- vertical -->

## Three Things Called "Spec"

| What | Who writes it | Answers |
| --- | --- | --- |
| **`SPEC.md`** | you, with the agent | *what* we're building |
| **The plan** | the agent | *how* it'll be built |
| **The failing test** | you | *did it work* |

A test encodes behavior you **already decided**. The spec is where you decide it.

<!-- vertical -->

## Two Altitudes

<pre class="mermaid">
%%{init: {'theme': 'default', 'flowchart': {'nodeSpacing': 14, 'rankSpacing': 22}}}%%
flowchart LR
  I["INTERVIEW"] --> S["SPEC.md"]
  S --> P["PLAN.md"]
  P --> E["EPIC × N"]
  E --> V["VERIFY vs SPEC"]
</pre>

**Outer loop** -- once per *feature*. The human owns it.
**Inner loop** -- once per *plan item*. The agent owns it.

<small>Matches what Anthropic measured across ~400k sessions: humans make **~70%** of planning decisions, agents **~80%** of execution decisions. <a href="https://www.anthropic.com/research/claude-code-expertise">Source</a></small>

<!-- vertical -->

## When NOT to Write a Spec

> If the change is a **one-liner**, just ask. If it isn't, plan first.

The same test one altitude up gives you the spec trigger.

| Situation | Do |
| --- | --- |
| Typo, log line, rename | Just ask |
| Multi-file, unfamiliar, risky | Plan mode |
| Can't describe it in one sentence | **Spec first** |

Over-specifying has a cost too: premature implementation detail **propagates your errors downstream**.

<!-- vertical -->

## Let the Agent Interview You

A blank `SPEC.md` is as hard as a blank page:

```text
> I want to add rate limiting to the public API but haven't
  thought it through yet. Interview me until you could
  write the spec, then write it to SPEC.md.
```

Then **start a fresh session** to build from `SPEC.md`: a clean context and a written definition of done.

<small>Prompt verbatim from [Best practices for Claude Code](https://code.claude.com/docs/en/best-practices) ("Brainstorm with Claude first") — Anthropic</small>

<!-- vertical -->

## What Makes a Spec Good

| # | The spec... |
| --- | --- |
| 1 | is **self-contained** -- readable with no chat history |
| 2 | **names the files and interfaces** involved |
| 3 | **states what is out of scope** |
| 4 | ends with an **end-to-end verification step** |

> "Time spent making the spec precise pays off more than time spent watching the implementation."

Then `/clear` and implement from the spec alone -- *"start a fresh session to execute it."*

<!-- vertical -->

## Böckeler's Maturity Ladder

<!-- .slide: class="dense" -->

| Level | The spec is... |
| --- | --- |
| **spec-first** | written first, used for the task at hand |
| **spec-anchored** | kept after the task, for evolution & maintenance |
| **spec-as-source** | the main source file; the human never touches code |

> Spec-as-source risks combining "the downsides of both MDD and LLMs: **Inflexibility *and* non-determinism**."

**This course targets spec-first**; spec-anchored is the team practice for P3. The ladder is a set of tradeoffs, not a staircase to climb.

<small>Source: [Birgitta Böckeler, 2025-10-15](https://martinfowler.com/articles/exploring-gen-ai/sdd-3-tools.html) — martinfowler.com</small>

<!-- vertical -->

## The Artifact Lifecycle

```text
specs/            durable -- the WHY
  004-tagging.md      <- cited by src/tags.ts
plans/            executable -- spent on merge
  004-tagging-plan.md
completed_plans/  history
```

- Source files cite their spec; the spec index marks which specs are **overtaken**.
- A shipped or abandoned plan **must leave** the "what to build next" folder.
- A stale entry point is **worse than none**.

<!-- vertical -->

## Spec Kit -- The Pattern, Productized

GitHub's SDD toolkit (MIT, 124.3k stars) makes every step a committed markdown file:

```text
/speckit.constitution  ->  project principles
/speckit.specify       ->  requirements & user stories
/speckit.plan          ->  technical strategy
/speckit.tasks         ->  actionable task list
/speckit.implement     ->  execute
```

Its rule for the spec phase is the same separation: **"focus on the *what* and *why*, not the tech stack."**

<small>Source: [github/spec-kit](https://github.com/github/spec-kit) · awareness, not a required tool</small>

<!-- vertical -->

## The Plan Is Becoming an Artifact Too

<!-- .slide: class="dense" -->

**ultraplan** (research preview) drafts a plan in a cloud session, then:

- **Comment on individual sections** -- plan review as *document* review.
- **Approve → new session** -- "begin fresh with only the plan as context."
- **Cancel** -- the plan is **saved to a file**.

Locally: `Ctrl+G` edits the plan in your editor; `showClearContextOnPlanAccept` adds "approve **and clear the planning context**."

<small>Source: [ultraplan](https://code.claude.com/docs/en/ultraplan) · [Permission modes](https://code.claude.com/docs/en/permission-modes) — Anthropic</small>

<!-- vertical -->

## Verify the Diff *Against* the Spec

```text
> Use a subagent to review the diff against SPEC.md.
  Check that every requirement is implemented, the listed
  edge cases have tests, and nothing outside the task's
  scope changed. Report gaps, not style preferences.
```

A fresh reviewer sees **only the diff and the criteria** -- not the reasoning that produced the change.

> But a reviewer told to find gaps **will** find some. Fix what breaks correctness or a stated requirement; chasing the rest buys over-engineering.

<small>Source: [Best practices for Claude Code](https://code.claude.com/docs/en/best-practices) — Anthropic</small>

<!-- vertical -->

## Which Scaffolding Survives?

Anthropic built a planner/generator/**evaluator** harness. When Opus 4.6 shipped, the evaluator became **optional**.

> "Every component in a harness encodes an assumption about what the model **can't do on its own**."

| Component compensates for... | Fate |
| --- | --- |
| A **model** limitation | Dissolves as models improve |
| Information **only the human has** | Survives |

The evaluator was the first. **The spec is the second.**

<small>Multi-agent harnesses in depth: **Week 12**. Source: [Harness design](https://www.anthropic.com/engineering/harness-design-long-running-apps) — Anthropic</small>

---

# Explore -> Plan -> Implement -> Commit

> The course's 4-phase pattern for building a feature with Claude Code

<!-- vertical -->

## The Four Phases

Structure every non-trivial feature as four distinct phases:

<pre class="mermaid">
%%{init: {'theme': 'default', 'flowchart': {'nodeSpacing': 20, 'rankSpacing': 30}}}%%
flowchart LR
    A["EXPLORE"] --> B["PLAN"]
    B --> C["IMPLEMENT"]
    C --> D["COMMIT"]
</pre>

Each phase has a different **mental mode** and **Claude Code usage pattern**.

<small>Source: [Best Practices for Claude Code](https://code.claude.com/docs/en/best-practices) — Anthropic</small>

<!-- vertical -->

<!-- .slide: class="dense" -->

## Phase 1: EXPLORE

**Goal:** Understand the problem and existing code before changing anything.

```text
> Explore the authentication system. What middleware is used?
> How are sessions managed? Where are the route guards?
```

**Key behaviors:**
- Claude Code reads files, greps patterns, traces dependencies
- You get a mental model without writing any code
- Save findings to a file if the task is complex

```text
> Write your findings to docs/auth-analysis.md
> /clear
```

<!-- vertical -->

## Phase 2: PLAN

**Goal:** Design the solution before writing code.

```text
> (plan) Add OAuth2 login with Google. The app currently
> uses session-based auth with express-session.
```

**Claude Code will:**
1. Read relevant files (auth routes, middleware, config)
2. Propose a step-by-step implementation plan
3. Wait for your approval before writing any code

**Review the plan.** Redirect if the approach is wrong. This is cheaper than fixing code later.

<!-- vertical -->

## Phase 3: IMPLEMENT

**IMPLEMENT:** 
* After approving the plan, Claude Code creates/modifies files, installs dependencies, runs tests, and fixes issues along the way. 
* Your role is to monitor and intervene if needed.

```text
> Wait -- use passport-google-oauth20, not the deprecated package
```

<!-- vertical -->

## Phase 4: COMMIT

**COMMIT:** Ship a clean, atomic commit and PR.

```text
> Create a commit for the Google OAuth integration
> Push this branch and create a PR with a description
```

Claude Code stages relevant files, writes a descriptive message, and creates the commit.

<!-- vertical -->

## Why This Pattern Works

**Without the pattern:**

```text
> Add OAuth login
(Claude Code starts coding immediately, makes assumptions,
 creates a mess across 12 files, hard to review)
```

**With the pattern:**

Each phase produces a **reviewable checkpoint**. You catch problems early when they're cheap to fix.

**Explore** catches wrong assumptions.
**Plan** catches wrong approaches.
**Implement** catches wrong code.
**Commit** catches wrong scope.

<!-- vertical -->

## The /clear Trick for Complex Tasks

For large features, use `/clear` between phases:

```text
Phase 1: EXPLORE  ->  save findings to a file
         /clear

Phase 2: PLAN     ->  read findings file, write plan to a file
         /clear

Phase 3: IMPLEMENT -> read plan file, implement step by step
         /clear

Phase 4: COMMIT   ->  review changes, commit
```

Your findings and plans **persist in files**, not in context. Even with a 1M-token window, a **focused** context gets better answers.

<!-- vertical -->

## Recommended, Not Automatic

<!-- .slide: class="dense" -->

This workflow is a **best practice pattern**, not a built-in feature.

Claude Code provides the **building blocks**:

| Phase | Tool Support |
| ------- | ------------- |
| Explore | Subagents, `@` references, Plan Mode (read-only) |
| Plan | Plan Mode (`Ctrl+G`), edit plans in your editor |
| Implement | Auto mode (or `acceptEdits`), tests, screenshots, hooks |
| Commit | `/commit`, PR creation via `gh` |

**You** provide the discipline to use them in sequence.

Skills and plugins can add more structure — but the pattern starts with you.

---

# TDD with Claude Code

> "Give Claude something it can run that comes back pass or fail." — Anthropic Best Practices

<!-- vertical -->

## Why TDD Is Critical with AI

"Claude stops when the work looks done." TDD gives it a pass/fail check to run itself.

<small>Source: [Best Practices for Claude Code](https://code.claude.com/docs/en/best-practices) — Anthropic</small>

**Why?** AI-generated code needs a **verification mechanism**:

- Without tests: you read code and hope it's correct
- With tests: you run them and **know** if it's correct

Tests are the **specification**. Claude Code writes code to meet the spec.

<small>Both senses of "spec" have a job: `SPEC.md` **decides** the behavior, the test **encodes** it. The test is the part the agent can't argue with.</small>

<!-- vertical -->

## The AI-TDD Workflow

```text
1. YOU write the test (the spec)
2. Commit the failing test
3. CLAUDE CODE implements the code
4. Tests pass -> commit
5. Refactor -> tests still pass -> commit
```

<pre class="mermaid">
%%{init: {'theme': 'default', 'flowchart': {'nodeSpacing': 20, 'rankSpacing': 30}}}%%
flowchart TD
    A["RED: Write failing test"] --> B["GREEN: Implement to pass"]
    B --> C["REFACTOR: Clean up"]
    C -->|"next feature/fix"| A
</pre>

<!-- vertical -->

## Example: TDD in Practice

<!-- .slide: class="dense" -->

**Step 1 (you):** Write the failing test

```javascript
describe('UserService', () => {
  test('validates email format', () => {
    expect(() => createUser({ email: 'invalid' }))
      .toThrow('Invalid email format');
  });
  test('hashes password before storing', async () => {
    const user = await createUser({
      email: 'test@example.com', password: 'secret123'
    });
    expect(user.password).not.toBe('secret123');
  });
});
```

<!-- vertical -->

**Step 2:** Commit the test: `git commit -m "test: user creation specs"`

**Step 3 (Claude Code):** `> The tests in user-service.test.js are failing. Implement createUser to make them pass. Do not modify the tests.`

<!-- vertical -->

## Property-Based Testing with fast-check

<!-- .slide: class="dense" -->

Go beyond example-based tests. **Property-based testing** generates hundreds of random inputs:

```javascript
import fc from 'fast-check';

test('email validation rejects all non-email strings', () => {
  fc.assert(
    fc.property(
      fc.string().filter(s => !s.includes('@')),
      (input) => {
        expect(() => validateEmail(input)).toThrow();
      }
    )
  );
});
```

**Research data:** Property-based testing shows **23-37% improvement** in pass rates for AI-generated code.

<small>Source: [Property-Based Testing for AI-Generated Code](https://arxiv.org/abs/2506.18315) — arXiv, 2025</small>

<!-- vertical -->

## Mutation Testing with Stryker

Tests pass -- but are they actually testing anything? **Mutation testing** answers this:

```bash
npx stryker run
```

Stryker **mutates your code** (changes `>` to `>=`, removes lines, flips conditions) and checks if tests catch the mutations.

```text
Mutation score: 87%
- 13% of mutations survived (tests didn't catch them)
- These are gaps in your test suite
```

Use mutation testing to evaluate the quality of your test suite, not just coverage.

<!-- vertical -->

## Three Risks of AI-Generated Tests

<!-- .slide: class="dense" -->

Testkube identifies three key risks when AI generates tests:

<small>Source: [Testing AI-Generated Code](https://testkube.io/blog/testing-ai-generated-code) — Testkube</small>

| Risk | Description | Mitigation |
| ------ | ------------- | ------------ |
| **Business logic gaps** | AI tests the code, not the requirement. Tests verify implementation details instead of business rules | Write test descriptions yourself; let AI implement |
| **Dependency drift** | AI mocks dependencies based on current behavior, not contracts. Mocks become stale | Use integration tests for critical paths; update mocks in CI |
| **Subtle logic errors** | Tests pass but encode wrong assumptions (off-by-one, timezone, encoding) | Review test assertions carefully; use property-based testing |

**Mitigation strategy:** Humans write test descriptions and assertions. AI writes the implementation and boilerplate.

<!-- vertical -->

## TDD Meets Scrum: Closing the Loop

<!-- .slide: class="dense" -->

In W07 you learned Scrum artifacts. TDD is **how you verify them**:

| Scrum (W07) | TDD (W11) |
| ------------- | ----------- |
| Acceptance criterion | Failing test (**RED**) |
| Sprint dev work | Implement to pass (**GREEN**) |
| Code review / PR | Tests prove criteria met |
| Definition of Done | All criteria have passing tests |

<!-- vertical -->

## TDD Meets Scrum: Closing the Loop (cont.)

**Inside a sprint:**

```text
GitHub Issue #12: "User can filter by date range"
  ✅ AC1 → test('filters results by start date')     → RED → GREEN
  ✅ AC2 → test('filters results by end date')        → RED → GREEN
  ✅ AC3 → test('returns empty array for no matches') → RED → GREEN
  ── All tests pass → Definition of Done → commit & PR ──
```

Each git commit maps to a **verifiable acceptance criterion** from a GitHub Issue.

*This works at every level of the testing pyramid — from unit tests (this week) to visual regression and E2E tests with Playwright (Week 11).*

---

# Git & GitHub Integration

> Commits, branches, and PRs through Claude Code

<!-- vertical -->

## Claude Code Speaks Git

Claude Code has full access to `git` and `gh` (GitHub CLI). You can:

```text
> Create a branch called feat/oauth-login
> Commit the current changes with a descriptive message
> Push and create a PR
> Check the CI status of my PR
> Address the review comments on PR #42
```

Claude Code runs the appropriate git/gh commands and handles the details.

<!-- vertical -->

## Branch-Per-Feature Workflow

<!-- .slide: class="dense" -->

```text
main
  |
  +-- feat/oauth-login        (your feature branch)
  |     |
  |     +-- commit: tests
  |     +-- commit: implementation
  |     +-- commit: docs
  |     |
  |     +-- PR #42 -> main
  |
  +-- fix/session-timeout      (another branch)
        |
        +-- PR #43 -> main
```

```text
> Create a branch called feat/oauth-login from main
> ... (work on the feature) ...
> Push this branch and create a PR targeting main
```

<!-- vertical -->

## GitHub Issues as Testable Specifications

<!-- .slide: class="dense" -->

The quality of your GitHub Issues determines the quality of your tests.

| ❌ Weak Issue | ✅ Strong Issue |
| -------------- | ---------------- |
| **Title:** Add search | **Title:** Add search by name and email |
| **Body:** Users should be able to search. | **Acceptance Criteria:** |
|  | ☐ Search by name returns partial matches |
|  | ☐ Search by email returns exact match |
|  | ☐ Empty query returns all users |
|  | ☐ No results shows "No users found" |

<!-- vertical -->

## GitHub Issues as Testable Specifications (cont.)

**Each checkbox becomes a test:**

```javascript
// From Issue #15 acceptance criteria → test names
test('search by name returns partial matches')     // AC1
test('search by email returns exact match')         // AC2
test('empty query returns all users')               // AC3
test('no results shows "No users found" message')   // AC4
```

**Issue criteria = test names = Definition of Done**

<!-- vertical -->

## The gh CLI & PR Workflow

Claude Code uses `gh` (GitHub CLI) for all GitHub operations:

```bash
gh pr create --title "Add OAuth login" --body "..."
gh pr checks 42        # Check CI status
gh pr view 42 --comments   # Review comments
gh pr merge 42 --squash    # Merge when ready
```

**A complete feature in natural language:**

```text
1. > Create branch feat/user-search from main
2. > (plan) Add full-text search to the users endpoint
3. > Implement the plan
4. > Run the tests and fix any failures
5. > Create a commit for the search feature
6. > Push and create a PR with a summary of changes
7. > Address the reviewer's comments on the PR
```

---

# CI/CD as Claude Code Workflows

> GitHub Actions setup and AI-powered PR review


<!-- vertical -->

## Setting Up GitHub Actions

Ask Claude Code to create your CI pipeline:

```text
> Set up GitHub Actions for this project:
> - Run tests on every PR, run linting, build check
> - Deploy to Vercel on merge to main
```

Claude Code creates `.github/workflows/ci.yml` configured for your stack.

<!-- vertical -->

## AI-Powered PR Review (claude-code-action)

<!-- .slide: class="dense" -->

```yaml
# .github/workflows/claude-review.yml
name: Claude PR Review
on:
  pull_request:
    types: [opened, synchronize]
jobs:
  review:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: anthropics/claude-code-action@v1
        with:
          prompt: |
            Review this PR for code quality,
            missing tests, and security concerns.
```

With a `prompt:` (automation mode), results go to the **workflow run log** unless the prompt tells Claude to post. Without one, it waits for `@claude` and replies in the PR.

<!-- vertical -->

## Running Claude Code in CI

Use `claude -p` in your pipeline. **Pre-approve** what the task needs, **refuse** the rest:

```yaml
steps:
  - uses: actions/checkout@v4
  - name: Review code
    run: |
      claude -p "Review the code for issues" \
        --allowedTools "Read,Grep,Glob" \
        --permission-mode dontAsk --output-format json
```

`--allowedTools` **pre-approves**; it doesn't restrict. `dontAsk` denies anything else. To remove tools entirely, use `--tools`.

---

# Hooks for Quality Enforcement

> Deterministic rules that run on every tool call

<!-- vertical -->

## What Are Hooks?

Hooks are **deterministic scripts** that run before or after Claude Code tool calls:

```text
Claude wants to edit a file
        |
        v
  PreToolUse hook runs
  (your script decides: allow or block?)
        |
     allowed?
     /      \
   yes       no
    |         |
  Edit      Block
  happens   + message
    |
    v
  PostToolUse hook runs
  (auto-format, lint, etc.)
```

<!-- vertical -->

## Hook Types

<!-- .slide: class="dense" -->

| Hook | When It Runs | Use Cases |
| ------ | ------------- | ----------- |
| **PreToolUse** | Before a tool executes | Block writes to sensitive files, enforce naming, validate commands |
| **PostToolUse** | After a tool completes | Auto-format code, run linting, update imports |
| **Stop** | When Claude finishes responding | Validate output, check for todos, ensure tests pass |

**Exit codes:**
- `0` = continue (allow the action)
- `2` = block (prevent the action; **stderr** goes to Claude as the reason)

<!-- vertical -->

## Example: Block Writes to Sensitive Files

<!-- .slide: class="dense" -->

```json
// .claude/settings.json
{
  "hooks": {
    "PreToolUse": [{
      "matcher": "Edit|Write",
      "hooks": [{ "type": "command",
        "command": "python .claude/hooks/protect-files.py" }]
    }]
  }
}
```

```python
# .claude/hooks/protect-files.py
import sys, json
data = json.loads(sys.stdin.read())
path = data.get("tool_input", {}).get("file_path", "")
protected = [".env", "secrets.json", "production.config.js"]
if any(path.endswith(f) for f in protected):
    print(f"BLOCKED: {path}", file=sys.stderr); sys.exit(2)
sys.exit(0)
```

<!-- vertical -->

## Example: Auto-Format After Edits

<!-- .slide: class="dense" -->

```json
{
  "hooks": {
    "PostToolUse": [
      {
        "matcher": "Edit|Write",
        "hooks": [{ "type": "command",
          "command": "jq -r '.tool_input.file_path' | xargs npx prettier --write" }]
      }
    ]
  }
}
```

Every time Claude Code edits or creates a file, Prettier auto-formats it. No more style debates.

<!-- vertical -->

## Hooks vs. CLAUDE.md Rules

<!-- .slide: class="dense" -->

| Aspect | Hooks | CLAUDE.md |
| -------- | ------- | ----------- |
| **Enforcement** | Deterministic -- always runs | Advisory -- AI may ignore |
| **Reliability** | 100% -- exit code 2 = blocked | ~90% -- depends on context |
| **Flexibility** | Rigid -- same rule every time | Flexible -- AI applies judgment |
| **Best for** | Security, formatting, hard rules | Conventions, preferences, guidance |

**Rule of thumb:** If you would be upset when the rule is broken, use a hook. If it's a preference, use CLAUDE.md.

---

# Visual Communication & Debugging

> Paste screenshots, trace errors, fix with context

<!-- vertical -->

## Pasting Screenshots

<!-- .slide: class="dense" -->

Claude Code accepts images. Paste a screenshot directly into the terminal:

```text
> [paste screenshot of error in browser]
> Fix this error
```

Claude Code will:
1. Analyze the screenshot (error message, stack trace, UI state)
2. Trace the error to source code
3. Implement a fix
4. Verify the fix

**Works with:** Browser errors, terminal output, UI bugs, design mockups.

<!-- vertical -->

## The Debug Workflow

<!-- .slide: class="dense" -->

<pre class="mermaid">
%%{init: {'theme': 'default', 'flowchart': {'nodeSpacing': 20, 'rankSpacing': 30}}}%%
flowchart LR
    A["Paste Error"] --> B["Trace Source"]
    B --> C["Fix Code"]
    C --> D["Verify Tests"]
</pre>

**Example:**

```text
> I'm getting this error when I click the login button:
> [paste screenshot]
> The error started after the last commit.
```

Claude Code checks the recent diff, traces the error, and fixes it.

**Tips:** Include full stack traces, mention what triggered the error, reference when it broke ("after the last commit"), and paste console output when available. Claude Code can also use browser tools (Playwright MCP) to interact with your running app directly.

---

# Non-Interactive Mode & Scripting

> `claude -p` for automation and pipelines

<!-- vertical -->

## The -p Flag

`claude -p` runs Claude Code non-interactively -- give it a prompt, get a result:

```bash
# One-shot task
claude -p "Explain the architecture of this project"

# Pipe input
git diff HEAD~1 | claude -p "Summarize these changes"

# From a file
claude -p "$(cat docs/migration-plan.md) -- implement step 3"
```

No interactive session. No approval prompts. Just input -> output.

<!-- vertical -->

## Output Formats & Fan-Out

**Output formats** for scripting:

```bash
claude -p "List endpoints" --output-format text       # plain text
claude -p "List endpoints" --output-format json       # structured
claude -p "Refactor auth" --output-format stream-json  # real-time
```

**Fan-out pattern** -- run multiple instances in parallel:

```bash
for file in src/routes/*.ts; do
  claude -p "Review $file for security issues" \
    --output-format json --allowedTools "Read,Grep,Glob" &
done
wait
```

<!-- vertical -->

## Scripting Safety

```bash
# Pre-approve read tools; deny everything else
claude -p "Review this code" --allowedTools "Read,Grep,Glob" \
  --permission-mode dontAsk

# Cap the run (print mode only)
claude -p "Generate tests" --max-turns 20 --max-budget-usd 2

# Use a smaller model for quick checks
claude -p "Quick check" --model sonnet
```

In unattended runs, **pre-approve only what the task needs** and deny the rest. Never use `bypassPermissions` outside a sandbox.

---

# Evaluation Systems (LLM-as-Judge)

> Using LLMs to evaluate LLM output at scale

<!-- vertical -->

## Why Evaluate AI Output?

You can't manually review everything Claude Code generates. At scale, you need **automated evaluation**.

**LLM-as-Judge:** Use one LLM to evaluate the output of another.

<pre class="mermaid">
%%{init: {'theme': 'default', 'flowchart': {'nodeSpacing': 20, 'rankSpacing': 30}}}%%
flowchart LR
    A["Claude Code"] --> B["Output"]
    B --> C["Judge LLM"]
</pre>

Research shows **85% agreement** with human judgment -- higher than human-human agreement at **81%**.

<small>Source: [Judging LLM-as-a-Judge](https://arxiv.org/abs/2306.05685) — Zheng et al., 2023</small>

<!-- vertical -->

## Scoring Approaches

**Pointwise scoring** -- rate each output independently (1-5 scale):

```text
Rate this code review comment from 1-5:
Comment: "This function has O(n^2) complexity due
to the nested loop. Consider using a Set for O(n)."
```

**Pairwise comparison** -- compare two outputs side by side and pick the better one. More reliable but slower (2x the cost).

<!-- vertical -->

## Known Biases in LLM Judges

<!-- .slide: class="dense" -->

| Bias | Description | Impact |
| ------ | ------------- | -------- |
| **Position bias** | Prefers the first option in comparisons | Swap order and average scores |
| **Verbosity bias** | Rates longer responses higher | Normalize for length |
| **Self-enhancement** | Rates its own model's output higher | Use a different model as judge |
| **Wrong logic analysis** | Accepts plausible-sounding but incorrect reasoning ([52.8%](https://arxiv.org/abs/2410.02184) of cases) | Use binary sub-questions |

These biases are well-documented. You must mitigate them for reliable evaluations.

<!-- vertical -->

## Mitigation Strategies & Validation

<!-- .slide: class="dense" -->

**Mitigate biases with:**

1. **Chain-of-thought** -- judge explains reasoning before scoring
2. **Binary sub-questions** -- "Does the code handle empty input? (yes/no)"
3. **Few-shot examples** -- 3-5 examples of good/bad output with scores
4. **Position swapping** -- swap order in comparisons, average results

<!-- vertical -->

## Mitigation Strategies & Validation (cont.)

**Validate with human labels:**

Build a set of **30-50 human-labeled examples**. Run your judge on the same set.

- **>80% agreement:** Reliable
- **60-80%:** Needs prompt refinement
- **<60%:** Do not use

---

# Hands-on Lab

> TDD a feature and set up CI with Claude Code

<!-- vertical -->

## Lab Part 1: TDD with Claude Code (20 min)

1. Pick a feature from your P3 sprint backlog
2. **Write a failing test** (you write it, not Claude)
3. Commit the failing test
4. Ask Claude Code: `> Implement the code to make tests pass. Do not modify the tests.`
5. Verify tests pass, then commit

<!-- vertical -->

## Lab Part 2: GitHub Actions + Hooks (25 min)

<!-- .slide: class="dense" -->

**GitHub Actions:**
1. `> Set up GitHub Actions to run tests and linting on every PR to main`
2. Review the workflow, push to a branch, create a PR, verify CI

**Hooks:**
1. Create a PostToolUse hook that auto-formats after edits
2. Create a PreToolUse hook that blocks writes to `.env`
3. Test both by asking Claude Code to edit a file and try modifying `.env`

---

# This Week's Deliverables

<!-- vertical -->

## Due This Week

**HW4: Claude Code Workflow & TDD** -- assigned this week

- TDD a feature using the red-green-refactor workflow
- Set up CI/CD with GitHub Actions
- Configure at least one hook
- Submit a screencast of your workflow

**Weekly Quiz 11** -- Claude Code Workflows concepts

**P3 Sprint 1** -- continue your pair sprint

---

# Next Week Preview

## Week 11: Claude Code Extensibility

- **Skills & custom commands** (.claude/skills/)
- **Hooks deep dive** -- PreToolUse, PostToolUse, Stop
- **MCP servers** -- connecting databases, Figma, Playwright
- **Custom sub-agents** (.claude/agents/)
- **Parallel sessions & agent teams** (writer/reviewer pattern)

**HW5 (Custom Skill + MCP Integration) will be assigned.**

---

# Resources

<!-- vertical -->

## Required Reading

<!-- .slide: class="dense" -->

| Resource | URL |
| ---------- | ----- |
| Claude Code in Action (Custom Commands, GitHub) | [anthropic.skilljar.com/claude-code-in-action](https://anthropic.skilljar.com/claude-code-in-action) |
| Jest Documentation | [jestjs.io/docs/getting-started](https://jestjs.io/docs/getting-started) |
| Vitest Documentation | [vitest.dev/guide](https://vitest.dev/guide/) |
| GitHub Actions Documentation | [docs.github.com/en/actions](https://docs.github.com/en/actions) |
| Claude Code in GitHub Actions | [code.claude.com/docs/en/github-actions](https://code.claude.com/docs/en/github-actions) |

<!-- vertical -->

## Recommended Reading

<!-- .slide: class="dense" -->

| Resource | URL |
| ---------- | ----- |
| Claude Code CLI Reference | [code.claude.com/docs/en/cli-reference](https://code.claude.com/docs/en/cli-reference) |
| Claude Code Hooks | [code.claude.com/docs/en/hooks](https://code.claude.com/docs/en/hooks) |
| Testing Library (React) | [testing-library.com/docs](https://testing-library.com/docs/) |
| fast-check (Property Testing) | [github.com/dubzzz/fast-check](https://github.com/dubzzz/fast-check) |
| Stryker Mutation Testing | [stryker-mutator.io](https://stryker-mutator.io/) |
