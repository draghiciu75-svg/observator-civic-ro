#!/usr/bin/env node
// Automated CI verification for Observator Civic Romania:
// - Syntax-checks js/app.js
// - Ensures all tracked filenames are clean ASCII (no decomposed Unicode NFD)
// - Verifies CSP meta tag on index.html and confidentialitate.html
// - Verifies every target="_blank" has rel="noopener..."
// - Verifies every <img> has an alt attribute
// - Verifies all local asset links (CSS, JS, video, HTML) resolve on disk
// - Verifies confidentialitate.html is linked and listed in sitemap.xml
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
let failures = 0;
const fail = (msg) => {
  failures++;
  console.error(`  [FAIL] ${msg}`);
};
const pass = (msg) => console.log(`  [PASS] ${msg}`);

// 1. JS syntax check
try {
  execFileSync(process.execPath, ["--check", path.join(ROOT, "js/app.js")], { stdio: "pipe" });
  pass("js/app.js syntax OK");
} catch (e) {
  fail(`Syntax error in js/app.js: ${e.message}`);
}

// 2. Clean ASCII filenames (no NFD decomposed diacritics)
function walk(dir, acc = []) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (ent.name === ".git" || ent.name === "node_modules") continue;
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(p, acc);
    else acc.push(path.relative(ROOT, p));
  }
  return acc;
}
const allFiles = walk(ROOT);
for (const rel of allFiles) {
  if (/[^\x20-\x7E]/.test(rel)) {
    fail(`Non-ASCII filename detected: ${rel}`);
  }
}
pass(`Checked ${allFiles.length} files for clean ASCII names`);

// 3. Verify HTML pages
for (const htmlRel of ["index.html", "marturia-mea.html", "protest-public.html", "dosar-public.html", "videouri.html", "drepturi.html", "raporteaza.html", "generator-legal.html", "arhiva.html", "petitie.html", "kit-promovare.html", "resurse.html", "confidentialitate.html"]) {
  const abs = path.join(ROOT, htmlRel);
  if (!fs.existsSync(abs)) {
    fail(`Missing ${htmlRel}`);
    continue;
  }
  const html = fs.readFileSync(abs, "utf8");
  if (!/http-equiv="Content-Security-Policy"/i.test(html)) {
    fail(`Missing CSP meta tag in ${htmlRel}`);
  }
  if (htmlRel !== "confidentialitate.html") {
    const quickExitTag = html.match(/<a\b[^>]*\bid="quick-exit-btn"[^>]*>/i);
    if (!quickExitTag || !/href="https:\/\/www\.google\.com"/i.test(quickExitTag[0])) {
      fail(`Missing no-JS quick exit link in ${htmlRel}`);
    }
  }
  for (const m of html.matchAll(/<img\b[^>]*>/gi)) {
    if (!/\balt\s*=/i.test(m[0])) fail(`Missing alt on <img> in ${htmlRel}`);
  }
  for (const m of html.matchAll(/<a\b[^>]*target="_blank"[^>]*>/gi)) {
    if (!/\brel="[^"]*noopener/i.test(m[0])) fail(`target="_blank" without noopener in ${htmlRel}: ${m[0]}`);
  }
  for (const m of html.matchAll(/\b(?:href|src)="([^"]+)"/gi)) {
    const raw = m[1];
    if (!raw || /^(https?:|mailto:|tel:|#|data:|javascript:)/i.test(raw)) continue;
    const clean = raw.split(/[?#]/)[0];
    if (!clean) continue;
    const target = path.resolve(path.dirname(abs), clean);
    if (!fs.existsSync(target)) fail(`Broken local link "${raw}" in ${htmlRel}`);
  }
}

// 4. Verify split architecture, ASCII video reference, verified Law 218/2002 citations & GDPR link
const idx = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
const appJs = fs.readFileSync(path.join(ROOT, "js/app.js"), "utf8");
const sitemap = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");

if (/<style>[\s\S]{500,}<\/style>/i.test(idx)) fail("index.html still contains a large inline <style> block");
if (/<script>[\s\S]{500,}<\/script>/i.test(idx)) fail("index.html still contains a large inline <script> block");
if (!idx.includes('href="css/styles.css"')) fail("index.html missing css/styles.css link");
if (!idx.includes('src="js/app.js"')) fail("index.html missing js/app.js script");
if (!idx.includes("confidentialitate.html")) fail("index.html missing link to confidentialitate.html");
if (!sitemap.includes("confidentialitate.html")) fail("sitemap.xml missing confidentialitate.html");
if (/S%CC%A6apte|videos\/00_sapte_ore/.test(appJs)) fail("js/app.js still references decomposed Unicode or missing videos/ path");
if (!appJs.includes("sapte-ore-de-teroare-la-otopeni.mp4")) fail("js/app.js missing ASCII video reference");
if (!fs.existsSync(path.join(ROOT, "sapte-ore-de-teroare-la-otopeni.mp4"))) fail("Missing sapte-ore-de-teroare-la-otopeni.mp4");
if (!idx.includes("legislatie.just.ro")) fail("index.html missing official legislatie.just.ro source link");
if (!appJs.includes("sourceUrl:") || !appJs.includes("verifiedAt:")) fail("js/app.js RIGHTS_DATA missing official sourceUrl / verifiedAt metadata");
if (!appJs.includes("sample-banner") || !appJs.includes("sample-entry")) fail("js/app.js missing visual separation for isSample demos");
if (/getAllTestimonies\(\)\.forEach\([\s\S]{0,60}rows\.push/.test(appJs)) fail("CSV export must exclude isSample demos");
const privHtml = fs.readFileSync(path.join(ROOT, "confidentialitate.html"), "utf8");
if (!/nu putem garanta anonimat tehnic absolut/i.test(privHtml)) fail("confidentialitate.html missing honest Web3Forms network-metadata disclosure");
if (!fs.existsSync(path.join(ROOT, "README.md")) || !fs.existsSync(path.join(ROOT, "CHANGELOG.md"))) fail("Missing README.md or CHANGELOG.md");

if (failures === 0) {
  pass("All Observator Civic checks passed (split CSS/JS, CSP, GDPR, ASCII video, verified Law 218/2002 sources, strict sample separation, 0 broken links).");
} else {
  console.error(`\nTotal failures: ${failures}`);
  process.exit(1);
}
