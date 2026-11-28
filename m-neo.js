/* NET Law-Verse app: switches the pastel/ink "neo" look on for UGC NET screens only.
   The Home and Exams chooser screens (the app's landing pages) and the CLAT PG, AIBE, AILET, CUET PG, UG, semester and blog screens keep their current look. */
(function () {
  var r = document.documentElement, other = /^(#\/?|#\/exams\/?|#\/(clat|aibe|ailet|cuet|ug|sem|blog).*)$/;
  function sync() { if (other.test(location.hash || '')) r.removeAttribute('data-neo'); else r.setAttribute('data-neo', 'net'); }
  sync();
  addEventListener('hashchange', sync);
})();
