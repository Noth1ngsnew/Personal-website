# 7. AI workflow and agentic code review (T7)

**Tool and model:** Claude (claude.ai), model **Claude Opus 5.5**, used on 05.12.2026 in one conversation. It worked with a cloud workspace (shell, Node.js, Python, Playwright), GitHub access, and the built-in browser of the Claude desktop app for live checks. No paid platform subscription was bought.

## 7.1 Meaningful exchanges
The exact prompts and complete responses are in **03_AI_Evidence.pdf**. This table is the AI-use record.

| # | Stage | Prompt summary | Output used | Problems found | Changes made | Verified by |
|---|---|---|---|---|---|---|
| 1 | Planning | "What should I do to complete this TSIS?" + assignment PDF | Task breakdown, submission list, time plan | Deadline is 06.12 23:59 — schedule compressed to one day | Plan of 7 steps adopted | Re-read the PDF requirements |
| 2 | Planning / requirements | Owner's facts (education, subjects, hobbies, projects, plans, contacts) | Requirements, 8 user stories, 14 ACs, backlog, privacy classification, design, UML, implementation prompt | AI checked both GitHub projects first: Librarium is a team project; facts it did not know were asked back | Film role corrected to "supporting"; team status of AlmaPass added | Owner review; GitHub repos |
| 3 | Implementation | Exact initial implementation prompt (context-engineered: repo map, constraints, allowed facts, ACs) | First version: generator, templates, CSS/JS, 3 languages, 15 tests, README/AGENTS | Russian menu wrapped; CSS specificity bug | Fixed before first commit; tagged v0.1 | Screenshots, 15/15 tests |
| 4 | Design / refactoring | "Change the design", then two questionnaires (mood, colour, type, layout, references) and 9 rounds of feedback | Final design F (top-to-bottom, soft navy, Inter, features); semester path; timeline order | Fonts without Kazakh letters (Unbounded, Manrope, JetBrains Mono, Martian Mono); bento "messy"; variants "gimmicky"/"boring" | Fonts verified with fontTools; 6 variants built and compared before choosing | Owner approval per round; 17→18 tests; Lighthouse |
| 5 | Debugging | "Upload failed: FTP login failed", "0 items", SSL dialog screenshots | Diagnosis (new account + InfinityFree outage), alternatives (FileZilla, wait), SSL not needed for free subdomain | Hosting outage outside our control | Waited and retried; HTTPS redirect enabled after confirming the system-wide certificate | Successful upload at 12:17 |
| 6 | Testing | "Try again with the built-in browser" | Live checks L-01…L-10 in the real browser; live screenshots; Lighthouse | Cloud tools cannot reach InfinityFree; anti-bot `?i=1` | Live checks run in the user's desktop browser instead | Results table §6.1 |
| 7 | Review | Code-review prompt (requirements, security, accessibility, maintainability) | 14 findings CR-01…CR-14 with file:line, severity, fix | Two findings reproduced before reporting (CR-02, CR-06) | 11 accepted, 2 corrected, 2 rejected (§7.3) | 18/18 tests + targeted re-tests |

**Context engineering used:**

- The assistant always received the real requirements file, the repository map, the constraints (free hosting, no frameworks, privacy) and the exact files to change.
- `AGENTS.md` keeps these rules for any future agent.
- Prompts asked for findings before fixes, and for questions instead of invented facts.
- Each AI output was checked with automated tests, screenshots or the live site before it was accepted.

## 7.2 Agentic code review
The agent was asked to review the repository against FR/NFR/AC, security, accessibility and maintainability, and to list findings only. The full findings table is in `docs/02_code_review.md` and is reproduced below.
