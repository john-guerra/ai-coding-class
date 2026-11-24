# Google Antigravity and Google's free / student access for AI coding (state as of October 13, 2026)

Research date: 2026-10-13. Source-quality legend used below: **[Official]** = Google-hosted page fetched today; **[Press]** = dated tech press; **[3P]** = third-party blog/aggregator (lower confidence); **[User]** = forum/user report. Pages were read through a summarizing fetch tool, so short quotes are as returned by that tool; verify wording on the live page before quoting in course materials.

**Bottom line on the professor's hypothesis** ("Google recently changed policies so students no longer get enough free quota"): **partly confirmed, partly refuted.**
- Confirmed: the no-cost routes shrank materially in 2026 (free Gemini CLI / Gemini Code Assist for individuals shut off June 18, 2026; Antigravity free tier is an unpublished "basic weekly" quota with week-long lockouts reported; Gemini API free tier lost Pro-class models; third-party models leave the Antigravity free tier on Nov 2, 2026, i.e. inside a 3-week project starting this week).
- Refuted: the student offer did **not** end. A free year of Google AI Pro for US college students was (re)announced Aug 19, 2026 and is redeemable until Dec 31, 2026. It raises Antigravity quota to the Pro tier (5-hour refresh under a weekly ceiling).
- Not found: any specific September/October 2026 announcement cutting student or free-tier Antigravity quota. If the professor has a specific notice in mind, it was not located.

---

## 1. Antigravity's current plans, prices, quotas, and how the free tier changed (Nov 2025 to Oct 2026)

### Takeaway
Antigravity has no standalone subscription: a $0 "Individual" tier with an unpublished "basic weekly" quota, and higher quotas bundled with Google AI Pro ($19.99/mo), Ultra 5x ($100/mo) and Ultra 20x ($200/mo). Google publishes no numeric limits for any tier; the free tier went from a 5-hour refresh at launch to a weekly quota on Dec 5, 2025, and free-tier models shrink to Gemini-only on Nov 2, 2026.

### Cited Findings

**Current plans (official, fetched 2026-10-13)**
- [Official] Individual plan is $0/month: "a variety of agent models," unlimited Tab completions, unlimited Command requests, and "Basic weekly rate limits." Pro adds "more rate limits" and a "Flexible AI credit pool"; Ultra adds "Even more rate limits." No numeric quotas and no Pro/Ultra prices are shown on the page. — [Antigravity pricing](https://antigravity.google/pricing)
- [Official] Plans doc: Ultra = "The highest, most generous quota, refreshed every five hours" plus "The highest weekly rate limits"; Pro = "A high, generous quota, refreshed every five hours until the weekly limit is reached"; all other plans (i.e. free) = "A meaningful quota, refreshed weekly." Limits "are primarily determined by available capacity and exist to prevent abuse" and "are subject to modification." — [Antigravity plans doc](https://antigravity.google/docs/plans)
- [Official] Pro and Ultra users can buy AI credits (or use one-time promotional credits) for usage beyond baseline quota, "consumed at standard Gemini Enterprise consumption pricing"; an "AI Credit Overages" setting can be "Never" or "Always." Free users have no overage path described. — [Antigravity plans doc](https://antigravity.google/docs/plans)
- [Official] Models by plan (fetched 2026-10-13): **Free & Google AI Plus:** Gemini 3.8 Flash, Claude Sonnet 4.6 (Thinking)*, Claude Opus 4.6 (Thinking)*, GPT-OSS-120b*. **Pro:** adds Claude Sonnet 5.5 / Opus 5.5 (Thinking)**. **Ultra:** adds Gemini 4 Argon***. Footnotes: (*) Claude 4.6 models and GPT-OSS-120b are scheduled for removal **November 2, 2026**; (**) Claude 5.5 models on Google AI Pro are available **only for non-trial subscriptions**; (***) Gemini 4 Argon is not available in the Antigravity IDE (only Antigravity 2.0, CLI, IDE extensions). — [Antigravity models doc](https://antigravity.google/docs/models)
- [Official] Business route: Google Cloud customers can use Antigravity via Gemini Enterprise; Standard/Plus from "$30 USD per seat per month," or pay-as-you-go with $0 seat fee and consumption pricing; eligibility stated as existing Gemini Enterprise customers with an invoiced Cloud billing account. — [Antigravity pricing](https://antigravity.google/pricing)
- [3P] Google AI Pro is $19.99/mo; Ultra tiers $99.99 and $199.99; one source puts overage credits at about $0.01 each as of August 2026 (unverified against Google). — [CloudZero, Sep 18, 2026](https://www.cloudzero.com/blog/google-antigravity-pricing/); [CodeAgentSwarm guide](https://www.codeagentswarm.com/en/guides/antigravity-plans-and-pricing)

**Dated timeline of changes**
- **Nov 18, 2025** [3P]: Antigravity launched free with a five-hour quota refresh. — [CloudZero](https://www.cloudzero.com/blog/google-antigravity-pricing/) (launch date per search-result summary of third-party sources; not verified on a Google page)
- **Dec 5, 2025** [Official]: Google moved free-plan users to a "larger," weekly-based rate limit; Pro/Ultra get priority access with quotas refreshed every five hours; all tiers kept Gemini 3 Pro, unlimited tab completions, Agent Manager and browser integration. — [Google blog feed, Dec 5, 2025](https://blog.google/feed/new-antigravity-rate-limits-pro-ultra-subsribers/)
- **Feb 17, 2026** [Official staff reply on forum]: Google staff said it had "established weekly limits for all models" (i.e. Pro too), and that these do not apply to Ultra. — [Google AI Developers Forum thread, Feb 16-18, 2026](https://discuss.ai.google.dev/t/antigravity-ide-critical-quota-error-6-day-lockout-for-google-ai-pro-subscriber/123417)
- **March 2026** [3P]: AI Credits system introduced (reported Mar 11, 2026, with critical coverage attributed to The Register / DevClass); third-party blogs tie a wave of 168-hour lockouts to v1.20.5. Not verified against primary sources. — [Apiyi blog](https://help.apiyi.com/en/google-antigravity-quota-cut-policy-changes-developer-impact-guide-en.html); [agentpedia](https://agentpedia.codes/blog/antigravity-weekly-quota-cooldown-explained)
- **May 19, 2026** [Official]: Plan rewrite. New $100/mo Ultra tier; top Ultra cut from $250 to $200; Gemini Flash and Pro limits merged into one pool "drawn down according to API pricing"; non-Gemini models keep a separate fixed limit (due to "capacity limitations for non-Gemini models"); $100 Ultra = 5x and $200 Ultra = 20x the $20 Pro token-based limit; AI credits removed from base plans and "now used solely as an overage mechanism." The post does not mention the free tier. — [Antigravity blog: Changes to Antigravity Plans](https://antigravity.google/blog/changes-to-antigravity-plans)
- **June 18, 2026** [Official]: Gemini CLI and Gemini Code Assist IDE extensions stopped serving free individual, AI Pro, and AI Ultra accounts; replaced by Antigravity CLI (see section 3). — [Google Developers Blog](https://developers.googleblog.com/an-important-update-transitioning-gemini-cli-to-antigravity-cli/)
- **Aug 20, 2026** [3P citing Google post]: Antigravity IDE extensions (VS Code, Visual Studio, JetBrains, Zed, Xcode) became usable on the free tier. — [Preuve review, Oct 10, 2026](https://preuve.ai/blog/antigravity-review)
- **Nov 2, 2026 (scheduled)** [Official]: Claude 4.6 models and GPT-OSS-120b removed; free tier becomes Gemini 3.8 Flash only per the current models table. — [Antigravity models doc](https://antigravity.google/docs/models)

**Conflicts between sources**
- [3P] CloudZero says Google "cut the free tier's limits repeatedly since the November 2025 launch, always downward," but gives no dates or numbers. — [CloudZero](https://www.cloudzero.com/blog/google-antigravity-pricing/)
- [3P/User] A "250 requests/day cut to 20/day" figure circulates (a forum feature request and several blogs). This number matches the Dec 2025 **Gemini API** free-tier cut for Flash, and appears to be conflated with Antigravity; an agentpedia timeline claiming Antigravity free is "20/day" conflicts with Google's weekly-quota description. Treat as unreliable for Antigravity. — [forum feature request](https://discuss.ai.google.dev/t/feature-request-add-gemini-3-5-flash-minimal-lite-for-free-tier-antigravity-cli-and-app-workflows/168437); [agentpedia](https://agentpedia.codes/blog/antigravity-weekly-quota-cooldown-explained)
- [3P] Free-tier model list: Preuve (Oct 10, 2026) lists Gemini 3.8/3.7/3.6 Flash and Gemini 3.1 Pro on free; the models doc as fetched today shows only Gemini 3.8 Flash plus the three expiring third-party models for Free. CloudZero notes Google's pricing card and plans doc disagree with each other (plans doc lists third-party access as an Ultra benefit). — [Preuve](https://preuve.ai/blog/antigravity-review); [CloudZero](https://www.cloudzero.com/blog/google-antigravity-pricing/); [models doc](https://antigravity.google/docs/models)

**Eligibility constraints (matter for a class)**
- [Official] Antigravity is "currently available for personal Google Accounts in approved geographies"; "unavailable to users under 18"; FAQ advises trying an `@gmail.com` address "if you experience issues with Google Workspace accounts"; country is determined by the country on the account's Google Terms of Service. — [Antigravity FAQ](https://antigravity.google/docs/faq)
- [User/Official forum reply] For Workspace / school accounts, the organization's admin controls access; otherwise use a personal @gmail.com account. — [forum search results incl. eligibility threads](https://discuss.ai.google.dev/t/antigravity-account-is-not-eligible/116527)

### Inferences
- A 3-week project starting the week of Oct 13 ends around Nov 2-3, exactly when the free tier loses Claude Sonnet/Opus 4.6 and GPT-OSS-120b. Free-tier students would be Gemini 3.8 Flash-only from that date.
- Because Google publishes no numbers and reserves the right to modify limits, no course plan can guarantee a given amount of free agent work; the only authoritative reading is the in-app quota display in each student's account.
- Students should plan on a **personal Gmail account**, not their @northeastern.edu Google account (if Northeastern even provisions one), and international students whose Google account country is outside the supported list may be blocked regardless of physical location.

### Gaps
- No official numeric free-tier quota (tokens, requests, or hours) exists; could not be found on any Google page.
- Could not verify on a primary source the exact dates/sizes of the "repeated" free-tier cuts between Dec 2025 and Oct 2026.
- Could not confirm from a Google page that launch (Nov 18, 2025) free tier used a 5-hour refresh; this comes from third-party summaries plus the Dec 5, 2025 post implying a change.
- The Antigravity pricing page did not display Pro/Ultra dollar prices; prices come from the May 19 blog ($100/$200) and third parties ($19.99 Pro).

---

## 2. Google AI Pro student offer: is it still open, requirements, and does it raise Antigravity quotas?

### Takeaway
Yes, it is open: announced Aug 19, 2026, US college students (18+) get one year of Google AI Pro free if redeemed by Dec 31, 2026, with a payment method on file and auto-renewal at $19.99/mo. It should place students on Antigravity's Pro tier, but Google's student materials never mention Antigravity, and the models doc excludes trial subscriptions from Claude 5.5 models.

### Cited Findings
- [Official] Published Aug 19, 2026. US: one year of Google AI Pro free (valued $19.99/mo) for eligible college students. Outside the US: one year of Google AI Plus free in 140+ markets. Redeem by **December 31, 2026**. Valid form of payment required at sign-up; auto-charges $19.99/mo after the free period unless cancelled. Also a Google AI Pro + YouTube Premium student bundle (up to 70% off, up to 4 years), verified via SheerID, "not available on school-issued accounts." The post does not mention Antigravity, Jules, coding tools, or AI credits. — [Google blog, Aug 19, 2026](https://blog.google/innovation-and-ai/products/gemini-app/student-offer-google-ai/)
- [Press] Students must be 18 or older and have a personal Google Account, and verify student status with a valid school email when requested; SheerID is named for the YouTube bundle; bundle price $8.99/mo; sign-up at one.google.com/ai-student. — [MacRumors, Aug 19, 2026](https://www.macrumors.com/2026/08/19/students-free-year-google-ai-pro/)
- [Official] Antigravity Pro tier = quota "refreshed every five hours until the weekly limit is reached" plus "a higher weekly rate limit" and access to purchasable AI credits. — [Antigravity plans doc](https://antigravity.google/docs/plans)
- [Official] Claude Sonnet 5.5 / Opus 5.5 on Google AI Pro are available "only for non-trial subscriptions." — [Antigravity models doc](https://antigravity.google/docs/models)
- [User] A "Google AI Pro (Student Plan)" user reported (Feb 16, 2026) that Antigravity showed "No tokens remaining, try again in 6 days" instead of a 5-hour reset, blocking an academic project; Google staff replied that weekly limits apply to all models except on Ultra. — [forum thread, Feb 2026](https://discuss.ai.google.dev/t/antigravity-ide-critical-quota-error-6-day-lockout-for-google-ai-pro-subscriber/123417)
- [User] Multiple threads report Antigravity not recognizing an active Google AI Pro subscription (showing free / "Starter" quota), some resolved after days, some not. — [forum thread](https://discuss.ai.google.dev/t/bug-google-ai-pro-subscription-not-reflecting-in-antigravity-still-showing-free-tier-quota/133407); [forum thread](https://discuss.ai.google.dev/t/google-ai-pro-active-but-antigravity-shows-starter-quota/179827)

### Inferences
- The offer is the single most valuable free Google route for a US graduate student today: it converts the "weekly" free quota into a 5-hour-refresh Pro quota. The Feb 2026 student-plan forum post shows student-plan accounts were treated as Pro (with a weekly cap) in Antigravity at that time.
- If Google classifies the free student year as a "trial" subscription, student-plan users would **not** get Claude 5.5 models in Antigravity, only Gemini 3.8 Flash (plus Claude 4.6 / GPT-OSS until Nov 2). This classification is not confirmed either way.
- Operational risks for a class: (a) credit card or other payment method required, which some students will lack or refuse; (b) auto-renew at $19.99/mo after 12 months; (c) must be a personal Google account, verified with a school email; (d) subscription-sync bugs could leave some students on free quota for days at the start of a 3-week project.
- F-1 students studying in the US are enrolled at a US college, so they plausibly qualify for the US (AI Pro) offer, but eligibility may key on Google account country / payment method country rather than enrollment.

### Gaps
- Could not read the official terms at one.google.com/ai-student (redirects to Google sign-in), so exact eligibility wording, verification vendor (SheerID vs. school email) for the main offer, whether graduate students are explicitly included, and whether it counts as a "trial" are unconfirmed.
- No Google source states whether the student AI Pro plan gets the same Antigravity quota as paid Pro. No official answer found.
- No confirmation of how F-1 / international students physically in the US are treated (account country, payment-method country).
- History of earlier student offers (2025 offer, and a reported end of a prior offer on Mar 11, 2026 in non-US regions) was only seen in low-quality sources and is not verified; whether students who redeemed a 2025 free year can redeem again is unknown.

---

## 3. Gemini CLI and Gemini Code Assist free tiers (secondary: course block is IDE-centric)

### Takeaway
The free individual tiers of Gemini CLI and Gemini Code Assist ended June 18, 2026; "Login with Google" no longer works for them. Gemini CLI now requires a paid API key or an enterprise license, and individuals are redirected to Antigravity (IDE, IDE extensions, CLI) with its weekly free quota.

### Cited Findings
- [Official] "Starting June 18, 2026, Gemini Code Assist IDE extensions stopped serving requests" for Gemini Code Assist for individuals, Google AI Pro, and Google AI Ultra tiers; "This also applies to usage of Gemini CLI"; "you can no longer use the Login with Google option to access the IDE extensions or Gemini CLI." Users "can migrate to the Antigravity family of products." Standard and Enterprise subscriptions "are subject to a separate deprecation schedule." No mention of Workspace or education accounts; no quota numbers. — [Gemini Code Assist FAQ](https://developers.google.com/gemini-code-assist/resources/faqs)
- [Official] Antigravity CLI became available to everyone May 19, 2026. On June 18, 2026 Gemini CLI and Code Assist IDE extensions stop serving AI Pro, Ultra, and free individual users; Gemini Code Assist for GitHub stops accepting new installs. Enterprise (Code Assist Standard/Enterprise) access "unchanged." Gemini CLI remains usable with **paid** Gemini and Gemini Enterprise Agent Platform API keys. — [Google Developers Blog](https://developers.googleblog.com/an-important-update-transitioning-gemini-cli-to-antigravity-cli/)
- [3P] Before the shutdown the free tier was 1,000 requests/day with a personal Google account; community testing puts the Antigravity CLI free ceiling in the "low tens of requests per day" (unverified; Google publishes only "refreshed weekly"). Gemini 3 Pro reportedly became paid-only in Gemini CLI on Mar 25, 2026. Code Assist Standard $19/user/mo, Enterprise $45/user/mo. — [Tembo: Gemini CLI pricing](https://www.tembo.io/blog/gemini-cli-pricing); [dev.to post](https://dev.to/owen_fox/gemini-cli-free-tier-shut-down-6-fixes-that-work-2026-26hc)
- [Official] Antigravity IDE extensions exist for other editors, and the free tier includes "all product features, such as scheduled tasks and the CLI." — [Antigravity plans doc](https://antigravity.google/docs/plans)

### Inferences
- This June 18, 2026 shutdown is very likely the "recent policy change" behind the belief that students lost free quota: the 1,000 requests/day free Gemini CLI allowance was the most generous free agentic-coding quota Google offered, and it is gone.
- A university-managed Workspace for Education account does not unlock anything here; the only surviving free path is a personal account on Antigravity.

### Gaps
- Whether a free-tier (unbilled) AI Studio API key still works in Gemini CLI: the blog says "paid" keys; not tested.
- No official numeric free quota for Antigravity CLI.
- Nothing found on Gemini Code Assist behaviour for Workspace for Education accounts specifically.

---

## 4. Google AI Studio / Gemini API free tier: limits and practicality for agentic coding

### Takeaway
A free tier still exists but is Flash-class (plus Gemma 4 and legacy Gemini 2.5 Pro), free-tier data is used to improve Google products, and Google no longer publishes a numeric limits table; limits are per project and shown only in AI Studio. Third-party reports put Flash-class free limits in the tens to low thousands of requests/day, which is thin for an agent loop.

### Cited Findings
- [Official] Rate-limits page (last updated 2026-10-13 UTC) lists no per-model RPM/TPM/RPD for the free tier; limits "depend on a variety of factors (such as your usage tier) and can be viewed in Google AI Studio." — [Gemini API rate limits](https://ai.google.dev/gemini-api/docs/rate-limits)
- [Official] Pricing page (last updated 2026-10-13 UTC): free tier available for Gemini 3.8 Flash, 3.6 Flash, 3.5 Flash-Lite, 3.1 Flash-Lite, 3 Flash Preview, 2.5 Pro, 2.5 Flash, 2.5 Flash-Lite, and **Gemma 4**; **paid-only**: Gemini 4 Argon and Gemini 3.1 Pro Preview. Free-tier content is "Used to improve our products: Yes." — [Gemini API pricing](https://ai.google.dev/gemini-api/docs/pricing)
- [3P] December 2025 brought 50-92% cuts to free-tier quotas (Flash from 250 to 20 requests/day); April 1, 2026 restructuring made the free tier Flash / Flash-Lite only and added enforced monthly spend caps on paid tiers (Tier 1: $250/mo). Numbers conflict across blogs (e.g. 10 RPM / 20-50 RPD vs. 15 RPM / 1,500 RPD for Flash). — [agentdeals.dev, Apr 8, 2026](https://agentdeals.dev/gemini-api-pricing-changes); [laozhang.ai guide](https://blog.laozhang.ai/en/posts/gemini-api-free-tier)
- [Official] RPD quotas are per project (not per key) and reset at midnight Pacific. — [Gemini API rate limits](https://ai.google.dev/gemini-api/docs/rate-limits)

### Inferences
- An agentic IDE session makes many model calls per user request (one per tool step). At a 20-50 requests/day Flash limit (low end of reports) a student gets one or two small tasks per day; at 1,500/day (high end of reports) light daily use is feasible but with per-minute throttling. The spread is too wide to plan a graded project around without each student checking their own AI Studio dashboard.
- Free-tier data being used for product improvement is a disclosure issue for student work and any third-party data.

### Gaps
- No official current numeric free-tier limits; the true per-model numbers must be read from a signed-in AI Studio rate-limit screen.
- Whether AI Studio is usable with a Workspace for Education account at Northeastern was not checked.

---

## 5. Google for Education / Google Cloud credits for students and faculty

### Takeaway
Google Cloud teaching credits exist (faculty apply; students redeem a coupon with a school email; roughly $50/student, valid one year, usable on "all Google Cloud services"), so they can fund Gemini API usage through Google Cloud (Vertex AI / Gemini Enterprise Agent Platform) in a third-party agent. They cannot top up Antigravity's individual plans, and approval can take up to 15 business days.

### Cited Findings
- [Official] Faculty at eligible institutions apply via a form; students confirm a school/college email after the faculty member has received credits; example given: students "might receive a credit in their Cloud Billing account for $50"; "Your credits are valid for one year after you redeem them"; credits "can be used for all Google Cloud services"; free-tier products don't draw down credits; research credits and Qwiklabs credits also exist. Page last updated 2026-10-13 UTC. — [Google Cloud Billing docs: education credits](https://docs.cloud.google.com/billing/docs/how-to/edu-grants)
- [Official, via search-result summary; not fetched directly] Up to $100 per teaching staff and up to $50 per student; applications accepted on an ongoing basis and take up to 15 business days; up to 3 courses per application; approval yields an instructor coupon and a student URL; students cannot apply themselves. — [Google Cloud higher-ed support FAQ](https://support.google.com/google-cloud-higher-ed/answer/10324789); [Teaching credits program page](https://edu.google.com/programs/credits/teaching/)
- [3P, university page] UMD's AI resources page states these course credits can cover Gemini models through Vertex AI, and that qualified academic researchers can separately apply for Gemini API credits and higher rate limits. — [UMD AI coding resources](https://ai-resources.umd.edu/coding-resources.html)
- [Official] Antigravity individual plans do not support bring-your-own-key or organizational tiers through a custom contract; Antigravity on Google Cloud billing is for existing Gemini Enterprise customers with an invoiced Cloud billing account. — [Antigravity plans doc](https://antigravity.google/docs/plans); [Antigravity pricing](https://antigravity.google/pricing)
- [Official] For third-party coding agents with Gemini, Google recommends a Gemini Enterprise or Google AI Studio API key. — [Antigravity FAQ](https://antigravity.google/docs/faq)

### Inferences
- $50/student is meaningful for Flash-class models but would be consumed quickly by Pro-class or Claude-on-Vertex agent loops; it funds a BYOK IDE/agent (not Antigravity itself).
- With up to 15 business days processing, credits requested today would likely arrive after the 3-week project is mostly over; useful for later course blocks, not this one.
- A coupon-funded student billing account is not an "invoiced Cloud billing account," so the Antigravity pay-as-you-go business route is very likely closed to coupon credits.

### Gaps
- No official statement found on whether education credits cover third-party (e.g. Claude) models on the Cloud marketplace or the Gemini Developer API (AI Studio) billing, as opposed to Vertex / Agent Platform.
- cloud.google.com/edu/faculty could not be parsed (content truncated); amounts above rely on the support FAQ as surfaced by search.
- No "Gemini for Education" entitlement that grants Antigravity or coding-agent quota was found; Northeastern's own Google licensing was not investigated.

---

## 6. How far does the free quota realistically go for an agentic full-stack project?

### Takeaway
User and press reports consistently describe the free tier as a trial, not a daily driver: tens of minutes of serious agent work followed by a lockout of up to 7 days. Even Pro users report multi-day weekly lockouts. All numbers are anecdotal.

### Cited Findings
- [Press] XDA (May 12, 2026): free usage "does not even last half an hour" with serious work; author was locked out "for an entire week after just 20 to 30 minutes of active usage"; the "7-day lockout" is the most common complaint; UI can show "100% capacity remaining" right before a multi-day lockout; Pro users reportedly see 6-10 day cooldowns. — [XDA Developers](https://www.xda-developers.com/tried-googles-antigravity-limitation-made-close-it-good/)
- [User] Pro (student plan) user: "No tokens remaining, try again in 6 days" (Feb 2026). — [forum thread](https://discuss.ai.google.dev/t/antigravity-ide-critical-quota-error-6-day-lockout-for-google-ai-pro-subscriber/123417)
- [User] Additional paid-user lockout threads (4-day, 7-day, 10-day), Mar-May 2026. — [forum: 4-day lockout](https://discuss.ai.google.dev/t/hard-proof-paid-premium-tier-enforces-unacceptable-4-day-lockout-on-antigravity/134683); [forum: 7-day lockout](https://discuss.ai.google.dev/t/google-ai-pro-subscriber-stuck-with-7-day-weekly-quota-lockout-on-antigravity/123957)
- [3P] One developer reported hitting the weekly limit at under ~9M input / 200k output tokens (plan not confirmed); an Ultra subscriber reported Claude time falling from about four hours to about 1.5 hours per week. — [search summary of Apiyi / forum posts](https://help.apiyi.com/en/google-antigravity-quota-cut-policy-changes-developer-impact-guide-en.html); [forum: Ultra quota](https://discuss.ai.google.dev/t/antigravity-ultra-quota-now-feels-like-free-tier-bug/136188)
- [3P] Free tier "is enough to test the multi-agent workflow, but don't expect to use it as a daily driver." — [vibecoding.app pricing guide](https://vibecoding.app/blog/google-antigravity-pricing-2026)
- [Official] Quota use depends on "work done" by the agent; simple tasks use less than complex reasoning. — [Google blog feed, Dec 5, 2025](https://blog.google/feed/new-antigravity-rate-limits-pro-ultra-subsribers/)

### Inferences
- On the free tier alone, a 3-week React/Next.js + Node + Postgres project is not realistic: a student who burns the weekly quota in one sitting gets roughly three working sessions across the whole project.
- On the student AI Pro tier it is plausibly workable (5-hour refresh) but with real risk of a weekly ceiling lockout during deadline week, and likely on Gemini 3.8 Flash only if the student year counts as a trial.
- A course should have a fallback harness ready for students who get locked out or cannot redeem the offer.

### Gaps
- No Reddit threads were retrieved directly (search returned forum and blog results); r/google_antigravity October 2026 threads are cited by Preuve but were not read.
- No systematic measurement of free-tier capacity after the May 19, 2026 pooling change; all reports are anecdotal and many predate it.

---

## 7. (Added scope) Can Antigravity or other IDEs use a custom/local model or a user-supplied Gemini API key instead of built-in quota?

### Takeaway
Antigravity: no. Google's docs and staff say there is no bring-your-own-key or custom/local endpoint support, and using third-party software to access Antigravity violates its terms. A user-supplied Gemini key (or a local model) only works in third-party agents/IDEs.

### Cited Findings
- [Official] Plans doc lists as not supported: bring-your-own-key or bring-your-own-endpoint for additional rate limits. — [Antigravity plans doc](https://antigravity.google/docs/plans)
- [Official staff, Jun 22, 2026] Standalone Google AI Studio keys cannot power Antigravity IDE or CLI: "there is no support for a "Bring Your Own Key" setup at this time." Suggested path is OAuth login on the free tier or an AI Pro/Ultra subscription. — [forum thread](https://discuss.ai.google.dev/t/how-to-use-api-key-with-antigravity/172100)
- [User] Setting OpenAI-compatible endpoint/key values in the IDE config does not route requests to the custom endpoint; an open feature request asks for local endpoints (Ollama) and for bundling Gemma 4 locally to offload quota. — [forum: custom models](https://discuss.ai.google.dev/t/how-to-properly-configure-custom-openai-compatible-models-in-antigravity-ide/168654); [forum: Gemma 4 hybrid feature request](https://discuss.ai.google.dev/t/feature-request-native-hybrid-execution-package-gemma-4-local-indexers-to-offload-cloud-model-quotas/176005)
- [3P] A guide that previously claimed local-model support corrected itself: Antigravity has a fixed model list, no local endpoints, no BYOK. "Ollama + Antigravity" guides describe an MCP tool connection, not a model backend. — [agentpedia](https://agentpedia.codes/blog/antigravity-local-models-ollama-setup); [Composio](https://composio.dev/toolkits/ollama/framework/antigravity)
- [Official] Using third-party software to access Antigravity violates the Terms of Service; for third-party coding agents Google recommends a Gemini Enterprise or AI Studio API key. — [Antigravity FAQ](https://antigravity.google/docs/faq)
- [Official] Gemini CLI still accepts paid Gemini / Agent Platform API keys. — [Google Developers Blog](https://developers.googleblog.com/an-important-update-transitioning-gemini-cli-to-antigravity-cli/)

### Inferences
- If the course wants a quota-independent path (API key, education credits, or a local model), it has to be a different IDE/agent than Antigravity. Which BYOK-capable IDEs are best is outside this note's evidence.

### Gaps
- BYOK / local-model support in other IDEs (VS Code + Copilot, Cursor, Cline, Continue, Zed, etc.) was **not researched here**; no sources collected. Needs coverage from the researchers assigned to those tools.
- The models doc sidebar has a "Local models" link under the Antigravity **SDK** section; its content was not read. It may apply to agents built with the SDK rather than the IDE.

---

## 8. (Added scope) Gemma family: latest release, sizes, free-tier limits via AI Studio / Gemini API, tool calling

### Takeaway
Gemma 4 (Mar 31, 2026; E2B, E4B, 26B-A4B, 31B; plus 12B Unified on Jun 3, 2026) is the current generation, Apache-2.0 licensed, with function calling. `gemma-4-31b-it` and `gemma-4-26b-a4b-it` are hosted on the Gemini API free of charge (no paid tier), with function calling supported, but official rate limits are unpublished and there is no evidence either way on reliability in long IDE agent loops.

### Cited Findings
- [Official] Release log: Gemma 4 (E2B, E4B, 31B, 26B A4B) Mar 31, 2026; Gemma 4 MTP Apr 16, 2026; **Gemma 4 12B Unified** Jun 3, 2026; latest entry overall is EmbeddingGemma 2 (740M, embeddings only) Oct 6, 2026. — [Gemma releases](https://ai.google.dev/gemma/docs/releases)
- [3P] Gemma 4 is released under Apache 2.0 (Wikipedia gives Apr 2, 2026 as the release date vs. Mar 31 in Google's log); E2B has 128K context, 31B has 256K context. — [Wikipedia: Gemma](https://en.wikipedia.org/wiki/Gemma_(language_model)); [llmreference](https://www.llmreference.com/model-family/gemma-4)
- [Official] Function calling is documented for E2B, E4B, 12B, 31B, and 26B-A4B instruction-tuned variants via the chat template; thinking mode is described as improving function-calling accuracy; the application must execute and validate calls; context up to 256K. Last updated 2026-06-04. — [Gemma function calling doc](https://ai.google.dev/gemma/docs/capabilities/function-calling)
- [Official] Gemini API hosts `gemma-4-31b-it` and `gemma-4-26b-a4b-it` with function declarations, system instructions, thinking (`thinkingLevel`), image input, and Google Search grounding. Last updated 2026-07-02. — [Gemma on Gemini API](https://ai.google.dev/gemma/docs/core/gemma_on_gemini_api)
- [Official] Pricing page: Gemma 4 is free of charge for input/output; paid tier "Not available"; free-tier data used to improve products. — [Gemini API pricing](https://ai.google.dev/gemini-api/docs/pricing)
- [3P, single source] `gemma-4-31b` and 26B free tier reported as 15 RPM, unlimited TPM, 1,500 requests/day. — [tilnote.io](https://tilnote.io/pages/6a51b3398d9a59d14c1c174c)
- [Official forum / older tables] Gemma 3 & 3n were listed at 30 RPM, 15,000 TPM, 14,400 RPD; this figure belongs to Gemma 3, not Gemma 4, and may be stale. — [forum: questions about Gemma models](https://discuss.ai.google.dev/t/questions-about-gemma-models/100257)

### Inferences
- If the 15 RPM / 1,500 RPD figure is right, hosted Gemma 4 31B would be the most generous free Google API route for an agent in a BYOK IDE (about 1,500 tool steps/day), though 15 RPM will throttle fast loops. This rests on one unofficial source.
- Because Gemma 4 has no paid tier on the Gemini API, there is no way to buy out of the free limits for it there; running it locally (26B/31B need a high-memory machine; 12B and E4B fit typical student laptops) is the alternative.
- Tool calling is supported at the API level, which is necessary but not sufficient for an IDE agent; open models of this size are generally less reliable than frontier models on long multi-step edits, but no source collected here measures Gemma 4 specifically.

### Gaps
- No official Gemma 4 free-tier rate limits (must be read in AI Studio).
- No benchmark or user evidence collected on Gemma 4's tool-calling reliability inside IDE agents (Cline, Continue, Copilot BYOK, etc.); "well enough for an IDE agent" is unanswered.
- Gemma 4 12B Unified details (context, modalities, whether hosted on the Gemini API) not confirmed; the Gemini API doc lists only the 31B and 26B-A4B model IDs.
