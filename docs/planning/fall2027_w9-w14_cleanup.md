# Fall 2027: Weeks 9–14 cleanup notes

Written Nov 30, 2026, after teaching W9–W11 in Fall 2026. Fix these before the next offering; don't change W9–W11 in Fall 2026 (taught, and their Canvas quizzes have been taken).

## Duplicate content to remove

**Hooks are taught four times** (the instructor noticed this in class):

| Deck | Section |
|------|---------|
| `slides/10_Claude_Code_Workflows/index.md` | "Hooks for Quality Enforcement": What Are Hooks?, Hook Types, two examples, **"Hooks vs. CLAUDE.md Rules"** |
| `slides/11_Claude_Code_Extensibility/index.md` | "Hooks Deep Dive": What Are Hooks?, Lifecycle Events, Configuring, Exit Codes, Examples, **"Hooks vs CLAUDE.md"** |
| `slides/12_Agent_Architectures/index.md` | "Hooks for Control" (Agent SDK hooks; this one is new material) |
| `slides/14_Production_Synthesis/index.md` | "Hooks: Block Bad Actions" / "Hooks: Automate Good Actions" |

Suggested fix: teach hooks once, in W11 next to skills and MCP. In W10, keep one slide that names hooks as a way to enforce quality, pointing ahead to W11. Remove the W14 hooks slides. Keep the SDK hooks slide in W12, with a reference back to W11.

The W10 quiz already tests hooks (PreToolUse/PostToolUse, exit codes). If hooks move entirely to W11, move those questions to the W11 quiz.

## Other overlaps found (lower priority)

- **MCP**: "What Is MCP?" appears in both W8 and W11.
- **Evals**: W10 (LLM-as-judge), W12 and W13 (both have a section titled "Agent Safety & Evaluation").
- **A separate evaluator agent** (writer/reviewer): W10, W11, W12 (evaluator-optimizer), W14 (planner/generator/evaluator).
- **AI code review**: W10 (claude-code-action), W11 (C.L.E.A.R.), W13 ("AI Code Review at Scale").
- **CI/CD**: W10, W13 (security gates), W14 (full pipeline).
- **Subagents and agent teams**: W11 and W12.

Some of these are deliberate revisiting (the evaluator idea at increasing scale). The ones with identical slide titles (hooks, MCP, evals) are not.

## Calendar

Fall 2026's W12 (Nov 23–24) ran into Fall Break and was merged into W13–W14. Plan the Fall 2027 calendar so no content week lands on the break.
