# blog.hm1b.de

Quelltext des Blogs [blog.hm1b.de](https://blog.hm1b.de). Die Seiten sind Markdown-Dateien, die im Browser von [markdown-pages.js](https://github.com/schreibtischhelden/markdown-pages.js) gerendert werden (eingebunden als Submodul aus dem Fork [cptsanifair/markdown-pages.js](https://github.com/cptsanifair/markdown-pages.js)). Veröffentlicht wird über GitHub Pages.

## Neuen Artikel schreiben

1. Datei `posts/JJJJ-MM-TT-titel.md` anlegen, z. B. `posts/2027-01-05-zertifikate.md`.
   Erlaubt sind Buchstaben, Ziffern, `-`, `_` und `.`.
2. Erste Überschrift `# Titel` – sie erscheint in der Artikelliste und als Browser-Titel.
3. Committen und auf `main` pushen.

Der Workflow [Pages](.github/workflows/pages.yml) baut die Seite neu; die Startseite listet alle Artikel, neueste zuerst. Ein Artikel ist unter `https://blog.hm1b.de/?posts=JJJJ-MM-TT-titel` erreichbar.

## Aufbau

| Datei / Ordner | Zweck |
| :--- | :--- |
| `posts/*.md` | Artikel |
| `home.md` | Startseite; die Zeile `<!-- posts -->` wird beim Build durch die Artikelliste ersetzt |
| `header.md`, `footer.md`, `menu.json` | Kopf, Fuß, Navigation |
| `index.html`, `assets/site.css` | HTML-Gerüst und eigene Styles |
| `lib/markdown-pages/` | Submodul markdown-pages.js – nicht von Hand ändern |
| `scripts/build.mjs` | Baut `_site/` (ohne Abhängigkeiten) |
| `CNAME` | Eigene Domain `blog.hm1b.de` |

## Lokal ansehen

```bash
git clone --recurse-submodules git@github.com:cptsanifair/blog.git
node scripts/build.mjs
python -m http.server -d _site
```

## Aktualisierungen

Dependabot ([dependabot.yml](.github/dependabot.yml)) öffnet Pull Requests für `lib/markdown-pages` (täglich) und die GitHub Actions (wöchentlich). Der Fork selbst wird täglich mit upstream synchronisiert.

Pull Requests werden gebaut, aber nicht veröffentlicht. Dependabot-PRs für `lib/markdown-pages` und Actions-Updates ohne Major-Sprung merged der Workflow automatisch, sobald der Build grün ist, und stößt danach das Deployment an. Major-Updates der Actions bleiben zur Prüfung offen.
