# CS 6983: Vibe Coding - Required Readings & Resources
## AI-Assisted Software Engineering - Fall 2026

**Course:** CS 6983 - Special Topics in AI  
**Instructor:** John Alexis Guerra Gomez  
**Last Updated:** July 20, 2026

---

## How to Use This Document

This document contains all required and recommended readings for the course, organized by week. Resources are categorized as:

- 📚 **Required** — Must complete before class
- 📖 **Recommended** — Strongly suggested for deeper understanding
- 🔧 **Tools** — Interactive tools to use during/after class
- 📄 **Reference** — Keep handy for future reference

All URLs have been verified as of January 2026.

---

## Week 2: LLM Fundamentals for AI Coding

### Understanding How LLMs Work

#### 📚 Required Viewing (Before Class)

**Neural Network Foundations (3Blue1Brown)**
| Video | Duration | URL |
|-------|----------|-----|
| But what is a Neural Network? | 19 min | https://www.3blue1brown.com/lessons/neural-networks |
| Gradient descent, how neural networks learn | 21 min | https://www.3blue1brown.com/lessons/gradient-descent |

**Transformer Architecture (3Blue1Brown)**
| Video | Duration | URL |
|-------|----------|-----|
| Attention in transformers, step-by-step | 27 min | https://www.3blue1brown.com/lessons/attention |

> **Why these videos?** Grant Sanderson (3Blue1Brown) provides the clearest visual explanations of neural networks and transformers available. These build the mental model you need before using AI coding tools.

#### 📖 Recommended Viewing

**Deeper Dives (Andrej Karpathy)**
| Video | Duration | URL |
|-------|----------|-----|
| Let's build GPT: from scratch, in code | 1h 56m | https://karpathy.ai/zero-to-hero.html |
| Let's build the GPT Tokenizer | 2h 13m | https://karpathy.ai/zero-to-hero.html |

> **Note:** Karpathy's videos are longer but show actual implementation. Great for students who learn through code.

**Visual Guides (Jay Alammar)**
| Article | URL |
|---------|-----|
| The Illustrated Transformer | https://jalammar.github.io/illustrated-transformer/ |
| The Illustrated GPT-2 | https://jalammar.github.io/illustrated-gpt2/ |
| The Illustrated Word2vec | https://jalammar.github.io/illustrated-word2vec/ |

> **Note:** Jay Alammar's illustrated guides are referenced in courses at Stanford, Harvard, MIT, and CMU. Excellent for visual learners and review.

#### 🔧 Interactive Tools (Use During/After Class)

| Tool | Purpose | URL |
|------|---------|-----|
| Tiktokenizer | Visualize how text tokenizes across models | https://tiktokenizer.vercel.app/ |
| TensorFlow Embedding Projector | Explore embeddings in 3D space | https://projector.tensorflow.org/ |
| OpenAI Tokenizer | Official OpenAI token counter | https://platform.openai.com/tokenizer |

#### 📄 Reference Reading

**Understanding Hallucinations**
| Paper/Article | URL |
|---------------|-----|
| Why Language Models Hallucinate (arXiv) | https://arxiv.org/abs/2509.04664 |
| LLM Hallucinations in Practical Code Generation (ACM) | https://arxiv.org/pdf/2409.20550 |
| Package Hallucinations (USENIX Security) | https://www.usenix.org/publications/loginonline/we-have-package-you-comprehensive-analysis-package-hallucinations-code |

**Context Windows & Memory**
| Resource | URL |
|----------|-----|
| IBM - Context Window Explained | https://www.ibm.com/think/topics/context-window |
| DataCamp - Context Window Guide | https://www.datacamp.com/blog/context-window |

---

## Week 3: Prompt Engineering Basics

### 📚 Required

**Anthropic Documentation**
| Topic | Description | URL |
|-------|-------------|-----|
| Prompt Engineering Overview | Comprehensive guide to prompting techniques | https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview |
| Prompting Best Practices | Anthropic's living guide for current Claude models (what holds, what's model-specific) | https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices |
| Prompt Library | Example prompts for common tasks | https://docs.anthropic.com/en/resources/prompt-library/library |
| System Prompts | Understanding Claude's system prompts | https://docs.anthropic.com/en/release-notes/system-prompts |

**Anthropic Courses (GitHub)**
| Course | Description | URL |
|--------|-------------|-----|
| Prompt Engineering Interactive Tutorial | 9-chapter comprehensive guide | https://github.com/anthropics/courses/tree/master/prompt_engineering_interactive_tutorial |
| API Fundamentals | Working with Claude SDK | https://github.com/anthropics/courses |

#### 📖 Recommended

| Resource | Description | URL |
|----------|-------------|-----|
| Managing Context Windows | How Claude's working memory works and how to manage it | https://platform.claude.com/docs/en/build-with-claude/context-windows |
| Real World Prompting Course | Practical prompting patterns | https://github.com/anthropics/courses/tree/master/real_world_prompting |
| Prompt Evaluations Course | Testing and evaluating prompts | https://github.com/anthropics/courses |

---

## Weeks 4-5: Claude Web & Artifacts

### 📚 Required

**Claude Web & Artifacts**
| Resource | Description | URL |
|----------|-------------|-----|
| What Are Artifacts? | Current artifacts (post-Sept 16, 2026 redesign): legacy vs. new, storage, AI calls, connectors | https://support.claude.com/en/articles/17153992-what-are-artifacts-and-how-do-i-use-them |
| Share Artifacts | Sharing new (private-by-default) vs. legacy (published) artifacts | https://support.claude.com/en/articles/9547008-share-artifacts |
| Claude Artifacts Guide | Creating & iterating AI apps without code. ⚠️ Its "Publish" section describes legacy (pre-Sept 16, 2026) sharing; for new artifacts, see Share Artifacts | https://academy.claude.com/tutorials/use-artifacts-to-visualize-and-create-ai-apps-without-ever-writing-a-line-of-code |
| Prototype AI-Powered Apps | Building AI-powered artifacts by asking Claude to use Claude (no API keys). ⚠️ Its sharing/publish steps describe legacy (pre-Sept 16, 2026) artifacts; for new artifacts, see Share Artifacts | https://academy.claude.com/tutorials/prototype-ai-powered-apps-with-claude-artifacts |
| Claude-Powered Artifacts Announcement | Official announcement of AI features in artifacts (Jul 2025). ⚠️ Its "Current limitations" list is out of date: artifacts now have persistent storage (see What Are Artifacts?) | https://claude.com/blog/claude-powered-artifacts |

> **Why Artifacts?** Artifacts let you create interactive apps, visualizations, and documents directly in Claude Web—essential for rapid prototyping before moving to code editors.

**Context & Memory**
| Resource | Description | URL |
|----------|-------------|-----|
| Context Windows | How Claude's working memory works and how to manage it | https://platform.claude.com/docs/en/build-with-claude/context-windows |
| What Are Projects? | Persistent knowledge bases for Claude Web conversations | https://support.claude.com/en/articles/9517075-what-are-projects |

**Books**
| Book | Author | Focus |
|------|--------|-------|
| The Mom Test | Rob Fitzpatrick | Customer validation, requirements gathering |

#### 📖 Recommended

| Resource | Description | URL |
|----------|-------------|-----|
| How to Create and Manage Projects | Step-by-step guide to Claude Projects | https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects |
| RAG for Projects | How retrieval-augmented generation works in Claude Projects | https://support.claude.com/en/articles/11473015-retrieval-augmented-generation-rag-for-projects |
| How Usage and Length Limits Work | Why long chats get summarized near the context limit (code execution on) | https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work |
| Personalization Features | Profile, instructions, and styles in Claude Web | https://support.claude.com/en/articles/10185728-understanding-claude-s-personalization-features |
| How to Use Claude Artifacts (Zapier) | Step-by-step guide to building web apps with artifacts | https://zapier.com/blog/how-to-use-claude-artifacts-to-create-web-apps/ |
| Claude Artifacts 101 (DataCamp) | Types, use cases, sharing, and more | https://www.datacamp.com/blog/claude-artifacts-introduction |
| Everything I built with Claude Artifacts (Simon Willison) | Real-world examples of artifact projects | https://simonwillison.net/2024/Oct/21/claude-artifacts/ |
| Fixing Claude Artifact Issues | Troubleshooting common artifact problems | https://christinasouch.com/blog/fixing-claude-artifact-creation-issues |

| Book | Author | Focus |
|------|--------|-------|
| Designing for Growth | Liedtka & Ogilvie | Design thinking toolkit |

---

## Week 6: IDE-Centric AI Coding

### 📚 Required

**IDE AI Tools**
| Resource | Description | URL |
|----------|-------------|-----|
| Antigravity Docs: Rules | How rules files are discovered, scoped by directory, and combined into the prompt (`AGENTS.md`, `.agents/rules/`) | https://antigravity.google/docs/rules/ |
| Using Plan Mode (GitHub Copilot) | How plan mode researches a task and drafts a plan you approve before any code changes | https://docs.github.com/en/copilot/how-tos/copilot-in-your-ide/use-copilot-agents/use-plan-mode |
| Workspace Context (VS Code) | How the agent finds code: semantic search (`#codebase`) over a workspace index, text search, and grep | https://code.visualstudio.com/docs/agents/reference/workspace-context |
| Adding Repository Custom Instructions in Your IDE (Copilot) | Repo-wide and path-specific (`applyTo`) instruction files in VS Code and other IDEs, and how they combine | https://docs.github.com/en/copilot/how-tos/copilot-in-your-ide/customize-copilot/configure-custom-instructions/add-repository-instructions-in-your-ide |

### 📖 Recommended

| Resource | Description | URL |
|----------|-------------|-----|
| How GitHub Copilot Understands Your Code (GitHub Blog) | How Copilot uses context and retrieval to improve suggestions | https://github.blog/ai-and-ml/github-copilot/how-github-copilot-is-getting-better-at-understanding-your-code/ |
| cursor.directory | Community-maintained rules files for various tech stacks | https://cursor.directory/ |
| Cursor Docs: Rules | Cursor's project rules (`.cursor/rules`) and `AGENTS.md` | https://cursor.com/docs/context/rules |
| OpenSSF Guide for AI Code Assistants | Security-focused best practices for AI coding tools | https://best.openssf.org/Security-Focused-Guide-for-AI-Code-Assistant-Instructions |

---

## Week 7: Agile/Scrum + Pair Workflow

### 📚 Required

**Agile/Scrum**
| Resource | Description | URL |
|----------|-------------|-----|
| The Scrum Guide (official) | Definitive guide to Scrum framework | https://scrumguides.org/scrum-guide.html |
| Best Practices for Projects (GitHub) | Breaking down large issues, assigning owners, and keeping a project board current | https://docs.github.com/en/issues/planning-and-tracking-with-projects/learning-about-projects/best-practices-for-projects |
| About Milestones (GitHub) | Grouping issues and PRs under a due date and tracking completion | https://docs.github.com/en/issues/using-labels-and-milestones-to-track-work/about-milestones |
| Linking a Pull Request to an Issue (GitHub) | Closing keywords (`Closes #N`) that link a PR and auto-close its issue | https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/linking-a-pull-request-to-an-issue |

**Required Book**
| Book | Author | Focus |
|------|--------|-------|
| Scrum | Jeff Sutherland | Agile methodology (start reading this week) |

### 📖 Recommended

| Resource | Description | URL |
|----------|-------------|-----|
| Atlassian Agile Coach | Comprehensive Agile/Scrum guide | https://www.atlassian.com/agile |
| GitHub Flow Guide | Branch-based workflow | https://docs.github.com/en/get-started/using-github/github-flow |

---

## Week 8: Advanced IDE AI Features

### 📋 Handout

| Resource | Description | URL |
|----------|-------------|-----|
| Building P2 from Zero — Checklist | Step-by-step setup for your P2 repo (PDF: https://github.com/john-guerra/ai-coding-class/blob/main/course/handouts/p2-from-zero-checklist.pdf) | https://github.com/john-guerra/ai-coding-class/blob/main/course/handouts/p2-from-zero-checklist.md |

### 📚 Required

| Resource | Description | URL |
|----------|-------------|-----|
| What is MCP? (Model Context Protocol) | What MCP is and what it connects AI apps to | https://modelcontextprotocol.io/docs/getting-started/intro |
| MCP Architecture Overview | Hosts, clients, and servers — how a request flows | https://modelcontextprotocol.io/docs/learn/architecture |
| Antigravity Docs: Browser | How the browser subagent opens your app, captures screenshots, and records sessions | https://antigravity.google/docs/ide/browser/ |

### 📖 Recommended

| Resource | Description | URL |
|----------|-------------|-----|
| MCP GitHub Repository | Reference implementation and examples | https://github.com/modelcontextprotocol |
| Chrome DevTools Debugging Guide | Browser debugging techniques | https://developer.chrome.com/docs/devtools/ |
| Node.js Debugging Guide | Server-side debugging | https://nodejs.org/en/learn/getting-started/debugging |

---

## Week 9: Claude Code Foundations

### 📚 Required (Before Class)

**Anthropic "Claude Code in Action" Course — Introduction, Setup & Context**
| Lecture | Topic | URL |
|---------|-------|-----|
| Introduction | What is a coding assistant? Claude Code in action | https://anthropic.skilljar.com/claude-code-in-action |
| Setup | Claude Code setup, project setup | https://anthropic.skilljar.com/claude-code-in-action |
| Adding Context & Controlling Context | Managing context effectively | https://anthropic.skilljar.com/claude-code-in-action |

**Claude Code Documentation**
| Resource | Description | URL |
|----------|-------------|-----|
| Claude Code Overview | What Claude Code is and how to get started | https://code.claude.com/docs/en/overview |
| CLAUDE.md — Project Instructions | How to write effective CLAUDE.md files | https://code.claude.com/docs/en/memory#claude-md-files |
| How Claude Code Works | Agentic loop, context window, auto-compaction, sessions (--continue/--resume), checkpoints | https://code.claude.com/docs/en/how-claude-code-works |
| Permissions & Security | Permission model, allowlists, sandboxing | https://code.claude.com/docs/en/permissions |
| Settings & Configuration | CLI flags, config files, settings hierarchy | https://code.claude.com/docs/en/settings |

### 📖 Recommended

| Resource | Description | URL |
|----------|-------------|-----|
| Claude Code Best Practices | Anthropic's recommended workflows | https://code.claude.com/docs/en/best-practices |
| Writing a Good CLAUDE.md | HumanLayer research on rule-application rates | https://humanlayer.dev/blog/writing-a-good-claude-md |
| Effective Context Engineering for AI Agents | Anthropic's context engineering guide | https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents |
| My AI Coding Workflow (Addy Osmani) | Spec → plan → implement → test workflow | https://addyosmani.com/blog/ai-coding-workflow |
| Trail of Bits: claude-code-config | Security-focused CLAUDE.md templates | https://github.com/trailofbits/claude-code-config |
| Extended Thinking | How thinking modes work in Claude | https://docs.anthropic.com/en/docs/build-with-claude/extended-thinking |

---

## Week 10: Claude Code Workflows & Development Practices

### 📚 Required

**Anthropic "Claude Code in Action" Course — Custom Commands & GitHub**
| Lecture | Topic | URL |
|---------|-------|-----|
| Custom Commands | Creating reusable command workflows | https://anthropic.skilljar.com/claude-code-in-action |
| GitHub Integration | Automated PR reviews and issue handling | https://anthropic.skilljar.com/claude-code-in-action |

**Spec-Driven Development**
| Resource | Description | URL |
|----------|-------------|-----|
| Claude Code Best Practices — "Brainstorm with Claude first" and "Give Claude a check to run" | The interview → SPEC.md handoff, and pass/fail checks with evidence | https://code.claude.com/docs/en/best-practices |
| Harness Design for Long-Running Applications | Planner/generator/evaluator, sprint contracts, context resets | https://www.anthropic.com/engineering/harness-design-long-running-apps |
| Böckeler, "Spec-driven development: 3 levels" (2025-10-15) | spec-first → spec-anchored → spec-as-source, and the MDD warning | https://martinfowler.com/articles/exploring-gen-ai/sdd-3-tools.html |

**TDD & CI/CD**
| Resource | Description | URL |
|----------|-------------|-----|
| Jest Documentation | Unit testing framework | https://jestjs.io/docs/getting-started |
| Vitest Documentation | Fast Vite-native testing | https://vitest.dev/guide/ |
| GitHub Actions Documentation | CI/CD pipeline setup | https://docs.github.com/en/actions |
| Claude Code in GitHub Actions | Running Claude Code in CI for PR review | https://code.claude.com/docs/en/github-actions |

### 📖 Recommended

| Resource | Description | URL |
|----------|-------------|-----|
| Claude Code CLI Reference | Non-interactive mode, `claude -p`, output formats | https://code.claude.com/docs/en/cli-reference |
| Testing Library | React component testing | https://testing-library.com/docs/ |

---

## Week 11: Claude Code Extensibility

### 📚 Required

**Anthropic "Claude Code in Action" Course — MCP, Hooks & SDK**
| Lecture | Topic | URL |
|---------|-------|-----|
| MCP Servers | Connecting external tools and services | https://anthropic.skilljar.com/claude-code-in-action |
| Hooks and the SDK | Writing hooks, Claude Code SDK | https://anthropic.skilljar.com/claude-code-in-action |

**Claude Code Extensibility Docs**
| Resource | Description | URL |
|----------|-------------|-----|
| Skills | Creating custom slash commands | https://code.claude.com/docs/en/skills |
| Hooks | Deterministic automation at lifecycle points | https://code.claude.com/docs/en/hooks |
| MCP Servers | Connecting external tools and data | https://code.claude.com/docs/en/mcp |
| Sub-agents | Custom agent definitions (.claude/agents/) | https://code.claude.com/docs/en/sub-agents |
| Worktrees | Parallel sessions with `--worktree` and sub-agent isolation | https://code.claude.com/docs/en/worktrees |
| Plugins | Packaging skills, agents, hooks and MCP servers as one unit | https://code.claude.com/docs/en/plugins |

**MCP Protocol**
| Resource | Description | URL |
|----------|-------------|-----|
| MCP Specification | Model Context Protocol official docs | https://modelcontextprotocol.io/ |
| MCP GitHub Repository | Reference implementations and examples | https://github.com/modelcontextprotocol |

**Reviewing AI-Generated Code**
| Resource | Description | URL |
|----------|-------------|-----|
| Hallucinations in code are the least dangerous form of LLM mistakes (Simon Willison) | Why a hallucinated API fails loudly, and the subtler mistakes to review for | https://simonwillison.net/2025/Mar/2/hallucinations-in-code/ |

### 📖 Recommended

| Resource | Description | URL |
|----------|-------------|-----|
| Playwright MCP Server | Browser testing via MCP | https://github.com/microsoft/playwright-mcp |

---

## Week 12: Agent Architectures & SDK

> **Fall 2026:** no Week 12 lecture or quiz (Fall Break). This content was merged into Weeks 13–14; these readings stay here as reference.

### 📚 Required

**Anthropic Research & Documentation**
| Resource | Description | URL |
|----------|-------------|-----|
| Building Effective Agents | Anthropic's guide to the 6 agent patterns | https://www.anthropic.com/engineering/building-effective-agents |
| Claude Agent SDK Overview | Official SDK documentation | https://platform.claude.com/docs/en/agent-sdk/overview |
| Claude Agent SDK — Quick Start | Getting started with the Agent SDK | https://platform.claude.com/docs/en/agent-sdk/quickstart |
| Tool Use (Function Calling) | How agents use tools | https://platform.claude.com/docs/en/build-with-claude/tool-use/overview |
| Claude Agent SDK — Permissions | allowed_tools vs. disallowed_tools, permission modes | https://code.claude.com/docs/en/agent-sdk/permissions |
| Claude Agent SDK — Hooks | PreToolUse / PostToolUse: block, log, or transform tool calls | https://code.claude.com/docs/en/agent-sdk/hooks |

### 📖 Recommended

| Resource | Description | URL |
|----------|-------------|-----|
| Building a C Compiler with Parallel Claudes | 16 agents, 100K lines, file-locking coordination | https://www.anthropic.com/engineering/building-c-compiler |
| How We Built Our Multi-Agent Research System | Orchestrator-worker pattern, 90% time reduction | https://www.anthropic.com/engineering/multi-agent-research-system |
| Writing Effective Tools for Agents | Tool design principles for agents | https://www.anthropic.com/engineering/writing-tools-for-agents |
| Code Execution with MCP | 98.7% token reduction via code-based tool calls | https://www.anthropic.com/engineering/code-execution-with-mcp |
| Anthropic Courses — Tool Use | Interactive tutorial on tool use | https://github.com/anthropics/courses |
| Claude Agent SDK Demos | Example agents (code reviewer, bug fixer, etc.) | https://github.com/anthropics/claude-agent-sdk-demos |
| Prompt Chaining Guide | Sequential processing patterns | https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/chain-prompts |

#### 📄 Reference

**Anthropic Research (Understanding Claude)**
| Paper | URL |
|-------|-----|
| Mapping the Mind of a Large Language Model | https://www.anthropic.com/research/mapping-mind-language-model |
| Tracing the Thoughts of a Large Language Model | https://www.anthropic.com/research/tracing-thoughts-language-model |
| Constitutional AI | https://www.anthropic.com/research/constitutional-ai-harmlessness-from-ai-feedback |

---

## Week 13: Agent Authority: AI Security & Code Quality

> **Fall 2026 change:** Week 12 (Agent Architectures & SDK) ran into Fall Break and was merged into Weeks 13–14. Week 13 now centers on agents acting with authority: prompt injection, excessive agency, the auto-mode classifier, and agents that approve code. The Week 13 quiz is post-class: these readings and the lecture are both fair game.

### 📚 Required

**Risks: prompt injection & excessive agency**
| Resource | Description | URL |
|----------|-------------|-----|
| OWASP Top 10 for LLM Applications 2026 | The 2026 list (Excessive Agency is now LLM03) | https://genai.owasp.org/home/resources/owasp-genai-llm-top-10-2026/ |
| OWASP Top 10 for Agentic Applications | Launch post for the agentic-AI risk list (Dec 2025) | https://genai.owasp.org/2025/12/09/owasp-top-10-for-agentic-applications-the-benchmark-for-agentic-security-in-the-age-of-autonomous-ai |
| OpenClaw: AI Supply Chain Risk (Unit 42) | Malicious skills in an always-on agent's marketplace | https://unit42.paloaltonetworks.com/openclaw-ai-supply-chain-risk/ |

**Defenses: the classifier and agents that approve code**
| Resource | Description | URL |
|----------|-------------|-----|
| Claude Code Auto Mode | How the transcript classifier decides what to allow | https://www.anthropic.com/engineering/claude-code-auto-mode |
| Red-Teaming Auto Mode | What the classifier misses, and why | https://alignment.anthropic.com/2026/red-teaming-auto-mode/ |
| Claude Ship (docs) | PR Steward, Approvals and Code Review: agents that fix, approve and merge PRs | https://code.claude.com/docs/en/claude-ship |
| Claude Approvals (docs) | The `.claude/approvals.yml` policy file | https://code.claude.com/docs/en/approvals |

**The data**
| Resource | Description | URL |
|----------|-------------|-----|
| Veracode 2026 GenAI Code Security Report | Pass rate rose from 56% to 62% | https://veracode.com/press-release/veracode-finds-first-meaningful-gain-in-ai-code-security-since-2025-as-average-pass-rate-hits-62 |

### 📖 Recommended

| Resource | Description | URL |
|----------|-------------|-----|
| Compaction summaries as user messages (preprint, not peer reviewed) | Why an agent's own summary can pass as the user's words | https://arxiv.org/abs/2611.32194 |
| Mitigating Prompt Injection (Anthropic) | How Anthropic defends browser and computer-use agents | https://www.anthropic.com/research/prompt-injection-defenses |
| PR Steward security | What an agent that fixes your PRs can and cannot do | https://code.claude.com/docs/en/pr-steward-security |
| OpenClaw exposed instances (Censys) | Internet scan of exposed OpenClaw gateways | https://censys.com/?p=3946 |
| OpenSSF AI Code Security Guide | Security-focused rules for AI coding assistants | https://best.openssf.org/Security-Focused-Guide-for-AI-Code-Assistant-Instructions |
| Slopsquatting (Socket) | Hallucinated package names as a supply-chain risk | https://socket.dev/glossary/slopsquatting.md |
| Demystifying Evals for AI Agents | Grader types, pass@k vs pass^k | https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents |

#### 📄 Reference

| Resource | URL |
|----------|-----|
| OWASP Top 10 (web) | https://owasp.org/www-project-top-ten/ |
| Package hallucinations (USENIX Security 2025) | https://www.usenix.org/conference/usenixsecurity25/presentation/spracklen |
| Cybersecurity Risks of AI-Generated Code (Georgetown CSET) | https://cset.georgetown.edu/publication/cybersecurity-risks-of-ai-generated-code/ |

---

## Week 14: Production & Course Synthesis

### 📚 Required

**Production Deployment & Monitoring**
| Resource | Description | URL |
|----------|-------------|-----|
| Prompt Caching | How prompt caching works and when to use it | https://platform.claude.com/docs/en/build-with-claude/prompt-caching |
| Vercel Deployment Docs | Production deployment | https://vercel.com/docs |
| GitHub Actions Documentation | CI/CD pipeline reference | https://docs.github.com/en/actions |

**Long-Running Agents & Harness Design**
| Resource | Description | URL |
|----------|-------------|-----|
| Harness Design for Long-Running Apps | Planner/Generator/Evaluator architecture, cost tradeoffs | https://www.anthropic.com/engineering/harness-design-long-running-apps |
| Effective Harnesses for Long-Running Agents | Feature lists, incremental progress, one-feature-per-session | https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents |

### 📖 Recommended

| Resource | Description | URL |
|----------|-------------|-----|
| Beyond Permission Prompts: Claude Code Sandboxing | Filesystem and network isolation for production | https://www.anthropic.com/engineering/claude-code-sandboxing |
| Contextual Retrieval | RAG techniques for domain-specific applications | https://www.anthropic.com/engineering/contextual-retrieval |
| How AI Is Transforming Work at Anthropic | AI impact on software development workflows | https://www.anthropic.com/research/how-ai-is-transforming-work-at-anthropic |

---

## General Resources (All Semester)

### Official Documentation

| Tool | URL |
|------|-----|
| Anthropic Claude Docs | https://docs.anthropic.com |
| Antigravity Docs | https://antigravity.google/docs/get-started |
| GitHub Copilot Guide | https://docs.github.com/copilot |
| Next.js Documentation | https://nextjs.org/docs |
| React Documentation | https://react.dev |
| Node.js Documentation | https://nodejs.org/docs |

### Anthropic Courses Repository

| Course | Description |
|--------|-------------|
| Main Repository | https://github.com/anthropics/courses |
| Prompt Engineering Tutorial | https://github.com/anthropics/prompt-eng-interactive-tutorial |

### Learning Platforms

| Platform | URL |
|----------|-----|
| Karpathy Neural Networks: Zero to Hero | https://karpathy.ai/zero-to-hero.html |
| 3Blue1Brown Neural Networks Series | https://www.3blue1brown.com/topics/neural-networks |
| Jay Alammar's Blog | https://jalammar.github.io/ |
| Google Machine Learning Crash Course | https://developers.google.com/machine-learning/crash-course |

### Research & Papers

| Topic | URL |
|-------|-----|
| Attention Is All You Need (Original Transformer Paper) | https://arxiv.org/abs/1706.03762 |
| Anthropic Research Page | https://www.anthropic.com/research |
| Harvard NLP Annotated Transformer | http://nlp.seas.harvard.edu/2018/04/03/attention.html |

---

## Reading Schedule Summary

| Week | Primary Focus | Key Readings |
|------|---------------|--------------|
| 2 | LLM Fundamentals | 3Blue1Brown videos, Jay Alammar guides |
| 3 | Prompt Engineering | Prompting best practices (current models), prompt engineering docs, context windows |
| 4-5 | Claude Web & Artifacts | Artifacts guide, context windows, Projects, Mom Test |
| 6 | IDE-Centric AI Coding | Antigravity rules, Copilot plan mode + repo instructions, VS Code workspace context |
| 7 | Agile/Scrum + Pair Workflow | Scrum Guide, GitHub Projects best practices, milestones, PR linking, Scrum book |
| 8 | Advanced IDE AI Features | P2 from Zero handout, MCP intro + architecture, Antigravity browser docs, debugging guides |
| 9 | Claude Code Foundations | Claude Code docs, Skilljar (Intro, Setup, Context), CLAUDE.md, context management |
| 10 | Claude Code Workflows & Dev Practices | Skilljar (Custom Commands, GitHub), spec-driven development (best-practices, harness design, Böckeler), TDD frameworks, GitHub Actions, CI/CD |
| 11 | Claude Code Extensibility | Skilljar (MCP, Hooks, SDK), Skills, Hooks, MCP, Sub-agents, Worktrees, Plugins, Willison on hallucinated code |
| 12 | Agent Architectures & SDK (merged into W13–W14) | Building Effective Agents, Agent SDK docs, tool use, multi-agent patterns |
| 13 | Agent Authority: AI Security & Code Quality | OWASP LLM + Agentic Top 10, OpenClaw, auto mode + red-teaming, Claude Ship/Approvals, Veracode 2026 |
| 14 | Production & Course Synthesis | Prompt caching, deployment, harness design, RAG, long-running agents |

---

## Notes on Resource Quality

### Tier 1: Primary Sources (Most Reliable)
- Official documentation (Anthropic, Antigravity, GitHub)
- Peer-reviewed papers (arXiv, ACL, USENIX)
- Educational content from recognized experts (Karpathy, 3Blue1Brown)

### Tier 2: High-Quality Secondary Sources
- Jay Alammar's illustrated guides (widely cited in academia)
- Industry reports (Georgetown CSET, OpenSSF)
- Official company blogs (Google Research, Anthropic)

### Tier 3: Supplementary Resources
- Tutorial sites (DataCamp, tutorials)
- Community resources (GitHub repos, Medium articles)
- Tool-specific documentation

**Always verify information from Tier 3 sources against Tier 1 sources.**

---

*This document is maintained as part of the CS 6983 course materials. Report broken links to jguerra@northeastern.edu*
