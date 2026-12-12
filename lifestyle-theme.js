/* Shared viewing preference; original site interactions remain independent. */
(function () {
  'use strict';
  var key = 'renewalsforlifestyle:theme';
  var root = document.documentElement;
  var page = /^\/blueprint(?:\/|$)/.test(location.pathname) ? 'blueprint' :
    /^\/assets(?:\/|$)/.test(location.pathname) ? 'assets' :
    /^\/healthhub(?:\/|$)/.test(location.pathname) ? 'healthhub' : 'home';
  var button, icon, label;
  root.dataset.lifestylePage = page;
  function valid(value) { return value === 'light' ? 'light' : 'dark'; }
  function read() { try { return valid(localStorage.getItem(key)); } catch (_) { return 'dark'; } }
  var theme = read();
  function apply(value) {
    theme = valid(value);
    root.dataset.theme = theme;
    if (button) {
      var destination = theme === 'dark' ? 'Light' : 'Dark';
      label.textContent = destination;
      button.setAttribute('aria-label', 'Switch to ' + destination.toLowerCase() + ' viewing mode');
      button.setAttribute('title', 'Switch to ' + destination.toLowerCase() + ' viewing mode');
      icon.innerHTML = theme === 'dark' ? '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5"/>' : '<path d="M20.4 14.4A8.5 8.5 0 0 1 9.6 3.6a8.5 8.5 0 1 0 10.8 10.8Z"/>';
    }
  }
  apply(theme);
  window.addEventListener('storage', function (event) {
    if (event.key === key || event.key === null) apply(event.newValue);
  });
  window.addEventListener('pageshow', function (event) { if (event.persisted) apply(read()); });
  function mount() {
    if (document.getElementById('lifestyle-viewing')) return;
    if (page === 'blueprint' && !document.querySelector('[data-dbr-ecosystem]')) {
      // The compiled Blueprint hydrates the document. Keep the new footer outside
      // its main tree, just like the independent viewing control, after first commit.
      var footerMount = document.createElement('div');
      footerMount.setAttribute('data-dbr-ecosystem', '');
      var main = document.querySelector('body > main');
      if (main) main.insertAdjacentElement('afterend', footerMount);
      else document.body.appendChild(footerMount);
      if (window.DBRFooter) window.DBRFooter.mount(footerMount);
    }
    var strip = document.createElement('div');
    strip.id = 'lifestyle-viewing';
    strip.setAttribute('role', 'group');
    strip.setAttribute('aria-label', 'Viewing preference');
    strip.innerHTML = '<span class="lifestyle-viewing-caption">Viewing mode</span><button type="button" id="lifestyle-theme-toggle"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"></svg><span></span></button>';
    document.body.appendChild(strip); // Outside #root and the blueprint main; never edits compiled React assets.
    button = strip.querySelector('button');
    icon = button.querySelector('svg');
    label = button.querySelector('span');
    button.addEventListener('click', function () {
      apply(theme === 'dark' ? 'light' : 'dark');
      try { localStorage.setItem(key, theme); } catch (_) { /* Viewing works even when persistence is unavailable. */ }
    });
    apply(theme);
  }
  function ready() {
    // Blueprint hydrates the document. Wait for its initial commit before adding an independent sibling.
    if (page === 'blueprint') setTimeout(mount, 1200);
    else mount();
  }
  // The image-rich home document is large. Make its viewing control available
  // during parsing, rather than waiting for every original script to load.
  // Blueprint retains its hydration-safe delayed sibling insertion.
  if (page !== 'blueprint') {
    if (document.body) mount();
    else {
      var bodyObserver = new MutationObserver(function () {
        if (document.body) { bodyObserver.disconnect(); mount(); }
      });
      bodyObserver.observe(root, { childList: true });
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready, { once: true });
  else ready();
}());
