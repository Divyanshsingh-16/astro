(function () {
  "use strict";
  var mark = window.__astroMarkField;
  var form = document.getElementById("matchForm");
  if (!form) return;
  var q = new URLSearchParams(window.location.search);
  var p1 = q.get("p1"), p2 = q.get("p2");
  if (p1) document.getElementById("mf-n1").value = p1;
  if (p2) document.getElementById("mf-n2").value = p2;

  function showResult() {
    var n1 = document.getElementById("mf-n1").value.trim() || "Partner 1";
    var n2 = document.getElementById("mf-n2").value.trim() || "Partner 2";
    document.getElementById("matchTitle").textContent = n1 + " & " + n2;
    document.getElementById("matchVerdict").textContent = "31 / 36 · Very Good Match";
    document.getElementById("matchReading").textContent =
      n1 + " and " + n2 + " score 31 of 36 in this sample calculation. Bhakoot at full marks indicates mutual love and family harmony; a small loss in Yoni suggests different temperaments that honest communication balances well.";
    var r = document.getElementById("matchResult");
    r.style.display = "";
    r.scrollIntoView({ behavior: "smooth", block: "start" });
  }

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
