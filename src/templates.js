'use strict';
// HTML templates (design F: top-to-bottom, soft navy, Inter).
// All visible text comes from content/*.json (t) or content/site.json (site).

const esc = (s) => String(s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;').replace(/'/g, '&#39;');

// Replace {key} placeholders, then escape.
const fmt = (s, vars = {}) => esc(String(s).replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m)));

const displayUrl = (u) => u.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

const svg = (body, cls = 'icon') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${body}</svg>`;
const icon = {
  sun: svg('<circle cx="12" cy="12" r="4.5"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'),
  menu: svg('<path d="M4 7h16M4 12h16M4 17h16"/>'),
  up: svg('<path d="M12 19V5M5 12l7-7 7 7"/>'),
  ball: svg('<circle cx="12" cy="12" r="9"/><path d="M12 7l4 3-1.5 4.5h-5L8 10z"/>'),
  code: svg('<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14"/>'),
  film: svg('<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18M7 6l2 4M12 6l2 4M17 6l2 4"/>'),
  book: svg('<path d="M4 5h6a2 2 0 012 2v12a2 2 0 00-2-2H4zM20 5h-6a2 2 0 00-2 2v12a2 2 0 012-2h6z"/>'),
};
const hobbyIcons = [icon.ball, icon.code, icon.film, icon.book];

// Decorative app previews for the project cards (aria-hidden; text inside is not content).
const mocks = {
  librarium: `<svg viewBox="0 0 320 210" aria-hidden="true" focusable="false"><rect width="320" height="210" rx="14" fill="#0e1729"/><rect width="320" height="26" rx="14" fill="#1a2742"/><circle cx="16" cy="13" r="4" fill="#3c5078"/><circle cx="30" cy="13" r="4" fill="#3c5078"/><circle cx="44" cy="13" r="4" fill="#3c5078"/><rect x="20" y="44" width="46" height="66" rx="5" fill="#7cc4ff"/><rect x="78" y="48" width="120" height="9" rx="4" fill="#d7e2f3"/><rect x="78" y="64" width="80" height="7" rx="3" fill="#5f7398"/><rect x="78" y="86" width="200" height="8" rx="4" fill="#263655"/><rect x="78" y="86" width="128" height="8" rx="4" fill="#7cc4ff"/><rect x="78" y="100" width="60" height="6" rx="3" fill="#3c5078"/><g fill="#f2c45a"><path d="M24 136l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z"/><path d="M48 136l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z"/><path d="M72 136l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z"/></g><rect x="20" y="172" width="70" height="20" rx="10" fill="#1f3a5e"/><rect x="98" y="172" width="70" height="20" rx="10" fill="#1f3a5e"/><rect x="176" y="172" width="80" height="20" rx="10" fill="#1f3a5e"/></svg>`,
  almapass: `<svg viewBox="0 0 320 210" aria-hidden="true" focusable="false"><rect width="320" height="210" rx="14" fill="#0e1729"/><rect width="320" height="26" rx="14" fill="#1a2742"/><circle cx="16" cy="13" r="4" fill="#3c5078"/><circle cx="30" cy="13" r="4" fill="#3c5078"/><circle cx="44" cy="13" r="4" fill="#3c5078"/><rect x="18" y="40" width="88" height="70" rx="8" fill="#1f3a5e"/><rect x="116" y="40" width="88" height="70" rx="8" fill="#1f3a5e"/><rect x="214" y="40" width="88" height="70" rx="8" fill="#1f3a5e"/><rect x="26" y="90" width="50" height="7" rx="3" fill="#d7e2f3"/><rect x="124" y="90" width="50" height="7" rx="3" fill="#d7e2f3"/><rect x="222" y="90" width="50" height="7" rx="3" fill="#d7e2f3"/><rect x="18" y="124" width="74" height="74" rx="8" fill="#fff"/><g fill="#0e1729"><rect x="26" y="132" width="18" height="18"/><rect x="66" y="132" width="18" height="18"/><rect x="26" y="172" width="18" height="18"/><rect x="50" y="156" width="8" height="8"/><rect x="62" y="168" width="8" height="8"/><rect x="74" y="178" width="8" height="8"/></g><polygon points="150,130 176,145 176,175 150,190 124,175 124,145" fill="none" stroke="#7cc4ff" stroke-width="3"/><circle cx="150" cy="160" r="8" fill="#7cc4ff"/><rect x="196" y="140" width="106" height="12" rx="6" fill="#263655"/><rect x="196" y="140" width="70" height="12" rx="6" fill="#f2c45a"/><rect x="196" y="164" width="60" height="7" rx="3" fill="#3c5078"/></svg>`,
};

function externalLink(href, label, t, cls = '') {
  return `<a${cls ? ` class="${cls}"` : ''} href="${esc(href)}" target="_blank" rel="noopener noreferrer">${label}<span class="sr-only"> (${esc(t.ui.newTab)})</span></a>`;
}

function alternates(site, slug, prefix, lang) {
  const url = (code) => site.baseUrl
    ? `${site.baseUrl.replace(/\/$/, '')}/${code}/${slug}.html`
    : `${prefix}${code}/${slug}.html`;
  const links = site.languages.map((l) => `<link rel="alternate" hreflang="${l.code}" href="${esc(url(l.code))}">`);
  links.push(`<link rel="alternate" hreflang="x-default" href="${esc(site.baseUrl ? site.baseUrl.replace(/\/$/, '') + '/' : prefix + 'index.html')}">`);
  if (site.baseUrl && lang) links.unshift(`<link rel="canonical" href="${esc(url(lang))}">`); // CR-07
  return links.join('\n  ');
}

function head({ lang, title, description, assets, extra = '' }) {
  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <meta name="color-scheme" content="dark light">
  <meta name="theme-color" content="#111b2e">
  <link rel="icon" href="${assets}favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="${assets}styles.css">
  <script src="${assets}main.js"></script>
  ${extra}
</head>`;
}

function header({ lang, t, site, slug }) {
  const nav = site.pages.map((p) => `<li><a href="${p}.html"${p === slug ? ' aria-current="page"' : ''}>${esc(t.nav[p])}</a></li>`).join('');
  const langs = site.languages.map((l) => `<li><a href="../${l.code}/${slug}.html" hreflang="${l.code}" lang="${l.code}" title="${esc(l.name)}" data-lang="${l.code}"${l.code === lang ? ' aria-current="true"' : ''}>${esc(l.short)}</a></li>`).join('');
  return `<a class="skip-link" href="#main">${esc(t.ui.skip)}</a>
<div class="progress" aria-hidden="true"></div>
<header class="site-header">
  <div class="bar">
    <a class="brand" href="index.html">${esc(t.name)}</a>
    <nav id="site-nav" class="site-nav" aria-label="${esc(t.ui.mainNav)}"><ul>${nav}</ul></nav>
    <div class="tools">
      <nav class="lang-switch" aria-label="${esc(t.ui.langLabel)}"><ul>${langs}</ul></nav>
      <button class="iconbtn theme-toggle" type="button" data-light="${esc(t.ui.themeToLight)}" data-dark="${esc(t.ui.themeToDark)}" aria-label="${esc(t.ui.themeToLight)}">${icon.sun}</button>
      <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="site-nav">${icon.menu}<span>${esc(t.ui.menu)}</span></button>
    </div>
  </div>
</header>`;
}

function footer({ t, site }) {
  return `<footer class="site-footer">
  <div class="col footer-inner">
    <p>${fmt(t.ui.footerContent, { year: site.year })}</p>
    <ul class="footer-links">
      <li><a href="contact.html#privacy">${esc(t.ui.footerPrivacy)}</a></li>
      <li>${externalLink(site.contacts.github, 'GitHub', t)}</li>
      <li>${externalLink(site.contacts.linkedin, 'LinkedIn', t)}</li>
    </ul>
  </div>
</footer>
<button class="iconbtn to-top" type="button" aria-label="${esc(t.ui.toTop)}">${icon.up}</button>
<div class="toast" role="status" aria-live="polite"></div>`;
}

// ---------- sections (shared by Home and the inner pages) ----------
// On Home each section gets an h2 and an intro; on its own page the page hero carries the h1 instead.

function sectionWrap({ id, title, intro, body, home }) {
  const headPart = home ? `<h2 id="h-${id}" class="reveal">${title}</h2><p class="intro reveal">${intro}</p>` : '';
  return `
  <section class="s" ${home ? `aria-labelledby="h-${id}"` : `aria-label="${title}"`}>
    <div class="col">${headPart}${body}</div>
  </section>`;
}

function secProjects({ t, site, home }) {
  const p = t.projects;
  const cards = site.projects.map((proj) => {
    const tr = p.items[proj.id];
    return `
      <article class="pc reveal">
        <div class="mock">${mocks[proj.id] || ''}</div>
        <div class="info">
          <p class="tag">${esc(tr.type)} · ${esc(p.kinds[proj.id])}</p>
          <${home ? 'h3' : 'h2'} class="ptitle">${esc(proj.name)}</${home ? 'h3' : 'h2'}>
          <p>${esc(tr.text)}</p>
          <p class="sr-only">${esc(p.stackLabel)}:</p>
          <ul class="chips">${proj.stack.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>
          <p class="go">${externalLink(proj.url, esc(p.repoLink), t)}</p>
        </div>
      </article>`;
  }).join('');
  return sectionWrap({ id: 'projects', title: esc(t.nav.projects), intro: esc(p.lead), body: `<div class="proj">${cards}</div>`, home });
}

function secEducation({ t, home }) {
  const e = t.education;
  const hl = home ? 'h3' : 'h2';
  const cards = `<div class="edu reveal">
        <div><p class="small">${esc(e.nowLabel)}</p><${hl} class="etitle">${esc(e.university.name)}</${hl}><p>${esc(e.university.detail)}</p></div>
        <div><p class="small">${esc(e.schoolTitle)}</p><${hl} class="etitle">${esc(e.school.name)}</${hl}><p>${esc(e.school.detail)}</p></div>
      </div>`;
  const sems = e.semesters.map((sem) => `
          <li class="sem-item">
            <div class="sem-head"><p class="yr">${esc(sem.year)}</p><${home ? 'h4' : 'h3'} class="sem-term">${esc(sem.term)}</${home ? 'h4' : 'h3'}></div>
            <ul class="sem-subj">${sem.items.map((x) => `<li><span class="nm">${esc(x.name)}</span><span class="desc">${esc(x.text)}</span></li>`).join('')}</ul>
          </li>`).join('');
  const now = `
          <li class="sem-item sem-now">
            <div class="sem-head"><p class="yr">${esc(e.nowYear)} <span class="badge">${esc(e.nowBadge)}</span></p><${home ? 'h4' : 'h3'} class="sem-term">${esc(e.nowTerm)}</${home ? 'h4' : 'h3'}></div>
            <ul class="sem-subj">${e.current.map((c) => `<li><span class="nm">${esc(c)}</span></li>`).join('')}</ul>
          </li>`;
  const body = `${cards}
      <div class="sems reveal">
        <div class="sems-top">
          <div><${hl} class="sub">${esc(e.subjectsTitle)}</${hl}><p class="small">${esc(e.subjectsHint)}</p></div>
          <button class="btn small-btn desc-toggle" type="button" aria-pressed="false" data-show="${esc(e.showDesc)}" data-hide="${esc(e.hideDesc)}" hidden>${esc(e.showDesc)}</button>
        </div>
        <ol class="sem">${sems}${now}
        </ol>
      </div>`;
  return sectionWrap({ id: 'education', title: esc(t.nav.education), intro: esc(e.lead), body, home });
}

function secActivities({ t, home }) {
  const a = t.activities;
  // Oldest first: 2018 → 2019 → 2026 (owner request). The year is the first 4 digits of meta.
  const year = (i) => parseInt(String(i.meta).match(/\d{4}/), 10) || 0;
  const items = [...a.achievements, ...a.extra].sort((x, y) => year(x) - year(y)).map((i) => `
        <li class="reveal"><p class="yr">${esc(i.meta)}</p><h3>${esc(i.title)}</h3><p>${esc(i.text)}</p></li>`).join('');
  const hobbies = a.hobbies.map((h, i) => `<li>${hobbyIcons[i % hobbyIcons.length]}<span>${esc(h)}</span></li>`).join('');
  const body = `
      ${home ? '' : `<h2 class="sub reveal">${esc(a.achievementsTitle)} · ${esc(a.extraTitle)}</h2>`}
      <ol class="tl">${items}
      </ol>
      <${home ? 'h3' : 'h2'} class="sub hob-title reveal">${esc(a.hobbiesLabel)}</${home ? 'h3' : 'h2'}>
      <ul class="hob reveal">${hobbies}</ul>`;
  return sectionWrap({ id: 'activities', title: esc(t.nav.activities), intro: esc(a.lead), body, home });
}

function secPlans({ t, site, home }) {
  const p = t.plans;
  const { target, max } = site.ielts;
  const offset = (1 - target / max).toFixed(3); // CR-09: ring fill computed from the score
  const [masters, ielts] = p.items;
  const body = `
      <div class="next reveal">
        <div class="ring" role="img" aria-label="${fmt(p.ringLabel, { score: target, max })}"><svg viewBox="0 0 120 120" aria-hidden="true" focusable="false"><circle class="bgc" cx="60" cy="60" r="52"/><circle class="fgc" cx="60" cy="60" r="52" pathLength="1" stroke-dashoffset="${offset}" data-offset="${offset}"/></svg><b aria-hidden="true">${target}</b></div>
        <div><${home ? 'h3' : 'h2'} class="ntitle">${esc(masters.title)}</${home ? 'h3' : 'h2'}><p>${esc(masters.text)}</p><${home ? 'h3' : 'h2'} class="ntitle mt">${esc(ielts.title)}</${home ? 'h3' : 'h2'}><p>${esc(ielts.text)}</p></div>
      </div>`;
  return sectionWrap({ id: 'plans', title: esc(t.nav.plans), intro: esc(p.lead), body, home });
}

function secContact({ t, site, home }) {
  const c = t.contact;
  const email = site.contacts.email;
  const links = `<div class="links">
          <div class="lk"><div><p class="small">${esc(c.emailLabel)}</p><a href="mailto:${esc(email)}">${esc(email)}</a></div><button class="copy" type="button" aria-label="${esc(c.copyLabel)}" data-copy="${esc(email)}" data-ok="${esc(c.copied)}" data-fail="${esc(c.copyFail)}">${esc(c.copy)}</button></div>
          <div class="lk"><div><p class="small">LinkedIn</p>${externalLink(site.contacts.linkedin, esc(displayUrl(site.contacts.linkedin)), t)}</div></div>
          <div class="lk"><div><p class="small">GitHub</p>${externalLink(site.contacts.github, esc(displayUrl(site.contacts.github)), t)}</div></div>
        </div>`;
  const sh = home ? 'h3' : 'h2';
  const form = `<form id="contact-form" class="contact-form" action="mailto:${esc(email)}" method="post" enctype="text/plain"
          data-email="${esc(email)}" data-min="${site.minMessageLength}"
          data-err-name="${esc(c.errName)}" data-err-message="${fmt(c.errMessage, { min: site.minMessageLength })}"
          data-status="${fmt(c.status, { email })}" data-subject="${esc(c.mailSubject)}" aria-labelledby="form-title">
          <${sh} class="sub" id="form-title">${esc(c.formTitle)}</${sh}>
          <div class="field">
            <label for="cf-name">${esc(c.nameLabel)}</label>
            <input id="cf-name" name="name" type="text" autocomplete="name" required maxlength="100" aria-describedby="cf-name-err">
            <p class="error" id="cf-name-err" hidden></p>
          </div>
          <div class="field">
            <label for="cf-message">${esc(c.messageLabel)}</label>
            <textarea id="cf-message" name="message" rows="5" required minlength="${site.minMessageLength}" maxlength="2000" aria-describedby="cf-message-err cf-hint"></textarea>
            <p class="error" id="cf-message-err" hidden></p>
          </div>
          <p class="small" id="cf-hint">${esc(c.formHint)}</p>
          <div><button type="submit" class="btn primary">${esc(c.submit)}</button></div>
          <p class="status" role="status" aria-live="polite"></p>
        </form>`;
  const body = `<div class="ct reveal">${links}${form}</div>
      <div id="privacy" class="privacy reveal"><${sh} class="sub">${esc(c.privacyTitle)}</${sh}>${c.privacy.map((p) => `<p>${esc(p)}</p>`).join('')}</div>`;
  return sectionWrap({ id: 'contact', title: esc(t.nav.contact), intro: esc(c.lead), body, home });
}

const sections = { projects: secProjects, education: secEducation, activities: secActivities, plans: secPlans, contact: secContact };

function homeBody({ t, site }) {
  const h = t.home;
  // CR-09: numbers come from the data, not typed by hand. Repeat courses (part 2) are not new subjects.
  const subjects = t.education.semesters.reduce((n, sem) => n + sem.items.filter((x) => !x.repeat).length, 0);
  const values = { year: site.yearOfStudy, subjects, projects: site.projects.length, languages: site.languages.length };
  const stats = h.stats.map((s) => `<div><b data-count="${values[s.key]}">${values[s.key]}</b><span>${esc(s.label)}</span></div>`).join('');
  return `
  <section class="hero">
    <div class="col">
      <p class="k">${esc(h.heroLine)}</p>
      <h1>${esc(t.name)}</h1>
      <p class="role">${esc(h.rolePrefix)} <b class="role-word" data-roles="${esc(JSON.stringify(h.roles))}">${esc(h.roles[0])}</b></p>
      <p class="lead hero-lead">${esc(h.lead)}</p>
      <div class="btns"><a class="btn primary" href="contact.html">${esc(h.ctaContact)}</a><a class="btn" href="projects.html">${esc(h.ctaProjects)}</a></div>
    </div>
  </section>
  <section class="stats" aria-label="${esc(h.statsLabel)}">${stats}</section>
  ${['projects', 'education', 'activities', 'plans', 'contact'].map((k) => sections[k]({ t, site, home: true })).join('')}`;
}

function innerBody({ t, site, slug }) {
  const lead = { education: t.education.lead, activities: t.activities.lead, projects: t.projects.lead, plans: t.plans.lead, contact: t.contact.lead }[slug];
  return `
  <section class="page-hero">
    <div class="col"><h1>${esc(t.nav[slug])}</h1><p class="lead">${esc(lead)}</p></div>
  </section>
  ${sections[slug]({ t, site, home: false })}`;
}

function page({ lang, t, site, slug }) {
  const m = t.meta[slug];
  return `${head({ lang, title: m.title, description: m.description, assets: '../assets/', extra: alternates(site, slug, '../', lang) })}
<body>
${header({ lang, t, site, slug })}
<main id="main" tabindex="-1">${slug === 'index' ? homeBody({ t, site }) : innerBody({ t, site, slug })}
</main>
${footer({ t, site })}
</body>
</html>
`;
}

// Root language chooser: works without JavaScript; main.js redirects to a saved language.
function root({ site, all }) {
  const choices = site.languages.map((l) => `
      <li><a class="choice" href="${l.code}/index.html" hreflang="${l.code}" lang="${l.code}" data-lang="${l.code}"><b>${esc(l.name)}</b><span>${esc(all[l.code].root.greeting)}</span></a></li>`).join('');
  return `${head({ lang: 'kk', title: `${all.en.name} — ${all.kk.name}`, description: all.en.meta.index.description, assets: 'assets/', extra: alternates(site, 'index', '') })}
<body class="solo">
<main id="main" class="solo-main">
  <div class="col">
    <h1><span lang="kk">${esc(all.kk.name)}</span><span lang="en">${esc(all.en.name)}</span></h1>
    <ul class="choices">${choices}
    </ul>
  </div>
</main>
</body>
</html>
`;
}

// 404 is served from any path, so it uses root-absolute URLs.
function notFound({ site, all }) {
  const blocks = site.languages.map((l) => {
    const t = all[l.code];
    return `<li lang="${l.code}"><a class="choice" href="/${l.code}/index.html"><b>${esc(t.notFound.title)}</b><span>${esc(t.notFound.text)} ${esc(t.nav.index)}</span></a></li>`;
  }).join('\n    ');
  return `${head({ lang: 'en', title: `404 — ${all.en.notFound.title}`, description: all.en.notFound.text, assets: '/assets/' })}
<body class="solo">
<main id="main" class="solo-main">
  <div class="col">
    <h1>404</h1>
    <ul class="choices">
    ${blocks}
    </ul>
  </div>
</main>
</body>
</html>
`;
}

module.exports = { page, root, notFound, esc, fmt };
