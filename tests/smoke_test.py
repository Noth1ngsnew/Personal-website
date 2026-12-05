"""Automated checks for the built site (dev tool, not deployed).

Usage:
    node build.js
    pip install playwright && python -m playwright install chromium
    npm install axe-core            (optional, for the accessibility scan)
    python tests/smoke_test.py [dist] [path/to/axe.min.js] [base_url]

base_url (optional) runs the same checks against the deployed site,
e.g. https://yourname.freedev.app  — otherwise a local server serves dist/.
"""
import asyncio, json, re, subprocess, sys, time, os
from urllib.parse import urljoin, urlparse, quote
from playwright.async_api import async_playwright

DIST = sys.argv[1] if len(sys.argv) > 1 else 'dist'
AXE = sys.argv[2] if len(sys.argv) > 2 else 'node_modules/axe-core/axe.min.js'
BASE = sys.argv[3].rstrip('/') if len(sys.argv) > 3 else None
LANGS = ['kk', 'ru', 'en']
PAGES = ['index', 'education', 'activities', 'projects', 'plans', 'contact']
results = []


def check(test_id, name, ok, detail=''):
    results.append((test_id, name, bool(ok), detail))
    print(f"{'PASS' if ok else 'FAIL'}  {test_id}  {name}" + (f"  — {detail}" if detail and not ok else ''))


async def main():
    server = None
    base = BASE
    if not base:
        server = subprocess.Popen([sys.executable, '-m', 'http.server', '8799', '-d', DIST],
                                  stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        time.sleep(1)
        base = 'http://localhost:8799'
    content = {l: json.load(open(os.path.join(os.path.dirname(__file__), '..', 'content', f'{l}.json'), encoding='utf8')) for l in LANGS}

    async with async_playwright() as p:
        kw = {'executable_path': '/usr/bin/google-chrome'} if os.path.exists('/usr/bin/google-chrome') else {}
        browser = await p.chromium.launch(**kw)
        ctx = await browser.new_context(viewport={'width': 1366, 'height': 900}, reduced_motion='reduce')
        page = await ctx.new_page()
        js_errors = []
        page.on('pageerror', lambda e: js_errors.append(str(e)))

        # TC-01 / TC-02: every page loads, correct lang, title, one h1, description
        titles, bad, internal = set(), [], set()
        for l in LANGS:
            for s in PAGES:
                r = await page.goto(f'{base}/{l}/{s}.html')
                info = await page.evaluate('''() => ({
                    lang: document.documentElement.lang,
                    title: document.title,
                    h1: document.querySelectorAll('h1').length,
                    desc: (document.querySelector('meta[name=description]')||{}).content || '',
                    charset: document.characterSet,
                    links: [...document.querySelectorAll('a[href]')].map(a => a.href)
                })''')
                if r.status != 200 or info['lang'] != l or info['h1'] != 1 or not info['desc'] or info['charset'] != 'UTF-8':
                    bad.append(f'{l}/{s}: {r.status} {info["lang"]} h1={info["h1"]} {info["charset"]}')
                titles.add(info['title'])
                internal.update(h for h in info['links'] if h.startswith(base))
        check('TC-01', '18 pages load with status 200, UTF-8, correct lang and one h1', not bad, '; '.join(bad))
        check('TC-02', 'Every page has a unique title', len(titles) == 18, f'{len(titles)} unique')

        # TC-03: all internal links resolve
        broken = []
        for href in sorted(internal):
            url = href.split('#')[0]
            r = await page.request.get(url)
            if r.status != 200:
                broken.append(f'{url} {r.status}')
        check('TC-03', f'All {len(internal)} internal links return 200', not broken, '; '.join(broken))

        # TC-04: language switcher opens the same page in the other language
        wrong = []
        for l in LANGS:
            for s in PAGES:
                await page.goto(f'{base}/{l}/{s}.html')
                for other in LANGS:
                    await page.click(f'.lang-switch a[data-lang="{other}"]')
                    if not page.url.endswith(f'/{other}/{s}.html') or await page.evaluate('document.documentElement.lang') != other:
                        wrong.append(f'{l}/{s}->{other}: {page.url}')
                    await page.goto(f'{base}/{l}/{s}.html')
        check('TC-04', 'Language switcher keeps the current page (54 switches)', not wrong, '; '.join(wrong[:3]))

        # TC-05: root sends a returning visitor to the saved language
        await page.goto(f'{base}/kk/projects.html')
        await page.click('.lang-switch a[data-lang="ru"]')
        await page.goto(f'{base}/index.html')
        await page.wait_for_load_state()
        check('TC-05', 'Root URL redirects to the last chosen language', page.url.endswith('/ru/index.html'), page.url)

        # TC-06: root chooser without saved language / without JS
        nojs = await browser.new_context(java_script_enabled=False)
        p2 = await nojs.new_page()
        await p2.goto(f'{base}/index.html')
        n = await p2.locator('.choices a').count()
        menu_visible = False
        await p2.set_viewport_size({'width': 360, 'height': 780})
        await p2.goto(f'{base}/en/index.html')
        menu_visible = await p2.locator('#site-nav a').first.is_visible()
        check('TC-06', 'Without JavaScript: chooser shows 3 languages and the menu stays visible', n == 3 and menu_visible)
        await nojs.close()

        # TC-07: contact form validation in each language
        form_bad = []
        for l in LANGS:
            await page.goto(f'{base}/{l}/contact.html')
            await page.click('#contact-form button[type=submit]')
            e1 = await page.text_content('#cf-name-err')
            e2 = await page.text_content('#cf-message-err')
            inv = await page.get_attribute('#cf-name', 'aria-invalid')
            focused = await page.evaluate('document.activeElement.id')
            if e1 != content[l]['contact']['errName'] or not e2 or inv != 'true' or focused != 'cf-name':
                form_bad.append(f'{l}: "{e1}" "{e2}" invalid={inv} focus={focused}')
        check('TC-07', 'Empty form shows translated errors, marks fields invalid, focuses first error', not form_bad, '; '.join(form_bad))

        # TC-08: valid form opens a mailto draft — checks the link the script really builds (CR-04)
        await page.goto(f'{base}/en/contact.html')
        await page.fill('#cf-name', 'Test Visitor')
        await page.fill('#cf-message', 'Hello, this is a test message.')
        try:
            await page.click('#contact-form button[type=submit]', timeout=3000)
        except Exception:
            pass  # the browser may try to hand the mailto: link to an e-mail app
        href = await page.get_attribute('#contact-form', 'data-last-href') or ''
        status = await page.text_content('#contact-form .status')
        errs_hidden = await page.evaluate("document.getElementById('cf-name-err').hidden && document.getElementById('cf-message-err').hidden")
        expected = ('mailto:d_skabekov@kbtu.kz?subject=' + quote(content['en']['contact']['mailSubject'].replace('{name}', 'Test Visitor'), safe='')
                    + '&body=' + quote('Hello, this is a test message.', safe=''))
        check('TC-08', 'Valid form: no errors, status shown, real mailto link has address, encoded subject and body', errs_hidden and 'd_skabekov@kbtu.kz' in (status or '') and href.startswith(expected), href[:90])

        # TC-09: responsive — no horizontal scroll, mobile menu works
        overflow = []
        for w in [320, 360, 768, 1024, 1366, 1920]:
            await page.set_viewport_size({'width': w, 'height': 800})
            for l in LANGS:
                for s in PAGES:
                    await page.goto(f'{base}/{l}/{s}.html')
                    sw = await page.evaluate('document.documentElement.scrollWidth')
                    if sw > w:
                        overflow.append(f'{w}px {l}/{s}: {sw}')
        check('TC-09', 'No horizontal scrolling at 320–1920 px on all 18 pages', not overflow, '; '.join(overflow[:3]))

        await page.set_viewport_size({'width': 360, 'height': 780})
        await page.goto(f'{base}/kk/index.html')
        hidden_before = not await page.locator('#site-nav a').first.is_visible()
        await page.click('.menu-toggle')
        expanded = await page.get_attribute('.menu-toggle', 'aria-expanded')
        visible_after = await page.locator('#site-nav a').first.is_visible()
        await page.keyboard.press('Escape')
        closed = await page.get_attribute('.menu-toggle', 'aria-expanded')
        check('TC-10', 'Mobile menu: hidden, opens with aria-expanded=true, closes with Escape', hidden_before and expanded == 'true' and visible_after and closed == 'false')

        # TC-11: keyboard — first Tab focuses the skip link and it moves focus to main
        await page.set_viewport_size({'width': 1366, 'height': 900})
        await page.goto(f'{base}/ru/education.html')
        await page.keyboard.press('Tab')
        first = await page.evaluate("document.activeElement.className")
        await page.keyboard.press('Enter')
        at_main = await page.evaluate("location.hash === '#main'")
        check('TC-11', 'First Tab focuses "skip to content"; Enter jumps to main', first == 'skip-link' and at_main, first)

        # TC-12: accessibility scan (axe-core, WCAG 2.1 A/AA)
        if os.path.exists(AXE):
            axe_src = open(AXE, encoding='utf8').read()
            violations = []
            for l in LANGS:
                for s in PAGES:
                    await page.goto(f'{base}/{l}/{s}.html')
                    await page.add_script_tag(content=axe_src)
                    res = await page.evaluate("axe.run(document, {runOnly: ['wcag2a','wcag2aa','wcag21a','wcag21aa']})")
                    for v in res['violations']:
                        violations.append(f"{l}/{s}: {v['id']} ({len(v['nodes'])})")
            check('TC-12', 'axe-core WCAG 2.1 AA scan: 0 violations on 18 pages', not violations, '; '.join(violations[:5]))
        else:
            check('TC-12', 'axe-core scan', False, 'axe.min.js not found')

        # TC-13: privacy — no phone numbers / tracking scripts / external requests
        leaks = []
        ext_requests = []
        page.on('request', lambda r: (urlparse(r.url).netloc not in urlparse(base).netloc) and not r.url.startswith('data:') and ext_requests.append(r.url))
        for l in LANGS:
            for s in PAGES:
                await page.goto(f'{base}/{l}/{s}.html')
                text = await page.evaluate('document.documentElement.outerHTML')
                if re.search(r'\+?7[\s(-]*7\d{2}', text) or re.search(r'\b\d{12}\b', text):
                    leaks.append(f'{l}/{s}: phone/ID-like number')
        check('TC-13', 'No phone/ID-like numbers and no third-party requests', not leaks and not ext_requests, '; '.join(leaks + ext_requests[:3]))

        # TC-14: external links open safely in a new tab
        unsafe = []
        for l in LANGS:
            await page.goto(f'{base}/{l}/projects.html')
            for a in await page.query_selector_all('a[target=_blank]'):
                rel = await a.get_attribute('rel') or ''
                if 'noopener' not in rel:
                    unsafe.append(await a.get_attribute('href'))
        check('TC-14', 'External links use target=_blank with rel=noopener', not unsafe, ', '.join(unsafe))

        # TC-16: theme switch — toggles, is remembered across pages, label updates
        await page.goto(f'{base}/en/index.html')
        await page.evaluate("localStorage.removeItem('theme')")
        await page.goto(f'{base}/en/index.html')
        before = await page.evaluate("document.documentElement.dataset.theme || 'dark'")
        await page.click('.theme-toggle')
        label = await page.get_attribute('.theme-toggle', 'aria-label')
        await page.goto(f'{base}/kk/projects.html')
        after = await page.evaluate("document.documentElement.dataset.theme || 'dark'")
        check('TC-16', 'Theme switch: dark → light, remembered on the next page, label updates', before == 'dark' and after == 'light' and label == content['en']['ui']['themeToDark'], f'{before}->{after} {label}')

        # TC-17: accessibility scan again in the light theme
        if os.path.exists(AXE):
            violations = []
            for l in LANGS:
                for s_ in PAGES:
                    await page.goto(f'{base}/{l}/{s_}.html')
                    await page.add_script_tag(content=axe_src)
                    res = await page.evaluate("axe.run(document, {runOnly: ['wcag2a','wcag2aa','wcag21a','wcag21aa']})")
                    violations += [f"{l}/{s_}: {v['id']}" for v in res['violations']]
            check('TC-17', 'axe-core WCAG 2.1 AA scan in light theme: 0 violations', not violations, '; '.join(violations[:5]))
            await page.evaluate("localStorage.removeItem('theme')")

        # TC-18: subjects by semester — 23 course entries (21 distinct), descriptions toggle
        await page.goto(f'{base}/ru/education.html')
        n_items = await page.locator('.sem-item:not(.sem-now) .sem-subj li').count()
        hidden_before = not await page.locator('.sem-subj .desc').first.is_visible()
        await page.click('.desc-toggle')
        shown_after = await page.locator('.sem-subj .desc').first.is_visible()
        pressed = await page.get_attribute('.desc-toggle', 'aria-pressed')
        check('TC-18', 'Subjects by semester: 23 entries, "show descriptions" toggle works', n_items == 23 and hidden_before and shown_after and pressed == 'true', f'{n_items} {hidden_before} {shown_after} {pressed}')

        check('TC-15', 'No JavaScript errors during all tests', not js_errors, '; '.join(js_errors[:3]))
        await browser.close()
    if server:
        server.terminate()
    passed = sum(1 for r in results if r[2])
    print(f'\n{passed}/{len(results)} checks passed')
    sys.exit(0 if passed == len(results) else 1)

asyncio.run(main())
