# GitHub Copilot free access for students (Copilot Student plan) and Copilot Free — state as of October 13, 2026

Research date: 2026-10-13. Source labels used below: **[Official]** = GitHub/Microsoft docs, changelog, or staff-authored community post; **[User report]** = community discussion replies; **[Secondary]** = third-party blog/guide. Most pages were read through a summarizing fetch tool, so quoted strings are as returned by that tool; a few very long docs pages were only partially read (noted in Gaps).

Headline for the report writer: the student benefit is **no longer Copilot Pro**. Since March 12, 2026 students are on a separate **Copilot Student** plan; since June 1, 2026 it carries **200 AI Credits/month (= $2.00 of model usage)**, and since June 24, 2026 students **cannot pick a model** (Auto only). User reports consistently say agent mode exhausts 200 credits in roughly 1 to 20 requests. It is very unlikely to carry a 3-week agentic full-stack project by itself.

## 1. What plan do verified students get now, and what changed in 2026?

### Takeaway
Verified students get a dedicated free "Copilot Student" plan (not Copilot Pro) since March 12, 2026. During 2026 it lost manual selection of premium models (March), lost GPT-5.3-Codex (April), had sign-ups paused for about two months (April 20 to mid/late June), was switched from 300 premium requests to 200 usage-based AI Credits per month (June 1), and was restricted to Auto model selection only (June 24).

### Cited Findings
- [Official] March 12, 2026 (changelog dated March 13): "Starting today, students with GitHub Education benefits are now on the new GitHub Copilot Student plan"; the model lineup was updated. — [GitHub Changelog 2026-03-13](https://github.blog/changelog/2026-03-13-updates-to-github-copilot-for-students/)
- [Official] Staff post created March 11, 2026, effective March 12, 2026: "some premium models, including GPT-5.3-Codex, GPT-5.4, and Claude Opus and Sonnet models, will no longer be available for self-selection under the GitHub Copilot Student Plan." Students keep access to models via Auto mode; "existing premium request unit (PRU) entitlements will remain unchanged" (at that time); GitHub warned of "additional adjustments to available models or usage limits on certain features." — [Community Discussion #189268](https://github.com/orgs/community/discussions/189268)
- [Official] Later updates recorded on the same post: March 13 — students can upgrade to Copilot Pro/Pro+ and keep other Student Pack benefits; April 27 — GPT-5.3-Codex removed from the Student model picker (still reachable via Auto); June 1 — Student plan receives 200 monthly included-usage AI Credits, unlimited code completions continue; June 24 — Free and Student plans use Copilot auto model selection as the default and only model selection experience. — [Community Discussion #189268](https://github.com/orgs/community/discussions/189268)
- [Official] April 20, 2026: GitHub paused new sign-ups for Student, Pro, and Pro+ plans. — [GitHub Changelog 2026-04-20](https://github.blog/changelog/2026-04-20-changes-to-github-copilot-plans-for-individuals/) (page not fetched directly; content per search summary and [Layer3 Labs guide](https://www.layer3labs.io/guides/github-copilot-student))
- [Official] June 1, 2026: "usage-based billing for GitHub Copilot is now live for all users"; all plans bill on GitHub AI Credits consumed; "New user sign-ups remain paused for Copilot Student, Pro, Pro+, and Max plans." — [GitHub Changelog 2026-06-01](https://github.blog/changelog/2026-06-01-updates-to-github-copilot-billing-and-plans/)
- [Official] June 17, 2026: "We're reopening sign-ups for GitHub Copilot Student, Pro, Pro+, and Max plans gradually over the next couple of weeks for new subscribers. If your preferred option isn't available yet, check back soon." — [GitHub Changelog 2026-06-17](https://github.blog/changelog/2026-06-17-copilot-individual-plan-sign-ups-are-reopening/) (content per search summary)
- [Official] Student FAQ: "Beginning March 12, 2026, verified students will be using a new GitHub Copilot Student plan"; "Copilot remains free for verified students as part of GitHub Education"; the plan includes more than Copilot Free but not the full feature set of Copilot Pro; "there may be more changes rolling out including rate limiting." — [Community Discussion #111352](https://github.com/orgs/community/discussions/111352)
- [Official] Verified teachers (not students) still get Copilot Pro free: "A free subscription for GitHub Copilot Pro is available to verified teachers." — [About GitHub Education for teachers](https://docs.github.com/en/education/about-github-education/github-education-for-teachers/about-github-education-for-teachers); [Access Copilot Pro for free as a teacher or open source maintainer](https://docs.github.com/en/copilot/how-tos/manage-your-account/get-free-access-to-copilot-pro)
- [Secondary] The Register covered the March 2026 model removal for students. — [The Register, 2026-03-13](https://www.theregister.com/2026/03/13/microsoft_github_removes_models_student_plan/)
- [User report] The March staff post drew about 6,806 thumbs-down vs. 95 thumbs-up; top replies express disappointment at losing Sonnet/Opus. — [Community Discussion #189268](https://github.com/orgs/community/discussions/189268)

### Inferences
- Any course material, blog, or memory that says "students get Copilot Pro free with 300 premium requests and can choose Claude Sonnet" is stale as of March to June 2026.
- The trend through 2026 is strictly downward for the student benefit (models, then allowance, then model choice). GitHub explicitly reserved the right to adjust further, so the plan could change again mid-semester.

### Gaps
- I did not find any official change to the Student plan dated July to October 2026; the latest dated official item found is June 24, 2026. Absence of evidence only: I did not scan the full changelog for Q3 2026.
- The April 20 and June 17 changelog pages were not fetched directly; their content is from search-result summaries plus a secondary guide that links to them.
- Whether Student sign-ups are fully open for every new account as of October 2026 is unconfirmed. The official wording was "gradually"; one secondary source claimed paid-plan sign-ups were still paused on Aug 2, 2026 (not verified, did not mention Student).

## 2. Exact current limits: allowance, model pricing, what is unlimited, agent/CLI availability, and what happens at zero

### Takeaway
Student = 200 AI Credits per month (1 credit = $0.01, so $2.00 of token-priced model usage), resetting on the 1st of the month UTC, with unlimited inline completions. The old "premium requests x model multiplier / 0x base model" scheme no longer exists; there is no unlimited base chat model. When credits hit zero, chat and agent mode are blocked until the reset unless the student opts into paid additional usage; completions keep working.

### Cited Findings
- [Official] June 1, 2026: the Student plan receives 200 monthly included-usage AI Credits; unlimited code completions continue. — [Community Discussion #189268](https://github.com/orgs/community/discussions/189268)
- [Official] One AI credit is worth $0.01 USD. Paid-plan allowances for comparison: Pro 1,500 credits ($10/mo), Pro+ 7,000 ($39/mo), Max 20,000 ($100/mo). The docs say Free and Student "both have an allowance of AI credits" but do not print the number on the docs pages read. — [Usage-based billing for individuals](https://docs.github.com/en/copilot/concepts/billing/usage-based-billing-for-individuals); [Individual plans](https://docs.github.com/en/copilot/concepts/billing/individual-plans)
- [Official] Usage is calculated from token consumption at listed per-model API rates (not per-request multipliers). — [GitHub Blog: Copilot is moving to usage-based billing](https://github.blog/news-insights/company-news/github-copilot-is-moving-to-usage-based-billing/) (per search summary)
- [Official] Credits are consumed by Copilot Chat, Copilot CLI, Copilot cloud agent, Spaces, Spark, and third-party coding agents; agentic features involve multiple model calls. Code completions and next edit suggestions do not consume credits. Allowances reset "at 00:00:00 UTC on the first day of each calendar month"; unused credits do not roll over. — [Usage-based billing for individuals](https://docs.github.com/en/copilot/concepts/billing/usage-based-billing-for-individuals)
- [Official] Copilot code review "consumes GitHub Actions minutes, in addition to GitHub AI Credits" (admin comment, June 2, 2026). — [Community Discussion #111352](https://github.com/orgs/community/discussions/111352)
- [Official] The 10% auto-model-selection discount is described for paid plans; Free/Student do not appear to qualify (they are Auto-only anyway). — [Usage-based billing for individuals](https://docs.github.com/en/copilot/concepts/billing/usage-based-billing-for-individuals)
- [Official] Plan feature table, Copilot Student: agent mode included; cloud (coding) agent included; code review included; MCP included; Copilot CLI included ("all plans include Copilot CLI and the Copilot app"); third-party agents not included; Spark not included. — [Plans for GitHub Copilot](https://docs.github.com/en/copilot/get-started/plans)
- [Official] After included credits run out, individual users can set an additional spending budget and are billed at month end; "For individual plans, we may limit your total additional AI Credits based on your usage patterns." Options shown at the limit are upgrade (pay the price difference) or pay-as-you-go. — [GitHub Changelog 2026-06-01](https://github.blog/changelog/2026-06-01-updates-to-github-copilot-billing-and-plans/); [Community Discussion #197089](https://github.com/orgs/community/discussions/197089)
- [Official] Upgrading from Student to a paid plan and later downgrading lands the account on Free, not back on Student (as stated in the FAQ). — [Community Discussion #197089](https://github.com/orgs/community/discussions/197089)
- [User report] A student's billing panel on June 1, 2026 showed 200/200 credits used, "$2.00 of included usage consumed and additional usage disabled," reset July 1; chat/agent blocked with an out-of-credits message until reset; inline completions were the only remaining benefit. — [Community Discussion #197557](https://github.com/orgs/community/discussions/197557)
- [User report] Aug 1 to 6, 2026: a student reports being locked out of chat and commit-message suggestions with about 50 credits still remaining (i.e., before reaching zero). — [Community Discussion #203654](https://github.com/orgs/community/discussions/203654)
- [User report / Secondary] The pre-June student allowance was 300 premium requests per month. — [Community Discussion #197918](https://github.com/orgs/community/discussions/197918) (per search summary)

### Inferences
- The question "which models are 0x/unlimited" has no current answer: the multiplier model was retired on June 1, 2026. Under token billing there is no free fallback chat model on the Student plan; older docs describing unlimited chat on GPT-5 mini/GPT-4.1/GPT-4o for students predate June 1.
- A student can keep working without paying only via inline completions/next edit suggestions (unlimited), or via BYOK models (section 7). Chat and agent mode on Copilot-hosted models stop.
- Continuing on Copilot-hosted models after 200 credits requires adding a payment method and a budget, which is no longer zero cost.

### Gaps
- No official doc page read states explicitly what Free/Student users see at zero credits; the blocked-until-reset behavior is from user reports plus the official "additional usage" mechanism.
- Per-model credit rates (price table) were not retrieved.
- Whether cloud agent runs on the Student plan also consume Actions minutes was not checked.

## 3. Which Claude, GPT, and Gemini models can students use in Copilot Chat/agent mode today?

### Takeaway
Students cannot choose. Since June 24, 2026 the Student (and Free) plan is Auto model selection only, and GitHub does not publish which models the router uses for students. Observed billing breakdowns show small models: GPT-5.4 mini, GPT-5 mini, and Claude Haiku 4.5.

### Cited Findings
- [Official] "On Copilot Free and Copilot Student plans, access to models is available through auto model selection only." The per-model availability table has columns only for Pro, Pro+, and Max. — [Individual plans](https://docs.github.com/en/copilot/concepts/billing/individual-plans); [Plans for GitHub Copilot](https://docs.github.com/en/copilot/get-started/plans)
- [Official] June 24, 2026: "Copilot Free and Student plans will now use Copilot auto model selection as the default and only model selection experience." — [Community Discussion #111352](https://github.com/orgs/community/discussions/111352); [Community Discussion #189268](https://github.com/orgs/community/discussions/189268)
- [Official] Through Auto mode, students "continue to have access to models from providers such as OpenAI, Anthropic, and Google" (March 2026 wording). — [Community Discussion #189268](https://github.com/orgs/community/discussions/189268)
- [User report] A student's June 1, 2026 usage breakdown: GPT-5.4 mini 145.01 credits, GPT-5 mini 35.98, Claude Haiku 4.5 18.93. — [Community Discussion #197557](https://github.com/orgs/community/discussions/197557)
- [User report] Aug 5, 2026: a user who could no longer select models reported Auto choosing models costing 0.33 to 6.x credits per request. — [Community Discussion #197557](https://github.com/orgs/community/discussions/197557)
- [Secondary] "GitHub has not published which models the router uses" for Student. — [Layer3 Labs guide, updated Oct 1, 2026](https://www.layer3labs.io/guides/github-copilot-student)

### Inferences
- Claude Sonnet/Opus, full GPT-5.x, and Gemini Pro-class models are not selectable by students on Copilot-hosted inference. A course that depends on a specific frontier model in agent mode cannot guarantee it on the Student plan.
- No Gemini model appears in the user-reported student breakdowns found; Gemini availability to students via Auto is asserted only generically by GitHub.

### Gaps
- No official list of the Auto router's candidate models for Student/Free was found.

## 4. Student verification: process, time, requirements, failures, grad/international students

### Takeaway
Verification is an individual application at github.com/settings/education/benefits with a verified school email and/or dated proof of enrollment, plus 2FA, billing info, and browser location (no VPN). GitHub says applications are "generally processed within a few days" (longer at peak), then benefits take up to 72 hours to "several days" to activate. Realistic end-to-end is days, possibly up to about two weeks — not something to count on for "this week."

### Cited Findings
- [Official] Requirements: at least 13 years old; "enrolled in a degree- or diploma-granting program" (high school, college, university, homeschool); a personal GitHub account; verified academic email if the school issues one; proof such as a school ID with current enrollment date, class schedule, transcript, or enrollment verification letter. — [Apply to GitHub Education as a student](https://docs.github.com/en/education/about-github-education/github-education-for-students/apply-to-github-education-as-a-student)
- [Official] On rejection: "double check that you have updated your billing information and two-factor authentication"; "Please ensure that your browser settings allow location verification"; "You may not use a VPN when applying for these benefits"; evidence must show "Your first and last name, complete school name, and a date demonstrating current academic affiliation." — [Community Discussion #111352](https://github.com/orgs/community/discussions/111352)
- [Official] Timing: "Applications are generally processed within a few days but may take longer in peak periods." "Your academic benefits will be activated within 72 hours after successful verification." If benefits have not arrived within 5 days of approval, open a discussion. — [Community Discussion #111352](https://github.com/orgs/community/discussions/111352)
- [Official] "The student benefit can take several days to finish applying after verification." "If only paid options appear, do not complete a purchase." Activate at github.com/settings/education/benefits, github.com/settings/copilot, or github.com/github-copilot/free_signup. "GitHub reevaluates your eligibility every month." — [Free access with Copilot Student](https://docs.github.com/en/copilot/how-tos/manage-your-account/free-access-with-copilot-student)
- [Official] Listed rejection reasons: proof already used; outstanding issues with the GitHub account; document lacks a date showing current affiliation; image lacks school name; "You appear to not be near any campus location for the school you have selected"; front-camera-only photo capture issues. — [Community Discussion #111352](https://github.com/orgs/community/discussions/111352)
- [Official] Other rejection causes: unclear/blurry documents or dates that do not match; unverified academic email domain; academic email already used on another account. — [Why wasn't my application approved (GitHub Help)](https://help.github.com/en/github/teaching-and-learning-with-github-education/why-wasnt-my-application-for-a-student-developer-pack-approved) (per search summary; older page)
- [User report] At peak (semester start) the whole process "can take up to 2 weeks"; advice is not to resubmit while pending. — [Community Discussion #166954](https://github.com/orgs/community/discussions/166954) (per search summary)
- [User report] Cases of "Student Pack approved but Copilot still stuck on Free." — [Community Discussion #193452](https://github.com/orgs/community/discussions/193452); also a report of an account showing GitHub Pro but Copilot Free with failed reactivation in [Community Discussion #197557](https://github.com/orgs/community/discussions/197557)
- [Official] International: GitHub aims to make it "as simple as possible for students anywhere to easily apply." — [Community Discussion #111352](https://github.com/orgs/community/discussions/111352)

### Inferences
- Graduate students should qualify: the criterion is enrollment in a degree-granting program at a university, with no undergraduate restriction stated. No official page read names graduate students explicitly.
- The location check ("near a campus location for the school you selected") and the no-VPN rule are plausible failure points for remote/hybrid students attending from outside the Boston/Oakland/San Jose campus areas, and for students on VPNs. The dated-proof requirement means a Northeastern class schedule or enrollment letter for Fall 2026 is the safest evidence.
- Students already verified in a previous term skip the wait; newly applying students face a multi-day delay plus the separate Copilot Student activation step.

### Gaps
- No evidence found, either way, of a specific verification backlog in fall 2026. Not confirmed.
- The exact meaning of "billing information" (name/address vs. a payment card) is not specified in the sources read; a community thread suggests the billing name must match the documents ([Discussion #202196](https://github.com/orgs/community/discussions/202196), user report, per search summary).

## 5. Copilot Free (no verification) as a fallback

### Takeaway
Copilot Free needs only a GitHub account and includes agent mode, MCP, Copilot CLI, custom instructions, and prompt files, but with 2,000 completions/month, Auto-only models, and an unpublished (small) AI credit allowance. It is a weaker fallback than Student, which is itself tight.

### Cited Findings
- [Official] Copilot Free: "Limited to 2000 completions per month"; "An allowance of GitHub AI Credits" (no number given); Auto model selection only; agent mode included; MCP included; Copilot CLI included; cloud agent not included; code review limited to "Review selection" in VS Code; only for individuals without Copilot via an organization. — [Plans for GitHub Copilot](https://docs.github.com/en/copilot/get-started/plans)
- [Secondary] The Free plan's former "50 chat/agent requests per month" figure applied before the June 2026 AI Credits change; GitHub now lists limited chat and agent usage without a number. — [CostBench](https://costbench.com/software/ai-coding-assistants/github-copilot/free-plan/) (per search summary); [BenchLM tracker dated 2026-09-14](https://benchlm.ai/md/github-copilot/pricing.md) (per search summary)

### Inferences
- Since Student is described as more than Free, the Free credit allowance is presumably below 200 credits ($2). Not confirmed.

### Gaps
- The exact Copilot Free monthly AI credit number was not found in any official source.

## 6. GitHub Classroom / GitHub Education for teachers: can an instructor grant Copilot or speed up verification?

### Takeaway
No mechanism was found for an instructor to grant Copilot to students or to verify them on their behalf. Verification is per-student. Teachers get Copilot Pro for themselves, a free GitHub Team organization, and Classroom.

### Cited Findings
- [Official] Teacher benefits: free GitHub Team ("unlimited users and private repositories"), GitHub Classroom, and "A free subscription for GitHub Copilot Pro is available to verified teachers." The page describes applications as individual and does not describe any teacher-run grant or student verification path; it suggests checking whether the school is a GitHub Campus Program school. — [About GitHub Education for teachers](https://docs.github.com/en/education/about-github-education/github-education-for-teachers/about-github-education-for-teachers)
- [Official] The student FAQ does not mention Classroom granting Copilot; instructors can ask their school to apply to become a GitHub Education partner. — [Community Discussion #111352](https://github.com/orgs/community/discussions/111352)
- [Official] Copilot Business/Enterprise have organization-level user budgets for AI credits (admins set per-user budgets). — [GitHub Changelog 2026-06-01](https://github.blog/changelog/2026-06-01-updates-to-github-copilot-billing-and-plans/)

### Inferences
- The free GitHub Team plan for teachers does not include Copilot seats; giving students Copilot through an organization would mean paying for Copilot Business seats plus usage. That is a paid route, not a free one.
- If Northeastern is a GitHub Campus Program school, verification may be smoother via the school email domain, but this was not checked.

### Gaps
- Whether Northeastern University is a GitHub Campus Program partner, and whether that speeds verification, was not researched.
- Earlier Classroom-era behavior (students in a classroom getting easier Student Pack access) was not confirmed for 2026.

## 7. Bring-your-own-key (BYOK) in VS Code Copilot Chat

### Takeaway
Yes, and this is the most important finding for a zero-cost course: per the VS Code docs, BYOK models work in VS Code chat "without signing into a GitHub account and without a Copilot plan," with built-in providers including Anthropic, Gemini, OpenAI, Azure, plus a custom OpenAI/Anthropic-compatible endpoint; agent mode works if the model supports tool calling. BYOK usage is billed by the provider and does not draw Copilot credits.

### Cited Findings
- [Official] VS Code docs: BYOK models work "without signing into a GitHub account and without a Copilot plan." Built-in providers include Azure, Anthropic, Gemini, OpenAI, and others; a Custom Endpoint provider supports any endpoint compatible with the Chat Completions, Responses, or Messages API; the built-in Ollama provider is deprecated in favor of the official Ollama extension from the Marketplace. — [VS Code docs: AI language models](https://code.visualstudio.com/docs/copilot/customization/language-models)
- [Official] Limits: BYOK covers chat and utility tasks only; inline suggestions, semantic search, and embedding-based features still require a GitHub account; local models cannot be used for inline suggestions; for agents, a model must support tool calling or it will not appear in the model picker; without GitHub sign-in, `chat.utilityModel` and `chat.utilitySmallModel` must be set to a BYOK model for titles/commit messages; BYOK in Agent Host sessions needs the experimental `chat.agentHost.byokModels.enabled`. — [VS Code docs: AI language models](https://code.visualstudio.com/docs/copilot/customization/language-models)
- [Official] April 22, 2026: BYOK in VS Code became available to Copilot Business and Enterprise (governed by an admin policy); covers OpenRouter, Ollama, and other providers; usage bills to the provider rather than Copilot quotas. — [GitHub Changelog 2026-04-22](https://github.blog/changelog/2026-04-22-bring-your-own-language-model-key-in-vs-code-now-available/) (per search summary)
- [Secondary] June 16, 2026 tutorial: add OpenRouter via the "Chat: Manage Language Models" command and paste an API key; no Copilot subscription needed; OpenRouter offers some free models. — [Rajeev Pentyala blog](https://rajeevpentyala.com/2026/06/16/vs-code-chat-bring-in-openrouter-models-byok/) (per search summary)
- [Secondary] Local Ollama models work in VS Code chat with no Copilot plan. — [Kunal Ganglani blog](https://www.kunalganglani.com/blog/run-local-llm-vscode) (per search summary)

### Inferences
- A Free or Student account (or no Copilot plan at all) can use VS Code's native agent mode with a student-supplied key, e.g. a free-tier Google AI Studio Gemini key, OpenRouter free models, or local Ollama. This sidesteps both the 200-credit cap and the Auto-only restriction, and sidesteps verification delays. Students keep Copilot's unlimited inline completions if signed in on the Student plan.
- Cost then shifts to whichever provider key is used; "free" depends on that provider's free tier (outside this note's scope).

### Gaps
- The docs page read does not name Free/Student/Pro explicitly; the "no Copilot plan required" statement is the basis for concluding BYOK works on Free and Student. OpenRouter as a built-in provider is confirmed by the changelog summary and a blog, not by the docs excerpt read.
- Quality of agent mode with free-tier/local models for a Next.js + Postgres project was not evaluated.

## 8. VS Code features relevant to the course on the student plan

### Takeaway
All the teaching-relevant features are officially included on both Student and Free: agent mode, MCP, repository and personal custom instructions, prompt files, and Copilot CLI. The constraint is credits and model choice, not feature gating.

### Cited Findings
- [Official] Copilot Student and Copilot Free both list as "Included": repository and personal custom instructions, prompt files, Model Context Protocol (MCP), Copilot CLI. "Not included" on both: organization custom instructions, content exclusion, GitHub Spark. — [Plans for GitHub Copilot](https://docs.github.com/en/copilot/get-started/plans)
- [Official] Agent mode included on both Free and Student; cloud agent and full code review included on Student but not Free; third-party agents not included on either. — [Plans for GitHub Copilot](https://docs.github.com/en/copilot/get-started/plans)

### Inferences
- `.github/copilot-instructions.md` and scoped `.instructions.md` files fall under "repository custom instructions" and should work on Student/Free; scoped `.instructions.md` was not named separately in the table read.
- These customization features are VS Code client features, so they should also apply when chatting through BYOK models (not explicitly confirmed).

### Gaps
- The plans page is very long and was read in two partial chunks (the final ~15k characters were not read), so some rows may have been missed.

## 9. User-reported experience: how far does the student allowance go with agent mode?

### Takeaway
Not far. Across a 155-participant thread running June 1 to October 12, 2026, students consistently report 200 credits gone within hours to a few days: typically 1 to 20 agent requests, sometimes a single prompt. No GitHub staff response was visible in the threads read.

### Cited Findings
- [User report] June 1, 2026: about 10 to 20 agent mode requests used 200/200 credits. Others the same day: fewer than 10 chat requests; all credits in 4 hours; one run cost 80.6 credits; 10 to 15 agent requests; one prompt for a 25-line Python edit used the entire allowance. — [Community Discussion #197557](https://github.com/orgs/community/discussions/197557)
- [User report] June 3: 180/200 in 2 to 3 days. Aug 6: whole allowance gone in three light tasks. Oct 7, 2026: credits ran out after 2 to 3 prompts. Jul 23: a faculty researcher called the $2 allowance "ridiculous." — [Community Discussion #197557](https://github.com/orgs/community/discussions/197557)
- [User report] Aug 1, 2026: a student ran out halfway through the first task of the month; support reportedly acknowledged strict quotas and said they are working to improve them (secondhand). — [Community Discussion #203654](https://github.com/orgs/community/discussions/203654)
- [User report] A user estimated roughly 33 credits per prompt (range 10 to 60) on a paid plan; another reported "210.5 AI Credits" from two short sessions of 2 to 4 prompts. — [Community Discussion #197089](https://github.com/orgs/community/discussions/197089)
- [User report] Possible metering problems: one breakdown summed to about 50.8 credits while the meter showed 200 used; balances changed after the fact. — [Community Discussion #197557](https://github.com/orgs/community/discussions/197557)
- [User report] Workarounds mentioned by students: Kilo with DeepSeek (about 5 cents for work that consumed all 200 credits), using Claude/Codex directly, relying on autocomplete, fresh chats per task. — [Community Discussion #197557](https://github.com/orgs/community/discussions/197557)
- [User report] Related threads with the same complaint: "200 AI Credits Is Not Enough" — [Discussion #197918](https://github.com/orgs/community/discussions/197918); [Discussion #200996](https://github.com/orgs/community/discussions/200996); VS Code issue [microsoft/vscode#320052](https://github.com/microsoft/vscode/issues/320052) (titles per search results; not individually read)

### Inferences
- At roughly 10 to 80 credits per agent task, 200 credits covers on the order of 3 to 20 agent turns per month. A 3-week agentic full-stack project plausibly needs hundreds of agent turns, so the Student plan's included usage is one to two orders of magnitude short. The project spans one or two monthly resets (Nov 1), which adds at most another $2.
- The Student plan is workable for the course only as (a) a source of unlimited inline completions and the VS Code agent UI, combined with (b) BYOK models for chat/agent work, or (c) students paying (Pro at $10/mo gives 1,500 credits, which user reports also describe as quickly exhausted).
- Complainers are over-represented in such threads, but the arithmetic ($2.00 of token-priced usage) independently supports the conclusion.

### Gaps
- No systematic or official measurement of credits per agent request was found; all figures are anecdotal.
- Reddit r/GithubCopilot was not read directly (search surfaced GitHub community threads instead).
