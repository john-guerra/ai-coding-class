---
title: "CS 6983: Agent Architectures & SDK"
theme: white
revealOptions:
  transition: convex
  hash: true
  history: true
---

<!-- .slide: id="title" -->

<span class="course-week">CS 6983 · Week 12 · [Class](https://johnguerra.co/classes/aiCoding_fall_2026/) · [Slides](https://johnguerra.co/lectures/aiCoding_fall2026/12_Agent_Architectures/)</span>

## Agent Architectures & SDK

### 6 Patterns · SDK · Multi-Agent

<div class="title-footer">

**John Alexis Guerra Gómez** · [johnguerra.co](http://johnguerra.co/)

<small>jguerra at northeastern.edu · Northeastern University · Khoury College</small>

<img src="../img/seal_logotype-768x252.png" alt="Northeastern University" class="nu-seal">

<small class="cc-license">© 2026 John A. Guerra Gómez · Licensed <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></small>

</div>

---

# What We'll Cover Today

1. Where We Are -- Week 12 checkpoint
2. Agent Fundamentals
3. Anthropic's 6 Agent Patterns
4. Claude Agent SDK
5. Multi-Agent Coordination
6. Agent Safety & Evaluation
7. Hands-on Lab

---

# Where We Are

> Week 12 -- Agent architectures and the Agent SDK

<!-- vertical -->

## Recap: Week 11

**Week 11:** Claude Code Extensibility -- skills, hooks, MCP servers, custom sub-agents, parallel sessions

You learned how to **extend** Claude Code. Now you learn how to **build agents from scratch** using the Agent SDK and canonical patterns.

<!-- vertical -->

## This Week's Focus

**Agent Architectures & SDK**

- What makes something an "agent" vs a scripted workflow
- The 6 canonical patterns from Anthropic research
- Claude Agent SDK for building programmatic agents
- Multi-agent coordination and message passing
- Agent safety, sandboxing, and evaluation

---

# Agent Fundamentals

> What makes something an "agent"?

<!-- vertical -->

## The Augmented LLM

Before agents, understand the building block: the **augmented LLM**.

<pre class="mermaid">
%%{init: {'theme': 'default', 'flowchart': {'nodeSpacing': 30, 'rankSpacing': 40}}}%%
flowchart TD
    T["Tools"] --> LLM["LLM"]
    R["Retrieval"] --> LLM
    LLM --> M["Memory"]
    LLM --> G["Guardrails"]
</pre>

An LLM augmented with **tools** (APIs, code execution), **retrieval** (search, RAG), and **memory** (conversation history, CLAUDE.md) is the building block for everything that follows.

<!-- vertical -->

## Workflows vs Agents

This is the most important distinction in this lecture.

**Workflows:** LLM calls orchestrated by **predefined code paths**

- You (the developer) define the control flow
- The LLM fills in specific steps, but the sequence is fixed
- Predictable, testable, deterministic

**Agents:** LLM **dynamically determines** its own control flow

- The model decides what to do next based on results
- It selects tools, plans steps, and adapts
- More autonomous, more powerful, less predictable

<!-- vertical -->

## When to Use What

<!-- .slide: class="dense" -->

| Dimension | Workflow | Agent |
| ----------- | ---------- | ------- |
| **Control** | Developer defines steps | Model decides steps |
| **Predictability** | High -- same input, same path | Variable -- adapts to results |
| **Complexity** | Low-medium | Medium-high |
| **Debugging** | Easy -- trace the code path | Harder -- trace the model's reasoning |
| **Best for** | Repetitive, well-defined tasks | Open-ended, exploratory tasks |
| **Cost** | Lower (fewer LLM calls) | Higher (many LLM calls) |

**Rule of thumb from Anthropic:** Start with the simplest solution. Only add agent complexity when simpler patterns fail.

<small>Source: [Building Effective Agents](https://www.anthropic.com/engineering/building-effective-agents) — Anthropic</small>

---

# Anthropic's 6 Agent Patterns

> From "Building Effective Agents" research

<!-- vertical -->

<!-- .slide: class="dense" -->

## Pattern 1: Prompt Chaining

Sequential processing with **quality gates** between steps.

<pre class="mermaid">
%%{init: {'theme': 'default', 'flowchart': {'nodeSpacing': 15, 'rankSpacing': 20}}}%%
flowchart LR
    S1["Step 1 (LLM)"] --> G1{"Gate: Pass?"}
    G1 --> S2["Step 2 (LLM)"]
    S2 --> G2{"Gate: Pass?"}
    G2 --> S3["Step 3 (LLM)"]
</pre>

<div class="columns">
<div class="column">

**How it works:**
- Break a task into sequential subtasks
- Each step's output feeds the next step's input
- Quality gates between steps catch errors early

</div>
<div class="column">

**Example:** Generate code -> Validate syntax -> Write tests -> Verify tests pass

**When to use:** Tasks that decompose into fixed, dependent steps.

</div>
</div>

<!-- vertical -->

## Pattern 2: Routing

Classify input, then dispatch to a **specialized handler**.

<div class="columns">
<div class="column">

<pre class="mermaid">
%%{init: {'theme': 'default', 'flowchart': {'nodeSpacing': 20, 'rankSpacing': 30}}}%%
flowchart LR
    C["Classifier (LLM)"] --> CT["Code Tasks"]
    C --> DT["Debug Tasks"]
    C --> DO["Docs Tasks"]
</pre>

**When to use:** Inputs vary widely and benefit from specialization.

</div>
<div class="column">

**How it works:**
- A classifier LLM categorizes the input
- Routes to specialized prompts, tools, or models
- Each handler is optimized for its category

</div>
</div>

**Example:** Customer support -- route billing questions to billing agent, technical questions to tech agent.

<!-- vertical -->

<!-- .slide: class="dense" --> 

## Pattern 3: Parallelization

Run independent subtasks **simultaneously** for speed or diversity.

<pre class="mermaid">
%%{init: {'theme': 'default', 'flowchart': {'nodeSpacing': 15, 'rankSpacing': 30}}}%%
flowchart LR
    A["Sub-task A"] --> AG["Aggregator"]
    B["Sub-task B"] --> AG
</pre>

**Two sub-patterns:**
- **Sectioning:** Split work into independent pieces (e.g., analyze frontend and backend separately)
- **Voting:** Run the same task multiple times for diverse perspectives (e.g., 3 code reviews, majority rules)

**When to use:** Tasks with independent subtasks or where multiple perspectives improve quality.

<!-- vertical -->
<!-- .slide: class="dense" -->

## Pattern 4: Orchestrator-Workers

A central orchestrator **dynamically delegates** to worker agents.

<div class="columns">
<div class="column">

<pre class="mermaid">
%%{init: {'theme': 'default', 'flowchart': {'nodeSpacing': 20, 'rankSpacing': 30}}}%%
flowchart TD
    O["Orchestrator"] --> W1["Worker 1"]
    O --> W2["Worker 2"]
    O --> W3["Worker 3"]
    W1 --> S["Synthesize Result"]
    W2 --> S
    W3 --> S
</pre>

</div>
<div class="column small">

**How it works:**
- Orchestrator analyzes the task and creates a plan
- Dynamically spawns worker subtasks (number and type vary)
- Workers execute independently
- Orchestrator synthesizes results

**Key difference from parallelization:** The orchestrator decides *what* subtasks to create at runtime. The plan is not predefined.

**Example:** "Refactor the auth system" -- orchestrator identifies 5 files to change, creates a worker for each.

</div>
</div>

<!-- vertical -->
<!-- .slide: class="dense" -->

## Pattern 5: Evaluator-Optimizer

Generate, then **critique and refine** in a loop.

<div class="columns">
<div class="column small">

<pre class="mermaid">
%%{init: {'theme': 'default', 'flowchart': {'nodeSpacing': 20, 'rankSpacing': 30}}}%%
flowchart LR
    G["Generator"] --> E["Evaluator"]
    E -->|"Feedback loop"| G
</pre>

**Example:** Write docs → Review → Revise → Accept.

**When to use:** Tasks with clear quality criteria where iterative refinement adds value.

</div>
<div class="column small">

**How it works:**
- Generator produces initial output
- Evaluator scores or critiques it
- If below threshold, sends feedback
- Generator revises based on feedback
- Loop until quality is sufficient

</div>
</div>

<!-- vertical -->

## Pattern 6: Autonomous Agents

Full **agentic loop** with environment interaction and self-directed planning.

<pre class="mermaid">
%%{init: {'theme': 'default', 'flowchart': {'nodeSpacing': 20, 'rankSpacing': 30}}}%%
flowchart LR
    P["Plan/Decide"] --> E["Execute"]
    E --> O["Observe"]
    O --> M{"More work?"}
    M -->|"Yes"| P
    M -->|"No"| D["Done"]
</pre>

**This is Claude Code.** The model controls its own loop -- plans, selects tools, executes, observes results, and adapts.

**Tradeoff:** Most capable but hardest to control. Requires strong guardrails, sandboxing, and human oversight.

<!-- vertical -->

## Choosing the Right Pattern

<!-- .slide: class="dense" -->

| Pattern | Complexity | Control | Best For |
| --------- | ----------- | --------- | ---------- |
| Prompt Chaining | Low | High | Sequential, well-defined tasks |
| Routing | Low | High | Varied inputs, specialized handling |
| Parallelization | Medium | High | Independent subtasks, consensus |
| Orchestrator-Workers | Medium | Medium | Dynamic decomposition |
| Evaluator-Optimizer | Medium | Medium | Quality-critical outputs |
| Autonomous Agents | High | Low | Open-ended, complex tasks |

**Start simple.** Only escalate to more complex patterns when simpler ones are insufficient.

---

# Claude Agent SDK

> Building programmatic agents in Python and TypeScript

<!-- vertical -->

<!-- .slide: class="dense" -->

## What Is the Agent SDK?

The Claude Agent SDK lets you **build your own agents** programmatically.

- Available in **Python** and **TypeScript**
- Uses Claude as the reasoning engine
- You define tools, sessions, and hooks
- The SDK handles the agentic loop

**SDK vs CLI:**
- **CLI** (Claude Code) = interactive development tool for humans
- **SDK** = programmatic building block for embedding agents in your apps

<!-- vertical -->

## The query() Function

<!-- .slide: class="dense" -->

Send a task, stream the agent's messages as it works:

```python
from claude_agent_sdk import query, ClaudeAgentOptions

async def main():
    async for message in query(
        prompt="Review utils.py for bugs and fix them.",
        options=ClaudeAgentOptions(
            allowed_tools=["Read", "Edit", "Glob"],
            permission_mode="acceptEdits")):
        print(message)
```

The agent decides which tools to call, in what order, and when to stop.

<!-- vertical -->

## Built-in Tools

The SDK gives you **the same tools as Claude Code**: `Read`, `Edit`, `Write`, `Glob`, `Grep`, `Bash`, `WebSearch`, `WebFetch`, ...

| Option | Effect |
| --- | --- |
| `allowed_tools=["Read", "Grep"]` | **Auto-approves** these; other tools still exist |
| `disallowed_tools=["Bash"]` | **Removes** Bash from the request entirely |
| `permission_mode=...` | Decides calls that aren't pre-approved |

Custom tools come from your own tool definitions (an in-process MCP server), not hooks.

<!-- vertical -->

## Hooks for Control

Hooks **intercept** the agentic loop at events like `PreToolUse` and `PostToolUse`:

```python
from claude_agent_sdk import ClaudeAgentOptions, HookMatcher

async def protect_env(input_data, tool_use_id, context):
    path = input_data["tool_input"].get("file_path", "")
    if path.endswith(".env"):
        return {"hookSpecificOutput": {
            "hookEventName": input_data["hook_event_name"],
            "permissionDecision": "deny",
            "permissionDecisionReason": "Cannot modify .env files"}}
    return {}  # allow

options = ClaudeAgentOptions(hooks={
    "PreToolUse": [HookMatcher(matcher="Write|Edit", hooks=[protect_env])]})
```

Hooks give you **guardrails without giving up autonomy**.

<!-- vertical -->

## Least Privilege for Agents

`allowed_tools` **pre-approves**; it does not restrict.

```python
options = ClaudeAgentOptions(
    allowed_tools=["Read", "Grep", "Bash(npm test)"],  # no prompt needed
    disallowed_tools=["WebFetch"],     # tool removed entirely
    permission_mode="dontAsk",         # anything else is denied
)
```

**Principle of least privilege:** pre-approve only what the task needs; remove or deny the rest.

---

# Multi-Agent Coordination

> Agent teams and message passing

<!-- vertical -->

## Subagents and Agent Teams

**Orchestrator-Worker in code:** The orchestrator (Sonnet/Opus) plans and spawns worker agents (Haiku) for subtasks. Workers execute independently and return results.

**Writer/Reviewer pattern:**

<div class="columns">
<div class="column">

```text
  Writer Agent ---> Reviewer Agent
       ^                  |
       |     Feedback     |
       +------------------+
         Loop until approved
```

</div>
<div class="column">

- **Writer** generates code with full tools
- **Reviewer** checks quality, security, tests
- This is the **evaluator-optimizer** applied to code generation

</div>
</div>

<!-- vertical -->

<!-- .slide: class="dense" -->

## Message Passing Between Agents

Agents communicate through **structured outputs**:

1. Agent 1 (Architect) produces a plan
2. Orchestrating code passes the plan to Agent 2 (Implementer)
3. Agent 2's output passes to Agent 3 (Tester)

Each agent has its own system prompt, tools, and specialization. The orchestrating code passes context between them as strings or structured data.

**Model routing:** Use powerful models (Opus/Sonnet) for orchestrators and cheaper models (Haiku) for workers to control costs.

---

# Agent Safety & Evaluation

> Controlling autonomous systems

<!-- vertical -->

## The Safety Challenge

Agents are powerful because they are autonomous. But autonomy means:

- **Unintended actions** -- the agent does something you didn't expect
- **Cascading errors** -- one bad tool call leads to more bad calls
- **Data exposure** -- agent accesses or leaks sensitive information
- **Resource consumption** -- agent loops indefinitely, burning tokens/compute

**You must design safety in from the start, not bolt it on later.**

<!-- vertical -->

## Sandboxing Strategies

<!-- .slide: class="dense" -->

| Strategy | Implementation | Protection Level |
| ---------- | --------------- | ----------------- |
| **Container isolation** | Docker, VM | Full -- agent cannot affect host system |
| **Tool restrictions** | `disallowed_tools=["Bash"]`, `dontAsk` mode | Medium -- limits what agent can do |
| **Hooks** | `PreToolUse` validation | Medium -- block specific actions |
| **Network isolation** | No outbound network | High -- prevents data exfiltration |
| **Time/token limits** | Max iterations, token budget | Medium -- prevents runaway agents |
| **Human-in-the-loop** | Approval for destructive actions | High -- human reviews critical steps |

**Defense in depth:** Combine multiple strategies. No single strategy is sufficient.

<!-- vertical -->

## Testing Agents Systematically

Agents are harder to test than deterministic code. Four approaches:

1. **Eval suites** -- predefined tasks with known correct outcomes
2. **Trajectory analysis** -- check the agent's reasoning path, not just output
3. **Boundary testing** -- deliberately give ambiguous or adversarial inputs
4. **Cost monitoring** -- track token usage per task to catch runaway agents

**The eval mindset from earlier weeks applies here.** You're evaluating an agent, not just code.

---

# Hands-on Lab

> Build agents using the 6 patterns and the Agent SDK

<!-- vertical -->

<!-- .slide: class="dense" -->

## Exercise 1: Build an Agent (30 min)

Choose **one** of the 6 patterns and implement it with the Claude Agent SDK:

**Option A -- Prompt Chaining:**

Build an agent that (1) reads a function, (2) generates a docstring, (3) validates the docstring matches the function signature.

**Option B -- Evaluator-Optimizer:**

Build an agent that (1) writes a unit test, (2) evaluates if the test is meaningful (not trivially passing), (3) revises until the evaluator approves.

**Option C -- Routing:**

Build an agent that classifies input as "bug report," "feature request," or "question" and routes to specialized handlers.

---

# This Week's Deliverables

<!-- vertical -->

## Due This Week

**Week 12 Quiz** (pre-class) -- Agent Architectures & SDK concepts

**P3 Sprint 3** -- continue your pair project

**Recommended:**
- Try at least one Agent SDK pattern from the lab
- Experiment with multi-agent coordination in your P3 project

---

# Next Week Preview

<!-- vertical -->

## Week 13: AI Security & Code Quality

- Security of AI-generated code (45% have OWASP vulnerabilities)
- The 8-gate security pipeline
- Slopsquatting and novel AI threats
- Ethics, IP, and professional responsibility
- AI code review automation
- Prompt caching & cost optimization
- **Demo preparation workshop** for P3

**P3 Sprint 4.**

---

# Resources

<!-- vertical -->

## Required Reading

<!-- .slide: class="dense" -->

| Resource | URL |
| ---------- | ----- |
| Building Effective Agents | [anthropic.com/engineering/building-effective-agents](https://www.anthropic.com/engineering/building-effective-agents) |
| Claude Agent SDK Overview | [platform.claude.com/docs/en/agent-sdk/overview](https://platform.claude.com/docs/en/agent-sdk/overview) |
| Claude Agent SDK Quick Start | [platform.claude.com/docs/en/agent-sdk/quickstart](https://platform.claude.com/docs/en/agent-sdk/quickstart) |
| Tool Use (Function Calling) | [platform.claude.com/docs/en/build-with-claude/tool-use/overview](https://platform.claude.com/docs/en/build-with-claude/tool-use/overview) |
| Agent SDK Permissions | [code.claude.com/docs/en/agent-sdk/permissions](https://code.claude.com/docs/en/agent-sdk/permissions) |
| Agent SDK Hooks | [code.claude.com/docs/en/agent-sdk/hooks](https://code.claude.com/docs/en/agent-sdk/hooks) |

<!-- vertical -->

## Recommended Reading

<!-- .slide: class="dense" -->

| Resource | URL |
| ---------- | ----- |
| Claude Agent SDK Demos | [github.com/anthropics/claude-agent-sdk-demos](https://github.com/anthropics/claude-agent-sdk-demos) |
| Prompt Chaining Guide | [docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/chain-prompts](https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/chain-prompts) |
| Building a C Compiler with Parallel Claudes | [anthropic.com/engineering/building-c-compiler](https://www.anthropic.com/engineering/building-c-compiler) |
| Multi-Agent Research System | [anthropic.com/engineering/multi-agent-research-system](https://www.anthropic.com/engineering/multi-agent-research-system) |
| Writing Effective Tools for Agents | [anthropic.com/engineering/writing-tools-for-agents](https://www.anthropic.com/engineering/writing-tools-for-agents) |

<!-- vertical -->

## Reference Reading

<!-- .slide: class="dense" -->

| Resource | URL |
| ---------- | ----- |
| Mapping the Mind of a Large Language Model | [anthropic.com/research/mapping-mind-language-model](https://www.anthropic.com/research/mapping-mind-language-model) |
| Tracing the Thoughts of a Large Language Model | [anthropic.com/research/tracing-thoughts-language-model](https://www.anthropic.com/research/tracing-thoughts-language-model) |
| Constitutional AI | [anthropic.com/research/constitutional-ai-harmlessness-from-ai-feedback](https://www.anthropic.com/research/constitutional-ai-harmlessness-from-ai-feedback) |
