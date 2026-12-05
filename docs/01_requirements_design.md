# TSIS #01 — Vibe-Coded Personal Website
**Student:** Skabekov Danial · Information Systems, 3rd year, KBTU
**Part A:** Requirements (T1), Content & ethics (T2), Design & UML (T3)
**Status:** Draft v1 — 05.12.2026

---

## 1. Requirements baseline (T1)

### 1.1 Target audience and user goals

| Audience | Goal on the site |
|---|---|
| Master's admissions committees (abroad) | Understand education, subjects, projects and motivation quickly, in English |
| Recruiters / internship mentors | See skills, real project repositories and a professional contact |
| KBTU teachers and classmates | Check education, activities, projects; read in Kazakh or Russian |
| Family and acquaintances in Kazakhstan | Read about interests and achievements in Kazakh or Russian |

### 1.2 Scope

**In scope:** a static, three-language (Kazakh, Russian, English) personal website with 6 main pages per language — Home, Education & subjects, Activities & achievements, Projects, Future plans, Contact & privacy — plus a root language chooser and a 404 page. Hosted on a free InfinityFree subdomain over HTTPS.

**Exclusions (not built):** login/authentication, database, private photo area, blog/CMS, comments, analytics or tracking, paid domain or hosting, server-side email sending.

### 1.3 Constraints
- Deadline: complete and submitted on 06.12.2026 23:59 (work planned for 05.12.2026).
- Free tools only: InfinityFree free hosting + subdomain, GitHub, free AI assistant usage. No purchases.
- InfinityFree free plan: static files + PHP, no SSH, outbound mail restricted, a browser security check (JavaScript cookie) on first visit.
- No personal identifiers published (see §2.2).
- Every claim on the site must be true and checked by the student.

### 1.4 Risks

| ID | Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|---|
| R-01 | AI generates fabricated achievements or project details | High | High | Content comes only from content JSON written/checked by the student; review every page against §2.1 |
| R-02 | Incorrect or machine-sounding Kazakh/Russian translation | Medium | High | Student (fluent in Kazakh and Russian) reviews every string; build fails on missing keys |
| R-03 | SSL certificate on InfinityFree not ready in time | Medium | High | Create account early; HTTPS redirect enabled only after the certificate is active |
| R-04 | Deadline overrun (one-day schedule) | High | High | Timeboxed plan; MVP first (iteration 1), polish second (iteration 2) |
| R-05 | Oversharing personal data | Medium | High | Public/private/omitted classification (§2.2) and pre-launch privacy check (test TC-13) |
| R-06 | Hosting downtime / account suspension | Low | Medium | Source in GitHub + release tag; dist folder re-uploadable in minutes |

### 1.5 Functional requirements

| ID | Requirement | Priority |
|---|---|---|
| FR-01 | The Home page shows the student's name, a short introduction (university, major, year) and links to every main section. | Must |
| FR-02 | The Education page shows KBTU, the Information Systems major, the current year (3rd) and the previous school: Sherkhan Murtaza School-Gymnasium, Taraz. | Must |
| FR-03 | The Education section shows all 21 completed subjects as a path by semester (Fall 2024 → Spring 2026, with year of study), plus the 6 subjects of the current semester marked "now"; a button shows a short description of each subject. Subject names come from the official transcript; no grades, GPA, student ID or date of birth are shown. | Must |
| FR-04 | The Activities page shows hobbies, achievements (Decentrathon 6.0 participation with the team project Qazaq Loc QA; winner of the city Pushkin poetry recitation competition, 2019, 6th grade) and extracurricular activity (supporting role in the short film "Second", 2018). | Must |
| FR-05 | The Projects page shows Librarium and AlmaPass with a description, tech stack, team/individual note and a link to the public GitHub repository. | Must |
| FR-06 | The Plans page shows future plans: a master's degree abroad and an IELTS target score of 7.5. | Must |
| FR-07 | The Contact page shows the KBTU e-mail, LinkedIn and GitHub links and a short privacy statement. | Must |
| FR-08 | Every page has a language switcher (ҚАЗ / РУС / ENG) that opens the **same page** in the chosen language. | Must |
| FR-09 | The root URL sends a returning visitor to the last chosen language; without a saved choice (or without JavaScript) it shows a three-language chooser. | Should |
| FR-10 | The Contact page has a message form (name, message) that validates input, shows validation messages in the page language and opens a pre-filled e-mail draft (mailto); nothing is sent to or stored on a server. | Should |
| FR-11 | Every page has the same main navigation with the current page highlighted; on narrow screens the menu collapses behind a menu button. | Must |
| FR-12 | Unknown URLs show a 404 page with text in all three languages and links to each language's Home page. | Should |

### 1.6 Non-functional requirements

| ID | Category | Requirement (measurable) |
|---|---|---|
| NFR-01 | Responsiveness | Layout works from 320 px to 1920 px wide with no horizontal scrolling; tested at 360 px, 768 px and 1366 px. |
| NFR-02 | Usability | Any main page is reachable in one click from any other page; switching language takes one click and keeps the current page. |
| NFR-03 | Accessibility | WCAG 2.1 AA basics: text contrast ≥ 4.5:1, all controls keyboard-reachable with visible focus, "skip to content" link, alt text on images, correct `lang` attribute, animations disabled under `prefers-reduced-motion`. Lighthouse Accessibility ≥ 95. |
| NFR-04 | Privacy | No phone number, home address, date of birth, ID numbers, grades or documents; no cookies set by the site, no analytics or third-party trackers. |
| NFR-05 | Security | Site served only over HTTPS (HTTP → HTTPS redirect); no secrets in the repository; no server-side processing of visitor input; no third-party runtime scripts; basic security headers (nosniff, referrer policy) where the host allows. |
| NFR-06 | Performance | No external (third-party) fonts, frameworks or CDNs; first visit to any page ≤ 200 KB transferred, including self-hosted fonts (excluding the host's security check); Lighthouse Performance ≥ 90 (mobile). *Changed in iteration 1 from "150 KB, system fonts" — see DD-03.* |
| NFR-07 | Maintainability | All text lives in `content/*.json`, separate from templates and CSS; one command (`node build.js`) regenerates the site; a missing translation key stops the build. README and AGENTS.md document the workflow. |
| NFR-08 | Compatibility & encoding | Works in current Chrome, Firefox, Edge and mobile Chrome/Safari; all pages UTF-8 so Kazakh letters (ә, ғ, қ, ң, ө, ұ, ү, һ, і) display correctly on the deployed site. |

### 1.7 User stories and acceptance criteria

**US-01 — First impression.** *As an admissions reader, I want to see who Danial is and where he studies in a few seconds, so that I can decide whether to read further.*
- **AC-01** Given I open the Home page, When it loads, Then I see the name, "KBTU", "Information Systems, 3rd year" and links to all five other pages.
- **AC-02** Given I am on the Home page, When I open Education, Then I see KBTU, the major, the year, the previous school and the list of completed subjects with descriptions.

**US-02 — Language switching.** *As a Kazakh-, Russian- or English-speaking visitor, I want to switch language on any page, so that I can read everything in my language without getting lost.*
- **AC-03** Given I am on any page in one language, When I click another language in the switcher, Then the same page opens in that language with translated navigation, headings, buttons, page title and meta description.
- **AC-04** Given I previously chose a language, When I open the root URL again, Then I am taken to the Home page in that language.

**US-03 — Mobile visit.** *As a visitor on a phone, I want a readable layout and an easy menu, so that I can browse comfortably.*
- **AC-05** Given a 360 px-wide screen, When I open any page, Then there is no horizontal scrolling, text is readable without zoom, and the menu button opens a menu with all pages and the language switcher.

**US-04 — Projects.** *As a recruiter, I want to see real projects with their tech stack and code, so that I can judge practical skills.*
- **AC-06** Given I open Projects, When I read a project card, Then I see a description, tech stack, whether it was a team or individual project, and a GitHub link that opens the correct repository in a new tab.

**US-05 — Contact without oversharing.** *As a visitor, I want to contact Danial easily, so that I can send an offer or question — while he does not have to expose a phone number.*
- **AC-07** Given I am on Contact, When I press Send with an empty name or a message shorter than 10 characters, Then a validation message in the page language appears next to the field and no e-mail draft opens.
- **AC-08** Given valid name and message, When I press Send, Then my e-mail app opens a draft to d_skabekov@kbtu.kz with the subject and my message filled in.
- **AC-09** Given I am on Contact, Then I see a privacy statement explaining what the site does not publish and that it collects no data.

**US-06 — Accessible navigation.** *As a keyboard or screen-reader user, I want to navigate the site without a mouse, so that I can use it fully.*
- **AC-10** Given I use only the keyboard, When I press Tab from the top of a page, Then the first focus is a "Skip to content" link, focus is always visible and every link, button and form field is reachable.
- **AC-11** Given a screen reader, Then every page has a unique descriptive title, the correct `lang` attribute, one `h1`, and meaningful alt text for every non-decorative image.

**US-07 — Interests and plans.** *As a reader, I want to learn about Danial's interests, achievements and plans, so that I understand him beyond grades.*
- **AC-12** Given I open Activities, Then I see the hobbies, both achievements and the short film "Second".
- **AC-13** Given I open Plans, Then I see the master's-abroad goal and the IELTS 7.5 target.

**US-08 — Broken link.** *As a visitor who followed a wrong link, I want a helpful error page, so that I am not stuck.*
- **AC-14** Given I open a URL that does not exist, Then a 404 page in three languages appears with links to each language's Home page.

### 1.8 Prioritized backlog and iterations

| # | Item | Covers | Priority | Iteration |
|---|---|---|---|---|
| B-01 | Requirements, stories, privacy classification | T1, T2 | Must | 1 |
| B-02 | Sitemap, wireframes, UML, architecture | T3 | Must | 1 |
| B-03 | AI-generated first version: build script, templates, CSS, EN content | FR-01–07, FR-11 | Must | 1 |
| B-04 | Kazakh and Russian content + language switcher | FR-08, NFR-08 | Must | 1 |
| B-05 | First deployment to InfinityFree, HTTPS check | NFR-05 | Must | 1 |
| B-06 | Contact form with translated validation (mailto) | FR-10 | Should | 2 |
| B-07 | Root language memory, 404 page | FR-09, FR-12 | Should | 2 |
| B-08 | Accessibility and responsive fixes from testing | NFR-01, NFR-03 | Must | 2 |
| B-09 | Agentic code review and corrections | T7 | Must | 2 |
| B-10 | Animations and extras: role line, counting stats, timeline fill, IELTS ring, theme switch, copy e-mail, back-to-top (reduced-motion safe) | DD-04 | Could | 2 |
| B-11 | Final deployment, release tag, reflection | T8 | Must | 2 |
| B-12 | Additional language (e.g. Turkish) | — | Won't (this release) | — |

**Iteration 1** (MVP): B-01 … B-05 → ends at Checkpoint #03 (prototype).
**Iteration 2** (quality & launch): B-06 … B-11 → ends at Checkpoint #05 (launch).

**Checkpoint log** (reviews held on 05.12.2026 by the owner with the AI assistant; the whole project was completed in one day, so both iterations ran on the same date):

| Checkpoint | Date | Feedback / findings | What changed afterwards |
|---|---|---|---|
| #01 Requirements | 05.12.2026 | Owner reviewed the requirements draft: the film role is supporting (not lead); AlmaPass is a team project; Pushkin competition = recitation, 2019, 6th grade; Decentrathon project and role clarified; Cyrillic name confirmed | FR-04, content inventory and privacy table updated; facts added to the implementation prompt |
| #02 Design | 05.12.2026 | Owner rejected six design directions (template, book page, route, terminal/credits/graph, bento, plain column) and gave reasons | Final design F; DD-03 (Inter after Kazakh glyph checks), DD-04 (dark + light theme); design history §3.7 |
| #03 Prototype | 05.12.2026 | Owner supplied the official transcript: 21 completed subjects, not 7; asked to remove "more" links, show subjects by semester and order the timeline 2018 → 2026 | FR-03 rewritten; semester path; Home shows full sections; transcript used for names only |
| #04 Quality | 05.12.2026 | 18 automated checks, agentic code review (14 findings), owner decisions | 11 accepted, 2 corrected, 2 rejected; defects D-01…D-11 fixed (§6.3) |
| #05 Launch | 05.12.2026 | Hosting outage (FTP login failed) delayed upload; live checks L-01…L-11 passed; Lighthouse 98/100/100/100 | Site live at https://danialskabekov.freedev.app; limitations recorded (§8.4) |

---

## 2. Content, privacy and ethics (T2)

### 2.1 Content inventory

| Item | Page | KK | RU | EN | Source / owner |
|---|---|---|---|---|---|
| Name, intro text | Home | ✔ | ✔ | ✔ | Written by Danial |
| KBTU, Information Systems, 3rd year | Education | ✔ | ✔ | ✔ | Danial (own facts) |
| Sherkhan Murtaza School-Gymnasium, Taraz | Education | ✔ | ✔ | ✔ | Danial (own facts) |
| 21 completed subjects (grouped) + descriptions; 6 current-semester subjects | Education | ✔ | ✔ | ✔ | Subject names from Danial's official transcript (used as a source only, **not published or committed**); descriptions written for the site and approved by Danial |
| Hobbies (FC Barcelona matches, algorithmic problems, cinema, reading) | Activities | ✔ | ✔ | ✔ | Danial |
| Achievement: Decentrathon 6.0 participant (2026), team project Qazaq Loc QA; own role: verifying the Kazakh translation | Activities | ✔ | ✔ | ✔ | Danial; teammates not named |
| Achievement: winner, city Pushkin poetry recitation competition (2019, 6th grade) | Activities | ✔ | ✔ | ✔ | Danial |
| Extracurricular: supporting role, short film "Second" (2018) | Activities | ✔ | ✔ | ✔ | Danial (no link, film stills or crew names — not cleared for publishing) |
| Librarium project (team) | Projects | ✔ | ✔ | ✔ | Danial + teammates; public repo github.com/Noth1ngsnew/Librarium |
| AlmaPass project | Projects | ✔ | ✔ | ✔ | Danial; public repo github.com/Noth1ngsnew/AlmaPass |
| Master's abroad, IELTS 7.5 target | Plans | ✔ | ✔ | ✔ | Danial |
| KBTU e-mail, LinkedIn, GitHub | Contact | ✔ | ✔ | ✔ | Danial's own public accounts |
| Privacy statement | Contact | ✔ | ✔ | ✔ | Written for this site |
| Icons (GitHub, LinkedIn, e-mail, menu) | All | — | — | — | Simple inline SVG drawn for this project; no logos copied |
| Favicon "DS" monogram | All | — | — | — | Created for this project |
| Fonts | All | — | — | — | Inter, SIL OFL 1.1, self-hosted |
| Photographs | — | — | — | — | **None used** in this release |

No photographs, certificates or third-party images are published, so no external ownership needs clearing. FC Barcelona is mentioned only by name; no club logo is used.

### 2.2 Classification of personal details

| Detail | Classification | Reason |
|---|---|---|
| Full name, university, major, year | Public | Needed for the assignment's purpose |
| Previous school name and city | Public | Required content; city level only |
| Completed subjects (names, descriptions) | Public | Required content |
| Grades, GPA, transcripts, student ID, date of birth | **Omitted** | Forbidden by the brief; sensitive. The transcript was used only to copy subject names. |
| Hobbies, achievements, film role | Public | Chosen by the student |
| KBTU e-mail, LinkedIn, GitHub | Public | Professional contact channels |
| Phone number, Telegram, Instagram | **Private** | Not needed; spam/abuse risk |
| Home address, date of birth, IIN, student ID | **Private** | Identity-theft risk; forbidden by the brief |
| Personal photos | **Omitted** | Not required; avoids face-data exposure |
| Names of Librarium / Decentrathon teammates, film crew; link to the film | **Omitted** | Other people — no permission requested; projects described as "team project" instead |
| Certificates / diplomas (scans) | **Omitted** | Contain IDs and signatures |

**Permission for other people:** the site names no other person and shows no one else's photo, so no permissions are needed. If teammates or crew are added later, written permission (e.g. a message) will be obtained first.

### 2.3 Privacy and ethical risk assessment

| Risk | What could go wrong | Control on this site |
|---|---|---|
| Oversharing | Phone, address or ID numbers enable spam, stalking or fraud | Classification table §2.2; only university e-mail published; pre-launch check TC-13 |
| Copyright | Using logos, film stills, photos or templates without a licence | No external images; own inline SVG icons; all code written for this project; licences stated in README |
| False claims | AI "improves" achievements (e.g. turning participation into a win) | Content only from the student's facts; every page read against §2.1; AI-proposed text not accepted without checking |
| Bias in generated text | AI adds clichés, stereotypes or exaggerated self-praise; translations shift meaning or tone between languages | Student rewrites/approves all text; consistent terminology checked across KK/RU/EN |
| Account security | Hosting, GitHub or e-mail account taken over → site defaced | Strong unique passwords and 2FA on GitHub and e-mail; no passwords in repo or submission; FTP credentials never committed |
| Visitor privacy | Collecting messages or tracking visitors | No analytics, no cookies, no server-side form handling; the form only opens the visitor's own e-mail app |

**Contact method:** university e-mail (d_skabekov@kbtu.kz) and professional profiles only. The contact form does not transmit or store any data.

---

## 3. Software design (T3)

### 3.1 Sitemap
Source: `docs/diagrams/sitemap.mmd`. The six main pages exist under `/kk/`, `/ru/` and `/en/` with identical file names, so switching language only replaces the language folder in the URL.

```
/  (root chooser)
├── /kk/  ├── /ru/  ├── /en/
│   ├── index.html        Home
│   ├── education.html    Education & subjects
│   ├── activities.html   Activities & achievements
│   ├── projects.html     Projects
│   ├── plans.html        Future plans
│   └── contact.html      Contact & privacy
└── 404.html  (three languages)
```

### 3.2 Low-fidelity wireframes

**Desktop (≥ 900 px), Home — final design F**
```
+--------------------------------------------------------------------+
| Danial Skabekov   Home Education Activities Projects Plans Contact |
|                                          [ҚАЗ|РУС|ENG] (☼)         |
+--------------------------------------------------------------------+
|                 Information Systems · KBTU · Almaty                |
|                        DANIAL SKABEKOV                             |
|                  I  <build web apps / solve ...>                   |
|                  short intro paragraph                             |
|              [ Get in touch ]   [ See projects ]                   |
+----------------+----------------+----------------+-----------------+
|  3 year        |  21 subjects   |  2 projects    |  3 languages    |
+----------------+----------------+----------------+-----------------+
|  Projects                                                          |
|  +------------------------+-------------------------------------+  |
|  | [app preview drawing]  | Team project · Reading tracker      |  |
|  |                        | Librarium  text  [chips] GitHub ›   |  |
|  +------------------------+-------------------------------------+  |
|  (AlmaPass card, same layout)                                      |
|  Education  [KBTU card] [School card]           All 21 subjects ›  |
|  Activities  o 2026 Decentrathon  o 2019 Pushkin  o 2018 "Second"  |
|              [Barça] [Algorithms] [Cinema] [Reading]               |
|  Plans   (ring 7.5)  Master's degree abroad                        |
|  Contact [e-mail  Copy] [LinkedIn] [GitHub]      Write a message › |
+--------------------------------------------------------------------+
| footer: © · Privacy · GitHub · LinkedIn                    (↑ top) |
+--------------------------------------------------------------------+
```

**Mobile (≤ 600 px)**
```
+----------------------------+
| DS Danial S.   [ENG] [☰]  |
+----------------------------+
| (menu open:)               |
|  Home                      |
|  Education                 |
|  Activities                |
|  Projects                  |
|  Plans                     |
|  Contact                   |
|  ҚАЗ | РУС | ENG           |
+----------------------------+
| H1 Page title              |
| Lead paragraph             |
| +------------------------+ |
| | Card (full width)      | |
| +------------------------+ |
| +------------------------+ |
| | Card (full width)      | |
| +------------------------+ |
+----------------------------+
| Footer links               |
+----------------------------+
```

**Contact page body (both sizes):** contact links list → form (Name, Message, [Send]) with inline error text under each field → privacy statement.

### 3.3 UML diagrams (editable Mermaid source)
- **Sequence diagram** — language switching and returning visitor: `docs/diagrams/sequence-language-switch.mmd`
- **Class / component diagram** — build-time generator and run-time scripts: `docs/diagrams/class-components.mmd`

### 3.4 Architecture
- **Type:** static website generated at build time. A small Node.js script (`build.js`, Node built-in modules only, no npm dependencies) reads text from `content/kk.json`, `content/ru.json`, `content/en.json` and settings from `content/site.json`, fills HTML templates (`src/templates.js`) and writes plain HTML files into `dist/`.
- **Page / component structure:** one shared layout (header with navigation and language switcher, main, footer) + one body template per page. Repeated pieces (project card, subject card, contact link) are small template functions reused across languages.
- **Navigation:** identical menu on every page, current page marked with `aria-current="page"`; on narrow screens a menu button (`aria-expanded`) toggles the menu. Without JavaScript the menu stays visible.
- **Language switching:** each page links to the same file name in the other two language folders, with `hreflang` and `<link rel="alternate">`. A click also stores the choice in `localStorage` (in try/catch). The root page reads the stored choice and redirects; otherwise it shows the chooser.
- **Storage:** no database and no server-side storage. Content is versioned in Git as JSON. The only client-side storage is the language preference.
- **Deployment:** the contents of `dist/` are uploaded to `htdocs/` on InfinityFree via File Manager or FTP. `.htaccess` sets UTF-8, the 404 page, the HTTP→HTTPS redirect and basic security headers.

### 3.5 Design decisions and trade-offs

**DD-01 — Pre-rendered page per language instead of client-side translation.**
*Alternative:* one set of pages that swaps text with JavaScript from a translations file.
*Chosen because:* every language has its own URL, correct `<html lang>`, translated `<title>` and meta description; works without JavaScript; links can be shared in a specific language; faster first paint.
*Trade-off:* 18 generated files and a build step; content changes need a rebuild and re-upload. Mitigated by one-command build and a key check that fails on missing translations.

**DD-02 — mailto-based contact form instead of a PHP form that sends e-mail.**
*Alternative:* PHP `mail()` or an SMTP library on InfinityFree.
*Chosen because:* the free host restricts outgoing mail; no visitor data is stored or processed on the server; no SMTP password/secret is needed; no spam-bot endpoint to protect.
*Trade-off:* the visitor needs an e-mail app or webmail handler; the site cannot confirm delivery. Mitigated by also showing the e-mail address as plain text with a copy-friendly link.

**DD-03 — Plain CSS (no framework) with one self-hosted typeface, Inter.**
*Alternatives:* Bootstrap or Tailwind via CDN; system fonts only; Google Fonts CDN; other typefaces.
*Chosen:* hand-written CSS with custom properties and Inter (SIL OFL 1.1) served from the site itself.
*Why:* the owner asked for a calm, Apple-like look; Inter gives that on every device (system fonts differ between Windows, Android and Apple). Self-hosting avoids third-party requests (NFR-04, NFR-05).
*Verification:* every candidate font was checked with fontTools for the Kazakh letters ә ғ қ ң ө ұ ү һ і. Rejected for missing letters: **Unbounded**, **Manrope**, **JetBrains Mono**, **Martian Mono**; Space Mono and Xanh Mono have no Cyrillic at all. Inter, Golos Text, Literata, IBM Plex Mono, Fira Code and PT Mono pass.
*Trade-off:* first visit downloads ~95 KB of fonts (cached afterwards). Measured first-visit weight: 126–135 KB per page, inside NFR-06 (≤ 200 KB).

**DD-04 — Dark theme by default with a light-theme switch.**
*Chosen because:* the owner chose a soft dark navy look; a switch keeps the site comfortable in bright light. The choice is stored in localStorage (try/catch) and applied before first paint to avoid a flash. Both themes pass the axe-core WCAG 2.1 AA scan (TC-12, TC-17).
*Trade-off:* every colour is defined twice; contrast must be checked in both themes.

### 3.6 Reuse and licences

| Component | Use | Licence |
|---|---|---|
| Node.js runtime (build only) | Runs `build.js` | MIT (not shipped to visitors) |
| Mermaid (diagram rendering, docs only) | Renders `.mmd` diagrams for the report | MIT |
| Inter typeface (woff2 subsets, via Fontsource) | All text | SIL Open Font License 1.1 — `src/assets/fonts/OFL-Inter.txt` |
| Inline SVG icons | Drawn for this project | Project's MIT licence |
| Website code (HTML/CSS/JS/build) | This repository | MIT |
| Website text content | Personal content | © 2026 Danial Skabekov, all rights reserved |

No third-party code is delivered to visitors; the only reused asset is the OFL font Inter, served from the site's own domain.

### 3.7 Visual design and how it was chosen (iteration 1)
The visual design went through several rounds with the owner. Each variant was built as a working page, reviewed and either rejected or refined:

| Round | Variant | Owner feedback | Result |
|---|---|---|---|
| 1 | Generic cards, system fonts (first AI output) | "Can we change the design?" | Rejected: looked like a template |
| 2 | "Book page": serif headings in a margin column | "Make it creative" | Rejected |
| 3 | "The route": illustrated Taraz → Almaty → abroad landscape | "I don't like this variant" | Rejected |
| 4 | Questionnaire (mood, colour, type, home focus) → A Terminal, B Opening credits, C Graph | "Too gimmicky" (second questionnaire) | Rejected |
| 5 | D Bento grid, soft navy, Apple-style | "Looks messy" → tidied → "I don't like bento, I need top to bottom" | Rejected |
| 6 | E Top-to-bottom single column | "Boring, not many features" | Refined into F |
| 7 | **F Top-to-bottom with features** | "Design completed" | **Accepted** |
| 8 | F, after use | "Remove the «Подробнее» links that open separate pages" | Home now shows every section in full (all 21 subjects, contact form, privacy); links removed |
| 9 | F, subjects | "Can the 21 subjects be shown differently?" → chose "by semester (path)" from 4 options | Accordion replaced by a semester timeline with a show/hide descriptions button |
| 10 | F, activities | "Reverse the timeline: start from 2018 to 2026" | Timeline sorted oldest first (2018 → 2019 → 2026) |

**Final design (F).** One calm column read from top to bottom, soft navy (or light) background, Inter. Home: large name with a role line that cycles through what the owner does; a stats strip that counts up (3rd year, 21 subjects, 2 team projects, 3 languages); project showcase cards with small drawn app previews; education cards; a timeline of achievements that fills as you scroll; hobbies with icons; an IELTS ring filled to 7.5/9; contact links with a copy-e-mail button. Inner pages repeat the same sections in full (all 21 subjects in an accordion, the contact form and privacy statement). Site-wide: sticky header with current page marked, reading-progress bar, theme switch, back-to-top button.
**Motion rules:** each animation answers scrolling or a click, or happens once on load; all of it is switched off under `prefers-reduced-motion`, and all content is visible without JavaScript.
