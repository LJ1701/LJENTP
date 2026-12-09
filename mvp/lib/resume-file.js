import "server-only";
import { inflateRawSync, inflateSync } from "node:zlib";
import { findLinks } from "./work-tags";
import { pdfText } from "./gemini";

// Turns an uploaded resume file into plain text for the Passport's resume filler.
// Word (.docx) and text files are read here on the server with no AI; PDFs and photos are read by Gemini.
// Nothing is stored: the file is read in memory and only the text goes back to the page.
export const MAX_RESUME_BYTES = 4 * 1024 * 1024;

// One file from a .zip (a .docx is a zip of XML files), found through the zip's central directory.
function zipEntry(buf, wanted) {
  let end = buf.length - 22;
  while (end >= 0 && buf.readUInt32LE(end) !== 0x06054b50) end--;
  if (end < 0) return null;
  let p = buf.readUInt32LE(end + 16);
  for (let i = buf.readUInt16LE(end + 10); i > 0 && p + 46 <= buf.length; i--) {
    if (buf.readUInt32LE(p) !== 0x02014b50) return null;
    const method = buf.readUInt16LE(p + 10);
    const size = buf.readUInt32LE(p + 20);
    const nameLen = buf.readUInt16LE(p + 28);
    const local = buf.readUInt32LE(p + 42);
    const name = buf.toString("utf8", p + 46, p + 46 + nameLen);
    if (name === wanted) {
      const start = local + 30 + buf.readUInt16LE(local + 26) + buf.readUInt16LE(local + 28);
      const data = buf.subarray(start, start + size);
      return method === 0 ? data : method === 8 ? inflateRawSync(data) : null;
    }
    p += 46 + nameLen + buf.readUInt16LE(p + 30) + buf.readUInt16LE(p + 32);
  }
  return null;
}

const ENTITIES = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'" };
function docxText(buf) {
  const xml = zipEntry(buf, "word/document.xml");
  if (!xml) return "";
  return xml.toString("utf8")
    .replace(/<w:tab\/>/g, "\t")
    .replace(/<w:br[^>]*\/>|<\/w:p>/g, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&(#x?[0-9a-f]+|\w+);/gi, (m, e) => (e[0] === "#" ? String.fromCodePoint(e[1].toLowerCase() === "x" ? parseInt(e.slice(2), 16) : Number(e.slice(1))) : ENTITIES[e] ?? m))
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

// Links stored inside the file itself (a word or button that opens a web page), which the text alone loses.
// Word: the document's link list (word/_rels/document.xml.rels). PDF: every /URI in the file, including inside
// compressed parts. Returns plain URLs; findLinks (lib/work-tags.js) keeps only work links.
function docxLinks(buf) {
  const rels = zipEntry(buf, "word/_rels/document.xml.rels");
  if (!rels) return [];
  return [...rels.toString("utf8").matchAll(/Target="(https?:[^"]+)"[^>]*TargetMode="External"|TargetMode="External"[^>]*Target="(https?:[^"]+)"/g)]
    .map((m) => (m[1] || m[2]).replace(/&amp;/g, "&"));
}
function pdfLinks(buf) {
  const parts = [buf.toString("latin1")];
  const raw = parts[0];
  // Compressed parts ("streams"): unpack at most 200 of them, each up to 2 MB, and look inside too.
  const re = /stream\r?\n/g;
  let m, n = 0;
  while ((m = re.exec(raw)) && n++ < 200) {
    const end = raw.indexOf("endstream", m.index);
    if (end < 0) break;
    try { parts.push(inflateSync(buf.subarray(m.index + m[0].length, end), { maxOutputLength: 2 * 1024 * 1024 }).toString("latin1")); } catch {}
  }
  const out = [];
  for (const p of parts) for (const u of p.matchAll(/\/URI\s*\(((?:\\.|[^\\)])+)\)/g)) out.push(u[1].replace(/\\(.)/g, "$1"));
  return out;
}
const withLinks = (res, fileLinks = []) => (res.error ? res : { ...res, links: findLinks(res.text, fileLinks) });

// Returns { text, via } or { error } where error is a short code the page turns into a message.
export async function resumeFileText(file) {
  if (!file || typeof file.arrayBuffer !== "function" || !file.size) return { error: "empty" };
  if (file.size > MAX_RESUME_BYTES) return { error: "big" };
  const name = String(file.name || "").toLowerCase();
  const buf = Buffer.from(await file.arrayBuffer());
  if (name.endsWith(".txt")) return withLinks({ text: buf.toString("utf8").slice(0, 12000), via: "file" });
  if (name.endsWith(".docx")) {
    const text = docxText(buf);
    return text ? withLinks({ text: text.slice(0, 12000), via: "file" }, docxLinks(buf)) : { error: "unreadable" };
  }
  if (name.endsWith(".pdf") || file.type === "application/pdf") {
    if (buf.subarray(0, 5).toString() !== "%PDF-") return { error: "unreadable" };
    const res = await pdfText(buf.toString("base64"));
    return res.error ? res : withLinks({ text: res.text.slice(0, 12000), via: "ai", unclear: !!res.unclear, blankedNumbers: !!res.blankedNumbers }, pdfLinks(buf));
  }
  const photo = photoType(buf);
  if (photo) {
    const res = await pdfText(buf.toString("base64"), photo);
    return res.error ? res : withLinks({ text: res.text.slice(0, 12000), via: "ai", unclear: !!res.unclear, blankedNumbers: !!res.blankedNumbers });
  }
  return { error: "type" };
}

// Is it really a photo? Checks the file's first bytes (its "signature"), not the name, which anyone can change.
function photoType(buf) {
  if (buf.length < 12) return "";
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return "image/jpeg";
  if (buf.readUInt32BE(0) === 0x89504e47) return "image/png";
  if (buf.toString("ascii", 0, 4) === "RIFF" && buf.toString("ascii", 8, 12) === "WEBP") return "image/webp";
  if (buf.toString("ascii", 4, 8) === "ftyp") {
    const brand = buf.toString("ascii", 8, 12);
    if (/^(heic|heix|hevc|heim|heis)$/.test(brand)) return "image/heic";
    if (/^(mif1|msf1|heif)$/.test(brand)) return "image/heif";
  }
  return "";
}
