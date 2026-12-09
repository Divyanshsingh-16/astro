(function () {
  "use strict";
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---------- Year + today's date line ---------- */
  var yr = $("#year"); if (yr) yr.textContent = new Date().getFullYear();
  var fmt = { weekday: "long", day: "numeric", month: "long", year: "numeric" };
  var todayStr = new Date().toLocaleDateString("en-IN", fmt);
  var tl = $("#todayLine"); if (tl) tl.textContent = todayStr + " · Bhubaneswar";

  /* ---------- Header dropdowns (click, hover via CSS) ---------- */
  $$(".nav-item").forEach(function (item) {
    var btn = $(".nav-btn", item);
    if (!btn) return;
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      var wasOpen = item.classList.contains("open");
      $$(".nav-item.open").forEach(function (i) { i.classList.remove("open"); $(".nav-btn", i).setAttribute("aria-expanded", "false"); });
      if (!wasOpen) { item.classList.add("open"); btn.setAttribute("aria-expanded", "true"); }
    });
  });
  document.addEventListener("click", function () {
    $$(".nav-item.open").forEach(function (i) { i.classList.remove("open"); $(".nav-btn", i).setAttribute("aria-expanded", "false"); });
    var lw = $(".lang-wrap"); if (lw) { lw.classList.remove("open"); $("#langBtn").setAttribute("aria-expanded", "false"); }
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      $$(".nav-item.open").forEach(function (i) { i.classList.remove("open"); });
      closeModal();
    }
  });

  /* ---------- Language selector ---------- */
  var langBtn = $("#langBtn");
  if (langBtn) {
    langBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      var wrap = $(".lang-wrap");
      var open = wrap.classList.toggle("open");
      langBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    $$(".lang-menu button").forEach(function (b) {
      b.addEventListener("click", function () {
        $("#langLabel").textContent = b.getAttribute("data-lang");
        $(".lang-wrap").classList.remove("open");
      });
    });
  }

  /* ---------- Mobile nav ---------- */
  var ham = $("#hamburger"), mob = $("#mobileNav");
  if (ham && mob) {
    ham.addEventListener("click", function () {
      var open = mob.classList.toggle("open");
      ham.setAttribute("aria-expanded", open ? "true" : "false");
    });
    $$("a", mob).forEach(function (a) { a.addEventListener("click", function () { mob.classList.remove("open"); }); });
  }

  /* ---------- Login modal ---------- */
  var modal = $("#loginModal");
  function openModal() { if (modal) { modal.classList.add("open"); var f = $("#li-email"); if (f) f.focus(); } }
  function closeModal() { if (modal) modal.classList.remove("open"); }
  window.__astroCloseModal = closeModal;
  $$("[data-login-open]").forEach(function (b) { b.addEventListener("click", openModal); });
  $$("[data-login-close]").forEach(function (b) { b.addEventListener("click", closeModal); });
  if (modal) modal.addEventListener("click", function (e) { if (e.target === modal) closeModal(); });

  var loginForm = $("#loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var email = $("#li-email").value.trim();
      var pass = $("#li-pass").value;
      var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || /^[6-9]\d{9}$/.test(email.replace(/\s/g, ""));
      var passOk = pass.length >= 6;
      markField($("#li-email"), emailOk);
      markField($("#li-pass"), passOk);
      if (emailOk && passOk) {
        $("#loginSuccess").classList.add("show");
        setTimeout(closeModal, 1400);
      }
    });
    ["li-email", "li-pass"].forEach(function (id) {
      $("#" + id).addEventListener("input", function () { this.closest(".field").classList.remove("invalid"); });
    });
  }
  var signup = $("#signupLink");
  if (signup) signup.addEventListener("click", function (e) { e.preventDefault(); $("#loginTitle").textContent = "Create free account"; $(".form-note").textContent = "One account for kundli, matching and consultations."; });

  function markField(input, ok) {
    if (!input) return;
    var f = input.closest(".field");
    if (f) f.classList.toggle("invalid", !ok);
  }
  window.__astroMarkField = markField;

  /* ---------- Accordion ---------- */
  $$(".acc-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var item = btn.parentElement;
      var open = item.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  });

  /* ---------- Homepage: 12-sign ruled list ---------- */
  var homeList = $("#homeSignList");
  if (homeList) {
    var signs = [
      ["mesha","♈︎","Mesha","ମେଷ","Aries","A steady start favours a conversation you have been postponing. Money matters move slowly but surely.","7","Red"],
      ["vrishabha","♉︎","Vrishabha","ବୃଷ","Taurus","Home and family decisions take priority. Avoid lending money in haste today.","3","White"],
      ["mithuna","♊︎","Mithuna","ମିଥୁନ","Gemini","A short trip or message brings useful information. Keep documents ready.","5","Green"],
      ["karka","♋︎","Karka","କର୍କଟ","Cancer","Emotional clarity improves by afternoon. A senior's advice proves practical.","2","Cream"],
      ["simha","♌︎","Simha","ସିଂହ","Leo","Recognition at work is likely. Channel extra energy into one clear goal.","1","Gold"],
      ["kanya","♍︎","Kanya","କନ୍ୟା","Virgo","Details matter today — a small correction prevents a larger rework later.","6","Grey"],
      ["tula","♎︎","Tula","ତୁଳା","Libra","A partnership decision needs patience. Listen fully before responding.","8","Pastel Blue"],
      ["vrishchika","♏︎","Vrischika","ବୃଶ୍ଚିକ","Scorpio","Research and quiet work pay off. Keep financial plans private for now.","9","Maroon"],
      ["dhanu","♐︎","Dhanu","ଧନୁ","Sagittarius","Travel or study plans gain momentum. Confirm bookings before paying.","4","Yellow"],
      ["makara","♑︎","Makara","ମକର","Capricorn","Discipline shows results. A delayed payment finally moves forward.","10","Brown"],
      ["kumbha","♒︎","Kumbha","କୁମ୍ଭ","Aquarius","An old contact reappears with a useful lead. Verify before committing.","11","Blue"],
      ["meena","♓︎","Meena","ମୀନ","Pisces","Creative work flows well. Rest in the evening; avoid over-committing.","12","Sea Green"]
    ];
    homeList.innerHTML = signs.map(function (s) {
      return '<a class="sign-cell" href="horoscope.html?sign=' + s[0] + '">' +
        '<span class="sign-top"><span class="sign-glyph">' + s[1] + '</span>' +
        '<span class="sign-name">' + s[2] + '</span><span class="sign-odia">' + s[3] + ' · ' + s[4] + '</span></span>' +
        '<p>' + s[5] + '</p>' +
        '<span class="sign-meta">Lucky no. <b>' + s[6] + '</b> &nbsp;·&nbsp; Colour <b>' + s[7] + '</b></span></a>';
    }).join("");
    var hd = $("#horoDateEyebrow");
    if (hd) hd.textContent = "Today · " + todayStr;
  }

  /* ---------- Astrologer filter ---------- */
  var filters = $("#astroFilters");
  if (filters) {
    filters.addEventListener("click", function (e) {
      var btn = e.target.closest("button[data-filter]"); if (!btn) return;
      $$("button", filters).forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
      var f = btn.getAttribute("data-filter");
      var visible = 0;
      $$(".astro-row").forEach(function (row) {
        var show = f === "all" || (" " + row.getAttribute("data-cat") + " ").indexOf(" " + f + " ") > -1;
        row.style.display = show ? "" : "none";
        if (show) visible++;
      });
      var empty = $("#astroEmpty"); if (empty) empty.style.display = visible ? "none" : "block";
    });
  }
})();
