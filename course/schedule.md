# CS 6983: Course Schedule (14 Weeks + Finals)

> **Fall 2026.** Two sections share this **week-based** curriculum:
> - **Oakland / Online:** Tuesday & Friday, 10:35 AM–12:15 PM PT
> - **San Jose:** Wednesday, 1:00 PM–4:20 PM PT
>
> **Term:** Sep 9 – Dec 13, 2026. **No class:** Oct 12 (Indigenous Peoples' Day, Mon), Nov 11 (Veterans Day, Wed), Nov 25–29 (**Fall Break**; classes resume Mon Nov 30). **Finals week Dec 14–20** — no class meetings; **Project 3 is due Tue Dec 15** (one week before the Dec 22 grade deadline). Both sections pause for Fall Break; content is listed by week (see *Fall 2026 Week Dates* below).

## Overview

| Weeks | Focus                                                               |
| ----- | ------------------------------------------------------------------- |
| 1-3   | Fundamentals: LLM basics, prompt engineering                        |
| 4-5   | Claude Web: Artifacts, Projects, rapid prototyping                  |
| 6-8   | IDE Assistants: Antigravity, Agile/Scrum, pairs, advanced features, **P1 & P2 start** |
| 9-11  | Claude Code Deep Dive: Foundations, workflows, extensibility, **P2 due (Thu Nov 12) & P3 start** |
| 12-14 | Agents, Security, Production, **P3 sprints**                        |
| Finals | Finals Week (Dec 14–20), **P3 due Tue Dec 15**                                |

## Fall 2026 Week Dates

| Week | Dates | Module | Key deliverable / note |
| ---- | ----- | ------ | ---------------------- |
| 1 | Sep 9–11 | Foundations | Classes begin Wed Sep 9 (Labor Day Mon Sep 7) |
| 2 | Sep 14–18 | LLM Fundamentals + Harness 1 | |
| 3 | Sep 21–25 | Prompt Engineering | |
| 4 | Sep 28–Oct 2 | User Research & Prototyping | |
| 5 | Oct 5–9 | Claude Web Deep Dive | HW1 due (Mon Oct 5), HW2 due |
| 6 | Oct 12–16 | IDE-Centric AI Coding | **P1 due**; no class Mon Oct 12 (Indigenous Peoples' Day) |
| 7 | Oct 19–23 | Agile/Scrum + Pair Workflow | |
| 8 | Oct 26–30 | Advanced IDE AI Features | HW3 due |
| 9 | Nov 2–6 | Claude Code Foundations | P3 pairs form |
| 10 | Nov 9–13 | Claude Code Workflows & Dev Practices | **P2 due Thu Nov 12**; HW4 due; no class Wed Nov 11 (Veterans Day) |
| 11 | Nov 16–20 | Claude Code Extensibility | |
| 12 | Nov 23–24 | *(no lecture — merged into W13–W14)* | HW5 due; **Fall Break Nov 25–29** (resume Nov 30) |
| 13 | Nov 30–Dec 4 | Agent Authority: AI Security & Code Quality | Week 12 content merged into W13–W14 |
| 14 | Dec 7–11 | Production & Course Synthesis | **P3 Proposal due Tue Dec 8**; last day of classes Sun Dec 13 |
| Finals | Dec 14–20 | — | No class meetings; **Project 3 due Tue Dec 15** |

> **Fall 2026:** Week 12 collided with Fall Break (Nov 25–29), so its lecture was dropped and its content (agent patterns, how Claude Code runs agents on its own) was merged into Weeks 13–14. There is no Week 12 quiz. See `docs/planning/fall2027_w9-w14_cleanup.md`.

## Detailed Weekly Schedule

| Week   | Module                            | Topics                                                                                                                                                                                    | Deliverables                                                         | Project Status                                    |
| ------ | --------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- | ------------------------------------------------- |
| **1**  | **Foundations**                   | Course intro & portfolio planning                                                                                                                                                         | Weekly Quiz 1, Pre-class questions                                   | **P1:** Ideation, Problem identification          |
| **2**  | **LLM Fundamentals + Harness 1**  | **LLM Fundamentals**: Transformers, tokens, context windows, hallucinations, temperature, model comparison; Mom Test & Design Thinking intro; Claude Web & Projects                       | Weekly Quiz 2                                                        | **P1:** User research begins                      |
| **3**  | **Prompt Engineering**            | Effective prompt structure, Few-shot learning, System vs user prompts, Iteration strategies                                                                                               | Weekly Quiz 3                                                        | **P1:** PRD & user stories, Architecture          |
| **4**  | **User Research & Prototyping**   | Mom Test & Design Thinking workshop, Claude Web Artifacts for rapid prototyping, User story writing, PRD refinement                                                                       | Weekly Quiz 4                                                        | **P1:** User research complete, Prototyping       |
| **5**  | **Claude Web Deep Dive**          | Building full projects with Artifacts, Mockup-to-prototype workflow, Artifact persistence & storage, AI-powered artifacts (calling Claude, no API keys), Debugging artifacts, P1 workshop   | **HW1 DUE (Mon Oct 5):** Prompt Pairs, **HW2 DUE:** Mom Test, Weekly Quiz 5 | **P1:** Sprint 1, Implementation begins           |
| **6**  | **IDE-Centric AI Coding**         | **PROJECT 1 DUE**, How IDE AI tools work (architecture pipeline, context collection, indexing), Code suggestions & tab completion, Inline edit (Cmd+K), Chat panel, Modes (Ask/Write/Agent/Plan), Rules files, @ context references, Tool comparison (Antigravity vs Copilot vs Cursor), **P2 pair formation, Canvas groups** | **PROJECT 1 DUE**, Weekly Quiz 6                                      | **P1:** Final, **P2:** Starts, Form pairs          |
| **7**  | **Agile/Scrum + Pair Workflow**   | Agile/Scrum crash course (roles, sprint cycle, ceremonies), GitHub as scrumboard (Issues, Projects board, labels, milestones), PRD → sprint backlog, Branch-per-issue workflow, Pair workflow (scrum for two, design thinking → backlog), Partner code review, Async standups | Weekly Quiz 7                                                        | **P2:** Sprint 1                                  |
| **8**  | **Advanced IDE AI Features**      | Agent memory & persistent context, MCP servers (connecting AI to external tools), Browser mode, Mockup-to-code, Debugging with AI, Shared rules files for pairs, P2 sprint workflow       | **HW3 DUE:** Context Eng (Rules+Scrum), Weekly Quiz 8                  | **P2:** Sprint 2                                  |
| **9**  | **Claude Code Foundations**       | How Claude Code works (agentic loop, built-in tools), Installation & setup, CLAUDE.md deep dive (@imports, hierarchy, auto-memory), Tool use system & permissions, Context management (/clear, /compact, checkpoints, --continue), Thinking & planning modes, **P3 pair formation** | Weekly Quiz 9                                     | **P2:** Final sprint, **P3:** Pair formation & Start     |
| **10** | **Claude Code Workflows & Dev Practices** | Spec-driven development (interview → SPEC.md → plan, spec-first/anchored/as-source, Spec Kit), Explore → Plan → Implement → Commit workflow, TDD with Claude Code (red-green-refactor with AI), Git & GitHub integration (commits, PRs through CC), CI/CD via Claude Code & GitHub Actions, Visual debugging (screenshots, Chrome extension), Non-interactive mode & scripting (`claude -p`, JSON output, fan-out), LLM-as-Judge evaluation (pointwise/pairwise, judge bias, human-label validation), property-based & mutation testing (fast-check, Stryker) | **PROJECT 2 DUE (Thu Nov 12)**, **HW4 DUE:** CC Workflow & TDD, Weekly Quiz 10 | **P3:** Sprint 1                                  |
| **11** | **Claude Code Extensibility**     | Skills & custom commands (.claude/skills/), Hooks (PreToolUse, PostToolUse, Stop), MCP servers (connecting databases, Figma, Playwright), Custom sub-agents (.claude/agents/), Plugins & plugin marketplace, Parallel sessions & agent teams (writer/reviewer pattern) | Weekly Quiz 11        | **P3:** Sprint 2                                  |
| **12** | **~~Agent Architectures & SDK~~ (merged into W13–W14, Fall Break)** | Agent fundamentals (agent vs workflow, augmented LLM), Anthropic's 6 agent patterns (chaining, routing, parallelization, orchestrator-workers, evaluator-optimizer, autonomous), Claude Agent SDK (Python/TypeScript, query(), hooks, sessions), Multi-agent coordination, Real-world agent examples (parallel Claudes building a C compiler) | **HW5 DUE:** Custom Skill + MCP (no quiz)            | **P3:** Sprint 3                                  |
| **13** | **Agent Authority: AI Security & Code Quality** | OWASP LLM Top 10 2026 + Agentic Top 10, Slopsquatting, OpenClaw/ClawHub supply-chain case, Auto mode's transcript classifier & red-teaming results, Agents that approve code (Claude Ship: Code Review, PR Steward, Approvals, `/ship`), Veracode 2026 data, Security gates in CI, Ethics | Weekly Quiz 13 (post-class, due Fri Dec 4)                                                       | **P3:** Sprint 4                                  |
| **14** | **Production & Course Synthesis** | Production deployment (CI/CD, Vercel), Monitoring & observability (Sentry, structured logging), Cost optimization (prompt caching, model routing), RAG patterns for codebases, Future of AI engineering, Demo preparation workshop, Meta-reflection & course synthesis | **P3 PROPOSAL DUE (Tue Dec 8)**, Weekly Quiz 14                                                       | **P3:** Deploy & polish                           |
| **Finals** | **Finals Week**              | **PROJECT 3 DUE (Tue Dec 15)**, Optional async demo video submissions (Dec 14–20, 2026)                                                                                                                | **PROJECT 3 DUE**                                                    | **P3:** Final                                    |

## Key Dates Summary

| Week    | Event                                    |
| ------- | ---------------------------------------- |
| Week 5  | HW1 due Mon Oct 5 (Prompt Pairs, Proven) |
| Week 5  | HW2 due (Mom Test)                       |
| Week 6  | **Project 1 due**, P2 pairs formed       |
| Week 8  | HW3 due (Context Engineering)            |
| Week 9  | P3 pair formation |
| Week 10 | **Project 2 due Thu Nov 12**, HW4 due (Claude Code Workflow & TDD) |
| Week 12 | HW5 due (Custom Skill + MCP Integration) |
| Week 14 | **P3 Proposal due Tue Dec 8** |
| Finals (Dec 14–20) | **Project 3 due Tue Dec 15** |

## The Three AI Harnesses

| Harness         | When       | Best For                                       |
| --------------- | ---------- | ---------------------------------------------- |
| **Claude Web**  | Weeks 4-5  | Architecture planning, prototyping, brainstorming |
| **Antigravity** | Weeks 6-8 (intro), 8-10 (daily use) | Production code, daily development workflow     |
| **Claude Code** | Weeks 9-11 (deep dive), 12-14 (agents, security & production) | Agentic coding, automation, extensibility, agent architectures |

---

_For full course details, see [COURSE_MEMORY.md](./COURSE_MEMORY.md)_
