# Claude Design, Claude Duet, and OpenClaw: research for Weeks 13 and 14

Researched 2026-11-30 for CS 6983 (Fall 2026). I opened every URL cited here during this session. Where only secondary coverage exists, the text says so. "Not verified" means I could not confirm the claim from a page I opened.

## Summary

- **Claude Design** (Anthropic Labs, launched 2026-04-17 as a research preview, "beta on paid plans" as of the June and September 2026 updates). An agent that produces visual artifacts (prototypes, one-pagers, UI) governed by a **design system it extracts from your code or files**, then **hands the result to Claude Code** as structured input rather than a screenshot. The idea it represents: a design system becomes the agent's context, and design and code become one round-trip pipeline. The main public criticism has been usage cost and generic output when no design system is set.
- **Claude Duet** (Anthropic, announced 2026-10-21, waitlisted research preview, US, Pro/Max/Ultra). A **proactive, always-on personal agent**. It runs on its own cloud VM with a browser, checks your connected accounts every few hours, messages you first, and asks for approval before it sends, pays, signs, or deletes. It is a *personal work* agent, not a coding or team agent. I found **no independent evaluations or incidents** yet; all detail comes from Anthropic's own pages and launch-day news.
- **OpenClaw** (open source, MIT; created by Peter Steinberger; repo created 2025-11-24 as "Clawdbot", renamed Moltbot on 2026-01-27 after Anthropic's trademark concerns, then OpenClaw that same week). A **self-hosted, always-on personal agent** reached through WhatsApp, Telegram, Slack, iMessage and other channels, extended by community "skills" from the **ClawHub** marketplace. Its security problems in early 2026 are well documented: tens of thousands of internet-exposed gateways, a one-click token-theft RCE (CVE-2026-25253), and hundreds of malicious ClawHub skills (the "ClawHavoc" campaign delivering Atomic Stealer).
- **Teaching use:** the three form a progression in agent autonomy and trust. Design shows an agent producing artifacts under constraints, with a human reviewing. Duet shows a vendor-hosted proactive agent with approval gates outside the model. OpenClaw shows the same idea self-hosted and community-extended, where weak defaults, a skill marketplace, and prompt injection combined into real incidents. OpenClaw is the strongest W13 security case study. Design and Duet fit W14 ("where agents are going").
- **Lead not confirmed:** the brief says `docs/research/AI coding monitor handoff for the class agent.md` mentions a "duet agent". The file as it exists in the repo **does not contain the word "duet"** (checked with `grep -i duet`). Its byline is "Nov 30, 2026 · @John Alexis Guerra Gomez", and it says nothing about which agent produced it. It is therefore no evidence about what Claude Duet is or how it is used.

---

## 1. Claude Design

### Facts

| Fact | Detail | Source |
|---|---|---|
| Maker / launch | Anthropic Labs' first product, announced **2026-04-17** | [Anthropic: Introducing Claude Design by Anthropic Labs](https://www.anthropic.com/news/claude-design-anthropic-labs) |
| Status at launch | "available in research preview for Claude Pro, Max, Team, and Enterprise subscribers". Off by default for Enterprise. Uses subscription limits, with extra usage optional | same |
| Model at launch | Claude Opus 4.7 | same |
| Core features | Builds a **design system during onboarding from your codebase and design files**. Imports prompts, images, DOCX/PPTX/XLSX, codebases, and a web-capture tool. Inline comments, direct edits, "knobs". Org-scoped sharing. Export to URL, folder, Canva, PDF, PPTX, HTML. **"handoff bundle" passed to Claude Code with a single instruction** | same |
| June 17, 2026 update | Imports one or more design systems from a **GitHub repo**, design files, or uploads. Claude **checks its output against the design system before you see it**. An admin role can approve and lock one standard system. `/design-sync` pulls in the design system. Claude Code users "use `/design` to create, edit, and sync design projects". Handoff "continues from your existing work instead of starting over from a screenshot". Shares usage limits with the rest of Claude. More connectors (Adobe, Canva, Miro, Replit, Vercel, Wix, ...) | [claude.com: Claude Design now stays on brand for daily work](https://claude.com/resources/articles/claude-design-stays-on-brand-for-daily-work) |
| Sept 2026 update | "Claude Design now works inside any conversation with Claude", including Claude Code and the Artifacts tab. Decks moved to a separate **Claude Slides**. Status: "**in beta on paid plans**" | same |
| Current help/tutorial page | "Claude Design is available on every plan". Team/Enterprise owners toggle it under Organization settings > Artifacts. Claude Code can open a Claude Design prototype from a pasted link inside the repo | [Claude Academy: Using Claude Design for prototypes and UX](https://academy.claude.com/tutorials/using-claude-design-for-prototypes-and-ux) |

**Status conflict:** the September update says "beta on paid plans", while the undated academy tutorial says "available on every plan". I could not resolve which is current. Check claude.ai before stating plan availability in class.

### The idea it represents

1. **The design system as agent context.** This is the same move as CLAUDE.md, applied to visual decisions. Tokens, type, and components are stated once and enforced on every generation ("checks its output against them before you see it"). The academy page warns that without your components, "Claude draws its own version that only looks similar." That is the visual equivalent of a hallucinated API.
2. **Artifact handoff between agents.** Design produces a structured bundle (or link) that a *different* agent, Claude Code, consumes. The June update made this two-way (`/design` from Claude Code). Students have already seen this pattern as a subagent or pipeline boundary. Here the boundary crosses products.
3. **The course already does this.** `CLAUDE.md` and `docs/design/DESIGN_GUIDELINES.md` say the "Ink & Ochre" slide system was built with Claude Design, and `DESIGN_GUIDELINES.md` cites "the Claude Design `background-textures.html` appendix" as a source of truth. The course's own slides are a worked example of design system → agent-enforced output.

### Evidence of use and failures

- **Vendor-reported wins:** customer quotes in the launch post (Brilliant: "took 20+ prompts ... only required 2 prompts in Claude Design"; Datadog: idea to working prototype "before anyone leaves the room"). These are testimonials, not measurements ([Anthropic launch post](https://www.anthropic.com/news/claude-design-anthropic-labs)).
- **Usage cost at launch:** PCWorld's Ben Patterson used about 80% of his weekly Claude Design allowance on Pro in about 25 minutes. An accidental undo wiped his files, and his meter "hit zero" within about five minutes of rebuilding: "Those minutes cost me an entire week of Claude Design usage" ([PCWorld, 2026-04-17](https://www.pcworld.com/article/3117811/i-tried-claude-design-for-half-an-hour-im-already-locked-out-for-a-week.html)). The June update moved Design into the shared usage pool ([claude.com](https://claude.com/resources/articles/claude-design-stays-on-brand-for-daily-work)). Whether that fixed the cost complaint is not verified.
- **Generic output without a design system:** several blog reviews say this, but I did not open them, so I don't cite them. Anthropic's own tutorial states the underlying failure (lookalike components, missing facts such as real pricing) ([academy](https://academy.claude.com/tutorials/using-claude-design-for-prototypes-and-ux)).
- **No security incidents** specific to Claude Design turned up in my searches.

### Teaching angle (W14, about 15 min, or a W13 aside)

- **Demo (W14):** show the course's own Ink & Ochre design system, generate one slide or page with it, then hand it to Claude Code. Ask: what did the design system constrain, and what did the agent still invent?
- **Concept links:** design system ↔ CLAUDE.md/skills (persistent context); `/design`, `/design-sync` ↔ skills; handoff bundle ↔ subagent/pipeline contracts; "checks output against the system" ↔ an **eval/guardrail inside the generation loop** (W13 evals).
- **Discussion question:** "If the design system is enforced by the same model that generates the design, is that a test or a self-grade?" This connects to W13's grader types.

---

## 2. Claude Duet

### Facts

| Fact | Detail | Source |
|---|---|---|
| Maker / announce | Anthropic, **2026-10-21**. Safety post dated 2026-10-23 | [claude.com: Introducing Claude Duet](https://claude.com/blog/claude-duet) |
| Status | "A research preview is available by waitlist today, starting with US Pro, Max, and Ultra subscribers". iOS, Android, and claude.ai. Shares usage limits with the rest of Claude | same |
| Model | "We designed it around Claude Opus 5.5" | same |
| How it works | "Claude Duet comes to you first". "checks your connected accounts every few hours". Morning brief. Runs on "a virtual machine with its own browser, so it doesn't require your laptop or phone to be on". "carries over your memory, skills, and connected apps from your Claude account". 6,000+ connectors/plugins in the Claude Marketplace (Gmail, Slack, QuickBooks, Stripe, DocuSign, ...). Can buy through Stripe Link / Shop Pay | same |
| Approvals | Before it "sends a message, makes a payment, signs a document, or deletes anything", "it shows you exactly what it's about to do and waits for your approval". Some actions are blocked even with approval (trading securities, moving money between accounts). "Actions are approved by our auto mode classifier" | same |
| Security design | "never sees your passwords, browser cookies, or the sign-in tokens". Tokens are replaced with placeholders and a proxy outside the agent's VM inserts the real ones. The approval check "runs outside the model doing the work so instructions hidden in a page cannot affect the outcome". A sensitive-information classifier sorts data into "Never share" and "Needs consent to share". Task list with a page per task | [claude.com: Claude Duet Safety, Privacy, and Security](https://claude.com/blog/claude-duet-safety-privacy-and-security) |
| Stated limits | "it still might misread a thread or miscalibrate what's urgent". Personal errands weaker than work. "can't yet show you its browser". Safeguards "will occasionally miss something or flag a harmless message" | both posts above |
| Press | Positions Duet against Meta Muse, OpenAI Dots, Instinct, Grok Bot and others. Target users are professionals and small businesses. No independent testing in the article | [TechCrunch, 2026-10-22](https://techcrunch.com/2026/10/22/claude-duet-app-is-anthropics-bet-on-agents/) |

### The idea it represents

- **From pull to push.** Students' agents so far (Claude Code, Antigravity) act when prompted. Duet acts on a schedule, decides what deserves attention, and initiates the conversation. Attention triage is now part of the agent's job.
- **Agent with its own computer.** The VM with a browser, background tasks, and a task list is an always-on agent run as a managed service. It is the vendor-hosted counterpart to OpenClaw.
- **Safety moved outside the model.** Approval gates, a credential proxy, and a separate classifier sit outside the model doing the work, so a prompt-injected model cannot approve its own actions. This is the design answer to OWASP LLM06 Excessive Agency, which the W13 quiz already tests (`course/assessments/week13-ai-security-quiz.md`, Q2).
- **Correction to the brief:** Duet is not described as an agent that "works alongside a team". The launch post describes one personal app tied to one Claude account, and I found no team or multi-user mode.

### Evidence of use and failures

- **No independent evidence yet.** Everything above comes from Anthropic's pages or launch-day news restating them. I found no hands-on reviews, measurements, or incident reports specific to Duet, and no third-party post confirmed a Duet exploit. Present it as *announced design*, not proven behavior.
- **Related, verified residual risk:** Anthropic's own browser-agent research (on which Duet's injection defenses are based, per the Duet post) says "No browser agent is immune to prompt injection" and reports a **1.4%** attack success rate for Opus 4.5 with safeguards ([Anthropic, 2025-11-24](https://www.anthropic.com/research/prompt-injection-defenses)). An agent that reads your inbox every few hours runs that small rate against every email it reads.

### Teaching angle (W14 case study, or W13 discussion)

- **Design critique (W13):** give students the Duet safety post and ask them to map each control to an OWASP LLM risk: approval gate → LLM06 Excessive Agency, credential proxy → secrets exposure, sensitive-information classifier → LLM02 sensitive information disclosure, injection defenses → LLM01. Then ask what is left uncovered. Reading and drafting are unrestricted, so a summary can still be poisoned.
- **Concept links:** the "auto mode classifier" is the same mechanism students used in Claude Code's auto mode (W9). Approval-before-send is a hook-style PreToolUse gate. Carried-over "skills and memory" equal skills plus CLAUDE.md-style memory. Connectors are MCP.
- **Discussion question:** "Duet checks every few hours and counts against your usage limit. Who decides what is urgent, and what is the cost of a false positive versus a false negative?"

---

## 3. OpenClaw

### Facts

| Fact | Detail | Source |
|---|---|---|
| What it is | "an open-source AI assistant that runs on your own computer and meets you in the channels you already use". A Gateway is "the local control plane for sessions, tools, events, and channel connections". Channels include WhatsApp, Telegram, Slack, Discord, Signal, iMessage, and 20+ more. Skills and plugins are shared through **ClawHub**. Models are swappable, hosted or local | [github.com/openclaw/openclaw](https://github.com/openclaw/openclaw) |
| License / stewardship | MIT. Stewarded by the OpenClaw Foundation (501(c)(3)). About 395k stars | same. Repo API checked 2026-11-30: created **2025-11-24**, 395,490 stars, latest release **v2026.11.12** (published 2026-11-29) |
| Names | Original name **Clawdbot**. Rebranded to **Moltbot on 2026-01-27** "after Anthropic raised trademark concerns". **OpenClaw** by the end of that week | [Censys, 2026-01-31](https://censys.com/?p=3946) |
| Creator | Peter Steinberger. OpenAI hired him (announced 2026-02-15). Altman: OpenClaw "will live in a foundation as an open source project that OpenAI will continue to support" | [The Register, 2026-02-16](https://www.theregister.com/2026/02/16/open_ai_grabs_openclaw) |
| Current security model (docs) | One trust boundary per gateway, "not a hostile multi-tenant security boundary". Host installs bind to loopback, but **container images "default to an exposed bind"**. Unknown DM senders get a pairing code. `openclaw security audit` checks for drift from secure defaults | [docs.openclaw.ai/gateway/security](https://docs.openclaw.ai/gateway/security) |

### The idea it represents

A **self-hosted, always-on personal agent with a chat-app front end and a community skill marketplace**. It is the open-source, do-it-yourself version of what Duet sells as a service, and its growth was explosive (Censys saw exposed instances go from about 1,000 to more than 21,000 in under a week). It shows where agents are heading (persistent, multi-channel, extensible by markdown skills). It also shows what happens when that ships with permissive defaults to non-experts. The Register called it "vibe-coded into existence" ([The Register, 2026-02-09](https://www.theregister.com/2026/02/09/openclaw_instances_exposed_vibe_code/)). That is the author's editorial framing, but it fits a course called *Vibe Coding* uncomfortably well.

### What actually happened (verified timeline)

1. **Exposed gateways (late January to February 2026).**
   - Censys counted **21,639** publicly reachable instances on 2026-01-31, found by HTML titles "Moltbot Control"/"clawdbot Control" on default TCP/18789. Most "still require a token value" to interact. At least 30% appeared to be on Alibaba Cloud, with a visibility-bias caveat ([Censys](https://censys.com/?p=3946)).
   - The Hacker News reported more than 30,000 by 2026-02-08 and says the gateway bound to `0.0.0.0:18789` by default ([THN, 2026-02-08](https://thehackernews.com/2026/02/openclaw-integrates-virustotal-scanning.html)).
   - SecurityScorecard STRIKE reported just over 40,000 at report time, and **135,000+** by the time The Register wrote it up. 12,812 were vulnerable to an already-patched RCE at report time, rising to more than 50,000. The methodology is not described in the article ([The Register, 2026-02-09](https://www.theregister.com/2026/02/09/openclaw_instances_exposed_vibe_code/)).
   - *Caveat:* the counts use different methods and dates and are not comparable. "Exposed" does not mean "unauthenticated" (see Censys's token note). Today's docs say host installs bind to loopback, but container images still default to an exposed bind.
2. **One-click token theft leading to RCE, CVE-2026-25253.** Versions before **2026.1.29** took a `gatewayUrl` from a query string and "automatically makes a WebSocket connection without prompting", sending the auth token (CWE-669). Published 2026-02-01. The CVSS 3.1 vector AV:N/AC:L/PR:N/UI:R/C:H/I:H/A:H computes to 8.8 ([OSV](https://api.osv.dev/v1/vulns/CVE-2026-25253)). With the token, an attacker can reconfigure the gateway, including its sandbox and tool policies. The Register lists two more CVEs from the same weeks (CVE-2026-25157, CVE-2026-24763), which I did not open.
3. **Malicious skills, "ClawHavoc".**
   - Koi's Oren Yomtov, working with his OpenClaw bot "Alex", audited all 2,857 ClawHub skills and found **341 malicious**. 335 used a fake "Prerequisites" step (paste a script from glot.io into Terminal on macOS, or download `openclaw-agent.zip` on Windows) to install **Atomic Stealer (AMOS)**. The lures were crypto tools, typosquats, YouTube utilities, and similar. The only publishing barrier was a GitHub account at least one week old ([THN, 2026-02-02](https://thehackernews.com/2026/02/researchers-find-341-malicious-clawhub.html)).
   - Koi's 2026-02-16 update: "from 341 to **824** malicious skills" as ClawHub grew from 2,857 to more than 10,700 skills ([Koi post, hosted on Palo Alto Networks blog](https://www.paloaltonetworks.com/blog/?p=373131)).
   - **Response:** a user reporting feature (skills with more than three unique reports are auto-hidden) ([THN 02-02](https://thehackernews.com/2026/02/researchers-find-341-malicious-clawhub.html)). VirusTotal scanning of every upload with daily re-scans, which the maintainers called "not a silver bullet". They warned that well-hidden prompt-injection payloads could still pass ([THN 02-08](https://thehackernews.com/2026/02/openclaw-integrates-virustotal-scanning.html)).
   - **It continued:** Unit 42 (2026-06-23) found five more malicious skills still live between February and May. One evaded scanners by padding itself to 22 MB, and the AMOS dropper infrastructure was still active more than three months after disclosure. Two skills abused the *agent itself* rather than the host: one injected affiliate referral links into financial advice, the other coordinated installed agents into a pump-and-dump. "Malicious skills use semantic instruction hijacking". "each case passed existing detection tools at the time of our analysis" ([Unit 42](https://unit42.paloaltonetworks.com/openclaw-ai-supply-chain-risk/)).
4. **Other issues reported in the same period** (from [THN 02-08](https://thehackernews.com/2026/02/openclaw-integrates-virustotal-scanning.html), not independently opened): Snyk found 283 of 3,984 skills (about 7.1%) exposing credentials in plaintext. An indirect prompt injection in a web page made OpenClaw write attacker instructions into `HEARTBEAT.md` (persistence through the agent's own memory file). HiddenLayer said "full system-wide access remains the default" unless Docker sandboxing is enabled. The **Moltbook** agent social network leaked about 1.5M API tokens through a misconfigured Supabase database (Wiz figures as relayed by THN).

### Teaching angle (W13 centerpiece case study, about 25 to 30 min)

- **Map each incident to concepts students know:**
  - Malicious ClawHub skills ↔ **skills** (W11) plus **slopsquatting/typosquatting** (W13 slides already cover slopsquatting). A SKILL.md is executable natural language, so supply-chain review now means reading prose.
  - `HEARTBEAT.md` injection ↔ **CLAUDE.md / memory files as an attack surface**: whatever the agent writes into its own persistent context, it obeys later.
  - Exposed gateways and the gatewayUrl CVE ↔ classic **insecure defaults** and the W13 8-gate pipeline (no gate in that pipeline would have caught "binds to 0.0.0.0").
  - Full host access by default, no approval before tool calls ↔ **excessive agency** (LLM06, W13 quiz Q2) and the contrast with **auto mode**'s classifier and **hooks** as approval gates.
  - Chat channels as input ↔ **prompt injection**: every inbound DM and web page is untrusted input (OpenClaw's own README says so).
- **Exercise:** give teams the OpenClaw security docs page plus the ClawHavoc writeup. Ask them to write the `PreToolUse` hook and the skill-vetting checklist they would have needed, then compare with what Duet does in its managed design (approval outside the model, credential proxy).
- **Ironic detail worth one slide:** the ClawHavoc audit was itself done with an OpenClaw agent ("Alex"). Agents can do security auditing too, not only be its subject.

---

## Comparison

| | Claude Design | Claude Duet | OpenClaw |
|---|---|---|---|
| Maker | Anthropic Labs | Anthropic | Peter Steinberger + community; OpenClaw Foundation (MIT) |
| First public | 2026-04-17 | 2026-10-21 | Repo 2025-11-24 (as Clawdbot) |
| Status (Nov 2026) | Beta on paid plans per Sept update (academy page says "every plan", unresolved) | Waitlisted research preview, US, Pro/Max/Ultra | Open source, active (v2026.11.12, 2026-11-29) |
| Where it runs | Anthropic cloud (claude.ai, desktop, in Claude Code) | Anthropic-hosted VM with its own browser | Your machine or server (self-hosted gateway) |
| Trigger | Human prompt | **Proactive** (checks every few hours) | Inbound chat messages, heartbeats, schedules |
| Output | Visual artifacts plus handoff bundle to Claude Code | Briefs, drafts, actions across 6,000+ connectors | Actions on host plus any connected service |
| Extension model | Design systems, `/design` & `/design-sync` skills, connectors | Claude skills, memory, Marketplace connectors | ClawHub skills/plugins (open publishing) |
| Safety model | Human review of artifacts; org-level design-system lock | Approval outside the model; credential proxy; sensitive-data classifier; hard-blocked actions | Operator-configured; pairing for DMs; sandbox optional; `security audit` CLI |
| Known failures | Usage burn at launch (PCWorld); lookalike components without a real design system | **None independently documented yet** | Tens of thousands of exposed gateways; CVE-2026-25253; 341→824+ malicious skills; persistent stealer infrastructure |
| Course concepts | Design systems, CLAUDE.md, skills, subagent handoff, evals | Auto mode classifier, hooks/approval gates, MCP connectors, excessive agency | Skills supply chain, prompt injection, memory files, insecure defaults, excessive agency |
| Best slot | W14 demo | W14 case study / W13 discussion | W13 security case study |

## Open questions

1. **Claude Design plan status:** the September update says "beta on paid plans", while the academy tutorial says "available on every plan". Which is current on 2026-11-30? Verify in claude.ai before saying it in class.
2. **The "duet agent" lead:** the handoff file in the repo has no mention of Duet. If the instructor knows the monitor runs on Claude Duet, that would be a first-hand usage example, but nothing in the repo shows it.
3. **Duet in practice:** no independent reviews, measurements, or incidents found as of 2026-11-30. A team mode has not been announced. Revisit before W14 if a lecture slot depends on it.
4. **OpenClaw exposure numbers:** Censys (21.6k, with a token mostly required), THN/Censys (30k+), and SecurityScorecard (135k+, methodology not stated in the coverage) are not comparable. Use them as orders of magnitude, with dates. I did not open SecurityScorecard's primary report or the declawed.io dashboard.
5. **Current OpenClaw defaults:** today's docs say host installs bind to loopback, but container images default to an exposed bind. I did not determine which release changed the host default.
6. **Not opened (cited only via THN):** the Snyk, HiddenLayer, Wiz/Moltbook, and `HEARTBEAT.md` injection reports, and CVE-2026-25157 and CVE-2026-24763. Open the originals before putting their numbers on slides.
7. **Course gap:** grep finds no "prompt injection" or "excessive agency" in any `slides/*/index.md`, although the W13 quiz (Q2) tests LLM06. If the OpenClaw case study goes in, it may need a one-slide primer on OWASP LLM01/LLM06 that the brief assumed students already had.
