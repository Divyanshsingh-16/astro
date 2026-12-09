(function () {
  "use strict";
  /* Personalise from query string (homepage form) */
  var I18N = window.AstroI18n || null;
  function lang() { return I18N ? I18N.getLang() : "hi"; }
  function loc() { return lang() === "hi" ? "hi-IN" : "en-IN"; }
  function tr(k, v) { return I18N ? I18N.t(k, v) : k; }
  var q = new URLSearchParams(window.location.search);
  function niceDate(iso) {
    if (!iso) return null;
    var d = new Date(iso + "T00:00:00");
    if (isNaN(d)) return null;
    return d.toLocaleDateString(loc(), { day: "numeric", month: "long", year: "numeric" });
  }
  var name = q.get("name"), dobIso = q.get("dob"), dob = niceDate(dobIso), tob = q.get("tob"), place = q.get("place");
  function renderDates() {
    document.getElementById("bdDob").textContent = dobIso ? niceDate(dobIso) : new Date(1998, 7, 14).toLocaleDateString(loc(), { day: "numeric", month: "long", year: "numeric" });
    document.getElementById("repDate").textContent = new Date().toLocaleDateString(loc(), { day: "numeric", month: "long", year: "numeric" });
    if (name) {
      var sub = document.getElementById("repSub");
      sub.textContent = tr("reportSubPersonal");
    }
  }
  if (name) document.getElementById("repName").textContent = name;
  if (tob) document.getElementById("bdTob").textContent = tob + " (IST)";
  if (place) document.getElementById("bdPlace").textContent = place;
  renderDates();
  window.addEventListener("astro:langchange", renderDates);

  /* Report tabs */
  var tabBtns = document.querySelectorAll("[data-tab]");
  tabBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      tabBtns.forEach(function (b) { b.classList.remove("active"); b.setAttribute("aria-selected", "false"); });
      btn.classList.add("active"); btn.setAttribute("aria-selected", "true");
      document.querySelectorAll("[data-panel]").forEach(function (p) {
        p.classList.toggle("active", p.getAttribute("data-panel") === btn.getAttribute("data-tab"));
      });
    });
  });

  /* Chart D1/D9 switch */
  var chartBtns = document.querySelectorAll("[data-charttab]");
  chartBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      chartBtns.forEach(function (b) { b.classList.remove("active"); b.setAttribute("aria-selected", "false"); });
      btn.classList.add("active"); btn.setAttribute("aria-selected", "true");
      var which = btn.getAttribute("data-charttab");
      document.getElementById("chartD1").style.display = which === "d1" ? "" : "none";
      document.getElementById("chartD9").style.display = which === "d9" ? "" : "none";
    });
  });

  /* Open dosha tab when linked with #dosha */
  if (window.location.hash === "#dosha") {
    var db = document.querySelector('[data-tab="dosha"]');
    if (db) db.click();
  }

  /* Keyboard arrows for tabs */
  document.addEventListener("keydown", function (e) {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    var active = document.querySelector("[data-tab].active");
    if (!active || !active.closest(".tabs")) return;
    var list = Array.prototype.slice.call(document.querySelectorAll("[data-tab]"));
    var i = list.indexOf(active);
    var next = e.key === "ArrowRight" ? list[(i + 1) % list.length] : list[(i - 1 + list.length) % list.length];
    if (next) next.click();
  });
})();
