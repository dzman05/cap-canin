# Cap Canin — Site statique d'affiliation 1TPE (GitHub + Cloudflare Pages)

Site francophone statique (HTML / CSS / JS pur, sans build) optimisé pour :
- **SEO search intent** (requêtes réelles issues de Google Ads Keyword Planner)
- **Cloudflare Pages** (déploiement gratuit via GitHub, chargement instantané)
- **Suivi des clics 1TPE** via le paramètre `&tk=` (`cc_home_*`, `cc_proprete_*`, `cc_laisse_*`, `cc_aboiements_*`, `cc_15min_*`)

## Structure des fichiers
- `index.html` — Comparatif & diagnostic interactif
- `proprete-chiot.html` — Guide SEO (`propreté chiot`)
- `laisse-rappel.html` — Guide SEO (`mon chien tire en laisse`, `apprendre le rappel à son chien`)
- `aboiements.html` — Guide SEO (`comment arrêter un chien qui aboie`)
- `methode-15-minutes.html` — Avis BOFU (`Dressez Votre Chien en 15 Minutes par jour`)
- `checklist-proprete-chiot.pdf` — Lead magnet PDF gratuit contenant vos liens 1TPE
- `assets/js/config.js` — Configuration centrale des 4 liens d'affiliation 1TPE
- `mentions-legales.html` / `confidentialite.html` — Pages légales (conformité Google Ads)
- `_headers`, `robots.txt`, `sitemap.xml`

## Déploiement sur GitHub + Cloudflare Pages (3 minutes)
1. Créez un dépôt GitHub (ex. `cap-canin`) et poussez ce dossier :
   ```bash
   git init
   git add .
   git commit -m "Initial Cap Canin site"
   git branch -M main
   git remote add origin https://github.com/VOTRE_COMPTE/cap-canin.git
   git push -u origin main
   ```
2. Connectez-vous sur [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
3. Sélectionnez le dépôt `cap-canin` :
   - **Framework preset:** `None`
   - **Build command:** *(laisser vide)*
   - **Build output directory:** `/` (ou laisser vide)
4. Cliquez sur **Save and Deploy**.
5. Si votre URL Cloudflare finale est différente de `https://cap-canin.pages.dev`, mettez-la à jour dans `sitemap.xml`, `robots.txt`, les balises `<link rel="canonical">` et `assets/js/config.js`.
