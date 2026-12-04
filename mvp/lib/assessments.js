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
// Levels (1 Dec 2026). Entry = breaking in (0–2 years) · Experienced = 3–7 years, manager level (35–45 min,
// added 3 Dec 2026) · Executive = Director / VP / C-level, 8+ years: thorough, board-level tasks. Tasks without a
// "level" field are Entry.
export const LEVELS = ["entry", "experienced", "executive"];
export const levelOf = (task) => task.level || "entry";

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
  },
  // ======== EXECUTIVE level (Director / VP / C-level, 8+ years) ========
  // Thorough, board-level work: strategy, money, risk, people and stakeholders in one written recommendation.
  // 0 · Executive Leadership & Administration
  {
    id: "x-ceo-turnaround", level: "executive", cat: 0, role: "CEO / Team President", title: "Three-year turnaround plan", minutes: 60, words: [450, 950],
    brief: "You're the new president of a mid-market pro soccer club. The board wants your three-year plan at Thursday's meeting. The stadium lease ends in 3 years and the city wants an answer on renewal within 12 months.",
    data: `Last 3 seasons      Y1       Y2       Y3 (just ended)
Attendance (% cap)  82%      78%      71%   (capacity 18,000)
Revenue            $31.0M   $30.2M   $29.1M
Operating costs    $30.5M   $31.4M   $32.6M
Season tickets      9,400    8,700    7,900
Options for the stadium:
A  Renew lease 15 years, city renovates (club pays $1.2M/yr more rent)
B  Club renovates itself: $45M, financed at ~$3.4M/yr for 20 years; lease 25 years
C  Move to a new suburban site: $210M, city covers 50%, opens in 5 years
Fan survey: top complaints = matchday experience 41%, team performance 33%, ticket price 18%`,
    deliver: "A board memo: (1) the diagnosis in numbers, (2) your stadium recommendation with its annual cost, (3) a 3-year plan with revenue and cost targets for each year, (4) the top 3 risks and how you'll manage them, (5) what you will stop doing, and (6) how you'll handle the city, fans and sponsors.",
    rubric: ["Diagnosis uses the trend: revenue down $1.9M and costs up $2.1M over 3 years, now a $3.5M operating loss", "Stadium choice is costed and tied to the fans' top complaint (experience) and the 12-month city deadline", "Year-by-year targets close the gap realistically, with named levers", "Risks, stop-doing list and stakeholder plan are specific, not generic"]
  },
  {
    id: "x-cfo-stadium-finance", level: "executive", cat: 0, role: "Chief Financial Officer (CFO)", title: "Finance a $120M renovation", minutes: 55, words: [400, 900],
    brief: "The board approved a $120M stadium renovation. As CFO, recommend how to pay for it.",
    data: `Club EBITDA (operating profit before interest, tax, depreciation): $14.0M a year, flat for 3 years
Existing debt payments: $2.0M a year · Lenders require EBITDA at least 1.75x total yearly debt payments
Option 1  Bond: borrow $120M · repay $8.95M a year for 25 years
Option 2  Private equity: investor pays $120M for 25% of the club · gets 25% of profits and a board seat · no repayment
Option 3  City partnership: city pays $48M (40%) · club borrows $72M, repaying $5.37M a year for 25 years
          · club signs a 30-year lease · city takes 10% of naming-rights income (currently $1.5M a year)
Renovation is expected to add $6.0M a year of EBITDA from year 2`,
    deliver: "For each option: yearly cost, EBITDA coverage before and after the renovation's extra income, and what the club gives up. Then your recommendation, the conditions you'd negotiate, and a one-paragraph summary for the board.",
    rubric: ["Coverage maths: option 1 gives $14.0M ÷ $10.95M ≈ 1.28x before the extra income (fails 1.75x) and ≈ 1.83x after it ($20M)", "Option 3: $14.0M ÷ $7.37M ≈ 1.90x even before the extra income; city also takes ≈ $150K a year and a 30-year commitment", "Option 2's real cost is permanent: 25% of all future profit and control, not 'free money'", "Recommendation weighs risk (the year before extra income arrives), control and long-term cost"]
  },
  {
    id: "x-coo-cost-reset", level: "executive", cat: 0, role: "Chief Operating Officer (COO)", title: "Cut $1.5M without hurting game day", minutes: 50, words: [400, 900],
    brief: "Ownership needs $1.5M a year out of operating costs, starting next season, without risking safety or the fan experience.",
    data: `Department          Staff   Yearly cost   Notes
Game-day operations   12      $2.4M        security contract $0.9M (renews in 6 months)
Facilities            15      $2.1M        energy bill $0.7M; lights are 20 years old
Ticketing & service   18      $1.6M        call-centre volume down 35% since online sales
Marketing             10      $1.5M        agency retainer $0.4M
Finance, HR, legal    11      $1.4M        two payroll systems still running
IT                    6       $0.9M        3 overlapping software licences ($0.18M)
Union rule: game-day staff changes need 90 days' notice`,
    deliver: "Where each part of the $1.5M comes from (it must add up), what you will not cut and why, the order and timing (respecting the union rule), the risks, and how you'll explain it to staff.",
    rubric: ["Savings add up to $1.5M with named, realistic sources (contract renegotiation, call-centre size, duplicate systems and licences, energy)", "Protects safety-critical spending explicitly", "Timeline respects the 90-day union notice and the security contract's renewal date", "People plan is humane and specific (redeployment, notice, communication)"]
  },
  {
    id: "x-cro-commercial-strategy", level: "executive", cat: 0, role: "Chief Revenue / Commercial Officer", title: "Rebuild the commercial team", minutes: 55, words: [400, 900],
    brief: "You're the new Chief Commercial Officer. Revenue has stalled and the sales team is misaligned. Present your 3-year commercial plan and sales-team design.",
    data: `Team             Reps   Revenue     Quota attainment   Avg deal
Season tickets   8      $5.1M       74%                $1,900
Group sales      4      $1.3M       96%                $2,600
Partnerships     3      $5.0M       112%               $210,000
Premium seats    2      $2.1M       81%                $26,000
Commission: flat 5% of revenue for everyone · reps leave after 14 months on average
Unsold: 2 premium sponsor categories (bank, airline) · 8 of 24 suites · 30% of season-ticket seats
Target: grow total commercial revenue from $13.5M to $17.0M in 3 years`,
    deliver: "Your team design (where reps move and why), a new pay plan, revenue targets per team for each of the 3 years adding up to the goal, how you'll fix rep turnover, and the 3 numbers you'll report to the board every month.",
    rubric: ["Uses revenue per rep (partnerships ≈ $1.67M per rep vs season tickets ≈ $0.64M) to move resources", "Pay plan rewards what matters (new revenue, renewals) instead of a flat 5%", "Year-by-year targets reach $17.0M and are tied to the unsold inventory", "Retention plan and board metrics are concrete"]
  },
  {
    id: "x-ed-strategic-plan", level: "executive", cat: 0, role: "Executive Director (governing body, nonprofit, youth league)", title: "Strategic plan for a national governing body", minutes: 55, words: [400, 900],
    brief: "You run a national governing body for a mid-size Olympic sport. Membership is falling and the board is split between grassroots growth and elite medals. Write the 3-year strategic plan.",
    data: `Income $8.0M: Olympic committee grants 45% (tied to medal results) · membership fees 30% · events 15% · sponsors 10%
Members: 52,000 (down from 61,000 in 3 years) · 70% are under 18 · clubs: 410 (down from 455)
Elite: 2 world-top-10 athletes · last Games: 0 medals · next Games in 3 years
Costs: elite programme $3.1M · club support $1.6M · events $1.4M · staff and admin $1.9M
Board: 5 members want grassroots first, 4 want elite first`,
    deliver: "Your strategy and why, the 3-year budget split (it must stay within income or say what new income you'll find), 4–5 measurable goals, how you'll bring the split board together, and the biggest risk.",
    rubric: ["Recognises the dependency: medal-tied grants (≈ $3.6M) fund the system, but member decline erodes 30% of income", "Budget adds up and any new income is specific", "Goals are measurable (members, clubs, medals, retention)", "Governance plan addresses the 5–4 split directly"]
  },
  {
    id: "x-commissioner-expansion", level: "executive", cat: 0, role: "League Commissioner", title: "Should the league expand?", minutes: 50, words: [400, 900],
    brief: "Two cities want to join your 10-team league. The owners vote next month. Write your recommendation.",
    data: `National media and sponsor revenue: $60M a year, shared equally ($6.0M per team)
With 12 teams, the media partner will pay $66M a year
Expansion fee: $50M per new team, split equally among the 10 current owners (one-time)
City A: metro 3.1M people · new 20,000-seat stadium ready · 2 local TV networks
City B: metro 1.4M people · stadium needs $60M of work · strong youth soccer, 40,000 registered players
Schedule: 18 games each today; 22 games with 12 teams (more travel costs, ~$0.4M per team per year)`,
    deliver: "The financial effect on a current owner (one-time and yearly, with your sums), how many years the expansion fee covers any yearly loss, your recommendation (one city, both, or neither), and the conditions you'd attach.",
    rubric: ["Yearly share falls from $6.0M to $5.5M ($66M ÷ 12), plus ≈ $0.4M extra travel, so ≈ −$0.9M a year per owner", "One-time gain is $10M per owner (2 × $50M ÷ 10), covering ≈ 11 years of the yearly loss", "Compares the cities on market size, readiness and growth, not money alone", "Conditions protect the league (stadium deadlines, revenue guarantees, renegotiating media terms)"]
  },
  {
    id: "x-ad-sustainability", level: "executive", cat: 0, role: "Athletic Director (AD)", title: "Department financial sustainability plan", minutes: 55, words: [400, 900],
    brief: "Your university athletics department runs a $3.2M yearly deficit covered by student fees, and the new revenue-sharing rules add $2.5M a year of payments to athletes. The president wants a 5-year plan.",
    data: `Revenue $38M: media $12M · tickets $9M · donations $7M · student fees $6M · other $4M
Costs $41.2M: coaches and staff $15M · scholarships $11M · travel $5M · facilities $6M · other $4.2M
New from next year: revenue sharing with athletes, $2.5M a year
Conference offer: move to a bigger conference: +$4.0M media a year, +$1.5M travel, exit fee $8M (one-time)
Donors: top 50 donors give 60% of donations · stadium seating survey says 3,000 fans would pay for premium seats ($1,200/yr)
Rule: Title IX opportunities for women must not fall`,
    deliver: "Next year's gap with the new payments (show the sum), a 5-year plan to close it (which levers, when, how much), your decision on the conference offer with payback, and how you'll communicate it to coaches, students and donors.",
    rubric: ["Gap next year ≈ $5.7M ($3.2M deficit + $2.5M revenue sharing)", "Conference move nets ≈ +$2.5M a year, so the $8M exit fee pays back in ≈ 3.2 years", "Levers are sized and realistic (premium seats ≈ $3.6M if all 3,000 buy, donor concentration risk)", "Respects Title IX and has a clear stakeholder plan"]
  },
  // 1 · Coaching, Scouting & Team Operations
  {
    id: "x-gm-three-season-plan", level: "executive", cat: 1, role: "President of Operations / General Manager", title: "Contend now or rebuild?", minutes: 55, words: [400, 900],
    brief: "Ownership asks you to choose: push to contend in the next two seasons or rebuild for three. Present the plan.",
    data: `Last season: 44–38, lost in the first round · Salary cap $140M · payroll next season $136M
Core: star forward (age 32, $45M, 2 years left) · centre (age 27, $30M, 4 years left) · guard (age 24, rookie deal $8M)
Draft: own 1st-round pick (projected #18) + an extra 2028 1st from a trade
Path A, contend: trade the 2028 pick + young wing for a $22M veteran guard (age 30) → payroll $151M (over the cap; luxury tax $1.50 per $1 over $145M)
Path B, rebuild: trade the 32-year-old star for 2 young players ($12M total) + 2 first-round picks → payroll $103M
Attendance rises ~6% in playoff seasons; local TV deal renews in 2 years`,
    deliver: "Your choice, the financial effect of each path (payroll and any tax, with sums), the moves you'd make in order, how you'd measure success each season, and how you'll present it to ownership and fans.",
    rubric: ["Path A: payroll $151M is $6M over the $145M tax line, so ≈ $9M luxury tax", "Path B saves ≈ $33M of payroll and adds picks, at a cost to results and possibly the TV renewal", "Considers the centre (27) and guard (24) as the bridge to either future", "Success measures and the ownership/fan narrative are specific"]
  },
  {
    id: "x-coach-season-model", level: "executive", cat: 1, role: "Head & Assistant Coach", title: "Game model and staff plan for a season", minutes: 50, words: [400, 900],
    brief: "You're the new head coach of a professional soccer team that finished 11th of 18. Present your game model and how your staff will deliver it.",
    data: `Last season vs league average:
Goals scored 38 (avg 46) · conceded 51 (avg 46) · possession 54% (avg 50%)
Shots per game 10.2 (avg 12.8) · goals conceded from counter-attacks 19 (league high)
Squad: fast wingers, an ageing centre-back pair (33, 34), a 19-year-old midfielder who played 2,900 minutes
Staff: 5 assistants (1 goalkeeper coach, 1 analyst, 3 generalists) · budget allows 1 new hire
Calendar: 6-week pre-season, 34 league games, a cup run likely adds 4–6 games`,
    deliver: "Your playing identity in plain words tied to the numbers, the 3 changes that matter most, how you'll periodise the season (pre-season and the game rhythm), each assistant's role and your one hire, and the measures you'll review every month.",
    rubric: ["Diagnosis targets the real problems (possession without shots, counter-attack goals conceded, slow centre-backs)", "Game model fits the squad (wingers' pace, the young midfielder)", "Season plan accounts for the cup games and the older players' load", "Staff roles and monthly measures are concrete"]
  },
  {
    id: "x-scouting-department", level: "executive", cat: 1, role: "Pro & Amateur Scout", title: "Set the scouting budget and strategy", minutes: 50, words: [400, 900],
    brief: "As Director of Scouting, allocate next year's $1.2M scouting budget and set the strategy.",
    data: `Region           Cost last year   Players signed (5 yrs)   Still in first team after 2 yrs
Domestic college    $380K            14                       5
Domestic academy    $210K            9                        5
South America       $260K            6                        4
Western Europe      $310K            5                        1
West Africa         $90K             4                        3
Video & data tools: $60K a year, used by 2 of 8 scouts · Budget next year: $1.2M (last year: $1.31M in total)`,
    deliver: "The budget by region and tools (adding up to $1.2M), the success rate you used for each region (show it), how you'll combine live scouting with video and data, and the targets you'll report to the GM.",
    rubric: ["Computes hit rates: college 36%, academy 56%, South America 67%, Western Europe 20%, West Africa 75%", "Moves money toward higher hit rates while noting small samples (West Africa: 4 players)", "Budget adds up to exactly $1.2M", "Plan for tools adoption and clear reporting targets"]
  },
  {
    id: "x-player-development-program", level: "executive", cat: 1, role: "Director of Player Personnel / Development", title: "Design the player development programme", minutes: 50, words: [400, 900],
    brief: "Ownership wants a player development programme that improves young players' progress and off-field support. Budget: $750,000 a year.",
    data: `Last 3 drafts: 9 players · 3 became regular starters · 4 released within 2 years
Exit interviews: "no one helped me adjust" (5 of 6) · financial trouble reported (3 of 9)
Off-field incidents: 4 in 2 seasons, all players aged 19–22
Current support: 1 player-development coordinator ($85K) · no mentoring, no financial education
Facility: training centre with 2 unused classrooms`,
    deliver: "The programme (what it includes and for whom), staffing and costs within $750,000 (show the breakdown), the first 90 days for a new draftee, and how you'll measure whether it works after 1 and 3 years.",
    rubric: ["Programme answers the evidence (adjustment, financial literacy, ages 19–22)", "Budget breakdown adds up and stays within $750,000", "Concrete first-90-days plan", "Measures go beyond starts (retention, incidents, player feedback) with realistic time frames"]
  },
  {
    id: "x-team-ops-budget", level: "executive", cat: 1, role: "Equipment & Clubhouse Manager", title: "Cut the team operations budget by 12%", minutes: 45, words: [350, 800],
    brief: "As Director of Team Operations, you must cut next season's $4.0M travel, equipment and clubhouse budget by 12% without hurting player recovery or performance.",
    data: `Line                          Cost      Notes
Charter flights (20 trips)    $1.9M     5 trips are under 300 miles
Hotels                        $0.8M     always 1 player per room
Meals and per diem            $0.4M
Equipment contract            $0.5M     renews now; rival supplier quotes $0.38M (same quality, 2-year deal)
Clubhouse staff & laundry     $0.3M
Recovery tech (cryo, sleep)   $0.1M     players rate it as the most useful service`,
    deliver: "Where the $480,000 comes from (show the sums), what you protect and why, the risks, and how you'll explain it to the head coach and players.",
    rubric: ["Target is 12% of $4.0M = $480,000 and the savings add up to it", "Uses the evidence: bus for short trips, equipment switch saves $120K", "Protects recovery spending and explains why", "Risks and communication are specific"]
  },
  // 2 · Sports Medicine, Health & Performance (department leadership: programmes, policy and resources, never diagnosis)
  {
    id: "x-med-injury-program", level: "executive", cat: 2, role: "Athletic Trainer (ATC)", title: "Injury-reduction programme for a department", minutes: 50, words: [400, 900],
    brief: "As Director of Sports Medicine for a college with 14 teams, propose a programme to cut days lost to injury next year. This is about programme design and resources, not treating anyone.",
    data: `Days lost to injury last season: 2,480
By type: hamstring 620 · ankle 540 · knee 480 · concussion 390 · other 450
By sport (days lost per athlete): soccer 9.1 · basketball 7.8 · track 6.4 · others average 2.9
Staff: 6 athletic trainers for 420 athletes (national guideline cited by the department: about 1 per 50)
Budget for new spending: $220,000 · Pre-season screening: done for 3 of 14 teams`,
    deliver: "Your priorities with the numbers behind them, the programme (screening, prevention routines, staffing), how the $220,000 is spent (show the breakdown), a 12-month target for days lost, and how you'll track it.",
    rubric: ["Targets the biggest categories (hamstring and ankle ≈ 47% of days lost) and the highest-risk sports", "Notes the staffing gap: 420 athletes need ≈ 8–9 trainers at 1 per 50, they have 6", "Budget breakdown adds up to $220,000 or less", "Target is realistic and tracking is defined; no clinical claims"]
  },
  {
    id: "x-med-governance", level: "executive", cat: 2, role: "Team Physician (medical office)", title: "Who decides return-to-play?", minutes: 45, words: [350, 800],
    brief: "After a coach pressured staff to clear a concussed player early, ownership asks the head of the medical office for a medical governance policy. Write it. This is about decision rights and process, not medical treatment.",
    data: `What happened: player cleared on day 5; protocol requires 6 stages, at least 1 day each; staff report "pressure from the coaching side"
Current structure: medical staff report to the head coach
League rule: an independent physician must sign concussion clearances (the club has never budgeted for one)
Records: injury notes are kept in a shared drive the coaching staff can open`,
    deliver: "A policy memo: who reports to whom (and why), who has the final say on return-to-play, how disagreements are escalated, how medical records are protected, what the independent physician does and costs to arrange, and how you'll check the policy is followed.",
    rubric: ["Moves medical reporting away from the head coach (to a medical director or the club president)", "Medical staff, not coaches, have the final say; the league's independent-physician rule is built in", "Medical records are restricted to need-to-know access", "Audit or compliance check is concrete; no clinical advice"]
  },
  {
    id: "x-med-rehab-capacity", level: "executive", cat: 2, role: "Physical Therapist", title: "Rehab department capacity plan", minutes: 45, words: [350, 800],
    brief: "As Director of Rehabilitation, you have more athletes in rehab than staff hours. Plan next season's capacity.",
    data: `Therapists: 4 × 38 hours a week = 152 hours
Average weekly caseload: 46 athletes · average 4 hours of therapist time per athlete per week
Waiting list for non-urgent cases: average 9 days · athlete survey: 62% "rehab felt rushed"
Options: hire 1 therapist ($85,000) · hire 2 assistants ($48,000 each, can lead 40% of routine sessions)
         · group sessions for 6 athletes at once (cuts 1 hour per athlete per week for suitable cases, ~40% of caseload)`,
    deliver: "The current gap in hours (show it), your plan using the options (with cost), the new expected capacity, how you'll decide who gets priority, and how you'll measure quality, not just volume.",
    rubric: ["Demand 46 × 4 = 184 hours vs 152 available: a 32-hour weekly gap", "Group sessions save ≈ 18 hours a week (≈ 40% of 46 athletes × 1 hour)", "Plan closes the gap with a costed mix and a clear priority rule", "Quality measures (outcomes, re-injury, athlete feedback) beyond volume"]
  },
  {
    id: "x-med-performance-model", level: "executive", cat: 2, role: "Strength & Conditioning Coach", title: "Performance model across four sports", minutes: 50, words: [400, 900],
    brief: "As Director of Sports Performance, design one performance model for four college teams that share a weight room and 3 coaches.",
    data: `Teams: football (95 athletes) · women's soccer (28) · men's basketball (15) · volleyball (18)
Weight room: 12 racks, open 6 am – 8 pm · Staff: 3 strength coaches (40 hrs each) + 2 graduate assistants (20 hrs each)
Seasons: football Sept–Nov · soccer Aug–Nov · basketball Nov–Mar · volleyball Sept–Dec
Testing now: inconsistent, different tests per coach · Budget: $60,000 for equipment and monitoring`,
    deliver: "Your model (principles shared by all teams), staff assignments and hours, a weekly room schedule for in-season autumn, a common testing calendar, and how the $60,000 is spent.",
    rubric: ["Staff hours are assigned in proportion to need and add up (120 coach hours + 40 assistant hours a week)", "Room schedule fits 12 racks and the overlapping autumn seasons", "Common testing battery and calendar across teams", "Budget breakdown adds up and links to monitoring"]
  },
  {
    id: "x-med-nutrition-program", level: "executive", cat: 2, role: "Sports Nutritionist / Dietitian", title: "Fuelling programme for 400 athletes", minutes: 45, words: [350, 800],
    brief: "As Director of Performance Nutrition, design the department's fuelling programme within budget. General programme design, not individual medical advice.",
    data: `Athletes: 400 in 16 sports · Budget: $310,000 a year
Costs: fuelling station snacks ~$1.20 per athlete per training day (about 180 training days)
       team meals on game days ~$14 per athlete (about 12 per athlete per year)
       1 extra dietitian: $68,000
Survey: 38% skip breakfast before morning training · 22% report low energy in late season
Rule (department policy): food must be available to all athletes equally, not only scholarship athletes`,
    deliver: "What the programme includes, the cost of each part (show your sums), whether you can afford the extra dietitian, what you'll cut if you can't, and how you'll measure results.",
    rubric: ["Fuelling stations ≈ $86,400 (400 × $1.20 × 180) and game-day meals ≈ $67,200 (400 × $14 × 12)", "With the dietitian ($68,000) the total ≈ $221,600, within $310,000, leaving room for breakfast", "Targets the survey problems (breakfast, late-season energy) and the equal-access rule", "Measures are concrete"]
  },
  {
    id: "x-med-mental-performance", level: "executive", cat: 2, role: "Sports Psychologist / Mental Performance Coach", title: "Mental performance and wellbeing programme", minutes: 50, words: [400, 900],
    brief: "As Director of Mental Performance, design a department-wide programme. You design services and policy; licensed clinicians handle any clinical care.",
    data: `Athletes: 420 · Staff: 1 mental performance coach (you) · Budget for new spending: $180,000
Survey (anonymous, 310 replies): 46% "stress affects my performance" · 18% "I would not tell a coach I'm struggling"
Campus counselling centre: waiting time 3 weeks · 0 staff with sports experience
Coaches: 60% asked for training on how to talk to athletes about stress`,
    deliver: "Programme design (performance services vs clinical referral), how athletes access it confidentially, staffing and budget (show the breakdown), training for coaches, and how you'll measure impact without breaking confidentiality.",
    rubric: ["Separates performance coaching from clinical care, with a clear, fast referral pathway", "Confidential access answers the 18% who wouldn't tell a coach", "Budget adds up and addresses the 3-week counselling wait", "Impact measured with anonymous, aggregate data"]
  },
  // 3 · Business, Revenue & Marketing
  {
    id: "x-biz-ticketing-strategy", level: "executive", cat: 3, role: "Ticket Sales & Service", title: "Rebuild the season-ticket base", minutes: 50, words: [400, 900],
    brief: "As VP of Ticketing, present a 3-year plan to rebuild the season-ticket base and pricing.",
    data: `Season-ticket holders: 7,900 (down from 9,400 in 2 years) · capacity 18,000
Renewal rate: 79% · first-year holders renew at 58%, 3+ year holders at 88%
Average season ticket: $640 · secondary-market resale averages 72% of face value
Single-game sales: 4,800 a game · dynamic pricing test on 10 games: +11% revenue, no attendance drop
Sales team: 8 reps · each new full-season holder costs ~$90 to acquire`,
    deliver: "Your targets for each year, the pricing strategy (season, single game, dynamic), how you'll raise first-year renewals, the resale-market problem, and the revenue effect of your plan (show the sums).",
    rubric: ["Identifies first-year renewals (58%) as the biggest leak and plans for it", "Uses the resale discount (72%) as a sign that some seats are overpriced", "Dynamic pricing plan builds on the +11% test with safeguards for loyal holders", "Revenue maths is shown and plausible (e.g., 1,000 extra holders × $640 ≈ $640K)"]
  },
  {
    id: "x-biz-naming-rights", level: "executive", cat: 3, role: "Corporate Partnerships / Sponsorship", title: "Choose a naming-rights partner", minutes: 50, words: [400, 900],
    brief: "As VP of Partnerships, recommend one of three naming-rights offers for the stadium.",
    data: `                      Bidder A (bank)     Bidder B (energy drink)   Bidder C (crypto exchange)
Years                 10                  7                          5
Year-1 fee            $1.4M               $1.8M                      $2.6M
Yearly increase       3%                  2%                         none
Activation spend      $300K a year        $600K a year              $100K a year
Other                 community fund      wants pouring rights too  pays 2 years upfront; regulator reviewing the sector`,
    deliver: "The total fees over each deal (show the sums, roughly), the risks of each, your recommendation, and the 4 terms you'd negotiate.",
    rubric: ["Totals roughly: A ≈ $16.0M over 10 years, B ≈ $13.4M over 7, C = $13.0M over 5", "Compares per year as well (A ≈ $1.6M, B ≈ $1.9M, C $2.6M) and the length of commitment", "Weighs risk (regulatory risk for C, pouring-rights conflicts for B) and brand fit", "Negotiation terms are specific (exit clauses, guarantees, activation minimums, renaming costs)"]
  },
  {
    id: "x-biz-rebrand", level: "executive", cat: 3, role: "Sports Marketing & Brand Manager", title: "Rebrand: go or no-go?", minutes: 50, words: [400, 900],
    brief: "As CMO, recommend whether to rebrand the club (new logo and colours) for its 50th season.",
    data: `Fan survey (4,200 replies): 54% want a modern logo · 31% strongly against any change · 15% no opinion
Under-25 fans: 71% in favour · season-ticket holders: 39% in favour
Merch: sales down 18% in 2 years · new-brand launches at similar clubs raised merch 25–40% in year 1
Cost: design and trademark $350K · replacing signage, kits and stadium branding $1.1M
Timing: 50th season starts in 14 months · kit supplier needs final designs 10 months before`,
    deliver: "Your recommendation, the business case (cost vs expected merch gain, with your assumptions), how you'll bring the season-ticket holders along, the timeline, and the risks.",
    rubric: ["Shows the split: young fans for, season-ticket holders against, and plans for both", "Business case is explicit about assumptions (cost $1.45M vs a 25–40% merch rebound)", "Timeline respects the 10-month kit deadline (≈ 4 months to decide and design)", "Considers a middle path (a refresh or heritage elements) with reasons"]
  },
  {
    id: "x-biz-digital-roadmap", level: "executive", cat: 3, role: "Digital Marketing Specialist", title: "Two-year digital and data roadmap", minutes: 50, words: [400, 900],
    brief: "As VP of Digital, present a 2-year roadmap and budget.",
    data: `Fan database: 260,000 contacts · 40% have no email permission · 3 separate systems (ticketing, shop, app)
App: 85,000 downloads, 12,000 monthly users · 30% of tickets bought in the app
Paid ads last year: $400K · return: social $3.10 per $1 · search $5.40 per $1 · display $0.90 per $1
Email: 31% open rate · revenue per email sent: $0.06
Budget: $900K a year for 2 years (people, tools and ads)`,
    deliver: "Your priorities in order, the budget split (adding up to $900K a year), the ad spend by channel with reasons, how you'll join the 3 systems, and 4 targets for the end of year 2.",
    rubric: ["Moves ad money out of display (returns $0.90 per $1) toward search and social", "Joining the systems and growing email permission are early priorities", "Budget adds up to $900K a year", "Targets are measurable (permissions, app users, return on ads, revenue)"]
  },
  {
    id: "x-biz-licensing-retail", level: "executive", cat: 3, role: "Merchandising & Licensing Manager", title: "Run retail in-house or license it?", minutes: 50, words: [400, 900],
    brief: "As VP of Retail, recommend whether to keep running the club shops or hand retail to a licensing partner.",
    data: `In-house now: sales $4.0M · cost of goods 45% · staff and rent $1.1M · stock written off $0.2M
Partner offer: they run all shops and online, pay the club 14% royalty on sales, guarantee at least $600K a year
Partner forecasts sales of $6.0M by year 2 (larger online reach)
Club staff in retail: 14 people (partner would offer jobs to 8)`,
    deliver: "The club's yearly profit now and under the partner (at $4.0M and $6.0M sales, with sums), the risks, your recommendation, and the contract terms you'd require.",
    rubric: ["In-house profit ≈ $0.9M ($4.0M − $1.8M − $1.1M − $0.2M)", "Partner pays the $600K minimum at $4.0M sales (14% = $560K) and $840K at $6.0M", "Weighs control of brand and data, the staff affected (6 jobs) and the forecast's credibility", "Contract terms are specific (higher minimum, brand approvals, data sharing, exit clause)"]
  },
  {
    id: "x-biz-crisis-comms", level: "executive", cat: 3, role: "Public Relations & Communications Manager", title: "72-hour crisis plan", minutes: 50, words: [400, 900],
    brief: "As Chief Communications Officer: the club's captain has been named in a police investigation (no charges). Facts are incomplete, two sponsors are calling, and the next game is in 48 hours. Write the 72-hour plan.",
    data: `Known: the police confirmed an investigation into an incident at a nightclub on Saturday · no charges · the player denies wrongdoing
Unknown: what happened · whether the player will be charged
League policy: clubs may suspend players with pay pending investigation
Sponsors: the kit sponsor asks "what are you doing?"; a family-focused sponsor asks to pause their ads
Media: 40 requests · the player's agent wants to issue his own statement`,
    deliver: "Your hour-by-hour plan for the first 72 hours (who decides, who speaks), the holding statement, the decision on the player's status with your reasoning, how you'll handle each sponsor and the agent, and what you'll never say.",
    rubric: ["Clear decision rights and one spokesperson; coordinates with the agent's statement", "Holding statement is factual, avoids judging guilt, says when the next update comes", "Decision on the player (e.g., paid leave or available) is reasoned against league policy and values", "Sponsor handling is specific; avoids speculation and legal risk"]
  },
  // 4 · Event, Venue & Facility Management
  {
    id: "x-venue-capital-plan", level: "executive", cat: 4, role: "Facility / Stadium Operations Manager", title: "Five-year capital maintenance plan", minutes: 50, words: [400, 900],
    brief: "As VP of Venue Operations, plan how to spend $8M of capital maintenance over 5 years.",
    data: `Item                      Condition   Cost to fix   Risk if it fails
Roof membrane             poor        $2.6M         leaks, events cancelled
HVAC (air system)         fair        $1.8M         closed concourses in summer
Seats (north stand)       poor        $1.2M         complaints, no safety risk
LED lighting              fair        $0.9M         saves $160K a year in energy
Fire alarm system         poor        $0.7M         required by code within 2 years
Elevators (4)             fair        $0.8M         accessibility complaints
Video board               good        $3.0M         sponsor contract asks for upgrade in year 4`,
    deliver: "What you fund each year (total $8M or less, with sums), the order and why (safety, legal, revenue, experience), what you defer and the risk of deferring, and how you'll report progress to the board.",
    rubric: ["Fire alarm (code deadline) and roof (event-cancelling risk) come first", "LED lighting pays back in ≈ 5.6 years ($0.9M ÷ $160K) and is justified on that", "Spend stays within $8M (all items total $11.0M, so ≈ $3M must be deferred, likely the video board or seats)", "Deferral risks and board reporting are explicit"]
  },
  {
    id: "x-venue-championship", level: "executive", cat: 4, role: "Event & Game-Day Coordinator", title: "Host a championship final", minutes: 55, words: [400, 900],
    brief: "As Director of Event Operations, your stadium will host the league championship final in 10 weeks. Write the operational plan.",
    data: `Capacity: 40,000 (sold out) · 1 rail station (handles 6,000 people an hour) · parking for 9,000 cars
Gates open 2.5 hours before kickoff · TV demands kickoff at 8:00 pm (ends ~10:00 pm)
Staffing for a normal game: 420 · league requires +30% for finals
Budget: $1.4M · last final elsewhere: 2-hour queues at the station after the game
Weather: 20% chance of thunderstorms`,
    deliver: "The plan for arrival and departure (with the station capacity maths), staffing numbers, security and medical, the budget split, the storm contingency, and the command structure on the day.",
    rubric: ["Station maths: if half the crowd takes the train (~20,000), clearing takes ≈ 3.3 hours at 6,000/hour, so phased departure, extra trains or shuttles are needed", "Staffing ≈ 546 (420 × 1.3)", "Budget split is shown and adds up", "Storm plan and a clear command structure (who decides delays and evacuations)"]
  },
  {
    id: "x-venue-fan-experience", level: "executive", cat: 4, role: "Game Presentation & Entertainment Producer", title: "Fan experience strategy", minutes: 45, words: [350, 800],
    brief: "As VP of Fan Experience, fan satisfaction is falling. Use the survey to plan where $500,000 goes next season.",
    data: `Satisfaction by touchpoint (0–10), and change vs last year:
Getting in (gates, security)   5.8  (−0.9)
Food and drink                 5.2  (−0.4)
In-game entertainment          7.4  (+0.2)
Restrooms                      4.9  (−0.6)
Wi-fi and app                  4.1  (−1.1)
Getting home                   6.0  (0.0)
"Likely to return" correlates most with: getting in (0.61), food and drink (0.48), entertainment (0.22)`,
    deliver: "Your priorities using both satisfaction and what drives return visits, how the $500,000 is spent (show the breakdown), the target scores for next season, and how you'll measure them during the season.",
    rubric: ["Prioritises by impact on returning (getting in, food and drink), not only the lowest score", "Doesn't over-invest in entertainment, already the strongest area", "Budget adds up to $500,000", "Targets and in-season measurement are concrete"]
  },
  {
    id: "x-venue-surface-decision", level: "executive", cat: 4, role: "Turf & Grounds Superintendent", title: "Grass, hybrid or artificial?", minutes: 45, words: [350, 800],
    brief: "As Director of Grounds, the stadium now hosts soccer, American football and 6 concerts a year. Recommend the playing surface for the next 10 years.",
    data: `Option             Install    Yearly upkeep   Replacement                         Concert recovery   Player preference
Natural grass      $0.6M      $350K           re-sod ~$250K after each concert    10–14 days         high
Hybrid grass       $1.8M      $280K           after 12 years                      5–7 days           high
Artificial turf    $1.2M      $120K           after 8 years ($1.0M)               none               low (allowed, but players complain)
Events: 20 soccer and 10 football games a season · 6 concerts (some only 5 days before a game)`,
    deliver: "The 10-year cost of each option (show the sums), how each copes with the concert schedule, your recommendation and its risks, and what you'd tell the head coaches.",
    rubric: ["10-year costs ≈ grass $0.6M + $3.5M + $15.0M re-sodding (6 × 10 × $0.25M) ≈ $19.1M · hybrid $1.8M + $2.8M ≈ $4.6M · artificial $1.2M + $1.2M + $1.0M ≈ $3.4M", "Grass can't recover from concerts 5 days before games", "Weighs player preference and injury perception against cost", "Clear recommendation and coach communication"]
  },
  {
    id: "x-venue-premium-redevelopment", level: "executive", cat: 4, role: "Hospitality & Premium Seating Manager", title: "Redevelop premium seating", minutes: 45, words: [350, 800],
    brief: "As VP of Premium & Hospitality, recommend whether to convert 1,200 standard seats into a premium club.",
    data: `Standard seats now: 1,200 × average $38 × 25 games (88% sold)
Premium club: 600 seats (wider, with food included) · price $175 per game · expected 85% sold
Food cost included: $32 per occupied seat per game · extra staff: $210,000 a season
Construction: $6.5M · waiting list for premium today: 340 people`,
    deliver: "Revenue now vs after (with sums), the yearly gain, payback period, the risks, and your recommendation with conditions.",
    rubric: ["Now ≈ $1.0M a season (1,200 × $38 × 25 × 88%)", "After ≈ $2.23M revenue (600 × $175 × 25 × 85%) minus food ≈ $0.41M and staff $0.21M ≈ $1.61M net", "Yearly gain ≈ $0.6M, so payback ≈ 11 years on $6.5M", "Questions demand: a 340-person waiting list vs 510 seats to fill"]
  },
  // 5 · Analytics, Data & Sports Technology
  {
    id: "x-tech-analytics-department", level: "executive", cat: 5, role: "Sports Data Scientist / Performance Analyst", title: "Build the analytics department", minutes: 50, words: [400, 900],
    brief: "As the club's first Head of Analytics, you have $1.5M a year. Four departments want work from you. Decide what to build, who to hire and in what order.",
    data: `Current: 2 analysts ($95K each) · tools $200K a year
Costs: analyst $95K · data engineer $130K · tracking-data licence $250K a year · cloud and tools +$80K a year
Requests:
GM: player-recruitment model (needs tracking data) · would influence ~$40M of signings a year
Medical: injury-risk dashboard (uses players' health data)
Business: ticket-pricing model · ticketing revenue $9M a year
Coaches: automate opponent video tagging (saves ~15 staff hours a week)
Problem now: data lives in 6 systems; nobody owns data quality`,
    deliver: "Your priorities in order (with reasons), the hires and budget (adding up to $1.5M or less), a 12-month roadmap, how you'll protect players' health data, and how you'll show the department is worth its cost.",
    rubric: ["Budget adds up within $1.5M (including the 2 current analysts and tools)", "Fixes data foundations early (a data engineer, data ownership) before advanced models", "Prioritises by value and feasibility (recruitment's $40M influence, pricing's $9M base)", "Health data has strict access rules and consent; value is measured concretely"]
  },
  {
    id: "x-tech-dynamic-pricing", level: "executive", cat: 5, role: "Business Intelligence & Pricing Analyst", title: "Roll out dynamic pricing", minutes: 50, words: [400, 900],
    brief: "As Director of Revenue Strategy, recommend a dynamic-pricing policy for single-game tickets.",
    data: `Seat tier      Seats   Price   Sold (avg)   If price rises 10%, tickets sold change by
Lower bowl     6,000   $55     92%          −4%
Upper bowl     9,000   $25     64%          −14%
Premium        1,200   $140    95%          −2%
(the club assumes a 10% price cut would raise sales by the same percentage in each tier)
Season-ticket holders paid 15% less than single-game prices and were promised "best price"
Fans' main complaint about dynamic pricing elsewhere: "prices jumped after I bought"`,
    deliver: "Revenue per game now and with a 10% rise in each tier (show the sums), what you'd do in each tier, the guardrails (floors, ceilings, protecting season-ticket holders), and how you'll test and report results.",
    rubric: ["Now ≈ $303,600 lower + $144,000 upper + $159,600 premium = $607,200 a game", "+10% changes revenue by about +5.6% lower, −5.4% upper, +7.8% premium", "Recommends raising lower and premium, not upper (where a cut may help, ≈ +2.6%)", "Guardrails protect the 'best price' promise to season-ticket holders; a test-and-measure plan"]
  },
  {
    id: "x-tech-build-vs-buy", level: "executive", cat: 5, role: "Sports Software & Wearable Tech Engineer", title: "Build or buy player tracking?", minutes: 50, words: [400, 900],
    brief: "As CTO, recommend how the club gets a player-tracking platform for the next 5 years.",
    data: `Vendor A: setup $40K + $180K a year · club owns its data and can export it any time
Vendor B: no setup + $120K a year · vendor keeps rights to use anonymised player data for its own products
Build in-house: $150K hardware + 3 engineers at $140K each a year · ready in ~12 months
Players' union rule: any use of player data beyond the club needs players' written consent
Coaches want it live for next season (in 7 months)`,
    deliver: "The 5-year cost of each option (show the sums), the data-ownership and consent issues, time to launch, your recommendation, and the 3 contract terms or safeguards you'd require.",
    rubric: ["5-year costs: A ≈ $940K, B ≈ $600K, build ≈ $2.25M", "Flags that B's data-use rights would need players' written consent under the union rule", "Build misses the 7-month deadline (12 months)", "Recommendation and safeguards are specific (data ownership, export, security, exit)"]
  },
  // 6 · Media, Broadcasting & Social Content
  {
    id: "x-media-launch-broadcast", level: "executive", cat: 6, role: "Play-by-Play Announcer & Color Commentator", title: "Launch the club's own game broadcasts", minutes: 50, words: [400, 900],
    brief: "As Director of Broadcasting, the club is taking its radio and streaming broadcasts in-house. Budget: $650K a year. Build the team and the plan.",
    data: `Costs: lead play-by-play voice $140K · analyst $90K · producer $85K · sideline reporter $60K
Production: $8K per game · 34 games a season
Ad inventory: 12 spots per game · local stations sell spots at ~$1,500 each
Current broadcast partner's audience: 45,000 a game · fans say the old broadcast "sounds like it hates our team"`,
    deliver: "The team and total cost (show the sums), the broadcast's style and formats, the revenue plan and break-even, how you'll measure the audience, and the biggest risk.",
    rubric: ["Costs ≈ $375K staff + $272K production = $647K, inside $650K", "Ad revenue if every spot sells ≈ $612K (34 × 12 × $1,500): close to break-even, so sell-through matters", "Style answers the fans' complaint while keeping credibility", "Audience measurement and risks are concrete"]
  },
  {
    id: "x-media-newsroom-plan", level: "executive", cat: 6, role: "Sports Journalist / Beat Writer", title: "Run the sports newsroom on a smaller budget", minutes: 50, words: [400, 900],
    brief: "As Sports Editor, your $900K newsroom budget is cut by 20%. Decide what you cover and how.",
    data: `Content        Share of staff time   Share of page views   Share of new subscriptions
Game recaps    40%                   25%                   10%
Transfer news  15%                   35%                   15%
Features       25%                   15%                   45%
Video          10%                   20%                   10%
Newsletters    10%                    5%                   20%
Staff: 9 (average cost $100K) · Rumour stories corrected or retracted last year: 11`,
    deliver: "The cut in dollars, where staff time moves (with reasons from the data), what you'll stop or automate, how you'll protect accuracy, and the 3 measures you'll report to the publisher.",
    rubric: ["Cut is $180K (about 2 roles)", "Weighs subscriptions, not just page views (features: 25% of time, 45% of subscriptions)", "Recaps (40% of time, 10% of subscriptions) are shortened or automated", "Accuracy plan for transfer rumours (11 corrections) and clear measures"]
  },
  {
    id: "x-media-dtc-show", level: "executive", cat: 6, role: "Broadcast Producer & Director", title: "Launch a subscription show", minutes: 50, words: [400, 900],
    brief: "As Executive Producer, pitch a weekly behind-the-scenes show on the club's own streaming service.",
    data: `Production: $18K per episode · 30 episodes a season
Subscription: $5 a month for 8 months · projection: 9,000 subscribers
The streaming platform keeps 10% of subscription revenue
Sponsor: presenting partner offers $250K a season
Players' union: access to the dressing room needs players' agreement`,
    deliver: "The show concept, the season's profit or loss (show the sums), how many subscribers you need to break even, the risks, and how you'll win the players' agreement.",
    rubric: ["Costs $540K; subscription revenue $360K, minus 10% = $324K, plus $250K sponsor = $574K, so ≈ +$34K profit", "Break-even ≈ 8,050 subscribers (needs $290K net from subscriptions)", "Concept gives fans something new and respects player privacy", "Risks (subscriber estimate, sponsor dependence) and the players' agreement are handled"]
  },
  {
    id: "x-media-content-strategy", level: "executive", cat: 6, role: "Social Media & Content Creator", title: "Content strategy and team", minutes: 45, words: [350, 800],
    brief: "As VP of Content, set next year's strategy, team and budget ($700K).",
    data: `Channel     Followers   Growth (1 yr)   Engagement   Revenue
TikTok      120K        +80%            6.1%         $40K (branded content)
Instagram   410K        +4%             2.3%         $310K (sponsor posts)
YouTube     95K         +22%            avg view 4:10 $120K (ads)
X           300K        −6%             0.8%         $0
Team: 6 people ($420K) · production and tools: $280K`,
    deliver: "Where effort and money go by channel (with reasons), the team structure, how you'll grow revenue (especially from TikTok's growth), and 4 targets for next year.",
    rubric: ["Shifts effort toward growth channels (TikTok, YouTube) while protecting Instagram's $310K", "Deprioritises X (shrinking, no revenue) with a reason", "Budget stays within $700K", "Plan to monetise TikTok's audience; measurable targets"]
  },
  // 7 · Agency, Legal & Officiating
  {
    id: "x-agency-growth-plan", level: "executive", cat: 7, role: "Sports Agent", title: "Grow the agency without the risk", minutes: 50, words: [400, 900],
    brief: "You run a sports agency with 22 clients. Present a 3-year plan to grow revenue from $3.1M to $5.0M.",
    data: `Revenue $3.1M: playing-contract commissions (4% average) 80% · endorsement commissions (15%) 20%
Top 3 clients = 58% of revenue · 2 of them are over 31
Costs: $2.6M (9 staff) · signing a new client costs ~$40K · you lose ~3 clients a year
Opportunity: two clients are coaches at clubs where you also represent players`,
    deliver: "Where the extra $1.9M comes from each year (show the sums), how you'll reduce the dependence on the top 3, the hiring plan, and your conflict-of-interest policy.",
    rubric: ["Names the concentration risk (58% from 3 clients, 2 over 31)", "Uses the higher endorsement rate (15% vs 4%) as a growth lever", "Growth adds up to $5.0M with realistic client numbers and the $40K signing cost", "Conflict-of-interest policy addresses representing a coach and players at the same club (disclosure, consent, or separation)"]
  },
  {
    id: "x-legal-betting-sponsor", level: "executive", cat: 7, role: "Sports Lawyer", title: "A betting company wants to sponsor us", minutes: 50, words: [400, 900],
    brief: "As General Counsel, a sports-betting company offers $2M a year to sponsor the club. Write the legal risk memo and the deal structure you'd accept. (A training exercise with made-up rules, not legal advice.)",
    data: `Offer: $2M a year for 3 years · logo on training kit, stadium boards, social posts, a "fan bet of the week"
State rules (made up): betting ads allowed, but not within 200 m of schools or at events where most attendees are under 21;
  every ad must show a responsible-gambling message
League rules (made up): no betting brands on youth or academy kits; clubs must share data with the league's integrity monitor
Club facts: youth academy games are played at the stadium (40% of crowds under 18); existing family-focused sponsor has a clause allowing exit "if the club associates with gambling"`,
    deliver: "The legal and reputational risks, which parts of the offer you'd accept, change or refuse, the protective terms you'd require, and how you'd handle the family sponsor's exit clause.",
    rubric: ["Refuses betting branding at youth/academy events and on youth kits; checks under-21 crowd rules", "Requires responsible-gambling messaging and the integrity data-sharing", "Spots the family sponsor's exit clause as a financial risk to weigh against $2M", "Protective terms are specific (regulatory-change exit, approval of all content, no 'bet of the week' aimed at young fans)"]
  },
  {
    id: "x-compliance-integrity-program", level: "executive", cat: 7, role: "Compliance & Integrity Officer", title: "Build a betting-integrity programme", minutes: 50, words: [400, 900],
    brief: "As Chief Integrity Officer for a professional league, build the league's betting-integrity programme. Budget: $250K a year.",
    data: `Last season: 14 alerts from the betting monitoring firm · 3 involved lower-division matches · 1 confirmed case (a player bet on his own team's matches)
Current rules: "players should not bet" (no definition of who, what or penalties)
Staff: 1 integrity officer (you) · no confidential reporting line · no education sessions
Teams: 20 clubs, about 600 players and 400 staff`,
    deliver: "Clear rules (who can't bet on what), education, monitoring and investigation process, a confidential reporting line, sanctions, and how the $250K is spent (show the breakdown).",
    rubric: ["Rules are precise (players and staff, own league or competition, sharing inside information)", "Education reaches all 1,000 players and staff, with extra focus on lower divisions", "Investigation process, confidential reporting and proportionate sanctions", "Budget adds up to $250K"]
  },
  {
    id: "x-officiating-program", level: "executive", cat: 7, role: "Referee / Umpire / Official", title: "Fix the officiating programme", minutes: 50, words: [400, 900],
    brief: "As Director of Officiating, the league is expanding and referees are quitting. Present your plan. Budget: $900K a year.",
    data: `Referees: 60 · next season needs 70 (two new teams)
First-year referees: 18 last year, 22% quit within the year · top reason: abuse from players and fans
Errors reviewed last season: offside 38% · penalty decisions 27% · cards 21% · other 14%
Current spend: training $180K · assessors $220K · fees and travel are paid separately
Clubs' survey: 64% "decisions are inconsistent between referees"`,
    deliver: "How many referees you must recruit (with attrition), the training plan aimed at the biggest error types, how you'll keep new referees (abuse protections), how the $900K is spent, and how you'll measure consistency.",
    rubric: ["Recruitment: 10 more needed plus ≈ 4 first-year leavers (22% of 18), so ≈ 14", "Training targets offside and penalty decisions (65% of errors)", "Real protections against abuse (sanctions for clubs and players, support for referees)", "Budget adds up and consistency is measured (assessor scores, error rates)"]
  },
  // ── Experienced (3–7 years, manager level). Added 3 Dec 2026. ──
  // 0 · Executive Leadership & Administration
  { id: "e-ed-grant-report", level: "experienced", cat: 0, role: "Executive Director (governing body, nonprofit, youth league)", title: "Grant report and renewal ask", minutes: 40, words: [250, 600],
    brief: "You run programs for a youth sports nonprofit. A local foundation gave you $60,000 last year and wants a report before deciding on renewal. Your director wants to ask for $75,000 this time.",
    data: "Grant: $60,000\nSpent:  coaching clinics $22,500 · scholarships $18,000 · equipment $9,800 · admin $6,200\nTargets vs actual:\n  Kids served        400  →  352\n  Scholarships       120  →  134\n  Coaching clinics    12  →   10\nSeason-to-season retention: 71% (last year 65%)",
    deliver: "A report to the foundation: (1) what was spent and what is left, (2) results against each target, honestly, (3) why the misses happened and what you'll change, and (4) the $75,000 ask: what the extra $15,000 would buy and what results it would add.",
    rubric: ["Totals are right: $56,500 spent, $3,500 unspent, admin about 11% of spending", "Misses are stated plainly (352 of 400 kids = 88%; 10 of 12 clinics) with a cause and a fix", "Wins are used as evidence (scholarships 112% of target, retention up 6 points)", "The extra $15,000 is tied to specific, measurable new results"] },
  { id: "e-coo-gate-queues", level: "experienced", cat: 0, role: "Chief Operating Officer (COO)", title: "Fix the entry queues", minutes: 40, words: [250, 600],
    brief: "You're the club's director of operations. Fans are missing kickoff because of entry queues, and the COO wants a costed fix for next season's 20 home games.",
    data: "Fans arriving in the 45 minutes before kickoff: 9,000\nEach scanner lane handles 8 fans per minute\nScanner lanes open today: 16\nExtra lane (scanner + staff): $180 per game\nOption: open gates 30 minutes earlier, which moves about 25% of those 9,000 fans out of the peak\n  Cost of early opening (staff, security): $1,500 per game\n  Early arrivals spend $6 more each at concessions (30% profit margin)",
    deliver: "A recommendation to the COO: (1) how many lanes you need with and without early opening (show the sums), (2) the season cost of each option, (3) the concession upside, and (4) which option you'd pick and how you'll check it worked.",
    rubric: ["Capacity gap is right: 16 lanes clear 5,760 in 45 min; 9,000 needs 25 lanes (9 more, $32,400 a season)", "Early opening is right: 6,750 in the peak needs 19 lanes (3 more), costing $10,800 + $30,000 = $40,800 a season", "Counts the concession profit: 2,250 fans × $6 × 30% × 20 games = $81,000, so early opening comes out ahead", "Has a way to measure it (queue times, fans in by kickoff) and a fallback"] },
  { id: "e-ceo-merge-teams", level: "experienced", cat: 0, role: "CEO / Team President", title: "Merge two sales departments", minutes: 45, words: [300, 650],
    brief: "You're VP of ticketing. The president wants ticketing and premium sales combined under you, because both teams call the same customers and fans complain about getting two calls.",
    data: "                 Staff   Cost      Revenue\nTicketing          8     $640,000  $9.2M\nPremium sales      5     $450,000  $4.1M\nAccounts both teams call: 1,100\nFan complaints about duplicate calls last season: 260\nPremium team's top seller brings in $1.4M and has said she'd leave if 'managed by the ticket people'",
    deliver: "A plan for the president: (1) the new structure and who owns which accounts, (2) targets for the combined team, (3) the first 90 days, and (4) how you'll keep the premium team's best people.",
    rubric: ["Uses the numbers (e.g. revenue per person: ticketing ~$1.15M, premium ~$0.82M; combined $13.3M on $1.09M cost)", "Gives every one of the 1,100 shared accounts a single owner, and keeps premium expertise", "90-day plan has dated, measurable steps (e.g. duplicate-call complaints)", "Retention plan for the top seller is specific and fair to the rest of the team"] },
  { id: "e-cfo-cash-gap", level: "experienced", cat: 0, role: "Chief Financial Officer (CFO)", title: "Find the cash gap", minutes: 40, words: [250, 600],
    brief: "You're the club's finance manager. The CFO wants to know if cash runs short in the first half of the year. Club policy: month-end cash must never fall below $0.5M.",
    data: "Cash on 1 January: $1.2M\nCosts: $0.85M every month\nMoney coming in ($M):  Jan 0.3 · Feb 0.4 · Mar 4.0 (season tickets) · Apr 0.9 · May 0.9 · Jun 0.6\nOptions:\n  A  Bank credit line at 8% a year, pay only for what you use\n  B  Delay a $250,000 supplier payment by 2 months (the supplier wants a 2% fee)\n  C  Early-bird offer: 5% off season tickets paid in February; expect 20% of the $4.0M to move to February",
    deliver: "A memo to the CFO with (1) a month-end cash table for January to June, (2) when and by how much the policy is broken, (3) the cost of each option, and (4) your recommendation.",
    rubric: ["Cash table is right: Jan 0.65, Feb 0.20, Mar 3.35, Apr 3.40, May 3.45, Jun 3.20 ($M)", "Finds the breach: February is $0.3M below the $0.5M minimum", "Costs each option: A about $2,000 for one month on $300k; B $5,000 and only $250k; C $40,000 discount", "Recommends the cheapest option that fully closes the gap (A, or A plus B) and says why C costs too much"] },
  { id: "e-cro-sales-quotas", level: "experienced", cat: 0, role: "Chief Revenue / Commercial Officer", title: "Set the sales team's quotas", minutes: 40, words: [250, 600],
    brief: "You manage a six-person partnership sales team. Last year it sold $3.0M. Next year's target is $3.6M (+20%). Two reps joined part-way through last year.",
    data: "Rep   Sold last year   Note\nA     $820,000         7 years in the job\nB     $640,000\nC     $560,000\nD     $480,000         missed quota 2 years running\nE     $300,000         joined 6 months ago\nF     $200,000         joined 4 months ago\nCommission budget: up to 6% of the $3.6M target",
    deliver: "Quotas for each rep that add up to at least the target, the reasoning behind each, a commission plan that fits the budget, and what you'll do about rep D.",
    rubric: ["Annualises the new reps (E ≈ $600k, F ≈ $600k a full year) instead of using their part-year numbers", "Quotas add up to at least $3.6M, ideally with a cushion (many teams set 10% above, ~$3.96M)", "Commission plan pays no more than $216,000 when the target is hit", "Plan for rep D is specific (coaching, clear goal, date) and fair"] },
  { id: "e-comm-discipline", level: "experienced", cat: 0, role: "League Commissioner", title: "Discipline ruling", minutes: 35, words: [250, 550],
    brief: "You're the league's director of competitions. After Saturday's game you must rule on an incident and publish the decision.",
    data: "Incident: Player X elbowed an opponent off the ball. The opponent was not injured. A mass confrontation followed; 4 of X's teammates were booked.\nPlayer X: banned for violent conduct 9 months ago.\nLeague rules:\n  Violent conduct: 3-match ban\n  Second violent conduct within 12 months: +2 matches\n  Injury caused: up to +3 matches (panel's choice)\n  Club fine of $5,000 if 3 or more of its players are booked in one incident\n  Provocation is not a reason to reduce a ban; the player who provoked can be charged separately\n  Appeals: within 48 hours\nX's club says video shows X was provoked.",
    deliver: "The published ruling: the ban and fine with the rule behind each, how you handled the provocation claim, and how to appeal.",
    rubric: ["Ban is 5 matches (3 + 2 for a repeat within 12 months), with no injury add-on", "Club fine of $5,000 applies (4 booked, rule says 3 or more)", "Provocation handled by the rule: no reduction, possible separate charge", "Clear and publishable, with the 48-hour appeal route"] },
  { id: "e-ad-travel-overspend", level: "experienced", cat: 0, role: "Athletic Director (AD)", title: "Mid-year travel overspend", minutes: 40, words: [250, 600],
    brief: "You're the associate athletic director for budgets. Halfway through the year, team travel is heading over budget and the AD wants a plan to bring it back.",
    data: "Travel budget for the year: $480,000\nSpent so far: $310,000\nPlanned trips for the rest of the year: $240,000\nSavings options:\n  Bus instead of flying on 3 trips: saves $28,000\n  Travel 2 fewer people on 4 teams' trips: saves $18,000\n  Host one tournament at home instead of travelling: saves $15,000 but loses a $6,000 appearance fee\n  Ask the boosters: up to $20,000",
    deliver: "A plan for the AD and a short note to coaches: how big the overspend is, which options you'll use and what each nets, and how you'll keep it fair across teams.",
    rubric: ["Projects the overspend right: $550,000 against $480,000 = $70,000 over", "Counts the home tournament at its net $9,000, not $15,000", "Chosen options cover the full $70,000 (e.g. 28 + 18 + 9 + 20 = $75,000)", "The note to coaches is clear and treats teams fairly"] },

  // 1 · Coaching, Scouting & Team Operations
  { id: "e-coach-set-pieces", level: "experienced", cat: 1, role: "Head & Assistant Coach", title: "Fix the set-piece problem", minutes: 40, words: [250, 600],
    brief: "You're a head coach with three assistants. The team is conceding too often and the owner is asking questions. Plan the next four weeks with your staff.",
    data: "Last 10 games: 16 goals conceded\n  From corners and free kicks: 9\n  From counter-attacks: 4\n  From open-play build-up: 3\nWe mark zonally at corners. Average height of our back line: 1.79 m (league average 1.84 m)\nTraining time: 4 sessions a week, 90 minutes each\nStaff: assistant (defence), assistant (attack), goalkeeper coach",
    deliver: "A four-week plan for your staff: (1) the main problem in numbers, (2) what changes (marking system, personnel, training time), (3) who on the staff owns what, and (4) the target and how you'll measure it.",
    rubric: ["Names set pieces as the main problem: 9 of 16, about 56%", "Changes are concrete (e.g. hybrid marking, height in key zones) and use the height data", "Training time and staff jobs are allocated without dropping everything else", "Has a measurable target (goals or shots conceded from set pieces) and a review date"] },
  { id: "e-pd-academy-promote", level: "experienced", cat: 1, role: "Director of Player Personnel / Development", title: "Who moves up from the academy?", minutes: 40, words: [250, 600],
    brief: "You're the academy manager. Three U-19 players can move up to the U-23 squad next season. The U-23 coach needs a goalkeeper and a centre-back most: their only senior keeper is leaving and they have two centre-backs.",
    data: "Player  Pos  Age  Minutes  Coach rating /10  Days injured  Note\nP1      CB   18   2,100    7.4               5\nP2      CM   17   1,450    7.9               40\nP3      W    18   2,300    6.8               0\nP4      ST   19   1,900    7.1               12            14 goals; too old for U-19 next year\nP5      GK   18   2,520    7.6               0\nP6      FB   17     900    7.0               60",
    deliver: "Your three picks in order, the reasons, and a plan for the three who stay (what each must show, and by when).",
    rubric: ["Picks fit the squad's needs (P5 and P1), not just the highest ratings", "Deals with P4's age: he can't stay at U-19, so promote him or find him a loan or other route", "Uses the injury data with care (P2 and P6) rather than ignoring it", "Plans for the other three are specific and dated"] },
  { id: "e-scout-coverage", level: "experienced", cat: 1, role: "Pro & Amateur Scout", title: "Plan the season's scouting trips", minutes: 35, words: [250, 550],
    brief: "You're the club's lead scout with a $60,000 travel budget for the season. Every region must be visited at least once.",
    data: "Region  Prospects worth watching  Cost per trip\nA       14                        $4,000\nB        9                        $6,500\nC       20                        $3,000\nD        5                        $9,000\nThe head coach's priority: a left-back. Two of the five in region D are left-backs; region C has one.",
    deliver: "A trip plan within budget: how many trips to each region and why, the cost per prospect, and what you'll do instead of travelling where trips are too expensive.",
    rubric: ["Cost per prospect per trip is right (about A $286, B $722, C $150, D $1,800)", "The plan stays within $60,000 and visits every region", "Region D is justified by the coach's left-back priority, not only by cost", "Uses video or local contacts where trips are poor value"] },
  { id: "e-equip-season-budget", level: "experienced", cat: 1, role: "Equipment & Clubhouse Manager", title: "Season equipment budget", minutes: 35, words: [250, 550],
    brief: "You're the equipment manager. Here's your order list for next season. Your budget is $55,000.",
    data: "Game jerseys: 30 players × 3 sets × $110\nPractice kit: 40 people × 2 sets × $45\nBalls: 120 × $38\nCleats: 30 players × 2 pairs × $160\nTape and medical supplies: $14,000\nLaundry service: $1,250 a month × 10 months\nNew travel trunks: 6 × $900\nNote: the kit sponsor will supply cleats free if players wear its brand in games",
    deliver: "The total, how much you're over budget, which cuts you'd make and their savings, and a month-by-month order schedule.",
    rubric: ["Line totals and the total are right: 9,900 + 3,600 + 4,560 + 9,600 + 14,000 + 12,500 + 5,400 = $59,560", "Finds the gap: $4,560 over the $55,000 budget", "Cuts are realistic and add up (the sponsor's free-cleats offer alone saves $9,600, with its trade-offs noted)", "Order schedule matches when things are needed"] },
  { id: "e-gm-extension-offer", level: "experienced", cat: 1, role: "President of Operations / General Manager", title: "Price a contract extension", minutes: 40, words: [250, 600],
    brief: "You're the assistant GM. The GM wants an offer range for your 26-year-old midfielder, who has one year left. Use the comparable players below.",
    data: "Our player: age 26, 24 goals + assists a season (2-year average), 2,800 minutes a season\nComparable players (age, goals + assists, salary):\n  A  27  22  $2.1M\n  B  25  26  $2.6M\n  C  28  18  $1.6M\n  D  26  30  $3.2M\nSpace under the cap next year: $2.8M",
    deliver: "An offer range (opening offer, target, walk-away), contract length, the reasoning from the comparables, and what happens if he says no.",
    rubric: ["Uses value per goal + assist (about A $95k, B $100k, C $89k, D $107k) to land near $2.3–2.4M", "Range sits between A and B and stays under the $2.8M cap space with room to spare", "Length is reasoned by age (e.g. 3–4 years, through his peak)", "Has a plan B (trade, other targets) if he refuses"] },

  // 2 · Sports Medicine, Health & Performance
  { id: "e-atc-weekend-cover", level: "experienced", cat: 2, role: "Athletic Trainer (ATC)", title: "Weekend medical coverage plan", minutes: 35, words: [250, 550],
    brief: "You're the head athletic trainer. Build this weekend's coverage. You have 3 certified athletic trainers (you, Kim, Ray) and 2 students. Students must always work with a certified trainer at the same venue. Nobody works more than 10 hours a day. Moving between venues takes 30 minutes.",
    data: "Saturday\n  Soccer       11:00–13:00  Field 2\n  Football     13:00–16:00  Stadium (needs 2 certified trainers)\n  Volleyball   18:00–20:00  Gym\nSunday\n  Lacrosse     10:00–12:00  Field 2\n  Soccer       14:00–16:00  Field 2\nCover from 1 hour before each start to 30 minutes after each end.",
    deliver: "A schedule by person for both days with hours per person, and how you'd handle an injury that needs a trainer to travel with the athlete to hospital.",
    rubric: ["Every event is covered for the full window, with 2 certified trainers at football", "Nobody goes over 10 hours a day, and the 30-minute moves are allowed for", "Students are always with a certified trainer at the same venue", "There's a realistic plan if one trainer leaves for hospital (who covers, or play pauses)"] },
  { id: "e-doc-concussion-audit", level: "experienced", cat: 2, role: "Team Physician (medical office)", title: "Concussion return audit", minutes: 35, words: [250, 550],
    brief: "You run the medical office. Audit last month's concussion returns against the club's protocol.\nProtocol: after symptoms clear, a staged return starts (step 1). Each of steps 1–5 lasts at least 24 hours, so full-contact clearance is no earlier than 5 days after step 1 starts. All 5 steps must be logged. A physician must sign the clearance.",
    data: "Player  Step 1 started  Cleared   Steps logged  Signed by\nA       2 Mar           8 Mar     5             physician\nB       4 Mar           7 Mar     5             physician\nC       10 Mar          15 Mar    4             physician\nD       12 Mar          19 Mar    5             physician\nE       14 Mar          18 Mar    5             physician\nF       20 Mar          26 Mar    5             physician\nG       21 Mar          26 Mar    5             physiotherapist\nH       25 Mar          31 Mar    5             physician",
    deliver: "An audit memo: which cases broke the protocol and how, what that means for player safety, and 3 changes so it doesn't happen again.",
    rubric: ["Finds the early clearances: B (3 days) and E (4 days)", "Finds the paperwork breaches: C (4 steps logged) and G (not signed by a physician)", "Says that 4 of 8 cases broke the protocol, and handles any of those players still playing", "Fixes are system changes (e.g. a sign-off block in the record system), not just reminders"] },
  { id: "e-pt-caseload", level: "experienced", cat: 2, role: "Physical Therapist", title: "Clinic caseload plan", minutes: 35, words: [250, 550],
    brief: "You manage the team's rehab clinic. One of your three PTs is on leave for 6 weeks, leaving 2 PTs with 32 treatment hours each a week.",
    data: "Athletes in rehab:\n  Post-surgery     12 athletes · 3 sessions a week · 1 hour each\n  Acute injuries   18 athletes · 2 sessions a week · 45 minutes each\n  Maintenance      12 athletes · 1 session a week · 30 minutes each\nAvailable: an athletic trainer can run supervised group sessions (up to 6 athletes) for 4 hours a week",
    deliver: "The weekly demand and capacity, how you'll close the gap, who gets priority and why, and what you'll track over the 6 weeks.",
    rubric: ["Demand is right: 36 + 27 + 6 = 69 hours against 64 hours of capacity, 5 hours short", "Closes the gap without cutting post-surgery care (e.g. maintenance in groups)", "Priorities follow clinical need and return dates", "Tracks outcomes (missed sessions, return dates, re-injury)"] },
  { id: "e-sc-testing-review", level: "experienced", cat: 2, role: "Strength & Conditioning Coach", title: "Mid-season testing review", minutes: 40, words: [250, 600],
    brief: "You're the head S&C coach. Mid-season test results are in. Write the review for the head coach and adjust the plan.",
    data: "Group      10 m sprint (s)     Jump height (cm)   Minutes per game\n           Pre     Mid         Pre    Mid\nForwards   1.72    1.75        48     45           70\nMidfield   1.75    1.74        46     46           75\nDefenders  1.78    1.84        44     40           88\nGoalkeepers 1.85   1.86        42     41           90\nIn-season strength sessions: 1 a week (pre-season: 3)",
    deliver: "A review: (1) which groups changed and by how much (in %), (2) likely causes, (3) the changes to training for each affected group, and (4) when you'll retest.",
    rubric: ["Defenders dropped most: sprint about 3.4% slower, jump about 9% lower", "Also flags forwards (sprint ~1.7% slower, jump ~6% lower), and midfield as stable", "Causes use the data (high minutes, strength work down to 1 a week)", "Changes are specific and manageable in-season, with a retest date"] },
  { id: "e-nutri-season-budget", level: "experienced", cat: 2, role: "Sports Nutritionist / Dietitian", title: "Team nutrition budget", minutes: 35, words: [250, 550],
    brief: "You're the team dietitian. Your budget is $2,000 a week for 28 players. The head coach now wants a third team breakfast each week.",
    data: "Current plan (per week)\n  Recovery shakes: $3.50 × 28 players × 4 training sessions\n  Team breakfast: $11 × 28 players × 2 days\n  Pre-game meal: $18 × 28 players × 1 game\n  Snack station: $250\n  Third-party-tested supplements: $180\nA third breakfast would cost the same as the others.",
    deliver: "The weekly cost now and with the third breakfast, what you'd change to stay in budget, and your reasons.",
    rubric: ["Current cost is right: 392 + 616 + 504 + 250 + 180 = $1,942 a week", "With the third breakfast it's $2,250, so $250 over budget", "Cuts protect recovery and pre-game fuelling and keep supplements third-party tested", "Gives the coach an option, plus how you'll check it works (e.g. intake, body weight, feedback)"] },
  { id: "e-psych-team-program", level: "experienced", cat: 2, role: "Sports Psychologist / Mental Performance Coach", title: "Season mental skills program", minutes: 40, words: [250, 600],
    brief: "You're the team's mental performance coach. The coach has given you six 30-minute team sessions this season. You surveyed the 24 players first (they could pick more than one answer).",
    data: "What affects your performance most?\n  Nerves before or during games    14\n  Sleep                             11\n  How the coach gives feedback       9\n  Social media                       8\n2 players asked to talk privately.",
    deliver: "A six-session plan (topic, aim, one exercise for each), how you'll measure change, how you'll handle what players tell you in confidence, and how you'll involve the coaches.",
    rubric: ["Sessions follow the survey (nerves and sleep first), with a clear aim for each", "Measures change before and after (e.g. the same survey, sleep logs)", "Protects confidentiality and has a referral path for clinical concerns", "Handles the coach-feedback issue tactfully, working with the coaches"] },

  // 3 · Business, Revenue & Marketing
  { id: "e-spons-renewal-risk", level: "experienced", cat: 3, role: "Corporate Partnerships / Sponsorship", title: "Save a sponsor renewal", minutes: 40, words: [250, 600],
    brief: "You manage a $400,000-a-year sponsor. They want a 20% discount to renew, saying you under-delivered. Here's last season's delivery report.",
    data: "Promised vs delivered\n  LED board minutes       600   540\n  Social posts             40    46\n  Hospitality nights       10    10\n  Email mentions           12     8\n  Impressions (millions)  2.0   1.9\n  Leads collected for them 250   320",
    deliver: "Your reply to the sponsor: what you'll own and fix, the value you did deliver, a counter-offer (price and package), and how you'll report to them next season.",
    rubric: ["Owns the shortfalls with numbers (LED 90%, emails 8 of 12) and offers make-goods", "Uses the over-delivery as value (leads 128% of target, 46 posts)", "Counter-offer is reasoned and better than a flat 20% cut (e.g. hold the price with added value, or a small discount tied to results)", "Proposes regular reporting so this doesn't happen again"] },
  { id: "e-tix-renewal-plan", level: "experienced", cat: 3, role: "Ticket Sales & Service", title: "Lift season-ticket renewals", minutes: 40, words: [250, 600],
    brief: "You manage an 8-person service team. Renewals were 78% last year. The target this year is 85%.",
    data: "Accounts by how long they've had seats\n  1st year    2,400   renewed 64%\n  2–4 years   3,300   renewed 82%\n  5+ years    2,200   renewed 88%\nTotal accounts: 7,900",
    deliver: "A plan: how many extra renewals you need, where they'll come from (with numbers by group), how you'll split the 8 reps, and what you'll track each week.",
    rubric: ["Target is right: 85% of 7,900 = 6,715 renewals, about 537 more than last year's ~6,178", "Spots first-year accounts as the biggest gap and says how many they must add", "Rep assignment matches effort to where the gap is", "Weekly tracking has clear numbers and an early warning"] },
  { id: "e-brand-budget-split", level: "experienced", cat: 3, role: "Sports Marketing & Brand Manager", title: "Split next season's ad budget", minutes: 40, words: [250, 600],
    brief: "You're the brand manager with $250,000 for next season's campaign. Here's what each channel did last season.",
    data: "Channel          Spend     Tickets sold (tracked)\nTV               $90,000   1,200\nPaid social      $60,000   2,400\nOutdoor          $50,000     500\nRadio            $30,000     600\nInfluencers      $20,000     700\nAwareness survey: 61% of local adults know the team (last year 58%)",
    deliver: "Your split of the $250,000 with reasons, the cost per ticket behind it, what you'd test, and what you'd tell the boss about brand awareness.",
    rubric: ["Cost per ticket is right: TV $75, social $25, outdoor $100, radio $50, influencers ~$29", "Moves money towards efficient channels but notes that returns shrink as spend grows", "Keeps some spend for awareness, not only tracked sales", "Includes a measurable test (e.g. a hold-out area or A/B)"] },
  { id: "e-digital-email-decline", level: "experienced", cat: 3, role: "Digital Marketing Specialist", title: "Why is email getting worse?", minutes: 35, words: [250, 550],
    brief: "You run digital marketing. Email results are slipping, and the marketing director wants to know why and what to do.",
    data: "           Sends   Open rate  Unsubscribes  Revenue\nMonth 1      8       32%        0.4%          $18,000\nMonth 2     12       29%        0.5%          $21,000\nMonth 3     16       26%        0.7%          $24,000\nMonth 4     20       24%        0.9%          $27,000\nList size: 120,000. Every email goes to the whole list.",
    deliver: "A diagnosis and a plan: what's happening, why revenue going up hides the problem, what you'll change, and how you'll test it.",
    rubric: ["Links the decline to more sends to the whole list", "Revenue per send fell about 40% ($2,250 to $1,350), so total revenue hides the drop", "Plan uses segments and a frequency cap", "Test has a control group and a clear success measure"] },
  { id: "e-merch-open-to-buy", level: "experienced", cat: 3, role: "Merchandising & Licensing Manager", title: "Next season's buying plan", minutes: 40, words: [250, 600],
    brief: "You manage merchandise. You have $600,000 (at cost) to buy next season's stock. Here's how last season's $600,000 sold.",
    data: "Category   Bought (cost)  Sold\nJerseys    $240,000       92%\nHats        $80,000       70%\nT-shirts   $150,000       85%\nKids        $60,000       98% (sold out in week 6)\nNovelties   $70,000       45%",
    deliver: "Your $600,000 split by category with reasons, what last season's sell-outs cost you, and a plan for the leftover stock.",
    rubric: ["Leftover stock at cost is right (jerseys ~$19k, hats $24k, tees ~$23k, kids ~$1k, novelties ~$39k)", "Moves money to kids and jerseys and away from novelties, staying at $600,000", "Notes the lost sales when kids' stock sold out in week 6", "Plan for leftovers is realistic (bundles, markdowns, giveaways with sponsors)"] },
  { id: "e-pr-data-breach", level: "experienced", cat: 3, role: "Public Relations & Communications Manager", title: "Ticketing data breach", minutes: 40, words: [250, 600],
    brief: "It's Monday. You're communications manager. IT has confirmed that names and email addresses of 42,000 ticket accounts were exposed through a supplier. No passwords or payment details were taken. Legal says affected fans must be told by Thursday.",
    data: "Known: 42,000 accounts · names and emails only · supplier's system, now fixed\nNot known yet: whether the data has been misused\nA reporter has emailed asking for comment by 5 pm today",
    deliver: "(1) A short statement for the reporter today, (2) the email to affected fans, (3) 5 likely questions with answers, and (4) a timeline to Thursday showing who signs off what.",
    rubric: ["Accurate: names and emails only, nothing unknown presented as fact", "Fans get clear steps (watch for phishing; the club will never ask for payment details by email)", "Timeline meets Thursday and includes legal and IT sign-off", "Takes responsibility without blaming the supplier"] },

  // 4 · Event, Venue & Facility Management
  { id: "e-event-tournament-bid", level: "experienced", cat: 4, role: "Event & Game-Day Coordinator", title: "Should we host the tournament?", minutes: 40, words: [250, 600],
    brief: "You're the events manager. The governing body invites you to host a 3-day regional tournament. It takes 40% of any profit.",
    data: "Income\n  24 teams × $1,200 entry\n  Spectator tickets: 3,000 expected × $10\n  Sponsors: $15,000\nCosts\n  Venue: 3 days × $6,000 · Officials: 60 games × $150 · Staff: $4,500\n  Security: $7,500 · Medical: $3,000 · Awards: $2,500\n  Marketing: $4,000 · Insurance: $1,500",
    deliver: "A go / no-go memo: the budget, profit before and after the governing body's share, a bad-case result if spectators come in 30% lower, and your recommendation.",
    rubric: ["Budget is right: income $73,800, costs $50,000, profit $23,800", "After the 40% share the club keeps $14,280", "Bad case is right: $9,000 less ticket income, profit $14,800, club keeps $8,880", "Recommendation weighs the money against the club's capacity and risks"] },
  { id: "e-fac-capital-priorities", level: "experienced", cat: 4, role: "Facility / Stadium Operations Manager", title: "Choose this year's repairs", minutes: 40, words: [250, 600],
    brief: "You're the stadium operations manager with a $1.2M repair budget. There are five requests.",
    data: "Project                    Cost     Note\nRoof leak repair           $450k    water reaching an electrical room\nEscalator overhaul         $380k    2 of 6 escalators out of service\nLED lighting retrofit      $520k    saves $95k a year in energy\nConcourse Wi-Fi            $300k    a sponsor will pay half\nSeat replacement, sec. 200 $260k    many complaints",
    deliver: "Which projects you'd fund this year (staying under $1.2M), why, and the plan for the ones you defer.",
    rubric: ["Safety comes first: the roof leak is funded", "Counts Wi-Fi at its net $150k and works out the LED payback (about 5.5 years)", "The chosen set is at or under $1.2M (e.g. roof + escalators + Wi-Fi = $980k)", "Deferred projects have a plan (next year, other funding)"] },
  { id: "e-gp-oversold-reads", level: "experienced", cat: 4, role: "Game Presentation & Entertainment Producer", title: "Too many sponsor moments sold", minutes: 35, words: [250, 550],
    brief: "You run game presentation. Sales sold more in-game sponsor moments than the games can hold. Fix it before the season starts.",
    data: "Home games: 20 · Breaks in play per game: 22 (one sponsor moment per break today)\nSponsor moments sold for the season:\n  A 200 · B 160 · C 120 · D 100 · E 60\nPossible fixes: some breaks can carry 2 short moments (up to 6 per game); scoreboard-only features; make-goods on social or in-arena signage",
    deliver: "The size of the gap, your fix, how you'll protect the fan experience, and what you'll tell sales and the sponsors.",
    rubric: ["Gap is right: 640 sold against 440 capacity, 200 short (32 per game against 22)", "Fix closes the gap with numbers (e.g. 6 doubled breaks = 28 per game = 560; remaining 80 via other assets)", "Protects the fan experience (no wall-to-wall ads, quiet moments kept)", "Gives sales a process so it doesn't happen again"] },
  { id: "e-turf-renovation", level: "experienced", cat: 4, role: "Turf & Grounds Superintendent", title: "Renovate around a concert", minutes: 35, words: [250, 550],
    brief: "You're head groundskeeper. The pitch needs renovating after the season, but there's a concert on it. Count days from the last game (day 0).",
    data: "Concert: load-in to load-out takes days 21–24 (floor covers the pitch)\nFirst pre-season match: day 56\nOptions (work must start after the concert, from day 25):\n  Full re-sod: $180,000, playable 14 days after laying\n  Overseed + topdress: $45,000, needs 42 days\n  Hybrid stitching repair: $95,000, needs 28 days",
    deliver: "Your choice with a dated timeline, why the others don't work or cost too much, and your back-up plan.",
    rubric: ["Timeline maths is right: overseed ends day 67 (too late); re-sod day 39; hybrid day 53", "Rules out overseeding for timing, not cost", "Weighs re-sod (safe, $180k) against hybrid (cheaper, only 3 days' margin)", "Has a back-up (e.g. a re-sod fallback date, or moving the first match)"] },
  { id: "e-prem-suite-pricing", level: "experienced", cat: 4, role: "Hospitality & Premium Seating Manager", title: "Suite renewals and pricing", minutes: 40, words: [250, 600],
    brief: "You manage premium seating. 31 of 40 suites are leased at $120,000 a season. Renewals are due. Your boss suggests a 4% increase for everyone.",
    data: "Leased suites: 31 · Empty: 9\n6 tenants used their suite for fewer than half the games; 3 of them have said they may not renew\nSingle-game suite rental: $6,000 a game; 20 home games; expect to rent empty suites for about half the games",
    deliver: "Your pricing recommendation with the revenue of each scenario, a plan for the low-use tenants, and a plan to earn from the 9 empty suites.",
    rubric: ["Today's revenue is right: 31 × $120,000 = $3.72M", "A 4% rise that loses the 3 at-risk tenants gives 28 × $124,800 ≈ $3.49M, less than now", "Low-use tenants get something specific (e.g. shared suites, flexible packages)", "Empty suites as single-game rentals: 9 × $6,000 × 10 games = $540,000"] },

  // 5 · Analytics, Data & Sports Technology
  { id: "e-ds-injury-model", level: "experienced", cat: 5, role: "Sports Data Scientist / Performance Analyst", title: "Should we trust the injury model?", minutes: 40, words: [250, 600],
    brief: "You lead performance analytics. A vendor's injury-risk model flagged players as high risk last season. The coach wants to rest every flagged player from now on.",
    data: "500 player-weeks checked\n  Flagged high risk: 40 → 10 got injured that week\n  Not flagged:      460 → 15 got injured that week\nResting a player costs the team that player for one game.",
    deliver: "A memo for the coach: how good the model really is (in plain numbers), what resting every flag would mean, and how you'd use it instead.",
    rubric: ["Precision 25% (10 of 40) and recall 40% (10 of 25) are right and explained simply", "Uses the 5% base rate (25 of 500) to show flagged players are about 5× more at risk", "Spells out the trade-off: resting all 40 might prevent up to 10 injuries but misses 15", "Recommends using flags as a prompt for staff checks, plus a plan to test the model further"] },
  { id: "e-bi-price-test", level: "experienced", cat: 5, role: "Business Intelligence & Pricing Analyst", title: "Read a ticket price test", minutes: 35, words: [250, 550],
    brief: "You're the pricing manager. You tested three prices for similar mid-week games. Recommend a price for the rest of the season.",
    data: "Price  Tickets sold\n$40    9,000\n$45    8,400\n$50    7,300\nEach fan also spends $14 on average on food and drink.\nThe games were against similar opponents, in similar weather.",
    deliver: "Your recommended price with the revenue sums (tickets alone, and with food and drink), what the test can and can't tell you, and the next test you'd run.",
    rubric: ["Ticket revenue is right: $360,000, $378,000, $365,000, so $45 is best", "With food and drink: $486,000, $495,600, $467,200, so $45 still wins", "Notes the limits (only 3 games, crowd atmosphere, long-term demand)", "Proposes a sensible next test"] },
  { id: "e-tech-ingest-postmortem", level: "experienced", cat: 5, role: "Sports Software & Wearable Tech Engineer", title: "GPS data outage review", minutes: 40, words: [250, 600],
    brief: "You lead the performance tech team. GPS data from three training sessions never reached the dashboard. Write the incident review.",
    data: "Day 1: vest firmware updated; it changed the timestamp format\nDays 1–3: the data import rejected 14,200 records without any alert\nDay 5: the S&C coach noticed empty charts and told you\nVests keep their raw files for 7 days\nNo one tested the firmware before it went to the whole squad",
    deliver: "A blameless incident review: timeline, root cause, why it went unnoticed, how you'll recover the data, and 3–5 fixes with owners.",
    rubric: ["Root cause and the silent failure are clearly separated", "Recovery is urgent: day 1's raw files are only kept 7 days, so about 2 days are left to pull them", "Fixes include alerts on rejected or missing data, format tests, and testing firmware on a few vests first", "Blameless tone, with owners and dates"] },

  // 6 · Media, Broadcasting & Communications
  { id: "e-social-monthly-plan", level: "experienced", cat: 6, role: "Social Media & Content Creator", title: "Next month's content plan", minutes: 40, words: [250, 600],
    brief: "You manage a 2-person social team (about 172 working hours a month between you). Last month you went over your hours. Plan next month from the numbers.",
    data: "Platform    Posts  Avg views  Follower change  Hours per post\nTikTok        30    42,000      +6,200          2\nInstagram     60     9,000        +900          1\nX            120     3,000        −300          0.25\nYouTube        4    18,000        +450          8",
    deliver: "Next month's posts per platform with the hours they take (within 172), the reasoning, and the targets you'll report on.",
    rubric: ["Last month's hours are right (60 + 60 + 30 + 32 = 182, over by about 10)", "Views per hour are right (TikTok ~21,000; X ~12,000; Instagram ~9,000; YouTube ~2,250)", "The plan fits within 172 hours, and reasons beyond views (e.g. X for news, YouTube for depth)", "Targets are measurable"] },
  { id: "e-journo-stadium-pitch", level: "experienced", cat: 6, role: "Sports Journalist / Beat Writer", title: "Pitch an investigation", minutes: 40, words: [250, 600],
    brief: "You're a senior beat writer. You've found public records about the city's stadium deal. Pitch the story to your editor.",
    data: "From public city records:\n  City subsidy: $12M\n  Club's promises in the deal: 15,000 average attendance; 300 jobs\n  Club's own annual report: average attendance 11,200; 180 jobs\nTip from a former club employee (not confirmed): 'the jobs number counts seasonal staff twice'",
    deliver: "A pitch: the angle, what is confirmed and what isn't, the numbers, who you'll talk to, how you'll give the club a right of reply, and the legal or fairness risks.",
    rubric: ["Numbers are right: attendance about 75% of the promise, jobs 60%", "Separates confirmed records from the unconfirmed tip", "Sourcing plan and a real right of reply for the club and the city", "Notes legal and fairness risks (no accusation without proof)"] },
  { id: "e-pbp-prep-sheet", level: "experienced", cat: 6, role: "Play-by-Play Announcer & Color Commentator", title: "Broadcast prep sheet", minutes: 35, words: [250, 550],
    brief: "You're the lead play-by-play voice. Build your one-page prep for Saturday's game from the stats below.",
    data: "Team A (home)\n  Home: 8 games, 17 goals · Away: 7 games, 6 goals\n  Striker Mateo Ruiz: 11 goals in 1,240 minutes\nTeam B (away)\n  Unbeaten in 6 (4 wins, 2 draws)\n  Goalkeeper Ana Kowalczyk: 5 clean sheets in 15 games\nLast meeting: B won 2–1",
    deliver: "A prep sheet: 3 storylines, 5 stat lines ready to say on air (worked out correctly), pronunciation notes, and what you'd say if the game is 0–0 at half-time.",
    rubric: ["Stats are right: A scores ~2.1 a game at home and ~0.9 away; Ruiz a goal every ~113 minutes; Kowalczyk a clean sheet in 1 of 3", "Storylines are fair to both teams", "Has pronunciation notes (e.g. Kowalczyk)", "The 0–0 fallback material is ready to use"] },
  { id: "e-prod-season-budget", level: "experienced", cat: 6, role: "Broadcast Producer & Director", title: "Season broadcast budget", minutes: 40, words: [250, 600],
    brief: "You produce the team's 20 local broadcasts. The season budget is $360,000. The network also wants a 7th camera for 6 big games.",
    data: "Cost per game\n  Camera operators: 6 × $450\n  Director: $900\n  Graphics: 2 × $400\n  Audio: $500\n  Replay: 2 × $450\n  On-air talent: 2 × $1,000\n  Production truck: $9,000\n  Travel: $2,400\nExtra camera operator: $450 per game",
    deliver: "The cost per game and per season, the gap to the budget including the extra camera, where you'd save, and what viewers would notice.",
    rubric: ["Per game is right: $19,200; season $384,000, so $24,000 over", "Adds the extra camera: 6 × $450 = $2,700, for a total gap of $26,700", "Savings are realistic and add up (e.g. negotiating the truck, local crew to cut travel)", "Is honest about the quality trade-offs"] },

  // 7 · Sports Law, Agency & Governance
  { id: "e-agent-client-plan", level: "experienced", cat: 7, role: "Sports Agent", title: "Plan your client year", minutes: 40, words: [250, 600],
    brief: "You're an agent with six clients. You take 4% of salaries and 15% of endorsements. Plan next year's priorities.",
    data: "Client  Salary   Contract        Endorsements\nC1      $1.8M    ends next year  $120,000\nC2      $900k    2 years left    $40,000\nC3      $450k    ends next year  $0\nC4      $3.2M    3 years left    $300,000\nC5      $250k    rookie          $10,000\nC6      $1.1M    ends next year  $0 (coming back from injury)",
    deliver: "Your income this year (show the sums), how you'll split your time across clients next year and why, and how you'll put each client's interests first.",
    rubric: ["Income is right: $308,000 from salaries + $70,500 from endorsements = $378,500", "Prioritises the three expiring contracts (C1, C3, C6), with a specific plan for C6's injury", "Doesn't neglect the others (C5's development, C4's endorsements)", "Puts client interest ahead of commission (e.g. advising on fit, not just the biggest deal)"] },
  { id: "e-law-naming-rights", level: "experienced", cat: 7, role: "Sports Lawyer", title: "Mark up a naming-rights term sheet", minutes: 40, words: [250, 600],
    brief: "You're club counsel. A bank has sent a term sheet for the stadium's naming rights. List the issues and your proposed changes.",
    data: "Term: 10 years · Fee: $2.0M in year 1, rising 3% a year\nExclusivity: the club may not sign any sponsor in 'financial services or beverages'\nMorals clause: the bank may end the deal if the club 'brings the bank into disrepute'; the club has no such right\nRename: the club must replace all signs within 30 days of signing, at its own cost\nThe club already has a 4-year beer sponsorship worth $600k a year",
    deliver: "An issues list ranked by importance, with your proposed wording or fix for each and what you'd trade.",
    rubric: ["Total value is right: about $22.9M over 10 years at 3% a year", "Spots the clash: 'beverages' conflicts with the existing beer sponsor, so narrow it", "Proposes a two-way morals clause with clear triggers", "Raises signage cost and timing, and says what the club could give in return"] },
  { id: "e-comp-audit-plan", level: "experienced", cat: 7, role: "Compliance & Integrity Officer", title: "Next year's compliance plan", minutes: 35, words: [250, 550],
    brief: "You're the compliance manager. Here are last year's self-reported rule breaches. Build next year's training and audit plan.",
    data: "Breach type                       Count\nRecruiting contact rules           14\nPractice-hour logs                  9\nEligibility paperwork               6\nImpermissible benefits (gifts)      3\nTotal: 32\nThe 3 benefits cases led to fines and a player sitting out.",
    deliver: "Priorities with reasons, a training calendar (who, when, format), how you'll audit (what and how often), and what you'll report to leadership.",
    rubric: ["Uses both how often and how serious: recruiting is most common (about 44%), benefits most serious", "Training is targeted (recruiting staff, coaches, boosters for benefits)", "Audit uses regular sampling and catches problems before they become breaches", "Leadership reporting has measurable targets"] },
  { id: "e-ref-assessor-report", level: "experienced", cat: 7, role: "Referee / Umpire / Official", title: "Assess a referee's match", minutes: 40, words: [250, 600],
    brief: "You're a referee assessor. Write the report on this match for a referee who wants to move up a level. Judge each decision by the Laws of the Game.",
    data: "23'  An attacker is clean through on goal outside the area. A defender pulls him back by the shirt, making no attempt to play the ball. Referee: free kick + yellow card.\n34'  A teammate scores. An attacker in an offside position, 10 m away, doesn't touch the ball, block the keeper's view or challenge anyone. Referee: goal disallowed for offside.\n51'  Penalty saved; the keeper had clearly come off the line before the kick. Referee: orders a retake.\n67'  Reckless tackle; referee plays advantage. Play stops 10 seconds later. Referee restarts without a card.\n78'  On a fast counter-attack the referee is 35 m behind play.\n88'  The ball hits a defender's own leg and bounces onto his arm, held by his side. Referee: play on.",
    deliver: "A report: each decision judged right or wrong with the Law, the positioning point, the 2 most important things to work on, and an overall comment.",
    rubric: ["23' wrong: denying an obvious goal-scoring chance by holding is a red card", "34' wrong: the goal should stand, as the player didn't interfere; 67' wrong: the caution must be given at the next stoppage", "51' and 88' judged correct, with reasons", "Development points are prioritised and include the 78' positioning"] }
];

export const ASSESSMENT_BY_ID = Object.fromEntries(ASSESSMENTS.map((a) => [a.id, a]));
export const MAX_ATTEMPTS = 3;            // per task, so people can't retake forever and show only their best
export const MAX_SUBMITS_PER_DAY = 8;     // each submit makes one AI feedback call
export const GRACE_SECONDS = 120;         // past the time limit + this, the attempt is labelled "over time"
export const MAX_ANSWER_CHARS = 12000; // executive answers run to ~900 words (supabase/018_levels.sql)
export const wordCount = (s) => (String(s || "").trim().match(/\S+/g) || []).length;
