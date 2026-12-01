# AI coding monitor: handoff for the class agent

Nov 30, 2026 · @John Alexis Guerra Gomez

## Purpose

This handoff passes the AI coding monitor's findings for the week of Nov 23 to 30, 2026 to the agent that supports CS 6983 ([class page](https://johnguerra.co/classes/aiCoding_fall_2026/)). The monitor tracks shifts in how people code with AI, not routine model releases. Use it to update lecture material for Weeks 13 and 14.

The instructor's standard for what counts: changes on the scale of reasoning models, auto mode in Claude Code, n8n for agentic coding, or the token-maxing versus token-saving debate. New models get one line at most.

## This week's shifts

Three shifts this week: agents batching their own tool calls, splitting planning from execution, and agents approving code.

### 1. Code Mode in Claude Code

[Code Mode](https://www.infoq.com/news/2026/11/claude-code-mode/) is an experimental mode in Claude Code (v2.1.323 and later, off by default). The agent writes one JavaScript script that runs many tool calls, in parallel or chained, and only the output it needs returns to context.

- **Evidence:** Anthropic has published no savings figures. One informal test found context 20 to 25% smaller and cost 19% lower on a large task, but higher on a tiny one.
- **Debate:** in auto mode the classifier reviews the whole script before it runs, not each call, and cannot see values computed at runtime.

### 2. Planner and executor in one task

[Antigravity's Orchestrator](https://antigravity.google/docs/models#orchestrator) has a strong model plan while a cheap, fast model (Gemini 4 Hydrogen) makes the edits. Control returns to the planner when the executor gets stuck.

- **Evidence:** Google reports near-top Terminal-Bench success with 24% less quota and 19% less time.
- **Debate:** The Batch notes Hydrogen produced more output tokens than Carbon, so a lower price per token does not guarantee a lower cost per task. The question is moving from "which model" to "which model for which step," measured per task.

### 3. Agents as the approval gate

[Claude Ship](https://claude.com/resources/articles/introducing-claude-ship) (Anthropic, beta, Nov 23) has PR Steward fix failing CI and merge conflicts. Claude Approvals then approves routine PRs under a policy file kept in the repo, like a smarter CODEOWNERS.

- **Evidence:** a [preprint](https://arxiv.org/abs/2611.32194) the same week showed that summaries written during context compaction in Claude Code and Codex can pass as the user's own words. In one test, a policy built from such a summary admitted an attacker 91% of the time.
- **Debate:** once agents approve code, deciding what counts as the human's authority becomes the hard problem.

**Also released:** [Gemini 4 Hydrogen](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-hydrogen/), [llama.cpp 1.0](https://huggingface.co/blog/ggml-org/llama-cpp-v1), and Claude Code Review, now generally available.

## Where it fits in the course

This week's items land in Weeks 13 and 14; the earlier rows come from the Nov 13 to 27 sample.

| Week | Topic | Item | Suggested angle |
| --- | --- | --- | --- |
| 13 | AI Security & Code Quality | Claude Ship approvals + compaction preprint | Case study on agent authority: who is "the human" when an agent's summary drives an approval policy |
| 14 | Production | Code Mode, Antigravity Orchestrator | Two approaches to agent cost: batch the tool calls vs. route steps to cheaper models; measure cost per task, not per token |
| 13, 14 | Security, Production | Codex CLI (remote, long-running sessions) | The class covers Claude, Antigravity and Copilot but not Codex; usable as a quick comparison |
| 10 | Spec-driven development | [MIT's Sam Madden on CS teaching](https://www.dailycardinal.com/article/2026/11/mit-professor-talks-ai-in-computer-science-education-research) | Students write specifications and verify agent output, backing what the week teaches |
| 8 | IDE features | Gemini 4 Neon in Antigravity | Students may see it as a model choice |

The suggested angles are the monitor's proposals, not decisions the instructor has made.

## Caveats

- The Code Mode savings figures come from one informal test, not from Anthropic.
- The Orchestrator figures are Google's own; no independent benchmark was found.
- The compaction preprint is not peer reviewed.
- The class page lists P2 as due "Thu Nov 12", but the class does not meet on Thursdays. Worth checking.

## How the monitor runs

- **Weekly digest:** Mondays at 7:41 AM Pacific, 1 to 3 shifts with a note on which class week each fits.
- **Daily check:** noon Pacific, posts only when something on the scale of a real shift lands. Most days it stays quiet.

Sources it reads include the labs (Anthropic, OpenAI, Google, Meta, xAI, DeepSeek, Qwen and others), coding tools (Claude Code, Codex, Cursor, Antigravity, Copilot, n8n and others), [The Batch](https://www.deeplearning.ai/the-batch/), [Simon Willison's blog](https://simonwillison.net/2026/Nov/24/llm-inflection-points/), and CS-education research. Posts on X and LinkedIn only show up when they are public.
