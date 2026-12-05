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
    <a class="brand" href="index.html">${esc(t.name)}</a>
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
// Layout device: each section is a "row" — serif heading in the left margin, content on the right.

const row = (id, title, body, cls = '') => `
    <section class="row ${cls}" aria-labelledby="${id}">
      <h2 class="row-title" id="${id}">${title}</h2>
      <div class="row-body">${body}</div>
    </section>`;

const datedList = (items) => `<ol class="dated">${items.map((i) => `
        <li><p class="date">${esc(i.meta)}</p><div><h3>${esc(i.title)}</h3><p>${esc(i.text)}</p></div></li>`).join('')}
      </ol>`;

const bodies = {
  index({ t, site }) {
    const h = t.home;
    const glance = h.glance.map((g) => `<div><dt>${esc(g.label)}</dt><dd>${esc(g.text)}</dd></div>`).join('');
    const sections = site.pages.filter((p) => p !== 'index').map((p) => `
        <li><a href="${p}.html">${esc(t.nav[p])}</a><p>${esc(h.cards[p])}</p></li>`).join('');
    return `
    <section class="hero">
      <h1 class="hero-name">${esc(t.name)}</h1>
      <p class="hero-lead">${esc(h.lead)}</p>
    </section>
    ${row('glance-title', esc(h.glanceTitle), `<dl class="facts">${glance}</dl>`)}
    ${row('sections-title', esc(h.sectionsTitle), `<ul class="index-list">${sections}
      </ul>`)}`;
  },

  education({ t }) {
    const e = t.education;
    const subjects = e.subjects.map((s) => `<li><h3>${esc(s.name)}</h3><p>${esc(s.text)}</p></li>`).join('');
    return `
    <header class="page-head"><h1>${esc(t.nav.education)}</h1><p class="lead">${esc(e.lead)}</p></header>
    ${row('uni-title', esc(e.universityTitle), `<p class="entry-title">${esc(e.university.name)}</p><p>${esc(e.university.detail)}</p>`)}
    ${row('school-title', esc(e.schoolTitle), `<p class="entry-title">${esc(e.school.name)}</p><p>${esc(e.school.detail)}</p>`)}
    ${row('subjects-title', esc(e.subjectsTitle), `<ul class="subjects">${subjects}</ul>`)}`;
  },

  activities({ t }) {
    const a = t.activities;
    return `
    <header class="page-head"><h1>${esc(t.nav.activities)}</h1><p class="lead">${esc(a.lead)}</p></header>
    ${row('hobbies-title', esc(a.hobbiesTitle), `<ul class="plain-list">${a.hobbies.map((h) => `<li>${esc(h)}</li>`).join('')}</ul>`)}
    ${row('achievements-title', esc(a.achievementsTitle), datedList(a.achievements))}
    ${row('extra-title', esc(a.extraTitle), datedList(a.extra))}`;
  },

  projects({ t, site }) {
    const p = t.projects;
    const items = site.projects.map((proj) => {
      const tr = p.items[proj.id];
      return row(`proj-${proj.id}`, `${esc(proj.name)}${tr.type ? `<span class="row-note">${esc(tr.type)}</span>` : ''}`, `
        <p>${esc(tr.text)}</p>
        <p class="stack"><span>${esc(p.stackLabel)}:</span> ${proj.stack.map(esc).join(', ')}</p>
        <p>${externalLink(proj.url, `${icon.code}<span>${esc(p.repoLink)}</span>`, t, 'text-button')}</p>`, 'project');
    }).join('');
    return `
    <header class="page-head"><h1>${esc(t.nav.projects)}</h1><p class="lead">${esc(p.lead)}</p></header>
    ${items}`;
  },

  plans({ t }) {
    const p = t.plans;
    return `
    <header class="page-head"><h1>${esc(t.nav.plans)}</h1><p class="lead">${esc(p.lead)}</p></header>
    ${p.items.map((i, n) => row(`plan-${n}`, esc(i.title), `<p>${esc(i.text)}</p>`)).join('')}`;
  },

  contact({ t, site }) {
    const c = t.contact;
    const email = site.contacts.email;
    const links = `<ul class="contact-list">
          <li>${icon.mail}<div><p class="small">${esc(c.emailLabel)}</p><a href="mailto:${esc(email)}">${esc(email)}</a></div></li>
          <li>${icon.person}<div><p class="small">LinkedIn</p>${externalLink(site.contacts.linkedin, esc(displayUrl(site.contacts.linkedin)), t)}</div></li>
          <li>${icon.code}<div><p class="small">GitHub</p>${externalLink(site.contacts.github, esc(displayUrl(site.contacts.github)), t)}</div></li>
        </ul>`;
    const form = `<form id="contact-form" class="contact-form" action="mailto:${esc(email)}" method="post" enctype="text/plain"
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
          <p class="small" id="cf-hint">${esc(c.formHint)}</p>
          <button type="submit" class="button">${icon.mail}<span>${esc(c.submit)}</span></button>
          <p class="status" role="status" aria-live="polite"></p>
        </form>`;
    return `
    <header class="page-head"><h1>${esc(t.nav.contact)}</h1><p class="lead">${esc(c.lead)}</p></header>
    ${row('links-title', esc(c.linksTitle), links)}
    ${row('form-title', esc(c.formTitle), form)}
    <div id="privacy">${row('privacy-title', esc(c.privacyTitle), c.privacy.map((p) => `<p>${esc(p)}</p>`).join('\n        '))}</div>`;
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
      <li><a href="${l.code}/index.html" hreflang="${l.code}" lang="${l.code}" data-lang="${l.code}">${esc(l.name)}</a>
        <p lang="${l.code}">${esc(all[l.code].root.greeting)}</p></li>`).join('');
  return `${head({ lang: 'kk', title: `${all.en.name} — ${all.kk.name}`, description: all.en.meta.index.description, assets: 'assets/', extra: alternates(site, 'index', '') })}
<body class="solo">
<main id="main" class="wrap solo-main">
  <h1 class="hero-name"><span lang="kk">${esc(all.kk.name)}</span><span lang="en">${esc(all.en.name)}</span></h1>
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
    return `<li lang="${l.code}"><h2>${esc(t.notFound.title)}</h2>
      <p>${esc(t.notFound.text)} <a href="/${l.code}/index.html">${esc(t.nav.index)}</a></p></li>`;
  }).join('\n    ');
  return `${head({ lang: 'en', title: `404 — ${all.en.notFound.title}`, description: all.en.notFound.text, assets: '/assets/' })}
<body class="solo">
<main id="main" class="wrap solo-main">
  <h1 class="hero-name">404</h1>
  <ul class="choices">
    ${blocks}
  </ul>
</main>
</body>
</html>
`;
}

module.exports = { page, root, notFound, esc, fmt };
