/* Personal website — client script (no dependencies).
   Loaded in <head> without defer so the theme and "js" class apply before first paint.
   Every feature is progressive enhancement: the pages work fully without JavaScript. */
(function () {
  'use strict';
  var root = document.documentElement;
  root.classList.add('js');

  var LANGS = ['kk', 'ru', 'en'];
  function load(key) { try { return window.localStorage.getItem(key); } catch (e) { return null; } }
  function save(key, val) { try { window.localStorage.setItem(key, val); } catch (e) { /* storage blocked */ } }

  // Theme: dark by default, light if the visitor chose it before.
  if (load('theme') === 'light') root.setAttribute('data-theme', 'light');

  // FR-09: the root chooser (the only page loading "assets/main.js") redirects to the saved language.
  var isRootChooser = document.currentScript && document.currentScript.getAttribute('src') === 'assets/main.js';
  if (isRootChooser) {
    var saved = load('lang');
    if (saved && LANGS.indexOf(saved) !== -1) { location.replace(saved + '/index.html'); return; }
  }

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.addEventListener('DOMContentLoaded', function () {
    each('[data-lang]', function (a) { a.addEventListener('click', function () { save('lang', a.getAttribute('data-lang')); }); });
    var pageLang = root.getAttribute('lang');
    if (LANGS.indexOf(pageLang) !== -1 && !document.querySelector('.solo-main')) save('lang', pageLang);

    initTheme();
    initMenu();
    initRoles();
    initReveal();
    initScroll();
    initCopy();
    initDescToggle();
    initContactForm();
  });

  function each(sel, fn) { Array.prototype.forEach.call(document.querySelectorAll(sel), fn); }

  var toastTimer;
  function toast(text) {
    var el = document.querySelector('.toast');
    if (!el) return;
    el.textContent = text;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('show'); }, 2200);
  }

  function initTheme() {
    var btn = document.querySelector('.theme-toggle');
    if (!btn) return;
    function label() {
      var light = root.getAttribute('data-theme') === 'light';
      btn.setAttribute('aria-label', btn.getAttribute(light ? 'data-dark' : 'data-light'));
    }
    label();
    btn.addEventListener('click', function () {
      var light = root.getAttribute('data-theme') === 'light';
      if (light) root.removeAttribute('data-theme'); else root.setAttribute('data-theme', 'light');
      save('theme', light ? 'dark' : 'light');
      label();
    });
  }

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

  // Hero line "I ___" goes through the roles once and stops on the first one (CR-03, WCAG 2.2.2);
  // it also pauses while hovered or focused.
  function initRoles() {
    var el = document.querySelector('.role-word');
    if (!el || reduce) return;
    var roles;
    try { roles = JSON.parse(el.getAttribute('data-roles')); } catch (e) { return; }
    var i = 0, paused = false;
    var line = el.parentNode;
    ['mouseenter', 'focusin'].forEach(function (ev) { line.addEventListener(ev, function () { paused = true; }); });
    ['mouseleave', 'focusout'].forEach(function (ev) { line.addEventListener(ev, function () { paused = false; }); });
    var timer = setInterval(function () {
      if (paused) return;
      el.classList.add('out');
      setTimeout(function () {
        i = (i + 1) % roles.length;
        el.textContent = roles[i];
        el.classList.remove('out');
        if (i === 0) clearInterval(timer); // one full cycle, then stay
      }, 350);
    }, 2600);
  }

  // Sections rise in; stats count up; the IELTS ring fills. Skipped entirely under reduced motion.
  function initReveal() {
    if (reduce || !('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        el.classList.add('in');
        io.unobserve(el);
        if (el.hasAttribute('data-count')) countUp(el);
        var ring = el.querySelector && el.querySelector('.ring .fgc');
        if (ring) ring.style.strokeDashoffset = ring.getAttribute('data-offset'); // CR-09
      });
    }, { threshold: 0.12 });
    each('.reveal, [data-count]', function (el) { io.observe(el); });
    root.classList.add('reveal-ready');
  }

  function countUp(el) {
    var n = parseInt(el.getAttribute('data-count'), 10) || 0;
    var i = 0;
    el.textContent = '0';
    var t = setInterval(function () { i += 1; el.textContent = String(i); if (i >= n) clearInterval(t); }, Math.max(35, 600 / n));
  }

  // Reading progress bar, timeline fill, back-to-top button.
  function initScroll() {
    var bar = document.querySelector('.progress');
    var tl = document.querySelector('.tl');
    var top = document.querySelector('.to-top');
    var ticking = false;
    function update() {
      ticking = false;
      var h = document.documentElement;
      var max = h.scrollHeight - h.clientHeight;
      if (bar) bar.style.transform = 'scaleX(' + (max > 0 ? h.scrollTop / max : 0) + ')';
      if (tl) {
        var r = tl.getBoundingClientRect();
        var f = reduce ? 1 : Math.min(1, Math.max(0, (window.innerHeight * 0.7 - r.top) / (r.height || 1)));
        tl.style.setProperty('--fill', f.toFixed(3));
      }
      if (top) top.classList.toggle('show', h.scrollTop > 900);
    }
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; window.requestAnimationFrame(update); } }, { passive: true });
    window.addEventListener('resize', update);
    update();
    if (top) top.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
      var main = document.getElementById('main');
      if (main) main.focus({ preventScroll: true });
    });
  }

  function initCopy() {
    each('.copy', function (btn) {
      btn.addEventListener('click', function () {
        var text = btn.getAttribute('data-copy');
        var ok = function () { toast(btn.getAttribute('data-ok')); };
        var fail = function () { toast(btn.getAttribute('data-fail')); };
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(ok, fail);
        else fail();
      });
    });
  }

  // Subjects by semester: compact chips, or full descriptions on request.
  function initDescToggle() {
    each('.desc-toggle', function (btn) {
      var box = btn.closest('.sems');
      btn.hidden = false;
      btn.addEventListener('click', function () {
        var on = btn.getAttribute('aria-pressed') !== 'true';
        btn.setAttribute('aria-pressed', String(on));
        btn.textContent = btn.getAttribute(on ? 'data-hide' : 'data-show');
        box.classList.toggle('show-desc', on);
      });
    });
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
      if (text) { field.setAttribute('aria-invalid', 'true'); err.textContent = text; err.hidden = false; }
      else { field.removeAttribute('aria-invalid'); err.textContent = ''; err.hidden = true; }
    }
    function validate() {
      var first = null;
      if (!name.value.trim()) { setError(name, form.getAttribute('data-err-name')); first = first || name; } else setError(name, '');
      if (message.value.trim().length < min) { setError(message, form.getAttribute('data-err-message')); first = first || message; } else setError(message, '');
      if (first) first.focus();
      return !first;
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
      form.setAttribute('data-last-href', href); // CR-04: lets the test check the real link
      window.location.href = href;
    });
  }
})();
