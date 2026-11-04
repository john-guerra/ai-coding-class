# Week 9: Claude Code Foundations Quiz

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
| **Due Date** | Fall 2026: Fri Nov 6, 11:59 PM PT, both sections (post-class this term; the quiz was not published before class). Default: before the week's first class |
| **Available From** | Fall 2026: on publish, after the Week 9 lectures. Default: start of the week (quiz + readings are pre-class) |
| **Published** | No (until ready) |

---

## Quiz Instructions

This quiz assesses your understanding of Claude Code foundations covered in Week 9 lectures and readings.

**Instructions:**
- **Time Limit:** 15 minutes
- **Questions:** 15 questions (22 points total)
- **Attempts:** One attempt only

**Topics Covered:**
- The agentic loop and how Claude Code works
- Built-in tools (Read, Edit, Write, Bash, Grep, Glob)
- What stays the same across Claude Code surfaces (terminal, IDE, desktop, web)
- CLAUDE.md purpose, content, hierarchy, and @imports
- Auto-memory and the /init command
- Tool use system and permission modes
- Context management (/clear, /compact, checkpoints)
- Session continuity (--continue, --resume)
- Thinking and plan mode

**Academic Integrity:** This is an individual assessment. Do not use AI assistants to answer questions. Questions are designed to test your understanding, not your ability to look up answers.

---

## Questions

### Section 1: Foundational Concepts (Q1-Q6, mix of 1-2 points)

---

#### Q1: The Agentic Loop (1 point)
**Type:** Multiple Choice

What is the "agentic loop" that powers Claude Code?

- A) A correction cycle where you point out each mistake and Claude rewrites the whole file from scratch, repeating until you stop finding problems in it
- B) A background watcher that re-scans your codebase whenever a file is saved, runs the linter, and silently patches any errors it finds before you notice
- C) A cycle where Claude reads context, decides on an action (tool call or response), executes it, observes the result, and repeats until the task is complete
- D) A training cycle where Claude fine-tunes on your repository during each session, so its suggestions keep improving the longer you work in the same project

---

#### Q2: Built-in Tools (1 point)
**Type:** Multiple Choice

Claude Code has built-in tools it uses autonomously to accomplish tasks. Which of the following is NOT a built-in Claude Code tool?

- A) Deploy — pushes code to production servers
- B) Bash — runs shell commands in your terminal
- C) Read — reads a file's contents into context
- D) Edit — makes targeted string edits in a file

---

#### Q3: The Same Agent on Every Surface (1 point)
**Type:** Multiple Choice

Claude Code runs in the terminal, in IDEs like VS Code and JetBrains, in a desktop app, and in the browser. According to the Claude Code docs, what changes between these surfaces?

- A) The model: the terminal runs the most capable model, while the IDE and browser versions use smaller ones to keep editor latency low
- B) The tool set: only the terminal can run shell commands, so the IDE and browser versions can edit files but never run your tests
- C) The memory: CLAUDE.md is read only in the terminal, so IDE and desktop sessions start with no project instructions at all
- D) Where the code executes and how you interact with it; the agentic loop, the tools, and the capabilities stay the same everywhere

---

#### Q4: What Goes in CLAUDE.md (1 point)
**Type:** Multiple Choice

Which of the following best represents what should go in a project's CLAUDE.md file?

- A) A running log of every past conversation, so Claude can recall earlier decisions without you repeating them
- B) Build/test/lint commands, code style conventions, project architecture, and warnings about common pitfalls
- C) A full copy of your README.md and API docs, since Claude Code can't open files it wasn't given up front
- D) Your API keys and .env values, so Claude can start the dev server and call external services unprompted

---

#### Q5: CLAUDE.md Hierarchy (1 point)
**Type:** Multiple Choice

CLAUDE.md files can exist at multiple levels: the user's home directory (~/.claude/CLAUDE.md), the repo root, and subdirectories. When instructions in two of them conflict, which takes precedence?

- A) The home directory file always wins, because user-level instructions are applied last and overwrite anything a project file says
- B) The repo root file always wins, because Claude Code stops reading subdirectory CLAUDE.md files once it has found one at the root
- C) More specific (closer to the working context) takes precedence — a subdirectory CLAUDE.md overrides the root, which overrides the home directory
- D) None strictly overrides: all files are concatenated into context, broadest first, and if two rules contradict, Claude may follow either one

---

#### Q6: @imports in CLAUDE.md (1 point)
**Type:** Multiple Choice

What do `@imports` in CLAUDE.md allow you to do?

- A) Pull in content from other files (like docs, conventions, or shared rules) so CLAUDE.md stays concise while still providing rich context
- B) Install the npm packages named after each @ sign into node_modules, so Claude Code can use those libraries when it generates or tests code for you
- C) Reload the transcript of an earlier Claude Code session by its ID, so a new conversation starts with the old one's full history
- D) Fetch a remote URL each time Claude starts, so CLAUDE.md can point at hosted docs that update without any change to the repo

---

### Section 2: Applied Knowledge (Q7-Q12, mix of 1-2 points)

---

#### Q7: The /init Command (2 points)
**Type:** Multiple Choice

You've just cloned a new repository and want to set up Claude Code for it. What does running `/init` do?

- A) It installs Claude Code's runtime dependencies, adds the claude binary to your PATH, and configures your shell profile for the terminal
- B) It runs git init, writes a .gitignore for the detected language, and makes a first commit so Claude Code has a checkpoint to rewind to
- C) It scans the project structure, detects the tech stack, and generates an initial CLAUDE.md with build commands, conventions, and project context
- D) It runs the project's full test suite and lint checks, then records the results so Claude Code knows exactly which tests were failing before it began

---

#### Q8: Permission Modes (2 points)
**Type:** Multiple Choice

You want Claude Code to edit files without asking while you review the diffs, but still to ask before running most shell commands. Which permission mode fits?

- A) `acceptEdits` — auto-approves file edits and common filesystem commands like mkdir and mv, but still prompts before other shell commands
- B) `plan` — writes edits straight to disk without asking and holds only shell commands for your approval until you accept the plan it proposed
- C) `bypassPermissions` — approves file edits silently but still prompts for every Bash command, because shell access is never auto-approved
- D) `dontAsk` — skips prompts for edits inside the working directory and asks you before running any shell command not on the allowlist

---

#### Q9: What /compact Does (1 point)
**Type:** Multiple Choice

You've been working with Claude Code on a long task and notice it's starting to lose track of earlier instructions. What does the `/compact` command do?

- A) It deletes the temporary files Claude Code created during the session, so later file reads stay faster and use less context
- B) It compresses your project files on disk so that Claude Code can read more of them into the same context window at once
- C) It switches the session to a smaller, faster model that uses fewer tokens per reply, so the remaining context window lasts noticeably longer
- D) It summarizes the current conversation into a condensed form, freeing up context window space while preserving key information

---

#### Q10: /clear vs. /compact (2 points)
**Type:** Multiple Choice

You're midway through a complex refactoring task with Claude Code. When should you use `/compact` vs. `/clear`?

- A) Use `/compact` when switching to a completely new task so old details shrink away; use `/clear` to keep working on the same task with more context space
- B) Use `/compact` to preserve context while freeing space for the current task; use `/clear` to start a completely fresh conversation with no prior context
- C) They do the same thing — both wipe the conversation history, and `/compact` is just an older alias for `/clear` kept so existing scripts don't break
- D) Use `/clear` on small projects where context rarely fills up; use `/compact` on large projects, since it also indexes the codebase for faster reads

---

#### Q11: --continue vs. --resume (1 point)
**Type:** Multiple Choice

You closed your terminal and want to pick up where you left off with Claude Code. What is the difference between `--continue` and `--resume`?

- A) `--continue` starts a new conversation that reloads only the same CLAUDE.md; `--resume` replays the exact shell commands from the previous session in order
- B) They are identical aliases — both reopen the most recent conversation, and `--resume` was only kept so older tutorials and shell scripts still work
- C) `--continue` reopens the most recent conversation in the current directory; `--resume` opens a picker (or takes a session ID or name) so you choose one
- D) `--continue` only works for conversations under an hour old, since older ones are deleted; `--resume` restores those from a cloud backup instead

---

#### Q12: Plan Mode (2 points)
**Type:** Multiple Choice

When should you use Claude Code's plan mode (Shift+Tab cycles through permission modes, including plan)?

- A) When you want Claude to analyze, research, and outline a plan before making any code changes — especially useful for complex or unfamiliar tasks
- B) When Claude keeps making errors, since plan mode replays its last few edits one at a time and asks you to approve each before it continues
- C) When you want code generated as fast as possible, since plan mode skips all explanations and writes every file in one batch without pausing to ask
- D) When the task is documentation only, since plan mode disables every tool except Write, so Claude can draft new files but never read your code

---

### Section 3: Scenario-Based Questions (Q13-Q15, mix of 1-2 points)

---

#### Q13: Context Getting Long (2 points)
**Type:** Multiple Choice

You've been working with Claude Code for 30 minutes on a multi-file feature. Claude starts repeating itself and seems to forget instructions you gave earlier. The context window is nearly full. What should you do?

- A) Close the terminal and run `claude` again in the same folder — a fresh session reloads the old conversation automatically, so nothing needs re-explaining
- B) Paste the whole conversation transcript into CLAUDE.md, since CLAUDE.md is exempt from the context window and is always loaded at its full length for free
- C) Keep going — auto-compaction triggers near the limit and its summary keeps every earlier instruction word for word, so Claude will recover unaided
- D) Use `/compact` to summarize the conversation so far, then optionally give a brief reminder of your current goal to continue working with freed-up context space

---

#### Q14: New Project Setup (2 points)
**Type:** Multiple Choice

You're starting a brand new project for P3. You've created the repo, initialized the codebase, and installed dependencies. What is the best first step for working with Claude Code on this project?

- A) Start coding immediately — Claude Code reads every file in the repo into context at launch, so it already knows all of your conventions and commands
- B) Run `/init` to generate a CLAUDE.md, then review and refine it with your project's specific conventions, architecture decisions, and build commands
- C) Write one long prompt describing the whole project at the start of every new conversation, since CLAUDE.md is only read when you mention it by name
- D) Copy the CLAUDE.md from your P2 repo unchanged, since Claude Code detects the new stack at launch and ignores any rules that no longer apply

---

#### Q15: Extended Thinking (2 points)
**Type:** Multiple Choice

Claude Code supports extended thinking, where Claude takes more time to reason before responding. When does extended thinking help the most?

- A) For simple edits like renaming a variable, where extra reasoning time catches typos that a quick pass would miss
- B) For complex tasks requiring multi-step reasoning, architectural decisions, or debugging subtle issues across multiple files
- C) When your prompt contains the exact phrase "think harder", which is the single keyword trigger that turns extended thinking on
- D) Once you press Option+T to enable it, since Claude Code ships with thinking off and never starts reasoning by itself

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
3. **Some scenario-based questions** - Q8 and Q13–Q14 require application; most others test recall
4. **Single attempt** - No retakes
5. **Locked questions** - Can't go back and change answers
6. **Progressive difficulty** - Easier concepts first, harder application last
