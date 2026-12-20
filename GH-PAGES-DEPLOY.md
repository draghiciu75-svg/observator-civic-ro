# Publicare pe GitHub Pages & Indexare Google — „Dreptul de a întreba”

Acest repository conține site-ul static complet pentru publicare pe **GitHub Pages** (`https://draghiciu75-svg.github.io/observator-civic-ro/`).

## Structura fișierelor
- `index.html` — structura HTML principală (cu CSP `<meta>` și linkuri către sursele oficiale legislative).
- `css/styles.css` — stilurile CSS extrase separat.
- `js/app.js` — logica interactivă extrasă separat (Cazul Otopeni, Dosar Public, Galerie Video, Mod Urgență Drepturi, Formular Anonim Web3Forms, Generator Juridic + Calculator Body-Cam 30 zile, Petiție RO/UE, Kit Promovare).
- `confidentialitate.html` — Politica de confidențialitate (GDPR) pentru mărturii și petiție.
- `og-image.jpg` — imaginea Open Graph optimizată (1200×630, ~132 KB).
- `sapte-ore-de-teroare-la-otopeni.mp4` — clipul principal redenumit curat în ASCII. *(Recomandare: pentru a evita fișiere binare mari în istoricul Git pe viitor, urcă videoclipurile pe YouTube/Vimeo și folosește linkul lor în galerie.)*
- `robots.txt` și `sitemap.xml` — configurate pentru indexare în Google.
- `scripts/check.mjs` & `.github/workflows/ci.yml` — verificare automată în CI (sintaxă JS, linkuri locale, nume de fișiere ASCII, `alt` pe imagini, `noopener` pe `target="_blank"`, CSP, politică GDPR).

## Verificare locală
```bash
node scripts/check.mjs
```

## Publicare pe GitHub Pages
1. În repository-ul GitHub: **Settings → Pages → Source: Deploy from a branch (`main` / `/ (root)`)**.
2. Completează câmpurile `[TODO_OPERATOR: ...]` din `confidentialitate.html` cu datele operatorului și emailul GDPR.
3. Restricționează cheia Web3Forms pe domeniul tău în dashboard-ul Web3Forms (și folosește o cheie separată față de alte site-uri).
