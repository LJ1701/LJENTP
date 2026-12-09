// English: the source text. Every other language file has the same keys; anything missing falls back to this.
// {name} marks a value the app fills in. Keep keys in sync across all ten files.
const en = {
  nav: { employers: "For employers", stories: "Stories", language: "Language", myPassport: "My Passport", home: "The Assist home" },
  footer: { privacy: "Privacy", terms: "Terms", advice: "Show what you've done.", proof: "See how others got in.", follow: "Follow @ljsoccer01 on TikTok", by: "The Assist by LJSOCCER", careers: "Sports careers" },
  meta: { description: "Find your place in the sports industry and prove it: a Sports Passport, career matches, live sports jobs and a saved plan." },
  time: { today: "today", oneDay: "1 day ago", days: "{n} days ago", earlierToday: "earlier today" },

  home: { startPassport: "Start my Passport →", factLangs: "languages", factCountries: "Live jobs in {n} countries", factFree: "Proof is free",
    eyebrow: "Every career starts with an assist",
    title: "Your work is the evidence.",
    titleGold: "Show it.",
    sub: "Upload any file or link that shows what you've done. That's your proof; nobody has to sign off. Want it stronger? Ask someone who saw your work to confirm it with one click.",
    openPassport: "Open my Sports Passport →",
    free: "Free · no account needed ·",
    signIn: "Sign in",
    statsJobs: "open jobs at sports companies",
    statsInterns: "internships",
    statsEmployers: "employers · counted hourly",
    justPosted: "Just posted",
    how: [["Add evidence","Any file or link: highlight videos, stats sheets, certificates, flyers you designed, articles."],["Get it confirmed (optional)","The people who saw your work confirm it with one click. Nothing needs their sign-off to start."],["Apply with proof","One link for every application, on LinkedIn, Indeed, TeamWork Online or anywhere else."]],
    whoTitle: "Built for everyone heading into sports",
    who: ["Students", "Athletes, any sport", "Former players", "Coaches", "Creators", "Career changers", "Fans with a plan"],
    errorSignin: "That confirmation link didn't work or has expired. Try signing in, or create the account again. Saving a guest Passport? Open the browser you started it in and refresh: your email may already be confirmed.",
    guestUsing: "You're using a guest Passport on this browser.",
    signedInAs: "Signed in as {email}",
    goPassport: "Go to my Sports Passport →",
    leaveGuest: "Leave guest mode (you lose this Passport)",
    signOut: "Sign out",
    employers: "Hiring? Post a role →",
    jobsTitle: "Then put your proof to work: live sports jobs"
  },

  search: {
    label: "What sports job do you want?",
    placeholder: "What sports job do you want? Try “marketing internships”",
    search: "Search",
    searching: "Searching…",
    starters: [["Sports internships", "sports internships"], ["Marketing jobs", "marketing jobs"], ["Data analyst jobs", "data analyst jobs"], ["Event jobs", "event jobs"], ["Remote sports jobs", "remote sports jobs"]],
    found: "{n} found",
    noAnswer: "The job sources didn't answer just now. Try again in a minute.",
    posted: "Posted {ago}",
    via: "via {source}",
    fitTitle: "Which of these can you already prove?",
    fitText: "Build a free Passport and every posting gets a fit check.",
    opening: "Opening…",
    seeFit: "See my fit →",
    jobsIn: "Jobs in",
    anywhere: "Anywhere (worldwide)",
    regions: "Regions",
    countries: "Countries",
    // Search summaries
    sumJobs: "{kw} jobs",
    sumInterns: "{kw} internships",
    sportsJobs: "Sports jobs",
    sportsInterns: "Sports internships",
    near: "near {place}",
    inCountry: "in {country}",
    everywhere: "anywhere",
    noExactJobs: "No exact matches for “{q}”, so here are all sports jobs {where}",
    noExactInterns: "No exact matches for “{q}”, so here are all sports internships {where}"
  },

  guest: {
    notOn: "Guest mode isn't switched on yet. Create an account with email below instead.",
    start: "Start now: no account needed →",
    settingUp: "Setting up your Passport…",
    tryGuest: "Try it as a guest: no email needed",
    tryNow: "Try it now as a guest"
  },

  signin: {
    google: "Continue with Google",
    googleError: "Couldn't start Google sign-in. Try again in a minute.",
    title: "Start your Sports Passport",
    or: "or use your email",
    create: "Create account",
    signin: "Sign in",
    email: "Email",
    password: "Password (at least 8 characters)",
    wait: "Please wait…",
    created: "Account created. Check {email} for a confirmation link, then come back and sign in.",
    wrong: "Wrong email or password.",
    already: "Already have an account?",
    newHere: "New here?",
    signInInstead: "Sign in instead",
    createAccount: "Create an account"
  },

  save: {
    lastStep: "Last step: choose a password",
    confirmed: "Your email is confirmed. Add a password so you can sign in on any device.",
    saving: "Saving…",
    savePassword: "Save password",
    guestTitle: "You're using a guest Passport",
    sentLink: "We sent a confirmation link to {email}. Click it (in this browser) and your Passport is saved to that email.",
    checkEmail: "Check {email} and click the confirmation link. Open it in this browser.",
    different: "Use a different email or resend",
    keepIt: "It's saved on this browser only. Add your email to keep it and sign in anywhere: nothing you've entered is lost.",
    sending: "Sending…",
    savePassport: "Save my Passport",
    emailTaken: "That email already has an account. Sign out of guest mode and sign in with it instead."
  },

  profile: {"groupAbout":"About you","groupSkills":"Skills & interests",
    eyebrow: "Your sports career workspace",
    welcome: "Welcome back,",
    build: "Build your",
    passportWord: "Sports Passport",
    nav: ["1 Passport", "2 Your path", "3 Jobs & internships", "4 Proof"],
    dbMissing: "The database isn't set up yet (run the SQL in mvp/supabase/schema.sql).",
    saved: "Saved. Your matches below are updated.",
    saveError: "Couldn't save your profile. Try again.",
    step1: "Your Sports Passport",
    step2: "Your path",
    step3: "Sports jobs & internships",
    step4: "Your proof",
    name: "Name",
    city: "City",
    cityPh: "Dallas, TX",
    whereNow: "Where you are now",
    choose: "Choose…",
    mainSport: "Main sport (optional)",
    skills: "Skills",
    interests: "Interests",
    goal: "Career goal",
    goalPh: "e.g. Work in a college athletic department",
    achievements: "Achievements: your proof (one per line)",
    achievementsPh: "Ran social media for my school's basketball team\nVolunteered at a city marathon\nWrote game recaps for the student paper",
    savePassport: "Save my Passport",
    found: "Found in your achievements",
    from: "from",
    saveFirstMatches: "Save your Passport to see the sports careers you fit.",
    tickSome: "Tick a few skills or interests, or add achievements, to see matches.",
    target: "Your target",
    strength: { strong: "Strong match", good: "Good match", possible: "Possible match" },
    youHave: "You have:",
    missing: "Missing:",
    nothingCore: "nothing from the core skills",
    makeTarget: "Make this my target",
    seeJobs: "See jobs for this role",
    plan: "Your plan",
    planDone: "{done} of {total} done",
    applyStep: "Apply to one {role} opening.",
    jobsFirst: "Save your Passport first so results can be checked against your proof.",
    proofFirst: "Save your Passport first.",
    proofLive: "Your proof link is live. Your email is never shown.",
    copy: "Copy my link",
    copied: "Copied ✓",
    linkOff: "Turn the link off",
    createLink: "Create my public proof link",
    linkError: "Couldn't change the public link. Try again.",
    starterInterns: ["Sports internships", "sports internships"],
    starterNear: ["Sports jobs near me", "sports jobs near me"],
    starterRole: "{role}: jobs",
    starterEntry: ["Entry-level sports jobs", "entry level sports jobs"],
    starterRemote: ["Remote sports marketing jobs", "remote sports marketing jobs"]
  },

  plan: {
    autoDone: "Done: your proof already shows this",
    fromProof: "Done by your proof: “{what}”",
    fromSkills: "Done: it's already in your skills",
    tick: "Mark done",
    untick: "Mark not done",
    whatDid: "What did you do? It becomes proof on your Passport.",
    whatDidPh: "e.g. Edited a highlight reel for my club's U16 team",
    addProof: "Add to my proof",
    saving: "Saving…",
    justTick: "Just tick it",
    addedProof: "Added to your proof ✓ Your matches and fit checks just got stronger.",
    stepDone: "Step done ✓",
    notFound: "That step wasn't found. Refresh the page.",
    saveError: "Couldn't save that step. Try again."
  },

  jobs: {"iApplied":"✓ I applied","appliedSaved":"Saved: your plan's apply step is ticked.",
    errors: {
      off: "Job listings aren't switched on yet. These searches open real listings for the same request:",
      keys: "The job service rejected our keys, so live listings are paused. These searches open real listings:",
      limit: "The job service's free daily limit is used up. Try again tomorrow, or use these searches:",
      down: "The job service isn't answering right now. Try again in a minute, or use these searches:"
    },
    noneMatched: "No sports postings matched that right now. Try fewer words, or search these sites:",
    found: "{n} found",
    posted: "posted {ago}",
    apply: "Apply ↗",
    proofBadge: "Proof",
    fitCheck: "Fit check",
    hideFit: "Hide fit check",
    via: "via {source}",
    fromListing: "From the listing:",
    realFrom: "Real postings from",
    realRest: "and the career pages of sports employers; each link opens the original. More:",
    boardsOnly: "Postings for {country} come from sports employers' own career pages and remote roles. More on:",
    showMore: "Show {n} more",
    placeholder: "Try “sports internships” or “ticket sales jobs in Chicago”",
    label: "What jobs are you looking for?",
    search: "Search",
    searching: "Searching…",
    pasteSummary: "Have a job posting already? Check your fit",
    pasteLabel: "Paste the job posting (requirements section is enough)",
    checking: "Checking…",
    checkFit: "Check my fit",
    proofFor: "You have proof for {proven} of {total} skills this job asks for.",
    pending: "Save your Passport and we'll check your fit for “{q}”.",
    pasteShort: "Paste the full job posting (at least a few sentences).",
    passportFirst: "Save your Sports Passport first.",
    noSkillsPasted: "No skills from our list were found in that posting. Try pasting the requirements section."
  },

  fit: {
    noSkills: "This posting's summary doesn't name skills we can check. Open it to read the full requirements.",
    proof: "proof:",
    claimed: "ticked, but no achievement shows it yet",
    closeGap: "Close the gap this week:",
    proveIt: "Prove it this week:",
    addToPlan: "Add to my plan",
    added: "Added to your plan ✓ Tick it when it's done and it becomes proof.",
    already: "Already in your plan",
    pickTarget: "Pick a target role in step 2 first; then gaps can go into your plan.",
    unknown: "Unknown skill.",
    planError: "Couldn't update your plan. Try again."
  },

  coach: {
    did: { go_passport: "Took you to your Passport", go_matches: "Took you to your matches", go_jobs: "Took you to jobs & internships", go_plan: "Took you to your plan", go_proof: "Took you to your proof link", search_jobs: "Searched real postings", start_tour: "Started the tour" },
    sections: { go_passport: "your Passport", go_matches: "your matches", go_plan: "your plan", go_proof: "your proof link", go_jobs: "jobs & internships" },
    title: "Ask your Career Coach",
    ask: "Ask questions",
    interview: "Interview practice",
    pickTargetFirst: "Pick a target role first",
    instant: "⚡ Instant answer: no AI needed",
    proofFrom: "Proof from your profile",
    thisWeek: "This week:",
    alreadyTarget: "(already your target role)",
    makeTargetRole: "Make this my target role",
    findOpenings: "Find openings:",
    unverified: "Check this: {nums} isn't in your profile, so Goldie can't back it up.",
    dropped: "{n} quote(s) removed because they weren't in your achievements.",
    thinking: "Goldie is thinking…",
    busy: "My AI brain is busy right now, but these still work instantly:",
    findInterns: "Find internships",
    findJobs: "Find jobs",
    takeTour: "Take the tour",
    goPlan: "Go to my plan",
    msgInterns: "Find sports internships",
    msgJobs: "Find sports jobs anywhere",
    yourAnswer: "Your answer",
    yourQuestion: "Your question",
    answerPh: "Answer like you would in the interview…",
    questionPh: "e.g. Which match fits me best, and why?",
    sending: "Sending…",
    send: "Send",
    count: "{n}/10 messages this visit",
    aiWrong: "AI can be wrong. Check advice before acting on it.",
    ready: "I'm ready. Ask me the first interview question.",
    typeFirst: "Type a question first.",
    limit: "That's the {n}-message limit for this visit. Refresh the page to start a new chat.",
    needsTarget: "Pick a target role under your matches first; interview practice uses it.",
    tourReply: "Let's go! Follow my bubble through the steps.",
    hereIs: "Here's {label}.",
    searchFail: "I couldn't reach the job sources just now. These searches open real postings:",
    nothingFor: "Nothing open for {q} right now, so here's everything in sports I can find.",
    hereOpen: "Here's what's open: {q}. Tap Fit check on any posting to see what you can already prove.",
    fuWhichFits: "Which of these fits me best?",
    fuAnywhere: "Find sports jobs anywhere",
    fuInterns: "Find sports internships",
    fuFullTime: "Find full-time sports jobs",
    fuPlan: "Take me to my plan",
    fuMatches: "Show my matches",
    fuFirst: "What should I do first on my plan?",
    fuTarget: "Which match should I pick as my target?",
    fuFill: "How do I fill in my Passport?",
    fuWhyBest: "Why is {role} my best match?",
    fuWhichCareer: "Which sports career fits me best?",
    fuFindInterns: "Find me sports internships"
  },

  ai: {
    noKey: "The AI writer isn't switched on yet (the Gemini key hasn't been added). Your profile and matches work without it.",
    limit: "The AI writer has hit its free daily limit. Try again later; your profile and matches still work.",
    slow: "The AI writer is taking too long right now. Try again in a minute.",
    error: "The AI writer isn't available right now. Try again later; your profile and matches still work.",
    empty: "Add a few achievements to your profile first, one per line, then try again.",
    coachLimit: "Goldie has used up today's free AI answers. Try again tomorrow; your Passport, matches and jobs still work.",
    coachSlow: "Goldie's AI is busy right now. Try again in a few seconds.",
    coachError: "Goldie isn't available right now. Try again in a minute; your profile and matches still work."
  },

  bullets: {
    title: "Resume bullets",
    writing: "Writing…",
    write: "Write my resume bullets",
    dropped: "{n} bullet(s) removed because they added numbers you didn't write.",
    note: "Written by AI from your own achievements only. Check every word before using it."
  },

  resume: {"noName":"We couldn't find your name: type it in the Name box.","linksFound":"Found {n} link(s) to your work: they'll be added to Prove when you save.",
    summary: "⚡ Paste or upload your resume to fill this in",
    upload: "📄 Upload resume (PDF, Word, .txt or photo)",
    photo: "📷 Take a photo of your resume",
    reading: "Reading your resume…",
    or: "or paste it",
    read: "Read {file}.",
    readAi: "Read {file} (read by AI).",
    unclear: "⚠️ Some words were hard to read, so check every line before you save.",
    blankedNumbers: "Numbers were hard to read, so they're left blank (___) instead of guessed: type them in.",
    label: "Your resume or LinkedIn About",
    placeholder: "Paste your resume or LinkedIn About section here",
    fill: "Fill my Passport",
    result: "Ticked {ticked} skills and interests and added {added} achievements. Check them below, then save.",
    nothing: "Nothing we recognise yet. Try pasting your experience section, one role or bullet per line."
  },

  proof: {
    title: "Turn something you did into proof",
    intro: "Tell me one thing you've done, even if it feels small.",
    question: "Question {n} of 3 · skip any you can't answer",
    preview: "Here's your proof line. Edit it if you like.",
    whatLabel: "What did you do?",
    whatPh: "e.g. Ran the scoreboard at home games",
    q: [["How many, or how often?", "e.g. 14 games over 2 seasons"], ["Who was it for, or where?", "e.g. Lincoln High varsity basketball"], ["What happened because of you?", "e.g. trained 2 new volunteers"]],
    forWho: " for {who}",
    lineLabel: "Your proof line",
    start: "Start",
    next: "Next",
    make: "Make my proof line",
    skip: "Skip",
    startOver: "Start over",
    tipNumber: "Tip: add a number if you can. Employers check numbers.",
    shows: "This shows: {skills}",
    add: "Add to my proof",
    saving: "Saving…",
    added: "Added to your proof ✓",
    already: "That line is already in your achievements.",
    addedForm: "Added below. Press Save my Passport to keep it."
  },

  goldie: {
    tour: [
      "This is your Sports Passport. Paste your resume or fill it in, and list what you've done under Achievements: one line each, with a number if you can.",
      "Your path: the sports careers you fit, with proof for each skill. Pick a target and your plan appears right inside it.",
      "Prove it: add files, links and references, or do a timed skill task for your target role.",
      "Your proof: one public link and honest resume bullets for every application.",
      "Real sports jobs and internships, from any country. Ask for what you want, then press Fit check on any posting.",
      "That's it! Tick plan steps as you go and they become proof. I'm always here in the corner."
    ],
    name: "Goldie",
    sub: "Your sports career guide",
    dialog: "Goldie, your guide",
    close: "Close Goldie",
    open: "Open Goldie, your guide",
    look: "Look",
    chooseLook: "Choose Goldie's look",
    skins: { gold: "Goldie", soccer: "Soccer", basketball: "Basketball", football: "Football", baseball: "Baseball", volleyball: "Volleyball" },
    tourBtn: "Give me the tour",
    proofBtn: "Turn something I did into proof",
    signedIn: "Welcome back! Your Passport, matches, jobs and plan are all on one page, and I can answer questions there.",
    openPassport: "Open my Passport →",
    hi: "Hi, I'm Goldie! I help anyone heading into the sports industry find careers they fit and prove it.",
    how: "How does it work?",
    howSteps: ["Fill in your Sports Passport: what you've done, one achievement per line.", "See your sports career matches and real jobs and internships, each with a fit check.", "Follow your plan and share one proof link with employers."],
    haveAccount: "Already have an account?",
    signIn: "Sign in",
    tourN: "Tour {n} of {total}",
    endTour: "End tour",
    back: "Back",
    next: "Next",
    askMe: "Ask me something",
    welcome: "Hi! I'm Goldie, your sports career guide. Want a 30-second tour?",
    welcomeName: "Hi {name}! I'm Goldie, your sports career guide. Want a 30-second tour?",
    notNow: "Not now",
    showAround: "Show me around",
    moved: "Here it is! Tap me when you need me again.",
    ok: "OK",
    hello: "Hi, I'm Goldie! New to sports careers? I'll show you around.",
    later: "Later",
    sayHi: "Say hi",
    cheer: "Proof #{n}!",
    cheerNew: "New proof!",
    cheerText: "Nice work. Your matches and fit checks just got stronger.",
    cheerTextName: "Nice work, {name}. Your matches and fit checks just got stronger.",
    news: "Welcome back! {count} new jobs for {role} since {since}.",
    newsName: "Welcome back, {name}! {count} new jobs for {role} since {since}.",
    newsProof: "You already have proof for {n} of them.",
    showMe: "Show me",
    heroHi: "Hi! I'm Goldie.",
    heroLabel: "Say hi to Goldie, your guide"
  },

  // Passport tabs and the proof a user attaches to achievements (no sign-off needed).
  tabs: {"needApply":"open a job, apply, then press \"I applied\"","needEmailLink":"save your Passport with your email, then turn on your public link","todo":"To finish this step: {what}","needName":"add your name (or where you are now) and save","needSkills":"tick at least one skill or interest and save","needProof":"add one file, link, reference or credential, or finish a skill task","needTarget":"pick a target career","needLink":"turn on your public link","savedProve":"Saved. Next: show your work here; your career paths are built from it.","nextMove":"Your next move","prove":"Prove","proveTitle":"Prove it","evidence":"Evidence","tasks":"Skill tasks","savedPath":"Saved. Here are the sports careers you fit: pick one as your target.","targetSet":"Target set. Your plan is below. Next: prove it with a task for this role.","targetGo":"Show tasks","next":"Next: {tab}","skills":"Skills","savedAchievements":"Saved. Your matches on the Path tab are updated.","savedProfile":"Saved. Next: list your achievements.","label":"Passport sections","progress":"{n} of {total} done","profile":"Profile","proof":"Achievements","portfolio":"Portfolio","path":"Path","jobs":"Jobs","share":"Share","proofTitle":"Your achievements","portfolioTitle":"Your portfolio","shareTitle":"Share your Passport","saved":"Saved. Next: add files or links to your portfolio.","saveNext":"Save and continue","saveAchievements":"Save achievements","goProfile":"Fill in your profile","shareTip":"Your portfolio is empty. You can still share, but files and links make your achievements easier to believe.","lead":{"prove":"Timed skill tasks and evidence: files, links and people who confirm your work.","profile":"Who you are, your sport, and the skills you bring.","proof":"What you've done, one line each. Add a number if you can; Goldie can help.","portfolio":"Upload files or add links that show your work: highlight videos, stats, certificates, designs, articles. You add them yourself; no one has to sign off.","path":"Sports careers you fit, and a plan for the one you pick.","jobs":"Real postings, with a fit check against your profile.","share":"One link employers can open, plus invites."}},
  evidence: {"fromResume":"Added {n} link(s) from your resume to your portfolio.","countsTitle":"How your work connects to careers","addTitle": "Add to your portfolio", "yours": "In your portfolio", "count": "{n} items · {files} of {max} files", "empty": "Nothing here yet. Add a file or a link that shows your work.", "kindLabel": "What are you adding?", "kind": {"file": "File", "link": "Link", "reference": "Reference", "credential": "Credential"}, "help": {"file": "A PDF, image or short video: a stats sheet, certificate, flyer you designed, highlight clip.", "link": "YouTube, Hudl, Instagram, an article, a Google Drive folder, your website.", "reference": "Someone who saw your work: a coach, supervisor, teacher or teammate. They don't need to approve anything, but after adding them you can ask them to confirm with one click."}, "f": {"file": "Choose a file", "url": "Link", "title": "Title", "description": "What it shows", "achievement": "Shows this achievement", "ref_name": "Their name", "ref_role": "Their role", "ref_org": "Organisation", "ref_relation": "How they know you", "ref_contact": "Email or phone", "cred_issuer": "Issued by", "cred_org": "Issuer's name", "cred_name": "Credential", "cred_id": "Credential number", "cred_url": "Link to your certificate or registry entry", "cred_file": "Certificate file (PDF or photo)"}, "ph": {"url": "https://…", "title": "e.g. 2025 season highlights", "description": "e.g. Every home game I ran the scoreboard for", "ref_name": "e.g. Jordan Smith", "ref_role": "e.g. Head Coach", "ref_org": "e.g. Dallas FC", "ref_relation": "e.g. My supervisor for 2 seasons", "ref_contact": "e.g. jordan@club.com", "cred_org": "e.g. US Soccer", "cred_name": "e.g. Certified Strength and Conditioning Specialist (CSCS)", "cred_id": "e.g. 2012345", "cred_url": "https://…"}, "noAchievement": "Not tied to one achievement", "optional": "optional", "showContact": "Show their contact details on my public link", "fileRules": "PDF, JPG, PNG, WEBP, GIF, MP4, MOV or WEBM · up to {mb} MB", "add": "Add to portfolio", "saving": "Saving…", "uploading": "Uploading…", "added": "Added to your portfolio.", "remove": "Remove from portfolio", "private": "private", "shows": "Shows:", "fileUnavailable": "File can't be opened right now.", "badLink": "That link doesn't look right. Paste the full web address.", "needName": "Add the person's name.", "needFile": "Choose a file first.", "fileType": "That type of file isn't supported. Use a PDF, image or short video.", "fileTooBig": "That file is over {mb} MB. Try a smaller one, or upload it to YouTube or Google Drive and add the link.", "full": "You've reached {n} portfolio items. Remove one to add another.", "filesFull": "You've uploaded {n} files. Remove one, or add a link instead.", "saveError": "Couldn't save that. Try again.", "uploadError": "The upload didn't work. Check your connection and try again.", "notReady": "The portfolio isn't switched on yet. The site owner needs to run one database step.", "publicTitle": "Portfolio", "publicCount": "{n} portfolio items", "publicNote": "Added by {name}. The Assist does not check these files, links or references; open them or contact the references yourself.", "issuer": {"boc": "BOC: athletic trainers (ATC)", "nsca": "NSCA: strength coaches and trainers (CSCS, NSCA-CPT…)", "other": "Another issuer"}, "needIssuer": "Choose who issued it, or type the issuer's name.", "needCred": "Add the credential's name.", "credNo": "No. {id}", "credLookup": "Employers can look this up on the issuer's public registry. Add your certificate link and we'll check your name is on it, or upload the certificate.", "credOther": "For other issuers, add your certificate link (we'll check your name is on it) or upload the certificate.", "credFileOpen": "Certificate"},

  confirm: {"ask":"Ask them to confirm","showLink":"Show the link again","waiting":"Waiting for their answer.","sendIt":"Send this to {ref} yourself. They open it, see what you wrote, and answer with one click. No account needed.","copyMessage":"Copy message","email":"Open in my email","subject":"Could you confirm I worked with you?","message":"Hi {ref}, I'm building a proof page for sports jobs and listed you as a reference. Could you confirm it's right? It takes one click: {url}","linkError":"Couldn't make the link. Try again in a minute.","confirmedBy":"Confirmed by {ref}","declinedBy":"{ref} said this isn't right. Only you can see this; you may want to remove it.","eyebrow":"Reference check","title":"Did you work with {owner}?","intro":"{owner} added you as a reference on their proof page on The Assist. Please check what they wrote about you.","you":"You:","relation":"How you know them:","achievement":"What you can vouch for:","note":"Their note:","commentLabel":"Anything you'd like to say about {owner}?","commentPh":"e.g. Ran our game-day scoreboard all season, always on time.","yes":"Yes, that's right","no":"That's not right","fine":"Your answer and comment appear on their public page only if you confirm. We don't ask for your email.","thanks":"Thank you. Your confirmation now shows on {owner}'s proof page.","thanksDeclined":"Thank you. We've told them it isn't right; nothing is shown publicly.","ownerError":"This is your own reference. Send the link to them so they can answer.","error":"Something went wrong. Please try again."},
  work: {"title":"Where you can work","canLabel":"Countries where I can already work","wantLabel":"Countries I'd like to work in","add":"Add a country…","remove":"Remove {country}","max":"You've added {n} countries, the most allowed.","jobsNone":"Tip: tell employers where you can already work.","addInProfile":"Add it in your Profile","jobsOutside":"You haven't listed {country} as a country where you can already work. Check each employer's requirements; The Assist doesn't advise on visas or work permits.","searchIn":"Jobs in {country}","publicCan":"Can work in:","publicStated":"as stated by {name}","publicWant":"Would like to work in:"},
  employers: {"metaTitle":"For employers · The Assist","eyebrow":"For employers","title":"Hire people who can","titleGold":"prove it.","sub":"Every candidate on The Assist has a proof page: the files and links behind their experience, and any references who have confirmed it. Post a role you already have on LinkedIn, Indeed or TeamWork Online, and candidates apply there with their proof.","cta":"Post a role","seeTitle":"What you see on a candidate's proof page","see":[["Their evidence","Highlight videos, stats, certificates, designs and articles: the work itself, not just a resume line."],["Confirmed references","Supervisors and coaches who confirmed the work, with their name, role and comment."],["Where they can work","Countries the candidate says they can already work in. We don't handle visas."]],"howTitle":"How posting works","how":["Paste the link to a role you've already posted on LinkedIn, Indeed, TeamWork Online or your careers page.","We check it and publish it in candidates' Jobs tab, usually within 2 working days.","Candidates apply where you posted it, as usual, with their proof link included."],"price":"Free during early access. No account needed. Employers will pay later to search and contact candidates with proof.","formTitle":"Post a role","company":"Company or organisation","roleTitle":"Role title","rolePh":"Ticketing coordinator","link":"Link to the posting","linkHint":"LinkedIn, Indeed, TeamWork Online or your own careers page.","country":"Country","anyCountry":"Any or remote","name":"Your name","email":"Work email","wantsProof":"Ask candidates to include their proof link","submit":"Post this role","privacy":"Your name and email are only used to contact you about this role. They're never shown to candidates.","thanks":"Thanks. We'll check the link and publish the role, usually within 2 working days.","missing":"Fill in the company, role title and your name.","badEmail":"That email doesn't look right.","badLink":"That link doesn't look right. Paste the full web address of the posting.","notOn":"Posting roles isn't switched on yet. Try again soon.","liveTitle":"Roles on The Assist now ({n})"},
  postedRoles: {"title":"Posted by employers on The Assist","sub":"These employers asked for proof. Apply where they posted the role, and include your proof link.","includeLink":"Your proof link:","copyLink":"Copy my proof link","noLink":"Turn on your proof link first, so you can include it.","turnOn":"Go to Share","applyOn":{"linkedin":"Apply on LinkedIn","indeed":"Apply on Indeed","teamwork":"Apply on TeamWork Online","other":"Apply on their site"}},
  stories: {"metaTitle": "Stories · The Assist", "eyebrow": "Stories", "title": "How they", "titleGold": "got in.", "sub": "Real paths into sports, step by step, from the people who took them. Work backwards from what actually worked.", "share": "Share how you got in", "field": "Field", "country": "Country", "allFields": "All fields", "allCountries": "All countries", "filter": "Show stories", "summaryTitle": "Paths into {field}", "summaryRow": "{n} of {total} included: {kind}", "summaryVouched": "{n} of {total} say someone vouched for them.", "summaryWait": "A summary appears once this field has at least {n} stories, so one person's path isn't shown as a pattern.", "empty": "No stories yet. The first ones are being collected from people working in sports.", "noneMatch": "No stories match these filters yet.", "beFirst": "Work in sports? Share how you got in.", "more": "+ {n} more steps", "read": "Read the full story →", "back": "← All stories", "storyTitle": "How {name} got in · The Assist", "seeProof": "See {name}'s proof page", "pathTitle": "The path", "helpedTitle": "What helped most", "vouchedYes": "Someone vouched for them along the way.", "vouchedNo": "Nobody vouched for them: they got in without a referral.", "adviceTitle": "What {name} would tell you", "payShown": "First paid sports job: {range} (as shared by the author)", "askTitle": "Want feedback on your proof from {name}?", "askText": "We're testing paid feedback from people who've done it. Join the list and we'll let you know if it opens. Nothing is charged, and {name} isn't contacted.", "askEmail": "Email, if you want to hear when it opens", "askBtn": "Join the waitlist", "askThanks": "You're on the list. Thanks: this tells us whether to build it.", "disclaimer": "Stories are written and published by their authors. The Assist doesn't verify every detail.", "formMeta": "Share your story · The Assist", "formTitle": "Share how you got in", "formSub": "Your real path, step by step: classes, unpaid work, internships, who helped. You choose when to publish it.", "signInFirst": "Sign in to share your story.", "saveFirst": "Save your Passport with an email first, so your story stays yours.", "goSignIn": "Sign in", "goSave": "Save my Passport", "name": "Name to show", "namePh": "First name or initials", "role": "Your role now", "rolePh": "Play-by-play broadcaster", "stepsTitle": "Your path", "stepsHint": "One line per step, oldest first. Leave rows empty if you don't need them.", "stepKind": "Step {n} type", "stepYear": "Step {n} year", "stepText": "Step {n}", "year": "Year", "stepPh": "Took TV and radio classes in high school", "helped": "What helped most?", "vouched": "Did someone vouch for you or refer you?", "advice": "What would you tell someone starting now?", "payLabel": "First paid sports job, roughly (US$ a year)", "linkProof": "Link my proof page (only if my public link is on)", "skip": "Prefer not to say", "yes": "Yes", "no": "No", "delete": "Delete my story", "privacy": "We show your name, role, path and answers. Never your email.", "deleted": "Your story was deleted.", "missing": "Add the name to show and your role.", "needStep": "Add at least one step.", "notOn": "Stories aren't switched on yet. Try again soon.", "status": {"pending": "Draft: only you can see it.", "approved": "Published on Stories.", "rejected": "Hidden by The Assist. Contact us if you think this is a mistake."}, "fields": {"broadcasting": "Broadcasting", "media": "Media and content", "operations": "Operations and events", "marketing": "Marketing", "sales": "Sales and ticketing", "coaching": "Coaching", "analytics": "Analytics", "business": "Business and admin", "other": "Other"}, "kinds": {"school": "School or class", "unpaid": "Unpaid work", "internship": "Internship", "referral": "Referral", "applied": "Applied", "paid": "Paid job", "other": "Other"}, "pay": {"under20": "under $20K", "20to30": "$20K–30K", "30to45": "$30K–45K", "45to60": "$45K–60K", "over60": "over $60K"}, "cardTitle": "Work in sports? Share how you got in", "cardText": "Your path helps someone a step behind you. Takes about 5 minutes.", "cardBtn": "Share my story", "publish": "Publish my story", "saveDraft": "Save as draft", "published": "Published. It's live on Stories.", "seeIt": "See it →", "drafted": "Draft saved. Only you can see it until you publish.", "all": "All", "readStory": "Read {name}'s story →", "stepsCount": "{n} steps", "turningCount": "Turning points: {n}", "turningTitle": "Turning points", "turningSub": "The moments someone opened a door.", "fullPath": "{name}'s full path"},
  public: {
    title: "Sports Profile",
    metaTitle: "{name} · The Assist Sports Passport",
    metaProofs: "{n} skills backed by proof",
    metaSee: "See the evidence.",
    badge: "The Assist Sports Profile",
    goal: "Goal:",
    skillsTitle: "Skills and interests",
    evidence: "evidence:",
    achievements: "Achievements",
    workingToward: "Working toward:",
    planDone: "{done} of {total} plan steps done",
    footnote: "Self-reported by the profile owner; achievements are in their own words. Last updated {date}."
  },

  // Career data shown on screen. The keys match lib/careers.js; the saved values stay in English.
  skills: {
    "video editing": "Video Editing", "writing": "Writing", "coaching": "Coaching", "data & analytics": "Data & Analytics", "social media": "Social Media",
    "playing experience": "Playing Experience", "event management": "Event Management", "marketing & sales": "Marketing & Sales",
    "photography / design": "Photography / Design", "broadcasting / on-camera": "Broadcasting / On-Camera"
  },
  interests: {
    "content creation": "Digital Content", "coaching & player development": "Player Development", "scouting & analytics": "Scouting & Performance Insight",
    "journalism & broadcasting": "Sports Journalism", "marketing & sponsorship": "Sponsorship & Partnerships", "event operations": "Game-Day Operations",
    "front office / team ops": "Front Office", "personal brand building": "Personal Brand"
  },
  paths: [
    { name: "Sports Content Creator", nextStep: "Post one piece of game content a week and add it to your achievements." },
    { name: "Team Video / Media Analyst", nextStep: "Offer to cut film for a local club or college team to build a reel." },
    { name: "Sports Journalist / Broadcaster", nextStep: "Start a match-report or postgame recap series in your own voice." },
    { name: "Youth or Club Coach", nextStep: "Volunteer as an assistant coach with a local youth or club team." },
    { name: "Scouting / Analytics", nextStep: "Start logging your own scouting notes or stats on games you watch." },
    { name: "Marketing & Sponsorship", nextStep: "Study how a team or athlete you follow runs their sponsor content." },
    { name: "Event Operations", nextStep: "Volunteer to help run a local tournament or club event." },
    { name: "Front Office / Team Operations", nextStep: "Look for internship or part-time roles with local clubs or franchises." }
  ],
  gapSteps: {
    "video editing": "Cut a 60-second highlight clip from one game (any level) and save the link.",
    "writing": "Write a 300-word recap of one game you watched and publish it (blog, LinkedIn or student paper).",
    "coaching": "Help run one practice for a youth or club team and note the drill you led and how many players.",
    "data & analytics": "Track 3 stats for one full game in a spreadsheet and write 3 sentences on what they show.",
    "social media": "Make 3 posts for a local team or club (ask first) and note the views or likes.",
    "playing experience": "Play in one rec, intramural or pickup league game and note the team and level.",
    "event management": "Volunteer for one shift at a local game, race or tournament and note how many people came.",
    "marketing & sales": "Sell tickets or sponsorships for one campus or club event and record how many you sold.",
    "photography / design": "Shoot or design 5 images for one game or event and put them in a shareable folder.",
    "broadcasting / on-camera": "Record a 2-minute game preview or 5 minutes of play-by-play and upload it."
  },
  upload: {
    empty: "That file looks empty. Try another one.",
    big: "That file is over 4 MB. Try a smaller file or a Word file.",
    type: "Use a PDF, Word (.docx), text (.txt) or a photo (JPG, PNG, WebP, HEIC). Old .doc files: save as .docx first.",
    unreadable: "Couldn't read a resume in that file. If it's a photo, retake it in good light with the page flat, or paste the text instead.",
    noKey: "PDF reading isn't switched on yet. Upload a Word file or paste the text instead.",
    limit: "The AI has used up today's free PDF reads. Upload a Word file or paste the text instead.",
    slow: "Reading that PDF took too long. Try again, or paste the text instead.",
    error: "Couldn't read that PDF right now. Try again, or paste the text instead.",
    outOfAnswers: "You've used this month's free AI answers, so PDFs can't be read right now. Upload a Word file or paste the text (both free)."
  },

  billing: {
    aiAnswers: "AI answers:",
    unlimitedPro: "unlimited (Pro)",
    unlimitedProgram: "unlimited with {name}",
    freeLeft: "{left} of {n} free left this month",
    bought: "{n} bought",
    alwaysFree: "Job search, fit checks and Goldie's instant answers are always free.",
    getMore: "Get more",
    leaveProgram: "Leave program",
    haveCode: "Have a join code from your school or club?",
    codePlaceholder: "e.g. K7M2QX",
    codeLabel: "Program join code",
    join: "Join",
    directorSees: "Your program director sees totals only, never your name, Passport or chats.",
    seePlans: "See plans",
    stayFree: "Job searches and instant answers stay free.",
    outOfAnswers: "You've used your {n} free AI answers this month. They reset on the 1st. Your portfolio, proof link, job search and fit checks keep working.",
    saveFirst: "Save your Passport with your email first (top of your Passport page), so your purchase stays with your account.",
    notOn: "Payments aren't switched on yet.",
    alreadyPro: "You already have Pro.",
    checkoutError: "Couldn't open the payment page. Try again in a minute.",
    noSub: "No Pro subscription found.",
    stripeError: "Couldn't reach Stripe. Try again in a minute.",
    renews: "Pro will renew as normal.",
    cancelled: "Pro is cancelled. You keep it until the end of the month you paid for.",
    programsOff: "Programs aren't switched on yet.",
    codeNotFound: "That code wasn't found. Check it with your program director.",
    programEnded: "{name}'s access has ended. Ask your program director.",
    programFull: "{name} is full ({n} seats). Ask your program director.",
    joinError: "Couldn't join right now. Try again.",
    joined: "You joined {name}: unlimited AI answers while the program is active.",
    left: "You left the program.",
    pilotGuest: "Save your account with your email first (on your Passport page), then come back.",
    pilotName: "Enter your program's name.",
    pilotError: "Couldn't start the pilot. Try again.",
    requestMissing: "Add your name, a work email and your school or club.",
    requestsOff: "Requests aren't switched on yet. Email us instead.",
    requestError: "Couldn't send that. Try again."
  },

  pricing: {
    metaTitle: "Pricing · The Assist",
    metaDescription: "Free for candidates. Employers pay to reach candidates with proof (free during early access).",
    eyebrow: "Pricing",
    title: "Free for candidates.",
    titleGold: "Employers pay.",
    sub: "Your Passport, portfolio, confirmed references, proof link, job search and fit checks are free, always.",
    canceled: "Payment cancelled. Nothing was charged.",
    yourPlan: "Your plan",
    proLine: "Pro: unlimited AI answers",
    renewsOn: "renews {date}",
    cancelledUntil: "until {date} (cancelled)",
    programLine: "{name}: unlimited AI answers until {date}",
    freeLine: "Free: {left} of {n} AI answers left this month",
    packLine: "{n} bought answers left",
    keepPro: "Keep Pro (renew)",
    cancelPro: "Cancel Pro",
    freeName: "Free",
    freeItems: ["{n} AI answers a month (Goldie, resume bullets, PDF reads)", "Unlimited job search and fit checks", "Sports Passport, matches, plan and proof link"],
    openPassport: "Open my Passport",
    startFree: "Start free",
    packName: "Answer pack",
    oneTime: "one time",
    packItems: ["25 more AI answers", "No monthly reset: they last until you use them up", "Used after your free answers run out"],
    buyPack: "Buy 25 answers",
    mostAi: "Most AI",
    proName: "Pro",
    perMonth: "a month",
    proItems: ["Unlimited AI answers", "Interview practice as often as you like", "Cancel any time; keep Pro to the end of the month"],
    goPro: "Go Pro",
    havePro: "You have Pro",
    startFreeNote: "Start free (no account needed), then save your Passport with your email to buy.",
    guestNote: "You're using a guest Passport. Save it with your email first, so purchases stay with your account.",
    guestLink: "Save it now",
    schoolsTitle: "For schools, clubs and programs",
    fromPrice: "From $1,500",
    perYear: "a year per program",
    schoolItems: [
      ["Unlimited AI for every student", "with one join code"],
      ["Director dashboard:", "how many students saved a Passport, chose a target, finished plan steps and shared proof"],
      ["Outcomes report", "for accreditation and program reviews (totals only; never students' names or answers)"],
      ["Invoiced to the school:", "no student pays anything"]
    ],
    startPilot: "Start a free 30-day pilot",
    pilotNote: "30 seats, set up in a minute.",
    requestTitle: "Request a pilot or a quote",
    thanks: "Thanks! We'll email you within 2 working days.",
    name: "Your name",
    email: "Work email",
    org: "School, club or program",
    role: "Your role",
    rolePlaceholder: "Program director",
    students: "About how many students?",
    message: "Anything we should know? (optional)",
    request: "Request a pilot",
    codeTitle: "Have a join code from your program?",
    startPassport: "Start your Passport, then enter the code there.",
    employerBadge: "Early access",
    employerName: "Employers",
    employerPrice: "Free for now",
    employerItems: ["Post a role you already have on LinkedIn, Indeed or TeamWork Online","Candidates apply with a proof page: files, links and confirmed references","See where each candidate can already work"],
    employerCta: "Post a role"
  },

  program: {
    metaTitle: "Program dashboard · The Assist",
    eyebrow: "For schools, clubs and programs",
    title: "Start a",
    titleGold: "free 30-day pilot",
    sub: "Your students get unlimited AI answers with one join code. You see how they're building proof: totals only, never their names or answers.",
    guest: "You're in guest mode. Save your account with your email first, then come back here to start a pilot.",
    guestLink: "Go to my Passport",
    nameLabel: "Program name",
    namePlaceholder: "e.g. Sport Management, Class of 2027",
    start: "Start my pilot (30 seats, 30 days)",
    startNote: "Free, no card. After the pilot, programs are licensed from $1,500 a year and invoiced to the school.",
    details: "Details",
    pilot: "Free pilot",
    licence: "Licence",
    dashboard: "Program dashboard",
    activeUntil: "Active until {date}",
    ended: "Ended {date}. Request a licence to switch it back on.",
    seats: "{used} of {seats} seats used",
    started: "Your pilot is live. Share the join code with your students.",
    joinCode: "Join code",
    howToJoin: "Students: open The Assist, start a Passport, then enter this code under “AI answers” on their Passport page.",
    copyInvite: "Copy invite for students",
    invite: "Join our program on The Assist: go to {url}, start your free Sports Passport, then enter code {code} for unlimited AI answers.",
    outcomes: "Outcomes",
    none: "No students yet. Share the join code; numbers appear here as they build their Passports.",
    statStudents: "students joined",
    statPassports: "saved a Passport ({n})",
    statProof: "wrote at least one achievement",
    statLines: "achievement lines in total",
    statTargets: "chose a target career",
    statSteps: "plan steps completed",
    statActive: "finished at least one plan step",
    statLinks: "shared a public proof link",
    targetCareers: "Target careers",
    totalsNote: "Totals only. Target careers appear once 5 or more students have joined, so no one can be singled out. Counted live from students' saved data."
  },

  paid: {
    metaTitle: "Payment · The Assist",
    title: "Payment",
    thanks: "Thank you",
    failed: "We couldn't confirm that payment. If you were charged, contact us and we'll fix it.",
    pack: "Done: 25 AI answers were added to your account. They don't expire.",
    pro: "Done: you're on Pro. Unlimited AI answers until you cancel.",
    back: "Back to my Sports Passport →",
    seePlan: "See your plan"
  },

  tailor: {
    retry: "Try again",
    button: "✨ Tailor my resume & cover letter",
    short: "✨ Tailor",
    offer: "Resume bullets and a cover letter for this job, from your own achievements. Uses 1 AI answer.",
    working: "Tailoring…",
    wait: "Reading the posting and matching it to your achievements…",
    matched: "You can show:",
    gaps: "Not shown yet (left out, never invented):",
    bullets: "Resume bullets for this job",
    copyBullets: "Copy bullets",
    letter: "Cover letter (edit it before you send it)",
    copyLetter: "Copy letter",
    unverified: "Check this: {nums} isn't in your profile or the posting.",
    note: "Written by AI only from your own achievements and the posting. Read every word and make it sound like you before you send it."
  },

  share: {
    share: "Share…",
    email: "Email",
    copyLink: "Copy link",
    proofText: "See what I can prove for a sports career, all in one link:",
    inviteText: "I'm building my sports career proof on The Assist. Join with my link and we both get 5 extra AI answers:",
    jobText: "Saw this sports job and thought of you: {title} at {company}"
  },

  invite: {
    title: "Invite friends, both get AI answers",
    text: "Share your link. When a friend saves their Sports Passport with an achievement, you both get {n} extra AI answers.",
    copy: "Copy invite link",
    count: "{n} friends joined.",
    none: "No friends joined yet.",
    cap: "(Up to 10 friends earn you answers.)",
    welcome: "Welcome! You and the friend who invited you each got {n} extra AI answers."
  },

  careers: {
    eyebrow: "Sports career guide",
    indexTitle: "Sports career paths: skills, first steps and live jobs · The Assist",
    indexDescription: "Eight sports career paths, the skills employers look for, how to show each skill this week, and real open jobs.",
    indexH1: "Find your path in",
    indexH1Gold: "sports.",
    indexSub: "Eight ways into the sports industry, the skills each one needs, and real jobs open right now. Free, no account needed.",
    read: "Read the guide",
    metaTitle: "{role}: skills, first steps and live jobs · The Assist",
    metaDescription: "Skills employers look for in {role}, how to show each one this week, and real open jobs right now.",
    intro: "{role}: what it takes, the skills employers look for, how to show each one this week, and real jobs open now.",
    skillsTitle: "Skills employers look for",
    showIt: "Show it this week:",
    goodFit: "Good fit if you're into:",
    firstStep: "Your first step",
    jobsTitle: "Open jobs right now · {place}",
    jobsCount: "{n} found across sports employers' boards and job sites",
    noJobs: "No matching postings right now. Try the job search for other words.",
    jobsNote: "Real postings from Adzuna and sports employers' career pages; each link opens the original.",
    ctaTitle: "Ready for {role}? Prove it.",
    ctaText: "Build a free Sports Passport: your achievements become proof, matched to real jobs.",
    cta: "Build my free Sports Passport →",
    others: "Other paths:"
  },

  roles: {
    "Student": "Student", "Player": "Player", "Former player": "Former player", "Coach": "Coach", "Content creator": "Content creator",
    "Fan": "Fan", "Career changer": "Career changer", "Already work in sports": "Already work in sports", "Other": "Other"
  },
  sports: {
    "American football": "American football", "Basketball": "Basketball", "Baseball": "Baseball", "Soccer": "Soccer", "Hockey": "Hockey",
    "Volleyball": "Volleyball", "Esports": "Esports", "Several sports": "Several sports", "Other": "Other"
  },
  trust: {"needEmail": "Save your Passport with an email and confirm it before turning on your public link. This stops throwaway fake profiles.", "needEmailShort": "save your email first", "linkError": "Couldn't do that. Try again in a minute.", "linkUnavailable": "Link checks aren't switched on yet.", "linkUnreachable": "We couldn't open that page. Check that it's public, then try again.", "linkMissing": "We opened the page but didn't find {code}. Paste it into the page (description, bio or post), save it, then check again.", "proveLink": "Prove this link is mine", "pasteCode": "Paste this code into the page you linked to (a video description, your bio or a post), save it, then check:", "checkNow": "Check now", "checking": "Checking…", "removeAfter": "Once it shows as verified, you can remove the code.", "addedBy": "Added by {name}, not checked", "addedByYou": "Added by you, not checked", "linkVerified": "Link verified as {name}'s", "linkVerifiedYou": "Link verified as yours", "namedBy": "Named by {name}, not confirmed yet", "workEmail": "✓ Confirmed from a work email (@{domain})", "personalEmail": "✓ Confirmed from a personal email", "emailNotChecked": "✓ Confirmed (before email checks)", "legendTitle": "How to read this page", "legendAdded": "Added by: put here by the owner, not checked by The Assist", "legendLink": "Link verified: proven to be the owner's own page", "legendConfirmed": "Confirmed from a work account: someone at that organisation signed in and confirmed it", "badgeEmail": "Email confirmed", "badgeEmailMissing": "Confirm your email (save your Passport)", "badgeSchool": "School email ({domain})", "badgeLinkedin": "LinkedIn connected", "schoolTip": "Sign up with a school email (.edu) to show a school badge", "connectLinkedin": "Connect LinkedIn", "linkedinOff": "Connecting LinkedIn isn't available yet.", "cardTitle": "Show employers who you are", "cardSub": "These badges appear on your public proof page.", "postedFrom": "Posted from a work email (@{domain})", "employerWorkEmail": "Please use your work email (not Gmail, Outlook or similar), so candidates know the role is real.", "emailFirst": "Sign in with Google first.", "linkExpired": "Sign-in didn't finish. Try again.", "limit": "You've confirmed 20 claims today. Try again tomorrow.", "answeringAs": "Answering as {email}", "workEmailShort": "work email (@{domain})", "personalEmailShort": "personal email", "fine": "Your answer and comment appear on their public page only if you confirm. Only your email's domain is shown, never the full address. You can withdraw it later.", "notYou": "Not you? Sign out", "withdraw": "Withdraw my confirmation", "withdrawn": "Your confirmation was withdrawn.", "sendIt": "Send this to {ref} yourself. They sign in with their work Google account (not Gmail) in one step, then answer.", "message": "Hi {ref}, I'm building a proof page for sports jobs and listed you as a reference. Could you confirm it's right? It takes a minute: {url}", "report": {"profile": "Report this page", "role": "Report this role", "story": "Report this story", "why": "What's wrong?", "choose": "Choose a reason", "fake": "Looks fake", "scam": "Scam or asks for money", "notTheirs": "Not their work", "other": "Something else", "details": "Details", "send": "Send report", "private": "Reports are private. We review every one.", "thanks": "Thanks. We'll review it."}, "signInGoogle": "Continue with Google", "signInMicrosoft": "Continue with Microsoft", "signInWhy": "Sign in with your work Google account (for example @club.com). It proves you're really at that organisation. Personal accounts like Gmail can't confirm. Only your email's domain is shown, never the full address.", "signInError": "Couldn't start sign-in. Try again in a minute.", "personalRefused": "Please sign in with your work account (for example @club.com). Personal accounts like Gmail or Outlook can't confirm claims, so every confirmation employers see is from someone at that organisation.", "linkNudge": "Not checked yet. Prove this link is yours so employers can trust it.", "nameNudge": "Is this an official page with your name on it (a team staff list, media guide, broadcast credits, an article byline)?", "checkName": "Check my name on this page", "nameFound": "Name found on {domain} · checked {date}", "nameFoundYou": "Your name was found on {domain} · checked {date}", "nameMissing": "We couldn't see \"{name}\" on this page. That doesn't mean it isn't there: some sites load names in a way we can't read. Ask a reference to confirm it instead.", "nameNeedFull": "Add your full name (first and last) to your Passport first, so we know what to look for.", "nameSelfHost": "This check is for official pages you don't control. On your own profile, blog or channel, use \"Prove this link is mine\" instead.", "nameLimit": "You've used today's 10 name checks. Try again tomorrow.", "legendName": "Name found: The Assist found the owner's full name on that website (shown) on that date. It checks the name, not identity.", "credCheck": "Not checked by The Assist ·", "credCheckYou": "Not checked by The Assist · employers can", "credLookup": "look it up on the {issuer} registry", "legendCred": "Credential: added by the owner. The Assist doesn't check it; the link takes you to the issuer's own registry to look it up.", "credFile": "Uploaded by {name}, not checked", "credFileYou": "Uploaded by you, not checked"},
  prove: {"recommended": "Recommended for you", "moreCats": "More categories", "allCats": "All categories", "title": "Prove a skill", "intro": "Timed tasks like the ones employers set. Employers see your work, not a score.", "howTitle": "How it works", "rule1": "The timer starts when you press Start and keeps running if you leave. Pasting is turned off: type your answer here.", "rule2": "Up to {n} attempts per task. You choose which ones employers see.", "rule3": "Goldie gives you private feedback on each attempt. Only you see it.", "filter": "Show tasks for", "forMatches": "My career matches", "allPaths": "All career paths", "meta": "{min} min · {from}–{to} words", "attempts": "{n} of {max} attempts used", "open": "Open task", "retry": "Try again", "deliver": "Hand in:", "goodLooks": "What a good answer covers", "startWarn": "When you press Start, a {min}-minute timer begins and can't be paused.", "start": "Start the timer", "starting": "Starting…", "back": "Back to tasks", "left": "{time} left", "overBy": "Over time by {time}. You can still submit.", "answer": "Your answer", "noPaste": "Pasting is turned off for timed tasks. Please type your answer.", "words": "{n} words (aim for {from}–{to})", "submit": "Submit answer", "checking": "Submitting and checking…", "done": "Submitted in {time} of {limit} minutes.", "doneOver": "Submitted in {time}, over the {limit}-minute limit. It will be labelled \"over time\".", "noFeedback": "Your answer is saved. Feedback isn't available right now.", "showHint": "Want employers to see it? Use \"Show on my proof page\" under the task.", "privateNote": "Private feedback from Goldie. Employers never see this.", "met": {"yes": "Covered", "partly": "Partly", "no": "Missing"}, "errorsTitle": "Facts that don't match the task data", "strengths": "What worked", "improve": "To improve", "attemptN": "Attempt {n}", "timeLabel": "{time} of {limit} min", "overLabel": "{time}, over the {limit}-min limit", "isPublic": "On your proof page", "isPrivate": "Private", "show": "Show on my proof page", "hide": "Hide from my proof page", "yourAnswer": "Your answer", "feedback": "Goldie's feedback", "error": "Something went wrong. Try again in a minute.", "notReady": "Timed tasks aren't switched on yet. The site owner needs to run one database step.", "noAttempts": "You've used all {n} attempts for this task.", "tooShort": "Your answer is too short to submit.", "dayLimit": "You've submitted {n} tasks today. Try again tomorrow.", "publicTitle": "Work samples", "publicNote": "Timed tasks {name} completed inside The Assist, with pasting turned off. The Assist doesn't score them: read the work and judge it yourself.", "publicTimed": "Timed in The Assist · {time} of {limit} min · attempt {n}", "publicOver": "Timed in The Assist · {time}, over the {limit}-min limit · attempt {n}", "theTask": "The task", "theirAnswer": "Their answer", "legend": "Timed in The Assist: a work sample done inside the app, with a time limit and pasting turned off"},
  level: {"label": "Your level", "entry": "Entry", "experienced": "Experienced", "executive": "Executive", "hint": "Entry: breaking in (0–2 years). Experienced: 3–7 years or a manager role. Executive: Director, VP or C-level. Upload your resume and we suggest one.", "change": "You can change it before saving.", "yours": "your level", "setHint": "Set your level on the Profile tab (or upload your resume there) to see the right tasks first.", "soon": "Experienced-level tasks are coming soon. Try Entry or Executive for now.", "about": {"entry": "Entry tasks: 20–45 minutes, the kind of work you'd do in your first sports job.", "experienced": "Experienced tasks: 35–45 minutes, manager-level work: budgets, staff, targets and trade-offs. For people with 3–7 years or a manager role.", "executive": "Executive tasks: 45–60 minutes, board-level decisions with budgets, trade-offs and risks. Built for Director, VP and C-level roles."}, "why": {"title": "Your resume suggests {level} (title: {title}).", "titleYears": "Your resume suggests {level} ({title}, about {years} years of work).", "years": "Your resume suggests {level} (about {years} years of work).", "none": "Your resume suggests {level} (no senior titles or long work history found)."}}
};
// AI credits (5 Dec 2026): replaces the "AI answers" wording; prices in lib/billing.js, costs in lib/credit-costs.js.
Object.assign(en.billing, {"aiAnswers": "AI credits:", "freeLeft": "{left} of {n} free left this month", "proLeft": "{n} Pro credits left", "bought": "{n} bought", "outOfAnswers": "You've used your {n} free AI credits this month. They reset on the 1st, or get more now. Your portfolio, proof link, job search and fit checks keep working.", "notEnough": "This needs {n} AI credits and you don't have enough left.", "noCreditsFeedback": "Your answer is saved. Feedback needs {n} AI credits and you don't have enough left.", "cost": "{n} cr", "getMore": "Get more credits", "seePlans": "Get more credits", "unlimitedProgram": "unlimited with {name}"});
Object.assign(en.upload, {"outOfAnswers": "You're out of AI credits, so PDFs and photos can't be read right now. Upload a Word file or paste the text (both free), or get more credits."});
Object.assign(en.pricing, {"metaDescription": "Proof is free. AI help uses credits: 20 free every month, more from $8.", "title": "Proof is free.", "titleGold": "Extra AI is paid.", "sub": "Your Passport, portfolio, references, proof link, job search and fit checks are free, always. AI help uses credits, priced by what it costs to run: 20 free every month.", "proLine": "Pro: {left} of {n} AI credits left this month", "programLine": "{name}: unlimited AI until {date}", "freeLine": "Free: {left} of {n} AI credits left this month", "packLine": "{n} bought credits left", "freeItems": ["{n} AI credits every month", "Unlimited job search and fit checks", "Sports Passport, matches, plan and proof link"], "packName": "Credit pack", "packItems": ["{n} AI credits", "No monthly reset: they last until you use them up", "Used after your free credits run out"], "buyPack": "Buy {n} credits", "proItems": ["{n} AI credits every month", "Enough for Goldie every day and every skill task", "Cancel any time; keep Pro to the end of the month"], "costTitle": "What uses credits", "cost": {"coach": "A Goldie AI answer", "resumeRead": "Reading a PDF or photo resume", "bullets": "Resume bullets", "tailor": "Tailored application for one job (bullets + cover letter)", "skillEntry": "Feedback on an Entry skill task", "skillExperienced": "Feedback on an Experienced skill task", "skillExecutive": "Feedback on an Executive skill task", "free": "Job search, fit checks, matches, plans, Goldie's instant answers, Word and text resumes", "freeLabel": "Free"}});
// Passport stamps (5 Dec 2026).
Object.assign(en.tabs, {"stamped": "Stamped", "stampsLabel": "Passport stamps", "more": "More", "credits": "{n} AI credits left", "doneSkills": "{n} skills and interests", "doneProve": "{n} pieces of proof", "doneShare": "Your public link is live.", "doneJobs": "You've applied. Keep going: every application can become proof.", "editProfile": "Edit your profile"});
// Pro at $35 (8 Dec 2026; was $30 from 5 Dec): recruiter check and proof link views.
Object.assign(en, {recruiter: {"title": "Recruiter check", "pro": "Pro", "lead": "Before the employer reads it: an AI recruiter at your level reads your application above (as you edited it) and says what a first screen would.", "button": "Run the recruiter check", "again": "Check again", "working": "Reading like a recruiter…", "proOnly": "The recruiter check is part of Pro.", "who": "Read by: a {level}, {where}, {kind} read", "level": {"entry": "junior recruiter or coordinator", "experienced": "mid-level recruiter", "executive": "senior or executive recruiter"}, "agency": "agency", "inhouse": "in-house", "specialist": "specialist", "generalist": "generalist", "keep": {"yes": "Would keep reading.", "maybe": "Might keep reading.", "no": "Would probably stop here."}, "status": {"proven": "Proven", "claimed": "Claimed", "missing": "Missing"}, "fixes": "Fix first", "skip": "Phrases a recruiter would skip", "unsupported": "Not backed by your achievements", "questions": "Questions they'd ask you", "note": "One AI recruiter's read, not a verdict: real recruiters differ. Change the letter, then check again."}, views: {"title": "Who opened your link", "total": "Opened {n} times.", "none": "Nobody has opened it yet. Paste it into your next application's cover letter.", "upgrade": "See when and where from (TeamWork, LinkedIn, email) with Pro.", "note": "Counts visits by other people, not you or link-preview robots. We keep the date, the website they came from and their country: never who they are.", "direct": "opened directly or from an email", "fromAssist": "from The Assist"}});
en.pricing.proItems = ["{n} AI credits every month", "Recruiter check: an AI recruiter at your level reads your application before the employer does", "See who opened your proof link: when, and from TeamWork, LinkedIn or email", "Cancel any time; keep Pro to the end of the month"];
en.pricing.cost.recruiter = "Recruiter check on a tailored application";
en.paid.pro = "Done: you're on Pro. 1,000 AI credits a month, the recruiter check and proof link views, until you cancel.";
// Pro $19, or $12 with a school email; no activation fee (5 Dec 2026).
Object.assign(en.pricing, {"studentNote": "$12 a month with a school email (.edu).", "studentYou": "Student price: your school email gets Pro for $12 a month.", "noActivation": "No activation fee. Cancel any time."});
en.views.totalOne = "Opened once.";
en.paid.pro = "Done: you're on Pro. 600 AI credits a month, the recruiter check and proof link views, until you cancel.";
// Pro plans and the 6 Pro features (5 Dec 2026).
Object.assign(en.pricing, {"fullPro": "Full Pro", "studentNote": "$12 a month while you're a student (school email, checked once a year).", "studentYou": "Student price: $12 a month until {date}, then confirm your school email again to keep it.", "studentCheck": "I'm a student: confirm my school email", "orOnce": "Or pay once, no renewal:", "quarter": "3-month search · {price}", "year": "1 year · {price}", "passNote": "A 3-month search is $30 a month, a year $27.50 a month. No activation fee. Passes don't renew on their own.", "noActivation": "No activation fee. Cancel any time.", "proItems": ["{n} AI credits every month", "Recruiter check: an AI recruiter at your level reads your application before the employer does", "Interview practice: answer that recruiter's questions and get feedback", "Proof-first applications: your cover letter cites the work people confirmed, by name", "Confirmation chaser: see who opened your request and send a reminder in one tap", "Who opened your proof link: when, and from TeamWork, LinkedIn or email", "Application tracker: interviews, offers and follow-up dates"]});
Object.assign(en.pricing.cost, {"interview": "Feedback on one practice interview answer"});
Object.assign(en.billing, {"cancelFirst": "You already have a monthly Pro plan. Cancel it first, then buy a pass (it starts when your paid month ends).", "studentNoEmail": "The student price needs a school email (.edu) on your account.", "studentSendError": "We couldn't send the email. Try again in an hour.", "studentSent": "We sent a link to {email}. Open it within an hour to confirm you're still a student.", "studentOk": "Confirmed: the student price is yours for another year.", "studentFailed": "That link didn't work (it expires after an hour, and must be opened in the same account). Send a new one."});
Object.assign(en, {chaser: {"proTeaser": "Pro: see if they opened it, and send a reminder in one tap.", "opened": "They opened it on {date}, but haven't answered yet.", "notOpened": "Not opened yet.", "reminded": "reminded {date}", "remind": "Remind {ref}", "msgOpened": "Hi {ref}, thanks for looking at my request. It takes one click to confirm, and it really helps my job search:", "msgNotOpened": "Hi {ref}, quick reminder about my request: could you confirm this piece of my work? It takes one click:", "copy": "Copy reminder", "subject": "Quick reminder: confirming my work", "sms": "Text it"}, proofFirst: {"cited": "Proof-first: the letter cites work confirmed by {names}, plus your proof link.", "linkOnly": "Proof-first: the letter ends with your proof link. Get a reference to confirm your work and it will be cited by name.", "teaser": "Pro writes this letter proof-first: it cites the work people confirmed, by name."}, interview: {"practice": "Practise this answer", "placeholder": "Answer as you would in the interview: a real example, what you did, the result.", "working": "Listening like a recruiter…", "feedback": "Get feedback", "empty": "Write a fuller answer first.", "verdict": {"strong": "Strong answer.", "okay": "Okay, could be stronger.", "weak": "Weak: this would cost you."}, "good": "What worked", "improve": "Make it stronger", "outline": "A stronger answer, from your own experience"}, tracker: {"title": "Your applications", "proPart": "Statuses and follow-ups: Pro", "due": "{n} follow-ups due today.", "empty": "Press \"I applied\" on a job, or add one below.", "appliedOn": "applied {date}", "statusLabel": "Status", "status": {"applied": "Applied", "interview": "Interview", "offer": "Offer", "hired": "Hired 🎉", "rejected": "Not this time"}, "gotIt": "I got this job", "followToday": "Follow up today", "followOn": "Follow up on", "credited": "{n} assists credited", "credit": "Credit who helped", "add": "Add an application", "jobTitle": "Job title", "company": "Employer", "link": "Link to the posting (optional)", "save": "Add", "teaser": "Pro tracks interviews, offers and follow-up dates.", "creditLead": "Who helped you get this job? They'll be named on your proof page as assists, with their role.", "creditSave": "Credit them", "needTitle": "Add the job title.", "error": "That didn't save. Try again.", "proOnly": "Interview, offer and follow-up tracking are part of Pro."}, hires: {"title": "Hired", "assisted": "Assisted by: {names}", "note": "Added by {name}. Assists are people who confirmed {name}'s work on The Assist."}});
en.paid.pro = "Done: you're on Pro. 600 AI credits a month and every Pro feature.";
en.paid.pack = "Done: 15 AI credits were added to your account. They don't expire, and you can buy more packs any time.";
Object.assign(en.pricing, {"perPack": "per pack", "packItems": ["{n} extra AI credits", "Buy another pack any time, $8 each time", "Used after your free credits run out"]});
en.paid.pack = "Done: 15 extra AI credits were added to your account. You can buy another pack any time for $8.";
Object.assign(en.pricing, {"packItems": ["Enough for about {apps} tailored applications or {n} Goldie answers ({n} credits)", "Buy another pack any time, $8 each time", "Used after your free credits run out"], "buyPackPlain": "Buy a pack", "packCounts": "Your {spent} on credit packs this month counts toward Pro: your first payment is {price} instead of {full}.", "packNudge": "You've spent {spent} on credit packs this month. Go Pro now and it counts: your first payment is {price} instead of {full}, for 600 credits and every Pro feature."});
Object.assign(en.paid, {"packNudge": "That's {spent} on credit packs this month. It counts toward Pro, which gives 600 credits a month and every Pro feature.", "seePro": "See Pro"});
Object.assign(en.pricing, {"packCounts": "If you switch to Pro now, the {spent} you spent on credit packs this month comes off your first payment: {price} instead of {full}.", "packNudge": "You've spent {spent} on credit packs this month. Switch to Pro now and it comes off your first payment: {price} instead of {full}, for 600 credits a month and every Pro feature."});
en.paid.packNudge = "That's {spent} on credit packs this month. If you switch to Pro, it comes off your first payment.";
en.review = {"title": "Goldie's review", "lead": "Goldie reads your proof the way three people would: a hiring manager, a skeptic and someone already in the job. Private to you. Goldie reads your titles and descriptions, not your files or links.", "btn": "Get Goldie's review", "again": "Review again", "working": "Goldie is reading your proof…", "hiring": "The hiring manager", "skeptic": "The skeptic", "peer": "Someone in the job", "next": "Your next step", "goConfirm": "Go to this item and ask for confirmation", "goItem": "Go to this item", "note": "This is feedback, not proof: nothing here confirms your work or appears on your public page. Only people who saw your work can confirm it.", "noItems": "Add at least one piece of work first, then Goldie can review it."};
en.pricing.cost.review = "Goldie's review of your proof page (3 viewpoints)";
en.level.opt = {"entry": "Entry (0–2 years)", "experienced": "Experienced (3–7 years or manager)", "executive": "Executive (Director, VP, C-level)"};
en.tabs.shareTip = "Your portfolio is empty.";
en.review.note = "Private. Feedback, not proof.";
en.pricing.sub = "Proof is free. AI help uses credits: 20 free every month.";
en.careers.indexSub = "Popular paths into sports, the skills each one needs, and jobs open now. Free, no account needed.";
// Pro tools for everyone with limits; guests 10 credits (8 Dec 2026, lib/limits.js).
en.limits = {"guestOut": "That was your free try as a guest. Save your Passport (free) to get {n} a month.", "guestNone": "Save your Passport (free) to use this: {n} a month on a free account.", "freeOut": "You've used your {n} free tries this month. Pro has no limit.", "perMonth": "{n} free a month, no limit on Pro"};
Object.assign(en.chaser, {"left": "{n} free reminders left this month. Pro has no limit."});
Object.assign(en.tracker, {"limit": "Statuses and follow-ups are on your most recent applications only. Pro tracks every one.", "freeNote": "Statuses and follow-ups on your {n} most recent applications. Pro tracks every one.", "guestNote": "Statuses and follow-ups on your {n} most recent applications. Save your Passport (free) for {free}."});
Object.assign(en.views, {"guestNote": "Save your Passport (free) to see when your last {n} opens happened."});
Object.assign(en.pricing, {"tryFree": "Try the Pro tools free every month: {r} recruiter checks, {i} interview practices, {p} proof-first letters and {c} reminders.", "guestNote": "As a guest (no account): {n} AI credits a month and one try of the recruiter check and interview practice. Saving your Passport is free."});
// Direct checkout, per-job proof links, pricing restyle (8 Dec 2026).
en.upgrade = {"pro": "Go Pro · {price}/mo", "pack": "{n} credits · {price}"};
Object.assign(en.paid, {"saveGuest": "You bought this on a guest Passport. Save it with your email (free) so you never lose it.", "saveLink": "Save my Passport"});
Object.assign(en.tracker, {"badLink": "Paste a full job link starting with http.", "cantRead": "That site doesn't let us read the job. Type the title and company instead.", "howTo": "Copy a job's own proof link and paste it into that application on any job board. When the employer opens it, you'll see it here.", "needPublic": "Turn on your proof link to get a link for each job.", "shareTab": "Share tab", "copyJobLink": "Copy proof link for this job", "opened": "Employer opened your proof · {date} ({n}×)", "notOpened": "Not opened yet", "openedPro": "Pro shows opens on every application", "linkFirst": "Paste the job link (we fill in the rest)", "reading": "Reading the job page…"});
Object.assign(en.pricing, {"freeTag": "Everything you need to prove your work.", "packTag": "{n} extra AI credits when you need a few more.", "secure": "Secure payment by Stripe. Card details never touch The Assist. Cancel any time.", "compareTitle": "What each level gets", "guestSave": "You're on a guest Passport. Save it (free) so what you buy is never lost.", "col": {"guest": "Guest", "free": "Free account", "pro": "Pro"}, "row": {"credits": "AI credits", "recruiter": "Recruiter check", "interview": "Interview practice", "proofFirst": "Proof-first cover letters", "reminder": "Confirmation reminders", "tracker": "Tracker statuses and follow-ups", "views": "Who opened your proof link", "proofPage": "Public proof page", "confirmations": "Ask people to confirm your work"}, "val": {"perMonth": "{n} a month", "ever": "{n} try", "noLimit": "No limit", "saveFirst": "Save your Passport first", "every": "Every letter", "openedOnly": "See if opened", "recent": "{n} newest", "all": "All", "total": "Total", "lastN": "Total + last {n}", "everything": "Every open, with source"}});
export default en;
