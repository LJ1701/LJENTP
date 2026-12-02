// "Prove a skill": timed work samples, one for each of 40 sports-industry roles in 8 categories (1 Dec 2026).
// Level: what a hiring manager would set for an entry-level or junior version of the role. Executive and medical
// roles are tested through the junior work around them (a finance analyst for the CFO, the medical office for the
// team physician): nobody is asked to diagnose, treat or give legal advice. Each task gives real constraints
// (time, budget, data) and asks for a usable piece of work. Every club, person, sponsor and number is made up;
// no real data and no private documents (decided 29 Nov 2026). Task text is in English for now.
//
// Fields: id (stable, stored with each attempt), cat (CATEGORIES index), role, title, minutes (time limit),
// words [min, max], brief (the situation), data (optional, shown as a fixed-width block), deliver (exactly what
// to hand in), rubric (Goldie's marking guide: candidates see it only after submitting, since some lines give
// the answer away).

export const CATEGORIES = [
  "Executive Leadership & Administration",
  "Coaching, Scouting & Team Operations",
  "Sports Medicine, Health & Performance",
  "Business, Revenue & Marketing",
  "Event, Venue & Facility Management",
  "Analytics, Data & Sports Technology",
  "Media, Broadcasting & Social Content",
  "Agency, Legal & Officiating"
];

// Until career matching moves to these categories: which categories fit each of the 8 career paths in
// lib/careers.js (same order), for the "My career matches" filter.
export const PATH_TO_CATS = [[6, 3], [1, 5], [6], [1, 2], [1, 5], [3], [4], [0, 1, 3]];

export const ASSESSMENTS = [
  {
    id: "content-match-night", cat: 6, role: "Social Media & Content Creator", title: "Match-night posts", minutes: 25, words: [120, 320],
    brief: "You run social media for Harbor City FC. Tonight they came from behind to beat Northport 2–1. The next home game is Saturday and tickets are selling slowly.",
    data: `Halftime: Harbor City 0–1 Northport
57'  Harbor City 1–1  (Leo Mensah, header from a corner)
88'  Harbor City 2–1  (Ana Ruiz, #9, first goal in 6 games)
Attendance: 14,200 (capacity 18,000)
Next home game: Saturday 7 pm vs Westfield · tickets from $18`,
    deliver: "Three posts: (1) an X/Twitter post at full time, (2) an Instagram caption for a photo of Ana Ruiz, (3) a TikTok/Reels video plan: the hook line for the first 2 seconds plus a 4–6 shot list. At least one post must sell Saturday's tickets without sounding like an ad.",
    rubric: ["Each post fits its platform (length, tone, format)", "Uses the real match facts correctly", "The ticket call-to-action is specific and natural", "The video hook would stop someone scrolling"]
  },
  {
    id: "journal-recap", cat: 6, role: "Sports Journalist / Beat Writer", title: "Game recap from a box score", minutes: 30, words: [250, 380],
    brief: "You cover the Valley Hawks for a local site. Write tonight's recap from the box score. You have no quotes yet.",
    data: `Valley Hawks 88 – 84 Lakeside Royals (Hawks: 12-5, 5 straight wins)
Q1 18-24 · Q2 22-20 · Q3 25-19 · Q4 23-21
Hawks: J. Ortiz 27 pts (11-18 FG), 8 reb · D. King 14 pts, 9 ast · M. Webb 12 pts off the bench
Royals: T. Grant 31 pts, 4 TO in 4th quarter
Hawks trailed by 9 late in Q2
Hawks bench: 30 pts vs Royals bench 11`,
    deliver: "A headline and a 250–380 word recap with a strong first sentence. Use only the facts above. Where a quote would go, write [quote needed]; never invent one.",
    rubric: ["The lead sentence tells the story of the game", "All numbers match the box score", "No invented quotes or facts", "Clear structure: lead, turning point, key players, what's next"]
  },
  {
    id: "journal-play-by-play", cat: 6, role: "Play-by-Play Announcer & Color Commentator", title: "Radio call of one attack", minutes: 20, words: [120, 260],
    brief: "Write the radio call for this attack in the 85th minute, Harbor City 1–1 Northport, as if live. Listeners can't see anything.",
    data: `84:40 Harbor City keeper rolls it to #4 Mensah
84:48 Long pass to #11 Diaz on the left wing
84:52 Diaz beats one defender, cuts inside
84:56 Pass to #9 Ruiz at the edge of the box
84:58 Ruiz shoots low, keeper saves, rebound
85:01 #8 Okafor scores from 6 yards · 2–1
Stat sheet: Okafor's first goal of the season · Ruiz has 3 shots tonight`,
    deliver: "The play-by-play call (60–90 seconds read aloud), then two short lines of colour commentary that use one fact from the stat sheet.",
    rubric: ["A listener could follow where the ball is", "Pace builds to the goal", "Colour lines add a real fact", "Names and numbers are right"]
  },
  {
    id: "coach-session-plan", cat: 1, role: "Head & Assistant Coach", title: "90-minute session plan", minutes: 30, words: [200, 450],
    brief: "Your U12 team lost the last three games to teams that pressed high. Plan Tuesday's session.",
    data: `Players: 16 (two are much less experienced) · Coaches: 2
Space: half a full-size field · Equipment: 12 balls, 20 cones, 8 bibs, 2 small goals
Focus: passing and receiving under pressure`,
    deliver: "A 90-minute plan: warm-up, three activities that build on each other, and a game at the end. For each part: time, set-up (size, numbers), and 2 coaching points. Say how you adapt for the two less experienced players.",
    rubric: ["Times add up to about 90 minutes", "Activities build toward pressure in a game", "Set-ups fit the space and equipment", "Real adaptation for different levels"]
  },
  {
    id: "coach-player-plan", cat: 1, role: "Director of Player Personnel / Development", title: "8-week plan for one player", minutes: 25, words: [180, 400],
    brief: "Maya, 14, is your fastest winger but loses the ball often. Build her an 8-week development plan.",
    data: `Last 5 games: 41 touches/game · 12 ball losses/game · 2 goals · 1 assist
Crosses: 3 of 15 found a teammate
Strengths: pace, works hard defending · Trains: 2x a week + 1 game`,
    deliver: "An 8-week plan with 2–3 measurable goals (based on the numbers), what she works on each fortnight, and how you will measure progress.",
    rubric: ["Goals are measurable and realistic (e.g., ball losses from 12 to 8)", "Uses her strengths, not only weaknesses", "Fits two sessions a week", "Clear way to track progress"]
  },
  {
    id: "scout-shortlist", cat: 1, role: "Pro & Amateur Scout", title: "Winger shortlist from data", minutes: 30, words: [180, 400],
    brief: "The club needs a winger aged 23 or under. Salary budget: up to $90,000 a year. Recommend two.",
    data: `Player  Age  Minutes  Goals/90  xG/90  KeyPasses/90  Salary
A       22   2,410    0.31      0.28   2.1           $85,000
B       21     480    0.75      0.33   1.4           $40,000
C       24   2,800    0.40      0.35   2.6           $70,000
D       23   1,950    0.18      0.30   2.9           $65,000
E       20   1,700    0.26      0.24   1.8           $95,000
F       23   2,200    0.22      0.21   1.2           $55,000`,
    deliver: "Your top 2 in order, each justified with at least two numbers. Name one player you ruled out because of a data trap and explain the trap.",
    rubric: ["Respects the age and budget rules (C and E are out)", "Spots the small-sample trap (B: 480 minutes)", "Uses goals vs xG sensibly (D creates and is unlucky)", "Clear, ranked recommendation"]
  },
  {
    id: "scout-when-we-concede", cat: 5, role: "Sports Data Scientist / Performance Analyst", title: "When do we concede?", minutes: 20, words: [120, 280],
    brief: "The manager asks why the team keeps dropping points. Here are this season's goals conceded by 15-minute period.",
    data: `Minutes   Conceded   Scored
0-15      2          3
16-30     3          4
31-45     2          5
46-60     3          4
61-75     4          3
76-90+   11          2
Substitutions: 70% made after the 75th minute`,
    deliver: "The pattern in one sentence with numbers, two possible reasons, two recommendations, and one extra piece of data you would want before deciding.",
    rubric: ["Identifies the late-game collapse with numbers (11 of 25)", "Reasons are plausible and tied to the data (late subs, fitness)", "Recommendations follow", "Asks for genuinely useful extra data"]
  },
  {
    id: "market-activation", cat: 3, role: "Corporate Partnerships / Sponsorship", title: "Sponsor activation package", minutes: 30, words: [180, 400],
    brief: "Riverbank Credit Union has $25,000 for the season. Their goal: 500 new accounts from fans aged 18–30.",
    data: `Assets available (season price):
LED board, 4 home games ............ $6,000
Half-time on-field game (10 games) .. $8,000
Student night naming (1 game) ...... $5,000
Instagram series, 6 posts .......... $4,000
QR code on all tickets ............. $3,500
Email to 22,000 fans (2 sends) ..... $2,500
Stadium wifi splash page ........... $3,000`,
    deliver: "A package within $25,000: which assets, the total, why each one reaches 18–30 year-olds, and how you would count new accounts (what you track, and how you'd prove it came from the club).",
    rubric: ["Stays within budget and the total is correct", "Assets fit the 18–30 audience", "Measurement is concrete (unique code, landing page, QR scans)", "Sounds like a pitch the sponsor would buy"]
  },
  {
    id: "market-tuesday-promo", cat: 3, role: "Ticket Sales & Service", title: "Sell a slow Tuesday game", minutes: 25, words: [150, 330],
    brief: "Tuesday's game has sold 3,100 of 8,000 seats with 10 days to go. Plan a promotion and write the email.",
    data: `Last season's Tuesday promos:
"Family 4-pack $49" ......... +1,200 tickets
"Student night $10 w/ ID" ... +900 tickets
"Free scarf first 2,000" .... +400 tickets (cost $6/scarf)
Email list: 22,000 · average open rate 31% · 3.5% of openers click`,
    deliver: "Your promotion (and why, using last season's results), a target for extra tickets, and the email: subject line and body under 150 words.",
    rubric: ["Choice is justified with last season's numbers", "Target is realistic given the email reach (~240 clicks per send)", "Email has a clear offer, deadline and button", "Subject line is specific"]
  },
  {
    id: "events-run-of-show", cat: 4, role: "Event & Game-Day Coordinator", title: "Game-day run of show", minutes: 30, words: [200, 450],
    brief: "Friday's game: 5,000 fans expected, kickoff 7:00 pm, gates open 5:30 pm. You have 24 staff.",
    data: `Staff: 8 gate/ticket scanners · 6 ushers · 4 concessions · 2 medical · 4 floaters
Must happen: security sweep, scanner tests, sponsor booth set-up (needs 1 hr),
anthem singer sound check, half-time youth game (20 kids), post-game clear-out
Venue empty by 10:30 pm`,
    deliver: "A timeline from 2:00 pm to 10:30 pm: time, task, who owns it. Show where the 24 staff are at gate opening and at half-time.",
    rubric: ["All required items are scheduled in a sensible order", "Staff numbers add up at the two key moments", "Buffers before gate opening", "Clear owners for each task"]
  },
  {
    id: "events-lightning-delay", cat: 4, role: "Facility / Stadium Operations Manager", title: "Lightning delay response", minutes: 20, words: [150, 320],
    brief: "It's 6:30 pm. Lightning is detected 6 miles away; your policy is to clear the stands. 3,000 fans are inside, 1,500 are queueing outside. Kickoff was 7:00 pm.",
    data: `Covered areas: concourse (holds 2,500), team tunnel (staff only)
Policy: resume 30 minutes after the last strike within 8 miles
Comms: PA system, big screen, club X/Instagram, ticketing app push`,
    deliver: "Your step-by-step actions for the first 30 minutes (who does what), the exact PA announcement, and the social post.",
    rubric: ["Safety first: stands cleared, overflow plan for 4,500 people vs 2,500 capacity", "Clear order and owners", "PA message is calm, short and specific", "Social post sets expectations without promising a time"]
  },
  {
    id: "events-tournament-budget", cat: 0, role: "Executive Director (governing body, nonprofit, youth league)", title: "Youth tournament budget", minutes: 25, words: [120, 300],
    brief: "You're running a 2-day, 16-team youth tournament. Find the entry fee that breaks even, then cut costs.",
    data: `Costs:
Field rental ........ $1,200 per day
Referees ............ 24 games x $60
Medical cover ....... $400 per day
Trophies/medals ..... $900
Insurance ........... $350
Wristbands, signs ... $300
Expected sponsor income: $1,500`,
    deliver: "The total cost, the break-even fee per team (show the sum), a fee you'd actually charge and why, and two realistic cost cuts with their savings.",
    rubric: ["Total and break-even are correct ($6,190 costs; $4,690 after sponsor; ~$293/team)", "Shows the working", "Charged fee has a reason (buffer, market)", "Cuts are realistic and quantified"]
  },
  {
    id: "ops-road-trip", cat: 1, role: "Equipment & Clubhouse Manager", title: "Road-trip logistics", minutes: 30, words: [150, 350],
    brief: "28 people travel to two away games: Thursday in Northport (380 miles) and Saturday in Westfield (210 miles from Northport). Budget: $18,000.",
    data: `Charter bus: $3.50/mile, max 10 hours driving a day
Flights: $260/person per leg, 1 h flight + 3 h airport time
Hotels: Northport $140/room/night, Westfield $120 (2 people per room)
Per diem: $45/person/day
Home → Northport: Wed · Northport → Westfield: Fri · Westfield → home (300 miles): Sun`,
    deliver: "Your plan (bus, flight or mix), the full cost broken down and under budget, and a day-by-day itinerary from Wednesday to Sunday.",
    rubric: ["Costs are calculated correctly and add up", "Stays under $18,000", "Itinerary is realistic (rest, travel limits)", "Choice of transport is justified"]
  },
  {
    id: "ops-renewals-memo", cat: 5, role: "Business Intelligence & Pricing Analyst", title: "Season-ticket renewals memo", minutes: 25, words: [150, 320],
    brief: "The GM wants a memo on season-ticket renewals before deciding next year's prices.",
    data: `Section      Holders  Renewed  Price now  Price change last year
Lower centre    800     728      $1,200     +4%
Lower ends      1,100   858      $800       +12%
Upper centre    1,400   1,190    $500       +3%
Upper ends      900     540      $350       +15%
Family zone     500     465      $400       0%`,
    deliver: "A memo with the renewal rate for each section, two insights (with numbers), and a recommendation for next year's prices.",
    rubric: ["Renewal rates are right (91%, 78%, 85%, 60%, 93%)", "Links bigger price rises to lower renewals", "Recommendation follows from the data", "Short and readable for a busy GM"]
  },
  {
    id: "ops-inbox", cat: 0, role: "Chief Operating Officer (COO)", title: "Prioritise a Monday inbox", minutes: 20, words: [150, 320],
    brief: "It's Monday 9 am. You're the operations coordinator and these eight requests arrived over the weekend.",
    data: `1. League: roster compliance form due today 5 pm
2. Sponsor: their logo was missing from Saturday's big-screen ad
3. Player's visa renewal document needs a club letter by Wednesday
4. Intern asks what to wear to Thursday's event
5. Bus company: Thursday pickup time not confirmed
6. Fan complaint: parking took 40 minutes
7. Coach wants video room booked Tuesday 10 am
8. Accountant: two invoices need approval by Friday`,
    deliver: "All eight in priority order with a one-line reason each, who handles it (you or someone else), and what you do in your first hour.",
    rubric: ["Deadlines and risk drive the order (1, 3, 5, 2 near the top)", "Delegates sensibly", "First hour is concrete", "Nothing is dropped"]
  },
  // ---- New tasks (1 Dec 2026): one per role in the 8 categories ----
  // 0 · Executive Leadership & Administration
  {
    id: "exec-ceo-investment", cat: 0, role: "CEO / Team President", title: "Pick one off-season investment", minutes: 30, words: [180, 380],
    brief: "Ownership has $2M this off-season for ONE project. As the president's chief of staff, write the recommendation they will take to the owners.",
    data: `Option A: Video board upgrade · cost $2.0M · new sponsor revenue ~$450K a year · lasts 10 years
Option B: Premium club seats (300 seats) · cost $2.0M · $1,500 per seat per season · expect 70% sold
Option C: Youth academy fields · cost $1.8M · $120K a year in rental income · future players, community goodwill
Attendance last season: 71% of capacity (down from 78% the year before)`,
    deliver: "Your recommendation, the payback period of each option in years (show the sum), one real risk of your choice, and one decision only the owners can make.",
    rubric: ["Payback is right: A ≈ 4.4 years, B ≈ 6.3 years (300 × $1,500 × 70% = $315K a year), C = 15 years", "Connects falling attendance to the risk in option B", "Recommendation follows from the numbers, not just preference", "Names a genuine owner-level decision"]
  },
  {
    id: "exec-cfo-variance", cat: 0, role: "Chief Financial Officer (CFO)", title: "Half-year budget variance memo", minutes: 30, words: [180, 380],
    brief: "It's the end of the first half of the season. As a finance analyst for the CFO, explain where the budget is off and forecast the full year.",
    data: `Line              H1 budget   H1 actual   Full-year budget
Ticket revenue    $4.0M       $3.4M       $8.0M
Sponsorship       $2.5M       $2.7M       $5.0M
Media rights      $1.5M       $1.5M       $3.0M
Player payroll    $4.5M       $4.9M       $9.0M
Travel            $0.6M       $0.8M       $1.2M
Note: two players re-signed in March, adding $0.4M per half-year for the rest of the contract. A playoff run is unlikely.`,
    deliver: "The three biggest variances with amounts and likely causes, the first-half net result against budget, and a full-year forecast of the net result with your assumptions stated.",
    rubric: ["First-half net is $1.0M below budget ($1.9M actual vs $2.9M budget)", "Names the big variances: tickets −$0.6M, payroll +$0.4M, travel +$0.2M (sponsorship +$0.2M is good news)", "Full-year forecast states an assumption (e.g., ≈ $3.8M if the second half repeats the first, vs $5.8M budget)", "Treats the payroll increase as lasting, not one-off"]
  },
  {
    id: "exec-cro-revenue-plan", cat: 0, role: "Chief Revenue / Commercial Officer", title: "Find the extra $2.4M", minutes: 30, words: [180, 380],
    brief: "Next season's revenue target is $20.0M, up from $17.6M. Show the revenue leadership team where the extra $2.4M comes from.",
    data: `Stream           This season   Growth, last 3 yrs   Notes
Tickets          $8.2M         −2% a year           attendance 71% of capacity
Sponsorship      $5.0M         +9% a year           2 premium categories unsold (bank, airline)
Merchandise      $1.6M         +4% a year           online store launched mid-season
Premium/suites   $2.1M         +6% a year           8 of 24 suites unsold
Food & drink     $0.7M         +3% a year           club keeps 20% of concession sales`,
    deliver: "A target for every stream that adds up to $20.0M, your two biggest bets with reasons from the data, and one stream you won't push and why.",
    rubric: ["Stream targets add up to exactly $20.0M", "Big bets come from the data (unsold sponsor categories, unsold suites, new online store)", "Growth targets are realistic against each stream's history", "Explains a stream to deprioritise (e.g., food & drink, where the club keeps only 20%)"]
  },
  {
    id: "exec-commissioner-media", cat: 0, role: "League Commissioner", title: "Choose a media-rights deal", minutes: 30, words: [180, 380],
    brief: "Your 10-team league has two media offers for the next five years. Write the recommendation for the team owners, who split media money equally.",
    data: `Offer A, regional TV network: $3.0M a year, fixed · 40 games on cable · league keeps streaming rights
Offer B, streaming platform: $1.8M a year + 25% of subscription revenue from league content
         Platform's estimate: 60,000 subscribers at $8 a month watch league content · all games streamed, no TV
Last season's TV games averaged 180,000 viewers`,
    deliver: "The yearly value of each offer and per team (show your sum for B), the main risk in each, your recommendation, and one term you'd negotiate.",
    rubric: ["B is worth ≈ $3.24M a year only if the estimate holds (60,000 × $8 × 12 × 25% = $1.44M + $1.8M); per team $300K vs ≈ $324K", "Weighs guaranteed money against an uncertain estimate", "Considers reach (TV audience) as well as money", "Negotiation ask protects the league (e.g., a minimum guarantee or audit rights)"]
  },
  {
    id: "exec-ad-budget-cut", cat: 0, role: "Athletic Director (AD)", title: "Make a $400,000 budget cut", minutes: 30, words: [180, 380],
    brief: "The university cut the athletics budget by $400,000. Propose where the cut comes from.",
    data: `Sport                Budget    Revenue   Athletes
Football             $3.2M     $2.9M     95 men
Men's basketball     $1.4M     $1.6M     15 men
Women's basketball   $1.1M     $0.3M     15 women
Baseball             $0.9M     $0.1M     35 men
Softball             $0.6M     $0.05M    22 women
Track & field        $0.7M     $0.0M     30 men / 30 women
Admin & travel pool  $1.0M     —
Rules: cuts can't reduce opportunities for women (Title IX), and no sport can be cut entirely this year.`,
    deliver: "Where each dollar of the $400,000 comes from (amounts must add up), why, and how you'll explain the cuts to coaches.",
    rubric: ["Cuts add up to exactly $400,000", "Respects both rules (no lost opportunities for women, no sport removed)", "Reasoning uses the numbers (net cost per sport, shared admin pool)", "Clear, fair message to coaches"]
  },
  // 1 · Coaching, Scouting & Team Operations
  {
    id: "team-gm-salary-cap", cat: 1, role: "President of Operations / General Manager", title: "Get under the salary cap", minutes: 30, words: [180, 380],
    brief: "Your basketball team is $1.2M over next season's $40.0M salary cap. As the GM's assistant, recommend a plan.",
    data: `Next season payroll: $41.2M (cap $40.0M) · Season after: $37.0M before changes (cap $41.0M)
Option 1: Trade guard J. Ortiz ($6.5M, 15 pts/game, age 31) for two players totalling $4.0M (12 pts/game combined)
Option 2: Release backup C. Diaz ($2.0M, 4 pts/game); release costs $0.6M "dead money" that still counts on the cap
Option 3: Restructure star D. King ($12M): move $2M into a bonus paid the season after
          → cap hit $10M next season, $14M the season after`,
    deliver: "Next season's payroll under each option (show the sums), the effect of option 3 on the season after, and your recommendation with the on-court cost.",
    rubric: ["Payrolls are right: option 1 $38.7M, option 2 $39.8M, option 3 $39.2M", "Sees option 3 pushes the season after to $39.0M (still under $41.0M)", "Weighs cap room against losing points or depth", "Clear recommendation"]
  },
  // 2 · Sports Medicine, Health & Performance (planning and communication tasks: nobody diagnoses or treats)
  {
    id: "med-atc-emergency-plan", cat: 2, role: "Athletic Trainer (ATC)", title: "Emergency action plan for a tournament", minutes: 30, words: [180, 400],
    brief: "You're the athletic trainer for a weekend youth soccer tournament at a park. Write the venue's emergency action plan. This tests planning and communication, not medical treatment.",
    data: `Site: 4 fields in a row (1 to 4), parking beside field 1, one gated entrance (Gate A, off Elm Road)
AED: one unit, in the tournament tent beside field 2
Staff: you + 2 volunteers with CPR certification · radios for all three
Nearest hospital: 12 minutes by ambulance · Saturday afternoon forecast: 31 °C (88 °F)`,
    deliver: "Each person's role, the step-by-step response to a player who collapses on field 4 (who does what, in order), how the ambulance gets in, and a heat plan for Saturday.",
    rubric: ["Clear roles: one gives care, one calls emergency services, one fetches the AED and meets the ambulance", "Notices field 4 is farthest from the AED and plans for it", "Ambulance route is specific (Gate A open, someone waiting there)", "Concrete heat plan (water breaks, shade, cooling, schedule changes)"]
  },
  {
    id: "med-clearance-report", cat: 2, role: "Team Physician (medical office)", title: "Return-to-play status report", minutes: 20, words: [120, 280],
    brief: "You work in the team's medical office. The head coach wants a status report before Saturday's game. You report facts; doctors make the medical decisions.",
    data: `Player   Injury        Cleared by doctor?     Paperwork           Expected return
Ruiz     Ankle sprain  Yes (Mon)              Complete            Available
Okafor   Concussion    No, step 4 of 6        Complete            Earliest next Thursday
Mensah   Hamstring     Yes (Tue)              Missing signature   Available once signed
Diaz     Illness       Yes (Wed)              Complete            Available
Webb     Knee (ACL)    No                     Complete            Out for the season
King     Shoulder      Appointment Friday     —                   Unknown until Friday`,
    deliver: "A report the coach can read in one minute: who's available, who isn't, what must happen before Saturday, and who you'll chase for what.",
    rubric: ["Available: Ruiz and Diaz; Mensah only once the signature is in", "Okafor, Webb out; King unknown until Friday, with no guessing", "Lists the actions (Mensah's signature, King's Friday result)", "Makes no medical judgement beyond the data"]
  },
  {
    id: "med-pt-rehab-summary", cat: 2, role: "Physical Therapist", title: "Rehab progress summary for coaches", minutes: 20, words: [120, 280],
    brief: "You support the physical therapist. Summarise a player's knee (ACL) rehab for the coaching staff in plain words, using the clinic's criteria to start running.",
    data: `Week   Knee bend   Strength vs other leg   Pain (0-10)   Single-leg hop vs other leg
6      115°        62%                     3             —
8      128°        71%                     2             —
10     135°        79%                     1             74%
12     138°        84%                     1             82%
Clinic criteria to start running: knee bend ≥ 130°, strength ≥ 80%, pain ≤ 2, hop ≥ 80%`,
    deliver: "Which criteria are met and since when, what that means for starting to run, and what coaches should expect next, without promising a return date.",
    rubric: ["All four criteria are met at week 12, not week 10 (strength 79% and hop 74% fell short then)", "Plain language a coach understands", "Doesn't promise a game-return date", "Says the next phase is decided by the medical staff"]
  },
  {
    id: "med-sc-in-season-week", cat: 2, role: "Strength & Conditioning Coach", title: "In-season training week", minutes: 30, words: [180, 400],
    brief: "Plan one in-season strength and conditioning week for a college soccer team.",
    data: `Games: Wednesday 7 pm and Saturday 1 pm
Sessions: Monday, Tuesday, Thursday, Friday mornings (60 minutes each), plus Sunday recovery
Squad: 26 players · 11 played 80+ minutes last Saturday
Weight room: 8 racks · Rule: no heavy lower-body lifting within 48 hours before a game`,
    deliver: "Each day's aim, main activities and intensity; how you treat the 11 high-minute players differently; and how 26 players share 8 racks.",
    rubric: ["Heavy lower-body work only when it's 48+ hours before a game (Monday or Thursday morning, not Tuesday or Friday)", "Recovery placed after games", "Workable rack plan for 26 players (groups or waves)", "High-minute players get a lighter or different plan"]
  },
  {
    id: "med-nutrition-travel-day", cat: 2, role: "Sports Nutritionist / Dietitian", title: "Away-game fuelling plan", minutes: 25, words: [150, 330],
    brief: "Plan the team's fuelling for an away game day. These are general team guidelines, not individual medical advice.",
    data: `08:00 breakfast at hotel (buffet) · 11:30 bus to stadium (2 hours, no stops)
14:00 arrive · 14:45 warm-up · 15:30 kickoff · ~17:20 game ends · 19:30 flight home (no meal possible after 18:30)
Food: hotel buffet, snacks bought by staff (budget $15 per player, 26 players), water only at the stadium
Guideline: carbohydrate-focused meal 3–4 hours before kickoff · small snack 60–90 minutes before · recovery snack within 30–60 minutes after`,
    deliver: "What players eat and drink at each point, the snack shopping list within budget, and one risk you'd plan for.",
    rubric: ["Spots that the pre-game meal window (11:30–12:30) clashes with the bus, and solves it (late breakfast-lunch or packed meal)", "Snack and recovery timing match the guideline", "Shopping list stays within $390", "Names a real risk (delays, hydration in heat, allergies)"]
  },
  {
    id: "med-psych-free-throws", cat: 2, role: "Sports Psychologist / Mental Performance Coach", title: "Free-throw routine under pressure", minutes: 25, words: [150, 330],
    brief: "A basketball player shoots well in practice but not in games. Design a pre-shot routine and a way to test it. You are coaching performance, not diagnosing anything.",
    data: `Guard, age 20 · Practice free throws: 82% (400 attempts)
Games: 61% (85 attempts) · Last 2 minutes of close games: 44% (18 attempts)
Player says: "I rush it when the crowd is loud." · Current routine: none, shoots as soon as the ball is handed over`,
    deliver: "A pre-shot routine (steps, under 10 seconds), how they'll practise it under pressure, and how you'll measure over 6 weeks whether it works.",
    rubric: ["Routine is concrete and fits under 10 seconds", "Practice adds real pressure (noise, consequences, fatigue)", "Measurement uses game numbers and warns that 18 attempts is a small sample", "No clinical labels or diagnosis"]
  },
  // 3 · Business, Revenue & Marketing
  {
    id: "biz-brand-theme-nights", cat: 3, role: "Sports Marketing & Brand Manager", title: "Pick next season's theme nights", minutes: 25, words: [150, 330],
    brief: "Choose three theme nights for next season from last season's results.",
    data: `Theme night           Extra tickets   Cost      Social mentions   Sponsor pays
Bark in the Park      +1,100          $4,000    2,300             $3,000 (pet store)
Retro jersey night    +600            $18,000   5,800             —
Heritage night        +900            $6,000    1,700             —
Superhero night       +1,400          $9,000    3,100             —
Teacher appreciation  +300            $2,000    400               $2,000 (credit union)
Average ticket: $22 · Theme-night budget: $20,000 (sponsor money adds to it)`,
    deliver: "Your three nights, the net value of each (extra ticket money − cost + sponsor; show the sums), and one way to make your weakest pick stronger.",
    rubric: ["Net values right: Bark ≈ +$23,200, Superhero ≈ +$21,800, Heritage ≈ +$13,800, Teacher ≈ +$6,600, Retro ≈ −$4,800", "Stays within budget", "Weighs brand value (Retro's social buzz) sensibly, not only ticket money", "Improvement idea is concrete (e.g., find a sponsor)"]
  },
  {
    id: "biz-digital-funnel", cat: 3, role: "Digital Marketing Specialist", title: "Which email sold more?", minutes: 25, words: [150, 330],
    brief: "Two emails sold tickets for the same game. Find where people dropped off and what to test next.",
    data: `Step               Email A (discount)   Email B (seat-view video)
Sent               20,000               20,000
Opened             6,400                5,000
Clicked            640                  900
Reached checkout   400                  380
Bought             120                  230
Average order      $48                  $71`,
    deliver: "Conversion at each step for both emails, which one won and why (with revenue), and two tests for the next email.",
    rubric: ["Rates right (A: 32% open, 10% click, 62.5% to checkout, 30% buy; B: 25%, 18%, 42%, 61%)", "B wins on revenue ($16,330 vs $5,760) despite fewer opens", "Diagnoses A's checkout drop-off and B's weaker subject line", "Tests change one thing each and are measurable"]
  },
  {
    id: "biz-merch-reorder", cat: 3, role: "Merchandising & Licensing Manager", title: "Playoff jersey reorder", minutes: 25, words: [150, 330],
    brief: "Plan the playoff reorder for the home jersey.",
    data: `Size   Sold last 8 weeks   In stock   Cost per unit
S      120                 40         $32
M      310                 60         $32
L      280                 150        $32
XL     150                 20         $32
XXL    40                  45         $34
Playoffs: 4 weeks · expect sales at 1.5× the weekly rate · reorder budget $12,000 · delivery takes 1 week`,
    deliver: "Units to order by size (show the working), the total cost within $12,000, and what you'll do if a size sells out before the delivery arrives.",
    rubric: ["Forecast for 4 playoff weeks ≈ S 90, M 233, L 210, XL 113, XXL 30", "Order ≈ forecast minus stock (XXL needs none), ≈ 376 units", "Total within $12,000 (376 × $32 = $12,032, so a small trim is needed)", "Real plan for early sell-outs (pre-orders, ship-to-home)"]
  },
  {
    id: "biz-pr-cancelled-game", cat: 3, role: "Public Relations & Communications Manager", title: "Statement for a cancelled game", minutes: 25, words: [150, 350],
    brief: "Saturday's sold-out game was cancelled 40 minutes before kickoff after a stadium power failure. 11,000 fans were inside. Social media is angry.",
    data: `Confirmed: power failure in the main substation at 6:20 pm · no injuries · game moved to Sunday 2 pm
Ticket policy: tickets valid Sunday, or a full refund within 14 days
Not yet known: what caused the failure · whether parking fees will be refunded
Media: 3 reporters want interviews at 9 pm`,
    deliver: "The official statement (under 150 words), a social post, and four likely reporter questions with your answers.",
    rubric: ["Statement is accurate, apologises, and gives fans their options", "Doesn't guess at unknowns (cause, parking); says when there'll be an update", "Social post is short and clear", "Prepares for the hard questions (parking refunds, the cause, could it happen again)"]
  },
  // 4 · Event, Venue & Facility Management
  {
    id: "venue-game-presentation", cat: 4, role: "Game Presentation & Entertainment Producer", title: "Plan every break in the game", minutes: 25, words: [150, 350],
    brief: "Write the in-arena entertainment plan for one basketball game's breaks.",
    data: `Breaks: 8 timeouts (75 seconds each) · 2 quarter breaks (2 minutes) · halftime (15 minutes)
Sponsor contracts: Volt Energy "Power Play" contest × 2 · Riverbank "Shot for $500" at halftime · 3 sponsor videos (30 s each)
Assets: dance team (max 2 appearances) · mascot · T-shirt cannon (once; safety rule: upper deck only) · kiss cam
Rule: no contests in the last 2 timeouts of the 4th quarter if the score is within 5 points`,
    deliver: "A running order for every break with timings, and your plan B for a close finish.",
    rubric: ["All sponsor duties are placed", "Respects the limits (dance team ≤ 2, cannon once, upper deck)", "Items fit the length of each break", "Close-game plan B keeps the last timeouts contest-free"]
  },
  {
    id: "venue-turf-rain-plan", cat: 4, role: "Turf & Grounds Superintendent", title: "Rain plan for three days", minutes: 20, words: [120, 280],
    brief: "Heavy rain is coming. Plan the field schedule for Thursday to Saturday and protect the stadium pitch for Saturday's game.",
    data: `Fields: Stadium (grass) · Field 2 (grass) · Field 3 (artificial turf, lights)
Rain forecast: Thursday 30 mm · Friday 8 mm · Saturday 0 mm
Rule: a grass field closes for 24 hours after any day with more than 20 mm of rain
Bookings: Thu 4 pm academy training (Field 2) · Fri 6 pm first-team training (Stadium)
          Sat 9 am three youth games (Field 2) · Sat 3 pm first-team game (Stadium)`,
    deliver: "What moves where each day and why (using the rule), and how you tell coaches about the changes.",
    rubric: ["Thursday's and Friday's sessions move to the turf (both grass fields closed until Friday's end)", "Keeps the stadium pitch for Saturday's game only", "Saturday youth games stay on Field 2 or are spread out sensibly", "Clear message to coaches"]
  },
  {
    id: "venue-hospitality-night", cat: 4, role: "Hospitality & Premium Seating Manager", title: "Staff a sold-out premium night", minutes: 25, words: [150, 330],
    brief: "Plan service for a sold-out night in the suites and the club lounge.",
    data: `Suites: 24 suites × 16 guests · Club lounge: 220 guests
Food & drink budget: $38 per suite guest · $22 per lounge guest
Staffing rules: 1 server per 2 suites · 1 bartender per 60 lounge guests · 1 supervisor per 8 staff
Gates 5:30 pm · game 7:00 pm · suites close 30 minutes after the final whistle`,
    deliver: "Staffing numbers (show the working), the total food & drink budget, a service timeline for the night, and how you'd handle a suite complaint.",
    rubric: ["Staffing right: 12 servers, 4 bartenders (220 ÷ 60 rounds up), 2 supervisors", "Budget right: 384 × $38 + 220 × $22 = $19,432", "Realistic timeline from gates to close", "Complaint handling is concrete"]
  },
  // 5 · Analytics, Data & Sports Technology
  {
    id: "tech-wearable-spec", cat: 5, role: "Sports Software & Wearable Tech Engineer", title: "Spec a GPS-vest dashboard", minutes: 30, words: [180, 400],
    brief: "Coaches want a simple dashboard from players' GPS vests. Write the spec the developers will build from.",
    data: `Vest data, per player, every second: timestamp · x/y position · speed (m/s) · heart rate (bpm)
Coaches want: total distance · high-speed running (above 5.5 m/s) · heart-rate zones
              · an alert when a player's load is 20% above their 4-week average
Known problems: vests drop signal for ~2% of seconds · 2 players often forget to charge their vests
Users: 3 coaches on tablets at training · 1 analyst on a laptop`,
    deliver: "The data you'll store, the three screens (what each shows and for whom), the alert rule written precisely, and how the app handles missing data.",
    rubric: ["Metrics come correctly from the raw data (distance from speed × time, high-speed above 5.5 m/s)", "Alert rule is precise (what 'load' is, per player, rolling 4-week average)", "Handles signal gaps and dead vests without false alerts", "Screens fit the users (quick tablet view vs analyst detail)"]
  },
  // 6 · Media, Broadcasting & Social Content
  {
    id: "media-producer-rundown", cat: 6, role: "Broadcast Producer & Director", title: "30-minute pre-game show rundown", minutes: 25, words: [150, 330],
    brief: "Build the rundown for a 30-minute pre-game TV show, 6:30 to 7:00 pm, kickoff at 7:00.",
    data: `Required: 3 commercial breaks of 2:30 each · Volt Energy billboard (0:15) at the open
          3:00 recorded interview with the head coach · live injury update from the sideline reporter
          lineups graphic · national anthem starts 6:57
Talent: host and analyst in studio, 1 sideline reporter · Cameras: 4`,
    deliver: "Each segment with start time, length (all adding up to 30:00) and who's on camera, plus your backup if the coach interview tape fails.",
    rubric: ["Lengths add up to exactly 30:00", "Everything required is placed, with the anthem at 6:57", "Logical flow (open, news, interview, analysis, lineups)", "Workable backup for the interview"]
  },
  // 7 · Agency, Legal & Officiating
  {
    id: "agency-compare-offers", cat: 7, role: "Sports Agent", title: "Compare two contract offers", minutes: 25, words: [150, 350],
    brief: "Your client, a 24-year-old midfielder, has two offers. Compare them and advise.",
    data: `                      Club A             Club B
Years                 3                  4
Base salary a year    $450,000           $380,000
Signing bonus         $100,000           $250,000
Guaranteed            Years 1–2 only     All 4 years
Appearance bonus      $2,000 a game      $1,000 a game
Expected games a year ~28 (starter)      ~22 (rotation)`,
    deliver: "The total value and the guaranteed value of each (show the sums), which is better per year and overall, your advice, and one thing you'd negotiate.",
    rubric: ["Totals right: A ≈ $1.62M ($1.0M guaranteed), B ≈ $1.86M ($1.77M guaranteed)", "Sees the trade-off: A pays more per year and more playing time; B gives security", "Advice fits a 24-year-old's career", "Concrete negotiation ask"]
  },
  {
    id: "agency-legal-clauses", cat: 7, role: "Sports Lawyer", title: "Review a sponsorship contract", minutes: 25, words: [180, 380],
    brief: "Review this sponsorship contract excerpt for the club. List the problems and suggest fixes. (A training exercise, not legal advice.)",
    data: `1. Term: This agreement runs for three seasons and renews automatically unless the Club gives notice.
2. Fee: Sponsor pays $300,000 per season, payable at the end of each season.
3. Exclusivity: The Club will not partner with any other company in the beverage, snack or retail categories.
4. Termination: Sponsor may end this agreement at any time if the Club's on-field performance is unsatisfactory.
5. Logo use: Sponsor may use the Club's logos and player images in any advertising.`,
    deliver: "For each clause: the problem, why it hurts the club, and your rewritten clause.",
    rubric: ["Finds all five problems (no notice period, paid only at season end, 'retail' far too broad, vague one-sided termination, unlimited use of logos and player images)", "Notes that player images need the players' consent", "Rewrites are specific (notice dates, instalments, narrow categories, objective triggers, approval rights)", "Clear and organised"]
  },
  {
    id: "agency-compliance-eligibility", cat: 7, role: "Compliance & Integrity Officer", title: "Who is eligible this weekend?", minutes: 20, words: [120, 280],
    brief: "Check whether six athletes can compete this weekend under the league's (made-up) eligibility rules.",
    data: `Rules: (1) at least 12 credits this term · (2) GPA at least 2.0 · (3) no more than 4 seasons of competition in total
       (4) transfers sit out one term, unless they graduated from their previous school
Athlete   Credits   GPA   Seasons already played   Transfer?
Lee       12        2.4   3                        No
Patel     9         3.1   1                        No
Brooks    15        1.9   2                        No
Santos    12        2.8   4                        No
Kim       13        3.0   2                        Yes, arrived this term, did not graduate
Novak     12        2.2   1                        Yes, arrived this term, graduated`,
    deliver: "Eligible or not for each athlete, the rule that decides it, and what you tell the coach today.",
    rubric: ["Right decisions: Lee yes, Patel no (credits), Brooks no (GPA), Santos no (this would be a 5th season), Kim no (transfer), Novak yes (graduated)", "Cites the deciding rule each time", "Flags Santos as the easy one to miss", "Clear message for the coach"]
  },
  {
    id: "agency-referee-calls", cat: 7, role: "Referee / Umpire / Official", title: "Make five calls", minutes: 20, words: [150, 320],
    brief: "Make the call on five soccer incidents using the simplified rules below.",
    data: `Rules: denying an obvious goal-scoring chance with a foul → red card if there was no attempt to play the ball;
       yellow card instead if the foul is inside the penalty area AND the defender tried to play the ball
       Handball: an offence if the arm makes the body unnaturally bigger; not if the ball comes off the player's own body
       Advantage: play on if the attacking team keeps a clear chance; book the foul at the next stoppage
       Offside: no offence directly from a throw-in
1. Striker through on goal; defender pulls the shirt outside the box, no attempt to play the ball
2. Same, but inside the box: defender slides, tries to play the ball, trips the striker
3. Ball deflects off a defender's own knee onto his arm, which is by his side
4. Attacker receives the ball straight from a throw-in while behind the last defender
5. Midfielder is fouled, but a teammate gets the loose ball in a 2-on-1 break`,
    deliver: "For each incident: the decision, the restart, any card, and one sentence you'd say to the captain.",
    rubric: ["1 red card, direct free kick · 2 penalty kick and yellow card · 3 no handball, play on · 4 no offside · 5 advantage, card at the next stoppage", "Restarts are correct", "Explanations are short and clear", "Applies the rules as written"]
  }
];

export const ASSESSMENT_BY_ID = Object.fromEntries(ASSESSMENTS.map((a) => [a.id, a]));
export const MAX_ATTEMPTS = 3;            // per task, so people can't retake forever and show only their best
export const MAX_SUBMITS_PER_DAY = 8;     // each submit makes one AI feedback call
export const GRACE_SECONDS = 120;         // past the time limit + this, the attempt is labelled "over time"
export const wordCount = (s) => (String(s || "").trim().match(/\S+/g) || []).length;
