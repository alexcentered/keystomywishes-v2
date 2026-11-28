// Mobile nav toggle + footer year. No trackers, no dependencies.
(function () {
  var t = document.querySelector('.nav-toggle'), n = document.getElementById('site-nav');
  if (t && n) {
    t.addEventListener('click', function () {
      var o = n.classList.toggle('open'); t.setAttribute('aria-expanded', o);
    });
    n.addEventListener('click', function (e) { if (e.target.closest('a')) { n.classList.remove('open'); t.setAttribute('aria-expanded', 'false'); } });
  }
  var y = document.querySelector('[data-year]'); if (y) y.textContent = new Date().getFullYear();
})();
