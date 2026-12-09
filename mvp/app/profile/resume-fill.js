"use client";
import { useRef, useState, useTransition } from "react";
import { detectSkills, detectInterests } from "@/lib/detect";
import { detectLevel } from "@/lib/level";
import { findLinks } from "@/lib/work-tags";
import { readResumeFile } from "./actions";
import { useT } from "../i18n-provider";
import UpgradeLinks from "../upgrade-links";

// Paste a resume or LinkedIn "About", or upload the file: the same keyword tables used for matching tick the
// skills and interests it mentions, and its achievement-style lines are added to the achievements box.
// Word and text files are read without AI; PDFs and photos are read by Gemini on the server. Nothing is saved
// (not even the file) until the user checks the form and presses "Save my Passport".
// Lines that start like an achievement ("Led…", "Organicé…", "Organisé…"), in the app's Latin-script languages.
const VERB_START = /^(led|ran|managed|created|built|coached|organized|organised|wrote|edited|filmed|produced|designed|launched|grew|increased|planned|played|captained|volunteered|helped|trained|analy[sz]ed|developed|hosted|sold|coordinated|started|founded|won|mentored|taught|interned|worked|assisted|directed|published|recorded|shot|promoted|supported|organicé|organizé|dirigí|creé|entrené|gestioné|lideré|jugué|ayudé|organizei|criei|treinei|liderei|joguei|ajudei|organisé|dirigé|créé|entraîné|géré|organisiert|geleitet|trainiert|organizzato|gestito|allenato|georganiseerd|zorganizowałem|zorganizowałam)(?=\s|$|[.,;:])/iu;

// Lines that are never achievements, even when they mention a skill: contact details (email, phone, web
// address), labels in front of a link ("Portfolio: …"), degree lines and job-title headings in capitals.
// Achievements are shown on the public proof page, so contact details must never land there.
const NOT_ACHIEVEMENT = [
  /https?:\/\/|www\.|\b[a-z0-9-]+\.(com|net|org|io|co|me|tv|be)\/\S/i, // web address
  /^[\p{L}\s'&/-]{2,30}:\s/u, // "Portfolio: …", "Work samples: …"
  /\b(b\.?a\.?|b\.?s\.?c?|m\.?s\.?c?|mba|bachelor|master'?s|ph\.?d|gpa|expected\s+(19|20)\d\d)\b/i // degree
];
const shouting = (l) => { const letters = l.replace(/[^\p{L}]/gu, ""); return letters.length > 8 && letters.replace(/[^\p{Lu}]/gu, "").length / letters.length > 0.6; };
// Email or phone (9+ digits, so "2019 - 2021" isn't one): never an achievement, whatever the line starts with.
const contact = (l) => /[\w.+-]+@[\w-]+\.[\w.]+/.test(l) || (l.match(/\+?\d[\d\s().-]{7,}\d/g) || []).some((m) => m.replace(/\D/g, "").length >= 9);
const notAchievement = (l) => contact(l) || (!VERB_START.test(l) && (shouting(l) || NOT_ACHIEVEMENT.some((re) => re.test(l))));
// The person's name, from the top 3 lines: the first piece (lines are split at | · • , and " - ") that is 2–4
// words of letters, with no digits or @. "(…)" and words like "Resume" are dropped; ALL CAPS becomes "Title Case".
const NOT_NAME = /^(resume|résumé|curriculum vitae|cv|profile|summary|contact|objective|experience|education)$/i;
// A headline ("Sports Marketing Professional") is not a name.
const JOB_WORD = /\b(sports?|marketing|professional|manager|coach|analyst|coordinator|specialist|student|director|intern|editor|creator|designer|developer|engineer|assistant|associate|officer|president|executive|operations|media|content|scout|trainer|athlete|player)\b/i;
function nameFrom(source) {
  const top = String(source || "").split("\n").map((l) => l.trim()).filter(Boolean).slice(0, 3);
  for (const line of top) {
    for (const piece of line.replace(/\(.*?\)/g, " ").split(/[|·•,\t]|\s[-–—]\s/)) {
      const p = piece.replace(/\s+/g, " ").trim();
      if (NOT_NAME.test(p) || JOB_WORD.test(p) || p.length > 60 || !/^[\p{L}'.-]+(\s+[\p{L}'.-]+){1,3}$/u.test(p)) continue;
      return p === p.toUpperCase() ? p.toLowerCase().replace(/(^|[\s'-])\p{L}/gu, (c) => c.toUpperCase()) : p;
    }
  }
  return "";
}

const MAX_BYTES = 4 * 1024 * 1024; // same limit as the server (lib/resume-file.js)
const FILE_TYPES = ".pdf,.docx,.txt,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,text/plain,image/jpeg,image/png,image/webp,image/heic,image/heif,.heic,.heif";

// Phone photos are often 3–8 MB. Before sending, a photo is redrawn at most 2000 px wide or tall as a JPEG
// (plenty to read a page, usually under 1 MB). If the browser can't open it (e.g. HEIC on some browsers),
// the original is sent and the server checks the size.
async function shrinkPhoto(file) {
  if (!/^image\//.test(file.type) || typeof createImageBitmap !== "function") return file;
  try {
    const img = await createImageBitmap(file);
    const scale = Math.min(1, 2000 / Math.max(img.width, img.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(img.width * scale);
    canvas.height = Math.round(img.height * scale);
    canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise((done) => canvas.toBlob(done, "image/jpeg", 0.85));
    return blob && blob.size < file.size ? new File([blob], file.name.replace(/\.[^.]+$/, "") + ".jpg", { type: "image/jpeg" }) : file;
  } catch {
    return file;
  }
}

export default function ResumeFill() {
  const { t } = useT();
  const ref = useRef(null);
  const [text, setText] = useState("");
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");
  const [reading, start] = useTransition();
  const [links, setLinks] = useState([]); // work links found in the resume, added to Prove when the form is saved

  // Fills the Passport form this sits in from resume text; returns a short summary of what changed.
  function fill(source, fileLinks = []) {
    const form = ref.current.closest("form");
    const lines = source.split(/\n|•|•|▪|●/).map((l) => l.replace(/^[\s\-*–—◦>]+/, "").trim()).filter((l) => l.length >= 12 && l.length <= 200);
    const joined = lines.join("\n");
    const skills = detectSkills(joined);
    const interests = detectInterests(joined);

    let ticked = 0;
    for (const [name, found] of [["skills", skills], ["interests", interests]]) {
      form.querySelectorAll(`input[name="${name}"]`).forEach((box) => {
        if (found[box.value] && !box.checked) { box.checked = true; ticked++; }
      });
    }

    const box = form.querySelector("#achievements");
    const have = new Set(box.value.split("\n").map((l) => l.trim().toLowerCase()).filter(Boolean));
    const evidence = new Set([...Object.values(skills), ...Object.values(interests)]);
    const add = lines.filter((l) => (evidence.has(l) || VERB_START.test(l)) && !notAchievement(l) && !have.has(l.toLowerCase())).slice(0, 12);
    let next = box.value.trim();
    for (const l of add) { if ((next + "\n" + l).length > 4000) break; next = next ? `${next}\n${l}` : l; }
    box.value = next;

    // Their name, only if the Name box is still empty.
    const nameBox = form.querySelector("#full_name");
    const name = nameBox && !nameBox.value.trim() ? nameFrom(source) : "";
    if (name) nameBox.value = name;
    // No name found and the box is empty: say so, because the Profile step can't be finished without one.
    const nameMsg = nameBox && !nameBox.value.trim() ? ` ${t("resume.noName")}` : "";

    // Career level from job titles and years of work (lib/level.js). Shown next to the "Your level" field.
    let levelMsg = "";
    const pick = form.querySelector("#career_level");
    if (pick) {
      const found = detectLevel(source);
      pick.value = found.level;
      levelMsg = t(`level.why.${found.reason}`, { level: t(`level.${found.level}`), title: found.title, years: found.years });
      const note = form.querySelector("#career_level_note");
      if (note) note.textContent = `${levelMsg} ${t("level.change")}`;
    }

    // Links to their work (portfolio, YouTube, Behance…) go to Prove on save, never twice.
    const found = findLinks(source, fileLinks);
    setLinks(found);
    const linkMsg = found.length ? ` ${t("resume.linksFound", { n: found.length })}` : "";

    const base = (ticked || add.length ? t("resume.result", { ticked, added: add.length }) : t("resume.nothing")) + linkMsg + nameMsg;
    return levelMsg ? `${base} ${levelMsg}` : base;
  }

  function upload(e) {
    const file = e.target.files && e.target.files[0];
    e.target.value = ""; // lets the same file be picked again
    if (!file) return;
    setMsg("");
    setError("");
    start(async () => {
      const ready = await shrinkPhoto(file);
      // Too big: say so here instead of sending it (the server would refuse it anyway).
      if (ready.size > MAX_BYTES) return setError({ error: t("upload.big") });
      const data = new FormData();
      data.append("file", ready);
      const res = await readResumeFile(data);
      if (res.error) return setError(res);
      setText(res.text);
      setMsg(`${t(res.via === "ai" ? "resume.readAi" : "resume.read", { file: file.name })} ${fill(res.text, res.links || [])}${res.unclear ? ` ${t("resume.unclear")}` : ""}${res.blankedNumbers ? ` ${t("resume.blankedNumbers")}` : ""}`);
    });
  }

  return (
    <details className="resume-fill" ref={ref}>
      <summary>{t("resume.summary")}</summary>
      <input type="hidden" name="resume_links" value={JSON.stringify(links)} />
      <div className="resume-upload">
        <label htmlFor="resume-file" className={reading ? "upload-btn busy" : "upload-btn"}>{reading ? t("resume.reading") : t("resume.upload")}</label>
        <input id="resume-file" type="file" accept={FILE_TYPES} onChange={upload} disabled={reading} className="visually-hidden" />
      </div>
      <p className="divider"><span>{t("resume.or")}</span></p>
      <label htmlFor="resume-text" className="visually-hidden">{t("resume.label")}</label>
      <textarea id="resume-text" rows={6} maxLength={12000} value={text} onChange={(e) => setText(e.target.value)} placeholder={t("resume.placeholder")} />
      <button type="button" disabled={!text.trim() || reading} onClick={() => setMsg(fill(text))}>{t("resume.fill")}</button>
      {error && <p className={error.upgrade ? "warn" : "error"}>{error.error}{error.upgrade && <><UpgradeLinks /></>}</p>}
      {msg && <p className="ok">{msg}</p>}
    </details>
  );
}
