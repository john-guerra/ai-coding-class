# Week 10: Claude Code Workflows Quiz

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
| **Due Date** | Before the week's first class: Tue 10:35 AM PT (Oak/Hybrid) · Wed 1:00 PM PT (San Jose). Fall 2026: San Jose has no Week 10 class (Veterans Day, Wed Nov 11), so both sections are due Tue Nov 10 (Oak 10:35 AM, SJ 1:00 PM PT) |
| **Available From** | Start of the week (quiz + readings are pre-class) |
| **Published** | No (until ready) |

---

## Quiz Instructions

This quiz assesses your understanding of Claude Code workflows and development practices covered in Week 10 lectures and readings.

**Instructions:**
- **Time Limit:** 15 minutes
- **Questions:** 15 questions (22 points total)
- **Attempts:** One attempt only

**Topics Covered:**
- Explore → Plan → Implement → Commit workflow
- Spec-driven development (interview → SPEC.md, spec levels, sprint contracts, separate evaluators)
- TDD with Claude Code and giving Claude a check to run
- Git & GitHub integration through Claude Code
- CI/CD via GitHub Actions and `claude-code-action`
- Hooks (PreToolUse, PostToolUse) and exit codes
- Non-interactive mode (`claude -p`) and scripting

**Academic Integrity:** This is an individual assessment. Do not use AI assistants to answer questions. Questions are designed to test your understanding, not your ability to look up answers.

---

## Questions

### Section 1: Foundational Concepts (Q1-Q6, mix of 1-2 points)

---

#### Q1: The Four-Phase Workflow (1 point)
**Type:** Multiple Choice

Week 9 introduced a four-phase workflow for building features with Claude Code. What are the four phases, in order?

- A) Research → Design → Build → Deploy
- B) Analyze → Write → Review → Merge
- C) Explore → Plan → Implement → Commit
- D) Prompt → Generate → Evaluate → Iterate

---

#### Q2: Why TDD with AI (1 point)
**Type:** Multiple Choice

The Claude Code best practices say to give Claude "something it can run that comes back pass or fail." Why is TDD so important for AI-assisted development?

- A) Because tests serve as a verifiable specification — you can run them to confirm AI-generated code is correct, rather than just reading and hoping
- B) Because a failing test is the only requirement format Claude Code parses reliably, so prose specs in a prompt get dropped before generation
- C) Because test files in the repo push the model toward deterministic decoding, so it produces the same correct code every time you rerun it
- D) Because Claude Code won't edit production files until a matching test file exists, so writing the tests first is the step that unlocks the Edit tool

---

#### Q3: Hook Exit Codes (1 point)
**Type:** Multiple Choice

A `PreToolUse` hook exits with code 2. What does Claude Code do?

- A) Treat it as success, like exit 0, and apply any JSON fields the hook printed
- B) Retry the tool call once, passing the hook's stdout back as new parameters
- C) End the whole Claude Code session and print the hook's stderr to the user
- D) Block the tool call and send the hook's stderr to Claude as the reason

---

#### Q4: Non-Interactive Mode (1 point)
**Type:** Multiple Choice

What does the `claude -p` flag do?

- A) Starts Claude Code in plan mode — it reads the codebase and drafts a plan, but blocks every file edit until you approve it
- B) Starts a persistent background session — it keeps running after you close the terminal and reports its results back later
- C) Runs Claude Code in non-interactive mode — accepts a prompt, produces output, and exits without an interactive session
- D) Turns on strict permission mode — every tool call, even a file read, pauses for your explicit approval before it can run

---

#### Q5: From Interview to Spec (1 point)
**Type:** Multiple Choice

You asked Claude to interview you about a new feature, and it wrote the answers to `SPEC.md`. According to the Claude Code best practices, what should you do next?

- A) Keep going in the same session, so Claude builds while every interview answer is still in context, then delete SPEC.md
- B) Start a fresh session to build from SPEC.md, so the build begins with a clean context and a written definition of done
- C) Paste SPEC.md into CLAUDE.md, since Claude Code only reads a spec at launch if it lives inside the project memory file
- D) Commit SPEC.md and stop, since the interview session already made the code changes and SPEC.md only records them

---

#### Q6: Levels of Spec-Driven Development (1 point)
**Type:** Multiple Choice

Böckeler describes three implementation levels of spec-driven development. What distinguishes the *spec-as-source* level?

- A) The spec is written first for one task, then discarded once the code is merged, because the code becomes the truth
- B) The spec is kept after the task is done and updated as the feature evolves, while humans keep editing the code too
- C) The spec is generated from the finished code by the AI, so the documentation always matches what was actually built
- D) The spec is the main source file over time: the human edits only the spec and never touches the generated code

---

### Section 2: Applied Knowledge (Q7-Q12, mix of 1-2 points)

---

#### Q7: The Explore Phase (2 points)
**Type:** Multiple Choice

In the Explore → Plan → Implement → Commit workflow, what is the purpose of the Explore phase?

- A) To have Claude write a step-by-step implementation plan that lists every file it will change, so you can approve it
- B) To run the full test suite and record which tests fail, so those failing tests become the task list for the next phase
- C) To understand the problem space and existing code before making any changes — building a mental model of the codebase
- D) To create a feature branch and install dependencies, so Claude works in a clean, reproducible environment from the start

---

#### Q8: Trusting "All Tests Pass" (2 points)
**Type:** Multiple Choice

Claude finishes a change and reports "All tests pass." What do the Claude Code best practices recommend?

- A) Ask for evidence: the command it ran and its output, since "all tests pass" on its own tells you very little
- B) Accept it, since Claude Code blocks the end of every turn until the project's test suite has passed at least once
- C) Rerun the whole suite yourself before trusting it, since Claude can't read the output of the commands it runs
- D) Ask Claude to write more tests, since a suite that passes means coverage was too low to catch any of the bugs

---

#### Q9: Hooks vs. CLAUDE.md (2 points)
**Type:** Multiple Choice

When should you use a hook instead of a CLAUDE.md instruction to enforce a rule?

- A) Use hooks for formatting and style rules and CLAUDE.md for security rules, since Claude re-reads CLAUDE.md before every single tool call and can't skip it
- B) Use hooks when the rule is a preference Claude should weigh case by case; use CLAUDE.md for hard rules, since Claude Code enforces it on every turn
- C) They are interchangeable: Claude Code compiles each CLAUDE.md rule into an equivalent hook at session start, so both are enforced the same way
- D) Use hooks when the rule must be enforced deterministically every time (100% reliability); use CLAUDE.md for advisory conventions that benefit from AI judgment

---

#### Q10: claude-code-action in CI (2 points)
**Type:** Multiple Choice

Which of these can `anthropics/claude-code-action@v1` do when added to a GitHub Actions workflow?

- A) It runs only on pull requests opened from forks, because GitHub withholds the API key secret from same-repository branches
- B) It runs Claude Code in the CI pipeline to review PRs, analyze code changes, and post comments on specific lines
- C) It runs Claude Code on your own laptop and mirrors the session into the PR, so the workflow uses no runner minutes
- D) It replaces your test job: once Claude reviews the PR, GitHub marks every required status check on it as passed

---

#### Q11: --allowedTools in Automation (1 point)
**Type:** Multiple Choice

Why do you pass `--allowedTools` when running `claude -p` in a CI pipeline or automated script?

- A) To remove every unlisted tool from Claude's context, so a read-only list like Read,Grep,Glob makes edits impossible in any mode
- B) To pick a model per tool, so listed tools run on a faster, cheaper model and unlisted tools fall back to the session default
- C) To pre-approve the tools the task needs, since a claude -p run denies any call that needs approval unless something allows it
- D) It has no effect with -p: non-interactive runs skip permission rules and execute every tool call without asking anyone first

---

#### Q12: Sprint Contracts (1 point)
**Type:** Multiple Choice

In Anthropic's harness design for long-running apps, the generator and evaluator negotiate a "sprint contract" before each sprint. What is it for?

- A) Agreeing on what "done" looks like for that chunk of work before any code is written, bridging user stories and testable code
- B) Fixing the token and time budget each agent may spend in the sprint, so a runaway generator can't use up the entire run
- C) Assigning each file to exactly one agent for the sprint, so the generator and evaluator never edit the same code at once
- D) Recording which model version each agent runs, so a sprint can be replayed later with identical outputs for debugging

---

### Section 3: Scenario-Based Questions (Q13-Q15, mix of 1-2 points)

---

#### Q13: Complex Feature Development (2 points)
**Type:** Multiple Choice

You need to add a complex feature that involves changes across 8 files in your P3 project. The feature requires understanding the existing auth system, designing a new permission model, implementing it, and shipping it. What is the best approach using Claude Code?

- A) Give Claude Code one detailed prompt describing the entire feature and let it implement all 8 files in one pass, since a single long session keeps every one of your design decisions in view the whole time
- B) Ask Claude Code to generate all the code without a plan, then review and hand-edit each of the 8 files yourself, since reading one finished diff is cheaper than planning and reviewing a design up front
- C) Split the feature into 8 separate Claude Code sessions, one per file, and run them in parallel, since sessions that never share a context window can't make conflicting changes to the shared permission design
- D) Use the Explore → Plan → Implement → Commit workflow: explore the auth system first (save findings to a file), /clear, plan the permission model (save plan to a file), /clear, implement from the plan, then commit

---

#### Q14: Why a Separate Evaluator (2 points)
**Type:** Multiple Choice

Why does Anthropic's long-running harness use a separate evaluator agent instead of asking the generator to check its own work?

- A) The evaluator runs a smaller, cheaper model, so checking work in a separate agent cuts the total cost of each sprint in half
- B) Tuning a standalone evaluator to be skeptical is far more tractable than making a generator critical of its own work
- C) A generator can't run tools such as Playwright, so only a separate agent is able to exercise the running application
- D) Separating them removes all leniency, since an evaluator never learns the code came from an LLM and has no reason to go easy

---

#### Q15: Hook Design (2 points)
**Type:** Multiple Choice

You want to ensure that every file Claude Code edits in your project is automatically formatted with Prettier. Which hook type and configuration would accomplish this?

- A) A PreToolUse hook on Edit and Write that runs Prettier on the file on disk before Claude makes the edit
- B) A PostToolUse hook on Edit and Write that runs Prettier on the file after Claude finishes editing it
- C) A UserPromptSubmit hook on Edit and Write that runs Prettier on the file each time Claude edits it
- D) A CLAUDE.md instruction telling Claude to run Prettier on each file right after it finishes editing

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
3. **Some scenario-based questions** - Q5, Q8, Q11, Q13 and Q15 require application; most others test recall
4. **Single attempt** - No retakes
5. **Locked questions** - Can't go back and change answers
6. **Progressive difficulty** - Easier concepts first, harder application last
