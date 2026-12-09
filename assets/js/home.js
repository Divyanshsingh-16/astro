(function () {
  "use strict";
  var mark = window.__astroMarkField;
  var form = document.getElementById("kundliForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = document.getElementById("kf-name");
      var place = document.getElementById("kf-place");
      var dob = document.getElementById("kf-dob");
      var tob = document.getElementById("kf-tob");
      var ok = true;
      function check(input, valid) { mark(input, valid); if (!valid) ok = false; }
      check(name, name.value.trim().length >= 3);
      check(place, place.value.trim().length >= 2);
      var dobOk = !!dob.value && new Date(dob.value) < new Date();
      check(dob, dobOk);
      check(tob, !!tob.value);
      if (!ok) { var firstInvalid = form.querySelector(".field.invalid input"); if (firstInvalid) firstInvalid.focus(); return; }
      var gender = (form.querySelector("input[name=gender]:checked") || {}).value || "";
      var q = "?name=" + encodeURIComponent(name.value.trim()) +
              "&dob=" + encodeURIComponent(dob.value) +
              "&tob=" + encodeURIComponent(tob.value) +
              "&place=" + encodeURIComponent(place.value.trim()) +
              "&gender=" + encodeURIComponent(gender);
      window.location.href = "kundli-result.html" + q;
    });
    ["kf-name", "kf-place", "kf-dob", "kf-tob"].forEach(function (id) {
      document.getElementById(id).addEventListener("input", function () { this.closest(".field").classList.remove("invalid"); });
    });
  }

  var mini = document.getElementById("matchMiniForm");
  if (mini) {
    mini.addEventListener("submit", function (e) {
      e.preventDefault();
      var n1 = document.getElementById("m1-name"), n2 = document.getElementById("m2-name");
      var d1 = document.getElementById("m1-dob"), d2 = document.getElementById("m2-dob");
      var ok = true;
      function check(input, valid) { mark(input, valid); if (!valid) ok = false; }
      check(n1, n1.value.trim().length >= 3);
      check(n2, n2.value.trim().length >= 3);
      check(d1, !!d1.value);
      check(d2, !!d2.value);
      if (!ok) return;
      window.location.href = "matching.html?p1=" + encodeURIComponent(n1.value.trim()) + "&p2=" + encodeURIComponent(n2.value.trim());
    });
  }
})();
