(function () {
  "use strict";
  var mark = window.__astroMarkField;
  var form = document.getElementById("matchForm");
  if (!form) return;
  var q = new URLSearchParams(window.location.search);
  var p1 = q.get("p1"), p2 = q.get("p2");
  if (p1) document.getElementById("mf-n1").value = p1;
  if (p2) document.getElementById("mf-n2").value = p2;

  var I18N = window.AstroI18n || null;
  function tr(k, v) { return I18N ? I18N.t(k, v) : k; }
  function showResult(scroll) {
    var n1 = document.getElementById("mf-n1").value.trim() || tr("partner1Default");
    var n2 = document.getElementById("mf-n2").value.trim() || tr("partner2Default");
    document.getElementById("matchTitle").textContent = tr("matchingTitleTpl", { n1: n1, n2: n2 });
    document.getElementById("matchVerdict").textContent = tr("matchingVerdict");
    document.getElementById("matchReading").textContent = tr("matchingReadingTpl", { n1: n1, n2: n2 });
    var r = document.getElementById("matchResult");
    r.style.display = "";
    if (scroll !== false) r.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  window.addEventListener("astro:langchange", function () {
    var r = document.getElementById("matchResult");
    if (r && r.style.display !== "none") showResult(false);
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var fields = [
      [document.getElementById("mf-n1"), document.getElementById("mf-n1").value.trim().length >= 3],
      [document.getElementById("mf-n2"), document.getElementById("mf-n2").value.trim().length >= 3],
      [document.getElementById("mf-d1"), !!document.getElementById("mf-d1").value],
      [document.getElementById("mf-d2"), !!document.getElementById("mf-d2").value],
      [document.getElementById("mf-t1"), !!document.getElementById("mf-t1").value],
      [document.getElementById("mf-t2"), !!document.getElementById("mf-t2").value],
      [document.getElementById("mf-p1"), document.getElementById("mf-p1").value.trim().length >= 2],
      [document.getElementById("mf-p2"), document.getElementById("mf-p2").value.trim().length >= 2]
    ];
    var ok = true;
    fields.forEach(function (f) { mark(f[0], f[1]); if (!f[1]) ok = false; });
    if (!ok) { var inv = form.querySelector(".field.invalid input"); if (inv) inv.focus(); return; }
    showResult();
  });
  if (p1 && p2) showResult();
})();
