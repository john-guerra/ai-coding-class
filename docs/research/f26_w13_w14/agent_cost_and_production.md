# Agent cost and production: research for the W14 deck

Researched 2026-11-30 for CS 6983 Week 14 ("Production & Course Synthesis", Dec 7–11, 2026).
Inputs read: `slides/14_Production_Synthesis/index.md`, `course/assessments/week14-emerging-ai-engineering-quiz.md`, and `docs/research/AI coding monitor handoff for the class agent.md`, whose claims are treated as unverified leads.
Every source below was opened during this session. Where a figure reached me second-hand, the entry says so. Local Claude Code version: v2.1.333.

---

## 1. Summary

1. **The unit that matters is cost per completed task, not price per token.** Three independent sources this year show cheap tokens failing to give cheap tasks:
   - The Batch: Gemini 4 Hydrogen produced 304M output tokens on the Intelligence Index tests, against 205M for Carbon.
   - Fortune: agentic models use far more tokens per task, so falling inference prices may not lower enterprise bills.
   - *The Harness Effect* (arXiv 2607.06906): changing only the orchestration layer cut cost per task by 41%. That is a larger change than switching between any of the models it tested.

   The nuance students need: on The Batch's figures, Hydrogen still cost less *per task* than Carbon ($3.16 vs $5.48), while scoring lower (54 vs 60). More output tokens did not mean more cost. The point is that you only know once you measure.
2. **Token-maxing vs token-saving is a real, sourced debate.**
   - *For spending more tokens:* Anthropic found that token usage explains 80% of performance variance in its multi-agent research system. Boris Cherny says Claude Code chose agentic search "at the cost of latency and tokens."
   - *Against:* Gergely Orosz calls tokenmaxxing a gamed metric. Legora's CTO compares it to lines of code. Uber spent its 2026 AI budget in four months. ETH Zurich found that AGENTS.md files raise cost by more than 20% without improving success. Jellyfish's data shows roughly 2x productivity for 10x tokens (second-hand).
   - *Simon Willison's Nov 24 post does not cover this debate.* His relevant posts are about pricing and spend caps.
3. **Both handoff cost mechanisms check out:**
   - Code Mode is real, experimental, off by default and needs v2.1.323+. Anthropic has published no savings numbers. The only figures are one user's informal test, reported by InfoQ.
   - Antigravity's Orchestrator is real. Google reports "near-Carbon" success, 24% less quota and 19% faster. It is vendor-reported, the benchmark version is inconsistent across Google's own posts (Terminal-Bench 4.0 vs 4.1), and no task count is given.
4. **Several W14 cost facts are out of date:**
   - Cache reads are now 0.05x on Opus 5.5 and Sonnet 5.5, and 0.025x on Fable 5.2. They are no longer a flat "90% off".
   - The minimum cacheable prefix is 512 tokens on current models, not 1024.
   - Opus 5.5 costs only 2x Sonnet 5.5, and Haiku 5.5 has a price jump above 100K-token prompts.
   - `/cost` is now an alias of `/usage`.
5. **The slide "Claude Code's Context Management IS RAG" is misleading as written.** Anthropic's own context-engineering post contrasts Claude Code's "just in time" glob/grep retrieval with "embedding-based pre-inference time retrieval". Boris Cherny says early Claude Code used RAG with Voyage embeddings and the team dropped it for agentic search. Your understanding is correct. Reframe the slide rather than delete it, because retrieval is still the right lens.
6. **The tools for a cost-per-task lab all exist today:**
   - `/usage` (aliases `/cost` and `/stats`)
   - `claude -p --output-format json`, which returns `total_cost_usd` and a per-model breakdown
   - `--model`, `--effort` and `--max-budget-usd`
   - OpenTelemetry `claude_code.api_request` events, which carry `cost_usd`, `duration_ms` and token counts

   Code Mode can only be compared interactively, because it does not run with `-p`.

---

## 2. Findings by topic

### 2.1 Token-maxing vs token-saving

**Arguments for spending more tokens:**

- **Anthropic, multi-agent research system (Jun 13, 2025).** "We found that token usage by itself explains 80% of the variance." It also reports that agents use about 4× the tokens of chat, and multi-agent systems about 15×. The value of the task must be "high enough to pay for the increased performance." https://www.anthropic.com/engineering/multi-agent-research-system
- **Boris Cherny on Claude Code's search design (Latent Space, May 7, 2025).** Agentic search gives "really awesome search without security downsides" "at the cost of latency and tokens." This makes the RAG slide a token-maxing example too. https://www.latent.space/p/claude-code
- **YC's Regan Bell**, quoted as "definitely token maxing", meaning spend now and optimize later. This reached me only through a search-result summary of a BigGo article, which I did not open. Treat it as unverified.

**Arguments for spending fewer tokens:**

- **Gergely Orosz, "The Pulse: 'Tokenmaxxing' as a weird new trend" (Apr 16, 2026).** Developers at "Meta, Microsoft, Salesforce and other large companies" are "purposefully burning tokens (and money!)" to hit usage metrics. The post is paywalled; only the teaser was visible. https://newsletter.pragmaticengineer.com/p/the-pulse-tokenmaxxing-as-a-weird
- **Jacob Lauritzen, CTO of Legora, on Tessl's AI-Native Dev podcast (ep. 126, Oct 6, 2026).** He compares token metrics to lines of code. "Are the teams delivering great stuff really quickly?" He warns of engineers who "would just burn tokens to burn tokens." https://tessl.io/podcast/126
- **Uber (Fortune, May 26, 2026).** Uber used up its 2026 AI coding budget in four months, which the article links to an internal usage leaderboard. COO Andrew Macdonald said the link between Claude Code usage and consumer features "is not there yet." Fortune also notes that agentic models use far more tokens per task, so cheaper tokens may not lower costs. https://fortune.com/2026/05/26/uber-coo-ai-spending-tokens-claude-code/
  - The $1,500 per-employee cap appears only in secondary reports (Analytics India Mag and others), and Fortune does not mention it. It is NOT verified from a primary source.
- **"The Harness Effect" (arXiv 2607.06906, v1 Jul 8, 2026, v2 Oct 5, 2026; preprint).** The paper defines token maxing as "buying capability with tokens." In a controlled swap of the orchestration layer (22 tasks, six models):
  - cost per task fell from $0.21 to $0.12 (−41%);
  - tokens per task fell from 14.2k to 8.8k (−38%);
  - median wall time fell from 48s to 27s;
  - quality stayed roughly flat (0.78 → 0.81; the authors call this directional).

  The sample is small. https://arxiv.org/abs/2607.06906
- **ETH Zurich, "Evaluating AGENTS.md" (arXiv 2602.11988, v3 Sep 29, 2026).** Context files "do not generally improve task success rates" and raise inference cost by "over 20% on average." This relates directly to the course's CLAUDE.md teaching. https://arxiv.org/abs/2602.11988
- **Jellyfish (Nicholas Arcolano), as reported by a WorkOS blog (Aug 5, 2026).** This is second-hand, a talk summary.
  - Top-decile engineers are about 2x as productive as the median but use about 10x the tokens.
  - Cost per merged PR is $0.28 in the lowest usage tier and $89.32 in the highest.

  https://workos.com/blog/nicholas-arcolano-jellyfish-token-maxing-diminishing-returns

**Simon Willison:**

- The Nov 24, 2026 post ("Three LLM inflection points") is about capability, not cost. It contains no token economics. https://simonwillison.net/2026/Nov/24/llm-inflection-points/
- His cost-relevant posts:
  - **Sep 22, 2026.** "The price for cache reads fell 60%," which matters because "90%+ of input tokens are processed at cached token prices" in long agentic conversations. Two failed Opus 5.5 `max` runs "each cost me $2.56 and took nearly 20 minutes." https://simonwillison.net/2026/Sep/22/opus-and-sol-and-luna/
  - **Jul 26, 2026.** Vendors should offer strict caps on API keys. https://simonwillison.net/2026/Jul/26/relay-market/
  - **Aug 9, 2026.** Coding-agent patterns made free or subsidized tokens "prohibitively expensive." https://simonwillison.net/2026/Aug/9/github-models-is-now-retired/

**The Batch:** the Nov 27 piece is the source of the output-token caveat (§2.2b). I did not find a Batch item on "token-maxing" as such.

**Synthesis for students:** both sides agree on the denominator; they disagree only about the numerator. Spending more tokens is rational when it buys a completed task worth more than its cost (Anthropic's framing). It is wasteful when the token count itself becomes the target (Orosz, Lauritzen, Uber). The measurable quantity is **$ (and minutes) per accepted task**.

### 2.2 Two approaches to agent cost

#### (a) Code Mode in Claude Code: batch the tool calls

**Primary source:** https://code.claude.com/docs/en/code-mode

**What it is and how to turn it on:**

- "Code Mode is experimental and off by default. It may change or be removed in any release."
- Claude writes JavaScript that makes tool calls. "One piece of code can run commands in parallel, use one result in the next call, and return the part of the output that Claude needs to read."
- Enable it with `CLAUDE_CODE_EXPERIMENTAL_CODE_MODE=1`. Project settings cannot turn it on.
- Requirements:
  - v2.1.323+ (cloud providers need v2.1.331+);
  - Opus 5.5, Sonnet 5.5, Haiku 5.5 or Fable 5.2;
  - **an interactive terminal session only**: not the VS Code panel, the Desktop app or cloud sessions;
  - no gateways, no ZDR, no HIPAA.
- With OpenTelemetry events or metrics on, it needs v2.1.329+, and **tracing must stay off.**
- The docs recommend it for "a change that repeats across many files", for searches that need filtering, and for independent commands.

**Safety trade-off** (a good bridge to the W13 security material):

- In auto mode, "the classifier reviews each piece of code before it runs, not each tool call. It doesn't see values computed at run time."
- Deny/ask rules and `PreToolUse` hooks still apply to each call by its tool name.

**Evidence on savings:**

- InfoQ (Nov 2026): Anthropic "has published no token or latency figures for Code Mode." https://www.infoq.com/news/2026/11/claude-code-mode/
- InfoQ cites one user's informal test (@bolyki on X, eight Sonnet 5.5 runs; I did not open the X post):
  - "Same results every time"
  - "Context 20-25% smaller"
  - on the bigger task, "37% fewer tokens, 19% lower cost"
  - "it is not faster, and on a tiny task it cost more"
- The often-quoted "150,000 → 2,000 tokens" figure comes from Anthropic's separate post on code execution with MCP, not from Code Mode (per InfoQ).

**Discrepancy:** InfoQ says Code Mode does not work on Amazon Bedrock. The current docs say cloud providers are supported from v2.1.331. Follow the docs.

#### (b) Antigravity Orchestrator: route steps to a cheaper model

**Primary docs:** https://antigravity.google/docs/models

- On Google AI Pro and Ultra, the planner can be Gemini 4 Neon (the default), Gemini 4 Carbon, or Claude Opus 5.5.
- The executor can be **Gemini 4 Hydrogen (the default)**, Gemini 4 Neon, or Claude Sonnet 5.5.
- Gemini Enterprise runs only Carbon (High) as planner with Hydrogen (High) as executor.
- If the executor "runs into friction", for example "a verification step that fails twice", it "hands control back to the planner."
- The docs page itself gives no numbers. It only says the setup is "faster and using fewer tokens than running the planner alone."

**Google's numbers:**

- Google blog (Hydrogen launch): Orchestrator "reached near-Carbon task success rates" while "consuming 24% less quota and completing 19% faster." This blog says **Terminal-Bench 4.0**. https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-hydrogen/
- The Antigravity blog gives the same figures but attributes them to **Terminal-Bench 4.1**. https://antigravity.google/blog/gemini-4-hydrogen-in-google-antigravity
- Neither post gives the task count, number of runs, Carbon's baseline success rate, how quota was measured, or the thinking levels used.
- Hydrogen API price: $1.50 input / $7.50 output per MTok.

**The Batch caveat (Nov 27, 2026):** "Hydrogen generated 304 million output tokens over the Intelligence Index's tests, compared with Carbon's 205 million" (Hydrogen at xhigh). "Hydrogen's lower price doesn't always mean fewer tokens." https://www.deeplearning.ai/the-batch/carbon-hydrogen-neon-oh-my

The same article gives per-task figures:

| Model (setting) | Intelligence Index score | Time | Cost per task |
| --- | --- | --- | --- |
| Hydrogen (xhigh) | 54 | 14.9 min | $3.16 |
| Neon (xhigh) | 61 | 25.8 min | $6.44 |
| Carbon (high, introductory price) | 60 | 32 min | $5.48 |

**Read the caveat precisely.** More output tokens did *not* make Hydrogen more expensive per task on this index; it bought a cheaper, lower-scoring result. The lesson is "measure per task and per quality level," not "Hydrogen costs more."

**Unverified:** a DEV Community post claims Carbon API pricing doubles on Dec 1, 2026 and cites no primary source. Do not use it. https://dev.to/techlift-solutions/orchestrator-saves-24-quota-then-carbon-doubles-100-on-dec-1-does-googles-ai-math-add-up-3bd5

**The Claude Code equivalent students already have:**

- `opusplan` "uses `opus` during plan mode, then switches to `sonnet` for execution." https://code.claude.com/docs/en/model-config
- Subagents can set `model: haiku`. https://code.claude.com/docs/en/costs
- **Hidden cost of routing inside one session:**
  - "Each model has its own cache. Switching models recomputes the entire request even when the content is identical."
  - With `opusplan`, "each plan-mode toggle is a model switch and starts a fresh cache."
  - So routing can *lose* money on long contexts. https://code.claude.com/docs/en/prompt-caching

#### The key idea: cost per task

| Source | What it shows |
| --- | --- |
| The Batch, Nov 27 | Per-task cost and per-token price rank models differently |
| Harness Effect | The harness moved cost per task more than model choice did |
| Anthropic's agent-cost guidance (Claude Code costs page) | Use `/usage`; pick the model per job; delegate verbose work to subagents |

The Claude Code docs also warn that agent teams use "approximately 7x more tokens than standard sessions when teammates run in plan mode." https://code.claude.com/docs/en/costs

### 2.3 Current Claude facts the W14 deck relies on

#### Model lineup

Source: https://platform.claude.com/docs/en/about-claude/models/overview (fetched 2026-11-30)

| Model | API ID | Input / output per MTok | Default effort | Context | Latency |
| --- | --- | --- | --- | --- | --- |
| Claude Fable 5.2 | `claude-fable-5-2` | $8 / $40 | high | 1M | Moderate |
| Claude Opus 5.5 | `claude-opus-5-5` | $4 / $20 | medium | 1M | Moderate |
| Claude Sonnet 5.5 | `claude-sonnet-5-5` | $2 / $10 | high | 1M | Fast |
| Claude Haiku 5.5 | `claude-haiku-5-5` | $0.10 / $0.50 (prompts up to 100K); $0.50 / $2.50 (over 100K) | medium | 1M | Fastest |

- All four have 128K max output.
- The page recommends: "start with Claude Opus 5.5 for most workloads"; use Fable 5.2 for "demanding reasoning and long-horizon agentic work."
- Claude Code's default model is Opus 5.5 on Pro, Max, Ultra, Team, Enterprise and the API (Foundry defaults to Sonnet 5.5). https://code.claude.com/docs/en/model-config
- In Claude Code, Fable 5.2, Opus 5.5, Sonnet 5.5 and Haiku 5.5 all default to `medium` effort. This differs from the API defaults in the table, where Fable 5.2 and Sonnet 5.5 default to `high`.

#### Pricing details

Source: https://platform.claude.com/docs/en/about-claude/pricing

- **Cache writes:** 1.25x the base input price for a 5-minute TTL, 2x for 1 hour.
- **Cache reads:** 0.1x the base input price on most models, but:
  - 0.05x on Opus 5.5 and Sonnet 5.5 ($0.20 and $0.10 per MTok);
  - 0.025x on Fable 5.2 and 5.1 ($0.20 and $0.25 per MTok).
- **Batch API:** 50% off.
- **Fast mode:** Opus 5.5 $8/$40, Fable 5.2 $16/$80.
- **Data residency:** `inference_geo: "us"` costs 1.1x.
- **Tokenizer:** Claude 4.7 and later use a tokenizer that produces "approximately 30% more tokens for the same text." Token counts are not comparable with older models.
- **Haiku 5.5's 100K threshold:** a request's prompt length "counts all of its input tokens, including cache reads." Claude Code contexts can exceed 100K, which moves Haiku into the 5x tier.

#### Prompt caching mechanics

Source: https://platform.claude.com/docs/en/build-with-claude/prompt-caching

- The default TTL is 5 minutes, with a 1-hour option. "The cache is refreshed for no additional cost each time the cached content is used."
- Minimum cacheable prefix:
  - 512 tokens on Fable 5.x, Opus 5.5, Opus 5, Sonnet 5.5 and Haiku 5.5;
  - 1,024 on Opus 4.8, Sonnet 5 and Sonnet 4.6;
  - 2,048 on Opus 4.7;
  - 4,096 on Opus 4.5/4.6 and Haiku 4.5.
  - "Shorter prompts cannot be cached", silently.
- Up to 4 breakpoints. Automatic caching is available as a single top-level `cache_control` field.
- Invalidation follows the order `tools` → `system` → `messages`: a change at one level invalidates that level and everything after it.
- **The "90% / 85%" origin:** Anthropic's launch post says caching reduces "costs by up to 90% and latency by up to 85% for long prompts." Its own table shows 31–79% lower time to first token. https://claude.com/blog/prompt-caching (the page shows an Aug 2025 date with a Dec 2024 update note, which is inconsistent). The current docs do not repeat the 85% figure.

#### How Claude Code uses the cache

Source: https://code.claude.com/docs/en/prompt-caching

- Request layers are ordered so stable content comes first: system prompt and tools, then project context (CLAUDE.md), then the conversation.
- **Invalidators:**
  - switching models (including `opusplan` toggles and automatic fallback);
  - changing effort on most models (but not on Opus 5.5, Sonnet 5.5, Haiku 5.5 or Fable 5.1+ with an API key or subscription);
  - toggling fast mode;
  - MCP changes when tool search is off;
  - compaction;
  - upgrading Claude Code.
- **TTL:** one hour for the main conversation on a subscription within plan usage; five minutes otherwise. Configurable with `promptCacheTtl` or `CLAUDE_CODE_PROMPT_CACHE_TTL`.
- Subagents get their own cache with a 5-minute TTL by default.
- `/usage` shows a "Prompt cache (main)" line (v2.1.251+) with hit percentage and misses.

#### Cost controls in Claude Code

Sources: https://code.claude.com/docs/en/cli-reference and https://code.claude.com/docs/en/costs

- **`--max-budget-usd`:** "Stop the run once estimated spend on API calls reaches this amount (print mode only)."
  - It checks a *client-side estimate*, and "spend can pass the cap."
  - Subagent spend counts toward the cap.
  - The deck's `claude -p "…" --max-budget-usd 5.00` example is correct.
- **`--max-turns`:** print mode only.
- **`--fallback-model`:** exists.
- **Enterprise baseline from the costs page:** "around $13 per developer per active day and $150-250 per developer per month, with costs remaining below $30 per active day for 90% of users."
- The costs page still says "Sonnet handles most coding tasks well and costs less than Opus. Reserve Opus for complex architectural decisions." This is accurate, but the gap is now only 2x on price.

### 2.4 "Claude Code's Context Management IS RAG": verdict

**Verdict: misleading as written.** Your understanding is supported by primary sources.

- **Anthropic, "Effective context engineering for AI agents" (Sep 29, 2025).** The post contrasts "embedding-based pre-inference time retrieval" with "just in time" strategies. It says Claude Code "employs this hybrid model": "CLAUDE.md files are naively dropped into context up front, while primitives like glob and grep allow it to navigate its environment and retrieve files just-in-time, effectively bypassing the issues of stale indexing." https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents
- **Boris Cherny, creator of Claude Code, on Latent Space (May 7, 2025):**
  - "very, very early versions of Claude actually used RAG"
  - "I think we were just using Voyage"
  - "we landed on just agentic search"
  - "It outperformed everything. By a lot," which he immediately qualifies as "just vibes, so internal vibes"
  - The drawbacks he gives for indexing: "the code drifts out of sync" and "this index has to live somewhere"

  https://www.latent.space/p/claude-code
- **Current Claude Code docs** describe built-in search as "Find files by pattern, search content with regex." The precise navigation option is LSP-based code-intelligence plugins. I found no embedding index in the official docs. https://code.claude.com/docs/en/how-claude-code-works and https://code.claude.com/docs/en/costs (code intelligence section)
- **Counter-evidence worth showing:** Kuba Rogut (turbopuffer), "Benchmarking semantic code retrieval on Claude", AI Engineer Europe 2026. In a 50-task experiment:
  - file precision was 65% for stock Claude Code and 87% with windowed reads plus semantic search;
  - stock Claude Code had the highest file recall;
  - "Retrieval precision and recall are not answer accuracy or task completion."
  - Cursor's own figures are cited there, not measured by Rogut.

  https://ai.engineer/talks/zKk7sDMGDEQ-benchmarking-semantic-code-retrieval-on-claude

**How to reframe the slide.** "Retrieval-augmented" is broadly true, since Claude Code retrieves then generates. But the slide equates Claude Code with the embed → vector search → top-k pipeline shown two slides earlier, which Anthropic explicitly says it is not. A better slide is **"Two ways to retrieve":**

| | Index-time retrieval (embeddings and a vector DB) | Query-time agentic search (glob/grep/read in a loop) |
| --- | --- | --- |
| Speed and cost | Fast and cheap per query | Spends latency and tokens |
| Weaknesses | Stale index; the index must be hosted (a security concern) | Literal matching; weaker on conceptual queries |
| Fits | Student P3 apps that search user content | Claude Code |

Student P3 apps that search their own user content still need the first column. That keeps the rest of the RAG section relevant.

### 2.5 Codex CLI: remote and long-running sessions (brief comparison)

- **Codex Cloud:** "Each task has its own workspace and can keep working while your computer is asleep." A "published environment lets you reuse the same setup across tasks." Time limits are not stated. https://learn.chatgpt.com/docs/cloud
- **DevDay (TechCrunch, Sep 29, 2026):** cloud environments became "more persistent and configurable, rather than treating each cloud task as an isolated remote sandbox." The CLI added voice control and an `/agents` view for tracking several tasks. https://techcrunch.com/2026/09/29/openai-gives-codex-reusable-cloud-environments-that-work-across-devices/
- **Codex changelog:** https://learn.chatgpt.com/codex/changelog
  - **CLI 0.171.0 (Nov 20, 2026):**
    - "`codex exec --remote <ADDR>` to start or resume noninteractive sessions on an existing app server"
    - `/rc` and `/remote` commands
    - "graceful agent-tree suspension and recovery"
    - "Expose thread costs in statusline state"
  - **CLI 0.172.0 (Nov 24, 2026):** remote sessions preserve working directories across operating systems, and Codex names the API spend limit that was hit.
- **OpenAI, "Work with Codex from anywhere" (May 14, 2026):** you can steer local or remote Codex sessions from the phone through an encrypted relay. https://openai.com/index/work-with-codex-from-anywhere/
- **Claude Code counterparts, for one comparison slide:** cloud execution on "Anthropic-managed VMs", and Remote Control, which runs on your machine but is "controlled from a browser." https://code.claude.com/docs/en/how-claude-code-works

**Teaching angle:** long-running remote sessions change the cost model from "watch it" to "budget it". Both tools now surface spend in the status line: Codex's thread costs, and Claude Code's `/usage` and status-line cost field.

### 2.6 Commands and telemetry for a cost-per-task exercise (verified)

| Tool | What it gives | Caveats | Source |
| --- | --- | --- | --- |
| `/usage` (aliases `/cost`, `/stats`) | Session block: "Estimated cost", API and wall duration, "Usage by model" (input, output, cache read, cache write), and a "Prompt cache (main)" line | Computed locally at list price. For subscribers "the session cost figure isn't relevant for billing". The token counts are still valid. Resets on `/clear`. Covers the main conversation only for the cache line | https://code.claude.com/docs/en/costs, https://code.claude.com/docs/en/commands |
| `claude -p "<task>" --output-format json` | `total_cost_usd` and a per-model cost breakdown, plus `usage` and `session_id` | "client-side estimates". With `--continue`/`--resume` it reports the whole conversation's total | https://code.claude.com/docs/en/headless |
| `--model`, `--effort`, `--max-budget-usd`, `--max-turns` | Vary the treatment and cap the spend | Budget and turns are print mode only. The budget can be overshot | https://code.claude.com/docs/en/cli-reference |
| OpenTelemetry: `CLAUDE_CODE_ENABLE_TELEMETRY=1`, `OTEL_METRICS_EXPORTER=console`, `OTEL_LOGS_EXPORTER=console` | Metrics `claude_code.cost.usage` and `claude_code.token.usage` (type input/output/cacheRead/cacheCreation; attributes model, effort, agent.name, skill.name). Event `claude_code.api_request` with `cost_usd`, `duration_ms` and token fields | Cost is an "Estimated cost in USD". Traces are beta and must stay off for Code Mode | https://code.claude.com/docs/en/monitoring-usage |
| `/context` | What is filling the context window | — | https://code.claude.com/docs/en/commands |
| `/insights` | An HTML report on usage patterns | It spends tokens itself | https://code.claude.com/docs/en/costs |

---

## 3. Handoff verdict table

| # | Handoff claim | Verdict | Evidence and notes |
| --- | --- | --- | --- |
| 1 | Code Mode is experimental, needs v2.1.323+, and is off by default | VERIFIED | Code Mode docs. Also requires a 5.5-series model or Fable 5.2 and an interactive terminal only |
| 2 | Code Mode writes one JS script running many tool calls in parallel or chained, and only needed output returns | VERIFIED | Code Mode docs |
| 3 | Anthropic has published no savings figures | VERIFIED | InfoQ says so explicitly. The docs page has no figures |
| 4 | An informal test found context 20–25% smaller and cost 19% lower on a large task, but higher on a tiny one | VERIFIED (second-hand) | InfoQ quoting @bolyki, eight Sonnet 5.5 runs. Also "37% fewer tokens" and "not faster". I did not open the X post |
| 5 | In auto mode the classifier reviews the whole script and can't see runtime values | VERIFIED | Code Mode docs, "Permission checks" |
| 6 | Orchestrator: a strong model plans, a cheap fast model (Hydrogen) edits, and control returns to the planner when stuck | VERIFIED | Antigravity models docs. Hydrogen is the default executor. The default planner is Neon on Pro/Ultra; Carbon is the planner in Enterprise and in Google's benchmark |
| 7 | "Near-top Terminal-Bench success with 24% less quota and 19% less time" | VERIFIED, with caveats | Google's wording is "near-Carbon" and "19% faster". Vendor-reported. Terminal-Bench 4.0 (blog.google) vs 4.1 (Antigravity blog). No task count or baseline is given |
| 8 | The Batch: Hydrogen produced more output tokens than Carbon | VERIFIED | 304M vs 205M (Intelligence Index, Hydrogen at xhigh). But Hydrogen was still cheaper per task ($3.16 vs $5.48, scoring 54 vs 60) |
| 9 | Claude Ship (beta, Nov 23): PR Steward fixes CI and conflicts; Claude Approvals approves under a policy file, "smarter CODEOWNERS" | VERIFIED | Anthropic article, Nov 23, 2026. PR Steward is "designed not to approve or merge". The article does not name the policy file |
| 10 | Preprint: compaction summaries in Claude Code and Codex pass as the user's words; 91% attacker admission | VERIFIED | arXiv 2611.32194 (submitted Nov 24, 2026; not peer reviewed): "admits the notice's account in 91% of cases" |
| 11 | Gemini 4 Hydrogen released | VERIFIED | blog.google. The launch date (around Nov 12) comes from search results only |
| 12 | llama.cpp 1.0 released | VERIFIED | Hugging Face blog, Nov 13, 2026 |
| 13 | Claude Code Review is now generally available | VERIFIED | The Claude Ship article calls Code Review "generally available" |
| 14 | Codex CLI has remote, long-running sessions | VERIFIED | Codex changelog 0.171.0 / 0.172.0 (Nov 20 / 24) and Codex Cloud docs |
| 15 | MIT's Sam Madden on specs and verification in CS teaching | VERIFIED | Daily Cardinal, Nov 12, 2026: "train engineers who think about how to specify software, verify that software meets the requirements" |
| 16 | Gemini 4 Neon is available in Antigravity | VERIFIED | Antigravity models docs (Neon is the default planner) |
| 17 | The class page lists P2 due "Thu Nov 12"; worth checking | VERIFIED that it is listed; no error found | `website/index.pug:228` and `course/schedule.md`. Nov 12, 2026 is a Thursday, so the date and weekday match. A deadline on a non-class day is a policy choice, not a mistake |
| 18 | Simon Willison's Nov 24 post as a source on the token debate | NOT FOUND | The post covers capability inflection points, not token economics. Use his Sep 22, Jul 26 and Aug 9 posts instead |

**Not in the handoff but useful:** the InfoQ article says Code Mode doesn't work on Bedrock. That is **CONTRADICTED** by the current docs (cloud providers are supported from v2.1.331).

---

## 4. Current W14 claims: valid, outdated, or wrong

| Deck location | Claim | Status | Fix |
| --- | --- | --- | --- |
| Prompt Caching: How It Works | "90% cheaper, 85% faster" | **Outdated / imprecise** | Savings vary by model: 90% (0.1x), 95% on Opus/Sonnet 5.5, 97.5% on Fable 5.2. The 85% is a 2024 "up to … for long prompts" launch claim; the measured TTFT cuts were 31–79%. Add the write premium: 1.25x (5 min) or 2x (1 h) |
| Prompt Caching Mechanics | "System prompt matches exactly" | **Incomplete** | The prefix covers tools → system → messages. Model switches, effort changes on older models, and MCP changes also invalidate |
| Prompt Caching Mechanics | TTL ~5 min | **Valid, incomplete** | Each hit refreshes it. A 1-hour option exists. Claude Code uses 1 h for the main conversation on subscriptions |
| Prompt Caching Mechanics | Minimum 1024 tokens | **Outdated** | 512 on all current models; 1,024–4,096 on older ones |
| Model Routing | Opus $$$ / Sonnet $$ / Haiku $; Opus slower | **Valid but stale ratios** | Opus 5.5 is $4/$20, Sonnet 5.5 $2/$10 (2x apart), Haiku 5.5 $0.10/$0.50 up to 100K prompts and 5x beyond. Add Fable 5.2 ($8/$40) as the top tier |
| Model Routing | Per-task figures: $0.001 / $0.01 / $0.10 | **Unsourced** | Replace with numbers students measure (§5) |
| Model Routing, Choosing the Right Model | "Route tasks to the cheapest model that can handle them" | **Valid but incomplete** | Add: measure cost *per completed task*; routing inside one session loses the cache; effort is a second dial; Claude Code now defaults to Opus 5.5 at `medium` |
| Managing Costs with Claude Code | `--max-budget-usd` | **Valid** | Add: print mode only, client-side estimate, can overshoot, subagents count |
| Solo Agent vs Full Harness | $9/20 min vs $200/6 h; DAW 3 h 50 m / $125 | **Valid** | Anthropic, Mar 24, 2026 (the DAW figure is $124.70). The article doesn't name the DAW model explicitly; it follows the Opus 4.6 update |
| Harness section quote | "Every component in a harness encodes an assumption…" | **Valid** | Same source |
| The Context Problem at Scale | "You can't feed 100M tokens into a 200K context window" | **Outdated number** | Current models have a 1M window. The point still holds for 100M. The file and token table has no source |
| Claude Code's Context Management IS RAG / Claude Code = RAG in Practice | Claude Code is a RAG pipeline | **Misleading** | See §2.4. Reframe as "Two ways to retrieve" |
| Quiz Q6 | "reducing cost by up to 90%" | **Outdated** | Use "to a fraction (10% or less) of the base input price, depending on the model", or test the prefix idea without a number |
| Quiz Q7 | Haiku / Sonnet / Opus routing | **Defensible, but untested by evidence** | Consider a cost-per-task calculation question (see §5) |
| Quiz Q8 | "caps the total token spend" | **Imprecise** | Use "stops the run when estimated USD spend reaches the cap (print mode)" |
| Quiz Q11 | Premise: "Claude Code's context management is a form of RAG" | **Rewrite** | For example: "Claude Code retrieves code at query time with Glob, Grep and Read instead of an embedding index. Which trade-off did Anthropic cite?" Correct answer: no stale index or hosted index, at the cost of latency and tokens |

---

## 5. Teaching recommendations

### 5.1 Restructure the cost section (about 15 minutes of lecture)

1. **"The bill is a product: tokens × price × tasks."** Show The Batch per-task table. Hydrogen is cheaper per token, uses more output tokens, and is still cheaper per task but scores lower. Ask: *what is cheap?*
2. **The token debate:** one slide with both columns (§2.1). Anthropic's 80% variance and the agentic-search trade-off on one side; Orosz, Lauritzen and Uber on the other. The resolution: measure $ per accepted task.
3. **Two ways to cut cost per task:**
   - Batch the tool calls: Code Mode. Fewer round trips and less context. Experimental, interactive only, with a classifier trade-off.
   - Route steps: Antigravity Orchestrator, `opusplan`, `model: haiku` subagents. A cheaper executor, but a cache reset on each model switch.
   - Plus the harness itself: the Harness Effect paper's −41%.
4. **Caching, corrected:** the per-model multiplier table and the invalidation list from the Claude Code docs.
5. **Retrieval, reframed:** the "Two ways to retrieve" slide.

### 5.2 In-class exercise: "What does one P3 feature cost?" (25 minutes, pairs)

**Goal:** measure cost per *accepted* task for one small P3 change under two or three treatments, and report $, tokens and wall time.

**Setup (5 min):**
- Pick a small feature or bugfix from the P3 backlog that has an acceptance check. A failing test is ideal: TDD from W10.
- Create one git worktree per treatment from the same commit, so every run starts from identical code. Note that the cache is per directory, so each worktree pays its own cache writes; this keeps runs comparable.

**Run (12 min).** Use the same prompt text in each worktree, for example:

```bash
time claude -p "Make test X pass without changing the test. Run the tests." \
  --model sonnet --effort medium \
  --max-budget-usd 2 --output-format json > run-sonnet-medium.json
```

Treatments, choose two or three:
- (a) `--model opus` vs `--model sonnet` vs `--model haiku`
- (b) the same model at `--effort low` vs `high`
- (c) a lean CLAUDE.md vs the team's full CLAUDE.md. This tests the ETH AGENTS.md finding.

Interactive alternative: run the task, then `/usage`, and record "Estimated cost", "Total duration (wall)", "Usage by model" and the "Prompt cache (main)" line.

Code Mode comparison (optional, interactive only): `CLAUDE_CODE_EXPERIMENTAL_CODE_MODE=1 claude`, with a 5.5-series model, v2.1.323+.

**Score (5 min).**
- Run the acceptance test. If it fails, the task isn't done: send one follow-up prompt (`--resume <session_id>`) and add its cost. With `--resume`, the JSON reports the conversation's whole total.
- Fill in one row per treatment: $, input / output / cache-read / cache-write tokens, wall time, attempts, pass or fail.
- Compute **$ per accepted task** and **minutes per accepted task**.

**Debrief (3 min).**
- Did the cheapest-per-token model win per task?
- Where did the tokens go: cache reads or output?
- Would you route this feature differently?

**Caveats to tell students:**
- All dollar figures are client-side list-price estimates. On the NEU Claude Enterprise plan the figure isn't billing, but token counts and relative comparisons are valid.
- A single run per treatment is anecdote. Pooling results across pairs gives a class-level comparison.
- Runs spend real allowance. Cap them with `--max-budget-usd`.
- Before class, check that students' Claude Code versions support the flags used. `--max-budget-usd` cap enforcement needs v2.1.217+ and the cache line in `/usage` needs v2.1.251+.

**Stretch for teams with observability interest:** set `CLAUDE_CODE_ENABLE_TELEMETRY=1 OTEL_METRICS_EXPORTER=console OTEL_LOGS_EXPORTER=console` and read the per-request `claude_code.api_request` events (`cost_usd`, `duration_ms`). This ties into the W14 monitoring section, since it is the same OpenTelemetry pattern as production app telemetry.

### 5.3 Codex: one comparison slide

Codex Cloud and `codex exec --remote` vs Claude Code cloud sessions and Remote Control. Production question: who watches a two-hour agent run, and what caps its spend?

### 5.4 Possible quiz items (unpublished quiz)

- **Cost-per-task calculation.** Model A costs $0.40 per attempt and passes 50% of the time; model B costs $0.70 per attempt and passes 100%. Which is cheaper per accepted task?
  - A: 0.40 / 0.5 = $0.80 expected, if attempts are independent.
  - B: $0.70.
  - Answer: B.
- **The cache-invalidation item:** which action makes the next Claude Code turn re-read the whole history uncached? Answer: switching models with `/model`.
- **The rewritten Q11** from §4.

---

## 6. Open questions

1. **Orchestrator benchmark details.** Terminal-Bench 4.0 or 4.1? How many tasks and runs, and what was Carbon's baseline? Google's posts disagree, and no independent replication was found.
2. **Measuring Antigravity in class.** Can students measure Orchestrator cost per task? Antigravity reports *quota*, not dollars. I did not verify what usage readout Antigravity exposes per task.
3. **Code Mode savings.** There is no Anthropic data and only one informal user test (n=8, Sonnet 5.5). It may also change or be removed before Dec 7. Re-check the docs page the week of class.
4. **Uber's $1,500 per-employee cap.** It appears only in secondary reports. Fortune, the primary report found, does not mention it.
5. **Regan Bell (YC) and Jellyfish figures.** The Regan Bell quote and the Jellyfish numbers are second-hand: search summaries and a vendor blog.
6. **Gemini 4 Carbon pricing.** The rumored Dec 1 price change has no primary source. The Batch lists Carbon's cost as an "introductory price", so per-task comparisons with Carbon may shift.
7. **Claude Code effort defaults.** The Claude Code docs say Fable 5.2 defaults to `medium`, while the API models page says `high`. This is likely a deliberate Claude Code override, but it is worth one line on a slide so students don't conflate the two.
8. **Student Claude Code versions.** Which versions are students on? Several features cited (the `/usage` cache line, Code Mode, `--max-budget-usd` enforcement) are version-gated.
