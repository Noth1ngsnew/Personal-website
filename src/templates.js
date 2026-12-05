'use strict';
// HTML templates. All visible text comes from content/*.json (t) or content/site.json (site).

const esc = (s) => String(s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;').replace(/'/g, '&#39;');

// Replace {key} placeholders, then escape.
const fmt = (s, vars = {}) => esc(String(s).replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m)));

const icon = {
  mail: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6.5 8.5 7 8.5-7"/></svg>',
  code: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m8 7-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14"/></svg>',
  person: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="11" r="2.5"/><path d="M5.5 17c.8-2 2-3 3.5-3s2.7 1 3.5 3M15 10h3M15 14h3"/></svg>',
  arrow: '<svg class="icon icon-sm" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  menu: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
};

const displayUrl = (u) => u.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

function externalLink(href, label, t, cls = '') {
  return `<a class="${cls}" href="${esc(href)}" target="_blank" rel="noopener noreferrer">${label}<span class="sr-only"> (${esc(t.ui.newTab)})</span></a>`;
}

function alternates(site, slug, prefix) {
  const url = (code) => site.baseUrl
    ? `${site.baseUrl.replace(/\/$/, '')}/${code}/${slug}.html`
    : `${prefix}${code}/${slug}.html`;
  const links = site.languages.map((l) => `<link rel="alternate" hreflang="${l.code}" href="${esc(url(l.code))}">`);
  links.push(`<link rel="alternate" hreflang="x-default" href="${esc(site.baseUrl ? site.baseUrl.replace(/\/$/, '') + '/' : prefix + 'index.html')}">`);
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
  <meta name="color-scheme" content="light dark">
  <link rel="icon" href="${assets}favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="${assets}styles.css">
  <script src="${assets}main.js"></script>
  ${extra}
</head>`;
}

function header({ lang, t, site, slug }) {
  const nav = site.pages.map((p) => `<li><a href="${p}.html"${p === slug ? ' aria-current="page"' : ''}>${esc(t.nav[p])}</a></li>`).join('');
  const langs = site.languages.map((l) => {
    const current = l.code === lang;
    return `<li><a href="../${l.code}/${slug}.html" hreflang="${l.code}" lang="${l.code}" title="${esc(l.name)}" data-lang="${l.code}"${current ? ' aria-current="true"' : ''}>${esc(l.short)}</a></li>`;
  }).join('');
  return `<a class="skip-link" href="#main">${esc(t.ui.skip)}</a>
<header class="site-header">
  <div class="wrap header-inner">
    <a class="brand" href="index.html"><span class="monogram" aria-hidden="true">DS</span><span class="brand-name">${esc(t.name)}</span></a>
    <nav class="lang-switch" aria-label="${esc(t.ui.langLabel)}"><ul>${langs}</ul></nav>
    <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="site-nav">${icon.menu}<span>${esc(t.ui.menu)}</span></button>
    <nav id="site-nav" class="site-nav" aria-label="${esc(t.ui.mainNav)}"><ul>${nav}</ul></nav>
  </div>
</header>`;
}

function footer({ t, site }) {
  return `<footer class="site-footer">
  <div class="wrap footer-inner">
    <p>${fmt(t.ui.footerContent, { year: site.year })}</p>
    <ul class="footer-links">
      <li><a href="contact.html#privacy">${esc(t.ui.footerPrivacy)}</a></li>
      <li>${externalLink(site.contacts.github, 'GitHub', t)}</li>
      <li>${externalLink(site.contacts.linkedin, 'LinkedIn', t)}</li>
    </ul>
  </div>
</footer>`;
}

// ---------- page bodies ----------

const bodies = {
  index({ t, site }) {
    const h = t.home;
    const glance = h.glance.map((g) => `<div><dt>${esc(g.label)}</dt><dd>${esc(g.text)}</dd></div>`).join('');
    const cards = site.pages.filter((p) => p !== 'index').map((p) => `
      <li class="card card-link reveal">
        <h3><a href="${p}.html">${esc(t.nav[p])}</a></h3>
        <p>${esc(h.cards[p])}</p>
        ${icon.arrow}
      </li>`).join('');
    return `
    <section class="hero reveal">
      <p class="kicker">${esc(h.kicker)}</p>
      <h1>${esc(t.name)}</h1>
      <p class="lead">${esc(h.lead)}</p>
    </section>
    <section class="section reveal" aria-labelledby="glance-title">
      <h2 id="glance-title">${esc(h.glanceTitle)}</h2>
      <dl class="glance">${glance}</dl>
    </section>
    <section class="section" aria-labelledby="sections-title">
      <h2 id="sections-title">${esc(h.sectionsTitle)}</h2>
      <ul class="cards">${cards}</ul>
    </section>`;
  },

  education({ t }) {
    const e = t.education;
    const subjects = e.subjects.map((s) => `<li class="card reveal"><h3>${esc(s.name)}</h3><p>${esc(s.text)}</p></li>`).join('');
    return `
    <section class="page-head reveal"><h1>${esc(t.nav.education)}</h1><p class="lead">${esc(e.lead)}</p></section>
    <div class="two-col">
      <section class="card reveal" aria-labelledby="uni-title">
        <h2 id="uni-title" class="label">${esc(e.universityTitle)}</h2>
        <p class="item-title">${esc(e.university.name)}</p>
        <p>${esc(e.university.detail)}</p>
      </section>
      <section class="card reveal" aria-labelledby="school-title">
        <h2 id="school-title" class="label">${esc(e.schoolTitle)}</h2>
        <p class="item-title">${esc(e.school.name)}</p>
        <p>${esc(e.school.detail)}</p>
      </section>
    </div>
    <section class="section" aria-labelledby="subjects-title">
      <h2 id="subjects-title">${esc(e.subjectsTitle)}</h2>
      <ul class="cards">${subjects}</ul>
    </section>`;
  },

  activities({ t }) {
    const a = t.activities;
    const timeline = (items) => items.map((i) => `
      <li class="reveal">
        <h3>${esc(i.title)}</h3>
        <p class="meta">${esc(i.meta)}</p>
        <p>${esc(i.text)}</p>
      </li>`).join('');
    return `
    <section class="page-head reveal"><h1>${esc(t.nav.activities)}</h1><p class="lead">${esc(a.lead)}</p></section>
    <section class="section reveal" aria-labelledby="hobbies-title">
      <h2 id="hobbies-title">${esc(a.hobbiesTitle)}</h2>
      <ul class="chips">${a.hobbies.map((h) => `<li>${esc(h)}</li>`).join('')}</ul>
    </section>
    <section class="section" aria-labelledby="achievements-title">
      <h2 id="achievements-title">${esc(a.achievementsTitle)}</h2>
      <ul class="timeline">${timeline(a.achievements)}</ul>
    </section>
    <section class="section" aria-labelledby="extra-title">
      <h2 id="extra-title">${esc(a.extraTitle)}</h2>
      <ul class="timeline">${timeline(a.extra)}</ul>
    </section>`;
  },

  projects({ t, site }) {
    const p = t.projects;
    const cards = site.projects.map((proj) => {
      const tr = p.items[proj.id];
      return `
      <li class="card project reveal">
        <h2>${esc(proj.name)}</h2>
        ${tr.type ? `<p class="badge">${esc(tr.type)}</p>` : ''}
        <p>${esc(tr.text)}</p>
        <p class="label" id="stack-${proj.id}">${esc(p.stackLabel)}</p>
        <ul class="chips chips-sm" aria-labelledby="stack-${proj.id}">${proj.stack.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>
        <p>${externalLink(proj.url, `${icon.code}<span>${esc(p.repoLink)}</span>`, t, 'button-link')}</p>
      </li>`;
    }).join('');
    return `
    <section class="page-head reveal"><h1>${esc(t.nav.projects)}</h1><p class="lead">${esc(p.lead)}</p></section>
    <ul class="cards cards-wide">${cards}</ul>`;
  },

  plans({ t }) {
    const p = t.plans;
    const items = p.items.map((i, n) => `
      <li class="card plan reveal"><span class="plan-num" aria-hidden="true">0${n + 1}</span><h2>${esc(i.title)}</h2><p>${esc(i.text)}</p></li>`).join('');
    return `
    <section class="page-head reveal"><h1>${esc(t.nav.plans)}</h1><p class="lead">${esc(p.lead)}</p></section>
    <ol class="cards cards-wide">${items}</ol>`;
  },

  contact({ t, site }) {
    const c = t.contact;
    const email = site.contacts.email;
    return `
    <section class="page-head reveal"><h1>${esc(t.nav.contact)}</h1><p class="lead">${esc(c.lead)}</p></section>
    <div class="two-col">
      <section class="card reveal" aria-labelledby="links-title">
        <h2 id="links-title">${esc(c.linksTitle)}</h2>
        <ul class="contact-list">
          <li>${icon.mail}<span><span class="label">${esc(c.emailLabel)}</span><a href="mailto:${esc(email)}">${esc(email)}</a></span></li>
          <li>${icon.person}<span><span class="label">LinkedIn</span>${externalLink(site.contacts.linkedin, esc(displayUrl(site.contacts.linkedin)), t)}</span></li>
          <li>${icon.code}<span><span class="label">GitHub</span>${externalLink(site.contacts.github, esc(displayUrl(site.contacts.github)), t)}</span></li>
        </ul>
      </section>
      <section class="card reveal" aria-labelledby="form-title">
        <h2 id="form-title">${esc(c.formTitle)}</h2>
        <form id="contact-form" class="contact-form" action="mailto:${esc(email)}" method="post" enctype="text/plain"
          data-email="${esc(email)}" data-min="${site.minMessageLength}"
          data-err-name="${esc(c.errName)}" data-err-message="${fmt(c.errMessage, { min: site.minMessageLength })}"
          data-status="${fmt(c.status, { email })}" data-subject="${esc(c.mailSubject)}">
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
          <p class="hint" id="cf-hint">${esc(c.formHint)}</p>
          <button type="submit" class="button">${icon.mail}<span>${esc(c.submit)}</span></button>
          <p class="status" role="status" aria-live="polite"></p>
        </form>
      </section>
    </div>
    <section id="privacy" class="section privacy reveal" aria-labelledby="privacy-title">
      <h2 id="privacy-title">${esc(c.privacyTitle)}</h2>
      ${c.privacy.map((p) => `<p>${esc(p)}</p>`).join('\n      ')}
    </section>`;
  },
};

function page({ lang, t, site, slug }) {
  const m = t.meta[slug];
  return `${head({ lang, title: m.title, description: m.description, assets: '../assets/', extra: alternates(site, slug, '../') })}
<body>
${header({ lang, t, site, slug })}
<main id="main" class="wrap" tabindex="-1">${bodies[slug]({ t, site })}
</main>
${footer({ t, site })}
</body>
</html>
`;
}

// Root language chooser: works without JavaScript; main.js redirects to a saved language.
function root({ site, all }) {
  const choices = site.languages.map((l) => `
      <li><a class="choice" href="${l.code}/index.html" hreflang="${l.code}" lang="${l.code}" data-lang="${l.code}">
        <span class="choice-short">${esc(l.short)}</span><span>${esc(l.name)}</span></a>
        <p lang="${l.code}" class="choice-greeting">${esc(all[l.code].root.greeting)}</p></li>`).join('');
  const en = all.en;
  return `${head({ lang: 'kk', title: `${all.en.name} · ${all.kk.name}`, description: en.meta.index.description, assets: 'assets/', extra: alternates(site, 'index', '') })}
<body class="root-page" data-root>
<main id="main" class="wrap root-main">
  <span class="monogram monogram-lg" aria-hidden="true">DS</span>
  <h1><span lang="en">${esc(all.en.name)}</span> <span class="sep" aria-hidden="true">·</span> <span lang="kk">${esc(all.kk.name)}</span></h1>
  <ul class="choices">${choices}
  </ul>
</main>
</body>
</html>
`;
}

// 404 is served from any path, so it uses root-absolute URLs.
function notFound({ site, all }) {
  const blocks = site.languages.map((l) => {
    const t = all[l.code];
    return `<section lang="${l.code}" class="card">
      <h2>${esc(t.notFound.title)}</h2>
      <p>${esc(t.notFound.text)} <a href="/${l.code}/index.html">${esc(t.nav.index)}</a></p>
    </section>`;
  }).join('\n    ');
  return `${head({ lang: 'en', title: `404 — ${all.en.notFound.title}`, description: all.en.notFound.text, assets: '/assets/' })}
<body class="root-page">
<main id="main" class="wrap root-main">
  <span class="monogram monogram-lg" aria-hidden="true">DS</span>
  <h1>404</h1>
  <div class="stack">
    ${blocks}
  </div>
</main>
</body>
</html>
`;
}

module.exports = { page, root, notFound, esc, fmt };
