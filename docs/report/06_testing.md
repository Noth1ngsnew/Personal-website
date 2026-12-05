# 6. Testing, security and quality (T6)

## 6.1 Test overview
Testing was done at three levels:

- **Automated:** 18 checks in `tests/smoke_test.py`. They use Playwright in headless Chrome and the axe-core WCAG 2.1 A/AA engine on all 18 pages, in both themes. They are re-run after every change; the result of the final run on commit 4830002 is **18/18 passed**.
- **Deployed site (live):** checks run in the built-in Chromium browser of the Claude desktop app against https://danialskabekov.freedev.app on 05.12.2026 at 12:25–12:30, plus the owner's Safari on macOS.
- **Lighthouse:** 12.x, mobile profile, run on the same build served locally. The cloud test machine cannot reach InfinityFree, and InfinityFree's bot check (`?i=1`) blocks automated tools.
- **Manual user test** with another person (§6.4).

| ID | Area | Test | Result |
|---|---|---|---|
| TC-01 | Navigation, encoding | 18 pages return 200, UTF-8, correct `lang`, exactly one `h1` | Pass |
| TC-02 | Accessibility, SEO | Every page has a unique title (18/18) | Pass |
| TC-03 | Links | All 39 internal links return 200 | Pass |
| TC-04 | Language switching | Switcher opens the same page in the other language (54 switches) | Pass |
| TC-05 | Language switching | Root URL redirects to the last chosen language | Pass |
| TC-06 | Error handling, no-JS | Without JavaScript the chooser shows 3 languages and the menu is visible | Pass |
| TC-07 | Forms | Empty form shows the translated errors, marks fields invalid and focuses the first error (kk/ru/en) | Pass |
| TC-08 | Forms | Valid form: no errors, status shown, the real mailto link has the address, encoded subject and body | Pass |
| TC-09 | Responsive | No horizontal scrolling at 320, 360, 768, 1024, 1366, 1920 px on all 18 pages | Pass |
| TC-10 | Responsive, keyboard | Mobile menu hidden → opens (`aria-expanded=true`) → closes with Escape | Pass |
| TC-11 | Accessibility | First Tab focuses "Skip to content"; Enter jumps to main | Pass |
| TC-12 | Accessibility | axe-core WCAG 2.1 AA, dark theme: 0 violations on 18 pages | Pass |
| TC-13 | Privacy, security | No phone or ID-like numbers; no third-party requests | Pass |
| TC-14 | Security | External links use `target=_blank rel="noopener noreferrer"` | Pass |
| TC-15 | Error handling | No JavaScript errors during all tests | Pass |
| TC-16 | Usability | Theme switch dark → light, remembered on the next page, label updates | Pass |
| TC-17 | Accessibility | axe-core WCAG 2.1 AA, light theme: 0 violations on 18 pages | Pass |
| TC-18 | Content | Subjects by semester: 23 course entries (21 distinct), descriptions toggle | Pass |
| L-01 | Deployed site | `http://danialskabekov.freedev.app` redirects to `https://` | Pass |
| L-02 | Deployed site | 18 live pages: 200, `text/html; charset=utf-8`, correct `lang`, one `h1`, 18 unique titles | Pass |
| L-03 | Deployed site, links | 18 internal links plus CSS, JS, favicon and font return 200 | Pass |
| L-04 | Error handling | Unknown URL returns 404 with the trilingual page | Pass |
| L-05 | Security | Live headers: Content-Security-Policy, X-Content-Type-Options nosniff, X-Frame-Options DENY, Referrer-Policy | Pass |
| L-06 | Security | `/assets/` directory listing is blocked (403) | Pass |
| L-07 | Encoding, T5 | Kazakh letters ә ғ қ ң ө ұ ү і present on live `/kk/` pages and drawn by Inter | Pass |
| L-08 | Forms | Live Kazakh form: errors «Атыңызды енгізіңіз.» / «Кемінде 10 таңба жазыңыз.», focus on the name field | Pass |
| L-09 | Usability | Live theme switch, description toggle, canonical URL | Pass |
| L-10 | Responsive | Live `/ru/contact.html` at 375 px: menu button opens 6 links, no horizontal scroll | Pass |
| L-11 | Browser compatibility | Site opens and works in the owner's **Safari (macOS)**; Chromium (Claude desktop built-in browser); Chrome (headless, TC-01…18) | Pass |
| LH-1 | Performance, a11y, SEO | Lighthouse mobile, `/en/index.html`: Performance 98, Accessibility 100, Best Practices 100, SEO 100 | Pass |
| LH-2 | Performance, a11y, SEO | Lighthouse mobile, `/kk/education.html`: 98 / 100 / 100 / 100 | Pass |
| M-01 | Manual user test | A classmate used the live site in Chrome: language switch, form, theme; nothing broken or unclear (§6.4) | Pass |

Firefox and WebKit could not be installed for automated runs because the download hosts are blocked in the test environment. This is recorded as a limitation (§8.4).

## 6.2 Requirements traceability

| Acceptance criterion | Requirement | Test(s) | Result |
|---|---|---|---|
| AC-01 Home shows name, KBTU, major/year and links to all sections | FR-01, FR-11 | TC-01, TC-03, L-02 | Pass |
| AC-02 Education shows KBTU, major, year, school and completed subjects | FR-02, FR-03 | TC-01, TC-18, L-07 | Pass |
| AC-03 Language switch opens the same page with translated nav, headings, buttons, title, description | FR-08, NFR-02 | TC-04, TC-02, TC-07 | Pass |
| AC-04 Root URL returns a visitor to the last language | FR-09 | TC-05 | Pass |
| AC-05 360 px: no horizontal scroll, readable text, working menu | NFR-01, FR-11 | TC-09, TC-10, L-10 | Pass |
| AC-06 Project cards: description, stack, team note, GitHub link in a new tab | FR-05 | TC-14, TC-03, content review | Pass |
| AC-07 Empty form: translated validation, nothing sent | FR-10 | TC-07, L-08 | Pass |
| AC-08 Valid form opens a draft to d_skabekov@kbtu.kz with subject and message | FR-10 | TC-08 | Pass |
| AC-09 Privacy statement: what is not published, no data collected | FR-07, NFR-04 | TC-13, content review, TC-01 | Pass |
| AC-10 Keyboard: skip link first, visible focus, every control reachable | NFR-03 | TC-11, TC-12, TC-17, CR-02 re-test | Pass |
| AC-11 Screen reader: unique title, `lang`, one `h1`, alt text | NFR-03, NFR-08 | TC-01, TC-02, TC-12, TC-17 | Pass |
| AC-12 Activities: hobbies, both achievements, the film "Second" | FR-04 | TC-01, content review by owner | Pass |
| AC-13 Plans: master's abroad and IELTS 7.5 | FR-06 | TC-01, content review by owner | Pass |
| AC-14 Unknown URL: trilingual 404 with links home | FR-12 | L-04 | Pass |
| NFR-05 HTTPS only, security headers, no secrets | NFR-05 | L-01, L-05, L-06, TC-13 | Pass |
| NFR-06 ≤ 200 KB first visit, Lighthouse Performance ≥ 90 | NFR-06 | weight 126–135 KB measured, LH-1, LH-2 | Pass |
| NFR-07 One build command, translation check | NFR-07 | `node build.js` (CR-10 test: missing `{email}` stops the build) | Pass |

## 6.3 Defects found and corrections

| ID | Defect (how found) | Correction |
|---|---|---|
| D-01 | Russian desktop menu wrapped to two lines between 1024 and 1366 px (screenshot + width scan) | Desktop menu only from 1152 px; tighter spacing; re-scan 320–1920 px |
| D-02 | Main content had no top padding (a CSS specificity conflict found on a screenshot) | Selector changed to `main.wrap` |
| D-03 | Display font Unbounded has no ә ғ қ ң ө ұ ү һ (fontTools glyph check) | Font rejected; every font now checked for Kazakh letters (rule in AGENTS.md) |
| D-04 | JetBrains Mono and Martian Mono also lack Kazakh letters | Rejected; IBM Plex Mono, Fira Code and PT Mono used in variants instead |
| D-05 | Phone header: menu button alone on a second line (screenshot) | Header layout for ≤ 420 px: name on line 1, languages and menu on line 2 |
| D-06 | "Копировать" button broke mid-word at 360 px (screenshot) | `white-space: nowrap`, wrapping contact rows |
| D-07 | Inner pages jumped from `h1` to `h3` (template review) | Heading level depends on Home or inner page |
| D-08 | Invisible back-to-top button still received keyboard focus (code review CR-02, reproduced) | `visibility: hidden`; re-test: not reachable |
| D-09 | Printed Home page was blank (CR-06, reproduced: 22/22 blocks invisible) | Print rule shows all sections; re-test 0/22, PDF contains all text |
| D-10 | Applying CR-11 created a WCAG 2.5.3 Label-in-Name violation in Russian (TC-12/TC-17 failed) | Label starts with the visible word «Копировать» |
| D-11 | TC-08 could never fail; it checked its own expected string (CR-04) | Script records the real link; the test compares it |
| D-12 | Deployment: "FTP login failed" and "Control Panel unreachable" at InfinityFree (11:36–12:08) | Hosting outage; waited and retried; upload succeeded at 12:17 |
| M-* | Manual user test (§6.4): no defects reported | None needed |

## 6.4 Manual user testing with another person

| Item | Record |
|---|---|
| Tester | A classmate (initials A. R.), not involved in the development; named only by initials in the public repository |
| Date | 05.12.2026: request sent 12:50, answer received 13:03 |
| Environment | Live site https://danialskabekov.freedev.app, laptop, Google Chrome |
| Tasks given | 1) switch language ҚАЗ / РУС / ENG; 2) open the menu on a phone; 3) press "Open e-mail draft" in Contacts without filling the form; 4) press the sun (theme) button; then report what works, what does not and what is unclear |
| Result | The site "works well", has "good features and design", and switching between languages is "perfectly implemented". The tester found nothing that did not work or was unclear. |
| Defects found | None reported |
| Gap and follow-up | The tester used a laptop, so task 2 (phone menu) was not done by a person. The phone menu is covered by TC-10 (automated) and L-10 (live site at 375 px). |
| Corrections | None needed |

![Request sent to the tester](../../evidence/04a_friend_test_request.png)

![Tester's answer (13:03)](../../evidence/04b_friend_test_reply.png)

## 6.5 Security and dependability review

| Topic | Status |
|---|---|
| HTTPS | Forced by `.htaccess` (X-Forwarded-Proto aware, no loop); the free subdomain uses InfinityFree's system-wide certificate; verified live (L-01) |
| Input validation | The only input is the contact form. It is validated in the browser (name required, message ≥ 10 characters, max lengths). Values are only put into a `mailto:` link with `encodeURIComponent`. Nothing is sent to or stored on a server. |
| XSS / escaping | All content is HTML-escaped at build time (`esc()`); the browser script writes text only with `textContent`; no third-party scripts; CSP `script-src 'self'` blocks injected scripts |
| Headers | CSP, nosniff, X-Frame-Options DENY, Referrer-Policy, Permissions-Policy; directory listing off (L-05, L-06) |
| Secrets | None in the repository or the submission; hosting and FTP passwords stay in the InfinityFree panel |
| Authentication | Not implemented (out of scope), so there is no cosmetic login and no private area |
| Graceful failure | Trilingual 404; every page works without JavaScript (TC-06); localStorage wrapped in try/catch; clipboard failure shows a message; motion off under `prefers-reduced-motion` |
| Privacy | No cookies set by the site, no analytics; only university e-mail and professional profiles; transcript data limited to subject names |
| Backup of source | Public GitHub repository with full history; release archive; `dist/` can be rebuilt with one command |
