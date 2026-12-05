---
title: "03 — AI Evidence · TSIS #01 · Skabekov Danial"
---

# AI evidence

**Vibe-coding platform / tool:** Claude (claude.ai web and desktop app), **model Claude Opus 5.5**. Free use, no subscription bought for this task.
**Date:** 05.12.2026, times are UTC+5 (Almaty). **Conversation:** one continuous chat from 09:22 to the end of the project.
**How to read this file:** each exchange gives the **exact prompt** as I sent it and the **complete visible response** from the assistant, followed by my evaluation. While answering, the assistant also ran tools: shell commands, file edits, tests, GitHub pushes and browser actions. Those intermediate steps are not part of the visible answer. Their results are in the repository (commits, `docs/`, `tests/`) and in 01_Report.pdf. Files the assistant attached are shown as *[file: name]*.

| # | Time | Stage | Prompt (short) |
|---|---|---|---|
| 1 | 09:22 | Planning | What should I do to complete this TSIS? |
| 2 | 09:50 | Planning → requirements | My facts (education, subjects, hobbies, projects, plans, contacts) |
| 3 | 10:10 | Implementation | Exact initial implementation prompt |
| 4 | 11:17 | Design refactoring | "But it looks boring not many features" |
| 5 | 11:36 | Debugging | Screenshot: "Upload failed: FTP login failed" |
| 6 | 12:25 | Testing | "Try again with the built-in browser" |
| 7 | 11:59 | Review | Code-review prompt |
| 8 | 12:01 | Review → refactoring | "ok" (decide and apply the review) |

# Exchange 1 — Planning

**Prompt** (with the assignment PDF `Lesson_14_-_Software_Engineering_-_TSIS_01.pdf` attached):

> What should I do to complete this TSIS?

**Response:**

> **Heads up: the deadline is tomorrow, December 6, 2026 at 23:59:59.** That gives you about 38 hours. This is a large assignment, and the slides say there's no resubmission if it's incomplete or in the wrong format. Plan to finish today and tomorrow.
>
> **What you're building:** You're building a personal website in **Kazakh, Russian and English** (or your native language in place of Kazakh/Russian). It has to work on desktop and mobile, be built with an AI coding tool, and be hosted for free on **InfinityFree** over HTTPS. Don't pay for hosting, a domain or a subscription. The website alone isn't enough. The slides say a site without engineering evidence counts as incomplete, so the documentation weighs as much as the code.
>
> **The site must include:** a home page with an intro and a language switcher; education: KBTU, your major, your previous high school; completed subjects or a learning portfolio; hobbies, achievements and extracurricular activities; projects or other evidence of skills; future plans; contact links and a short privacy statement. Don't publish your phone number, home address, grades, ID numbers or documents. A login is optional. If you add one, it needs real access control and a threat model, or it earns no credit.
>
> **The 8 tasks:**
> 1. Requirements: ≥8 functional and ≥6 non-functional requirements, ≥6 user stories with Given/When/Then criteria, IDs like FR-01, NFR-01, US-01 and AC-01, a prioritized backlog and at least 2 iterations.
> 2. Privacy and ethics: a content inventory listing the source of every photo and icon, each personal detail marked public, private or omitted, and a short risk assessment covering oversharing, copyright, false claims, AI bias and account security.
> 3. Design: a sitemap and low-fidelity wireframes for desktop and mobile; one use-case or sequence diagram and one component or class diagram, in Mermaid or PlantUML source; an explanation of the architecture and how language switching works; at least 2 design decisions with their trade-offs.
> 4. Implementation: generate the first version with an AI tool, such as Bolt.new on free tokens, and save the exact first prompt and its output; use a GitHub repo with meaningful commits, plus README.md and AGENTS.md; clean out placeholder text, unused code and anything the AI made up.
> 5. Three languages: every label, button, message and page title translated, a working language switcher on every page, `lang` attributes and UTF-8. Check the Kazakh letters on the live site.
> 6. Testing: at least 12 tests covering navigation, language switching, responsive layout, links, forms, accessibility, browsers and the live site; a traceability table linking each acceptance criterion to a test and its result; at least one test by another person; a security review: HTTPS, input validation, secrets and backups.
> 7. AI workflow: at least 6 AI exchanges saved in full, one for each of planning, implementation, testing, debugging, refactoring and review. Also ask an AI agent to review your code, then document 3 accepted, 1 corrected and 1 rejected suggestion with your reasons.
> 8. Launch: upload the site to the `htdocs` folder through InfinityFree's File Manager, test the live URL, tag the release and take screenshots. Then write a 400–600 word reflection.
>
> **What to submit:** `01_Report.pdf` (tasks 1, 2, 3, 6 and 8), `02_` repository link, `03_AI_Evidence.pdf` (the 6+ exchanges with full prompts and responses, your evaluation of each, the platform name and dates), `04_Demo.txt` (HTTPS URL, final commit ID, test credentials only if you added a login, and known limitations). Email it to **kibo.kz.contact.01@gmail.com** with the subject `Software Engineering - TSIS #01 - Surname Name`. Don't send it to z.aldamuratov@kbtu.kz, not even as a CC. Never include passwords for your own accounts.
>
> **Suggested order for the next 38 hours:** 1. Today, morning: write the requirements, user stories, backlog, content inventory and privacy notes. Draw the sitemap, wireframes and the 2 diagrams. 2. Today, afternoon: set up the repo and generate the site with AI from your requirements. Save every prompt as you go. Clean up the code, finish the translations, then sign up for InfinityFree and deploy early. 3. Today, evening: run the 12+ tests, ask a friend to test it, get the AI code review and fix what it finds. 4. Tomorrow: tag the release, take screenshots, write the reflection, put the report and AI-evidence PDFs together, write the demo file and send everything well before midnight.
>
> I can do a lot of this with you. I can draft the requirements and user stories, write the Mermaid diagrams, build the trilingual site, set up the traceability table or review your code. Tell me your major, interests and what you're comfortable publishing, and I'll start with the requirements.

**Evaluation:** Useful and correct. It found the real deadline and the submission rules, which are easy to miss: the separate e-mail address and "no resubmission". I checked it against the PDF slides 17–54, and every task and file name matches. One point needed my decision: it suggested Bolt.new as an example. I used Claude itself as the coding platform and recorded that here. I then asked to finish everything in one day.

# Exchange 2 — Planning → requirements

**Prompt:**

> 1. Skabekov Danial, Information Systems, 3 year
> 2. Шерхан Мұртаза атындағы мектеп-гимназиясы, Тараз
> 3. ADS, Calculus 1 and 2, Principle of Programming 1 and 2, Database, Intro to ML
> 4. Hobbies: Watching Barcelona's matches, Solving Algorithmic Problems, Going to the cinema, Reading. Achievements: Participated at Decentrathon 6.0 in 2026, Won City competition featuring Pushkin's poems back in school. Extracurricular activities: Starred in the short film "Second."
> 5. Librarium: https://github.com/Noth1ngsnew/Librarium , ALmaPass: https://github.com/Noth1ngsnew/AlmaPass
> 6. To enroll in a master's program abroad, To get a score of 7.5 on Ielts.
> 7. d_skabekov@kbtu.kz, www.linkedin.com/in/skabekov-danial-aa02a4345, https://github.com/Noth1ngsnew
> 8. I can speak Kazakh well enough
> 9. Don't know, Infinity no, but Github yes

**Response:**

> *[file: 01_requirements_design.md]*
>
> I've drafted tasks 1–3 in **01_requirements_design.md**: 12 functional and 8 non-functional requirements; 8 user stories with 14 acceptance criteria and a backlog split into 2 iterations; the privacy and ethics section; the sitemap, wireframes, two Mermaid diagrams, the architecture and 3 design decisions. Skim it for anything untrue about you.
>
> I looked at your two repos on GitHub so the project descriptions match. Librarium is listed as a team project because it has three members.
>
> **Next: the AI-generated first version.** Task 4 needs an exact first prompt and its first output saved. To make that a real, recorded exchange, copy the prompt below, fill in the 4 lines at the bottom, and send it back to me as your next message. I'll then build the whole site from it. For your AI-use record, the tool is **Claude (claude.ai)** and the model is **Claude Opus 5.5**.
>
> *[the implementation prompt — reproduced word for word as the prompt of Exchange 3, without the owner's answers]*
>
> **While I build, do these in parallel:** 1. InfinityFree: sign up, create a hosting account with a free subdomain, and open SSL Certificates in the dashboard to request a certificate for it. The certificate can take a while to issue, so start it now. 2. GitHub: create a public empty repository, for example `personal-website`, with no README, and send me its name.

**Evaluation:** Very useful. It turned my short list into full requirements and design in one step, and it checked my real GitHub repositories instead of guessing what the projects do. It also left the unknown facts as questions instead of inventing them: the photo, the Pushkin details, Decentrathon and the film. Problem found: it first assumed I had the *lead* role in the film, and I corrected that to *supporting* in the next prompt. Verified by reading the whole requirements document; later the checkpoint log, §1.8 of the report, records the changes.

# Exchange 3 — Implementation (exact initial prompt)

**Prompt** (exact; also saved in `docs/prompts/01_initial_implementation_prompt.md`):

> Build the first version of my personal website from my requirements and design (docs/01_requirements_design.md in our project folder).
>
> CONTEXT
> - Me: Skabekov Danial, KBTU, Information Systems, 3rd year. Course: Software Engineering, TSIS #01.
> - Hosting: InfinityFree free plan (static files in htdocs/, Apache .htaccess, no SSH, outgoing mail restricted).
> - Languages: Kazakh (kk), Russian (ru), English (en). I am fluent in Kazakh and Russian and will review all translations.
>
> REPOSITORY MAP (create this)
> - content/site.json      languages, page slugs, contacts, project URLs
> - content/kk.json, ru.json, en.json   ALL visible text: meta titles/descriptions, nav, page texts, buttons, validation messages
> - src/templates.js       layout + page templates (no text hard-coded except data from content)
> - src/assets/styles.css, src/assets/main.js, src/assets/favicon.svg
> - src/static/.htaccess, root index.html chooser, 404.html come from templates
> - build.js               Node built-ins only, writes dist/; fails if any language is missing a key that en.json has
> - README.md, AGENTS.md, LICENSE (MIT for code; text content © Danial Skabekov)
>
> PAGES (same 6 in /kk/ /ru/ /en/): index, education, activities, projects, plans, contact. Plus root chooser and 404.
>
> CONTENT (use ONLY these facts; do not invent anything — no grades, no extra achievements, no dates I didn't give):
> - School: Шерхан Мұртаза атындағы мектеп-гимназиясы, Taraz
> - Completed subjects: Algorithms and Data Structures, Calculus 1, Calculus 2, Principles of Programming 1, Principles of Programming 2, Databases, Introduction to Machine Learning — short neutral descriptions of what each course covers
> - Hobbies: watching FC Barcelona matches, solving algorithmic problems, going to the cinema, reading
> - Achievements: participant, Decentrathon 6.0 (2026); winner, city competition of Pushkin's poems (school years)
> - Extracurricular: starred in the short film "Second"
> - Projects: Librarium (team project; reading tracker: book list, reading statuses, page progress, star reviews, badges; Angular 17 + Django REST Framework + JWT) https://github.com/Noth1ngsnew/Librarium ; AlmaPass (platform aggregating Almaty city events, QR check-in, NFT rewards on Polygon Amoy testnet, loyalty levels; Django + PostgreSQL + Angular + Solidity; UI in EN/RU/KK) https://github.com/Noth1ngsnew/AlmaPass
> - Plans: master's degree abroad; IELTS target 7.5
> - Contacts: d_skabekov@kbtu.kz, https://www.linkedin.com/in/skabekov-danial-aa02a4345, https://github.com/Noth1ngsnew
> - Privacy statement: what is not published (phone, address, grades, IDs, documents), no cookies/analytics, form sends nothing to a server
>
> CONSTRAINTS
> - Semantic HTML5, one h1 per page, skip link, aria-current on nav, visible focus, contrast ≥ 4.5:1, alt text, lang attribute per page, UTF-8, hreflang alternates.
> - Language switcher on every page links to the same page in other languages; remember choice in localStorage (try/catch); root redirects to saved language, otherwise shows chooser (works without JS).
> - Mobile-first CSS, 320–1920 px, collapsible menu with aria-expanded; menu visible without JS.
> - Contact form: name + message, client-side validation with messages from content JSON, then mailto: draft. No server code.
> - Subtle reveal animation; disabled under prefers-reduced-motion.
> - No CSS frameworks, no external fonts, no third-party scripts, no npm dependencies.
> - .htaccess: AddDefaultCharset UTF-8, ErrorDocument 404, security headers inside IfModule, HTTPS redirect (X-Forwarded-Proto aware) left commented until SSL is active.
> - Design: clean, restrained, personal; references: karpathy.ai, mihaileric.com.
>
> ACCEPTANCE CRITERIA: AC-01 … AC-14 in docs/01_requirements_design.md.
>
> DELIVER: all files, run the build, check that every page builds and that kk/ru/en have the same keys, then give me a zip of the repo and of dist/.
>
> ADDITIONAL FACTS (my answers):
> - Personal photo on the site: no
> - Pushkin competition: was it a recitation contest? year/grade: Yes, 2019, 6 grade
> - Decentrathon 6.0: what did my team build / my role (or "leave as participant"): We built Qazaq Loc QA: контроль качества казахской локализации. Инструмент, который находит ошибки в казахской и узбекской локализации мобильной игры, и исправленный казахский перевод, проверенный носителями. I verified the translation is it was correct.
> - Short film "Second": year, lead or supporting role, may I link it? : 2018, Support role, no

**Response** (first usable output):

> *[files: site-upload-htdocs.zip, danial-site-repo.zip]*
>
> The first version of your site is built and tested, and it's the "first usable output" for task 4.
>
> **What's in it:** 6 pages in each of Kazakh, Russian and English, plus a language chooser at the root address and a 404 page in all three languages; a language switcher on every page that opens the same page in the other language, and remembers your choice; a collapsible menu on phones, automatic dark mode, and a gentle fade-in that switches off for people who turn off animations in their phone or computer settings; a contact form that checks the fields, shows error messages in the page's language, and opens an email draft; it sends nothing itself. All text lives in `content/kk.json`, `ru.json` and `en.json`. The build stops if a language is missing anything, so untranslated text can't get through.
>
> **Tested:** an automated script ran 15 checks, and all of them pass. They cover every page and link, 54 language switches, the form in all three languages, the phone menu, keyboard use, and widths from 320 to 1920px. They also include an accessibility scan with 0 WCAG 2.1 AA violations. The repository has 7 meaningful commits and a tag for this first version. README.md, AGENTS.md and the MIT license are included.
>
> **Please check these 4 things, because only you know them:** 1. Your name in Cyrillic: I wrote Даниал Скабеков. Is that spelled right? 2. AlmaPass: was it a team project or individual? The card shows nothing until you tell me. 3. Subject descriptions: they're general summaries of what those courses usually cover. Tell me if any don't match what you actually studied. 4. Kazakh and Russian text: skim it for anything that sounds unnatural.
>
> **Do this now (about 20 minutes):** 1. Deploy: in InfinityFree, open File Manager, then `htdocs`. Delete the default files, then Upload & Unzip `site-upload-htdocs.zip` there. 2. GitHub: send me the name of your empty public repository and I'll push all 7 commits and the tag there directly.

**Evaluation:** A working first version that followed every constraint and used **only** my facts. The four open questions were honest instead of invented. Problems found by the assistant's own screenshots before it delivered: the Russian desktop menu wrapped onto two lines, and the main content had no top padding because of a CSS specificity conflict. Both were fixed in the same exchange (defects D-01, D-02). I verified the Cyrillic name, set AlmaPass to "team" and approved the translations with the review sheet. The output is preserved as tag `v0.1-first-ai-version`.

# Exchange 4 — Design refactoring

**Prompt:**

> But it looks boring not many features

**Response:**

> *[files: F-1-hero.png, F-2-projects.png, F-4-timeline.png, F-5-contact-light.png, F-6-phone.png]*
>
> Here's **Variant F**: the same top-to-bottom layout as E, now with plenty to see and do. It's at the top of the variants card, and the F-...png screenshots show some of it.
>
> **What's on the page, top to bottom:** 1. Opening screen: your big name, with the line "I ___" cycling through what you do: build web apps → solve algorithmic problems → check Kazakh localisation → … 2. Stats strip: 3 (year) · 7 (subjects) · 2 (projects) · 3 (languages), counting up as you scroll to it. 3. Projects: large cards for Librarium and AlmaPass, each with a small drawn picture of the app. Librarium shows a reading progress bar and stars; AlmaPass shows event cards, a QR code and an NFT badge. 4. Education: KBTU and your school, then your subjects as a list you can tap open to read each description. 5. Beyond lectures: a 2026 → 2019 → 2018 timeline whose line fills in as you scroll, then your 4 hobbies with icons. 6. Next: a ring filled to 7.5 out of 9 for your IELTS goal, next to your master's plan. 7. Contact: email with a Copy button, LinkedIn, GitHub, and the message form with error checking.
>
> **It also has:** a menu that highlights the section you're in, a reading-progress line at the very top, a sun button to switch to a light theme, and a back-to-top button.
>
> Scroll through it in the preview, since the motion doesn't show in screenshots. Reply "F OK" or tell me what to change. Once you approve, I'll apply it to the whole site in all three languages, with the extra pages the assignment needs, and then we deploy.

**Evaluation:** This was the turning point of the design after six rejected directions. The assistant built working variants instead of describing them, so I could judge them in the browser. The features are real and accessible: the theme switch is remembered, and there is no motion under reduced-motion settings. Problems: the first stats said **7** subjects. After I sent my transcript this became **21**, and later the code review made the number computed from data (CR-09). The role line originally cycled forever, and the review flagged it as a WCAG 2.2.2 issue (CR-03, fixed). I approved F ("Ok design completed"), then refined it myself: removed the "more" links, showed the subjects by semester and put the timeline from 2018 to 2026.

# Exchange 5 — Debugging (deployment)

**Prompt** (screenshot of the InfinityFree File Manager, no text):

> *[screenshot: Upload Files → Folder → "Upload failed: FTP login failed", progress "Creating folder structure… 0%"]*

**Response:**

> "FTP login failed" isn't your mistake. The File Manager logs into your hosting with FTP behind the scenes, and that login is failing, usually for one of these reasons: 1. The account is brand new. FTP often needs 10–30 minutes, sometimes longer, after creation before it accepts logins. 2. InfinityFree's outage. The "Control Panel unreachable" banner from earlier affects the same systems. 3. An old File Manager session, if the tab was opened before the account was ready.
>
> **Try this:** Close the error and the File Manager tabs. Go to the InfinityFree dashboard, then Hosting Accounts, then your account, and check that the status says Active. Click File Manager again from there, which opens a fresh session, and open the `htdocs` folder. Upload with Zip & Extract instead of Folder, and choose `site-upload-htdocs.zip`. It's one file, so it's faster and safer. If it still fails, wait 15 minutes and try again. You can see whether the outage is over with View Status Page.
>
> **Don't wait idle in the meantime.** Send me your GitHub repository name. I'll push the code and run the AI code review (task 7) now, so nothing is blocked by InfinityFree.
>
> 📸 Keep this error screenshot as `00_ftp_login_failed.png`. Together with the outage banner, it's real evidence for the "hosting limitations" part of the report.

**Evaluation:** Correct diagnosis. The cause was on InfinityFree's side: the failure repeated with Zip & Extract at 11:54, and the File Manager then showed an empty root, which also matches. The advice to keep working in parallel saved about 30 minutes, because the GitHub push and the code review were done while the hosting was down. Verified when the upload worked at 12:17 without any change on my side. One wrong assumption earlier in the chat: the assistant told me to request an SSL certificate. InfinityFree answered that free subdomains already use a system-wide certificate, and the assistant then adapted (HTTPS redirect enabled in the review, CR-01).

# Exchange 6 — Testing (live site)

**Prompt:**

> Try again with the built-in browser

**Response:**

> I checked the live site in the built-in browser. **Everything works on https://danialskabekov.freedev.app**, and I saved screenshots of the live site:
>
> | Check | Result |
> |---|---|
> | `http://` → `https://` redirect | ✅ |
> | 18 pages: status 200, UTF-8, correct `lang`, one heading, unique titles | ✅ |
> | 18 internal links, CSS, JS, icon, font | ✅ all 200 |
> | Non-existent page | ✅ 404 in three languages |
> | Security headers (CSP, nosniff, X-Frame-Options, Referrer-Policy) | ✅ |
> | `/assets/` folder | ✅ closed (403) |
> | Kazakh letters ә ғ қ ң ө ұ ү і from the Inter font | ✅ |
> | Form: errors in Kazakh, focus on the first field | ✅ |
> | Theme toggle, «Показать описания», mobile menu at 375px with no horizontal scroll | ✅ |
>
> **Screenshots:** I took #2 (English home, desktop) and #3 (Kazakh «Білім» page, phone) myself from the live site, so you don't need to take those. #1 is the File Manager screenshot you already sent. Now I'll run Lighthouse (#5) myself as well.
>
> **Lighthouse (📸 #5) is done too**, on the mobile profile: EN Home — Performance 98, Accessibility 100, Best Practices 100, SEO 100; KK «Білім» — 98 / 100 / 100 / 100. I ran it on the same build locally: my tools can't reach InfinityFree from outside, and its anti-bot check also blocks automated tools. That's noted in the report.

**Evaluation:** Strong evidence for the deployed-site checks (L-01…L-11). The assistant explained two console errors honestly: they came from its own deliberate test requests (the 404 test and the blocked `/assets/` folder), not from the site. It also reported a real limitation: `.woff2` fonts are served without a content type, though they still load. One weakness: Lighthouse could not run against the live host, only against the identical build. I opened the live site in Safari myself, which counts as a second browser.

# Exchange 7 — Review (agentic code review)

**Prompt:**

> Act as a code reviewer for my personal website repository (danial-site). Review the code against:
> 1. My requirements and acceptance criteria (docs/01_requirements_design.md: FR-01…FR-12, NFR-01…NFR-08, AC-01…AC-14)
> 2. Security (HTTPS, input handling, XSS/escaping, secrets, .htaccess headers, third-party code)
> 3. Accessibility (WCAG 2.1 AA: keyboard, focus, contrast in both themes, screen readers, reduced motion)
> 4. Maintainability (structure, duplication, content/presentation separation, build script, tests)
>
> Files to review: build.js, src/templates.js, src/assets/main.js, src/assets/styles.css, src/static/.htaccess, content/*.json, tests/smoke_test.py, README.md, AGENTS.md.
>
> For each finding give: ID (CR-01…), file and line, severity (high/medium/low), what is wrong, why it matters, and a concrete suggested fix. Do not fix anything yet — list findings only, most severe first. I will decide which to accept, correct or reject.

**Response:** 14 findings, CR-01 to CR-14, each with file:line, severity, problem, why it matters and fix. They are reproduced in full in 01_Report.pdf §7.3 and in `docs/02_code_review.md`. Summary as given:

> High — CR-01 `.htaccess:32-35`: the HTTP→HTTPS redirect is commented out. Medium — CR-02 `styles.css:251-252`: back-to-top hidden only with opacity, keyboard focus still reaches it (*reproduced: on /en/plans.html the 16th Tab press focuses an invisible button*); CR-03 `main.js:93`: role line changes every 2.6 s forever, no pause (WCAG 2.2.2); CR-04 `smoke_test.py:124-132`: TC-08 checks its own expected string, can never fail; CR-05 `README.md:6, 46`: placeholder `YOUR-SUBDOMAIN`; CR-06 `styles.css:272`: printed Home page blank (*reproduced: 22 of 22 blocks opacity 0*); CR-07 `site.json:2`: empty baseUrl, relative hreflang, no canonical. Low — CR-08 ignores `prefers-color-scheme`; CR-09 duplicated facts (7.5, ring .167, stats); CR-10 build does not compare `{placeholders}`; CR-11 copy button announced only as "Copy"; CR-12 no `Options -Indexes`; CR-13 outdated comment; CR-14 self-hosted font ~95 KB.

**Evaluation:** A good review. Every finding pointed to a real line, and two were reproduced in a browser before being reported, so I could trust them. The review was honest about severity: only one was high. I verified each finding myself before deciding (Exchange 8).

# Exchange 8 — Review decisions and refactoring

**Prompt:**

> ok

*(In reply to: "If you want, I can propose decisions with reasons, and you check and confirm.")*

**Response:**

> Here's my proposal. The decisions are yours, so tell me if you disagree with any. Accept (10): CR-01, CR-02, CR-03, CR-04, CR-05, CR-06, CR-07, CR-10, CR-11, CR-12, CR-13. These are real problems with clear fixes. Correct (1): CR-09. The idea is right, but the suggested fix is flawed. Counting subjects from names wouldn't work: "English" and "English (part 2)" are the same subject. So repeat courses get an explicit `repeat` mark instead. Reject (2): CR-14: the font was your design choice. Every page still loads in 126–135 KB, within the 200 KB limit, and system fonts look different on each device. CR-08: you explicitly chose dark navy as the look. Following the system setting would show most Mac and iPhone users the light version. The switch exists and is remembered.
>
> *[after applying the fixes:]* The tests caught a real accessibility problem in my CR-11 fix. In Russian the button shows "Копировать" but its new label was "Скопировать адрес почты". WCAG 2.5.3 requires the spoken label to contain the visible word, and these don't match. I'll fix the wording. … Confirmed: all 22 blocks are visible when printed, so CR-06 is fixed. …
>
> Задание 7 (AI-ревью кода) выполнено: **11 принято, 2 исправлено, 2 отклонено**. Требование — минимум 3, 1 и 1. *(The rest of the message lists the fixes: HTTPS redirect, keyboard focus, role line, print, computed numbers, real mailto test, placeholder check; the corrected CR-09 and CR-11; the rejected CR-08 and CR-14; and asks me to merge pull request #1.)*

**Evaluation:** The decisions are mine and I agree with them. The proposal admitted that one of its own suggestions (CR-11) was wrong in Russian, and our automated accessibility checks caught it, which is a good example of verifying AI output. **Final: 11 accepted, 2 corrected (CR-09, CR-11), 2 rejected (CR-08, CR-14).** The full decision table with evidence is in 01_Report.pdf §7.4. Verified with 18/18 automated checks and targeted re-tests (Tab walk, print media, placeholder test). The changes were merged through GitHub pull request #1.

# Overall evaluation of the AI workflow
- **What worked:**
  - Giving the AI the real requirements and constraints (context engineering) produced a correct first version.
  - Asking it to list findings before fixing kept me in control of the decisions.
  - Building working variants made design decisions fast.
- **What I had to correct:**
  - assumed facts (lead role, 7 subjects);
  - fonts that looked fine but lacked Kazakh letters;
  - an SSL step that was unnecessary for free subdomains;
  - one review fix that broke accessibility in Russian.
- **How I verified:**
  - 18 automated checks after every change;
  - screenshots;
  - the live site in two browsers;
  - Lighthouse;
  - my own review of all Kazakh and Russian text;
  - the official transcript for subject names.
