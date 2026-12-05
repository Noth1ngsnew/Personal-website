# 4. Vibe-coded implementation (T4)

**AI coding assistant:** Claude (claude.ai), model Claude Opus 5.5. No paid subscription was bought. Bolt.new and other platforms were not used.
**Repository:** https://github.com/Noth1ngsnew/Personal-website (public), with full commit history.

## 4.1 First version from requirements and design
The first version was generated from the requirements and design (sections 1–3). The **exact initial prompt** is saved in `docs/prompts/01_initial_implementation_prompt.md` and reproduced in `03_AI_Evidence.pdf` (exchange 3). It gave the assistant the repository map, constraints, the facts it was allowed to use and the acceptance criteria, instead of a vague request (context engineering).

The **first usable output** is preserved in Git as the commits from `aead4c4` to `31663de`, tagged `v0.1-first-ai-version`. It already built 20 pages in three languages and passed its first 15 automated checks.

## 4.2 Repository and structure

```
content/            all visible text: kk.json, ru.json, en.json + site.json (settings, links, IELTS score, project stacks)
src/templates.js    HTML templates (no visible text hard-coded)
src/assets/         styles.css, main.js, favicon.svg, fonts/ (Inter, SIL OFL)
src/static/.htaccess  Apache config: UTF-8, 404, security headers, HTTPS redirect, no directory listing
build.js            generator (Node built-ins only) → dist/; stops on missing/empty translations or placeholders
tests/smoke_test.py 18 automated checks (Playwright + axe-core)
docs/               requirements & design, diagrams (.mmd), prompts, code review, this report
README.md, AGENTS.md, LICENSE (MIT for code; text content © Danial Skabekov)
```

Content is kept separate from presentation. The text lives only in JSON, the templates hold only structure, and the CSS holds only the look. `AGENTS.md` gives any AI agent the scope, commands, conventions ("do not invent facts", privacy rules, font rule) and the acceptance criteria to keep green.

**Commit history (all 17 commits, 05.12.2026):**

| Time | Commit | Change |
|---|---|---|
| 10:19 | aead4c4 | Requirements baseline, privacy review and design (T1–T3) |
| 10:19 | ad5349e | Exact initial implementation prompt (T4) |
| 10:19 | 91cbf52 → 31663de | First AI version: content, generator, styles/script, tests, README/AGENTS/licence |
| 10:31 | 9d9575c | AlmaPass marked as a team project (AC-06) |
| 10:44 | 3a36244 | Redesign 2: "book page" with self-hosted Kazakh-capable fonts |
| 10:48 | 962d665 | Redesign 3: "route" landscape |
| 11:23 | b6df2ff | All 21 completed subjects and the current semester from the transcript (FR-03) |
| 11:31 | 07926e7 | Final design F on all pages; tests extended to 17 |
| 11:46 | fb2a19c | Home shows full sections, "more" links removed (owner feedback) |
| 11:49 | 54f8ffd | Subjects as a semester path with a description toggle (owner feedback) |
| 11:52 | b8cf33f | Activities timeline oldest first, 2018 → 2026 (owner feedback) |
| 12:00 | ee72da0 | Agentic code review findings CR-01…CR-14 |
| 12:04 | 4830002 | Review applied: 11 accepted, 2 corrected, 2 rejected |

## 4.3 Inspection and clean-up of generated code
Every generated file was checked against the facts and the requirements before it was accepted:

- **Fabricated claims:** none kept. The prompt listed the only allowed facts. Uncertain items were asked back to the owner instead of invented: the Cyrillic spelling of the name, whether AlmaPass was a team project, the Pushkin competition details, the role at Decentrathon, and the film role. The owner corrected one early assumption: the film role is **supporting**, not lead.
- **Placeholder text:** removed. This includes `YOUR-SUBDOMAIN` in the README (review finding CR-05). An empty project-type field is no longer shown.
- **Unused code:** removed after each redesign. This covered old fonts (Literata, Golos Text), the reveal code of the "route" version, the accordion CSS, and the "more" links and their content keys.
- **Secrets:** none in the repository. FTP and hosting passwords were never written into files. `.gitignore` excludes `dist/`, `node_modules/` and `.env`.
- **Dependencies:** no runtime dependencies. Visitors download only our own HTML, CSS, JS, SVG and the Inter font. Development-only tools (Playwright, axe-core, Lighthouse, Mermaid) are not committed.
- **Private documents:** the official transcript was used only to copy subject names. It is not in the repository, and no grades, GPA, ID or date of birth appear on the site.

# 5. Three-language experience (T5)

- **Complete versions:** all text exists in `kk.json`, `ru.json` and `en.json` with an identical structure. This covers navigation, headings, buttons, form labels, validation messages, toast messages, page titles, meta descriptions, the privacy statement and the 404 page. The build stops if a key is missing, empty, a list has a different length, or a `{placeholder}` is lost (CR-10).
- **Switching without getting lost:** every page has ҚАЗ / РУС / ENG, which opens **the same page** in the other language (tested 54 switches, TC-04). The root chooser remembers the last language (TC-05) and works without JavaScript (TC-06).
- **Declared language and encoding:** each page has `<html lang="kk|ru|en">`, the root chooser and 404 mark each language block with `lang`, and every page is served as `text/html; charset=utf-8` on the live site.
- **Kazakh letters checked on the deployed site:** ә, ғ, қ, ң, ө, ұ, ү, і are present in the live Kazakh pages and are drawn by Inter (`document.fonts.check` = true). Fonts were rejected during design because they lack Kazakh letters: Unbounded, Manrope, JetBrains Mono, Martian Mono.
- **Translations reviewed by the owner:** the owner (a fluent Kazakh and Russian speaker) reviewed all 111 strings side by side in `translation-review.html` and approved them. He also approved the subject descriptions. Terminology is consistent across languages, for example «Ақпараттық жүйелер» / «Информационные системы» / "Information Systems", ҚБТУ / КБТУ / KBTU.
- **Additional languages:** not added in this release (backlog B-12, "Won't").
