# Publicare pe GitHub Pages & Indexare Google — „Dreptul de a întreba”

Acest folder conține tot ce ai nevoie pentru a publica site-ul online gratuit pe **GitHub Pages** (și ulterior să conectezi un domeniu propriu precum `www.dreptuldeaintreba.ro`).

## Fișiere incluse
- `index.html` — aplicația completă (design dark-cinema, Cazul Otopeni, Protest Public, Dosar Public cu Fapte / Întrebări Juridice / Status Instituții, Galerie Video, Drepturile Tale + Mod Urgență, Formular Anonim Web3Forms, Generator Juridic + Calculator Body-Cam 30 zile, Arhivă, Petiție RO/UE, Kit Promovare 6 Canale).
- `og-image.png` — imaginea de previzualizare (1200×630) care apare când distribui linkul pe Facebook, WhatsApp, Reddit, LinkedIn și X.
- `robots.txt` și `sitemap.xml` — configurate pentru indexarea rapidă în Google.
- `videos/` — cele 4 clipuri `.mp4` (aprox. 14–31 MB fiecare — sub limita GitHub de 100 MB per fișier).

## Pasul 1: Publicare pe GitHub Pages (3 minute)
1. Intră pe [github.com](https://github.com) în contul tău și deschide repository-ul `observator-civic-ro` (sau creează un repository public nou, de ex. `dreptul-de-a-intreba`).
2. Încarcă fișierele `index.html`, `og-image.png`, `robots.txt`, `sitemap.xml` (și opțional folderul `videos/` — sau încarcă videourile pe YouTube/TikTok și adaugă linkurile lor).
3. Mergi la **Settings → Pages**:
   - **Source**: `Deploy from a branch`
   - **Branch**: `main` / folder `/ (root)` → **Save**.
4. În 1–2 minute site-ul devine live la:
   `https://draghiciu75-svg.github.io/observator-civic-ro/`

## Pasul 2: Conectarea unui domeniu propriu (ex. `www.dreptuldeaintreba.ro`)
1. Verifică disponibilitatea și cumpără domeniul `.ro` (ex. ROTLD / RoTLD registrars).
2. La **Settings → Pages → Custom domain**, introdu `www.dreptuldeaintreba.ro` și bifează **Enforce HTTPS**.
3. La registrarul domeniului, setează înregistrările DNS recomandate de GitHub (`CNAME` pentru `www` → `draghiciu75-svg.github.io`, plus înregistrările `A` pentru domeniul root).
4. Actualizează URL-ul din `sitemap.xml`, `robots.txt` și meta tag-urile `canonical` / `og:url` din `index.html` cu domeniul tău nou.

## Pasul 3: Indexarea în Google (gratuit)
1. Intră în [Google Search Console](https://search.google.com/search-console).
2. Adaugă proprietatea (URL-ul site-ului tău public).
3. La **Sitemaps**, trimite `sitemap.xml` și cere **Request Indexing** pentru pagina principală.
