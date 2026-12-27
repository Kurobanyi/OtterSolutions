/* Comportamiento ligero (CSP-safe) para las páginas dedicadas /otterhtml, /otteroffice y /otterswiss */
(function () {
  "use strict";

  function attachCopy(selector, attr, doneLabel) {
    document.querySelectorAll(selector).forEach(function (btn) {
      btn.addEventListener("click", function () {
        var val = btn.getAttribute(attr);
        if (!val || !navigator.clipboard) return;
        var orig = btn.textContent;
        navigator.clipboard.writeText(val).then(function () {
          btn.textContent = doneLabel;
          setTimeout(function () {
            btn.textContent = orig;
          }, 1800);
        }).catch(function () {});
      });
    });
  }

  attachCopy("[data-copy-hash]", "data-copy-hash", "Copiado ✓");
  attachCopy("[data-copy-cmd]", "data-copy-cmd", "Comando copiado ✓");
})();
