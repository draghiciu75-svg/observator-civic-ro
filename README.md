# Observator Civic România — „Dreptul de a întreba”

Bilingual (`RO` / `EN`) independent civic documentation and legal-rights platform for citizens in Romania — featuring verified statutory rights references, emergency pocket card generator, Body-Cam / CCTV evidence preservation letter generator, civic testimony archive, and RO/EU petition dossier.

**Live Website:** https://draghiciu75-svg.github.io/observator-civic-ro/

## Legal Credibility & Transparency Standards
- **Verified Official Citations (`2026-12-20`):** Every legal rights card displays its exact statutory article, verification date, and direct link to official legislation ([legislatie.just.ro](https://legislatie.just.ro/Public/DetaliiDocument/104553), [eur-lex.europa.eu](https://eur-lex.europa.eu/legal-content/RO/TXT/?uri=CELEX:32009L0103), [politiaromana.ro](https://www.politiaromana.ro/)):
  - **Law 218/2002 (rep. M.Of. 170/02.03.2020):** Art. 57 & Art. 34 (officer identification & grounds), Art. 36 (station transport capped at 8h / max 12h), Art. 41 & Art. 43 (graduality & handcuffing conditions).
  - **Body-Cam vs. CCTV retention:** Romanian Police Body-Cam default retention is **6 months** (extended when used as judicial evidence, Law 363/2018 & GDPR), whereas public/airport CCTV is often overwritten in **20–30 days**.
- **Strict Separation of Illustrative Examples (`isSample: true`):** Format demonstration entries carry a dashed amber warning banner (`EXEMPLU ILUSTRATIV · NU ESTE O PLÂNGERE REALĂ`), disable solidarity buttons, and are strictly excluded from KPIs, category totals, petition text, JSON, and CSV exports.
- **Honest Privacy & GDPR Disclosure ([confidentialitate.html](./confidentialitate.html)):** Explains clearly that while no identity fields (name/CNP) are requested for testimonies, form submission transits GitHub Pages & Web3Forms (which process standard network metadata such as IP/user-agent), so absolute network-level anonymity is not promised.

## Project Structure
```text
index.html                          Homepage with hero and links to every rubric
marturia-mea.html                   Case timeline and initiator testimony
protest-public.html                 Public protest statement
dosar-public.html                   Public dossier and legal questions
videouri.html                       Video gallery and evidence uploader
drepturi.html                       Rights guide and emergency mode
raporteaza.html                     Anonymous testimony form
generator-legal.html                Legal document generator
arhiva.html                         Testimony archive and statistics
petitie.html                        RO/EU petition and dossier
kit-promovare.html                  Promotion kit and quote card studio
resurse.html                        Official legal resources
css/styles.css                      Shared stylesheet (dark-cinema theme + sample warning styles)
js/app.js                           Interactive logic, initialized per page
img/                                Section-specific SVG illustrations
confidentialitate.html              GDPR Privacy Policy page (linked from forms, footer & sitemap)
og-image.jpg                        Optimized 1200×630 Open Graph preview (132 KB)
sapte-ore-de-teroare-la-otopeni.mp4 ASCII-named documentary clip
scripts/check.mjs                   Automated CI integrity, CSP, GDPR, ASCII & credibility checks
.github/workflows/ci.yml            GitHub Actions verification on every push / PR
```

## Local Development & Verification
```bash
# Run all automated syntax, CSP, GDPR, ASCII, link & credibility checks
node scripts/check.mjs

# Preview locally
python3 -m http.server 8080
```

## Pre-Launch Operator Checklist
1. Fill in `[TODO_OPERATOR: ...]` placeholders in `confidentialitate.html` with your legal operator name and GDPR contact email.
2. Generate a dedicated Web3Forms key for this site and restrict it to `draghiciu75-svg.github.io` in your Web3Forms dashboard.

## License
MIT — see [LICENSE](./LICENSE).
