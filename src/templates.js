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


// ---------- the landscape: one sky over every page ----------
// Stops sit at x = 200 / 600 / 1000 of 1200, i.e. the centres of three equal columns,
// so the HTML list under the picture lines up with the dots at every width.
const ROUTE = 'M200 372 C330 366 470 350 600 338 S860 318 1000 310';
function scene({ withRoute = true } = {}) {
  const stars = [[90, 60], [210, 120], [330, 40], [470, 95], [560, 30], [700, 80], [820, 45], [1080, 70], [1150, 140], [640, 150], [380, 170]]
    .map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i % 3 ? 1.6 : 2.4}"/>`).join('');
  return `<svg class="scene-art" viewBox="0 0 1200 400" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="sky-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" class="stop-sky"/><stop offset="1" class="stop-horizon"/>
        </linearGradient>
        <mask id="route-mask"><path class="route-draw" d="${ROUTE}" pathLength="1"/></mask>
      </defs>
      <rect width="1200" height="400" fill="url(#sky-grad)"/>
      <g class="stars">${stars}</g>
      <circle class="sun" cx="930" cy="222" r="62"/>
      <path class="far" d="M0 262 L80 222 L150 244 L250 178 L340 232 L420 204 L520 250 L610 192 L700 238 L790 206 L880 246 L980 196 L1080 238 L1200 208 V400 H0Z"/>
      <path class="mid" d="M0 300 C120 272 220 292 320 270 S520 302 640 278 S860 252 980 284 S1140 272 1200 264 V400 H0Z"/>
      <path class="ground" d="M0 334 C200 316 380 338 600 324 S1000 302 1200 318 V400 H0Z"/>
      <path class="ground2" d="M0 384 C260 366 520 390 760 372 S1080 362 1200 370 V400 H0Z"/>
      ${withRoute ? `<path class="route" d="${ROUTE}" mask="url(#route-mask)"/>
      <circle class="stop" cx="200" cy="372" r="10"/><circle class="stop" cx="600" cy="338" r="9"/><circle class="stop stop-next" cx="1000" cy="310" r="8"/>` : ''}
    </svg>`;
}

// A thin ridge that closes the sky band on inner pages.
const ridge = () => `<svg class="ridge" viewBox="0 0 1200 90" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <path class="far" d="M0 52 L90 26 L170 44 L270 12 L360 40 L450 24 L540 50 L640 18 L740 46 L830 28 L930 50 L1030 20 L1120 42 L1200 30 V90 H0Z"/>
      <path class="mid" d="M0 66 C150 50 300 68 450 58 S760 44 900 60 S1100 54 1200 50 V90 H0Z"/>
      <path class="ground" d="M0 80 C240 70 480 84 720 76 S1060 70 1200 74 V90 H0Z"/>
    </svg>`;

const pageHead = (title, lead) => `
    <header class="page-head bleed sky">
      <div class="wrap"><h1>${title}</h1></div>
      ${ridge()}
    </header>
    <p class="lead page-lead">${lead}</p>`;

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
    <section class="hero bleed" aria-labelledby="hero-name">
      <div class="sky"><div class="wrap"><h1 class="hero-name" id="hero-name">${esc(t.name)}</h1></div></div>
      <div class="scene">${scene()}</div>
      <h2 class="sr-only">${esc(h.journeyTitle)}</h2>
      <ol class="journey wrap">${h.journey.map((j) => `<li><span class="place">${esc(j.place)}</span><span class="note">${esc(j.note)}</span></li>`).join('')}</ol>
    </section>
    <p class="lead hero-lead">${esc(h.lead)}</p>
    ${row('glance-title', esc(h.glanceTitle), `<dl class="facts">${glance}</dl>`)}
    ${row('sections-title', esc(h.sectionsTitle), `<ul class="index-list">${sections}
      </ul>`)}`;
  },

  education({ t }) {
    const e = t.education;
    const subjects = e.groups.map((g) => `<li class="subject-group"><h3>${esc(g.title)}</h3><ul class="subjects">${g.items.map((s) => `<li><h4>${esc(s.name)}</h4><p>${esc(s.text)}</p></li>`).join('')}</ul></li>`).join('');
    return `
    ${pageHead(esc(t.nav.education), esc(e.lead))}
    ${row('uni-title', esc(e.universityTitle), `<p class="entry-title">${esc(e.university.name)}</p><p>${esc(e.university.detail)}</p>`)}
    ${row('school-title', esc(e.schoolTitle), `<p class="entry-title">${esc(e.school.name)}</p><p>${esc(e.school.detail)}</p>`)}
    ${row('subjects-title', esc(e.subjectsTitle), `<ul class="subject-groups">${subjects}</ul>`)}
    ${row('current-title', esc(e.currentTitle), `<ul class="plain-list">${e.current.map((c) => `<li>${esc(c)}</li>`).join('')}</ul>`)}`;
  },

  activities({ t }) {
    const a = t.activities;
    return `
    ${pageHead(esc(t.nav.activities), esc(a.lead))}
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
    ${pageHead(esc(t.nav.projects), esc(p.lead))}
    ${items}`;
  },

  plans({ t }) {
    const p = t.plans;
    return `
    ${pageHead(esc(t.nav.plans), esc(p.lead))}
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
    ${pageHead(esc(t.nav.contact), esc(c.lead))}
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
<main id="main" class="solo-main">
  <div class="sky"><div class="wrap"><h1 class="hero-name"><span lang="kk">${esc(all.kk.name)}</span><span lang="en">${esc(all.en.name)}</span></h1></div></div>
  <div class="scene">${scene({ withRoute: false })}</div>
  <div class="wrap"><ul class="choices">${choices}
  </ul></div>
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
<main id="main" class="solo-main">
  <div class="sky"><div class="wrap"><h1 class="hero-name">404</h1></div>${ridge()}</div>
  <div class="wrap"><ul class="choices">
    ${blocks}
  </ul></div>
</main>
</body>
</html>
`;
}

module.exports = { page, root, notFound, esc, fmt };
