# Northeastern-provided AI tools for students (Claude partnership, Microsoft/GitHub Copilot) and IDE coding use

Research date: 2026-10-13. All Northeastern pages below were fetched live on that date unless marked otherwise. Pages were read through an automated fetch-and-summarize tool, so short quotes are reliable but long passages are paraphrased. Reddit (r/NEU) could not be searched (domain blocked to the crawler), so there are NO student user reports in these notes.

Verdict on the professor's two beliefs (details and sources in the sections below):

- Belief 1, "we cannot use the Northeastern Anthropic partnership via VS Code and GitHub Copilot": HALF RIGHT.
  - Right about GitHub Copilot: a claude.ai seat cannot be plugged into Copilot or other third-party tools.
  - Outdated/incomplete about VS Code: Northeastern now has a "Claude Premium" seat, by approved request, that officially includes Claude Code (which runs in the terminal and as a VS Code extension). The DEFAULT student plan is not described as including Claude Code. Whether students get Premium approved is unconfirmed.
- Belief 2, "Microsoft Copilot special access is only for faculty and staff": CORRECT for the paid tier (Microsoft 365 Copilot Premium, announced Sept 2026, faculty/staff by request). Students do get the free Microsoft Copilot Chat. Neither is a coding-in-IDE tool; Northeastern's ITS pages do not mention GitHub Copilot at all.

## 1. What is the Northeastern-Anthropic agreement, what plan do students have, who is covered, how do they sign in?

### Takeaway
Since April 2025 every active Northeastern student, faculty and staff member (all campuses) gets Claude via SSO under a "Claude for Education" / enterprise-level license. As of Oct 2026 there are TWO tiers: the default "Northeastern University" plan (monthly usage limits) and "Claude Premium" (by approved request; higher session-based limits, Claude Code, connectors, latest models).

### Cited Findings
- Anthropic announced Claude for Education on 2 Apr 2025 with Northeastern as the first university design partner; search summary of the announcement gives 13 campuses and about 50,000 students, faculty and staff (figure is Anthropic's, not restated by Northeastern's own release) — [Anthropic news](https://www.anthropic.com/news/introducing-claude-for-education); [Axios, 3 Apr 2025](https://www.axios.com/local/boston/2025/04/03/northeastern-ai-claude-partnership)
- ITS (3 Apr 2025): Claude is available to all active students, faculty, and staff — [ITS announcement](https://its.northeastern.edu/2025/04/03/introducing-claude-northeasterns-new-ai-tool) (older source; consistent with current pages below)
- Current ITS AI page (fetched 2026-10-13): "Claude for Education gives active faculty, staff, and students enterprise-level access through their Northeastern account." — [ITS AI at Northeastern](https://its.northeastern.edu/ai/)
- Current Claude site (fetched 2026-10-13): "Northeastern provides Claude to all students, faculty, and staff"; the default plan is named "Northeastern University" and has "monthly usage limits"; sign-in is "Log in with SSO" (login link https://claude.ai/login?sso=true); a personal account on the same @northeastern.edu address can coexist and may need to be signed out first — [claude.northeastern.edu](https://claude.northeastern.edu)
- Two-tier structure (fetched 2026-10-13, page itself undated): default plan "available to active faculty, staff, and students" with monthly limits; Claude Premium provides "higher, session-based usage limits" and "access to more advanced tools and features, including Claude Code, approved connectors, and the latest available models" — [Claude Premium at Northeastern](https://claude.northeastern.edu/claude-premium/)
- Premium eligibility wording: "reserved for members of the Northeastern community who need higher limits"; for "university teaching, learning, and research"; "not intended for personal use or non-Northeastern-related work". The page does NOT restrict Premium to faculty/staff and does NOT explicitly say students are eligible. Request is via a Microsoft Form: https://forms.cloud.microsoft/r/XXSuy9v9Rf — [Claude Premium at Northeastern](https://claude.northeastern.edu/claude-premium/)
- Premium is a separate workspace: chats/projects/files do not transfer; usage "may be reviewed periodically" and inactive users may be moved back to the default plan; limits and features "may change without prior notice" — [Claude Premium at Northeastern](https://claude.northeastern.edu/claude-premium/)
- 2026 update: ITS Faculty and Staff Tech Update of 27 Feb 2026 said Opus 4.6 and Sonnet 4.6 come with Northeastern's enterprise Claude.ai license (from search summary, page not fetched directly) — [ITS, 27 Feb 2026](https://its.northeastern.edu/2026/02/27/faculty-and-staff-tech-update-february-27-2026/)
- Student Tech Update, 23 Sep 2026: "Northeastern students have access to university-supported AI tools, including Claude and Microsoft Copilot Chat"; it does not mention Claude Premium, Claude Code, GitHub, or Gemini — [ITS Student Tech Update, 23 Sep 2026](https://its.northeastern.edu/2026/09/23/student-tech-update-september-23-2026/)
- Approved connectors on Northeastern's Claude include GitHub ("let Claude Code cloud sessions work in your repos"), Atlassian, Figma, Canva, PubMed and others; "Claude Science (beta)" is limited to "Northeastern faculty with a Claude Premium seat"; Claude for Chrome, Slack, Google Workspace, Notion, and the Netlify/Supabase Claude Code plugins are "under review" (not approved) — [Northeastern Claude connectors](https://claude.northeastern.edu/connectors/)

### Inferences
- The one place the site singles out faculty for a Premium feature (Claude Science beta) suggests Premium seats in general are not faculty-only, but this is inference, not a stated rule.
- The Premium tier looks like a response to cost: the page's own FAQ says the two-offer structure keeps Claude broadly available while supporting heavy users "sustainably and affordably". A course-wide request for ~all students in two sections may therefore be treated as a budget decision, not a formality.
- The GitHub connector description mentioning "Claude Code cloud sessions" indicates Northeastern has Claude Code enabled at the organization level for at least some seats.

### Gaps
- Not confirmed: whether students (or a whole class) are approved for Premium seats, the approval criteria, turnaround time, and whether an instructor can request seats in bulk for a course. The Premium page is silent. Ask ITS (help@northeastern.edu / Tech Service Portal).
- Not confirmed: the cost to the university/department of a Premium seat and whether Khoury is charged back.
- Not confirmed: the numeric usage limits of either tier.
- The KB article "How do I access Claude.ai?" (KB000022945) was not readable (ServiceNow portal); [link](https://service.northeastern.edu/tech?id=kb_article_view&sysparm_article=KB000022945&sys_kb_id=6403958193d86a949e7d321b6aba10ff&spa=1).
- No student user reports obtained (Reddit blocked).

## 2. Does the university Claude seat include Claude Code (CLI, VS Code / JetBrains extensions)? Seat gating, admin controls, limits

### Takeaway
Technically yes: Anthropic's Claude Code signs in with any Team/Enterprise claude.ai account, in the terminal and in the VS Code extension. In practice it is gated by seat type and admin settings; at Northeastern the official site lists Claude Code only under the request-only Claude Premium seat.

### Cited Findings
- Claude Code accepts these account types: Pro/Max subscription; "Claude for Teams or Enterprise: log in with the claude.ai account your team admin invited you to"; Claude Console (API billing); cloud providers (Amazon Bedrock, Google Cloud, Microsoft Foundry) — [Claude Code docs: Authentication](https://code.claude.com/docs/en/authentication) (fetched 2026-10-13)
- The same credentials apply to "the CLI and the surfaces that wrap it, including the VS Code extension, the Agent SDK, and GitHub Actions"; admins can restrict logins to their organization (forceLoginOrgUUID), verified for terminal and VS Code extension logins — [Claude Code docs: Authentication](https://code.claude.com/docs/en/authentication)
- "Subscription OAuth credentials from /login ... is the default for Claude Pro, Max, Team, and Enterprise users"; if ANTHROPIC_API_KEY is set in the environment it takes precedence once approved — [Claude Code docs: Authentication](https://code.claude.com/docs/en/authentication)
- Enterprise seat models (Anthropic support, fetched 2026-10-13): new contracts use "a single seat type" whose fee "gives each user access to Claude on web, desktop, and mobile, plus Claude Code and Cowork", with usage "billed separately at standard API rates" and "no plan or seat-level usage limits" (admins can set org/user spend limits). Older contracts have "Chat" and "Chat + Claude Code" seats, or Standard and Premium seats where "usage limits do apply" — [What is the Enterprise plan?](https://support.claude.com/en/articles/9797531-what-is-the-enterprise-plan)
- Anthropic, Aug 2025: Team and Enterprise customers can upgrade to premium seats that include more usage and Claude Code — [Anthropic news: Claude Code on Team and Enterprise](https://www.anthropic.com/news/claude-code-on-team-and-enterprise) (older source)
- Admin gating: Anthropic's Console-to-Enterprise migration article tells admins to confirm Claude Code is enabled for the Enterprise organization in admin settings and that custom roles/groups can scope it (search summary; article not fetched) — [support.claude.com article 14128775](https://support.claude.com/en/articles/14128775-claude-code-on-console-to-enterprise-migration)
- Anthropic's Enterprise tutorial states standard seats exclude Claude Code and premium seats include it (search summary only; the page redirected and was not read) — [Anthropic tutorial](https://academy.claude.com/tutorials/how-to-enable-claude-code-for-your-enterprise-team)
- Northeastern lists Claude Code as a Claude Premium feature; the default-plan page does not mention Claude Code at all — [Claude Premium](https://claude.northeastern.edu/claude-premium/); [claude.northeastern.edu](https://claude.northeastern.edu)
- Other universities show how variable this is: Syracuse says its members get standard seats and students must buy Claude Code access themselves through an individual Console workspace; UT Dallas lists Standard $216/user/yr and Premium $600/user/yr (search summaries, not fetched) — [Syracuse](https://answers.atlassian.syr.edu/wiki/spaces/ITSAI/pages/540934169); [UT Dallas](https://atlas.utdallas.edu/TDClient/30/Portal/Requests/Service/576/Enterprise-AI-Tools)

### Inferences
- Northeastern's "default plan vs Premium, session-based limits" vocabulary matches Anthropic's older Standard/Premium seat model, in which Claude Code is tied to the Premium seat. So a student on the default seat most likely cannot use Claude Code (login would succeed but Claude Code would be refused or have no entitlement). This is inferred from the two pages, NOT tested.
- If a student does hold a Premium seat, the path is: install Claude Code or the VS Code extension, run /login, choose the claude.ai account, complete Northeastern SSO, and select the Premium workspace/organization (Premium is a separate workspace).
- Session-based limits on a Premium seat are shared between chat and Claude Code, so heavy agentic coding can exhaust a session window.

### Gaps
- Untested: what actually happens when a default-plan Northeastern student runs `claude` and logs in with SSO. A two-minute test by a student (or the professor's own default-plan workspace) would settle it.
- Unknown which Anthropic seat model Northeastern's contract is on (legacy Standard/Premium vs usage-billed single seat) and when it renews; this determines both limits and cost per student.
- JetBrains was not checked specifically.

## 3. Does the university plan include Anthropic API / Console access or credits? Student or educator credit programs?

### Takeaway
No. Northeastern says it is only "exploring API access options", and a claude.ai seat is not an API key. Anthropic has no educator/course API-credit program that I could find; the only student route is the campus ambassador / Builder Club program, which is closed for Fall 2026.

### Cited Findings
- Northeastern FAQ: the university is "currently exploring API access options"; contact the IT Service Desk for current details — [claude.northeastern.edu](https://claude.northeastern.edu) (fetched 2026-10-13; statement undated and may be stale)
- Claude Console (API billing) is a separate account type from a Team/Enterprise claude.ai login in Claude Code's own docs — [Claude Code docs: Authentication](https://code.claude.com/docs/en/authentication)
- Anthropic campus programs (fetched 2026-10-13): Claude Builder Club (undergraduates), Campus Conversations (master's students), Claude Science workshops (PhD/postdocs); "The program is closed for Fall 2026"; applications ran 1-12 Sep; program runs Sep 2026 to Jun 2027. API credits appear only as something Builder Club leaders share with members ("resources (like API credits)"), not as a standalone benefit. No offering for educators or courses — [Claude campus programs](https://claude.com/programs/campus)
- Stipend conflict: the fetched page says USD 3,600; a search summary of anthropic.com/campus said $1,750 for a 10-week commitment (likely an older cohort) — [claude.com/programs/campus](https://claude.com/programs/campus); [anthropic.com/campus](https://www.anthropic.com/campus)
- A third-party guide states there is no single "Anthropic Student Program" with an application page (secondary source) — [aireiter](https://aireiter.com/blog/claude-api-free-credits-every-way)

### Inferences
- If Northeastern has a Builder Club chapter, its members could receive some API credits, but amounts are unspecified and it is not a way to equip a whole class.
- A course needing API keys must currently fund them (department purchase of Console credits, or students paying), or go through a cloud provider.

### Gaps
- I found no official Anthropic page for course/educator API credits; absence of evidence, not proof none exists. The professor could ask Northeastern's Anthropic account contact (via ITS) or Anthropic education sales directly.
- Whether Northeastern has an active Claude Builder Club in 2026-27 was not checked.
- Whether ITS's "exploring API access" has progressed since the page was written: ask ITS.

## 4. Can a claude.ai seat be used inside GitHub Copilot or other third-party IDE tools (Cursor, Cline)?

### Takeaway
No. A claude.ai login works only in Anthropic's own apps (claude.ai, Claude Code and its IDE extensions). Copilot's Claude models are sold and billed by GitHub; third-party tools need an API key, which the university plan does not provide.

### Cited Findings
- Anthropic policy (fetched 2026-10-13): OAuth "is intended exclusively for purchasers of Claude Free, Pro, Max, Team, and Enterprise subscription plans and is designed to support ordinary use of Claude Code and other native Anthropic applications"; "Anthropic does not permit third-party developers to offer Claude.ai login into their own applications"; developers "should use API key authentication through Claude Console or a supported cloud provider" — [Claude Code docs: Legal and compliance](https://code.claude.com/docs/en/legal-and-compliance)
- The same page explicitly allows an end user "signing in to the unmodified Claude Code binary with their own Claude subscription" — [Claude Code docs: Legal and compliance](https://code.claude.com/docs/en/legal-and-compliance)
- Enforcement history (secondary sources): third-party clients were blocked from subscription OAuth from about 9 Jan 2026 and the docs were clarified 19 Feb 2026; tools such as OpenCode and Goose dropped OAuth for API keys — [WinBuzzer, 19 Feb 2026](https://winbuzzer.com/2026/02/19/anthropic-bans-claude-subscription-oauth-in-third-party-apps-xcxwbn/); [Gigazine, 20 Feb 2026](https://gigazine.net/gsc_news/en/20260220-anthropic-third-party-block)
- GitHub Copilot in VS Code supports "bring your own key" with Anthropic listed as a provider; BYOK does not cover code completions and is billed by the provider, not Copilot — [VS Code docs: language models](https://code.visualstudio.com/docs/copilot/language-models); [GitHub changelog, 22 Apr 2026](https://github.blog/changelog/2026-04-22-bring-your-own-language-model-key-in-vs-code-now-available/)
- On Copilot Free and Copilot Student, "access to models is available through auto model selection only" (no picking Claude models) — [GitHub Copilot plans](https://docs.github.com/en/copilot/get-started/plans) (first 100k characters of the page read)

### Inferences
- The only ways to get Claude inside Copilot are (a) a paid Copilot plan whose model list includes Claude, billed by GitHub, or (b) BYOK with an Anthropic API key, which Northeastern does not issue. The Northeastern seat helps with neither.
- Claude Code's own VS Code extension is the legitimate "Claude in VS Code" route for a Northeastern Premium seat.

### Gaps
- No source found that addresses Cursor specifically; the general policy covers it.

## 5. Northeastern ITS: which AI tools, and who is eligible (students / faculty / staff)?

### Takeaway
Students get Claude (default plan) and Microsoft Copilot Chat. Faculty/staff additionally can request Microsoft 365 Copilot Premium, Teams Premium and Gamma. GitHub Copilot and Google Gemini are not listed anywhere on the ITS AI pages checked.

### Cited Findings
| Tool | Eligibility per Northeastern | Source |
|---|---|---|
| Claude (default plan) | active students, faculty, staff | [ITS AI](https://its.northeastern.edu/ai/) |
| Claude Premium (incl. Claude Code) | "members of the Northeastern community who need higher limits", by approved request; student eligibility not stated | [Claude Premium](https://claude.northeastern.edu/claude-premium/) |
| Microsoft Copilot Chat | "comes with Northeastern's Microsoft 365 license"; described as a chat experience "for all"; students named in the 23 Sep 2026 Student Tech Update | [ITS AI](https://its.northeastern.edu/ai/); [microsoft365.northeastern.edu](https://microsoft365.northeastern.edu/); [Student Tech Update](https://its.northeastern.edu/2026/09/23/student-tech-update-september-23-2026/) |
| Microsoft 365 Copilot Premium (Copilot inside Word/Excel/Outlook/Teams, custom agents, Work IQ) | "Faculty and staff can request the upgrade"; students not mentioned | [ITS, Sep 2026](https://its.northeastern.edu/2026/09/14/microsoft-365-copilot-premium-expands-ai/); [microsoft365.northeastern.edu](https://microsoft365.northeastern.edu/) |
| Teams Premium (AI meeting features) | faculty and staff, by request | [ITS AI](https://its.northeastern.edu/ai/) |
| Gamma | "Northeastern staff and faculty" | [ITS AI](https://its.northeastern.edu/ai/) |
| GitHub Copilot, Gemini | not mentioned on the ITS AI page, the Sept 2026 tech updates, or the "tech resources you may not know you have" article | [ITS AI](https://its.northeastern.edu/ai/); [ITS, 21 Sep 2026](https://its.northeastern.edu/2026/09/21/the-tech-resources-you-may-not-know-you-have/) |

- The Copilot Premium article's date is taken from its URL (14 Sep 2026); the request link is in the Tech Service Portal: https://service.northeastern.edu/tech?id=sc_cat_item&sys_id=6d944d669387c350b5e974f86cba108e — [microsoft365.northeastern.edu](https://microsoft365.northeastern.edu/)
- Copilot Chat "does not automatically access your emails, chats, or meetings" (search summary of ITS article, 28 May 2026) — [ITS, 28 May 2026](https://its.northeastern.edu/2026/05/28/practical-ways-to-use-copilot-in-your-everyday-workflow-create-polished-presentations-in-minutes-with-gamma/)

### Inferences
- The "special access for Microsoft Copilot" the professor recently got is almost certainly Microsoft 365 Copilot Premium (announced Sept 2026), which is faculty/staff-only as documented. His belief is correct.
- Microsoft 365 Copilot (Chat or Premium) is an Office/productivity assistant, a different product from GitHub Copilot. Neither tier gives an agentic coding assistant in VS Code, so it is irrelevant to the course's IDE needs regardless of eligibility.

### Gaps
- Whether Northeastern has any institutional GitHub Copilot Business/Enterprise licence (e.g., through Khoury or a GitHub Enterprise instance): nothing found; searches returned only Northwestern results. Ask Khoury Systems / ITS.
- Whether Northeastern provides Google Gemini / NotebookLM to students: nothing found in pages checked; not confirmed either way.
- ai.northeastern.edu and Khoury pages were not fetched; the service.northeastern.edu AI catalogue is behind a portal.

## 6. GitHub Copilot for students via GitHub Education (not a Northeastern service)

### Takeaway
Students can get Copilot individually through GitHub Education's "Copilot Student" plan (free, agent mode included, auto model selection only, unspecified AI-credit allowance). Sign-ups were paused from 20 Apr 2026 and the reopening is not reliably confirmed.

### Cited Findings
- GitHub's plans page (fetched 2026-10-13) lists Copilot Free, Copilot Student, Pro, Pro+, Max, Business, Enterprise. Copilot Student: "Available to verified students. Get access to Copilot's features for free."; includes agent mode, cloud agent and code review; "An allowance of GitHub AI Credits" (amount not stated in the portion read); models via auto selection only — [GitHub Copilot plans](https://docs.github.com/en/copilot/get-started/plans)
- Verified teachers get Copilot Pro free through GitHub Education — [GitHub docs: free access to Copilot Pro](https://docs.github.com/en/copilot/how-tos/manage-your-account/get-free-access-to-copilot-pro)
- New sign-ups for Copilot Student, Pro and Pro+ were paused effective 20 Apr 2026, with students approved for the Student Developer Pack left on Copilot Free — [GitHub community discussion #194618](https://github.com/orgs/community/discussions/194618); [The Next Web](https://thenextweb.com/news/github-copilot-signup-pause-agentic-ai-usage-limits)
- A third-party guide says sign-ups reopened gradually from 17 Jun 2026 (unverified against GitHub's changelog) — [Layer3 Labs](https://www.layer3labs.io/guides/github-copilot-student)

### Inferences
- The official plans page fetched today shows no pause notice in the portion read, which is consistent with sign-ups having reopened, but that is weak evidence.

### Gaps
- Current (Oct 2026) status of new Copilot Student activations and the size of its AI-credit allowance: not confirmed. Have one student try to activate before relying on it.

## 7. Cloud / AI credits from Northeastern or Khoury; Azure for Students

### Takeaway
No Northeastern or Khoury cloud-credit program for courses was found. Azure for Students gives $100 without a credit card, but the credit cannot be spent on Marketplace offers (which is how Claude is sold on Azure), and user reports say Azure OpenAI deployments often fail on student subscriptions.

### Cited Findings
- Azure for Students (official, fetched 2026-10-13): "$100 credit" usable "within 12 months"; "No credit card required"; "Available only to full-time university students"; renewable annually while a student; when the credit runs out the subscription is disabled unless converted to pay-as-you-go — [Azure for Students](https://azure.microsoft.com/en-us/free/students)
- Same page markets "industry-leading technology like Azure OpenAI" to students, and its FAQ says "No, you can't use your credit for Azure Marketplace offers." — [Azure for Students](https://azure.microsoft.com/en-us/free/students)
- User reports (Microsoft Q&A forum, not official): student subscriptions hit "quota insufficient" and region restrictions deploying Azure OpenAI models in Foundry; one July 2026 responder says Foundry is allowed but Azure OpenAI model billing is not on student subscriptions — [Microsoft Q&A 5949792](https://learn.microsoft.com/en-us/answers/questions/5949792/azure-for-students-unable-to-deploy-any-azure-open); [Microsoft Q&A 2224916](https://learn.microsoft.com/en-us/answers/questions/2224916/azure-ai-foundry-quota-insufficient-issues-student)
- Claude on Azure Foundry is a Marketplace/third-party offer; a forum answer says free or credit-only subscriptions are not supported for Claude, and The Register reported a founder billed about $1,600 because Azure (startup) credits did not apply to Claude — [Microsoft Q&A 5851352](https://learn.microsoft.com/en-in/answers/questions/5851352/claude-usage-in-azure-foundry); [The Register, 13 Mar 2026](https://www.theregister.com/2026/03/13/a_cautionary_tale_azure_startup_credits/)
- Google offers faculty-applied Cloud teaching credits for a course's students (generic program, not Northeastern-specific) — [Google Cloud teaching credits](https://edu.google.com/programs/credits/teaching/)
- Claude Code can authenticate against Microsoft Foundry, Bedrock or Google Cloud instead of a claude.ai login — [Claude Code docs: Authentication](https://code.claude.com/docs/en/authentication)

### Inferences
- Official marketing ("access Azure OpenAI") conflicts with forum reports (deployments blocked). Treat Azure for Students as unreliable for powering a coding agent; and it cannot fund Claude at all because of the Marketplace exclusion.
- Google Cloud teaching credits (Gemini via Vertex) are the most plausible instructor-obtainable credit route, but that is outside this note's scope and was not investigated.

### Gaps
- No Khoury or Northeastern page on cloud credits for courses was found (search returned other universities). Ask Khoury Systems whether the college has AWS/Azure/GCP education credits or an AWS Academy arrangement.
- No official Microsoft statement found on exactly which Foundry models a student subscription may deploy.

## Questions for the professor to put to Northeastern ITS (help@northeastern.edu / Tech Service Portal)

These are the unresolved points above, collected:
1. Are students eligible for Claude Premium seats, and can an instructor request them for a whole course (CS 6983, two sections, Oakland and San Jose)? Criteria, turnaround, cost/chargeback?
2. Is Claude Code enabled or blocked for the default "Northeastern University" plan?
3. What are the Premium session limits, and do they hold up for agentic coding assignments?
4. Has "exploring API access options" produced anything (Console organization, API credits for courses)?
5. Does Northeastern or Khoury hold a GitHub Copilot Business/Enterprise licence or GitHub Education campus agreement covering students?
6. Does Khoury have cloud credits (AWS/Azure/GCP) for courses?
