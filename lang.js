// Kikirik website: switches the page between Türkçe, English, Deutsch and Español.
// Text comes either from window.T[lang][key] (elements with data-t="key")
// or from whole blocks marked data-only="tr|en|de|es".
(function () {
  var LANGS = ['tr', 'en', 'de', 'es'];

  function pick() {
    var q = new URLSearchParams(location.search).get('lang');
    if (LANGS.indexOf(q) >= 0) return q;
    try {
      var saved = localStorage.getItem('kikirik-lang');
      if (LANGS.indexOf(saved) >= 0) return saved;
    } catch (e) {}
    var nav = (navigator.languages || [navigator.language || 'en']);
    for (var i = 0; i < nav.length; i++) {
      var code = String(nav[i]).slice(0, 2).toLowerCase();
      if (LANGS.indexOf(code) >= 0) return code;
    }
    return 'en';
  }

  function apply(lang) {
    var dict = (window.T && window.T[lang]) || {};
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-t]').forEach(function (el) {
      var v = dict[el.getAttribute('data-t')];
      if (v != null) el.innerHTML = v;
    });
    document.querySelectorAll('[data-only]').forEach(function (el) {
      el.classList.toggle('show', el.getAttribute('data-only') === lang);
    });
    var title = dict.title || document.documentElement.getAttribute('data-title-' + lang);
    if (title) document.title = title;
    document.querySelectorAll('.langs button').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === lang));
    });
    // Keep the chosen language when moving between pages.
    document.querySelectorAll('a[data-keep-lang]').forEach(function (a) {
      var url = new URL(a.getAttribute('href'), location.href);
      url.searchParams.set('lang', lang);
      a.href = url.pathname.split('/').pop() + url.search + url.hash;
    });
    try { localStorage.setItem('kikirik-lang', lang); } catch (e) {}
  }

  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.langs button').forEach(function (b) {
      b.addEventListener('click', function () { apply(b.getAttribute('data-lang')); });
    });
    apply(pick());
  });
})();
