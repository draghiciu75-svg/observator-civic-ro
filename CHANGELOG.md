# Changelog — Observator Civic România

## [Unreleased]
### Quick Exit & Page Initialization
- Added a no-JavaScript Google fallback for “Ieșire rapidă” on every page, while preserving the JavaScript `replace` behavior when available.
- Guarded hero statistics on the archive page to prevent missing-element initialization errors.

### Multipage & Content
- Converted the single-page site into dedicated HTML pages for each rubric, with a homepage overview and section-specific SVG illustrations.
- Added page-aware JavaScript initialization, updated navigation links, sitemap and README.

### Accessibility & Dynamic UX
- Added a keyboard-friendly skip link, `aria-current` navigation state, and keyboard-accessible tab lists with `aria-selected`.
- Added focus management and focus restoration for emergency and video modals.
- Respected `prefers-reduced-motion` for back-to-top and video-uploader scrolling, and added `aria-expanded` / `aria-controls` to the video uploader.

## [2.1.0] — 2026-12-20
### Legal Credibility & Transparency
- Verified all **Legea nr. 218/2002 (rep. M.Of. 170/02.03.2020)** citations (`Art. 57 & Art. 34`, `Art. 36`, `Art. 41 & Art. 43`) and added direct clickable official source links (`legislatie.just.ro`, `eur-lex.europa.eu`, `politiaromana.ro`) + verification date (`20.12.2026`) on every rights card.
- Clarified **Body-Cam (6 months standard IGPR retention, extendable as judicial evidence)** vs **CCTV (~20–30 days)**.
- Excluded illustrative examples (`isSample: true`) from KPIs, category bars, petition text, JSON, and CSV exports, and added unmistakable dashed warning banners + removed demo solidarity buttons.
- Added dedicated GDPR Privacy Policy ([confidentialitate.html](./confidentialitate.html)) with transparent disclosure of GitHub Pages / Web3Forms network metadata (no false promise of absolute technical anonymity).

### Architecture, Performance & CI
- Split monolithic 6,673-line `index.html` into modular `index.html` + `css/styles.css` + `js/app.js` with strict `Content-Security-Policy` (`script-src 'self'`).
- Renamed decomposed Unicode video filename to clean ASCII `sapte-ore-de-teroare-la-otopeni.mp4`.
- Compressed `og-image.png` (898 KB) -> `og-image.jpg` (132 KB).
- Added `scripts/check.mjs`, `.github/workflows/ci.yml`, `.github/dependabot.yml`, `README.md`, `CHANGELOG.md`, and `LICENSE`.
