# CS 6983: Vibe Coding - Project Memory & Course Plan
## Complete Context for AI-Assisted Software Engineering Course

**Last Updated:** January 8, 2025  
**Course Start:** Fall 2026  
**Status:** Planning Phase - Course Design Complete

---

## 1. COURSE IDENTITY

### Basic Information
- **Course Code:** CS 6983: Special Topics in AI
- **Course Title:** Vibe Coding - AI-Assisted Software Engineering
- **Level:** Graduate (Master's)
- **Institution:** Northeastern University, Khoury College of Computer Sciences
- **Campus:** Oakland, California
- **Semester:** Fall 2026 (term: Sep 9 – Dec 13, 2026; Finals Dec 14–20)
- **Sections:** Oakland/Online (hybrid: in-person + live remote across the NEU network) — Tue & Fri 10:35 AM–12:15 PM PT; San Jose (in person) — Wed 1:00–4:20 PM PT
- **Slack workspaces:** Oakland/Hybrid → `aicodingneu` (aicodingneu.slack.com); San Jose → `aicodingneusj` (aicodingneusj.slack.com)
- **Canvas courses:** one per section — **`270068`** *Fall 2026 AI Coding Oak/Hybrid* (`CS6983.MERGED`) and **`270077`** *Fall2026 AI Coding San Jose* (`CS6983.24548.202710`). ⚠️ Always pass `course_id` explicitly; the legacy `246270` is the **Spring 2026** course and has student submissions.
- **Location:** _rooms TBD (confirm with registrar)_
- **Prerequisites:** CS 5010 (min D) or CS 5004 (min C)
- **Instructor:** John Alexis Guerra Gomez
- **Email:** jguerra@northeastern.edu
- **Office Hours:** By appointment via Slack

### Course Mission
Train master's level CS students to become Silicon Valley-ready software engineers in the age of AI, mastering AI-assisted development tools while maintaining professional engineering standards.

### Unique Value Proposition
- **Only** graduate course teaching professional AI-assisted development workflows
- **Balances** AI speed with engineering quality (TDD, CI/CD, evals)
- **Portfolio-focused** - 3 production-ready applications
- **Validates fundamentals** - Weekly quizzes ensure understanding
- **Cutting-edge** - Covers parallel agentic programming, evals, advanced prompting

### Marketing Resources
- **Promotional Video:** https://www.youtube.com/shorts/GmMXaRY0Z-I
- **Target Audience:** Master's CS students seeking modern, practical development skills
- **Positioning:** "How software gets built in 2026" not theoretical CS

---

## 2. COURSE STRUCTURE & ASSESSMENT

### Assessment Breakdown
| Component | Weight | Details |
|-----------|--------|---------|
| **Participation** | 15% | 7% pre-class questions + 8% lottery points |
| **Weekly Quizzes** | 10% | Concept quizzes on Canvas (2 lowest dropped) |
| **Homeworks** | 25% | 5 scaffolding assignments (5% each) |
| **Projects** | 50% | P1: 13% (individual), P2: 18% (pairs), P3: 19% (pairs) |
| **TOTAL** | 100% | |

### Participation Details (15%)
- **Pre-class Questions (7%):** Submit question + answer 2 peers before each class
  - 2 pts: Original, insightful question
  - 1 pt: Good question but duplicate
  - 0 pts: Low-effort question
  - Max 4 points per class (2 for question, 2 for answers)

- **Lottery (8%):** Random cold-calling in class
  - -1 pt: Absent or not paying attention
  - 0 pts: Wrong answer
  - 1 pt: Correct answer
  - 2 pts: Exceptional answer
  - Graded against class median (can go negative or above 100%)

- **Weekly Concept Checks:** Auto-graded Canvas quizzes
  - 5-10 questions, 10 minutes
  - Open 48 hours after lecture
  - Can take twice (higher score counts)
  - 13 total (Weeks 2–14; no quiz in Week 1), drop lowest 2
  - Average of best 12 contributes to participation

### Grade Scale
- A: 93-100
- A-: 90-92
- B+: 86-89
- B: 82-85
- B-: 77-81
- C+: 73-76
- C: 69-72
- C-: 65-68
- F: 0-64

### Late Policy
- **Homeworks:** 10% off per day (max 3 days)
- **Projects:** 5% off per day (max 5 days)
- **Weekly quizzes:** Cannot be made up (2 lowest dropped)
- **Extensions:** Available with 48-hour notice and valid reason

---

## 3. WEEKLY SCHEDULE (14 Weeks + Finals)

| Week | Module | Topics | Deliverables | Project Status |
|------|--------|--------|--------------|----------------|
| **1** | **Foundations** | • Course intro & portfolio planning<br>• Mom Test introduction<br>• Design Thinking basics<br>• **LLM Fundamentals (2 hours)**<br>&nbsp;&nbsp;- Transformers, tokens, context windows<br>&nbsp;&nbsp;- Hallucinations, temperature<br>&nbsp;&nbsp;- Model comparison (GPT/Claude/Gemini) | Weekly Quiz 1<br>Pre-class questions | **P1:** Ideation<br>Problem identification |
| **2** | **Harness 1** | • Claude Web & Projects<br>• Artifacts & conversational coding<br>• Architecture planning with AI<br>• Requirements gathering workshop<br>• User story writing | Weekly Quiz 2 | **P1:** User research<br>PRD & user stories |
| **3** | **Prompt Engineering** | • Effective prompt structure<br>• Few-shot learning<br>• System vs user prompts<br>• Iteration strategies<br>• Hands-on workshop | Weekly Quiz 3 | **P1:** Architecture<br>Begin prototyping |
| **4** | **User Research & Prototyping** | • Mom Test & Design Thinking workshop<br>• Claude Web Artifacts for rapid prototyping<br>• User story writing<br>• PRD refinement | Weekly Quiz 4 | **P1:** User research complete<br>Prototyping |
| **5** | **Harness 2 (Part 1)** | • Antigravity installation & setup<br>• Tab autocomplete<br>• Inline chat (Cmd+K)<br>• @ context references<br>• Basic AGENTS.md rules file<br>• **TDD Introduction** | **HW1 DUE (Mon Oct 5):** Prompt Pairs<br>**HW2 DUE:** Mom Test<br>Weekly Quiz 5 | **P1:** Sprint 1<br>Implementation begins |
| **6** | **IDE-Centric AI Coding** | • **PROJECT 1 DUE**<br>• How IDE AI tools work (architecture pipeline, context collection, indexing)<br>• Code suggestions & tab completion<br>• Inline edit (Cmd+K) & chat panel<br>• Modes: Ask / Write / Agent / Plan<br>• Rules files (AGENTS.md, CLAUDE.md, tool-specific rules)<br>• @ context references<br>• Tool comparison (Antigravity vs Copilot vs Cursor)<br>• **P2 pair formation, Canvas groups** | **PROJECT 1 DUE** 🎯<br>Weekly Quiz 6 | **P1:** Final<br>**P2:** Starts, Form pairs |
| **7** | **Agile/Scrum + Pair Workflow** | • Agile/Scrum crash course (roles, sprint cycle, ceremonies)<br>• GitHub as scrumboard (Issues, Projects board, labels, milestones)<br>• PRD → sprint backlog (revisiting Weeks 3-4)<br>• Branch-per-issue workflow & code review<br>• Pair workflow (scrum for two, design thinking → backlog)<br>• Partner code review workflow<br>• Async standups for pairs | Weekly Quiz 7 | **P2:** Sprint 1 |
| **8** | **Advanced IDE AI Features** | • Agent memory & persistent context<br>• MCP servers (connecting AI to external tools)<br>• Browser mode<br>• Mockup-to-code<br>• Debugging with AI<br>• Shared rules files for pairs<br>• P2 sprint workflow | **HW3 DUE:** Context<br>Weekly Quiz 8 | **P2:** Sprint 2 |
| **9** | **Claude Code Foundations** | • How Claude Code works (agentic loop, built-in tools: Read, Edit, Bash, Glob, Grep, WebFetch)<br>• Installation & setup (CLI, VS Code, Desktop)<br>• CLAUDE.md deep dive (@imports, hierarchy, auto-memory, `/init`)<br>• Tool use system & permission model (allowlists, sandboxing)<br>• Context management (`/clear`, `/compact`, checkpoints, `--continue`, `--resume`)<br>• Thinking & planning modes (Plan mode, `Ctrl+G`, extended thinking)<br>• **P3 pair formation** | Weekly Quiz 9 | **P2:** Final<br>**P3:** Pair formation & Start |
| **10** | **Claude Code Workflows & Dev Practices** | • **Spec-driven development** (interview → SPEC.md → plan; spec-first/anchored/as-source; Spec Kit)<br>• Explore → Plan → Implement → Commit workflow<br>• TDD with Claude Code (write failing tests → AI implements → refactor)<br>• Git & GitHub integration (commits, branches, PRs through CC)<br>• CI/CD via Claude Code & GitHub Actions (`claude -p` for PR review)<br>• Visual debugging (screenshots, Chrome extension)<br>• Non-interactive mode & scripting (`claude -p`, JSON output, fan-out patterns) | **PROJECT 2 DUE (Thu Nov 12)** 🎯<br>**HW4 DUE:** CC Workflow & TDD<br>Weekly Quiz 10 | **P3:** Sprint 1 |
| **11** | **Claude Code Extensibility** | • Skills & custom commands (`.claude/skills/`, slash commands)<br>• Hooks (PreToolUse, PostToolUse, Stop — deterministic vs advisory)<br>• MCP servers (Model Context Protocol, `claude mcp add`, databases, Figma, Playwright)<br>• Custom sub-agents (`.claude/agents/`, isolated context, specialized reviewers)<br>• Plugins & plugin marketplace<br>• Parallel sessions & agent teams (writer/reviewer pattern) | Weekly Quiz 11 | **P3:** Sprint 2 |
| **12** | **~~Agent Architectures & SDK~~ (merged into W13–W14, Fall Break)** | • Agent fundamentals (agent vs workflow, augmented LLM)<br>• Anthropic's 6 agent patterns:<br>&nbsp;&nbsp;- Prompt Chaining, Routing, Parallelization<br>&nbsp;&nbsp;- Orchestrator-Workers, Evaluator-Optimizer, Autonomous<br>• Claude Agent SDK (Python/TypeScript, `query()`, hooks, sessions)<br>• Multi-agent coordination & message passing<br>• Real-world agent examples (parallel Claudes building a C compiler) | **HW5 DUE:** Skill + MCP<br>No quiz | **P3:** Sprint 3 |
| **13** | **Agent Authority: AI Security & Code Quality** | • OWASP LLM Top 10 2026 + Agentic Top 10<br>• Slopsquatting<br>• OpenClaw/ClawHub supply-chain case<br>• Auto mode's transcript classifier & red-teaming<br>• Agents that approve code (Claude Ship: Code Review, PR Steward, Approvals, `/ship`)<br>• Veracode 2026 data, security gates in CI<br>• Ethics | Weekly Quiz 13 (post-class) | **P3:** Sprint 4 |
| **14** | **Production & Course Synthesis** | • Production deployment (CI/CD, Vercel)<br>• Monitoring & observability (Sentry, structured logging)<br>• Cost optimization (prompt caching, model routing)<br>• RAG patterns for codebases<br>• Future of AI engineering<br>• Demo preparation workshop<br>• Meta-reflection & course synthesis | **P3 PROPOSAL DUE (Tue Dec 8)**<br>Weekly Quiz 14 | **P3:** Deploy & polish |
| **Finals** | **Finals Week** | • **PROJECT 3 DUE (Tue Dec 15, 2026)**<br>• Optional async demo video submissions | **PROJECT 3 DUE** 🎯 | **P3:** Final |

---

## 4. THE THREE HARNESSES

### Harness 1: Claude Web Interface (Weeks 4-5)
**Best for:** Architecture planning, learning, complex problem-solving, brainstorming

**Skills Covered:**
- Using Claude Projects for context management (Project files load into each chat's context until the Project nears the limit, then Claude switches to retrieval/RAG; long chats get their oldest turns dropped or summarized, not only FIFO — per Anthropic's Help Center, 2026-09-25)
- Creating artifacts for prototyping
- Conversational iteration
- Architecture discussions
- Understanding limitations

**Lab Exercise:** Build a simple feature entirely through Claude Web

**When to Use:**
- Planning system architecture
- Learning new concepts
- Debugging complex logic
- Brainstorming solutions
- Creating documentation

---

### Harness 2: Antigravity IDE (Weeks 6-8 intro, 8-11 daily use)
**Best for:** Professional development, production code, daily coding workflow

**Skills Covered:**
- IDE AI architecture (context collection, indexing, embeddings)
- Tab autocomplete & partial accept
- Inline edit (Cmd+K) & chat panel
- Modes: Ask / Write / Agent / Plan
- Rules files (AGENTS.md, CLAUDE.md, .cursor/rules, copilot-instructions.md)
- @ context references (@file, @folder, @docs, @codebase, @web)
- Context hierarchy (rules > refs > file > tabs > index)
- Agent memory & persistent project knowledge
- MCP servers (connecting AI to external tools & data)
- Browser mode (AI interacts with running app)
- Mockup-to-code workflow
- Composer for multi-file changes
- Diff review and acceptance

**Lab Exercise:** Contribute to existing codebase using Antigravity

**When to Use:**
- Daily development work
- Implementing features
- Refactoring code
- Writing tests
- Working with large codebases

---

### Harness 3: Claude Code / Terminal AI (Weeks 9+)
**Best for:** Automation, multi-file refactoring, DevOps, complex migrations

**Skills Covered:**
- Terminal-based workflows
- Autonomous multi-file changes
- Setting agent boundaries
- Monitoring autonomous actions
- Script automation
- When agents vs. interactive tools

**Lab Exercise:** Use Claude Code to refactor a legacy codebase

**When to Use:**
- Large-scale refactoring
- DevOps automation
- Database migrations
- Setting up CI/CD
- Infrastructure as code

---

## 5. PROJECTS (50% of Grade)

### Project 1: Personal Utility App — Claude Web Artifact (13%) - Due Week 6

**Objective:** Master the Claude Web harness by building a real solution as an artifact

**Team Structure:** Individual project (1 student). P2 and P3 are pair projects.

**Requirements:**
- **Approval:**
  - Project idea must be approved by professor on #projects Slack channel **at least one week before deadline**

- **Functional:**
  - Solves validated real problem (Mom Test)
  - 5+ user stories with CRUD operations
  - Data persistence (localStorage or browser storage)
  - Responsive design (mobile + desktop)

- **Technical:**
  - Claude Web artifact implementation (React-based)
  - JavaScript/TypeScript
  - All functionality contained within the artifact
  - No external deployment required—artifact link is the deliverable

- **Documentation:**
  - Complete chat history showing development process
  - Problem statement with validation evidence
  - User stories with acceptance criteria
  - 5-minute demo video
  - 500-word reflection

**Deliverables:**
Students must submit a **single PDF/document** containing:
1. Artifact Link (shareable, accessible to graders)
2. Chat History (all prompts and responses)
3. Problem Statement
4. User Stories (5+ with acceptance criteria)
5. Reflection (500 words)
6. Demo Video Link (5-minute YouTube/Loom)

**Rubric (150 points):**
- Functionality: 50 pts (problem validated, user stories implemented, persistence, responsive)
- Technical Quality: 30 pts (code organization, no errors, UI/UX)
- AI Usage & Chat History: 35 pts (progression, prompting, debugging)
- Documentation: 25 pts (problem statement, user stories, reflection)
- Process: 10 pts (iteration evidence, thoughtful development)

---

### Project 2: Full-Stack Application (18%) - Due Week 9

**Objective:** Build a full-stack app as a pair, applying the IDE harness with professional practices (TDD, CI/CD, Agile)

**Team Structure:**
- P2 is a **pair project** (2 students)
- Form pairs in Week 6, create Canvas group by end of Week 6
- One submission per pair via Canvas group
- Both partners must have meaningful commits
- Grades may be adjusted individually for unbalanced contributions

**Requirements:**
- **Functional:**
  - Complete full-stack (frontend + backend + database)
  - User authentication (JWT or OAuth)
  - 3+ distinct features/roles
  - Real-time updates OR complex state management
  - Public API with documentation
  - Professional UI/UX

- **Technical:**
  - Primary harness: AI IDE (Antigravity), guided by the shared rules file (HW3)
  - Tech stack:
    - Frontend: React/Next.js + TailwindCSS
    - Backend: Node.js/Express OR Next.js API routes
    - Database: PostgreSQL or MongoDB
    - Auth: JWT or OAuth
  - **Test-Driven Development:**
    - TDD workflow (red-green-refactor): failing tests committed before implementation
    - Unit + Integration + E2E tests (Playwright/Cypress)
  - **Advanced CI/CD:**
    - Multi-stage pipeline
    - Deploy previews for PRs
    - Tests run on every PR
    - Security scanning in CI
    - Automated deployment
    - Environment management

- **Pair Requirements:**
  - Shared GitHub repo (both partners push access)
  - Shared rules file maintained by both partners
  - Branch-per-issue workflow, PRs reviewed by partner
  - Minimum 5 PR reviews per partner (visible in GitHub)
  - Both partners must have substantial commit history

- **Agile Process:**
  - 2+ documented sprints
  - Sprint planning done jointly (both partners)
  - Partner standups (at least 3 per sprint from each partner)
  - Sprint retrospectives including partner feedback
  - User stories with acceptance criteria
  - Task estimation

- **Documentation:**
  - Comprehensive README
  - API documentation (OpenAPI/Swagger)
  - Architecture diagram
  - Database schema diagram
  - Setup/deployment guide
  - Sprint retrospectives
  - 10-minute demo video
  - Partner contribution log
  - Individual 300-word reflection from each partner (separate submissions)

**Deliverables:**
1. GitHub repository (with visible commit history from both partners)
2. Deployed app (production URL)
3. Complete documentation package
4. Demo video
5. Individual reflections (one per partner, submitted separately)

**Rubric (200 points):**
- Functionality: 45 pts
- Technical Excellence: 60 pts
- AI Mastery: 30 pts
- CI/CD & DevOps: 30 pts
- Agile Process: 20 pts
- Documentation: 15 pts

---

### Project 3: Production Application with Claude Code Mastery (19%) - Due Tue Dec 15, 2026 (finals week)

**Objective:** Build production-grade deployed application demonstrating mastery of Claude Code extensibility (W10-W14)

**Team Structure:** Pair project (2 students), pairs form in Week 9. Individual grades may be adjusted up to ±10% based on contribution balance. If commit history or PR reviews show significantly unbalanced work, the less-contributing partner's grade may be reduced.

**Requirements:**
- **Functional:**
  - Production-ready application solving a real problem
  - 2+ user roles or distinct feature areas
  - Portfolio/interview-worthy quality
  - Deployed and accessible via public URL

- **Technical — Claude Code Mastery (core):**
  - **CLAUDE.md & Memory (W10):** Comprehensive CLAUDE.md with @imports, auto-memory, evolution in git
  - **Skills (W12):** 2+ custom skills in `.claude/skills/`, iterated v1→v2
  - **Hooks (W12):** 2+ hooks for quality enforcement (PreToolUse/PostToolUse/Stop)
  - **MCP Servers (W12):** 1+ MCP server integrated, shared via `.mcp.json`
  - **Agents (W12-W13):** Sub-agents OR agent teams OR Agent SDK feature (student's choice)
  - **Parallel Development (W12):** Worktree usage for parallel features
  - **Writer/Reviewer + C.L.E.A.R. (W12):** Applied on 2+ PRs with AI disclosure

- **Technical — Engineering:**
  - **Architecture:** Next.js + database + Vercel deployment
  - **TDD (W11):** Red-green-refactor for 3+ features, 70%+ coverage, unit + integration + E2E
  - **CI/CD (W14):** GitHub Actions — lint, typecheck, tests, E2E, security, AI review, preview, prod deploy
  - **Security (W13):** 4+ gates from 8-gate pipeline, OWASP in CLAUDE.md

- **Pair Process:**
  - 2+ sprints documented (planning + retrospective each)
  - Branch-per-issue workflow, async standups (3+/sprint/partner)
  - C.L.E.A.R. framework in PR reviews

**Deliverables:**
1. GitHub repository with full `.claude/` configuration
2. Deployed application (Vercel production URL)
3. CI/CD pipeline (GitHub Actions, all stages passing)
4. Technical blog post (published on Medium, dev.to, or similar)
6. Screencast video (5-10 min, app + Claude Code workflow)
7. Live demo (8-10 min on Demo Day)
8. Individual reflections (500 words/partner)
9. Showcase submission via Google Form

**Rubric (200 points):**
- Application Quality: 40 pts
- Claude Code Mastery: 55 pts (skills, hooks, MCP, agents, CLAUDE.md, worktrees, C.L.E.A.R.)
- Testing & TDD: 30 pts
- CI/CD & Production: 35 pts
- Pair Process: 25 pts
- Documentation & Demo: 15 pts

**Bonus:** Property-based testing (+3), mutation testing (+3), Agent SDK feature (+4)

**Note:** Individual grades may be adjusted up to ±10% based on contribution balance. If commit history or PR reviews show significantly unbalanced work, the less-contributing partner's grade may be reduced.

---

## 6. HOMEWORK ASSIGNMENTS (25% of Grade)

### HW1: Prompt Pairs, Proven (Week 5 — due Mon Oct 5) - 5%

**Full spec:** `course/assignments/hw1-prompt-engineering.md` (redesigned Sep 29, 2026; replaces the "Prompt Engineering Battle")

**Objective:** Show, with evidence, that a prompt change actually helps on current models — test-first thinking that sets up HW4 (TDD) and the W10/W13 evals material.

**Tool:** Claude web, regular chats (not incognito), memory paused, same model/plan/extended-thinking setting for all runs.

**Task:** 3 bad/better prompt pairs, one per task type (Generate / Extract / Critique), student-chosen, ideally from P1. Per pair: realistic bad prompt → 4–6 item pass/fail checklist written *before* running (≥ half test correctness/judgment; Critique uses planted defects) → better prompt + cited principle → prediction → 3 fresh runs each with shared links → per-item scores → error analysis → verdict (gap < 1 item = no clear difference).

**Myth test:** in one pair, add one classic technique ("think step by step", "double-check", CRITICAL/MUST emphasis, persona) to the better prompt and run 3 more times; honest null results earn full credit.

**Deliverables:** one PDF/Markdown doc — setup, 3 pairs, myth test, ~300-word reflection citing own numbers, personal prompt template.

**Rubric (40 points):** pairs 3 × 10 (bad prompt 1, better + why 2, checklist 2, evidence 2, error analysis + verdict 3), myth test 4, reflection 3, template 3. TAs spot-check links for one random pair.

---

### HW2: Mom Test Interviews + User Stories (Week 5) - 5%

**Objective:** Learn to validate ideas through proper user research

**Tasks:**
1. Identify personal problem worth solving (for Project 1)
2. Conduct 3 "Mom Test" interviews with potential users
3. Write interview summaries (anonymized)
4. Create 5-8 user stories based on findings
5. Prioritize using MoSCoW method
6. Write initial PRD (1-2 pages)

**Deliverables:**
- Interview notes document
- User stories (proper format)
- Prioritization with justification
- PRD draft

**Rubric (40 points):**
- Interview quality: 40%
- User stories: 30%
- PRD quality: 20%
- Reflection: 10%

---

### HW3: Context Engineering — Rules & Process for Your P2 Project (Week 8) - 5%

**Objective:** Set up your P2 project for AI-assisted development by creating effective rules files and an Agile workflow. Bridge PRD/mockups (Claude Web) to IDE-centric development.

**Prerequisites:** PRD with user stories, mockup/prototype, P2 repo on GitHub

**Tasks:**
1. **Set up Scrum on GitHub (25%):**
   - Create GitHub Project board (Backlog, Sprint Todo, In Progress, In Review, Done)
   - Create milestones for Sprint 1 & Sprint 2
   - Break PRD into 10+ GitHub Issues with acceptance criteria, labels, milestones

2. **Create rules/instructions files (35%):**
   - Project context (stack, architecture, conventions, testing strategy)
   - PRD & design references (mockup descriptions, UI components, user flows)
   - Scrum workflow instructions (branch naming, commit format, PR workflow)
   - Do's and don'ts

3. **Test rules with a real feature (25%):**
   - Pick a Sprint 1 issue
   - Implement WITHOUT rules (fresh chat, no rules file)
   - Implement WITH rules (fresh chat, rules + PRD/mockup references)
   - Compare code quality, design adherence, conventions

4. **Refine and document (15%):**
   - Iterate on rules based on results
   - 1-2 page reflection on bridging PRD-to-code and organizing AI-assisted Agile

**Deliverables:**
- GitHub repository link (with Project board, milestones, issues, rules file)
- Rules file (`AGENTS.md`; older names still accepted; well-commented)
- Before/after comparison (screenshots or code snippets)
- Reflection document (1-2 pages)

**Rubric (40 points):**
- Scrum setup: 25%
- Rules file quality: 35%
- Before/after test: 25%
- Reflection & iteration: 15%

---

### HW4: Claude Code Workflow & TDD (Week 10) - 5%

**Objective:** Demonstrate mastery of the Claude Code development workflow by setting up a project, using the Explore→Plan→Implement→Commit pattern, and doing TDD through Claude Code

**Part 1: Claude Code Project Setup (25%)**
Set up Claude Code for your P3 project:
- Write a comprehensive CLAUDE.md (project context, stack, conventions, do's/don'ts)
- Configure permissions (allowlists or sandboxing)
- Demonstrate `/init` output and iterate on CLAUDE.md based on it
- Show context management strategy (`/clear`, `/compact`, `--continue`)

**Part 2: Spec → Explore → Plan → Implement → Commit (30%)**
Pick a P3 feature you cannot describe in one sentence, then run both loops:
- **Spec:** Run the interview prompt; commit `SPEC.md` **before any implementation commit**; `/clear` and implement from the spec alone
- Spec graded on four criteria: self-contained · names files & interfaces · states out-of-scope · ends with an end-to-end verification step
- **Explore:** Use Glob, Grep, Read to understand existing code
- **Plan:** Use Plan mode to design the approach
- **Implement:** Execute the plan with Claude Code
- **Commit:** Create clean commits with meaningful messages
- Git history must clearly show this workflow and the spec-before-code ordering

**Part 3: TDD with Claude Code (30%)**
Build a P3 feature using strict TDD through Claude Code:
1. Write failing tests first
2. Have Claude Code implement minimum code to pass
3. Refactor
4. Repeat for all acceptance criteria
- Git history must show red-green-refactor commits

**Part 4: Reflection (15%)**
- How does the Explore→Plan→Implement→Commit workflow compare to your previous approach?
- Did writing the spec change what you built, compared to going straight to a plan?
- What context management strategies worked best?
- Annotated Claude Code session log showing your workflow

**Deliverables:**
- P3 repository with CLAUDE.md and permissions config
- `SPEC.md`, committed before the first implementation commit
- Feature code with TDD git history (red-green-refactor commits)
- Annotated Claude Code session log
- Reflection document (1-2 pages)

**Rubric (50 points):**
- CLAUDE.md & project setup: 25%
- Spec→Explore→Plan→Implement→Commit workflow: 30%
- TDD process through Claude Code: 30%
- Reflection & session log: 15%

---

### HW5: Custom Skill + MCP Integration (Week 12) - 5%

**Objective:** Extend Claude Code by building a custom skill for your P3 workflow and connecting an MCP server

**Part 1: Custom Skill (50%)**
Create a custom Claude Code skill (`.claude/skills/`) for your P3 project:
- Define a reusable workflow as a slash command (e.g., `/fix-issue`, `/deploy`, `/add-feature`, `/review`)
- Skill must include clear instructions, constraints, and expected behavior
- Test the skill on at least 2 real tasks
- Iterate on the skill based on results (show v1 → v2 improvement)

**Part 2: MCP Integration (35%)**
Connect at least one MCP server to your Claude Code workflow:
- Choose a relevant server: database MCP, Playwright (browser testing), GitHub, Figma, or another
- Configure with `claude mcp add`
- Demonstrate a complete task that uses the MCP connection
- Document the setup process and what it enables

**Part 3: Retrospective (15%)**
- How did the custom skill change your workflow?
- What tasks became easier with MCP integration?
- What would you build next (hooks, sub-agents, more skills)?

**Deliverables:**
- `.claude/skills/` directory with custom skill (v1 and v2)
- MCP server configuration and usage demonstration
- Screenshots or session logs showing skill and MCP in action
- Retrospective document (1-2 pages)

**Rubric (50 points):**
- Custom skill quality & iteration: 50%
- MCP integration & demonstration: 35%
- Retrospective: 15%

---

## 7. KEY COURSE FEATURES

### LLM Fundamentals Module (Week 1)
**Duration:** 2 hours  
**Critical Foundation:** Understanding before using

**Topics Covered:**
1. **How Transformers Work (High-Level)**
   - Attention mechanism
   - Self-attention
   - Multi-head attention
   - Why transformers revolutionized NLP

2. **Tokens, Context Windows, Temperature**
   - What is a token?
   - Token limits (Claude.ai: 200K on most models, 1M on Sonnet 5 / Opus 5.5; check the vendor's current figures each term)
   - How temperature affects randomness
   - Top-p (nucleus) sampling

3. **Why Hallucinations Occur**
   - Probabilistic text generation
   - Training data limitations
   - Confidence vs. correctness
   - How to detect hallucinations

4. **Model Comparison**
   - GPT-4: Strengths and weaknesses
   - Claude: Strengths and weaknesses
   - Gemini: Strengths and weaknesses
   - When to use which model

5. **When to Trust AI Outputs**
   - Verification strategies
   - Cross-referencing
   - Testing generated code
   - Human-in-the-loop workflows

**Pedagogy:**
- Interactive demonstrations
- Live model comparisons
- Hallucination examples
- Group discussions

---

### Weekly Quizzes (10%)
**Format:** Auto-graded Canvas quizzes covering course concepts
**Frequency:** Weekly (13 total, Weeks 2–14; no quiz in Week 1), drop lowest 2

**Timing (Fall 2026):** Quizzes and the pre-class reading discussions are **due before
the week's first class**, so students arrive having done the reading:
- **Oakland / Hybrid:** Tuesday 10:35 AM PT
- **San Jose:** Wednesday 1:00 PM PT

Each section's Canvas course carries its own due dates. Quizzes and reading discussions
are kept **unpublished until the week they are needed** (as of 2026-09-25: Weeks 2–4 quizzes
and Weeks 2–5 reading discussions published in both sections; the rest released as the term
progresses).

**⚠️ Incident record (2026-09-09):** The Week 2 quiz shipped with the correct answer being
the **longest option in 13 of 14 questions (93%, vs 25% by chance)** — correct answers
averaged 1.59x the length of their distractors, and the correct letter was skewed (D never
correct, B correct 7/14 times). Students noticed and told the instructor: you could score
93% by picking the longest option without knowing any LLM content. Answer shuffling did
**not** help, because the length cue travels with the text regardless of position.

The cause is structural, not carelessness: a correct answer accumulates qualifiers so it is
unambiguously true, while distractors get written quickly and stay short. Every quiz drifts
this way unless checked at the moment it is written — and every quiz written after this fix
still had the defect, because the rules that would have prevented it sat in this
1,600+ line reference file, not at hand when someone was writing a distractor.

**Remediation status (2026-09-25):** `python3 course/verify-quizzes.py` passes Weeks 2, 3 and
4. Week 4 was rewritten (correct answer longest in 0/15, 0.98x; letters A4/B4/C3/D4), reviewed
by the `quiz-adversary` agent, and pushed to both sections. **Weeks 5–12 and 14 still fail**
the length tell (70–100% correct-is-longest) and should be fixed in order before each goes live.

Three lessons from the same session:
- **Canvas drifts from the repo silently.** The Week 4 Q2 and Week 6 Q8 fixes (commit
  `089a86a`) had never been pushed; Week 9/10 Q15 were changed to 2 points directly in Canvas
  while the source said 1. Compare source and Canvas per question before publishing a quiz.
- **A direct question edit does not refresh the quiz total.** Week 10 (both sections) and
  Week 9 (San Jose) still showed 21 points while their questions summed to 22; opening the
  quiz and saving it recalculates the total.
- **Product-behavior claims go stale.** Week 4's deck and quiz taught that Projects don't use
  per-chat context and that old turns drop FIFO; Anthropic's current docs say otherwise. For
  claims about how a tool behaves now, vendor docs outrank the deck.

**Operational reference:** the `quiz-integrity` skill. Instructions live there because they
must load when a quiz is being written, not when this file is being read.

**Purpose:**
- Validate understanding of course concepts
- Encourage consistent engagement with material
- Provide formative feedback
- Assess conceptual knowledge separate from coding projects

**Topics Covered:**
- LLM fundamentals (architecture, tokenization, limitations)
- Prompt engineering techniques
- TDD principles and practices
- CI/CD concepts and workflows
- Evaluation (evals) methodology
- Context engineering
- Agile/Scrum practices
- Security best practices

**Format (as configured in Canvas, Fall 2026):**
- 15 questions / 22 points / 15 minutes (Weeks 5 and 6: 10 questions / 14 points / 10 minutes)
- Due before the week's first class (see Timing above)
- One attempt; one question at a time, no going back; answers shuffled
- Multiple choice only, with per-option feedback

**Scoring:**
- All quizzes equally weighted
- Drop lowest 2 scores
- Total quiz grade = 10% of final grade

---

### Evaluation-Driven Development (Evals)
**Innovation:** Systematic quality measurement for AI code

**Why Evals Matter:**
- AI code quality varies widely
- Need objective measurement
- Professional practice in top companies
- Enables continuous improvement

**Types of Evals:**

1. **Correctness Evals**
   - Does code work as intended?
   - Passes all test cases?
   - Edge cases handled?

2. **Quality Evals**
   - Code maintainability
   - Readability
   - Follows best practices
   - Proper error handling

3. **Semantic Evals**
   - Intent preserved?
   - Business logic correct?
   - User experience maintained?

4. **Performance Evals**
   - Execution speed
   - Memory usage
   - Scalability
   - Load testing

5. **Security Evals**
   - Vulnerability scanning
   - Input validation
   - Authentication/authorization
   - OWASP compliance

**LLM-as-Judge Technique:**
- Use LLM to evaluate AI-generated code
- Structured evaluation criteria
- Quantitative scoring
- Automated feedback

**Golden Dataset:**
- Collection of verified test cases
- Known correct outputs
- Edge cases covered
- Used for benchmarking

**Eval Dashboard:**
- Visual representation of quality metrics
- Trends over time
- Comparison across prompts
- Identifies areas for improvement

**Framework Example:**
```
1. Define metrics → 
2. Create golden dataset → 
3. Run baseline → 
4. Compare variations → 
5. Iterate → 
6. Track over time
```

---

## 8. REQUIRED MATERIALS

### Books (Required)
1. **The Mom Test** by Rob Fitzpatrick
   - ISBN: 978-1492180746
   - Used: Weeks 1-4
   - Focus: Customer validation, requirements gathering

2. **Designing for Growth** by Jeanne Liedtka & Tim Ogilvie
   - ISBN: 978-0231158930
   - Used: Weeks 1-4
   - Focus: Design thinking toolkit

3. **Scrum** by Jeff Sutherland
   - ISBN: 978-0385346450
   - Used: Weeks 7+
   - Focus: Agile methodologies

### Online Documentation (Required)
- Anthropic Claude Documentation: https://docs.anthropic.com
- Antigravity Documentation: https://antigravity.google/docs/get-started
- GitHub Copilot Guide: https://docs.github.com/copilot

### Tools (Required)
**Paid Subscriptions (~$40/month total):**
- Antigravity IDE: ~$20/month
- Claude.ai Pro: $20/month

**Free Tools:**
- GitHub account (Pro for students)
- Node.js 18+ and npm
- Git installed locally

**Recommended Tools:**
- Claude Code (agentic terminal tool)
- Postman or Insomnia (API testing)
- Sentry (error tracking - free tier)
- Vercel / Railway / Render (deployment)
- CodeCov (coverage reporting)

### Technology Stack

**Primary Languages:**
- JavaScript (ES6+)
- TypeScript

**Frontend:**
- React 18+
- Next.js 14+
- TailwindCSS
- shadcn/ui (optional)

**Backend:**
- Node.js 18+
- Express OR Next.js API routes
- RESTful API design

**Databases:**
- PostgreSQL (recommended)
- MongoDB (alternative)
- Prisma ORM

**Authentication:**
- JWT tokens
- OAuth 2.0 (Google, GitHub)

**Testing:**
- Jest or Vitest (unit tests)
- Playwright or Cypress (E2E tests)
- React Testing Library

**CI/CD:**
- GitHub Actions
- Vercel / Railway / Render

**DevOps:**
- Docker (optional)
- GitHub
- Environment variables

---

## 9. COMMUNICATION & RESOURCES

### Primary Channels

**Slack (Main Communication)**

Each section has its **own workspace** — students join the one for their section,
and every announcement must be posted to **both**:

| Section | Workspace | URL |
|---------|-----------|-----|
| Oakland / Hybrid (Tue & Fri) | `aicodingneu` | https://aicodingneu.slack.com |
| San Jose (Wed) | `aicodingneusj` | https://aicodingneusj.slack.com |

Join links are posted in each section's Canvas course.

Channels (same set in both workspaces):
- `#general` - General questions
- `#projects` - Project help and approval (ALL projects need approval)
- `#resources` - Shared tools, articles, prompts
- `#announcements` - Official announcements (TA/Prof only)
- `#random` - Off-topic, memes, community
- `#classchat` - Class discussion topics

**Canvas** (one course per section: `270068` *Fall 2026 AI Coding Oak/Hybrid*, `270077` *Fall2026 AI Coding San Jose*)
- Assignment submissions
- Grades
- Weekly quizzes
- Official course materials

**Office Hours**
- Instructor: **by appointment via Slack** — message the instructor to arrange a time
- TA hours (posted on Slack)

### Support Resources

**Getting Help (Priority Order):**
1. Try debugging yourself (read error messages!)
2. Ask AI for help (document the process)
3. Check documentation
4. Search Slack history
5. Ask peers on Slack
6. Come to office hours
7. Schedule meeting with instructor

**When Stuck:**
- Don't wait until deadline
- Ask early and often
- Share your thought process
- Show what you've tried

**AI Debugging Clinics:**
- Friday drop-in sessions
- Bring your AI-related problems
- Learn from others' issues
- Community troubleshooting

---

## 10. ACADEMIC POLICIES

### Academic Integrity with AI

**This course REQUIRES AI tool use** but with strict rules:

**Must Do:**
- Document all AI tool usage
- Understand all code submitted
- Attribute AI-generated code (>3 lines)

**Cannot Do:**
- Submit code you don't understand
- Copy from other students
- Share project code during semester
- Use previous semester's solutions

**Attribution Format:**
```javascript
// Generated by Claude 3.5 Sonnet with prompt:
// "Create a function that validates email addresses"
// Modified: Added edge case handling for plus addressing
function validateEmail(email) {
  // ... code ...
}
```

**Violations:**
- First offense: Zero on assignment + meeting
- Second offense: F in course + dean's report
- Academic dishonesty report to university

### Accommodations

**Students with Disabilities:**
- Contact Disability Resource Center: (844) 688-6287
- Provide DRC letter early in semester
- Accommodations arranged privately

**Other Accommodations:**
- Medical emergencies
- Religious observances
- University-approved absences
- Family emergencies

Request accommodations 48 hours in advance when possible.

### Title IX

Faculty are mandatory reporters for Title IX. Confidential resources:
- University Health and Counseling Services (UHCS)
- Sexual Violence Resource Center (SVRC)

Report concerns: titleix@northeastern.edu or NUPD (844) 688-6287

### Classroom Environment

**Expected Behavior:**
- Respectful discourse
- Active listening
- Professional conduct
- Constructive feedback
- Intellectual curiosity

**Unacceptable:**
- Harassment
- Discrimination
- Disruptive behavior
- Unprofessional conduct

Repeated violations → grade consequences

---

## 11. COURSE OUTCOMES & CAREER READINESS

### Portfolio Deliverables

By course end, students will have:

**3 Production Apps:**
1. Personal Utility App (deployable, resume-worthy)
2. Full-Stack Application (advanced features)
3. Production Application with Claude Code Mastery (pair project)

**Professional Presence:**
- GitHub profile with quality projects
- Technical blog posts (2+)
- Demo videos (3)
- Comprehensive documentation
- Public APIs with docs

**Artifacts:**
- Detailed project READMEs
- Architecture diagrams
- API documentation
- Deployment guides
- Sprint retrospectives

### Technical Skills

**AI Mastery:**
- Expert Claude Web usage
- Professional Antigravity workflows
- Autonomous agent orchestration
- Advanced prompt engineering
- Context optimization
- Eval-driven development

**Engineering Practices:**
- Test-Driven Development
- CI/CD pipeline design
- Agile/Scrum methodologies
- Code review processes
- Git workflows
- Production deployment

**Full-Stack Development:**
- React/Next.js applications
- Node.js backend services
- Database design & optimization
- RESTful API design
- Authentication/authorization
- State management

**Professional Standards:**
- Code quality & maintainability
- Security best practices
- Performance optimization
- Monitoring & observability
- Documentation
- Team collaboration

### Knowledge Base

**LLM Understanding:**
- How transformers work
- Token limits & context windows
- Temperature & sampling
- Hallucination causes
- Model selection criteria

**Software Engineering:**
- System design basics
- Architecture patterns
- Scalability considerations
- Security principles
- Performance optimization

**Modern Workflows:**
- AI-assisted development
- Automated testing
- Continuous integration
- Deployment strategies
- Production monitoring

### Career Preparation

**Job-Ready Skills:**
- Silicon Valley-relevant tech stack
- AI tool proficiency (hiring requirement)
- Production deployment experience
- Team collaboration
- Professional communication

**Interview Materials:**
- 3 portfolio projects
- GitHub activity
- Technical blog posts
- Demo videos
- System design experience

**Network:**
- Peer connections in AI development
- Instructor relationships
- Industry exposure (guest speakers)
- Northeastern alumni network

**Competitive Advantage:**
- Early adopter of AI tools
- Proven ability to ship
- Portfolio of real applications
- Understanding of AI fundamentals
- Professional practices

---

## 12. PEDAGOGICAL APPROACH

### Learning Philosophy

**Constructivist Approach:**
- Learn by building real projects
- Iterate and improve
- Fail fast, learn faster
- Active experimentation

**Scaffolded Learning:**
- Homeworks build toward projects
- Progressive complexity
- Mastery before advancement
- Support when needed

**Authentic Assessment:**
- Real-world projects
- Production deployments
- Industry practices
- Portfolio-worthy deliverables

### Teaching Methods

**Active Learning:**
- Hands-on coding labs
- Live demonstrations
- Collaborative partner work
- Group discussions
- Code reviews

**Flipped Classroom Elements:**
- Pre-class readings & questions
- In-class labs & workshops
- Office hours for deep dives
- Async resources available

**Formative Assessment:**
- Weekly concept checks
- Pre-class questions
- Lottery (cold calling)
- Homework feedback
- Project check-ins

**Community Building:**
- Slack discussions
- Peer code reviews
- Shared resources
- Collaborative learning
- Demo days

### Cognitive Load Management

**Week 1-6:**
- Foundations & single concepts
- One harness at a time
- Simple projects
- Clear expectations

**Week 7-11:**
- Integration of concepts
- Multiple harnesses
- Moderate complexity
- Increased autonomy

**Week 11-14:**
- Claude Code extensibility (skills, hooks, MCP, sub-agents)
- Agent architectures & Claude Agent SDK
- Emerging AI engineering & production practices
- Team collaboration & independence

**Red Flags Addressed:**
- Week 5-6: Spread TDD + CI/CD across two weeks
- Week 9-11: Progressive Claude Code deep-dive (foundations → workflows → extensibility)
- Week 9: P3 pair formation aligned with Claude Code intro
- Throughout: Weekly quizzes for spaced repetition

---

## 13. INSTRUCTOR NOTES

### First Day Agenda

**Hour 1: Course Overview (50 min)**
- Introductions (10 min)
- Course philosophy (10 min)
- Show promotional video (1 min)
- Review syllabus highlights (15 min)
- Demo: Claude Web quick build (10 min)
- Q&A (4 min)

**Break (10 min)**

**Hour 2: LLM Fundamentals (50 min)**
- How transformers work (15 min)
- Tokens & context windows (10 min)
- Hallucinations & limitations (10 min)
- Model comparison demo (10 min)
- Discussion & Q&A (5 min)

**Homework:** Read Mom Test Ch 1-3, submit first pre-class question

### Weekly Routine

**Before Each Class:**
- Review pre-class questions
- Prepare lottery topics
- Test any live demos
- Update Canvas quiz

**During Class:**
- Address top pre-class questions (10 min)
- New content lecture/demo (40 min)
- Break (10 min)
- Hands-on lab/workshop (40 min)

**After Class:**
- Post quiz to Canvas
- Review/respond on Slack
- Grade lottery participation
- Prepare next week

### Project Approval Process

**Students Must:**
1. Post project idea in #projects
2. Include: problem, users, tech stack, timeline
3. Wait for instructor approval
4. Iterate based on feedback

**Instructor Should:**
- Respond within 24 hours
- Ensure appropriate scope
- Check technical feasibility
- Verify learning objectives met
- Approve or request changes

### Grading Strategy

**Timely Feedback:**
- Homeworks: 1 week turnaround
- Projects: 2 week turnaround
- Pre-class: Same day
- Lottery: Real-time

**Rubrics:**
- All rubrics published with assignment
- Self-assessment encouraged
- Example work shown when possible
- Clear expectations

**Partial Credit:**
- Attempt counts
- Process documented
- Learning demonstrated
- Improvement shown

### Common Student Issues

**Issue:** "I don't understand my AI-generated code"
**Response:** Schedule office hours, review together, explain concepts, may need to redo

**Issue:** "AI won't give me what I want"
**Response:** Show prompt engineering techniques, review context, demonstrate iteration

**Issue:** "Project scope too large"
**Response:** Help scope down, identify MVP, create phases, adjust timeline if needed

**Issue:** "Team conflict"
**Response:** Mediate discussion, refer to team contract, adjust roles if necessary, contribution-balance grade adjustment (±10%)

**Issue:** "Struggling with quiz concepts"
**Response:** Review session, additional resources, office hours, concept explanations

### Teaching Challenges

**AI Tool Evolution:**
- Tools change rapidly
- Stay current with releases
- Update examples as needed
- Flexibility required

**Variable Student Experience:**
- Some never used AI
- Some are power users
- Accommodate both
- Provide resources for all levels

**Balancing Act:**
- Speed vs. Quality
- AI vs. Fundamentals
- Theory vs. Practice
- Individual vs. Team

**Solutions:**
- Clear expectations
- Frequent check-ins
- Flexible support
- Differentiated resources

---

## 14. FUTURE COURSE ITERATIONS

### Feedback Collection

**During Semester:**
- Mid-semester feedback (Week 7-8)
- Weekly informal check-ins
- Office hours conversations
- Slack sentiment

**End of Semester:**
- TRACE evaluations
- Final retrospective
- Exit surveys
- Project showcase feedback

### Potential Improvements

**For Future Offerings:**
- Guest speakers from industry
- Company site visits
- Additional AI harnesses
- Advanced security module
- Performance optimization deep dive
- More real-world case studies

**Curriculum Evolution:**
- Track new AI tools
- Update examples yearly
- Incorporate student feedback
- Add emerging practices
- Adjust project complexity
- Refine homework sequence

### Research Opportunities

**Potential Papers:**
- Pedagogy of AI-assisted learning
- Evaluation of evals effectiveness
- Student outcomes in AI courses
- Best practices for teaching with AI
- Weekly quiz effectiveness analysis

**Data Collection:**
- Project quality metrics
- Time spent on tasks
- AI tool usage patterns
- Student progression
- Learning outcomes

---

## 15. MARKETING & RECRUITMENT

### Target Students

**Ideal Candidates:**
- Master's CS students
- Career switchers to tech
- Working professionals upskilling
- Students interested in startups
- AI-curious developers

**Prerequisites Needed:**
- Programming experience
- Data structures knowledge
- Web development basics
- Git/GitHub familiarity
- Terminal comfort

**Desirable Traits:**
- Curiosity about AI
- Willingness to experiment
- Comfortable with uncertainty
- Self-directed learner
- Career-focused

### Marketing Materials

**Taglines:**
- "Master AI-Assisted Development for Silicon Valley"
- "Build Production Apps with AI • The Right Way"
- "From Prompts to Production: AI-First Software Engineering"
- "Learn to Code with AI • Learn to Code Without AI"

**Key Messages:**
1. Only course teaching professional AI workflows
2. Build 3 portfolio-worthy applications
3. Silicon Valley-ready skills
4. Balanced: AI + Fundamentals
5. Future-proof your career

**Promotional Assets:**
- YouTube video: https://www.youtube.com/shorts/GmMXaRY0Z-I
- 5-slide student presentation
- Course website/landing page
- Social media graphics
- Email templates

**Distribution Channels:**
- Northeastern CS department
- Oakland campus announcements
- CS student Slack/Discord
- LinkedIn posts
- Twitter/X
- Reddit (r/cscareerquestions)
- Hacker News (if appropriate)

### Course Positioning

**Unique Selling Points:**
1. **Inaugural Offering** - Be part of first cohort
2. **Cutting-Edge** - Learn 2026 practices
3. **Portfolio-Focused** - Job-ready deliverables
4. **Comprehensive** - AI + Professional practices
5. **Small Class** - Personalized attention

**Competitive Advantage:**
- No other course teaches this comprehensively
- Industry-relevant immediately
- Professor expertise in both AI and teaching
- Oakland campus location (tech hub)
- Northeastern reputation

---

## 16. RESOURCES & REFERENCES

### Course Development

**Expert Feedback Incorporated:**
- Senior Software Engineer (FAANG, 10+ years)
- CS Professor (20+ years teaching)
- AI Expert & Educator (5+ years)

**Key Improvements Made:**
1. Added LLM Fundamentals (Week 1)
2. Reduced cognitive overload (spread content)
3. Added formative assessments (weekly quizzes)
4. Created detailed project rubrics
5. Added weekly concept quizzes
6. Improved scaffolding (early weeks)
7. Expanded evals methodology

**Research Consulted:**
- Vibe coding industry trends (Y Combinator data)
- AI tool adoption in tech companies
- Pedagogical best practices
- Cognitive load research
- Assessment design theory

### Additional Reading

**For Instructor:**
- "Attention Is All You Need" (Transformer paper)
- Anthropic's prompt engineering guide
- Antigravity best practices documentation
- Research on AI in education
- Agile methodology references

**For Students (Optional):**
- "The Pragmatic Programmer"
- "Clean Code" by Robert Martin
- "Designing Data-Intensive Applications"
- AI tool documentation sites
- Tech blogs (Medium, Dev.to)

### Community Resources

**External Communities:**
- Antigravity Community Discord
- Anthropic Claude community
- r/ChatGPT, r/ClaudeAI
- AI coding Twitter/X
- Local tech meetups

**Course-Specific:**
- Class Slack workspace
- GitHub organization
- Shared Notion/wiki
- Resource library
- Alumni network

### Link Maintenance

All reading URLs (in `course/readings.md`, `website/index.pug`, and Canvas discussion topics) should be periodically verified. External blog posts and documentation pages frequently move or are removed. When a broken link is found, update it in all three locations simultaneously.

---

## 17. VERSION HISTORY

### v1.0 - January 8, 2025
- Initial comprehensive course plan
- 15-week curriculum defined
- 3 projects + 6 homeworks specified
- All rubrics created
- Weekly schedule finalized
- Expert feedback incorporated
- Weekly quizzes (10% of grade) added
- LLM Fundamentals module added
- Reduced from 4 to 3 harnesses
- Lottery changed to 10%
- All materials ready for Fall 2026

### Future Versions
Track changes semester-to-semester:
- Student feedback integration
- Tool updates
- Industry trend shifts
- Pedagogical improvements
- New features/techniques

---

## 18. QUICK REFERENCE

### Important Links
- **Promotional Video:** https://www.youtube.com/shorts/GmMXaRY0Z-I
- **Google Drive Folder:** https://drive.google.com/drive/folders/1RaCcAgGNhPUDfrRt6_U4xdYX-T2C88gh
- **Instructor Email:** jguerra@northeastern.edu
- **Course Code:** CS 6983

### Key Dates (Fall 2026)
- **Week 1:** Course start, LLM Fundamentals
- **Week 5:** HW1 due Mon Oct 5 (Prompt Pairs, Proven); HW2 due (Mom Test)
- **Week 6:** Project 1 due, P2 pairs formed
- **Week 8:** HW3 due (Context Engineering)
- **Week 9:** P3 pair formation
- **Week 10:** Project 2 due (Thu Nov 12), HW4 due (Claude Code Workflow & TDD)
- **Week 12:** HW5 due (Custom Skill + MCP Integration); no lecture (Fall Break, merged into W13–W14)
- **Week 14:** P3 Proposal due (Tue Dec 8)
- **Finals Week (Dec 14–20):** Project 3 due Tue Dec 15

### Assessment Summary
| Component | Weight | Count |
|-----------|--------|-------|
| Participation | 15% | Weekly (pre-class + lottery) |
| Weekly Quizzes | 10% | 13 quizzes (drop lowest 2) |
| Homeworks | 25% | 5 assignments (5% each) |
| Projects | 50% | 3 projects |

### Contact Methods
1. **Slack** - Quick questions, community
2. **Office Hours** - Deep discussions, help
3. **Email** - Formal communications
4. **Canvas** - Submissions, grades

### Course Resource Consistency

**Important:** When making changes to course structure, ensure ALL resources are updated:
- `course/COURSE_MEMORY.md` - Master reference (update first)
- `course/schedule.md` - Weekly schedule overview
- `course/readings.md` - Weekly readings by topic
- `website/timeline.js` - Interactive timeline data
- `website/index.pug` - Website schedule table
- Canvas LMS - Assignment due dates, module structure
- Slides - Lecture content organization

---

## 19. SUCCESS METRICS

### For Students

**By End of Course:**
- 3 portfolio applications (P2 and P3 deployed; P1 as a shareable Claude artifact)
- Professional GitHub profile
- Technical blog posts
- Strong AI tool proficiency
- TDD/CI/CD experience
- Job interview materials

**Key Performance Indicators:**
- P2 and P3 deployed; P1 shared as a working artifact
- TDD evidence in P2 and P3 (P3: 70%+ coverage)
- Strong quiz performance
- Active Slack participation
- Consistent homework completion

### For Course

**Success Indicators:**
- Student satisfaction (TRACE >4.0/5.0)
- Job placement rate
- Portfolio quality
- Student engagement
- Completion rate

**Assessment Data:**
- Average project grades
- Quiz average scores
- Homework completion rate
- Participation levels
- Tool adoption

**Qualitative Feedback:**
- Student testimonials
- Employer feedback
- Alumni success stories
- Industry relevance
- Peer instructor interest

---

## 20. CLOSING NOTES

### Course Philosophy Summary

This course exists because:
1. **AI is transforming software development NOW**
2. **Universities need to teach current practices**
3. **Students need practical, job-ready skills**
4. **AI augments developers, doesn't replace them**
5. **Professional standards still matter**

The balance of AI-assisted speed with engineering quality prepares students for the reality of 2026 software development.

### Instructor Commitment

**I commit to:**
- Stay current with AI tools
- Provide timely, helpful feedback
- Be available for student support
- Create engaging, relevant content
- Foster inclusive community
- Continuously improve course
- Celebrate student success

### Student Expectations

**I expect students to:**
- Engage actively
- Experiment freely
- Learn from failures
- Support each other
- Take ownership
- Build impressive projects
- Embrace uncertainty
- Ask for help

### Final Thoughts

This is a new kind of course for a new era of software development. We're building this together. Your feedback, questions, challenges, and successes will shape not just this course but how we teach AI-assisted development going forward.

**Let's build something amazing! 🚀**

---

**END OF PROJECT MEMORY**

---

## Appendix: File Inventory

**Core Documents:**
- CS7180_VibeCoding_Syllabus.docx
- CS7180_VibeCoding_Syllabus.md
- CS7180_Project_Memory.md (this file)
- landing-page-context.md
- CS7180_Presentation_Guide.md
- drive-organization-guide.md

**Location:**
Google Drive: /2026/NU/Spring2026_VibeCoding/

**Status:** All materials complete and ready for Fall 2026 launch
