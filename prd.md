# PRD: The Assist

*Renamed from LJSportMind on 17 Nov 2026. Tagline: "Every career starts with an assist." The name is the moat: a reference who confirms your work is the assist. Second line (18 Nov): "Show what you've done. See how others got in." It replaced "Advice is everywhere. Proof isn't.", which stopped being true once Stories added advice from people who got in.*

*Updated 17 Nov 2026. Replaces the 21 Oct 2026 version (kept privately). Rewritten after professor feedback: one problem, one paying customer, a moat we build on purpose, and an honest answer on scale.*

**Live app:** https://theassist.vercel.app (Next.js + Supabase, folder `mvp/`). The older plain-HTML site at https://ljentp.vercel.app is no longer where new work happens. **LJ LIVE** (`live-studio/`) is a separate product and is not covered here.

---

## 1. The one problem

**Hiring managers in sports can't tell what an entry-level candidate can actually do, and a résumé doesn't show it.**

- Candidates write "ran game-day operations" or "grew the club's Instagram". Anyone can write that.
- So hiring falls back on who you know. Our first interviewee got every sports job through a person who vouched for him. In his words: "Everything is who you know."
- People without that contact have no way to show the same proof.

**What we are *not* solving as the core problem: finding job listings.** Job search stays in the app because it's why people come back (section 6), but it is a supporting feature, not the product. TeamWork Online, LinkedIn and Indeed already list jobs.

**One-line pitch:** *The Assist lets anyone breaking into sports show proof of their work in one link: files, links and references who confirm it with one click. Employers get candidates they can trust.*

## 2. Who it's for

**Users (free): anyone breaking into the sports industry**, whether or not they played. That includes students, recent graduates, career changers, former players and coaches.

**Expansion: international jobs (not a separate audience).** The audience stays everyone breaking into sports; international means the same proof page and job search reach sports jobs in other countries.
- The app already works in 10 languages and searches jobs in 19 countries.
- Candidates say which countries they can already work in and where they'd like to work. Employers see it on the proof page, and job search points them to the countries they listed.
- **Legal boundary:** The Assist does **not** help with visas or work permits, and gives no legal advice. Candidates list only countries where their right to work is already sorted. The field's label says this ("Countries where I can already work"); since 3 Dec 2026 there's no extra note under it. The app doesn't check it, and the jobs page still reminds people that The Assist doesn't advise on visas when they search a country they haven't listed.
- **Why expand into international jobs:**
  - Proof matters most when the employer can't call the candidate's old boss down the road, which is always the case for a job abroad.
  - A confirmed, translated proof page crosses borders better than a résumé.

**Paying customers: employers.** Teams, clubs, leagues, venues, sports companies, and schools and athletic departments (they hire too).

## 3. Evidence so far (honest)

**Interviews:** 7 people (9 Nov to 7 Dec 2026). All agreed to be quoted; no full names.
- **person-1** (9 Nov), recent grad in venue events: got every sports job through people, not job boards; distrusts AI "robot" tools.
- **person-2** (17 Nov): phone interview after testing the app (called it a resource for **students**). Product feedback, not evidence of demand.
- **person-3** (18 Nov), MLS radio play-by-play broadcaster: a reel plus an alum's name got him in.
- **person-4** (19 Nov), former sports reporter in England, later made redundant: got the job on a portfolio and page-view stats; "nobody vouched".
- **person-5** (24 Nov), NFL team operations, Houston: applied to "any and every job"; a recruiter matched her to a role.
- **person-6** (25 Nov), sports agency intern, Los Angeles: about five years of applying; won on a case study presentation.
- **person-7** (7 Dec), brand strategy at a college sports marketing company, **helps pick summer interns** (the first person who hires): picks on "the work that they've done" plus soft skills; certificates "don't matter".

**What the seven point to (leads, not proof):**
- **Getting picked runs through people** (person-1, 3, 5, 6, 7), but the person is often a stranger you contact yourself or a mentor's contact. Proof can stand in when nobody vouches (person-4).
- **Interviews and work tests, not paper, are where people win or lose** (person-5, person-6's case study). The Assist covers this only through Goldie's interview practice.
- **Getting in costs money or unpaid time** (6 of 7): unpaid internships, degrees, accreditation, job fairs, membership dues.
- **Nobody paid for job-search software**, and 3 insiders (person-5, 6, 7) said they'd give feedback for free. Paying users are the weakest part of the plan.
- **TeamWork Online already shows references** (person-5), so confirmed references alone aren't unique: the difference has to be proof tied to each claim.
- **The one person who hires (person-7) picks on work done plus soft skills**; certificates "don't matter". That supports confirmations that say *how* someone worked.
- Seven people prove nothing. Every point above is a lead to test.

**Outside data on non-athlete job seekers (added after feedback).** Status: ✅ = source opened and checked, ⚠️ = from a search result or summary, not yet checked in the original.

| What | Number | Source | Status |
|---|---|---|---|
| Sport management degrees awarded a year (US) | ~17,500 (2021–22) | [College Factual](https://www.collegefactual.com/majors/parks-recreation-fitness/health-and-physical-education/sports-management/) | ⚠️ |
| Jobs posted on TeamWork Online in a year | 7,653 (2019) | [IU Sports Innovation Institute, 2019 Sports Jobs Report](https://sii.indianapolis.iu.edu/Research/2019-Sports-Jobs-Report.pdf) | ⚠️ |
| Applications per sports job opening | "at least 200" | [Black Enterprise](https://www.blackenterprise.com/social-media-technology-top-growth-sports-employment-sectors/) | ⚠️ unsourced claim, undated |
| Applicants per job, fitness industry (nearest benchmark) | 33 (2022) | [CareerPlug](https://www.careerplug.com/wp-content/uploads/2022/04/Fitness-Industry-Recruiting-Metrics-2022.pdf) | ⚠️ different industry |
| Sport management alumni still in sport | 63% found sport work; only 39% of those stayed (n = 268) | SCHOLE, 2015, vol. 30 | ⚠️ |

**What's still missing:**
- **Hiring managers.** Only one person who hires (person-7, interns), and she wasn't asked directly whether a confirmed reference would change who she picks. Employers are the paying customer, so this is still the biggest gap.
- **A reliable applicants-per-posting number for sports.**

**Next:** 3 hiring-manager interviews asking "Would you open this proof link? Would a confirmed reference change who you interview?" Also ask TeamWork Online or teams' HR for applicant counts.

## 4. Competition

*Redone 5 Dec 2026 from public pages, plus the founder's own signed-in TeamWork Online candidate account (checked 5 Dec 2026). Claims marked ⚠️ are the company's own.*

**The honest summary:** TeamWork Online already has references ("Recommendations") and already charges job seekers. What nobody in sports has is the **work itself** (files, links, timed work samples) next to **confirmations from a checked work email about that specific work**, on one public link. But each half exists somewhere, and one tiny general startup (Workproof) already does nearly the same thing outside sports.

### Sports and esports hiring

| | What it is | References? | Work samples? | Who pays | Size |
|---|---|---|---|---|---|
| **TeamWork Online** (main competitor) | The biggest sports and live-events job board and applicant tracking system; career fairs; an AI sourcing agent for employers | **Yes: "Recommendations".** A candidate copies a request link and sends it to former managers and peers; the recommendation shows the person's name, title and employer and a date, the candidate chooses which to display, and they appear on past and future applications. The recommender's name, title, employer, date and personal email are shown (the one in the founder's account is from a Gmail address). Nothing says the recommender's identity or work email is checked, and a recommendation is about the person in general, not a specific piece of work | **No.** Profile sections are a PDF resume (with autofill), contact information (no website or portfolio field), experience (text: "Description and Accomplishments", no attachments), education, clubs and certifications, recommendations; LinkedIn, TikTok and Instagram links on the dashboard. Applying adds a plain-text cover letter and the employer's questions, with no file uploads. Employers still ask for work: one Frisco RoughRiders posting wanted audio links pasted into the cover letter plus writing samples. **They do check identity:** a free "Verify identity" badge through Checkr (identity only, not work) | Employers (licences, recruiter tools, events) **and candidates: "MVP Access" at $5 a month plus a $59.99 activation fee** (highlighted profile, how many applied to each job, "hidden gem" jobs, a profile analyzer that says which jobs fit, career sessions) | 8.5M+ candidates, 1,500+ organizations, 20K+ hires a year, 85% of NBA/NFL/MLB/MLS/NHL teams, "over 6,000 hired MVP Access users" ⚠️ |
| **WorkInSports** | Sports job board with resume matching and coaching | Not documented publicly | Not documented | Not public | Not public |
| **Prospect HQ** | Hiring network for current and former student-athletes; launched Jan 2026 | No | No; sells "soft skills" of athletes | Employers; free for athletes and schools | 500–700+ colleges ⚠️ |
| **Free Agent** | Private career network for verified college, pro and Olympic athletes | Verifies the athlete's status, not their work | No | Employers and brands | $1.7M angel funding ⚠️ ([MarketScale](https://www.marketscale.com/industries/sports-entertainment/free-agent-launches-private-career-network-for-elite-athletes-with-17m-in-athlete-led-angel-funding)) |
| **Hitmarker** | Biggest gaming and esports job board; new "Hitmarker Profiles" (2026) and Hitmarker Pro for studios | Not mentioned | Profile of "experience and skills"; no verification mentioned | Employers | 6.4k+ live jobs ⚠️ ([hitmarker.net](https://hitmarker.net/)) |
| **LinkedIn** | Profiles, recommendations, jobs | Recommendations: written by any connection, not tied to a specific piece of work, no work-email check | Featured links, not checked | Employers and Premium users | Everyone |

### General "verified career" tools (outside sports, closest to our idea)

| | What it does | How close |
|---|---|---|
| **Workproof** (launched 2026) | One link with references "from clients at confirmed work addresses" and proof of sites a person worked on (DNS / meta tag checks), each dated. Free. Says it doesn't prove the person built the work. ([Product Hunt](https://www.producthunt.com/products/workproof)) | **Closest to ours.** Same mechanism (work-address confirmations + link checks). Tiny today (a handful of followers). Not sports, no jobs, no employers. |
| **Xref.me** (June 2026) | Free "verified career profile": collect employment, academic, volunteer and character references; AI summaries; employers pay $26.99 to unlock a profile for 30 days. ([Xref](https://www.xref.com/blog/introducing-xref-me-verified-career-profile)) | References, but about the **person** in general, not a specific piece of work; no portfolio; backed by an established reference-check company. |
| **Fueler, VERYFY** | Proof-of-work portfolios and skills checks | Work samples, no confirmations. |

### What this means for us (critical)

- **The idea is not unique on its own.** Workproof and Xref.me show that "confirmed references on one link" is something others are already building. The difference has to be **sports and esports**: confirmers who are future hirers, jobs from sports employers, and timed work samples for sports roles.
- **TeamWork Online is the real threat, and closer than we said.** It owns the employers, has 8.5M candidates and AI, and **already has recommendations**. Our difference is narrower than "we have references": they already verify *identity* (Checkr badge), but recommendations aren't checked and aren't tied to a piece of work, and there's no place to show work, so candidates paste links into cover letters. If TeamWork adds work samples and a work-email check, our gap mostly closes. Our only answer is to have the most confirmed work in sports and esports first.
- **TeamWork proves job seekers pay.** MVP Access is $5 a month plus a $59.99 activation fee, and they claim over 6,000 hired MVP users ⚠️. That supports our users-pay model, and it's a price anchor: our Pro has no activation fee.
- **Don't say in the pitch** "TeamWork has no references" (false) or "nobody charges candidates" (false). Say: "TeamWork has recommendations anyone can write. We show the work itself, confirmed by the people who saw it, from a checked work email."

## 5. The moat we will build: network effects from confirmations

**Our moat is network effects, driven by confirmations: every real person who confirms real work they saw makes every proof link worth more, and draws in more employers, job seekers and confirmers. We're building it.** (Named network effects by the owner, 8 Dec 2026; first called "a network of proof", 5 Dec 2026; "proof" here means confirmations only. Uploaded files and links, and AI-marked skill tasks, can be copied and aren't the moat.) The AI, the job feed, the matching rules and the translations can all be copied. Real people confirming real work can't. *(Confirmations built 17 Nov 2026. The deck should give the real count, never imply a finished moat.)*

**What we are: a talent network, not a job board** (professor's framing, 5 Dec 2026). Sports hiring already runs on a talent network: who has seen whose work. Today it's private and informal ("everything is who you know"), so people without connections are invisible. The Assist makes that network visible: every link in it is one person confirming one piece of work they saw.

| | Shows | Checked? | Example |
|---|---|---|---|
| Job board | Jobs and résumés | Identity only (TeamWork's Checkr badge) | TeamWork Online, Indeed |
| Social network | Who you know | No (endorsements are one click) | LinkedIn |
| **Talent network (us)** | **What you've done, and who saw you do it** | **The confirmer, from a work email, about a specific piece of work** | The Assist |

One line: *"TeamWork checks who you are. LinkedIn shows who you know. The Assist shows what you've done, and who saw you do it."*

**Why network effects are the moat:** the app can be copied in weeks; the network (confirmations, confirmers, and who assisted whose hire) can't. Each confirmation makes the network more valuable to everyone already in it, and a copycat starts at zero.

**Why now** (each point is something we've checked; the network only works because all of these are true today):
1. **AI made résumés and cover letters look the same.** Our own test wrote a strong, tailored cover letter in under a minute (5 Dec 2026). When everyone's text reads well, text stops telling employers anything; work and the people who saw it still do.
2. **Employers already ask for work, and the biggest sports job board has nowhere to put it.** A Frisco RoughRiders posting on TeamWork asked for audio and writing samples, pasted as links into a plain-text cover letter; TeamWork has no file uploads or portfolio field (checked 5 Dec 2026).
3. **"Verified" is already normal.** TeamWork added a free identity badge (Checkr). The market has accepted checking *who you are*; nobody checks *what you did*. That's the next step, and the open one.
4. **Confirming is cheap now.** One click from a work email, and our AI help costs about 0.2¢ per credit, so a free tier is affordable.

**Why it can be used in this industry today:** employers don't have to change anything. A candidate pastes one proof link into the cover letter box TeamWork, LinkedIn or a team's careers page already has. The employer opens it like any link. No integration, no new software for the employer. It's live at theassist.vercel.app.

**Honest limit:** a network is only a moat once it's big. Ours is small today (confirmations launched 17 Nov 2026); say the real number when asked.

**How the network effect works (this is the moat):**
1. **Users** ask **anyone they've worked with** (a supervisor, coach, teammate, client, teacher or event manager, in or outside sports) to **confirm** a specific piece of work, with one click from a work account.
2. **Many of those confirmers work in sports and esports, so they're future hirers.** Each confirmation shows them what the platform does, at no cost to us. Confirmers from outside sports still make the record bigger and more believable.
3. **Employers join** to see candidates with confirmed work. Then they post jobs here, ideally only here.
4. **More employers bring more candidates, which brings more confirmations,** which makes the platform more useful to employers.

**Esports counts as sport** (added 5 Dec 2026): it's in the sports list, and esports staff (team ops, casters, content, events) are confirmers and hirers like any other.

A copycat can copy the code but starts with **zero confirmations and zero confirmers**.

**Honest limit:** a confirmer from outside sports doesn't pull an employer in, so the share of confirmations from sports and esports staff is what drives the network effect. Track it.

**What to measure (not sign-ups):**
- confirmed references;
- distinct confirmers, and the share who work in sports or esports;
- employers who open proof links;
- interviews that came from a proof link.

## 6. Scale, and what if job sites block us

**We don't scrape.** Jobs come from three sources that are meant to be used this way (`mvp/lib/jobs.js`):
1. **Adzuna's official job API** (an API is a door a company opens on purpose so other apps can read its data). It covers 19 countries.
2. **Public job feeds that employers publish themselves** through their hiring software (Greenhouse, Lever, Ashby): about 29 sports employers, including Hudl, FanDuel, Genius Sports, The Athletic and TeamSnap.
3. **Public job sheets the founder adds by hand** (added 3 Dec 2026, `mvp/lib/sheet-jobs.js`): people share Google Sheets of sports jobs on LinkedIn. The founder pastes a sheet's link on a private page (`/owner/sheets`, owner only via `supabase/019_sheet_jobs.sql`); no LinkedIn account is connected and nothing is read from LinkedIn itself.
   - **Added automatically, never twice:** a job already in the app (same posting ID or link, or same company + title + location, from any sheet or the job feeds) is skipped; the database refuses repeats too.
   - **Organised automatically:** each job is filed under one of the 8 career paths, its country, work mode (remote/hybrid/on-site) and type (internship/full-time/part-time), and shows in the matching Jobs searches, labelled "via a job sheet".
   - **Kept clean:** dead links, closed deadlines and non-sports jobs are dropped; jobs expire after 60 days; contact names, emails and phones in a sheet are never saved. AI only says which column is which when the header names don't; it never writes job details.
   - Tested on a public 460-job sheet (3 Dec 2026, offline test without the database): 459 would be added, 1 repeat inside the sheet skipped; pasting it again adds 0. A sample of 66 of its links checked live in 2.5 s.

**Risks:**
- Adzuna could change its terms.
- An employer could switch hiring software.

**Why that's acceptable:**
- Job search is the supporting feature, not the product.
- Each employer feed is independent, so losing one doesn't break the rest.
- The long-term answer is **employers posting directly** on The Assist, which is also the business model.

**Scaling the product itself:** each proof page is one database row plus files in storage. It runs on Vercel and Supabase, which grow with paid plans; the cost rises with users, not with code.

## 7. Business model

**Users first, employers too. Building and sharing proof stays free.**

*Changed 18 Nov 2026. The 17 Nov model was "employers pay, candidates never do". Users are now the main paying side, and employers pay full price as well. Live model (inputs you can change): https://claude.ai/artifact/95CgxHPyGBNDYzhYq5Zp2z*

**Free for everyone, always:** the proof page, portfolio, one-click confirmations, Stories and job search. Keeping these free brings in the people that both paying sides want.

**Users pay for the AI they use (since 5 Dec 2026), and for people:**
- **AI credits, priced by what each AI action costs us.** User income and AI cost now grow together: a user who uses more AI pays more, and one who uses none costs nothing.
  - **Costs:** a Goldie answer, a resume read or resume bullets = 1 credit; a tailored application = 3; skill feedback = 2 (Entry), 3 (Experienced) or 5 (Executive). Job search, fit checks, matching, plans and Goldie's instant answers are free.
  - **Free:** 20 credits a month for every account. **Credit pack (owner, 8 Dec 2026; $5 from 6 Dec):** $8 for 15 credits, buy as many as you like (no monthly reset; they last until used up). It was $5 for 100 until 6 Dec; at about 53¢ a credit against about 6¢ on Pro, anyone who needs more than a few answers is better off on Pro. A pack costs us at most about 6¢ of AI plus about 45¢ in card fees, so about $4.49 of $5 is left (`mvp/supabase/023_pack_15.sql`). **Shown by what it buys** ("enough for about 5 tailored applications or 15 Goldie answers"), not just credits. **Packs never turn into Pro on their own; they count only if the user switches** (owner, 6 Dec 2026): if they buy Pro, what they spent on packs in the last 30 days since their last Pro payment comes off their first Pro payment (a one-use Stripe coupon; at least $5 is always charged). From the 2nd pack in a month, the pricing page and the payment page point to Pro. **Pro (owner's decision, 5 Dec 2026), no activation fee, 600 credits a month on every plan:**
    - **$35 a month** (owner, 8 Dec 2026; $30 from 5 Dec), or **$12 a month for an active student**: a school email (.edu, .edu.xx, .ac.xx) proven in the last year (confirmed at sign-up, or a yearly one-time link sent to that inbox). When it lapses, the next month is charged $35 automatically.
    - **Or pay once, no renewal:** a **3-month search for $90** ($30 a month) or **a year for $330** ($27.50 a month) (8 Dec 2026, scaled with the $35 price; were $75 / $280). Each longer plan is cheaper per month, so the ladder makes sense. (The owner first proposed $55 / $280; $55 would have made the year the worse deal, so 3 months moved to $75.)
    - Margin, worst case (all 600 credits used): about $2.40 of AI after Google's January price rise plus card fees, so about $31 of $35 and $9 of $12 is left.
    - Earlier the same day it was $30 for 1,000 credits, then $9, then $19 / $12 for 1,000 credits
  - **What a credit costs us:** about $0.002 today on the main Gemini model (estimate from `mvp/lib/ai-prices.js`; eval runs on the lighter model measured about $0.0007 an answer). Google's price doubles on 1 Jan 2027, so about $0.004.
  - **The 6 Pro features (5 Dec 2026), each chosen to help a user beat other applicants and to grow the network of proof:**
    1. **Recruiter check** (2 credits): after "Tailor", an AI recruiter matched to the user's level (junior or coordinator / mid-level / senior or executive, from "Your level" or the resume; agency or in-house and specialist or generalist from the posting; `mvp/lib/recruiter.js`) reads the application as edited: keep reading or not, a must-have scorecard (proven / claimed / missing), fixes, phrases to cut, claims not backed by the achievements, and questions they'd ask.
    2. **Interview practice** (1 credit an answer): answer the recruiter check's questions in writing; the same recruiter says strong / okay / weak, what worked, what to improve, and an outline of a stronger answer built only from the user's own achievements.
    3. **Proof-first applications:** the tailored cover letter cites up to 2 confirmed references by name, role and organisation, exactly as confirmed, and ends with the proof link. → Employers see confirmations, not just claims.
    4. **Confirmation chaser:** shows whether the reference opened the confirm request (first open by someone other than the owner, robots skipped) and, after 3 days without an answer, a ready-made reminder to send by email or text in one tap. **The Assist still never emails references itself** (no email service and no domain of our own); the user sends it. → More confirmations, which is the moat itself.
    5. **Who opened your proof link:** everyone sees the count; Pro sees when, from which website and which country. No IP or identity stored (`mvp/lib/proof-views.js`, `021_proof_views.sql`).
    6. **Application tracker:** "I applied" on a job, or adding one by hand, puts it in a tracker. Pro sets statuses (interview, offer, rejected) and follow-up dates ("Follow up today"). **The hire report is free for everyone on purpose:** "I got this job" lets the user credit the references whose confirmations helped, and the hire, with those names as "assists", shows on the public proof page. Hires traced to confirmations are the moat metric, so they shouldn't sit behind a paywall.
  - **Price vs TeamWork, the $19 reasoning (5 Dec 2026, replaced by the owner's prices above; kept for the record):**
    - **Job seekers don't stay subscribed.** They pay while they're searching and cancel when hired or tired. Assume an average paid search of **3 months** (an assumption; replace it with real Stripe data once people pay). That's why TeamWork charges $59.99 up front: it gets most of its money before people leave.
    - **So compare a 3-month search, not a year:**

      | | TeamWork MVP Access | The Assist Pro |
      |---|---|---|
      | To start | $64.99 | **$19** (students **$12**) |
      | 3-month search | $74.99 (TeamWork U students $15) | **$57** (students **$36**) |
      | Full year | $119.99 (students $60) | $228 (students $144) |

    - **At $19, a typical customer brings $57, vs $27 at $9:** 2.1× the money. We could lose half the buyers to the higher price and still earn more.
    - **Still cheaper than TeamWork during a normal search** for non-students ($57 vs $74.99), and 3.4× cheaper to start. Long-stayers and TeamWork U students pay more with us: that's deliberate, because they're the few, and they get AI and proof TeamWork doesn't have.
    - **Margin:** worst case, a user spends all 1,000 credits: about $4 of AI after Google's January price rise plus about $0.85 Stripe fee, so about $14 of $19 left (74%); students about $7 of $12. Most users won't spend all their credits.
    - **The honest catch:** price alone won't move people who already paid TeamWork's activation fee. The reason to switch has to be the proof link and the recruiter check. Students are detected by a confirmed school email (.edu, .edu.xx, .ac.xx), the same check as the school badge.
  - **What a credit sells for:** about 53¢ in a pack ($8 for 15); on Pro about 6¢ ($35 a month) or 2¢ (students), if every Pro credit is used. Even after the price rise that is 6–12× what it costs us, so free users' 20 credits are paid for out of the margin.
- **Paid feedback: removed (owner's decision, 7 Dec 2026).** It was never built (waitlist only, 0 sign-ups) and is no longer in the plan or the financial model. **Replaced by AI reviewers (planned, not built):** up to 10 named AI agents (no photos, named like Goldie) give critical, honest feedback on a user's proof inside the app, paid with AI credits. Their feedback is never a confirmation: only people who saw the work can confirm it, so the network of proof stays human.

**Employers pay full price, with no cheap or free plan:**
- **Owner's decision, 6 Dec 2026: employers stay free until candidates have proof, then get a paid plan.** The pricing page already says "Free for now". Charging before there are enough candidates with confirmed proof would slow how many employers join, and employers joining is step 3 of the network of proof. When the paid plan starts, the price below applies.
- **Pro is $35 a month** (owner, 8 Dec 2026; $30 from 6 Dec, $40 was considered). At $35 Pro is cheaper than TeamWork MVP Access ($59.99 activation + $5 a month) in month 1 ($35 vs $64.99) and about the same by month 2 ($70 vs $69.99). **The Assist competes with TeamWork Online and the other competitors; it is not a companion to them** (owner, 6 Dec 2026). Pasting the proof link into TeamWork's cover letter box is only how candidates can use it today; the goal is employers posting and hiring on The Assist directly, where the confirmations live. So the moat is built here, never handed to a competitor. **Individuals are the main revenue (owner, 8 Dec 2026):** Pro and packs bring in about 60% of the base case; businesses and organisations get free early access, so only some of them pay by year 3.
- **At least $5,000 a year** (owner's minimum, 6 Dec 2026; was $2,500–6,000) to search candidates by role and country, post jobs and contact candidates. Untested: no hiring manager has been asked yet. Schools' student programs (from $1,500 a year) are a separate product.
- Schools and athletic departments hire too, so they count as employers.

**Not sold, ever:** paying to show up first when employers search. Ranking stays about the proof.

**Markets: Texas first, then national, then global.**
- **Texas, year 3 (updated 8 Dec 2026: Pro $35 / $12 students, $8 packs of 15, churn counted, businesses and organisations get free early access first):** **$83K / $457K / $2.22M a year** (conservative / base / optimistic).
  - **Individuals:** $48K / **$272K** / $1.54M (Pro $42K / $240K / $1.36M; packs $6K / $32K / $181K). Users reached: 13,367 / 26,734 / 53,468; 5% try Pro in the base. Churn is 30% / 20% / 12% of Pro users cancelling each month, so a Pro user pays about 3.3 / 5 / 8.3 months a year.
  - **Employers and organisations:** $35K / **$185K** / $678K. They join with **free early access** (owner, 8 Dec 2026), then pay at least $5,000 / $5,000 / $6,000 a year. Joined by year 3: 1% / 3% / 8% of 1,765 (18 / 53 / 141); **assumed to keep paying after free early access: 40% / 70% / 80%** (7 / 37 / 113; owner, 8 Dec 2026: base raised from 50% so individuals are 60%). Employer churn after that isn't modelled.
  - **Share from individuals: 58% / 60% / 69%** (was 31% / 46% / 60% on 6 Dec, when every employer who joined was counted as paying).
  - **Base, what can go wrong:** 30% of Pro users cancel each month → about $375K; only 2.5% try Pro → about $337K. If every employer who joins pays (no trial losses) → about $537K.
  - **Assumes the same share still buys at the higher prices** ($35 Pro, $8 packs). Untested; a higher price can mean fewer buyers.
- **AI cost, year 3 (after Google's price rise):** about $5K / $22K / $110K. Revenue left after AI cost: about $78K / $435K / $2.11M (before staff and hosting).
- **United States, year 5:** $0.9M / $5.0M / $24.1M, the Texas model scaled by population (× 10.85).
- **Global:** next. Job search already covers 19 countries.
- **Every input is an assumption.** Individuals now carry the model, so **the biggest risk is whether job seekers pay for Pro at $35** (5% trying it, about 5 paid months). The employer price ($5,000) and how many employers keep paying after free early access are the second risk; no hiring manager has been asked yet.

**Evidence, both ways (honest):**
- **For users paying:** person-3 pays a talent coach for detailed feedback on his work, and says peers pay "like, 30 bucks a month" for a sportscaster job-lead list (second-hand, price unverified). What people pay for is **people and access**.
- **Against:** neither interviewee paid anything *while job hunting*. person-1: "Time, for sure. Money, no." person-3 paid only once he was working in the industry.
- **So:** people pay for people and access. The Assist sells that through proof (confirmed by people who saw the work) and Pro, not through paid feedback sessions (removed 7 Dec 2026).

**History:** before 17 Nov the app charged extra AI answers ($5 for 25), Pro ($9 a month, unlimited) and a school program (from $1,500 a year). Paid AI was switched off on 17 Nov and back on 5 Dec as credits (Pro is now 400 credits a month, not unlimited, so its AI cost has a ceiling).

## 8. Features and status

**Live** = on https://theassist.vercel.app · **On branch** = built, waiting to be merged · **Not built**.

| # | Feature | Status |
|---|---|---|
| 1 | **Passport as 5 steps (3 Dec 2026; Prove moved before Path on 4 Dec, see 6c):** Profile → Prove → Path → Share → Jobs, in the order you use them. Profile holds the form plus achievements, found skills and résumé bullets; saving it opens Path. Picking a target stays on Path (to see the plan) with a "Show tasks" link. Prove has two parts behind one switch: Evidence (files, links, references, credentials) and Skill tasks (your target role's tasks first). Share comes before Jobs. A tick marks finished steps and the Passport opens on the first unfinished one; each step ends with "Next: …". Old links (?tab=portfolio, skills, proof) still land on Prove. Layout rule: what you can do comes first in one short line; explanations sit underneath, folded under "How it works". **Redesign (3 Dec 2026):** the header is a card with an initials avatar, name, target role and "N of 4 done" (Jobs has no finished state), a progress bar and the 5 steps as a numbered stepper (✓ when done); each step opens with a "Your next move" card (step number, title, one line on what to do). Home has two buttons (Start my Passport · Try it now as a guest), a fact strip (languages, job countries, proof is free) and the 3 steps as raised cards; the public proof page and the employer page use the same header card; guests see one slim "Save my Passport" line that opens the email form; the Profile form is grouped (About you · Skills & interests · Career goal · Where you can work); Skill tasks show "Recommended for you" open and other categories folded. | Live |
| 2 | **Portfolio:** upload files (PDF, image, short video, 10 MB), add links, name references. No sign-off needed. Each item can be tied to an achievement line | Live |
| 3 | **Reference confirmation:** the user gets a private link and sends it themselves. The reference sees exactly what was claimed and answers "Yes, that's right" (with an optional comment) or "That's not right". The public page shows "Confirmed by <name>" for confirmed ones only. Owners see declines privately | Live (17 Nov) |
| 4 | **Public proof link:** one page for employers. It's on only while the owner switches it on; contacts are hidden unless shown | Live |
| 5 | **Skill detection** from the user's own words, with the line each skill came from | Live |
| 6 | **Career matches** (8 sports career paths) and a saved **plan** | Live |
| 6c | **Prove before Path; your work builds your paths (4 Dec 2026):** the Passport order is now Profile → Prove → Path → Share → Jobs, so the user shows their work first and the career paths are built from it. Links in a résumé (typed, or hidden behind words in a Word or PDF file) are found without AI; email addresses, LinkedIn profile pages and repeats are skipped. They're added to Prove → Evidence when the Profile form is saved (at most 10 at a time), named with the page's own title. Every piece of work is matched to skills and career paths with no AI (`mvp/lib/work-tags.js`): its words plus the kind of site (YouTube = video, Behance = design, Substack = writing…). Those skills count in matches and plans, and Prove shows "How your work connects to careers". A step without a tick says what it still needs ("To finish this step: add your name…"). Skills found in achievements or work now count toward the Profile tick. The "Apply" plan step is one click, with no "what did you do?" question. The separate "Take a photo of your résumé" button is gone (the upload button already takes photos). | Live |
| 6d | **Resume reading tested with 3 fictional resumes (4 Dec 2026):** `mvp/evals/files/test-resumes/`: Entry (Word file, links hidden behind words), Experienced (text file) and Executive (PDF with a clickable link). All three now give the right level, fill the name, find both work links, and add only real achievements. Fixes from the test: "team captain senior year" no longer counts as a "Senior" job title; contact details (email, phone, web address), "Portfolio: …" labels, degree lines and job-title headings in capitals are never added as achievements (achievements are public); the Name box is filled from the resume's first line; links without a readable page title get a plain name ("YouTube video", "GitHub"), and robot-check pages ("Client Challenge") are ignored. The app now writes "resume" instead of "résumé" (French keeps "résumé", which means "summary" there). | Live |
| 6e | **Every step can be ticked (4 Dec 2026):** the Passport counts all 5 steps ("N of 5 done"). Jobs gets its tick when the user says "I applied" (a button that appears after they open a job's Apply link) or ticks the plan's "Apply to one opening" step; opening a link alone never ticks anything. A guest's Share step says to save the Passport with an email first (a public link needs a confirmed email). The resume reader finds the name in the top 3 lines even when it shares a line with contact details ("LUIS JUAREZ · Dallas · email"), skips headlines like "Sports Marketing Professional", and says so when it can't find one. | Live |
| 6b | **Plan ticks itself from proof (3 Dec 2026):** no repeating work. A "get skill X" step is done when X is already in the user's skills or achievements; the path's "next" step is done when they already have proof for that path (an achievement line, a submitted skill task in that path, or a portfolio item). Done steps show what proved them ("Done by your proof: …") and count in "N of 2 done" on the Passport and the public page. "Apply to one opening" stays a manual tick. Nothing new is stored; it's worked out each time the page opens (`mvp/lib/plan-proof.js`). | Built (PR pending) |
| 6f | **AI credits (5 Dec 2026):** each AI action costs credits in line with its AI cost (Goldie answer, resume read, resume bullets 1; tailored application 3; skill feedback 2 / 3 / 5 by level). 20 free a month; $5 for 100; Pro $30 a month for 1,000 (5 Dec 2026; was $9 for 400). Buttons show their cost ("3 cr"), the Passport shows credits left, and running out shows "Get more credits" (/pricing, which has a "What uses credits" table). Spending is all-or-nothing in the database (`mvp/supabase/020_credits.sql`). | Built (PR pending; SQL to run) |
| 6g | **Passport stamps (5 Dec 2026):** the Passport header is a passport card (name, target, level, credits left) with a gold stamp for each finished step. The step bar stays at the top while scrolling. A finished step shows one line ("Stamped · Jordan Rivera · 3 skills and interests") and its long form folds under "Edit". Each step has one main action; extras (found skills, resume bullets, other career matches, trust badges, invites, AI credits) fold under "More". | Built (PR pending) |
| 6h | **Pro plans and 6 Pro features (5 Dec 2026; prices raised 8 Dec 2026):** $35 a month; $12 for an active student (school email proven within a year, else back to $35 at the next renewal; `/billing/student` yearly check); or one payment for 3 months ($90) or a year ($330); credit packs $8 for 15; 600 credits a month; no activation fee; Stripe prices inline. Features: recruiter check, interview practice, proof-first applications, confirmation chaser, proof link views, application tracker (hire report and assists free for everyone, shown on the proof page). All 10 languages. | Built (PR #81 pending; run `mvp/supabase/021_proof_views.sql` then `022_pro_plans.sql`) |
| 6i | **Pro tools for everyone, with limits (owner, 8 Dec 2026):** three levels, same features. Guest (no account): 10 AI credits a month, 1 recruiter check and 1 interview practice ever, tracker statuses on 3 applications, sees whether a confirmation request was opened, total proof-link opens. Free account: 20 credits, 2 recruiter checks, 3 interview practices, 2 proof-first letters and 3 reminders a month, tracker on the 10 most recent applications, dates of the last 3 opens. Pro ($35): no limits (AI still uses its 600 credits). **Everyone can publish a proof page, guests included** (owner, 8 Dec 2026; a confirmed email was required before). Confirmations stay free and unlimited for everyone: they are the network. Numbers in `mvp/lib/limits.js`; counts in `supabase/025_feature_limits.sql`. | Built, PR open |
| 6j | **Per-job proof links, link auto-fill, one-click payment, pricing restyle (owner, 8 Dec 2026).** Each tracked application gets its own copy of the proof link (`/p/<code>?a=<job code>`); pasted into that application on any job board, it shows "Employer opened your proof · date" in the tracker (Pro on every application; free on the 10 newest, guests on 3). This works everywhere because the signal comes from our link, not from the job board; TeamWork, LinkedIn and Indeed can't be synced. Pasting a job link fills in the title and company when the site allows it (schema.org JobPosting, then share tags; LinkedIn usually blocks it). Every "Go Pro" and "Buy credits" goes straight to Stripe via `/billing/checkout`; someone not signed in gets a guest Passport first, and guests can pay (Stripe asks for their email; the done page asks them to save the Passport). Pricing page: three plan cards with the button at the top, plus a Guest / Free / Pro table from `lib/limits.js`. SQL: `supabase/026_job_proof_links.sql`. | Built, PR open |
| 7 | **Job search:** live postings in 19 countries plus 29 employer feeds, with a **fit check** showing which asked-for skills you have proof for | Live |
| 8 | **Goldie**, a guide that answers common requests instantly and uses AI (Google Gemini) for real questions | Live |
| 8b | **Goldie answers from the user's own records (9 Dec 2026, owner's Option A):** before each AI answer, the server picks only the sections the question needs (profile and plan always; portfolio and references, applications, skill tasks or credits only when asked about) and reads them with the user's own login, so the database only returns that user's rows (`mvp/lib/coach-sources.js`). Each record is labelled and Goldie must cite the ones it used; the chat shows them under the answer ("From: Portfolio · Reference: Jordan Smith"), and labels Goldie didn't receive are dropped. Facts about the user, their records or the app come only from those records; if they aren't there, Goldie says "I couldn't find this". General how-to career advice is still allowed, marked "General advice, not from your records". Questions about other users get "I couldn't find this". Record questions skip the instant shortcuts (e.g. "which job applications were opened" is no longer treated as a job search). No search/retrieval tool needed: one user's records are small (task answers and files are not sent). Evals 26–28 (answerable, not answerable, another user's data). | Built (PR pending) |
| 9 | **10 languages** | Live |
| 10 | **Accounts:** guest first, then save with email | Live |
| 11 | **Where you can work:** "Countries where I can already work" and "Countries I'd like to work in" (up to 10 each, self-stated, no visa advice). The public page shows "Can work in: …, as stated by <name>". The Jobs tab notes when the search country isn't one they listed, with one-click searches in their countries | Live (17 Nov) |
| 12 | **Employer side, step 1:** a "For employers" page. Employers post a role by linking the posting they already have (LinkedIn, Indeed, TeamWork Online or their careers page). After the owner approves it, it shows in candidates' Jobs tab with "Apply on LinkedIn/Indeed/TeamWork Online" and a reminder to include the proof link. Free during early access | Built 17 Nov (needs `mvp/supabase/009_employer_roles.sql`) |
| 12b | **Employer side, step 2:** search confirmed candidates, contact them, pay | Not built |
| 13 | **Trust levels (identity and anti-lying):** every portfolio item shows how much it has been checked: "Added by" (not checked) → "Link verified" (the owner pasted a code into the linked page and the server found it) → "Confirmed from a work email" (a named person signed in with a Google **work** account, e.g. @club.com). The two checks a user can't fake alone: **link verified** (offered on every unchecked link; checked items are listed first) and **work-account confirmation** (personal accounts such as Gmail or Outlook are refused, 24 Nov). Confirmers sign in with Google (no typed-in emails; Microsoft is ready in the code but switched off until set up), can confirm at most 20 claims a day, and can withdraw. A public proof link needs a confirmed email (no throwaway guest pages). Badges: email confirmed, school email (.edu / .ac.xx), LinkedIn connected. Employers must post roles from a work email; the role shows "Posted from @domain". A private "Report" button on proof pages, roles and stories. From user feedback: "how do you know who they are, and stop people lying about their work?" | Built 23 Nov, waiting to merge (needs `mvp/supabase/013_trust.sql`). Google sign-in is switched on and published (24 Nov), for references and on the main sign-in ("Continue with Google"); Microsoft later. Privacy and Terms pages added (Google requires them). LinkedIn needs the LinkedIn provider switched on. Not built: ID checks for employers (waits for payments) |
| 13b | **"Name found on this page":** for links to official pages the owner doesn't control (a team staff list, media guide, broadcast credits, an article byline), the owner taps "Check my name on this page"; the server opens the page (same safety rules as link checks) and looks for their **full Passport name** (first and last, accents and capitals ignored, also "Last, First"). If found, the item shows "Name found on <website> · <date>"; the website is always shown so employers can judge the source. Refused on sites anyone can post to (social profiles, blogs, video channels, Wikipedia and other open wikis, own documents), which keep the owner-code check. 10 checks a day per user. A miss never says "false" (some sites load names in a way the check can't read); it suggests asking a reference. Stops showing if the owner changes their Passport name. Checks the name, not identity: two people can share a name. No private documents are ever collected for proof (decided 29 Nov). | Live 29 Nov (PR #63, `015_name_check.sql` run) |
| 13c | **Credentials:** a fourth portfolio item type. The owner adds the credential's name, the issuer, an optional number and an optional link to their certificate or registry entry. For **BOC** (athletic trainers) and **NSCA** (CSCS, NSCA-CPT…), the card says "Not checked by The Assist" and links to the issuer's own public registry (BOC: search by name or number; NSCA: directory search by name), both checked in a browser on 30 Nov. Any other issuer shows as "added by". The Assist never fills in the issuers' search forms (fragile, may break their terms), so a credential is never marked verified. US Soccer coaching licences wait until their public lookup page is confirmed. **Added 1 Dec:** a credential can carry a certificate file (PDF or photo, shown as "Uploaded by <name>, not checked"), and a certificate link (e.g. a Credly or Accredible badge page) can use "Check my name on this page"; if the full name is found, the card shows "Name found on <site> · <date>" instead of "not checked". | Built 30 Nov, PR pending (needs `mvp/supabase/016_credentials.sql` after `015`) |
| 13d | **Prove a skill (timed work samples):** 40 tasks, one for each sports-industry role, in 8 categories (`mvp/lib/assessments.js`): Executive Leadership & Administration (7), Coaching, Scouting & Team Operations (5), Sports Medicine, Health & Performance (6), Business, Revenue & Marketing (6), Event, Venue & Facility Management (5), Analytics, Data & Sports Technology (3), Media, Broadcasting & Social Content (4), Agency, Legal & Officiating (4). Entry-level hiring difficulty: real constraints and data, a usable deliverable, often a built-in trap (a small sample, a missing signature, a budget that must add up). Executive and medical roles are tested through the junior work around them; nobody diagnoses, treats or gives legal advice. All data made up. The **server** records start and finish times; pasting is blocked; 3 attempts per task; 8 submissions a day. Goldie gives **private** feedback against a marking guide that candidates see only after submitting (some lines give the answer away). Employers never see feedback; no score. The candidate chooses which attempts appear on the public proof page as "Timed in The Assist · 22 of 30 min · attempt 1" (or over the limit), with the task and answer. "My career matches" maps the 8 career paths to categories until matching moves to the 40 roles. Task text English only for now. From person-6's interview: won a job on an employer-set case study. Not tested with employers. | Built 1 Dec, PR #66 pending (needs `mvp/supabase/017_assessments.sql` after `016`) |
| 13e | **Career levels (1 Dec 2026):** three levels, Entry (breaking in, 0–2 years), Experienced (3–7 years or a manager role) and Executive (Director, VP, C-level). 40 Executive tasks, one per role (45–60 minutes, about 450–950 words: board memos with budgets, trade-offs, risks and stakeholders); the 40 earlier tasks are Entry. **40 Experienced tasks** (added 3 Dec 2026), one per role: 35–45 minutes, about 250–650 words, manager-level work (department budgets, staffing, quotas, audits, incident reviews), every number in the marking guides recomputed. The Profile tab has a **Your level** field, saved as `sports_profiles.career_level` (`mvp/supabase/018_levels.sql`, which also raises the stored answer limit to 12,000 characters). Reading a resume sets the level automatically, without AI (`mvp/lib/level.js`): an executive title (Chief, VP, Director, Head of, GM, Commissioner, Athletic Director) → Executive; a manager title (Manager, Senior, Lead, Head coach) → Experienced, or Executive with 12+ years; otherwise 3+ years of work → Experienced; else Entry. "Assistant/Associate" lowers a title one step; school, internship and volunteer lines don't count as work years. The user sees why ("Your resume suggests Executive (title: Vice President)") and can change it. Prove a skill opens on the user's level, with tabs for all three. Goldie's feedback: the main model gets 15 s, then the lite model (the main model was taking 25 s+ on 1 Dec 2026). Stage 3 (planned): career matching uses the 40 roles. | Built (PR pending) |
| 14 | **Stories ("How I got in"):** people who got into sports share their real path step by step (type of step, year, one line each), what helped, whether someone vouched for them, advice, and optionally their first-job pay range and a link to their proof page. Job seekers filter by field and country. A "Paths into [field]" summary appears only once a field has 3+ stories. The author publishes it (or saves a private draft); the owner can hide a story, and the author can't undo that. Guests can't post. From person-3's interview: he learned most from former students a year or two ahead | Live 18 Nov (`mvp/supabase/010`–`012`, all run). First story: an MLS club play-by-play broadcaster, from his interview, published with his OK |
| 15 | **Paid feedback, demand test only:** an "Ask [name] for feedback on your proof" waitlist on every story. Nothing is charged and the author isn't contacted. If enough people join, build paid feedback with The Assist taking a percentage | Built 18 Nov (waitlist only; no payments). **Dropped 7 Dec 2026:** paid feedback is out of the plan; the waitlist box was removed from the app the same day |
| 15b | **Goldie's proof review (7 Dec 2026, replaces paid feedback):** on the Prove tab, once the user has at least one item. One AI call (2 credits, everyone) reads the target role, level and proof items and answers from 3 viewpoints: the hiring manager (would this get an interview?), the skeptic (quotes each claim nothing backs up yet) and someone in the job (what's usually shown that is missing). It ends with one next step, usually "ask the person who saw X to confirm it", with a button that jumps to that item. Each item's check status comes from the database, not the AI; Goldie may not call anything confirmed that isn't. Goldie gets confirmers' role and organisation, never their names or contact details, and reads titles and descriptions, not files or linked pages. Private: never stored, never on the public page, never counts as proof. No score. Code: `mvp/lib/proof-review.js`, `proofReview()` in `mvp/lib/gemini.js`, `mvp/app/profile/proof-review.js`. Tested: 3 Goldie evals (23–25) pass; tried in a local copy with a test guest Passport. | Built (PR pending) |
| 16 | **Résumé from a photo:** "Take a photo of your résumé" (opens the camera on phones) next to the PDF/Word upload. Photos are shrunk on the phone, read by Gemini on the server, and fill the Passport the same way as a PDF. Blurry, dark or non-résumé photos are refused; partly unclear ones carry a "check every line" warning. Nothing is stored | On branch `goldie-evals` (25 Nov) |
| 17 | **Evals for Goldie and the résumé reader:** 31 fixed test cases (9 Dec: 30 of 31; the fail is 18, the backup model still sometimes guesses numbers on a blurry photo, 2 of the last 5 runs); 6 come from real failures or questions; originally 22 (`mvp/evals/`, run with `npm run evals`); 25 Nov: 22 of 22 after fixing fake claims, "Busco" in Spanish searches and Japanese advice questions | On branch `goldie-evals` (25 Nov) |
| 18 | **AI cost log:** every Gemini call's tokens (never the user's text) go to the `ai_calls` table; `npm run ai-costs` prints calls, average tokens and cost per call / per 1,000 calls. Plain-English overview of all AI calls in `harness.md` | On branch `goldie-evals` (25 Nov; needs `mvp/supabase/014_ai_calls.sql`) |

**Dropped since October:** LJ Coach Certification and the Body ID scan. Our early (synthetic, AI-simulated) test interviews suggested employers would ignore a certificate made by us, and proof from real work and real people is stronger. To confirm with real hiring managers.

## 9. Why we designed it this way

- **Proof with no sign-off required.** Requiring approval would block anyone whose old supervisor is slow to answer. Confirmation is an optional extra, not a gate.
- **The user sends the confirm link themselves.** We never email people on the user's behalf, so there's no spam risk. A message from someone they know is also more likely to be opened.
- **One-click confirm, no account.** Every extra step loses confirmers, and confirmers are the network.
- **"Added by the user" is shown honestly.** The public page says The Assist doesn't check files or links. Only references who confirmed are marked confirmed.
- **Tabs instead of one long page.** Our professor found the demo scattered, and one long page hid the proof. Each tab now does one job.
- **No dates on achievements.** Many people can't remember exact dates, and dates weren't needed to judge the proof.
- **Guest first.** People try it before giving an email.
- **Colours carry meaning.** A light, clean background, because employers are the buyer and it should read like a document they can trust. Navy (trust) for headings and buttons; green only for "confirmed" and success; gold (achievement) only on one headline word and the logo; red and amber only for problems.

## 10. Data we store

- **Accounts:** Supabase Auth (email; guests have no email until they save).
- **Passport:** profile, achievements, plan (`sports_profiles`).
- **Portfolio:** items in `portfolio_items`, and files in a private storage bucket.
  - Row-level security means each user can only read and change their own rows.
  - Visitors can only see a profile while its public link is on.
- **Confirmations:** stored on the reference item: a random 64-character link token, the answer, the date and an optional comment of up to 300 characters. We don't ask confirmers for their email.
- **Stories:** one per account in `stories` (name or initials shown, role, field, country, steps, answers, optional pay range). Authors can only read and change their own; visitors only see approved stories, through a function that never returns the author's email or account id.
- **Feedback waitlist:** `feedback_waitlist` (which story, the account if signed in, an optional email). Nobody but the owner can read it.
- **Never kept:** uploaded résumé files and photos. They're read in memory on the server (PDFs and photos by Gemini) and only the text goes back to the page.

## 11. Known limits

- **No platform can fully stop lying.** The Assist shows how each claim was checked instead (#13).
  - A confirmer still proves only that they own an email. A friend with a company email could still vouch falsely; the confirmer's name, role and email domain are shown so an employer can call.
  - Link checks prove a page is the owner's, not that the work on it is good.
  - Confirmations made before #13 show as "Confirmed (before email checks)".
  - Identity checks (government ID) are only planned for employers, who pay.
- **The AI runs on Google Gemini's free tier.** It's limited to about 20 requests a day per model. Busy days fall back to a lighter model, then to rules.
- **The job feed depends on Adzuna and on employers' public feeds** (section 6).

## 12. Open questions (next tests)

1. Would hiring managers open a proof link, and would a confirmed reference change who they interview? *(3 interviews)*
2. What would an employer pay, and for what: posts, search or contact?
3. How long do Pro users keep paying after they're hired? *(track Pro users still paying after 3 months; the model assumes 20% cancel a month)*
4. Students first (both interviewees hinted at this), or career changers first?
5. Which countries first when expanding into international jobs? Where are our first employers?
6. Name: renamed to **The Assist** (17 Nov), after person-2 said founder initials in a product name look personal. Web address changed 18 Nov to **theassist.vercel.app** (the old address still works). Still to do: a USPTO trademark search.
