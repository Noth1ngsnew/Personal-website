"""Assemble 01_Report.pdf from the markdown sources in the repository.

Usage: python3 build_report.py <repo> <out.pdf> <final_commit> <release_tag>
"""
import asyncio, os, re, subprocess, sys, pathlib
from playwright.async_api import async_playwright

REPO = pathlib.Path(sys.argv[1]); OUT = sys.argv[2]
FINAL_COMMIT = sys.argv[3]; RELEASE_TAG = sys.argv[4]
WORK = pathlib.Path('/tmp/report_build'); WORK.mkdir(exist_ok=True)
EVID = os.environ.get('EVIDENCE_DIR', 'evidence/')
MERMAID = os.environ.get('MERMAID_JS', 'node_modules/mermaid/dist/mermaid.min.js')

def shift(md, by=1):
    # promote headings one level (## -> #) for files that use ## as their top level
    return re.sub(r'^(#{2,6}) ', lambda m: m.group(1)[by:] + ' ', md, flags=re.M)

def mmd(name):
    return '\n```mermaid\n' + (REPO / 'docs/diagrams' / name).read_text() + '\n```\n'

req = (REPO / 'docs/01_requirements_design.md').read_text()
req = req[req.index('## 1. Requirements baseline'):]
req = req.replace("### 3.1 Sitemap\nSource: `docs/diagrams/sitemap.mmd`.", "### 3.1 Sitemap\nSource: `docs/diagrams/sitemap.mmd` (rendered):\n" + mmd('sitemap.mmd'))
req = req.replace("- **Sequence diagram** — language switching and returning visitor: `docs/diagrams/sequence-language-switch.mmd`",
                  "**Sequence diagram** — language switching and returning visitor (`docs/diagrams/sequence-language-switch.mmd`):\n" + mmd('sequence-language-switch.mmd'))
req = req.replace("- **Class / component diagram** — build-time generator and run-time scripts: `docs/diagrams/class-components.mmd`",
                  "**Class / component diagram** — build-time generator and run-time scripts (`docs/diagrams/class-components.mmd`):\n" + mmd('class-components.mmd'))
req = shift(req)

review = (REPO / 'docs/02_code_review.md').read_text()
review = review.replace('# Agentic code review (T7)', '## 7.3 Code review findings')
review = review.replace('## Decisions (owner)', '## 7.4 Decisions: accepted, corrected, rejected')

launch = (REPO / 'docs/report/08_launch.md').read_text()
launch = launch.replace('{{FINAL_COMMIT}}', FINAL_COMMIT).replace('{{RELEASE_TAG}}', RELEASE_TAG)
reflection = (REPO / 'docs/report/reflection.md').read_text()
words = len(reflection.split())
launch = launch.replace('{{REFLECTION}}', reflection + f'\n\n*({words} words)*')

cover = f"""---
title: "TSIS #01 — Vibe-Coded Personal Website"
---

<div class="cover">
<p class="kicker">Software Engineering · Teacher-Supervised Individual Study #01</p>
<h1 class="ctitle">Vibe-Coded Personal Website</h1>
<p class="who">Skabekov Danial · Information Systems, 3rd year · KBTU</p>
<table class="meta">
<tr><td>Public site</td><td><b>https://danialskabekov.freedev.app</b></td></tr>
<tr><td>Repository</td><td>https://github.com/Noth1ngsnew/Personal-website</td></tr>
<tr><td>Final commit / release</td><td>{FINAL_COMMIT} · {RELEASE_TAG}</td></tr>
<tr><td>AI assistant</td><td>Claude (claude.ai), model Claude Opus 5.5</td></tr>
<tr><td>Hosting</td><td>InfinityFree, free subdomain, HTTPS</td></tr>
<tr><td>Date</td><td>05.12.2026</td></tr>
<tr><td>Contents</td><td>T1 Requirements · T2 Content &amp; ethics · T3 Design &amp; UML · T4 Implementation · T5 Three languages · T6 Testing · T7 AI workflow &amp; review · T8 Launch &amp; reflection</td></tr>
</table>
</div>

"""
cover_html = cover.split('---\n', 2)[2]
(WORK / 'cover.html').write_text(cover_html)
md = '---\ntitle: "TSIS #01 — Vibe-Coded Personal Website"\n---\n\n' + req + '\n\n' + (REPO / 'docs/report/04_implementation.md').read_text() + '\n\n' + \
     (REPO / 'docs/report/06_testing.md').read_text() + '\n\n' + (REPO / 'docs/report/07_ai_workflow.md').read_text() + \
     '\n\n' + review + '\n\n' + launch
md = md.replace('../../evidence/', 'file://' + EVID)
(WORK / 'report.md').write_text(md)

CSS = """
@page { size: A4; margin: 16mm 15mm 18mm; }
body { font: 10.5pt/1.5 "Inter", "Helvetica Neue", Arial, sans-serif; color: #15202f; }
h1 { font-size: 20pt; margin: 26pt 0 8pt; padding-bottom: 4pt; border-bottom: 2px solid #1a4f8a; color: #0f2a4d; break-before: page; }
h2 { font-size: 14pt; margin: 18pt 0 6pt; color: #0f2a4d; break-after: avoid; }
h3 { font-size: 11.5pt; margin: 12pt 0 4pt; break-after: avoid; }
table { border-collapse: collapse; width: 100%; margin: 6pt 0 10pt; font-size: 8.6pt; line-height: 1.35; }
th, td { border: 1px solid #c9d3df; padding: 4pt 5pt; vertical-align: top; text-align: left; }
th { background: #eaf0f7; }
tr { break-inside: avoid; }
code { font-size: 8.8pt; background: #f1f4f8; padding: 0 2pt; border-radius: 3px; }
pre { background: #f4f6f9; border: 1px solid #dbe2ea; padding: 7pt; font-size: 8.2pt; line-height: 1.3; white-space: pre-wrap; break-inside: avoid; }
pre.mermaid { background: #fff; border: 1px solid #dbe2ea; text-align: center; white-space: normal; }
img { max-width: 100%; max-height: 120mm; display: block; margin: 6pt auto; border: 1px solid #c9d3df; }
figure { margin: 8pt 0; break-inside: avoid; } figcaption { text-align: center; font-size: 8.5pt; color: #4a5a72; }
blockquote { border-left: 3px solid #1a4f8a; margin: 6pt 0; padding: 2pt 10pt; color: #33465e; }
.cover { padding-top: 40mm; }
.cover .kicker { color: #4a5a72; font-size: 11pt; }
.cover .ctitle { font-size: 32pt; border: 0; margin: 6pt 0 10pt; break-before: auto; }
.cover .who { font-size: 13pt; margin-bottom: 22pt; }
.cover table.meta td { font-size: 10pt; border: 0; border-bottom: 1px solid #dbe2ea; padding: 6pt 4pt; }
.cover table.meta td:first-child { color: #4a5a72; width: 32%; }
nav#TOC { break-before: page; font-size: 10pt; } nav#TOC ul { list-style: none; padding-left: 12pt; } nav#TOC > ul { padding-left: 0; }
nav#TOC a { color: #15202f; text-decoration: none; }
header#title-block-header { display: none; }
"""
(WORK / 'style.css').write_text(CSS)
subprocess.run(['pandoc', str(WORK / 'report.md'), '-o', str(WORK / 'report.html'), '--standalone', '--toc', '--toc-depth=2',
                '--css', 'style.css', '--metadata', 'lang=en', '--include-before-body', str(WORK / 'cover.html'), '--from', 'markdown+pipe_tables+raw_html'], check=True)
html = (WORK / 'report.html').read_text()
html = re.sub(r'<pre class="mermaid"><code>(.*?)</code></pre>', lambda m: '<pre class="mermaid">' + m.group(1) + '</pre>', html, flags=re.S)
html = html.replace('</body>', f'<script src="file://{MERMAID}"></script><script>mermaid.initialize({{startOnLoad:false, theme:"neutral", flowchart:{{htmlLabels:false}}}}); mermaid.run({{querySelector:"pre.mermaid"}}).then(()=>document.body.dataset.ready="1");</script></body>')
(WORK / 'report.html').write_text(html)

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--allow-file-access-from-files'])
        pg = await b.new_page()
        await pg.goto('file://' + str(WORK / 'report.html'))
        await pg.wait_for_function('document.body.dataset.ready === "1"', timeout=60000)
        errs = await pg.evaluate("[...document.querySelectorAll('pre.mermaid')].filter(e=>!e.querySelector('svg')).length")
        print('unrendered diagrams:', errs)
        await pg.pdf(path=OUT, format='A4', print_background=True, display_header_footer=True,
                     header_template='<div></div>',
                     footer_template='<div style="font-size:8px;width:100%;text-align:center;color:#666">Skabekov Danial · TSIS #01 · <span class="pageNumber"></span> / <span class="totalPages"></span></div>',
                     margin={'top': '16mm', 'bottom': '18mm', 'left': '15mm', 'right': '15mm'})
        await b.close()
asyncio.run(main())
print('words in reflection:', words)
