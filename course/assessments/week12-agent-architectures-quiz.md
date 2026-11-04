# Week 12: Agent Architectures & SDK Quiz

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
| **Due Date** | Before the week's first class. Fall 2026: Tue Nov 24 for both sections (Oak 10:35 AM, SJ 1:00 PM PT); San Jose has no Week 12 meeting (Fall Break starts Wed Nov 25) |
| **Available From** | Start of the week (quiz + readings are pre-class) |
| **Published** | No (until ready) |

---

## Quiz Instructions

This pre-class quiz assesses your understanding of agent architectures and the Claude Agent SDK from the Week 12 required readings.

**Instructions:**
- **Time Limit:** 15 minutes
- **Questions:** 15 questions (22 points total)
- **Attempts:** One attempt only

**Topics Covered:**
- Agent vs workflow distinction
- The augmented LLM as building block
- When (and when not) to build an agent
- Workflow patterns (chaining, routing, parallelization, orchestrator-workers, evaluator-optimizer) and autonomous agents
- Tool use: client vs. server tools and the tool_use / tool_result round trip
- Claude Agent SDK (hooks, sessions, allowed vs. disallowed tools)
- Agent safety and sandboxing

**Academic Integrity:** This is an individual assessment. Do not use AI assistants to answer questions. Questions are designed to test your understanding, not your ability to look up answers.

---

## Questions

### Section 1: Foundational Concepts (Q1-Q6, mix of 1-2 points)

---

#### Q1: Agent vs Workflow (1 point)
**Type:** Multiple Choice

What is the key difference between a "workflow" and an "agent" in the context of AI architectures?

- A) Workflows run on traditional rule engines that call an LLM only for text output, while agents use the LLM itself to execute each step of the task
- B) Agents are faster than workflows because they skip the planning step and act immediately, while workflows must draft a full plan before each call
- C) In workflows, the developer predefines the control flow; in agents, the model dynamically determines its own control flow based on results
- D) Workflows process one task at a time in a single thread, while agents split their work across many tasks running simultaneously in separate threads

---

#### Q2: The Augmented LLM (1 point)
**Type:** Multiple Choice

What is the "augmented LLM" that serves as the building block for agentic systems?

- A) An LLM enhanced with tools, retrieval, and memory capabilities
- B) A larger LLM with more parameters, which augments its reasoning ability
- C) An LLM fine-tuned on your codebase to augment its built-in knowledge
- D) Two LLMs that check each other's outputs to augment overall accuracy

---

#### Q3: Prompt Chaining Pattern (1 point)
**Type:** Multiple Choice

In the prompt chaining pattern, what role do "gates" play between steps?

- A) They cache each step's intermediate results so that repeated runs of the chain skip the slow LLM calls
- B) They route each step's output to a different specialized model, picking whichever one fits that step best
- C) They compress each step's output into a summary so it fits within the context window of the next step
- D) They check the output of each step before passing it to the next, catching errors early in the chain

---

#### Q4: Routing Pattern (1 point)
**Type:** Multiple Choice

When should you use the routing workflow pattern?

- A) When every input requires the same processing steps in the same order, so one fixed path handles all
- B) When inputs vary widely and benefit from being classified and dispatched to specialized handlers
- C) When you need to run the same task multiple times and take a majority vote to reach a consensus answer
- D) When you need one agent to run autonomously for extended periods, choosing its own tools as it goes

---

#### Q5: When to Build an Agent (2 points)
**Type:** Multiple Choice

Your team wants an LLM feature that answers customer questions from a fixed set of help articles. According to *Building Effective Agents*, how should you start?

- A) With a fully autonomous agent from day one, since agents always beat workflows on quality and the extra latency and cost don't matter
- B) With an orchestrator-workers system, because every LLM feature needs a planner agent to break each customer question into subtasks first
- C) With the simplest solution that works, such as one LLM call with retrieval, and add agentic complexity only if it measurably helps
- D) With a framework that hides the prompts and responses, since abstractions make agents easier to debug than writing the LLM calls yourself

---

#### Q6: Client vs. Server Tools (1 point)
**Type:** Multiple Choice

In the Claude API's tool use, what distinguishes client tools from server tools?

- A) Where the code runs: client tools run in your application, while server tools such as web_search run on Anthropic's infrastructure
- B) Who defines the schema: client tools are always user-defined, while server tools are any tool with a schema Anthropic wrote, such as bash
- C) Which model can call them: client tools work with every Claude model, while server tools are callable only by the largest Opus models
- D) When they run: client tools run before Claude sees the prompt, while server tools run only after Claude has finished its final answer

---

### Section 2: Applied Knowledge (Q7-Q12, mix of 1-2 points)

---

#### Q7: Orchestrator-Workers vs Parallelization (2 points)
**Type:** Multiple Choice

What is the key difference between the orchestrator-workers pattern and the parallelization pattern?

- A) Orchestrator-workers is faster because the orchestrator runs on a more powerful model, while parallelization uses the same small model for every subtask
- B) Parallelization sends subtasks to several different LLMs at once, while orchestrator-workers runs every subtask through one single LLM instance in turn
- C) Orchestrator-workers is capped at two subtasks per round so the orchestrator can track them, while parallelization fans out to any number of subtasks
- D) In parallelization, the subtasks are predefined; in orchestrator-workers, the orchestrator dynamically decides what subtasks to create at runtime

---

#### Q8: Evaluator-Optimizer Pattern (2 points)
**Type:** Multiple Choice

A team wants to use AI to generate API documentation that must meet strict quality standards. Which pattern is most appropriate?

- A) Routing -- classify the API endpoints by type and send each one to a specialized documenter prompt tuned for that endpoint category
- B) Evaluator-optimizer -- generate documentation, critique it against quality criteria, and refine in a loop until the threshold is met
- C) Prompt chaining -- generate the docs in a fixed sequence of steps, with each step adding one more section until the reference is done
- D) Autonomous agent -- let the agent explore the codebase on its own and decide by itself when the documentation is complete enough

---

#### Q9: Claude Agent SDK (1 point)
**Type:** Multiple Choice

What is the primary difference between Claude Code (CLI) and the Claude Agent SDK?

- A) Claude Code is an interactive development tool for humans; the Agent SDK is a programmatic building block for embedding agents in applications
- B) Claude Code runs on Claude Opus models only, while the Agent SDK is limited to Claude Haiku so that agents embedded in apps stay cheap enough to run
- C) The Agent SDK ships more built-in tools than Claude Code, since Claude Code leaves out the tools that only make sense when called from an app
- D) Claude Code can edit only one file per turn in the terminal, while the Agent SDK edits many files in parallel because no human is in the loop

---

#### Q10: Removing a Tool (2 points)
**Type:** Multiple Choice

In an Agent SDK app, you want the `Bash` tool to be completely unavailable to the agent, not merely prompted for. Which option does that?

- A) allowed_tools=["Read", "Grep"], since any tool missing from the allowlist is deleted from the request before the model sees it
- B) permission_mode="plan", because plan mode removes Bash and every tool except Read from the agent for the whole session
- C) A PostToolUse hook that returns an error, since a post-hook stops Bash from running before the command touches the system
- D) disallowed_tools=["Bash"], which removes the Bash tool definition from the request so the model can't call it at all

---

#### Q11: Agent Safety (1 point)
**Type:** Multiple Choice

Which combination of safety strategies provides the strongest protection when running an autonomous agent?

- A) Using the most powerful model available and trusting its judgment to avoid destructive actions
- B) Running the agent only during business hours, so developers can watch it and stop bad actions
- C) Setting a high temperature so the agent explores more options and avoids predictable errors
- D) Container isolation + permission rules + hooks + human-in-the-loop for destructive actions

---

#### Q12: SDK Hooks (2 points)
**Type:** Multiple Choice

In the Claude Agent SDK, what do hooks such as `PreToolUse` and `PostToolUse` allow you to do?

- A) Pre-load files and data into a cache before the agent asks for them, so each tool call runs faster without changing what it does
- B) Intercept the agentic loop to validate, log, or block tool calls -- providing guardrails without removing the agent's autonomy
- C) Register new tools for the agent by naming them in the hook, so the model gains abilities that the SDK did not ship with built in
- D) Record every conversation and send it to Anthropic as training data, so future models learn from this agent's tool-use mistakes

---

### Section 3: Scenario-Based Questions (Q13-Q15, mix of 1-2 points)

---

#### Q13: The Tool Use Round Trip (2 points)
**Type:** Multiple Choice

Your app defines a `get_weather` tool. Claude's response comes back with `stop_reason: "tool_use"` and a `tool_use` block. What does your code do next?

- A) Run the lookup itself and send the output back to Claude in a tool_result block in the next request, so Claude can write its reply
- B) Nothing: Anthropic's servers already called get_weather and the result is inside the tool_use block, ready to show the user as is
- C) Resend the same request with tool_choice set to none, since stop_reason tool_use means the model failed and must answer without tools
- D) Call get_weather and show its output to the user directly, since Claude's turn has ended and it can't read results from tools it called

---

#### Q14: Choosing a Pattern (2 points)
**Type:** Multiple Choice

You're building a code review bot that should: (1) check for style violations, (2) check for security issues, and (3) check for test coverage -- all independently. The results should be combined into a single review summary. Which pattern best fits this use case?

- A) Prompt chaining -- run the checks in sequence, with each check passing its findings to the next so later checks build on earlier ones
- B) Routing -- classify the code first, then send it to whichever one of the three checks is most relevant for that kind of change
- C) Parallelization (sectioning) -- run all three checks simultaneously on independent subtasks, then aggregate the results
- D) Autonomous agent -- let the agent explore the code and decide on its own which checks to run and when the review is complete

---

#### Q15: Agent SDK Sessions (1 point)
**Type:** Multiple Choice

According to the Agent SDK overview, what do sessions let you do?

- A) Run several agents in one process, each with its own model, so a session acts as a pool of parallel workers
- B) Lock the agent's permissions for a session, so tools approved at the start can't be changed until it ends
- C) Maintain context across exchanges, then resume the session later or fork it to try a different direction
- D) Cache the model's weights locally for a session, so later queries in it skip the API and run on your machine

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
3. **Some scenario-based questions** - Q5, Q8, Q10, Q13 and Q14 require application; most others test recall
4. **Single attempt** - No retakes
5. **Locked questions** - Can't go back and change answers
6. **Progressive difficulty** - Easier concepts first, harder application last
