// "Prove a skill": timed work samples, 3 per career path (lib/careers.js CAREER_PATHS, same order).
// Level: what a hiring manager would set for an entry-level or intern role. Not trivia: each task gives real
// constraints (time, budget, data) and asks for a usable piece of work. Every club, person, sponsor and number
// below is made up for the task; no real data and no private documents (decided 29 Nov 2026).
// Task text is in English for now; the app's buttons and labels are translated.
//
// Fields: id (stable, stored with each attempt), path (CAREER_PATHS index), title, minutes (time limit),
// words [min, max] for the answer, brief (the situation), data (optional, shown as a fixed-width block),
// deliver (exactly what to hand in), rubric (what feedback checks; also shown to the candidate up front).

export const ASSESSMENTS = [
  // 0 · Sports Content Creator
  {
    id: "content-match-night", path: 0, title: "Match-night posts", minutes: 25, words: [120, 320],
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
    id: "content-calendar-budget", path: 0, title: "Two-week calendar on a budget", minutes: 30, words: [150, 400],
    brief: "Pre-season starts in two weeks. You have $300 and a part-time videographer for 10 hours a week. Two sponsors have contract posts that must go out in this window.",
    data: `Sponsor duties in the window:
- Riverbank Credit Union: 2 posts (logo visible, link to their student account page)
- Volt Energy: 1 video post featuring a player
Videographer: 10 h/week, $0 extra (salaried) · Paid boosts: up to $300 total
Platforms: Instagram, TikTok, X`,
    deliver: "A 14-day plan, one line per post: day, platform, format, the idea in one sentence, videographer hours, and boost spend if any. End with totals for hours (max 20) and spend (max $300).",
    rubric: ["All three sponsor duties are included and correct", "Hours and spend stay within the limits and add up", "A mix of formats and platforms with a reason", "Ideas are specific, not generic"]
  },
  {
    id: "content-fix-account", path: 0, title: "Fix an underperforming account", minutes: 25, words: [150, 350],
    brief: "The club's Instagram reach fell 30% last month. Your manager wants to know why and what to change, based only on the last six posts.",
    data: `Post  Format     Posted    Reach   Likes  Shares  Topic
1     Photo      Mon 9am   4,100     210      4    Training photos
2     Reel 45s   Wed 7pm  18,900   1,450    310    Goal from 3 angles
3     Graphic    Thu 2pm   3,200      95      1    Sponsor announcement
4     Carousel   Fri 6pm   9,800     640     52    Player Q&A (5 slides)
5     Photo      Sat 11am  3,900     180      3    Matchday lineup
6     Reel 90s   Sun 8pm   6,200     300     18    Full highlights`,
    deliver: "Three findings, each backed by a number from the table. Then three changes for next month, and the one metric you would track to know it worked.",
    rubric: ["Findings are backed by the data, not opinions", "Spots the pattern (short reels and evenings vs daytime photos and graphics)", "Changes follow from the findings", "Picks one clear success metric"]
  },
  // 1 · Team Video / Media Analyst
  {
    id: "video-clip-list", path: 1, title: "Clip list from a match log", minutes: 25, words: [120, 320],
    brief: "The head coach wants every time the team lost the ball in midfield and the opponent got a shot within 15 seconds. Build the clip list from the event log.",
    data: `Time   Event
04:12  Lost ball, own half, centre midfield → opponent shot 04:21 (saved)
09:40  Lost ball, opponent half, left wing → cleared
17:05  Lost ball, centre midfield → opponent shot 17:16 (wide)
23:30  Foul won, midfield
31:48  Lost ball, centre midfield → opponent goal 31:57
38:02  Lost ball, own box → opponent shot 38:05 (blocked)
52:19  Lost ball, centre midfield → opponent shot 52:40 (saved)
61:44  Lost ball, centre midfield → opponent shot 61:52 (post)
77:10  Lost ball, right midfield → opponent counter, no shot`,
    deliver: "The clips that match the coach's rule, each with start time, end time (include 5 seconds before the turnover), a short label and one coaching note on what went wrong. Then say which events you left out and why.",
    rubric: ["Selects exactly the events that match (midfield + shot within 15 s)", "Start/end times are sensible", "Coaching notes are specific", "Explains the exclusions"]
  },
  {
    id: "video-opponent-brief", path: 1, title: "Opponent tendencies brief", minutes: 30, words: [180, 400],
    brief: "Saturday's opponent is Westfield. The coach has five minutes on Thursday for your scouting brief.",
    data: `Westfield, last 4 games
Formation: 4-3-3 in all 4
Goals scored: 7 · from set pieces: 4 (3 from right-side corners)
Goals conceded: 5 · 4 of 5 after the 70th minute
Attacks: 61% down their right side
Left back #3: 9 dribbled past in 4 games (team high)
Goalkeeper: comes off his line for 80% of crosses`,
    deliver: "A one-page brief: the three tendencies that matter most (each with its number), the clips you would show for each, and a one-sentence recommendation for the game plan.",
    rubric: ["Picks the most useful tendencies, not all of them", "Every tendency is tied to a number", "Clip ideas would actually show the tendency", "Recommendation is clear and usable"]
  },
  {
    id: "video-recruit-reel", path: 1, title: "60-second recruiting reel plan", minutes: 20, words: [120, 300],
    brief: "A 17-year-old centre back wants a 60-second reel for college coaches. You have this footage.",
    data: `Clip  Length  What happens                              Quality
A     0:22    Last-ditch tackle, wins ball                Clear
B     0:40    Long ball switch, 50-yard pass              Shaky first 10 s
C     0:15    Header clearance from corner                Clear
D     1:10    Whole defensive shape sequence              Clear, slow
E     0:08    Goal from a set piece                       Blurry
F     0:30    Recovers pace, beats winger to ball         Clear
G     0:12    Talking to teammates, organising line       Clear, no sound`,
    deliver: "The running order with exact seconds per clip (total 60), any on-screen text, and which clips you cut or trimmed and why.",
    rubric: ["Adds up to 60 seconds", "Opens with the strongest clip", "Trims shaky or slow parts sensibly", "Shows what college coaches look for in a centre back"]
  },
  // 2 · Sports Journalist / Broadcaster
  {
    id: "journal-recap", path: 2, title: "Game recap from a box score", minutes: 30, words: [250, 380],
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
    id: "journal-play-by-play", path: 2, title: "Radio call of one attack", minutes: 20, words: [120, 260],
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
    id: "journal-fact-check", path: 2, title: "Fact-check and rewrite", minutes: 20, words: [150, 320],
    brief: "An intern wrote this paragraph. Check it against the stat sheet, list every error, then rewrite it.",
    data: `DRAFT: "Lakeside's Tara Grant poured in 35 points but it wasn't enough as the Royals fell 86-84 to Valley,
who have now won six in a row. Grant's late turnovers proved costly, and Valley's starters outscored
the Royals bench 30-11 to seal it."

STAT SHEET: Final 88-84 Hawks · Hawks have won 5 straight · T. Grant 31 pts, 4 turnovers in Q4
Hawks BENCH 30 pts, Royals bench 11`,
    deliver: "A numbered list of every factual error with the correct fact, then the corrected paragraph.",
    rubric: ["Finds all four errors (35→31 pts, 86→88, six→five, starters→bench)", "Does not 'correct' things that were right", "Rewrite is accurate and reads well", "Keeps the original meaning"]
  },
  // 3 · Youth or Club Coach
  {
    id: "coach-session-plan", path: 3, title: "90-minute session plan", minutes: 30, words: [200, 450],
    brief: "Your U12 team lost the last three games to teams that pressed high. Plan Tuesday's session.",
    data: `Players: 16 (two are much less experienced) · Coaches: 2
Space: half a full-size field · Equipment: 12 balls, 20 cones, 8 bibs, 2 small goals
Focus: passing and receiving under pressure`,
    deliver: "A 90-minute plan: warm-up, three activities that build on each other, and a game at the end. For each part: time, set-up (size, numbers), and 2 coaching points. Say how you adapt for the two less experienced players.",
    rubric: ["Times add up to about 90 minutes", "Activities build toward pressure in a game", "Set-ups fit the space and equipment", "Real adaptation for different levels"]
  },
  {
    id: "coach-parent-email", path: 3, title: "Reply to an upset parent", minutes: 20, words: [120, 220],
    brief: "A parent emailed: 'My son Sam barely plays. This isn't fair and we're thinking of leaving the club.' Club policy: every player plays at least 40% of minutes across a month.",
    data: `Minutes played this month (4 games x 60 min = 240)
Sam: 84 min (35%) · team average: 150 min (62%)
Sam missed 3 of 8 training sessions (all notified in advance)`,
    deliver: "Your reply email (subject line + body, under 220 words): respectful, honest about the numbers, clear on the policy, and with a concrete next step.",
    rubric: ["Calm and respectful, not defensive", "Admits Sam is below the 40% policy and says how it will be fixed", "Mentions attendance fairly, without blaming", "Gives a specific next step (meeting, plan)"]
  },
  {
    id: "coach-player-plan", path: 3, title: "8-week plan for one player", minutes: 25, words: [180, 400],
    brief: "Maya, 14, is your fastest winger but loses the ball often. Build her an 8-week development plan.",
    data: `Last 5 games: 41 touches/game · 12 ball losses/game · 2 goals · 1 assist
Crosses: 3 of 15 found a teammate
Strengths: pace, works hard defending · Trains: 2x a week + 1 game`,
    deliver: "An 8-week plan with 2–3 measurable goals (based on the numbers), what she works on each fortnight, and how you will measure progress.",
    rubric: ["Goals are measurable and realistic (e.g., ball losses from 12 to 8)", "Uses her strengths, not only weaknesses", "Fits two sessions a week", "Clear way to track progress"]
  },
  // 4 · Scouting / Analytics
  {
    id: "scout-shortlist", path: 4, title: "Winger shortlist from data", minutes: 30, words: [180, 400],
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
    id: "scout-explain-xg", path: 4, title: "Explain a stat to a sceptical coach", minutes: 20, words: [120, 220],
    brief: "The coach says: 'xG is nonsense, we lost 3 of the last 5, we're just bad.' Write a short message that uses the numbers below.",
    data: `Game  Goals for  xG for  Goals against  xG against  Result
1     0          1.9     1              0.7         L
2     1          2.3     2              0.9         L
3     2          1.4     1              1.2         W
4     0          1.6     1              0.6         L
5     3          2.1     0              0.8         W
Totals: goals 6 vs xG 9.3 · conceded 5 vs xGA 4.2`,
    deliver: "A message under 220 words: what xG means in one sentence, what these five games show, and one thing the team should actually work on.",
    rubric: ["Explains xG simply and correctly", "Uses the totals (scoring below chances created)", "Doesn't claim the team was simply unlucky in every way", "Gives one practical focus (finishing)"]
  },
  {
    id: "scout-when-we-concede", path: 4, title: "When do we concede?", minutes: 20, words: [120, 280],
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
  // 5 · Marketing & Sponsorship
  {
    id: "market-activation", path: 5, title: "Sponsor activation package", minutes: 30, words: [180, 400],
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
    id: "market-tuesday-promo", path: 5, title: "Sell a slow Tuesday game", minutes: 25, words: [150, 330],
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
    id: "market-renewal-report", path: 5, title: "Sponsor recap with a shortfall", minutes: 25, words: [150, 330],
    brief: "Volt Energy's contract renews next month. One asset didn't deliver. Write the season recap you'd send them.",
    data: `Asset               Promised        Delivered
LED impressions     1,000,000       1,150,000
Instagram posts     8               8 (avg reach 21,000)
Sampling at games   10 games        6 games (4 cancelled by the club: weather)
Coupon redemptions  (no target)     1,340`,
    deliver: "A one-page recap: wins with numbers, the sampling shortfall stated honestly with the reason, a make-good offer, and the renewal ask.",
    rubric: ["Leads with real results", "States the shortfall honestly, without excuses", "Make-good is concrete and fair", "Clear renewal ask"]
  },
  // 6 · Event Operations
  {
    id: "events-run-of-show", path: 6, title: "Game-day run of show", minutes: 30, words: [200, 450],
    brief: "Friday's game: 5,000 fans expected, kickoff 7:00 pm, gates open 5:30 pm. You have 24 staff.",
    data: `Staff: 8 gate/ticket scanners · 6 ushers · 4 concessions · 2 medical · 4 floaters
Must happen: security sweep, scanner tests, sponsor booth set-up (needs 1 hr),
anthem singer sound check, half-time youth game (20 kids), post-game clear-out
Venue empty by 10:30 pm`,
    deliver: "A timeline from 2:00 pm to 10:30 pm: time, task, who owns it. Show where the 24 staff are at gate opening and at half-time.",
    rubric: ["All required items are scheduled in a sensible order", "Staff numbers add up at the two key moments", "Buffers before gate opening", "Clear owners for each task"]
  },
  {
    id: "events-lightning-delay", path: 6, title: "Lightning delay response", minutes: 20, words: [150, 320],
    brief: "It's 6:30 pm. Lightning is detected 6 miles away; your policy is to clear the stands. 3,000 fans are inside, 1,500 are queueing outside. Kickoff was 7:00 pm.",
    data: `Covered areas: concourse (holds 2,500), team tunnel (staff only)
Policy: resume 30 minutes after the last strike within 8 miles
Comms: PA system, big screen, club X/Instagram, ticketing app push`,
    deliver: "Your step-by-step actions for the first 30 minutes (who does what), the exact PA announcement, and the social post.",
    rubric: ["Safety first: stands cleared, overflow plan for 4,500 people vs 2,500 capacity", "Clear order and owners", "PA message is calm, short and specific", "Social post sets expectations without promising a time"]
  },
  {
    id: "events-tournament-budget", path: 6, title: "Youth tournament budget", minutes: 25, words: [120, 300],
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
  // 7 · Front Office / Team Operations
  {
    id: "ops-road-trip", path: 7, title: "Road-trip logistics", minutes: 30, words: [150, 350],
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
    id: "ops-renewals-memo", path: 7, title: "Season-ticket renewals memo", minutes: 25, words: [150, 320],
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
    id: "ops-inbox", path: 7, title: "Prioritise a Monday inbox", minutes: 20, words: [150, 320],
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
  }
];

export const ASSESSMENT_BY_ID = Object.fromEntries(ASSESSMENTS.map((a) => [a.id, a]));
export const MAX_ATTEMPTS = 3;            // per task, so people can't retake forever and show only their best
export const MAX_SUBMITS_PER_DAY = 8;     // each submit makes one AI feedback call
export const GRACE_SECONDS = 120;         // past the time limit + this, the attempt is labelled "over time"
export const wordCount = (s) => (String(s || "").trim().match(/\S+/g) || []).length;
