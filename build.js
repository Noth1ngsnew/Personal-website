#!/usr/bin/env node
'use strict';
// Static site generator: content/*.json + src/templates.js -> dist/
// Usage: node build.js        (Node.js 18+, no npm dependencies)

const fs = require('fs');
const path = require('path');
const tpl = require('./src/templates');

const ROOT = __dirname;
const DIST = path.join(ROOT, 'dist');
const readJson = (f) => JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8'));

const site = readJson('content/site.json');
const all = {};
for (const l of site.languages) all[l.code] = readJson(`content/${l.code}.json`);

// --- 1. Translation check: every language must have exactly the structure of en.json ---
function compare(ref, other, where, errors) {
  if (Array.isArray(ref)) {
    if (!Array.isArray(other)) return errors.push(`${where}: expected a list`);
    if (ref.length !== other.length) errors.push(`${where}: ${other.length} items, expected ${ref.length}`);
    ref.forEach((v, i) => other[i] !== undefined && compare(v, other[i], `${where}[${i}]`, errors));
  } else if (ref && typeof ref === 'object') {
    if (!other || typeof other !== 'object') return errors.push(`${where}: expected an object`);
    for (const k of Object.keys(ref)) {
      if (!(k in other)) errors.push(`${where}.${k}: missing`);
      else compare(ref[k], other[k], `${where}.${k}`, errors);
    }
    for (const k of Object.keys(other)) if (!(k in ref)) errors.push(`${where}.${k}: not in en.json`);
  } else if (typeof ref !== typeof other) {
    errors.push(`${where}: wrong type`);
  } else if (typeof ref === 'string' && ref.trim() !== '' && other.trim() === '') {
    errors.push(`${where}: empty translation`);
  } else if (typeof ref === 'string') {
    // CR-10: a translation must keep the same {placeholders} as English, e.g. {email}, {min}, {year}.
    const ph = (x) => (x.match(/\{\w+\}/g) || []).sort().join(',');
    if (ph(ref) !== ph(other)) errors.push(`${where}: placeholders ${ph(other) || 'none'} differ from en (${ph(ref)})`);
  }
}
const errors = [];
for (const l of site.languages) if (l.code !== 'en') compare(all.en, all[l.code], l.code, errors);
for (const p of site.pages) {
  if (p !== 'index' && !all.en.nav[p]) errors.push(`nav.${p} missing`);
  if (!all.en.meta[p]) errors.push(`meta.${p} missing`);
}
for (const p of site.projects) if (!all.en.projects.items[p.id]) errors.push(`projects.items.${p.id} missing`);
if (errors.length) {
  console.error('Build stopped — translation problems:\n  ' + errors.join('\n  '));
  process.exit(1);
}

// --- 2. Generate ---
fs.rmSync(DIST, { recursive: true, force: true });
const write = (rel, html) => {
  const file = path.join(DIST, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html, 'utf8');
};

let count = 0;
for (const l of site.languages) {
  for (const slug of site.pages) {
    write(`${l.code}/${slug}.html`, tpl.page({ lang: l.code, t: all[l.code], site, slug }));
    count++;
  }
}
write('index.html', tpl.root({ site, all }));
write('404.html', tpl.notFound({ site, all }));
count += 2;

// --- 3. Copy assets and server config ---
fs.cpSync(path.join(ROOT, 'src/assets'), path.join(DIST, 'assets'), { recursive: true });
fs.copyFileSync(path.join(ROOT, 'src/static/.htaccess'), path.join(DIST, '.htaccess'));

console.log(`Built ${count} pages for ${site.languages.map((l) => l.code).join(', ')} into dist/`);
