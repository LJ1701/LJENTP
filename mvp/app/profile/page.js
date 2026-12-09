import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { SKILLS, INTERESTS, SPORTS, ROLES, CAREER_PATHS, topMatches, labelIn, pathName, stepText, jobLinks } from "@/lib/careers";
import { effectiveProfile } from "@/lib/detect";
import { saveProfile, setTarget, setPublic, deletePortfolioItem } from "./actions";
import PlanSteps from "./plan-steps";
import { stepsWithProof } from "@/lib/plan-proof";
import { workTags, itemPaths } from "@/lib/work-tags";
import ResumeFill from "./resume-fill";
import ResumeBullets from "./resume-bullets";
import ProofBuilder from "./proof-builder";
import ProofReview from "./proof-review";
import { CREDIT_COST } from "@/lib/credit-costs";
import PortfolioForm from "./portfolio-form";
import Tabs from "./tabs";
import PortfolioCards from "../portfolio-cards";
import { signedUrls } from "@/lib/portfolio";
import ShareButtons from "../share-buttons";
import { getInvite, INVITE_BONUS } from "@/lib/referrals";
import Goldie from "../goldie";
import SaveAccount from "./save-account";
import UpgradeLinks from "../upgrade-links";
import { APP_COLS, JOB_LINK_COLS } from "@/lib/app-cols";
import JobSearch, { SearchFor, PendingNote } from "./job-search";
import CopyButton from "./copy-button";
import { billingStatus, FREE_ANSWERS, creditsLeft } from "@/lib/billing";
import { tierOf, featuresLeft, limitFor, LIMITS } from "@/lib/limits";
import { listViews } from "@/lib/proof-views";
import Tracker from "./tracker";
import { joinProgram, leaveProgram } from "../billing/actions";
import { getT, getCountry } from "@/lib/i18n-server";
import { countryName, REGIONS } from "@/lib/countries";
import { CountryChips, WorkCountryNote } from "./work-countries";
import EmployerRoles from "./employer-roles";
import SkillTasks from "./skill-tasks";
import ProveSwitch from "./prove-switch";
import { LEVELS } from "@/lib/assessments";
import TrustCard from "./trust-card";
import { emailDomain } from "@/lib/trust";
import { approvedRoles } from "@/lib/employer-roles";

export const dynamic = "force-dynamic";

// The Passport has five tabs, in the order people need them (3 Dec 2026): who you are → careers you fit →
// prove it (evidence + skill tasks) → share your link → apply to jobs. Each one is a link (?tab=...), so it works without JavaScript and the
// browser's back button moves between tabs.
const TABS = ["profile", "prove", "path", "share", "jobs"]; // Prove before Path (3 Dec 2026): work first, paths built from it
// Old tab names in links already sent (emails, bookmarks) open the tab that now holds that content.
const ALIAS = { portfolio: "prove", skills: "prove", proof: "prove" };

// The saved plan for the target role: progress, then steps that turn into proof when ticked.
const PlanBlock = ({ plan, done, t, dict }) => (
  <div className="plan-block">
    <p className="plan-head"><strong>{t("profile.plan")}</strong> · {t("profile.planDone", { done, total: plan.steps.length })}</p>
    <div className="meter" aria-hidden="true"><span style={{ width: `${Math.round((done / plan.steps.length) * 100)}%` }} /></div>
    <PlanSteps steps={plan.steps.map((s) => ({ ...s, text: stepText(dict, s, plan.role_idx) }))} />
  </div>
);

// How many AI credits are left, with the ways to get more. Hidden until billing is set up.
const AiBar = ({ s, t }) => (
  <div className="card ai-bar">
    <p><strong>{t("billing.aiAnswers")}</strong>{" "}
      {s.program ? t("billing.unlimitedProgram", { name: s.program.name }) : <>{t("billing.freeLeft", { left: s.freeLeft, n: s.free || FREE_ANSWERS })}{s.pro && ` · ${t("billing.proLeft", { n: s.proLeft })}`}{s.packLeft > 0 && ` · ${t("billing.bought", { n: s.packLeft })}`}</>}
      <br /><small>{t("billing.alwaysFree")}</small></p>
    {!s.program && <a className="cta small" href="/pricing">{t("billing.getMore")}</a>}
    {s.program ? (
      <form action={leaveProgram}><button type="submit" className="ghost mini">{t("billing.leaveProgram")}</button></form>
    ) : (
      <details>
        <summary>{t("billing.haveCode")}</summary>
        <form action={joinProgram} className="join-form">
          <input type="text" name="code" placeholder={t("billing.codePlaceholder")} maxLength={12} aria-label={t("billing.codeLabel")} required />
          <button type="submit">{t("billing.join")}</button>
        </form>
        <p><small>{t("billing.directorSees")}</small></p>
      </details>
    )}
  </div>
);

// Tab heading: a short title and one line saying what this tab is for.
// Each step opens with a "your next move" card: the step's title and what finishes it (no intro line: 7 Dec 2026).
// A finished step says so in one line ("Stamped · 3 pieces of proof") instead of the to-do.
const Head = ({ title, id, step, t, todo, doneLine }) => (
  <div className={doneLine ? "tab-head next-move is-done" : "tab-head next-move"} id={id}>
    <span className="next-move-num" aria-hidden="true">{doneLine ? "✓" : step}</span>
    <div>
      <p className="eyebrow">{doneLine ? t("tabs.stamped") : t("tabs.nextMove")}</p>
      <h2>{title}</h2>
      {doneLine && <p className="step-done">{doneLine}</p>}
      {!doneLine && todo && <p className="step-todo"><small>{t("tabs.todo", { what: todo })}</small></p>}
    </div>
  </div>
);

// Extras that aren't the step's main job, folded away so each step has one clear action.
const More = ({ t, children }) => (
  <details className="more">
    <summary>{t("tabs.more")}</summary>
    <div className="more-body">{children}</div>
  </details>
);

// A finished step's main form, folded to one line ("Edit your profile"); open while the step isn't done.
const FoldWhen = ({ done, label, children }) => done ? (
  <details className="fold"><summary>{label}</summary>{children}</details>
) : children;

// Previous / next tab buttons at the bottom of each tab.
const Pager = ({ tab, t }) => {
  const i = TABS.indexOf(tab);
  return (
    <nav className="tab-pager" aria-label={t("tabs.label")}>
      {i > 0 ? <a className="ghost-link" data-tab-link={TABS[i - 1]} href={`/profile?tab=${TABS[i - 1]}`}>← {t(`tabs.${TABS[i - 1]}`)}</a> : <span />}
      {i < TABS.length - 1 && <a className="cta small" data-tab-link={TABS[i + 1]} href={`/profile?tab=${TABS[i + 1]}`}>{t("tabs.next", { tab: t(`tabs.${TABS[i + 1]}`) })} →</a>}
    </nav>
  );
};

// Who opened your proof link (lib/proof-views.js): everyone sees the total; a free account the dates of the last 3;
// Pro every open, with where it came from (8 Dec 2026; lib/limits.js).
function ProofViews({ views, tier, t, lang }) {
  const pro = tier === "pro";
  const shown = pro ? views.recent : views.recent.slice(0, limitFor(tier, "views"));
  const when = (iso) => new Date(iso).toLocaleString(lang, { month: "short", day: "numeric", year: "numeric" });
  const from = (v) => (v.source === "theassist" ? t("views.fromAssist") : v.source || t("views.direct"));
  return (
    <div className="proof-views">
      <h3>{t("views.title")}</h3>
      <p>{views.total === 1 ? t("views.totalOne") : views.total ? t("views.total", { n: views.total }) : t("views.none")}</p>
      {shown.length > 0 && (
        <ul className="views-list">{shown.map((v, i) => <li key={i}>{when(v.viewed_at)}{pro && <> · {from(v)}{v.country && ` · ${countryName(v.country, lang)}`}</>}</li>)}</ul>
      )}
      {tier === "guest" && views.total > 0 && <p><small>{t("views.guestNote", { n: LIMITS.views.free })}</small></p>}
      {tier === "free" && views.total > 0 && <p><small>{t("views.upgrade")}<UpgradeLinks only="pro" /></small></p>}
      <p><small className="muted">{t("views.note")}</small></p>
    </div>
  );
}

export default async function ProfilePage({ searchParams }) {
  const { saved, error, ok, invited, added, sec, links: linksAdded, tab: askedTab } = await searchParams;
  const supabase = await createClient();
  const [{ t, lang, dict }, country] = await Promise.all([getT(), getCountry()]);
  const L = (tag) => labelIn(dict, tag);
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/");

  const [{ data: profile, error: profileError }, { data: plan }, portfolioRes, billing, roles, skillRes] = await Promise.all([
    supabase.from("sports_profiles").select("*").eq("user_id", user.id).maybeSingle(),
    supabase.from("plans").select("*").eq("user_id", user.id).maybeSingle(),
    supabase.from("portfolio_items").select("*").eq("user_id", user.id).order("created_at", { ascending: false }),
    billingStatus(user.id),
    approvedRoles(),
    // "Prove a skill" attempts (supabase/017_assessments.sql); an error means the table isn't there yet.
    supabase.from("assessment_attempts").select("id, task_id, attempt, limit_minutes, started_at, submitted_at, seconds, over_time, answer, feedback, is_public").eq("user_id", user.id)
  ]);
  // portfolio_items only exists once supabase/006_portfolio.sql has been run; until then the tab says so.
  const portfolioReady = !portfolioRes.error;
  const items = portfolioReady ? portfolioRes.data || [] : [];
  const urls = await signedUrls(supabase, items);
  const invite = await getInvite(user.id);
  const views = await listViews(user.id);
  // Pro features for everyone with limits (lib/limits.js): guest, free account or Pro.
  const tier = tierOf(user, billing);
  const left = await featuresLeft(user.id, tier);
  const chase = { pro: tier === "pro", guest: tier === "guest", left: tier === "pro" ? 0 : left.reminder, limit: LIMITS.reminder.free };
  // Application tracker (022_pro_plans.sql); an error means the table isn't there yet, so the card is hidden.
  // With the per-job proof links (026_job_proof_links.sql) when that SQL has run; otherwise as before.
  let appsRes = await supabase.from("applications").select(`${APP_COLS}, ${JOB_LINK_COLS}`).order("applied_at", { ascending: false }).limit(50);
  if (appsRes.error) appsRes = await supabase.from("applications").select(APP_COLS).order("applied_at", { ascending: false }).limit(50);
  const inviteUrl = invite ? `https://theassist.vercel.app/?ref=${invite.code}` : "";
  const p = profile || {};
  const eff = effectiveProfile(profile, workTags(items));
  const matches = profile ? topMatches(eff) : [];
  // Steps their proof already covers count as done (lib/plan-proof.js), so the plan never asks twice.
  if (plan) plan.steps = stepsWithProof(plan.steps, plan.role_idx, { eff, items, attempts: skillRes.data || [] });
  const done = plan ? plan.steps.filter((s) => s.done).length : 0;
  // Trust: a public link needs a confirmed email; school emails and LinkedIn add badges (supabase/013_trust.sql).
  const emailOk = !!(user && !user.is_anonymous && user.email && user.email_confirmed_at);
  const schoolDomain = emailOk && /(\.edu|\.edu\.[a-z]{2}|\.ac\.[a-z]{2})$/.test(emailDomain(user.email)) ? emailDomain(user.email) : "";
  const hasLinkedin = (user?.identities || []).some((i) => i.provider === "linkedin_oidc" || i.provider === "linkedin");
  const proofUrl = p.public_code ? `https://theassist.vercel.app/p/${p.public_code}` : "";
  const firstName = (p.full_name || "").split(" ")[0];
  const saveStage = user.is_anonymous ? (user.new_email ? "pending" : "guest") : user.user_metadata?.needs_password ? "password" : null;
  const lines = String(p.achievements || "").split("\n").map((l) => l.trim()).filter(Boolean);

  // A tab gets a tick once its main job is done.
  const doneTabs = {
    profile: !!(profile && (p.full_name || p.role) && (eff.skills.length || eff.interests.length)), // skills found in achievements or work count too
    path: !!plan,
    prove: items.length > 0 || (skillRes.data || []).some((a) => a.submitted_at),
    jobs: !!(plan && plan.steps.some((s) => s.kind === "apply" && s.done)), // "I applied" on a job, or the plan's apply step
    share: !!(p.is_public && p.public_code)
  };
  // A link names a tab; otherwise open the first step that isn't done yet (Jobs once everything is).
  const asked = ALIAS[askedTab] || askedTab;
  const tab = TABS.includes(asked) ? asked : !profile ? "profile" : ["prove", "path", "share", "jobs"].find((k) => !doneTabs[k]) || "jobs";
  const proveSec = sec === "tasks" ? "tasks" : "evidence";
  // Skill tasks: the target role's categories first, then the other career matches.
  const taskIdx = plan ? [plan.role_idx, ...matches.map((m) => m.idx).filter((i) => i !== plan.role_idx)] : matches.map((m) => m.idx);
  const href = (k) => `/profile?tab=${k}`;
  const DONEABLE = TABS; // every step can be finished, Jobs included (4 Dec 2026)
  // What each unfinished step still needs, shown under its heading, so a missing tick is never a mystery.
  const todo = {
    profile: doneTabs.profile ? "" : !(p.full_name || p.role) ? t("tabs.needName") : t("tabs.needSkills"),
    prove: doneTabs.prove ? "" : t("tabs.needProof"),
    path: doneTabs.path ? "" : t("tabs.needTarget"),
    share: doneTabs.share ? "" : t("tabs.needLink"),
    jobs: doneTabs.jobs ? "" : plan ? t("tabs.needApply") : t("tabs.needTarget")
  };
  const doneCount = DONEABLE.filter((k) => doneTabs[k]).length;
  const doneLine = {
    profile: doneTabs.profile ? [p.full_name || dict.roles?.[p.role] || p.role, t("tabs.doneSkills", { n: eff.skills.length + eff.interests.length })].filter(Boolean).join(" · ") : "",
    prove: doneTabs.prove ? t("tabs.doneProve", { n: items.length + (skillRes.data || []).filter((a) => a.submitted_at).length }) : "",
    path: doneTabs.path ? `${t("profile.target")}: ${pathName(dict, plan.role_idx)} · ${t("profile.planDone", { done, total: plan.steps.length })}` : "",
    share: doneTabs.share ? t("tabs.doneShare") : "",
    jobs: doneTabs.jobs ? t("tabs.doneJobs") : ""
  };
  const credits = billing.ready && !billing.program ? creditsLeft(billing) : null;
  const initials = String(p.full_name || "").trim().split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join("");

  return (
    <>
      {/* Passport card (5 Dec 2026): who this is, their target and level, and a gold stamp for each finished step.
          The step bar under it stays at the top of the screen while scrolling. */}
      <div className="page-head passport-head">
        <div className="pp-id">
          <span className="pp-avatar" aria-hidden="true">{initials || "?"}</span>
          <div className="pp-who">
            {p.full_name && <p className="pp-eyebrow">{t("profile.passportWord")}</p>}
            <h1>{p.full_name || <>{t("profile.build")} {t("profile.passportWord")}</>}</h1>
            {(plan || p.career_level) && (
              <p className="pp-role">
                {plan && <>{t("profile.target")}: <strong>{pathName(dict, plan.role_idx)}</strong></>}
                {plan && p.career_level && " · "}
                {p.career_level && t(`level.${p.career_level}`)}
              </p>
            )}
          </div>
          <div className="pp-side">
            <span className={doneCount === DONEABLE.length ? "pp-count all" : "pp-count"}>{t("tabs.progress", { n: doneCount, total: DONEABLE.length })}</span>
            {credits !== null && <a className="pp-credits" href="/pricing">{t("tabs.credits", { n: credits })}</a>}
          </div>
        </div>
        <ul className="stamps" aria-label={t("tabs.stampsLabel")}>
          {TABS.map((k, i) => (
            <li key={k} className={doneTabs[k] ? "stamp done" : "stamp"} style={{ "--tilt": `${[-8, 5, -4, 7, -6][i]}deg` }}>
              <span className="stamp-mark" aria-hidden="true">{doneTabs[k] ? "✓" : i + 1}</span>
              <span className="stamp-name">{t(`tabs.${k}`)}</span>
              {doneTabs[k] && <span className="visually-hidden"> · {t("tabs.stamped")}</span>}
            </li>
          ))}
        </ul>
      </div>
      <nav className="stepper sticky-steps" aria-label={t("tabs.label")}>
        {TABS.map((k, i) => (
          <a key={k} href={href(k)} data-tab-link={k} className={[k === tab ? "tab on" : "tab", doneTabs[k] ? "done" : ""].join(" ").trim()} aria-current={k === tab ? "page" : undefined}>
            <span className="tab-num" aria-label={doneTabs[k] ? "✓" : undefined}>{doneTabs[k] ? "✓" : i + 1}</span>
            <span className="tab-label">{t(`tabs.${k}`)}</span>
          </a>
        ))}
      </nav>
      {saveStage && <SaveAccount stage={saveStage} pendingEmail={user.new_email} />}
      {profileError && <p className="error">{t("profile.dbMissing")}</p>}
      {saved === "target" ? (
        <p className="ok flash">{t("tabs.targetSet")} <a href="/profile?tab=prove&sec=tasks">{t("tabs.targetGo")}</a></p>
      ) : saved && <p className="ok flash">{t(saved === "portfolio" ? "tabs.savedAchievements" : "tabs.savedProve")}</p>}
      {added && <p className="ok flash">{t("evidence.added")}</p>}
      {Number(linksAdded) > 0 && <p className="ok flash">{t("evidence.fromResume", { n: Number(linksAdded) })}</p>}
      {error && <p className="error flash">{error}</p>}
      {ok && <p className="ok flash">{ok}</p>}
      {invited && <p className="ok flash">{t("invite.welcome", { n: INVITE_BONUS })}</p>}
      {/* Billing messages (joined a program, bought answers) come back without a tab, so the AI bar shows with them. */}
      {billing.ready && ok && <AiBar s={billing} t={t} />}

      <div className="tab-panel" data-tab-panel="profile" hidden={tab !== "profile"}>
          <Head id="passport" title={t("profile.step1")} step={1} t={t} todo={todo.profile} doneLine={doneLine.profile} />
          {/* Once the step is done, the long form folds into one line; open it to edit. */}
          <FoldWhen done={doneTabs.profile} label={t("tabs.editProfile")}>
          <form action={saveProfile} className="card" key={p.updated_at || "new"}>
            <input type="hidden" name="tab" value="profile" />
            {!profile && <PendingNote />}
            <ResumeFill />
            <h3 className="form-group-title">{t("profile.groupAbout")}</h3>
            <div className="row">
              <div><label htmlFor="full_name">{t("profile.name")}</label><input id="full_name" name="full_name" type="text" defaultValue={p.full_name} /></div>
              <div><label htmlFor="location">{t("profile.city")}</label><input id="location" name="location" type="text" placeholder={t("profile.cityPh")} defaultValue={p.location} /></div>
            </div>
            <div className="row">
              <div>
                <label htmlFor="role">{t("profile.whereNow")}</label>
                <select id="role" name="role" defaultValue={p.role || ""}>
                  <option value="">{t("profile.choose")}</option>
                  {ROLES.map((r) => <option key={r} value={r}>{dict.roles[r] || r}</option>)}
                </select>
              </div>
              <div>
                <label htmlFor="sport">{t("profile.mainSport")}</label>
                <select id="sport" name="sport" defaultValue={p.sport || ""}>
                  <option value="">{t("profile.choose")}</option>
                  {SPORTS.map((s) => <option key={s} value={s}>{dict.sports[s] || s}</option>)}
                </select>
              </div>
            </div>
            <div>
              <label htmlFor="career_level">{t("level.label")}</label>
              <select id="career_level" name="career_level" defaultValue={p.career_level || ""}>
                <option value="">{t("profile.choose")}</option>
                {LEVELS.map((l) => <option key={l} value={l}>{t(`level.opt.${l}`)}</option>)}
              </select>
              <p className="pf-meta"><small id="career_level_note"></small></p>
            </div>
            <h3 className="form-group-title">{t("profile.groupSkills")}</h3>
            <fieldset>
              <legend>{t("profile.skills")}</legend>
              {Object.keys(SKILLS).map((v) => (
                <label key={v}><input type="checkbox" name="skills" value={v} defaultChecked={(p.skills || []).includes(v)} /> {L(v)}</label>
              ))}
            </fieldset>
            <fieldset>
              <legend>{t("profile.interests")}</legend>
              {Object.keys(INTERESTS).map((v) => (
                <label key={v}><input type="checkbox" name="interests" value={v} defaultChecked={(p.interests || []).includes(v)} /> {L(v)}</label>
              ))}
            </fieldset>
            <h3 className="form-group-title">{t("profile.goal")}</h3>
            <label htmlFor="goal" className="visually-hidden">{t("profile.goal")}</label>
            <input id="goal" name="goal" type="text" placeholder={t("profile.goalPh")} defaultValue={p.goal} />
            {/* Where they can already work (self-stated) and where they'd like to. No visa or legal advice. */}
            <h3 className="form-group-title">{t("work.title")}</h3>
            <fieldset className="work-countries">
              <legend className="visually-hidden">{t("work.title")}</legend>
              <CountryChips name="work_countries" label={t("work.canLabel")} initial={p.work_countries || []} />
              <CountryChips name="target_countries" label={t("work.wantLabel")} initial={p.target_countries || []} />
            </fieldset>
            {/* New users have no Proof tab content yet, so the achievements box stays here until the first save. */}
            {!profile && (
              <>
                <label htmlFor="achievements">{t("profile.achievements")}</label>
                <textarea id="achievements" name="achievements" rows={4} placeholder={t("profile.achievementsPh")} />
              </>
            )}
            <button type="submit">{profile ? t("tabs.saveNext") : t("profile.savePassport")}</button>
          </form>
          </FoldWhen>
          {/* Achievements live on this tab (moved from Portfolio, 3 Dec 2026), in their own form so Goldie's
              proof builder can save a line without reloading the main form and losing unsaved edits. */}
          {profile && (
            <>
              <form action={saveProfile} className="card" key={p.updated_at || "new"} id="achievements-card">
                <input type="hidden" name="tab" value="portfolio" />
                <h3>{t("tabs.proofTitle")}</h3>
                <ProofBuilder hasProfile />
                <label htmlFor="achievements">{t("profile.achievements")}</label>
                <textarea id="achievements" name="achievements" rows={5} placeholder={t("profile.achievementsPh")} defaultValue={p.achievements} />
                <button type="submit">{t("tabs.saveAchievements")}</button>
              </form>
              <More t={t}>
              {eff.auto.size > 0 && (
                <div className="card found">
                  <h3>{t("profile.found")}</h3>
                  <ul>
                    {[...eff.auto].map((tag) => <li key={tag}><strong>{L(tag)}</strong> · {t("profile.from")} &ldquo;{eff.evidence[tag]}&rdquo;</li>)}
                  </ul>
                </div>
              )}
              <ResumeBullets />
              </More>
            </>
          )}
          <Pager tab="profile" t={t} />
        </div>

      <div className="tab-panel" data-tab-panel="path" hidden={tab !== "path"}>
          <Head id="path" title={t("profile.step2")} step={3} t={t} todo={todo.path} doneLine={doneLine.path} />
          <div className="card">
            {!profile && <p>{t("profile.saveFirstMatches")}</p>}
            {profile && !matches.length && <p>{t("profile.tickSome")}</p>}
            {plan && !matches.some((m) => m.idx === plan.role_idx) && (
              <div className="match target">
                <div className="match-head"><strong>{pathName(dict, plan.role_idx)}</strong><span className="badge badge-full">{t("profile.target")}</span></div>
                <PlanBlock plan={plan} done={done} t={t} dict={dict} />
              </div>
            )}
            {(() => {
              const card = (m) => {
              const isTarget = plan?.role_idx === m.idx;
              return (
                <div key={m.idx} className={isTarget ? "match target" : "match"}>
                  <div className="match-head"><strong>{pathName(dict, m.idx)}</strong><span className={isTarget ? "badge badge-full" : "badge"}>{isTarget ? t("profile.target") : dict.profile.strength[m.level]}</span></div>
                  <div className="meter" aria-label={`${Math.round(m.ratio * 100)}% of this role's skills`}><span style={{ width: `${Math.round(m.ratio * 100)}%` }} /></div>
                  <p>{t("profile.youHave")} {m.matched.map(L).join(", ")}</p>
                  {m.matched.some((tag) => eff.evidence[tag]) && (
                    <ul className="evidence">
                      {m.matched.filter((tag) => eff.evidence[tag]).map((tag) => <li key={tag}><small>{L(tag)}: &ldquo;{eff.evidence[tag]}&rdquo;</small></li>)}
                    </ul>
                  )}
                  <p>{t("profile.missing")} {m.gaps.length ? m.gaps.map(L).join(", ") : t("profile.nothingCore")}</p>
                  {isTarget && <PlanBlock plan={plan} done={done} t={t} dict={dict} />}
                  <div className="job-actions">
                    {!isTarget && (
                      <form action={setTarget}>
                        <input type="hidden" name="role_idx" value={m.idx} />
                        <button type="submit">{t("profile.makeTarget")}</button>
                      </form>
                    )}
                    <SearchFor query={`${CAREER_PATHS[m.idx].search} jobs`}>{t("profile.seeJobs")}</SearchFor>
                  </div>
                </div>
              );
              };
              // With a target set, it leads and the other matches fold under "More".
              const target = matches.find((m) => m.idx === plan?.role_idx);
              const others = matches.filter((m) => m !== target);
              return plan ? <>{target && card(target)}{others.length > 0 && <More t={t}>{others.map(card)}</More>}</> : matches.map(card);
            })()}
          </div>
          <Pager tab="path" t={t} />
        </div>

      {/* Prove: evidence (portfolio) and skill tasks, one step with a switch between the two (3 Dec 2026). */}
      <div className="tab-panel" data-tab-panel="prove" hidden={tab !== "prove"}>
        <Head id="prove" title={t("tabs.proveTitle")} step={2} t={t} todo={todo.prove} doneLine={doneLine.prove} />
        {!profile ? <div className="card"><p>{t("profile.proofFirst")}</p><a className="cta small" data-tab-link="profile" href={href("profile")}>{t("tabs.goProfile")}</a></div> : (
          <>
            <ProveSwitch initial={proveSec} />
            <div data-prove-sec="evidence" hidden={proveSec !== "evidence"}>
            {!portfolioReady ? <div className="card"><p className="error">{t("evidence.notReady")}</p></div> : (
              <>
                <div className="card">
                  <h3>{t("evidence.addTitle")}</h3>
                  <PortfolioForm lines={lines} />
                </div>
                <div className="card" id="portfolio-list">
                  <h3>{t("evidence.yours")} <small>· {t("evidence.count", { n: items.length, files: items.filter((i) => i.kind === "file").length, max: 20 })}</small></h3>
                  {items.length ? <PortfolioCards items={items} urls={urls} t={t} lang={lang} removeAction={deletePortfolioItem} ownerName={p.full_name || ""} chase={chase} /> : <p className="muted">{t("evidence.empty")}</p>}
                  {/* How each piece of work connects to career paths (lib/work-tags.js), worked out automatically. */}
                  {items.some((i) => itemPaths(i).length) && (
                    <div className="counts-for">
                      <h4>{t("evidence.countsTitle")}</h4>
                      <ul>
                        {items.filter((i) => itemPaths(i).length).map((i) => (
                          <li key={i.id}><strong>{i.title || i.file_name || i.url}</strong> · {itemPaths(i).map((x) => pathName(dict, x)).join(" · ")}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
                {items.length > 0 && (
                  <div className="card" id="proof-review">
                    <ProofReview cost={CREDIT_COST.proof_review} />
                  </div>
                )}
              </>
            )}
            </div>
            <div data-prove-sec="tasks" hidden={proveSec !== "tasks"}>
              <div className="card" id="prove-skill">
                <SkillTasks ready={!skillRes.error} attempts={skillRes.data || []} matchIdx={taskIdx} level={p.career_level || ""} />
              </div>
            </div>
          </>
        )}
        <Pager tab="prove" t={t} />
      </div>

      <div className="tab-panel" data-tab-panel="share" hidden={tab !== "share"}>
          <Head id="share" title={t("tabs.shareTitle")} step={4} t={t} todo={todo.share} doneLine={doneLine.share} />
          <div className="card">
            {!profile ? (
              <p>{t("profile.proofFirst")}</p>
            ) : p.is_public && p.public_code ? (
              <>
                <p className="ok">{t("profile.proofLive")}</p>
                <p className="proof-url"><a href={`/p/${p.public_code}`}>{proofUrl}</a></p>
                <div className="job-actions">
                  <CopyButton text={proofUrl} />
                  <form action={setPublic}><input type="hidden" name="on" value="0" /><button type="submit" className="ghost">{t("profile.linkOff")}</button></form>
                </div>
                <ShareButtons url={proofUrl} text={t("share.proofText")} />
                {views && <ProofViews views={views} tier={tier} t={t} lang={lang} />}
              </>
            ) : (
              <>
                <form action={setPublic}><input type="hidden" name="on" value="1" /><button type="submit">{t("profile.createLink")}</button></form>
                {portfolioReady && !items.length && <p className="muted"><small>{t("tabs.shareTip")}</small></p>}
              </>
            )}
          </div>
          <More t={t}>
          {profile && <TrustCard emailOk={emailOk} school={schoolDomain} linkedin={hasLinkedin} />}
          {user && !user.is_anonymous && (
            <div className="card story-invite">
              <h3>{t("stories.cardTitle")}</h3>
              <p className="muted">{t("stories.cardText")}</p>
              <a className="cta small" href="/stories/new">{t("stories.cardBtn")}</a>
            </div>
          )}
          {invite && (
            <div className="card invite-card" aria-label={t("invite.title")}>
              <h3>{t("invite.title")}</h3>
              <p>{t("invite.text", { n: INVITE_BONUS })}</p>
              <p className="proof-url"><small>{inviteUrl}</small></p>
              <div className="job-actions"><CopyButton text={inviteUrl} label={t("invite.copy")} /></div>
              <ShareButtons url={inviteUrl} text={t("share.inviteText")} />
              <p><small>{invite.count ? t("invite.count", { n: invite.count }) : t("invite.none")} {t("invite.cap")}</small></p>
            </div>
          )}
          </More>
          <Pager tab="share" t={t} />
        </div>

      <div className="tab-panel" data-tab-panel="jobs" hidden={tab !== "jobs"}>
        <Head id="jobs" title={t("profile.step3")} step={5} t={t} todo={todo.jobs} doneLine={doneLine.jobs} />
        {profile && !appsRes.error && <Tracker apps={appsRes.data || []} refs={items.filter((i) => i.kind === "reference" && i.confirm_status === "confirmed")} pro={tier === "pro"} track={limitFor(tier, "tracker") === Infinity ? 0 : limitFor(tier, "tracker")} guest={tier === "guest"} proofUrl={p.is_public && p.public_code ? `https://theassist.vercel.app/p/${p.public_code}` : ""} />}
        {profile && <EmployerRoles roles={roles} proofUrl={p.is_public ? proofUrl : ""} t={t} lang={lang} />}
        <div className="card">
          {profile && <WorkCountryNote work={p.work_countries || []} regions={Object.fromEntries(Object.entries(REGIONS).map(([k, r]) => [k, r.codes]))} />}
          {profile ? (
            <JobSearch starters={[
              dict.profile.starterInterns,
              dict.profile.starterNear,
              matches[0] ? [t("profile.starterRole", { role: pathName(dict, matches[0].idx) }), `${CAREER_PATHS[matches[0].idx].search} jobs`] : dict.profile.starterEntry,
              dict.profile.starterRemote
            ]} />
          ) : <p>{t("profile.jobsFirst")}</p>}
        </div>
        {billing.ready && !ok && <More t={t}><AiBar s={billing} t={t} /></More>}
        <Pager tab="jobs" t={t} />
      </div>

      <Tabs fallback={tab} />

      <Goldie coach={{
        firstName,
        hasProfile: !!profile,
        paths: CAREER_PATHS.map((c, i) => ({ name: pathName(dict, i), links: jobLinks(i, p.location, country, country === "ANY" ? "" : countryName(country, lang)) })),
        targetIdx: plan ? plan.role_idx : null,
        starters: [
          !profile ? t("coach.fuFill") : matches[0] ? t("coach.fuWhyBest", { role: pathName(dict, matches[0].idx) }) : t("coach.fuWhichCareer"),
          t("coach.fuFindInterns"),
          plan ? t("coach.fuFirst") : t("coach.fuTarget")
        ]
      }} />
    </>
  );
}
