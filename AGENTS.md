# AGENTS.md — instructions for AI coding agents

## Scope
Static three-language (kk / ru / en) personal website of Danial Skabekov, hosted on InfinityFree.
Six pages per language: index, education, activities, projects, plans, contact; plus root chooser and 404.
Out of scope: login, database, server-side form handling, analytics, third-party CDNs, CSS frameworks, npm runtime dependencies. Font: only the self-hosted Inter in src/assets/fonts.

## Source of truth
- Requirements and acceptance criteria: `docs/01_requirements_design.md` (FR-xx, NFR-xx, US-xx, AC-xx).
- All visible text: `content/{kk,ru,en}.json`. Settings, links, project stacks: `content/site.json`.
- Never hard-code visible text in `src/templates.js`.

## Commands
- Build: `node build.js` → `dist/` (must print "Built 20 pages").
- Preview: `python3 -m http.server -d dist`
- Test: `python3 tests/smoke_test.py dist <path-to-axe.min.js> [base_url]` — all checks must pass.

## Conventions
- Content changes go into **all three** JSON files with the same structure; the build fails otherwise.
- Do **not invent facts**: no grades, dates, roles, awards or project details that are not already in the content files or confirmed by the owner. Mark unknowns as a question to the owner instead.
- Privacy: never add phone numbers, addresses, dates of birth, ID numbers, grades, documents or photos of other people.
- HTML: semantic elements, one `h1` per page, `aria-current` in navigation, labels for form fields, alt text for images.
- Design F: one top-to-bottom column, soft navy default + light theme (both must pass contrast), Inter, one accent colour. Home shows every section in full (owner request: no "more" links); each inner page repeats its own section. Motion only on load, on scroll or on click, and none under prefers-reduced-motion.
- Any new font must contain the Kazakh letters ә ғ қ ң ө ұ ү һ і (check before adding).
- CSS: mobile-first, custom properties in `:root`, contrast ≥ 4.5:1 in light and dark mode, respect `prefers-reduced-motion`.
- JavaScript: progressive enhancement only — every page must work without JS; wrap `localStorage` in try/catch.
- External links: `target="_blank" rel="noopener noreferrer"` plus screen-reader "opens in a new tab" text.
- No secrets, passwords or FTP credentials in the repository.

## Acceptance criteria to keep green
AC-01 … AC-14 in `docs/01_requirements_design.md`; automated coverage in `tests/smoke_test.py` (TC-01 … TC-18).
Commit messages: imperative, describe the change and reference IDs when relevant (e.g. "Fix menu overflow in RU (NFR-01)").
