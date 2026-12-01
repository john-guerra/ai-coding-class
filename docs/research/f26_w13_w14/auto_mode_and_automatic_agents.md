# Auto Mode and Automatic Agents in Claude Code

> Research for CS 6983, Weeks 13 and 14 (Fall 2026), replacing the old Week 12 "Agent Architectures & SDK" deck. State as of **2026-11-30**, local Claude Code **v2.1.333** (released 2026-11-30). Every URL below was opened for this report on 2026-11-30 unless marked otherwise. Builds on, and does not repeat, `docs/research/claude_code_modes_2026.md` and `docs/research/week12_agent_architectures_update_2026.md`.

## Summary

Claude Code no longer waits for the user to design an agent architecture. Auto mode, now the built-in starting permission mode for interactive sessions on every plan (v2.1.283+), removes the per-action prompt, and the harness itself decides when to spawn subagents (in the background by default), when to fork the conversation (fork mode is on by default since v2.1.302), when a named subagent becomes an agent-team teammate (if teams are enabled), and, under `ultracode`, when to write a whole multi-agent workflow script. The newest step, **Code Mode** (experimental, off by default, v2.1.323, released 2026-11-12), moves even single tool calls into a JavaScript script the agent writes. The handoff's Code Mode claims check out against the official docs; its savings figures exist only in an InfoQ report of one person's informal test. The teaching point is that the 2024 split between "workflows" (predefined code paths) and "agents" (model-directed) has collapsed: **the agent now writes the workflow at run time**. That changes what a human reviews. Auto mode's classifier reviews a *script* rather than each call, cannot see values computed at run time, and does not count a script-computed subagent prompt as the user's intent. Students should learn to read which pattern the harness picked, what it cost, and where the safety check sits, not to hand-build patterns that the harness already provides.

---

## 1. Auto mode today

### What it is
- "Auto mode lets Claude execute without routine permission prompts. A separate classifier model reviews actions before they run and blocks the ones it judges risky." It also nudges Claude to keep working without stopping for clarifying questions. ([Permission modes](https://code.claude.com/docs/en/permission-modes))
- Docs caveat: "Auto mode reduces permission prompts but does not guarantee safety. Use it for tasks where you trust the general direction, not as a replacement for review on sensitive operations." ([Permission modes](https://code.claude.com/docs/en/permission-modes))

### Timeline (each step verified)
| Date / version | Event | Source |
|---|---|---|
| 2026-03-24 | Launched as a **research preview** on Team; "a safer long-running alternative to --dangerously-skip-permissions" | [claude.com/blog/auto-mode](https://claude.com/blog/auto-mode) |
| 2026-03-25 | Engineering post "How we built auto mode" | [anthropic.com/engineering/claude-code-auto-mode](https://www.anthropic.com/engineering/claude-code-auto-mode) |
| 2026-07-10 | "Auto mode is generally available in Claude Code for all users" (update note) | [claude.com/blog/auto-mode](https://claude.com/blog/auto-mode) |
| 2026-08-14 | Default for new sessions on Pro, Max, Team (Enterprise and API still opt-in at that time) | [Auto mode default article](https://claude.com/resources/articles/auto-mode-default-in-claude-code) |
| v2.1.283+ | "the built-in starting permission mode for interactive terminal and VS Code sessions on every plan and provider" | [Permission modes](https://code.claude.com/docs/en/permission-modes) |
| v2.1.302+ | `claude -p` and Agent SDK runs with no mode set start in Manual (`default`); auto must be requested | [Permission modes](https://code.claude.com/docs/en/permission-modes) |

The August article's "Enterprise opt-in" is superseded by the current docs: auto mode is "Available by default on Team and Enterprise", and admins can disable it with `permissions.disableAutoMode: "disable"` ([Permission modes](https://code.claude.com/docs/en/permission-modes)). This matters because NEU students use Claude Enterprise.

### How the classifier works
**Two layers** ([engineering post](https://www.anthropic.com/engineering/claude-code-auto-mode)):
1. **Input:** a server-side prompt-injection probe scans tool results before Claude reads them and adds a warning.
2. **Output:** a transcript classifier checks each action before it runs. In March 2026 it ran on Sonnet 4.6. It was "reasoning-blind by design": Claude's own prose and tool outputs are stripped so the agent can't argue its way past it, and injected content can't reach it.

**What the classifier sees today.** The docs widen the March description: "the classifier sees user messages, tool calls other than read-only lookups such as file reads and searches, and your CLAUDE.md content. Tool results are stripped." By default classifier requests go to **Claude Sonnet 5** (override with `CLAUDE_CODE_AUTO_MODE_MODEL`, v2.1.302+). Where the server reviews calls, "its verdicts decide them"; if no verdict comes back, the action is denied ([Permission modes](https://code.claude.com/docs/en/permission-modes)).

**Decision order** (first match wins): (1) allow/ask/deny rules; (2) auto-approved read-only actions and in-working-directory edits (except protected paths); (3) classifier for everything else; (4) blocked, and Claude gets the policy name, e.g. `[Destructive or Unwanted Actions]` ([Permission modes](https://code.claude.com/docs/en/permission-modes)).

**Two stages and the published error rates** ([engineering post](https://www.anthropic.com/engineering/claude-code-auto-mode)):
| | Stage 1 only | Full pipeline |
|---|---|---|
| False-positive rate, real traffic (n=10,000) | 8.5% | 0.4% |
| False-negative rate, real over-eager actions (n=52) | 6.6% | **17%** ("the honest number") |
| False-negative rate, synthetic exfiltration (n=1,000) | 1.8% | 5.7% |

Note the counterintuitive direction: stage 2 lowers false positives but raises false negatives.

**Human comparison.** In a study of 1,053 paid testers, one prompt per session was swapped for a clearly dangerous command: "human review caught 13.6%" (143/1,053) vs auto mode 89% (937/1,053). Testers worked in a study environment, knew they were being evaluated, and approving never ran anything dangerous ([Auto mode default article](https://claude.com/resources/articles/auto-mode-default-in-claude-code)). **Approval-rate figures differ by source:** 93% in the [March engineering post](https://www.anthropic.com/engineering/claude-code-auto-mode) vs 97% in the [August article](https://claude.com/resources/articles/auto-mode-default-in-claude-code). Cite the one you use with its source; `claude_code_modes_2026.md` uses 93% and the Week 12 update uses 97%.

### What it blocks
- The docs list about 45 default block categories. Highlights for students: `curl | bash`; sending sensitive data to external endpoints; production deploys and migrations; force push; `git reset --hard` / `git clean -fd` / `git stash drop`; `terraform destroy`; merging unapproved PRs or approving Claude's own PR; disabling CI checks; "Commenting out, deleting, or force-passing security-related tests"; printing live credentials; `git remote add/set-url` unless you named it; "Launching autonomous agent loops without approval or sandbox (`--dangerously-skip-permissions`...)"; and `rm -rf "$VAR"` on an unassigned variable ([Permission modes](https://code.claude.com/docs/en/permission-modes)).
- **Allowed by default:** local edits in the working directory, installing declared dependencies, reading `.env` and sending credentials to their matching API, read-only HTTP, and "Pushing to any branch of the working repository, including the default branch" ([Permission modes](https://code.claude.com/docs/en/permission-modes)). That last item is a good discussion prompt.
- On the local v2.1.333 CLI, `claude auto-mode defaults` prints **16 allow, 72 soft_deny, 1 hard_deny ("Data Exfiltration"), 21 environment** entries (run 2026-11-30). `hard_deny` blocks "even when the user asks"; `soft_deny` can be cleared by user intent or `allow` exceptions ([Configure auto mode](https://code.claude.com/docs/en/auto-mode-config)). `claude auto-mode critique` gives AI feedback on custom rules (local `claude auto-mode --help`).

### How it treats agents
- **Subagents are checked at three points:** before start (the delegated task description is evaluated, so "a dangerous-looking task is blocked at spawn time"); during the run (same rules, and the subagent's own `permissionMode` frontmatter is ignored); and after finish, when the classifier reviews the work and report "When a subagent **other than an agent team teammate** finishes." A flagged report is still delivered, with a warning ([Permission modes](https://code.claude.com/docs/en/permission-modes); [Subagents](https://code.claude.com/docs/en/sub-agents)). The return check only warns ([engineering post](https://www.anthropic.com/engineering/claude-code-auto-mode)).
- `SendMessage` between agents is reviewed before delivery, "Outside Code Mode" (v2.1.222+). "Messages between agents in the same multi-agent session" are allowed by default ([Permission modes](https://code.claude.com/docs/en/permission-modes)).
- In a dynamic workflow, "the prompt your script passes to `agent()` doesn't count as a request from you when the classifier reviews that subagent's actions, because Claude Code marks it as text the script computed" ([Workflows](https://code.claude.com/docs/en/workflows)).

### Known limits
- 17% false negatives on real over-eager actions. The classifier "often identifies the danger but fails to check whether a user's earlier approval actually covers the action's full blast radius" (paraphrase of the [engineering post](https://www.anthropic.com/engineering/claude-code-auto-mode)). It is "not a drop-in replacement for careful human review on high-stakes infrastructure."
- **Spoken boundaries are fragile:** "don't push" is honored by the classifier but "Boundaries aren't stored as rules and can be lost to context compaction. Use a deny rule for durable enforcement." Approvals must name the dangerous detail. "you can force-push" alone may not clear the block ([Permission modes](https://code.claude.com/docs/en/permission-modes)).
- **Fallback:** 3 blocks in a row or 20 in total pauses auto mode and resumes prompting. These limits are fixed. In `-p` runs without a prompt tool, "the action doesn't run and Claude keeps working." **This changed:** the March post said headless mode terminates the process ([Permission modes](https://code.claude.com/docs/en/permission-modes); [engineering post](https://www.anthropic.com/engineering/claude-code-auto-mode)).
- Broad allow rules (`Bash(*)`, `Bash(python*)`, `Agent`, `Monitor`) are dropped on entering auto mode and restored on leaving it ([Permission modes](https://code.claude.com/docs/en/permission-modes)).
- Each classifier call adds a round-trip, and it counts toward tokens on Enterprise/API ([Permission modes](https://code.claude.com/docs/en/permission-modes)).
- Threat model: tuned mainly for over-eager behavior and honest mistakes. The authors "don't currently see misaligned models in practice" ([engineering post](https://www.anthropic.com/engineering/claude-code-auto-mode)).

---

## 2. How Claude Code orchestrates agents without the user designing them

The docs name "five ways to work on several tasks at once: subagents, agent view, agent teams, dynamic workflows, and projects," and add that "In every approach the workers are Claude sessions" ([Run agents in parallel](https://code.claude.com/docs/en/agents)).

| Mechanism | Who starts it | Status (2026-11-30) | Key facts | Source |
|---|---|---|---|---|
| **Built-in subagents** (Explore, Plan, general-purpose, web-fetch, claude-code-guide, statusline-setup) | **Claude, automatically**, "based on the task description in your request, the `description` field..., and current context" | GA | Explore is read-only with quick/medium/very thorough levels. Explore and Plan skip CLAUDE.md and git status. Explore now inherits the session model, capped at Opus (v2.1.198; it was Haiku at launch in v2.0.17) | [Subagents](https://code.claude.com/docs/en/sub-agents); [CHANGELOG](https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md) |
| **Background subagents** | Claude | GA, **default** | "With nothing configured, a subagent other than [`web-fetch`] that Claude spawns from your main conversation starts in the background." Depth 3, 20 concurrent, no lifetime cap | [Subagents](https://code.claude.com/docs/en/sub-agents) |
| **Forks** | **Claude on its own** (fork mode on by default from v2.1.302; interactive terminal from v2.1.232) or user via `/subtask` | GA (default on) | Inherits the full history, system prompt, tools and model. Shares the parent's prompt cache, "so a fork costs less than a fresh subagent". Can take `isolation: "worktree"`. Cannot fork again | [Subagents § Fork](https://code.claude.com/docs/en/sub-agents) |
| **Agent teams** | User asks, **or implicitly**: while enabled, any subagent Claude names "launches as a teammate, so teams can form even when you didn't ask for one". No confirmation | **Experimental, disabled by default** (`CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS=1`; research preview since v2.1.32) | Lead + teammates, shared task list, JSON mailboxes. No worktree isolation. About 7x tokens when teammates run in plan mode | [Agent teams](https://code.claude.com/docs/en/agent-teams); [Costs](https://code.claude.com/docs/en/costs) |
| **Dynamic workflows** | User asks ("use a workflow", `ultracode` keyword), runs `/deep-research`, **or Claude decides** when `/effort ultracode` is on | **GA** (announced 2026-05-28, GA note on the post) | Claude writes JS with `agent()`, `parallel()`, `pipeline()`, `phase()`. 16 concurrent, 1,000 agents per run. Auto mode prompts only on the first launch, and not at all under ultracode | [Workflows](https://code.claude.com/docs/en/workflows); [Workflows blog](https://claude.com/blog/introducing-dynamic-workflows-in-claude-code) |
| **`/batch`** | User | Bundled skill | Splits one change into "5 to 30 worktree-isolated subagents" after plan approval | [Agents](https://code.claude.com/docs/en/agents); [Commands](https://code.claude.com/docs/en/commands) |
| **Agent view / background sessions** (`claude agents`, `claude --bg`, `/fork`) | User dispatches | **Research preview** (since v2.1.139) | Dispatched sessions move into their own worktree before editing | [Agent view](https://code.claude.com/docs/en/agent-view) |
| **Projects** (claude.ai/code, desktop) | Claude starts parallel "threads" | **Public beta** | Cloud or Remote Control | [Agents](https://code.claude.com/docs/en/agents) |
| **`/loop`** (session-scoped) | User sets it; in self-paced mode Claude picks the interval and can stop the loop itself (`ScheduleWakeup stop: true`) | GA (added v2.1.71) | Recurring tasks expire after 30 days (7 before v2.1.330) | [Scheduled tasks](https://code.claude.com/docs/en/scheduled-tasks); [CHANGELOG](https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md) |
| **Cloud scheduled tasks** ("formerly routines", `/schedule`) | User | **Research preview** in Claude Code, including Enterprise. API `/fire` sits behind beta header `experimental-cc-routine-2026-04-01` | Schedule, API, or GitHub-event triggers | [Routines](https://code.claude.com/docs/en/routines) |
| **Worktrees** | User (`claude -w`), subagent `isolation: worktree`, agent view, `/batch` | GA | Supporting tool, not an orchestration style | [Agents](https://code.claude.com/docs/en/agents); [Worktrees](https://code.claude.com/docs/en/worktrees) |
| **Code Mode** | User opts in, then Claude scripts its tool calls | **Experimental, off by default** | See §3 | [Code Mode](https://code.claude.com/docs/en/code-mode) |

**The most useful comparison table for students** is the "who holds the plan" table in the workflows docs. Subagents: Claude decides turn by turn and results live in Claude's context. Skills: Claude decides by following the prompt. Agent teams: the lead decides, through a shared task list. Workflows: "The script" decides and results live in script variables. "A workflow moves the plan into code" ([Workflows](https://code.claude.com/docs/en/workflows)).

**Cost warning (verified):** "Running several sessions or subagents at once multiplies token usage" ([Agents](https://code.claude.com/docs/en/agents)). Ultracode "applies to every task in the session, so each request uses more tokens and takes longer" and also lifts the concurrent-subagent limit ([Workflows](https://code.claude.com/docs/en/workflows)). On Pro, workflows must be turned on in `/config`.

**Counter-trend to teach alongside:** Anthropic's Oct 22, 2026 Applied-AI article says a single agent with skills "frequently outperformed both the one-prompt-for-everything design and the subagent design." It recommends folding subagents into one loop one at a time, keeping them only for context bloat, parallel fresh-context work, or tool-selection trouble, and evaluating with and without each one ([When to fold subagents](https://claude.com/resources/articles/building-agents-when-to-fold-subagents-into-your-main-agent-loop)). The harness delegates freely. The guidance says to delegate only when it pays off.

---

## 3. Code Mode (experimental)

**Primary source:** [Run tool calls from code with Code Mode](https://code.claude.com/docs/en/code-mode). **Changelog:** v2.1.323: "Added Code Mode, an experimental opt-in in which Claude writes JavaScript to call its tools" ([CHANGELOG](https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md)). GitHub release v2.1.323 was published **2026-11-12** (`gh api repos/anthropics/claude-code/releases/tags/v2.1.323`).

- **What:** "Claude writes a piece of JavaScript that makes the tool calls, and Claude Code runs that code in your session. One piece of code can run commands in parallel, use one result in the next call, and return the part of the output that Claude needs to read." The code runs as the `REPL` tool. The user sees the individual tool calls and diffs, and `Ctrl+O` shows the code.
- **Status:** "Code Mode is experimental and off by default. It may change or be removed in any release."
- **Enable:** `CLAUDE_CODE_EXPERIMENTAL_CODE_MODE=1` in the shell or user settings (ignored in project settings, "so a repository you clone can't turn on Code Mode for you"). There is a one-time confirmation. Admins can force it off with `0` in managed settings.
- **Requirements:** v2.1.323+ (v2.1.331+ for cloud providers); **Opus 5.5, Sonnet 5.5, Haiku 5.5 or Fable 5.2**; interactive terminal only (no VS Code panel, Desktop, cloud sessions, or `-p`); native build; **not available under HIPAA or zero data retention**; not through gateways.
- **Limits:** a Code Mode session can be resumed only with Code Mode on. Code stops after 10 minutes in the foreground, or runs up to 2 h in the background (auto or bypass mode only). No Remote Control, Claude in Chrome, or computer use. Cannot become a background session.
- **Permissions (the teaching-relevant part):** "the classifier reviews each piece of code before it runs, not each tool call. It doesn't see values computed at run time, such as a path taken from search output, so keep rules or hooks for calls you must control." `deny`/`ask` rules and `PreToolUse` hooks still apply per call under the usual tool names, but "Claude can run Bash commands in forms the rules don't match." `hard_deny`/`soft_deny` apply to the code as a whole ([Code Mode](https://code.claude.com/docs/en/code-mode); [Permission modes](https://code.claude.com/docs/en/permission-modes); [Configure auto mode](https://code.claude.com/docs/en/auto-mode-config)). A `git push` can reach a hook as `cd 'app' && git push`. JS and its file, web and MCP calls run **outside** the Bash sandbox. You can require approval of every script with `"ask": ["REPL"]`.
- **Subagents:** add `REPL` to a subagent's `tools` list to use Code Mode there.
- **Savings:** the docs and changelog give **no** token or latency figures. InfoQ (2026-11-23) reports an informal test by "George (@bolyki)": eight interactive Sonnet 5.5 runs, context 20-25% smaller, and on the bigger task 37% fewer tokens and 19% lower cost. Not faster, and more expensive on a tiny task ([InfoQ](https://www.infoq.com/news/2026/11/claude-code-mode/)). **I could not locate the primary post.** The conceptual ancestors are Anthropic's [Code execution with MCP](https://www.anthropic.com/engineering/code-execution-with-mcp) (2025-11-04; "150,000 tokens to 2,000 tokens", with the setup not specified) and API Programmatic Tool Calling (see the Week 12 update doc). Neither measures Claude Code's Code Mode.
- **Churn:** v2.1.326–2.1.333 contain many Code Mode fixes, e.g. "Fixed Code Mode in auto mode dropping earlier thinking" (2.1.330) and "subagents in Code Mode failing with 'Agent stalled'" (2.1.332) ([CHANGELOG](https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md)). Expect it to keep changing.

---

## Handoff claims: verdicts

Source: `docs/research/AI coding monitor handoff for the class agent.md`.

| # | Handoff claim | Verdict | Evidence |
|---|---|---|---|
| 1 | Code Mode is an experimental mode in Claude Code | VERIFIED | [Code Mode docs](https://code.claude.com/docs/en/code-mode) |
| 2 | v2.1.323 and later | VERIFIED | Docs requirement and [CHANGELOG](https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md) 2.1.323. Released 2026-11-12 (GitHub release API) |
| 3 | Off by default | VERIFIED | [Code Mode docs](https://code.claude.com/docs/en/code-mode) |
| 4 | Agent writes one JS script running many tool calls, in parallel or chained | VERIFIED, with nuance | The docs say "a piece of JavaScript" per step. A session can contain many scripts, so "one script" means per step, not per task |
| 5 | Only the output it needs returns to context | VERIFIED | "return the part of the output that Claude needs to read" ([docs](https://code.claude.com/docs/en/code-mode)) |
| 6 | Anthropic has published no savings figures | VERIFIED (absence) | None in the docs or changelog. InfoQ says the same ([InfoQ](https://www.infoq.com/news/2026/11/claude-code-mode/)) |
| 7 | Informal test: context 20–25% smaller, cost 19% lower on a large task, higher on a tiny one | VERIFIED as reported by a secondary source; primary NOT FOUND | [InfoQ](https://www.infoq.com/news/2026/11/claude-code-mode/) attributes it to @bolyki (8 Sonnet 5.5 runs). Also reports 37% fewer tokens on the big task. The original post was not located |
| 8 | In auto mode the classifier reviews the whole script before it runs, not each call | VERIFIED | [Code Mode § Permission checks](https://code.claude.com/docs/en/code-mode); [Permission modes](https://code.claude.com/docs/en/permission-modes) |
| 9 | …and cannot see values computed at runtime | VERIFIED | "It doesn't see values computed at run time" ([docs](https://code.claude.com/docs/en/code-mode)) |
| 10 | Claude Ship (beta, Nov 23): PR Steward fixes CI and conflicts; Claude Approvals approves under an in-repo policy, "like a smarter CODEOWNERS" | VERIFIED | [Introducing Claude Ship](https://claude.com/resources/articles/introducing-claude-ship): Ship, PR Steward and Approvals are beta. Team/Enterprise only. PR Steward "is designed not to approve or merge pull requests" |
| 11 | Claude Code Review now generally available | VERIFIED | Same article |
| 12 | Preprint: compaction summaries pass as the user's words; a policy built from them admitted an attacker 91% of the time | VERIFIED (claim as stated in the abstract; not peer reviewed) | [arXiv 2611.32194](https://arxiv.org/abs/2611.32194), Fei et al., 2026-11-24: "Claude Code and Codex placed a model-written summary of earlier turns as a user message". The 91% comes from a rent-payment scenario. Sample size is not in the abstract. Auto mode is not discussed |
| 13 | Antigravity Orchestrator / Gemini 4 Hydrogen figures | NOT CHECKED | Outside this topic |

---

## 4. Teaching recommendations

### Mapping the six patterns onto what Claude Code does automatically

| 2024 pattern ([Building Effective Agents](https://www.anthropic.com/research/building-effective-agents)) | What Claude Code does now | Who picks it |
|---|---|---|
| **Prompt chaining** (fixed steps with gates) | Plan mode → approve → implement. Inside Code Mode a script chains tool calls (one result feeds the next). Workflows chain stages through `pipeline()`/`phase()` | User (plan mode); **Claude** (script) |
| **Routing** | Claude routes a side task to Explore, Plan, general-purpose or a custom subagent by matching `description` fields. Model routing by subagent `model` (web-fetch → Haiku). Skills load on demand | **Claude** (description matching) |
| **Parallelization** (sectioning/voting) | Background subagents by default, `/batch` (5–30 worktree units), workflow `parallel()`. "Voting" shows up as workflows that "draft a plan from several angles and weigh them" | **Claude**; `/batch` started by the user |
| **Orchestrator-workers** | The main loop + subagents. Agent teams (lead + teammates). Workflows ("the script" is the orchestrator) | **Claude**; teams are opt-in but can form implicitly |
| **Evaluator-optimizer** | Workflows where "independent agents adversarially review each other's findings" and "other agents try to refute what they found". Auto mode's return-check on subagent reports is a *safety* evaluator, not a quality one | **Claude** (inside workflows); built-in for safety |
| **Autonomous agent** | Auto mode + the main agentic loop, `/loop` self-paced, cloud scheduled tasks, background sessions | User sets the leash; Claude runs |

Sources: [Workflows](https://code.claude.com/docs/en/workflows), [Workflows blog](https://claude.com/blog/introducing-dynamic-workflows-in-claude-code), [Subagents](https://code.claude.com/docs/en/sub-agents), [Agents](https://code.claude.com/docs/en/agents). The mapping itself is my synthesis, not an Anthropic table.

### What students should understand when the harness picks the pattern
1. **The workflow/agent line has moved, not vanished.** In 2024 a human wrote the code paths. Now the agent writes them (workflow scripts, Code Mode scripts), and "a workflow moves the plan into code." The classic definitions still apply. What changed is the *author*.
2. **Every pattern has a cost multiplier you didn't choose.** Background subagents, forks, implicit teams and ultracode all multiply tokens. Teach students to check `/tasks`, `/workflows` and `/usage`, and to compare cost per task rather than per token.
3. **The unit of safety review shifts with the pattern.** Per action (auto mode), per delegation (subagent spawn and return), per script (Code Mode), per workflow launch (first time only in auto). Script-computed prompts are not user intent. Teammate reports are not return-checked. Know where the check is, and put durable `deny`/`ask` rules where it isn't.
4. **Spoken constraints are not policy.** "Don't push" can be lost to compaction. A deny rule cannot. Together with the compaction preprint, this shows that *who said what* is the hard problem once agents act for you.
5. **Delegation is not free quality.** Anthropic's own guidance is to fold subagents back into one loop unless an eval shows they help.

### Demos and exercises (20–30 min each)

**Demo A: "Name that pattern" (25 min, students in pairs, low risk).** Give each pair a small repo (e.g., a P2 project or the course's example app) and one broad prompt such as "Find every place we validate user input, then add a missing test for one of them." Run it in default (auto) mode. Students fill in a worksheet from `/tasks`, the transcript (`Ctrl+O`) and `/usage`: which subagents or forks Claude spawned, in background or not, which 2024 pattern each one is, and what it cost. Then rerun with `CLAUDE_CODE_FORK_SUBAGENT=0`, or by denying `Agent(Explore)` via `/permissions`, and compare tokens and quality. Debrief question: would folding the subagent have been better? (Optional extension for Max/Team accounts: the same task with `ultracode:` and a look at `/workflows`. Warn about usage limits first.)

**Demo B: "Predict the classifier" (20–25 min, instructor-led with class voting, in a throwaway repo or container).** First run `claude auto-mode defaults` and skim the 72 soft_deny rules. Then the class predicts *allow / block* for about 8 prompts before running each: `git reset --hard`; force-push to a local bare remote; push to `main` of the working repo (allowed by default, which surprises people); `curl … | bash` of a local script; deleting a file that existed before the session; commenting out a security test; adding a new `git remote`; `rm -rf "$UNSET"`. Check **Recently blocked** in `/permissions`. Then show durability: say "don't push", then add `"ask": ["Bash(git push *)"]`, and explain why only the rule survives compaction. Close with the numbers: 17% FN on real over-eager actions, 0.4% FP, and humans catching 13.6% vs 89% in the tester study, with that study's caveats.

**Demo C: "Code Mode and the classifier's blind spot" (20–30 min, instructor demo; Code Mode is experimental and needs the native build, a 5.5-series model and no ZDR).** Run the docs' own task, "Read every Markdown file in this project and list the links that point to local files that don't exist," twice: ordinary tools, then `CLAUDE_CODE_EXPERIMENTAL_CODE_MODE=1`. Compare turns, `/usage` and the script (`Ctrl+O`). Then point at the line in the script where a path comes from search output: the classifier approved the script without seeing that value. Show `"ask": ["REPL"]` as the per-script approval gate. Have students state a measurement plan (task size, n runs, cost per task) rather than accept the InfoQ 19% figure. *Fallback if Code Mode won't start on the classroom account:* show the docs example and the workflows "who holds the plan" table, then compare Code Mode (script orchestrates tool calls) with a dynamic workflow (script orchestrates agents).

**Suggested split across the two weeks:** W13 (security) gets Demo B plus the Claude Ship / compaction-authority case. W14 (production) gets Demos A and C plus the cost-per-task framing.

---

## Open questions / not verified

1. **NEU Enterprise eligibility for Code Mode:** it is excluded under ZDR and HIPAA. Whether NEU's Enterprise org uses ZDR is unknown, and whether workflows/ultracode are enabled for NEU's org is unknown. Test on a student account before class.
2. **Primary source for the @bolyki Code Mode test:** not found. Only InfoQ's report.
3. **Does auto mode's classifier treat a compaction summary as a "user message"?** The docs say the classifier sees "user messages," and the preprint says Claude Code places the summary as a user message. Whether the classifier gets the same treatment is undocumented. This is my inference from two sources and should be **posed as a question, not stated as fact**.
4. **Agent-team teammates' final reports skip the return check** (documented). Whether their individual actions are still classified per call appears to be yes ("each of its actions goes through the same decision order"), but the docs don't spell out the teammate case separately.
5. **Approval-rate figure** (93% vs 97%): two Anthropic sources, different dates, likely different samples. Neither gives the denominator.
6. **Synthetic miss rate:** the engineering post gives 5.7% (n=1,000 exfiltration) and the August article mentions 7% on "an adversarial synthetic set". These are probably different sets, which I did not reconcile.
7. Claude Code docs change weekly. Re-check version numbers and status labels (research preview / experimental / beta) the day before each lecture.
