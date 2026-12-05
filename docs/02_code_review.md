# Agentic code review (T7)

**Reviewer:** Claude (claude.ai), model Claude Opus 5.5 — acting as code-review agent
**Date:** 05.12.2026 · **Commit reviewed:** b8cf33f · **Scope:** build.js, src/templates.js, src/assets/main.js, src/assets/styles.css, src/static/.htaccess, content/*.json, tests/smoke_test.py, README.md, AGENTS.md
**Method:** read the files against FR/NFR/AC in `docs/01_requirements_design.md`; findings CR-02 and CR-06 were reproduced with Playwright before reporting.

| ID | File:line | Severity | Area | Finding | Why it matters | Suggested fix |
|---|---|---|---|---|---|---|
| CR-01 | src/static/.htaccess:32-35 | High | Security, NFR-05 | The HTTP→HTTPS redirect is commented out, so the site is also served over plain HTTP. | NFR-05 requires HTTPS only; the brief requires the HTTPS version; the clipboard API (copy e-mail) only works on HTTPS. | The free subdomain is covered by InfinityFree's system-wide certificate, so enable the four Rewrite lines (keep the X-Forwarded-Proto check). |
| CR-02 | src/assets/styles.css:251-252 | Medium | Accessibility (WCAG 2.4.7) | The back-to-top button is hidden only with `opacity: 0`, so it stays in the Tab order. Reproduced: on /en/plans.html the 16th Tab press focuses an invisible button. | Keyboard users lose sight of the focus (AC-10). | Hide it with `visibility: hidden` (removes it from the Tab order) and show it with `visibility: visible`. |
| CR-03 | src/assets/main.js:93 | Medium | Accessibility (WCAG 2.2.2) | The hero role line changes every 2.6 s forever; there is no way to pause it unless the OS "reduce motion" setting is on. | WCAG 2.2.2 (Pause, Stop, Hide) applies to automatically updating content that lasts more than 5 s. | Stop after one full cycle, and pause while the line is hovered or focused. |
| CR-04 | tests/smoke_test.py:124-132 | Medium | Tests | TC-08 builds the expected mailto string from the form's own data attributes and checks that string, not the link the script actually opens. The test cannot fail if `main.js` builds a wrong link. | False confidence in AC-08. | Make `main.js` record the link it opens (e.g. `form.dataset.lastHref`) and assert on that, including the encoded subject and body. |
| CR-05 | README.md:6, 46 | Medium | Maintainability, T4 | Placeholder text `YOUR-SUBDOMAIN` remains in the README. | The brief asks to remove placeholder text; the live URL is evidence for T8. | Replace with https://danialskabekov.freedev.app. |
| CR-06 | src/assets/styles.css:272 | Medium | Robustness | Sections hidden by the reveal animation stay invisible when the page is printed. Reproduced: in print media all 22 `.reveal` blocks on Home have opacity 0. | A recruiter printing the page gets mostly blank sheets. | In `@media print` add `.reveal { opacity: 1 !important; transform: none !important; }`. |
| CR-07 | content/site.json:2; src/templates.js:37-41 | Medium | SEO, FR-08 | `baseUrl` is empty, so `hreflang` alternates and `x-default` are relative URLs, and no canonical URL is produced. | Search engines expect absolute hreflang URLs; language versions may not be linked correctly. | Set `baseUrl` to https://danialskabekov.freedev.app and also emit `<link rel="canonical">`. |
| CR-08 | src/assets/main.js:14 | Low | Accessibility, usability | With no saved choice the site is always dark; the visitor's OS preference (`prefers-color-scheme: light`) is ignored. | Visitors who need a light theme must find the switch first. | When nothing is saved, follow `prefers-color-scheme`. |
| CR-09 | src/templates.js:176; src/assets/styles.css:216, 218; content/*.json (home.stats) | Low | Maintainability | Facts are duplicated: "7.5" and the ring fill (.167 = 1 − 7.5/9) are hard-coded in template and CSS; stats numbers (21 subjects, 2 projects) are typed in content instead of computed. | Changing the IELTS goal or adding a project needs edits in several places and can drift. | Put the score in `site.json`, compute the dash offset in the template; compute subject/project counts in `build.js`. |
| CR-10 | build.js:19-34 | Low | Maintainability, i18n | The translation check compares keys and types but not placeholders such as `{email}`, `{min}`, `{year}`. | A translation that drops `{email}` would silently remove the address from the message. | Also check that each string contains the same `{placeholders}` as English. |
| CR-11 | src/templates.js:186 | Low | Accessibility | The copy button's accessible name is only "Copy". | Out of context (e.g. a screen-reader button list) it does not say what is copied. | Add `aria-label` "Copy e-mail address" (translated). |
| CR-12 | src/static/.htaccess | Low | Security | Directory listing is not disabled, so /assets/ and /assets/fonts/ could list their files. | Small information exposure. | Add `Options -Indexes` (InfinityFree supports it). |
| CR-13 | src/templates.js:96 | Low | Maintainability | Comment still says Home sections have "a link to its page"; those links were removed. | Misleading for the next developer or agent. | Update the comment. |
| CR-14 | src/assets/fonts/*, styles.css:8-19 | Low | Performance | Self-hosted Inter adds ~95 KB on the first visit; system fonts would make pages ~40 KB. | Slower first load on mobile data. | Switch to the system font stack. |

## Decisions (owner)
Decisions proposed by the AI with reasons, checked and approved by Danial. Every change was verified (build + 18 automated checks + targeted checks below).

| ID | Decision | Reason | Evidence after the change |
|---|---|---|---|
| CR-01 | **Accepted** | NFR-05 and the brief require HTTPS; the free subdomain already has a certificate. | `.htaccess` redirect enabled (X-Forwarded-Proto aware); check on the live site after upload. |
| CR-02 | **Accepted** | Real keyboard trap for sighted keyboard users (AC-10). | Re-ran the Tab walk on /en/plans.html: the hidden button is no longer reached. |
| CR-03 | **Accepted** | WCAG 2.2.2. | Role line shows all 5 roles once, then stays on the first; pauses on hover/focus. |
| CR-04 | **Accepted** | The old test could never fail. | TC-08 now reads `data-last-href` set by main.js and compares the full encoded mailto link. |
| CR-05 | **Accepted** | Placeholder text must not ship. | README shows https://danialskabekov.freedev.app. |
| CR-06 | **Accepted** | Printed CV pages were blank. | In print media 0 of 22 sections are invisible (was 22 of 22); PDF export contains all sections. |
| CR-07 | **Accepted** | Correct language alternates. | Pages now have absolute hreflang links and `<link rel="canonical">`. |
| CR-09 | **Corrected** | The idea was right, the suggested fix was not: counting subjects from names would count "English" and "English (part 2)" as two subjects, and setting the ring value through an inline `style` attribute would be blocked by our CSP (`style-src 'self'`). | Repeat courses carry an explicit `"repeat": true`; stats are computed in the template (3 / 21 / 2 / 3); the IELTS score and maximum live in `site.json`; the ring offset is an SVG attribute and is animated through the CSSOM, which CSP allows. |
| CR-10 | **Accepted** | Silent loss of the e-mail address in a translation. | Test: removing `{email}` from the Kazakh status message now stops the build with "placeholders none differ from en ({email})". |
| CR-11 | **Corrected** | Applying the suggestion literally broke accessibility in Russian: the new label "Скопировать адрес почты" no longer contained the visible word "Копировать" (WCAG 2.5.3 Label in Name). Found by our own axe-core checks TC-12/TC-17. | Labels now start with the visible word in every language ("Copy e-mail address", "Копировать адрес почты", "Пошта мекенжайын көшіру"); 0 axe violations. |
| CR-12 | **Accepted** | Small information exposure. | `Options -Indexes` added. |
| CR-13 | **Accepted** | Outdated comment. | Comment updated. |
| CR-08 | **Rejected** | The owner deliberately chose a dark navy identity (design round 4–7). Following the OS setting would show most Apple users the light version. The light theme is one click away and remembered (TC-16), and both themes pass WCAG AA (TC-12, TC-17). | — |
| CR-14 | **Rejected** | DD-03: the owner chose an Apple-like look; system fonts differ between Windows, Android and Apple, and not all have tested Kazakh glyphs. The measured first visit is 126–135 KB per page, inside NFR-06 (≤ 200 KB), and the font is cached afterwards. | Page weight measurements in the report (T6). |

**Totals:** 11 accepted, 2 corrected, 2 rejected (requirement: ≥ 3 / ≥ 1 / ≥ 1).
