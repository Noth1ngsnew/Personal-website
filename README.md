# Danial Skabekov — personal website

Three-language (Kazakh / Russian / English) static personal website built for
**Software Engineering — TSIS #01 "Vibe-Coded Personal Website"** (KBTU, 2026).

- **Live site:** https://danialskabekov.freedev.app
- **Hosting:** InfinityFree free plan, free subdomain, HTTPS
- **AI assistant used:** Claude (claude.ai), model Claude Opus 5.5 — see `docs/` and `03_AI_Evidence.pdf`

## Pages

| Page | File | Content |
|---|---|---|
| Home | `index.html` | Introduction, at-a-glance, links to all sections |
| Education | `education.html` | KBTU, Information Systems, school, completed subjects |
| Activities | `activities.html` | Hobbies, achievements, extracurricular |
| Projects | `projects.html` | Librarium, AlmaPass |
| Plans | `plans.html` | Master's degree abroad, IELTS 7.5 |
| Contact | `contact.html` | Contacts, mailto form, privacy statement |

Each page exists in `/kk/`, `/ru/` and `/en/`. The root `index.html` is a language chooser
that redirects returning visitors to their last language. `404.html` is trilingual.

## Repository map

```
content/          ALL text — edit here, not in templates
  site.json       languages, page list, contacts, project URLs and stacks
  kk.json ru.json en.json   translations (identical structure)
src/
  templates.js    HTML layout and page templates
  assets/         styles.css, main.js, favicon.svg  (copied to dist/assets)
  static/.htaccess  Apache config for InfinityFree
build.js          generator: checks translations, writes dist/
tests/smoke_test.py  18 automated checks (Playwright + axe-core), dev only
docs/             requirements & design, UML (Mermaid), prompts, code review, report sources (docs/report)
scripts/build_report.py  builds 01_Report.pdf from docs/ (pandoc + Mermaid + Chrome), dev only
dist/             build output — upload its contents to htdocs/ (not committed)
```

## Commands

```bash
node build.js                     # build into dist/ (Node 18+, no npm install needed)
python3 -m http.server -d dist    # preview at http://localhost:8000
python3 tests/smoke_test.py dist node_modules/axe-core/axe.min.js            # local tests
python3 tests/smoke_test.py dist node_modules/axe-core/axe.min.js https://danialskabekov.freedev.app   # deployed site
```

The build **stops** if any language is missing a key, has a different number of list
items than `en.json`, or has an empty translation.

## Deploy to InfinityFree

1. `node build.js`
2. InfinityFree dashboard → your account → **File Manager** → open `htdocs/`.
3. Delete the host's default files (e.g. `index2.html`), then upload **the contents** of `dist/`
   (`index.html`, `404.html`, `.htaccess`, `assets/`, `kk/`, `ru/`, `en/`). Upload & Unzip with a zip of `dist/` is fastest.
4. HTTPS: free InfinityFree subdomains are covered by a system-wide certificate (no SSL request needed).
5. `.htaccess` redirects `http://` to `https://`; check it after upload.
6. Open the site on desktop and phone and run the tests against the public URL.

## Design decisions (summary)

- **Pre-rendered page per language** (not client-side translation): own URL, `lang`, title and
  description per language; works without JavaScript. Cost: build step, 18 files.
- **mailto contact form** (not PHP mail): nothing stored or sent by the server, no secrets,
  free host restricts mail. Cost: visitor needs an e-mail app.
- **Plain CSS + self-hosted Inter** (SIL OFL): Apple-like look, no third-party requests; verified to contain all Kazakh letters (Unbounded, Manrope, JetBrains Mono and Martian Mono were rejected for missing them).
- **Dark theme by default, light theme switch** remembered in localStorage.

Details: `docs/01_requirements_design.md`.

## Licences

- Website code (HTML templates, CSS, JavaScript, build and test scripts): **MIT** — see `LICENSE`.
- Text content in `content/` and the personal information it contains: © 2026 Danial Skabekov, all rights reserved.
- Font: Inter, SIL Open Font License 1.1 (licence text in `src/assets/fonts/OFL-Inter.txt`).
- No third-party code or images are shipped to visitors. Icons and favicon were drawn for this project.
- Dev-only tools (not shipped): Node.js (MIT), Playwright (Apache-2.0), axe-core (MPL-2.0), Mermaid (MIT).
