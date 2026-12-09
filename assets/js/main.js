(function () {
  "use strict";
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---------- Year + today's date line (localized) ---------- */
  var I18N = window.AstroI18n || null;
  function lang() { return I18N ? I18N.getLang() : "hi"; }
  function loc() { return lang() === "hi" ? "hi-IN" : "en-IN"; }
  function tr(key, vars) { return I18N ? I18N.t(key, vars) : key; }
  var FMT = { weekday: "long", day: "numeric", month: "long", year: "numeric" };
  function renderTodayLine() {
    var tl = $("#todayLine");
    if (tl) tl.textContent = new Date().toLocaleDateString(loc(), FMT) + " · " + tr("cityBhubaneswar");
    var hd = $("#horoDateEyebrow");
    if (hd) hd.textContent = tr("todayPrefix") + new Date().toLocaleDateString(loc(), FMT);
  }
  var yr = $("#year"); if (yr) yr.textContent = new Date().getFullYear();
  renderTodayLine();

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

  /* Language selector is owned by translations.js (AstroI18n) */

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
  var loginMode = "login";
  function renderLoginTexts() {
    var title = $("#loginTitle"), note = $(".form-note");
    if (!title || !note) return;
    if (loginMode === "create") {
      title.textContent = tr("createAccountTitle");
      note.textContent = tr("signupNote");
    } else {
      title.textContent = tr("loginTitle");
      note.textContent = tr($("#signupLink") ? "loginNoteHome" : "loginNote");
    }
  }
  var signup = $("#signupLink");
  if (signup) signup.addEventListener("click", function (e) { e.preventDefault(); loginMode = "create"; renderLoginTexts(); });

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

  /* ---------- Homepage: 12-sign ruled list (localized) ---------- */
  var signs = [
    ["mesha","♈︎","Mesha","मेष","ମେଷ","Aries","A steady start favours a conversation you have been postponing. Money matters move slowly but surely.","स्थिर शुरुआत से वह बातचीत आसान होगी जिसे आप टाल रहे थे। धन संबंधी मामले धीरे लेकिन निश्चित रूप से आगे बढ़ेंगे।","7","Red","लाल"],
    ["vrishabha","♉︎","Vrishabha","वृषभ","ବୃଷ","Taurus","Home and family decisions take priority. Avoid lending money in haste today.","घर और परिवार के निर्णय आज प्राथमिकता में हैं। जल्दबाज़ी में पैसे उधार देने से बचें।","3","White","सफ़ेद"],
    ["mithuna","♊︎","Mithuna","मिथुन","ମିଥୁନ","Gemini","A short trip or message brings useful information. Keep documents ready.","छोटी यात्रा या संदेश उपयोगी जानकारी लाएगा। दस्तावेज़ तैयार रखें।","5","Green","हरा"],
    ["karka","♋︎","Karka","कर्क","କର୍କଟ","Cancer","Emotional clarity improves by afternoon. A senior's advice proves practical.","दोपहर तक भावनात्मक स्पष्टता बढ़ेगी। किसी बड़े की सलाह व्यावहारिक साबित होगी।","2","Cream","क्रीम"],
    ["simha","♌︎","Simha","सिंह","ସିଂହ","Leo","Recognition at work is likely. Channel extra energy into one clear goal.","कार्यस्थल पर पहचान मिलने की संभावना है। अतिरिक्त ऊर्जा एक स्पष्ट लक्ष्य पर लगाएं।","1","Gold","सुनहरा"],
    ["kanya","♍︎","Kanya","कन्या","କନ୍ୟା","Virgo","Details matter today — a small correction prevents a larger rework later.","आज विवरण मायने रखते हैं — छोटा सुधार बाद में बड़े पुनःकार्य से बचाता है।","6","Grey","धूसर"],
    ["tula","♎︎","Tula","तुला","ତୁଳା","Libra","A partnership decision needs patience. Listen fully before responding.","साझेदारी का निर्णय धैर्य मांगता है। जवाब देने से पहले पूरी बात सुनें।","8","Pastel Blue","हल्का नीला"],
    ["vrishchika","♏︎","Vrischika","वृश्चिक","ବୃଶ୍ଚିକ","Scorpio","Research and quiet work pay off. Keep financial plans private for now.","शोध और शांत कार्य रंग लाएगा। फिलहाल वित्तीय योजनाएँ निजी रखें।","9","Maroon","गहरा लाल"],
    ["dhanu","♐︎","Dhanu","धनु","ଧନୁ","Sagittarius","Travel or study plans gain momentum. Confirm bookings before paying.","यात्रा या अध्ययन की योजनाओं को गति मिलेगी। भुगतान से पहले बुकिंग पक्की करें।","4","Yellow","पीला"],
    ["makara","♑︎","Makara","मकर","ମକର","Capricorn","Discipline shows results. A delayed payment finally moves forward.","अनुशासन परिणाम दिखाएगा। रुका हुआ भुगतान अंततः आगे बढ़ेगा।","10","Brown","भूरा"],
    ["kumbha","♒︎","Kumbha","कुंभ","କୁମ୍ଭ","Aquarius","An old contact reappears with a useful lead. Verify before committing.","पुराना संपर्क फिर सामने आएगा और उपयोगी सुराग मिलेगा। प्रतिबद्ध होने से पहले जांच करें।","11","Blue","नीला"],
    ["meena","♓︎","Meena","मीन","ମୀନ","Pisces","Creative work flows well. Rest in the evening; avoid over-committing.","रचनात्मक कार्य अच्छी तरह चलेगा। शाम को आराम करें; अधिक वादे करने से बचें।","12","Sea Green","समुद्री हरा"]
  ];
  function renderHomeSigns() {
    var homeList = $("#homeSignList");
    if (!homeList) return;
    var hi = lang() === "hi";
    homeList.innerHTML = signs.map(function (s) {
      var name = hi ? s[3] : s[2];
      var snippet = hi ? s[7] : s[6];
      var colour = hi ? s[10] : s[9];
      var secondary = hi ? (s[2] + " · " + s[4]) : (s[4] + " · " + s[5]);
      return '<a class="sign-cell" href="horoscope.html?sign=' + s[0] + '">' +
        '<span class="sign-top"><span class="sign-glyph">' + s[1] + '</span>' +
        '<span class="sign-name">' + name + '</span><span class="sign-odia">' + secondary + '</span></span>' +
        '<p>' + snippet + '</p>' +
        '<span class="sign-meta">' + tr("luckyNumber") + ' <b>' + s[8] + '</b> &nbsp;·&nbsp; ' + tr("luckyColour") + ' <b>' + colour + '</b></span></a>';
    }).join("");
  }
  renderHomeSigns();

  window.addEventListener("astro:langchange", function () {
    renderTodayLine();
    renderHomeSigns();
    renderLoginTexts();
  });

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
