(function () {
  var btn = document.querySelector('.nav-toggle');
  var menu = document.getElementById('mobile-menu');
  if (!btn || !menu) return;
  function set(open) {
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menu.hidden = !open;
  }
  btn.addEventListener('click', function () { set(menu.hidden); });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) set(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
  window.matchMedia('(min-width: 901px)').addEventListener('change', function (e) { if (e.matches) set(false); });
})();

// Copy buttons on code blocks
(function () {
  document.querySelectorAll('.copy-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var box = btn.closest('.code-col, .code-card, .inline-code');
      var pre = box && (box.matches('.inline-code') ? box.querySelector('code') : box.querySelector('pre'));
      if (!pre) return;
      var text = pre.innerText.replace(/\u00a0/g, ' ');
      var label = btn.querySelector('.copy-label');
      function done() {
        btn.classList.add('copied');
        if (label) label.textContent = 'Copied';
        setTimeout(function () { btn.classList.remove('copied'); if (label) label.textContent = 'Copy'; }, 1600);
      }
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(done, fallback);
      } else { fallback(); }
      function fallback() {
        var ta = document.createElement('textarea');
        ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy'); done(); } catch (e) {}
        document.body.removeChild(ta);
      }
    });
  });
})();
