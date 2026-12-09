(function () {
  "use strict";
  var d = document.getElementById("adminDate");
  if (d) d.textContent = new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

  var ham = document.getElementById("adminHam");
  var side = document.getElementById("adminSide");
  if (ham && side) ham.addEventListener("click", function () { side.classList.toggle("open"); });

  var search = document.getElementById("adminSearch");
  var filter = document.getElementById("statusFilter");
  var rows = Array.prototype.slice.call(document.querySelectorAll("#adminTable tbody tr"));
  var empty = document.getElementById("adminEmpty");
  var count = document.getElementById("rowCount");

  function apply() {
    var q = (search.value || "").trim().toLowerCase();
    var f = filter.value;
    var visible = 0;
    rows.forEach(function (row) {
      var matchQ = !q || row.textContent.toLowerCase().indexOf(q) > -1;
      var matchF = f === "all" || row.getAttribute("data-status") === f;
      var show = matchQ && matchF;
      row.classList.toggle("hidden-row", !show);
      if (show) visible++;
    });
    if (empty) empty.style.display = visible ? "none" : "block";
    if (count) count.textContent = visible + (visible === 1 ? " record" : " records");
  }
  if (search) search.addEventListener("input", apply);
  if (filter) filter.addEventListener("change", apply);

  var exportBtn = document.getElementById("exportBtn");
  if (exportBtn) {
    exportBtn.addEventListener("click", function () {
      var lines = ["User,Service,Amount,Status,Date"];
      rows.forEach(function (row) {
        if (row.classList.contains("hidden-row")) return;
        var cells = Array.prototype.slice.call(row.querySelectorAll("td")).map(function (td) {
          return td.textContent.trim().replace(/\s+/g, " ").replace(/,/g, ";");
        });
        lines.push(cells.join(","));
      });
      var blob = new Blob([lines.join("\n")], { type: "text/csv" });
      var a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "astroodia-orders.csv";
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 500);
    });
  }
  apply();
})();
