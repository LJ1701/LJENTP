"use client";
import { skillCost } from "@/lib/credit-costs";
import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useT } from "../i18n-provider";
import { ASSESSMENTS, ASSESSMENT_BY_ID, CATEGORIES, PATH_TO_CATS, MAX_ATTEMPTS, MAX_ANSWER_CHARS, LEVELS, levelOf, wordCount } from "@/lib/assessments";
import { startTask, submitTask, setTaskPublic } from "./skill-actions";

// "Prove a skill": pick a task, press Start (the server records the time), write the answer in the box
// (pasting is blocked), submit, and get Goldie's private feedback. The candidate then chooses whether
// employers see the work on the public proof page. See lib/assessments.js and supabase/017_assessments.sql.

const fmt = (s) => `${s < 0 ? "-" : ""}${Math.floor(Math.abs(s) / 60)}:${String(Math.abs(s) % 60).padStart(2, "0")}`;
const draftKey = (id) => `skill-draft-${id}`;

function Feedback({ fb, t }) {
  if (!fb) return null;
  return (
    <div className="skill-feedback">
      <p className="pf-meta"><small>{t("prove.privateNote")}</small></p>
      <ul className="skill-rubric">
        {fb.rubric.map((r, i) => (
          <li key={i}><span className={`skill-met skill-${r.met}`}>{t(`prove.met.${r.met}`)}</span> <strong>{r.criterion}</strong><br /><small>{r.why}</small></li>
        ))}
      </ul>
      {fb.errors?.length > 0 && <><p><strong>{t("prove.errorsTitle")}</strong></p><ul>{fb.errors.map((e, i) => <li key={i}>{e}</li>)}</ul></>}
      {fb.strengths?.length > 0 && <><p><strong>{t("prove.strengths")}</strong></p><ul>{fb.strengths.map((e, i) => <li key={i}>{e}</li>)}</ul></>}
      {fb.improve?.length > 0 && <><p><strong>{t("prove.improve")}</strong></p><ul>{fb.improve.map((e, i) => <li key={i}>{e}</li>)}</ul></>}
    </div>
  );
}

function Runner({ task, open, t, onDone }) {
  const router = useRouter();
  const [run, setRun] = useState(open || null); // { id, startedAt, attempt }
  const [now, setNow] = useState(Date.now());
  const [text, setText] = useState("");
  const [pastes, setPastes] = useState(0);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState(null);
  const [result, setResult] = useState(null);
  const box = useRef(null);

  // Keep a draft in this browser so a reload doesn't lose the answer (the clock keeps running on the server).
  useEffect(() => {
    if (!run) return;
    try { const saved = localStorage.getItem(draftKey(run.id)); if (saved) setText(saved); } catch {}
    const tick = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(tick);
  }, [run]);
  useEffect(() => { if (run) { try { localStorage.setItem(draftKey(run.id), text); } catch {} } }, [run, text]);

  const left = run ? task.minutes * 60 - Math.round((now - new Date(run.startedAt).getTime()) / 1000) : task.minutes * 60;
  const words = wordCount(text);

  async function start() {
    setBusy(true); setMsg(null);
    const r = await startTask(task.id);
    setBusy(false);
    if (r?.ok) { setRun(r); setTimeout(() => box.current?.focus(), 50); router.refresh(); } else setMsg({ text: r?.error || t("prove.error") });
  }
  async function submit() {
    setBusy(true); setMsg(null);
    const r = await submitTask(run.id, text, pastes);
    setBusy(false);
    if (!r?.ok) return setMsg({ text: r?.error || t("prove.error") });
    try { localStorage.removeItem(draftKey(run.id)); } catch {}
    setResult(r);
    router.refresh();
  }

  if (result) {
    return (
      <div className="skill-runner">
        <p className="ok">{t(result.overTime ? "prove.doneOver" : "prove.done", { time: fmt(result.seconds), limit: task.minutes })}</p>
        {result.feedback ? <Feedback fb={result.feedback} t={t} /> : <p className="muted">{result.feedbackError || t("prove.noFeedback")}{result.upgrade && <> <a href="/pricing">{t("billing.seePlans")}</a></>}</p>}
        <p className="pf-meta"><small>{t("prove.showHint")}</small></p>
        <button type="button" className="ghost mini" onClick={onDone}>{t("prove.back")}</button>
      </div>
    );
  }

  return (
    <div className="skill-runner">
      <h4>{task.title}</h4>
      <p className="pf-meta">{CATEGORIES[task.cat]} · {task.role} · {t(`level.${levelOf(task)}`)}</p>
      <p className="pf-meta">{t("prove.meta", { min: task.minutes, from: task.words[0], to: task.words[1] })}</p>
      <p>{task.brief}</p>
      {task.data && <pre className="skill-data">{task.data}</pre>}
      <p><strong>{t("prove.deliver")}</strong> {task.deliver}</p>
      {/* The rubric is Goldie's marking guide: hidden until after submitting, because some lines give the answer away. */}
      {!run ? (
        <>
          <p className="pf-meta"><small>{t("prove.startWarn", { min: task.minutes })}</small></p>
          <div className="row-actions">
            <button type="button" disabled={busy} onClick={start}>{busy ? t("prove.starting") : t("prove.start")}</button>
            <button type="button" className="ghost mini" onClick={onDone}>{t("prove.back")}</button>
          </div>
        </>
      ) : (
        <>
          <p className={left < 0 ? "skill-clock over" : left < 120 ? "skill-clock low" : "skill-clock"} aria-live="polite">
            {left >= 0 ? t("prove.left", { time: fmt(left) }) : t("prove.overBy", { time: fmt(-left) })}
          </p>
          <label htmlFor={`ans-${task.id}`}>{t("prove.answer")}</label>
          <textarea id={`ans-${task.id}`} ref={box} rows={12} maxLength={MAX_ANSWER_CHARS} value={text} onChange={(e) => setText(e.target.value)}
            onPaste={(e) => { e.preventDefault(); setPastes((n) => n + 1); setMsg({ text: t("prove.noPaste") }); }}
            onDrop={(e) => e.preventDefault()} spellCheck />
          <p className="pf-meta"><small className={words < task.words[0] || words > task.words[1] ? "warn-text" : ""}>{t("prove.words", { n: words, from: task.words[0], to: task.words[1] })}</small></p>
          <button type="button" disabled={busy || words < 10} onClick={submit}>{busy ? t("prove.checking") : <>{t("prove.submit")} <small className="credit-cost">{t("billing.cost", { n: skillCost(task.level) })}</small></>}</button>
        </>
      )}
      {msg && <p className={msg.ok ? "ok" : "error"} role="status">{msg.text}</p>}
    </div>
  );
}

function PastAttempt({ a, task, t }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  return (
    <li className="skill-past">
      <p>
        <strong>{t("prove.attemptN", { n: a.attempt })}</strong> · {a.over_time ? <span className="warn-text">{t("prove.overLabel", { time: fmt(a.seconds), limit: a.limit_minutes })}</span> : t("prove.timeLabel", { time: fmt(a.seconds), limit: a.limit_minutes })}
        {" · "}{a.is_public ? <span className="ok">{t("prove.isPublic")}</span> : <span className="muted">{t("prove.isPrivate")}</span>}
      </p>
      <div className="row-actions">
        <button type="button" className="mini" disabled={busy} onClick={async () => {
          setBusy(true); setErr("");
          const r = await setTaskPublic(a.id, !a.is_public);
          setBusy(false);
          if (r?.ok) router.refresh(); else setErr(r?.error || t("prove.error"));
        }}>{a.is_public ? t("prove.hide") : t("prove.show")}</button>
      </div>
      {err && <p className="error"><small>{err}</small></p>}
      <details><summary>{t("prove.yourAnswer")}</summary><pre className="skill-answer">{a.answer}</pre></details>
      {a.feedback && <details><summary>{t("prove.feedback")}</summary><Feedback fb={a.feedback} t={t} /></details>}
    </li>
  );
}

export default function SkillTasks({ attempts = [], matchIdx = [], ready = true, level = "" }) {
  // Categories that fit the candidate's career matches (best match first), until matching uses the categories.
  const matchCats = [...new Set(matchIdx.flatMap((i) => PATH_TO_CATS[i] || []))];
  const { t } = useT();
  // Opens on the level saved on the Profile tab (set by hand or from the resume); Entry if none yet.
  const [lvl, setLvl] = useState(LEVELS.includes(level) ? level : "entry");
  const [openId, setOpenId] = useState(null);
  const byTask = useMemo(() => {
    const m = {};
    attempts.forEach((a) => { (m[a.task_id] ||= []).push(a); });
    Object.values(m).forEach((l) => l.sort((x, y) => x.attempt - y.attempt));
    return m;
  }, [attempts]);
  // An unfinished attempt is reopened straight away, so its clock is always visible.
  const running = attempts.find((a) => !a.submitted_at && ASSESSMENT_BY_ID[a.task_id]);
  useEffect(() => { if (running) setOpenId(running.task_id); }, [running?.id]);

  if (!ready) return <p className="error">{t("prove.notReady")}</p>;
  const levelTasks = ASSESSMENTS.filter((a) => levelOf(a) === lvl);
  const otherCats = CATEGORIES.map((_, i) => i).filter((i) => !matchCats.includes(i));
  const taskList = (pi) => (
    <ul className="skill-list">
      {levelTasks.filter((a) => a.cat === pi).map((task) => {
        const done = (byTask[task.id] || []).filter((a) => a.submitted_at);
        return (
          <li key={task.id} className="skill-item">
            <div>
              <strong>{task.title}</strong>
              <p className="pf-meta"><small>{task.role}</small></p>
              <p className="pf-meta"><small>{t("prove.meta", { min: task.minutes, from: task.words[0], to: task.words[1] })} · {t("prove.attempts", { n: (byTask[task.id] || []).length, max: MAX_ATTEMPTS })}</small></p>
            </div>
            <button type="button" className="mini" onClick={() => setOpenId(task.id)}>{done.length ? t("prove.retry") : t("prove.open")}</button>
            {done.length > 0 && <ul className="skill-pasts">{done.map((a) => <PastAttempt key={a.id} a={a} task={task} t={t} />)}</ul>}
          </li>
        );
      })}
    </ul>
  );
  const open = openId && ASSESSMENT_BY_ID[openId];
  if (open) {
    const runningHere = running && running.task_id === open.id ? { id: running.id, startedAt: running.started_at, attempt: running.attempt } : null;
    return <Runner key={open.id} task={open} open={runningHere} t={t} onDone={() => setOpenId(null)} />;
  }
  return (
    <div className="skills">
      <p className="skill-lead">{t("prove.intro")}</p>
      <div className="skill-levels" role="group" aria-label={t("level.label")}>
        {LEVELS.map((l) => (
          <button key={l} type="button" className={l === lvl ? "mini" : "ghost mini"} aria-pressed={l === lvl} onClick={() => setLvl(l)}>
            {t(`level.${l}`)}{l === level ? ` · ${t("level.yours")}` : ""}
          </button>
        ))}
      </div>
      <p className="pf-meta"><small>{t(`level.about.${lvl}`)}{!level ? ` ${t("level.setHint")}` : ""}</small></p>
      {!levelTasks.length && <p className="muted">{t("level.soon")}</p>}
      {levelTasks.length > 0 && (
        <>
          {/* Categories that fit the career matches are open; the rest are folded until tapped. */}
          {matchCats.length > 0 && <h4 className="skill-section">{t("prove.recommended")}</h4>}
          {matchCats.map((pi) => (
            <div key={pi} className="skill-group">
              <h4>{CATEGORIES[pi]}</h4>
              {taskList(pi)}
            </div>
          ))}
          {otherCats.length > 0 && <h4 className="skill-section">{matchCats.length ? t("prove.moreCats") : t("prove.allCats")}</h4>}
          {otherCats.map((pi) => (
            <details key={pi} className="skill-fold" open={levelTasks.some((a) => a.cat === pi && byTask[a.id])}>
              <summary>{CATEGORIES[pi]} <small className="muted">· {levelTasks.filter((a) => a.cat === pi).length}</small></summary>
              {taskList(pi)}
            </details>
          ))}
        </>
      )}
      {/* The rules sit under the tasks, folded, so the first thing people see is what they can do. */}
      <details className="skill-how">
        <summary>{t("prove.howTitle")}</summary>
        <ul className="skill-rules">
          <li>{t("prove.rule1")}</li><li>{t("prove.rule2", { n: MAX_ATTEMPTS })}</li><li>{t("prove.rule3")}</li>
        </ul>
      </details>
    </div>
  );
}
