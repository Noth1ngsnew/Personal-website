<!-- Exact initial implementation prompt sent to Claude (claude.ai, Claude Opus 5.5) on 05.12.2026 10:10 (UTC+5) -->

Build the first version of my personal website from my requirements and design (docs/01_requirements_design.md in our project folder).

CONTEXT
- Me: Skabekov Danial, KBTU, Information Systems, 3rd year. Course: Software Engineering, TSIS #01.
- Hosting: InfinityFree free plan (static files in htdocs/, Apache .htaccess, no SSH, outgoing mail restricted).
- Languages: Kazakh (kk), Russian (ru), English (en). I am fluent in Kazakh and Russian and will review all translations.

REPOSITORY MAP (create this)
- content/site.json      languages, page slugs, contacts, project URLs
- content/kk.json, ru.json, en.json   ALL visible text: meta titles/descriptions, nav, page texts, buttons, validation messages
- src/templates.js       layout + page templates (no text hard-coded except data from content)
- src/assets/styles.css, src/assets/main.js, src/assets/favicon.svg
- src/static/.htaccess, root index.html chooser, 404.html come from templates
- build.js               Node built-ins only, writes dist/; fails if any language is missing a key that en.json has
- README.md, AGENTS.md, LICENSE (MIT for code; text content © Danial Skabekov)

PAGES (same 6 in /kk/ /ru/ /en/): index, education, activities, projects, plans, contact. Plus root chooser and 404.

CONTENT (use ONLY these facts; do not invent anything — no grades, no extra achievements, no dates I didn't give):
- School: Шерхан Мұртаза атындағы мектеп-гимназиясы, Taraz
- Completed subjects: Algorithms and Data Structures, Calculus 1, Calculus 2, Principles of Programming 1, Principles of Programming 2, Databases, Introduction to Machine Learning — short neutral descriptions of what each course covers
- Hobbies: watching FC Barcelona matches, solving algorithmic problems, going to the cinema, reading
- Achievements: participant, Decentrathon 6.0 (2026); winner, city competition of Pushkin's poems (school years)
- Extracurricular: starred in the short film "Second"
- Projects: Librarium (team project; reading tracker: book list, reading statuses, page progress, star reviews, badges; Angular 17 + Django REST Framework + JWT) https://github.com/Noth1ngsnew/Librarium ; AlmaPass (platform aggregating Almaty city events, QR check-in, NFT rewards on Polygon Amoy testnet, loyalty levels; Django + PostgreSQL + Angular + Solidity; UI in EN/RU/KK) https://github.com/Noth1ngsnew/AlmaPass
- Plans: master's degree abroad; IELTS target 7.5
- Contacts: d_skabekov@kbtu.kz, https://www.linkedin.com/in/skabekov-danial-aa02a4345, https://github.com/Noth1ngsnew
- Privacy statement: what is not published (phone, address, grades, IDs, documents), no cookies/analytics, form sends nothing to a server

CONSTRAINTS
- Semantic HTML5, one h1 per page, skip link, aria-current on nav, visible focus, contrast ≥ 4.5:1, alt text, lang attribute per page, UTF-8, hreflang alternates.
- Language switcher on every page links to the same page in other languages; remember choice in localStorage (try/catch); root redirects to saved language, otherwise shows chooser (works without JS).
- Mobile-first CSS, 320–1920 px, collapsible menu with aria-expanded; menu visible without JS.
- Contact form: name + message, client-side validation with messages from content JSON, then mailto: draft. No server code.
- Subtle reveal animation; disabled under prefers-reduced-motion.
- No CSS frameworks, no external fonts, no third-party scripts, no npm dependencies.
- .htaccess: AddDefaultCharset UTF-8, ErrorDocument 404, security headers inside IfModule, HTTPS redirect (X-Forwarded-Proto aware) left commented until SSL is active.
- Design: clean, restrained, personal; references: karpathy.ai, mihaileric.com.

ACCEPTANCE CRITERIA: AC-01 … AC-14 in docs/01_requirements_design.md.

DELIVER: all files, run the build, check that every page builds and that kk/ru/en have the same keys, then give me a zip of the repo and of dist/.

ADDITIONAL FACTS (my answers):
- Personal photo on the site: no 
- Pushkin competition: was it a recitation contest? year/grade: Yes, 2019, 6 grade
- Decentrathon 6.0: what did my team build / my role (or "leave as participant"): We built Qazaq Loc QA: контроль качества
казахской локализации
Инструмент, который находит ошибки в казахской и узбекской
локализации мобильной игры, и исправленный казахский перевод,
проверенный носителями. I verified the translation is it was correct. 
- Short film "Second": year, lead or supporting role, may I link it? : 2018, Support role, no
