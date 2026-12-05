/* Personal website — client script (no dependencies).
   Loaded in <head> without defer so the "js" class is set before first paint. */
(function () {
  'use strict';
  var root = document.documentElement;
  root.classList.add('js');

  var KEY = 'lang';
  var LANGS = ['kk', 'ru', 'en'];

  function getSavedLang() {
    try { return window.localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function saveLang(code) {
    try { window.localStorage.setItem(KEY, code); } catch (e) { /* storage blocked: ignore */ }
  }

  // FR-09: root page sends a returning visitor to the saved language.
  // Only the root chooser loads the script as "assets/main.js" (language pages use "../", 404 uses "/").
  var isRootChooser = document.currentScript && document.currentScript.getAttribute('src') === 'assets/main.js';
  if (isRootChooser) {
    var saved = getSavedLang();
    if (saved && LANGS.indexOf(saved) !== -1) {
      location.replace(saved + '/index.html');
      return;
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    // Remember the language whenever a language link is used (also on the current page).
    Array.prototype.forEach.call(document.querySelectorAll('[data-lang]'), function (a) {
      a.addEventListener('click', function () { saveLang(a.getAttribute('data-lang')); });
    });
    var pageLang = root.getAttribute('lang');
    // A visit to a language page counts as choosing that language (root chooser and 404 excluded).
    if (LANGS.indexOf(pageLang) !== -1 && !document.querySelector('.root-main')) {
      saveLang(pageLang);
    }

    initMenu();
    initReveal();
    initContactForm();
  });

  function initMenu() {
    var btn = document.querySelector('.menu-toggle');
    var nav = document.getElementById('site-nav');
    if (!btn || !nav) return;
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!open));
      nav.classList.toggle('is-open', !open);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        btn.setAttribute('aria-expanded', 'false');
        nav.classList.remove('is-open');
        btn.focus();
      }
    });
  }

  function initReveal() {
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) return; // content simply stays visible
    var items = document.querySelectorAll('.reveal');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -40px 0px', threshold: 0.05 });
    Array.prototype.forEach.call(items, function (el) { io.observe(el); });
    root.classList.add('reveal-ready');
  }

  // FR-10: validate, then open a mailto: draft. Nothing is sent to a server.
  function initContactForm() {
    var form = document.getElementById('contact-form');
    if (!form) return;
    form.noValidate = true;
    var name = form.querySelector('#cf-name');
    var message = form.querySelector('#cf-message');
    var status = form.querySelector('.status');
    var min = parseInt(form.getAttribute('data-min'), 10) || 10;

    function setError(field, text) {
      var err = document.getElementById(field.id + '-err');
      if (text) {
        field.setAttribute('aria-invalid', 'true');
        err.textContent = text;
        err.hidden = false;
      } else {
        field.removeAttribute('aria-invalid');
        err.textContent = '';
        err.hidden = true;
      }
    }

    function validate() {
      var ok = true;
      var first = null;
      if (!name.value.trim()) {
        setError(name, form.getAttribute('data-err-name')); ok = false; first = first || name;
      } else setError(name, '');
      if (message.value.trim().length < min) {
        setError(message, form.getAttribute('data-err-message')); ok = false; first = first || message;
      } else setError(message, '');
      if (first) first.focus();
      return ok;
    }

    [name, message].forEach(function (f) {
      f.addEventListener('input', function () { if (f.getAttribute('aria-invalid')) validate(); });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      status.textContent = '';
      if (!validate()) return;
      var subject = form.getAttribute('data-subject').replace('{name}', name.value.trim());
      var href = 'mailto:' + form.getAttribute('data-email') +
        '?subject=' + encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(message.value.trim() + '\n\n— ' + name.value.trim());
      status.textContent = form.getAttribute('data-status');
      window.location.href = href;
    });
  }
})();
