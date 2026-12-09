(function () {
  "use strict";
  var I18N = window.AstroI18n || null;
  function lang() { return I18N ? I18N.getLang() : "hi"; }
  function loc() { return lang() === "hi" ? "hi-IN" : "en-IN"; }
  function tr(k, v) { return I18N ? I18N.t(k, v) : k; }
  function hi() { return lang() === "hi"; }

  var TITHIS = ["Pratipada","Dwitiya","Tritiya","Chaturthi","Panchami","Shashthi","Saptami","Ashtami","Navami","Dashami","Ekadashi","Dwadashi","Trayodashi","Chaturdashi","Purnima"];
  var TITHIS_HI = ["प्रतिपदा","द्वितीया","तृतीया","चतुर्थी","पंचमी","षष्ठी","सप्तमी","अष्टमी","नवमी","दशमी","एकादशी","द्वादशी","त्रयोदशी","चतुर्दशी","पूर्णिमा"];
  var NAKS = ["Ashwini","Bharani","Krittika","Rohini","Mrigashira","Ardra","Punarvasu","Pushya","Ashlesha","Magha","Purva Phalguni","Uttara Phalguni","Hasta","Chitra","Swati","Vishakha","Anuradha","Jyeshtha","Moola","Purva Ashadha","Uttara Ashadha","Shravana","Dhanishta","Shatabhisha","Purva Bhadrapada","Uttara Bhadrapada","Revati"];
  var NAKS_HI = ["अश्विनी","भरणी","कृत्तिका","रोहिणी","मृगशिरा","आर्द्रा","पुनर्वसु","पुष्य","आश्लेषा","मघा","पूर्वाफाल्गुनी","उत्तराफाल्गुनी","हस्त","चित्रा","स्वाति","विशाखा","अनुराधा","ज्येष्ठा","मूल","पूर्वाषाढ़ा","उत्तराषाढ़ा","श्रवण","धनिष्ठा","शतभिषा","पूर्वाभाद्रपदा","उत्तराभाद्रपदा","रेवती"];
  var YOGAS = ["Vishkumbha","Preeti","Ayushman","Saubhagya","Shobhana","Atiganda","Sukarma","Dhriti","Shoola","Ganda","Vriddhi","Dhruva","Vyaghata","Harshana","Vajra","Siddhi","Vyatipata","Variyana","Parigha","Shiva","Siddha"];
  var YOGAS_HI = ["विष्कुंभ","प्रीति","आयुष्मान","सौभाग्य","शोभन","अतिगंड","सुकर्मा","धृति","शूल","गंड","वृद्धि","ध्रुव","व्याघात","हर्षण","वज्र","सिद्धि","व्यतीपात","वरीयान","परिघ","शिव","सिद्ध"];
  var KARANAS = ["Bava","Balava","Kaulava","Taitila","Gara","Vanija","Vishti"];
  var KARANAS_HI = ["बव","बालव","कौलव","तैतिल","गर","वणिज","विष्टि"];
  var WEEK = ["Sunday (Ravivaar)","Monday (Somvaar)","Tuesday (Mangalvaar)","Wednesday (Budhvaar)","Thursday (Guruvaar)","Friday (Shukravaar)","Saturday (Shanivaar)"];
  var WEEK_HI = ["रविवार","सोमवार","मंगलवार","बुधवार","गुरुवार","शुक्रवार","शनिवार"];
  var RAHU = {0:"04:30 PM – 06:00 PM",1:"07:30 AM – 09:00 AM",2:"03:00 PM – 04:30 PM",3:"12:00 PM – 01:30 PM",4:"01:30 PM – 03:00 PM",5:"10:30 AM – 12:00 PM",6:"09:00 AM – 10:30 AM"};
  var CITY_OFF = [0, 2, 1, -4, -3]; // Bhubaneswar, Cuttack, Puri, Rourkela, Berhampur

  var state = { date: startOfDay(new Date()) };
  function startOfDay(d) { var x = new Date(d); x.setHours(0,0,0,0); return x; }
  function iso(d) { var p = function(n){ return (n<10?"0":"")+n; }; return d.getFullYear() + "-" + p(d.getMonth()+1) + "-" + p(d.getDate()); }
  function seed(date) { return date.getFullYear()*372 + (date.getMonth()+1)*31 + date.getDate(); }
  function pick(arr, n, off) { return arr[Math.abs(n + (off||0)) % arr.length]; }
  function minsToTime(m) {
    m = ((m % 1440) + 1440) % 1440;
    var h = Math.floor(m/60), mm = m%60, ap = h >= 12 ? "PM" : "AM", h12 = h % 12; if (h12 === 0) h12 = 12;
    return (h12<10?"0":"")+h12+":"+(mm<10?"0":"")+mm+" "+ap;
  }

  function set(key, val) { var el = document.querySelector('[data-p="'+key+'"]'); if (el) el.textContent = val; }

  function render() {
    var sel = document.getElementById("pCity");
    var cityIdx = sel ? sel.selectedIndex : 0;
    var cityName = sel ? sel.options[cityIdx].text : "";
    var d = state.date, n = seed(d) + (CITY_OFF[cityIdx] || 0), day = d.getDay();
    var sunriseM = 372 + (n % 18) - 9, sunsetM = 1061 + (n % 14) - 7;
    set("sunrise", minsToTime(sunriseM));
    set("sunset", minsToTime(sunsetM));
    set("moonrise", minsToTime(sunriseM + 560 + (n%120)));
    set("moonset", minsToTime(sunriseM + 240 + (n%90)));
    var pakshaShukla = (n % 2 === 0);
    set("moonPhase", tr(pakshaShukla ? "shukla" : "krishna") + (hi() ? " पक्ष" : " Paksha"));
    var tArr = hi() ? TITHIS_HI : TITHIS;
    var nArr = hi() ? NAKS_HI : NAKS;
    var yArr = hi() ? YOGAS_HI : YOGAS;
    var kArr = hi() ? KARANAS_HI : KARANAS;
    var tithi = pick(tArr, n), tithiEnd = minsToTime(sunriseM + 300 + (n % 600));
    set("tithi", tr("tithiTill", { name: tr(pakshaShukla ? "shukla" : "krishna") + (hi() ? " पक्ष " : " Paksha ") + tithi, time: tithiEnd }));
    set("nextTithi", tr("nextTithiFrom", { time: tithiEnd }));
    var nak = pick(nArr, n), nak2 = pick(nArr, n, 1);
    set("nakshatra", tr("nakTillThen", { name: nak, time: minsToTime(sunriseM + 420 + (n%420)), next: nak2 }));
    set("yoga", tr("yogaTillThen", { name: pick(yArr, n), time: minsToTime(sunriseM + 200 + (n%360)), next: pick(yArr, n, 1) }));
    set("karana", tr("karanaThen", { name: pick(kArr, n), next: pick(kArr, n, 1) }));
    set("paksha", tr("pakshaVal", { paksha: tr(pakshaShukla ? "shukla" : "krishna") }));
    set("vaar", hi() ? WEEK_HI[day] : WEEK[day]);
    set("rahu", RAHU[day]);
    set("yama", minsToTime(sunsetM - 450) + " – " + minsToTime(sunsetM - 360));
    set("gulika", minsToTime(sunsetM - 360) + " – " + minsToTime(sunsetM - 270));
    set("fest1", tr("festTithi", { tithi: tithi }));
    var nakEn = pick(NAKS, n);
    var support = (nakEn === "Hasta" || nakEn === "Chitra");
    set("fest2", tr(support ? "festNakSupport" : "festNakFavourable", { nak: nak }));
    document.getElementById("panchDateLine").textContent =
      d.toLocaleDateString(loc(), {weekday:"long", day:"numeric", month:"long", year:"numeric"}) + " · " + cityName;
    document.getElementById("pDate").value = iso(d);
    document.querySelectorAll("[data-city-note]").forEach(function(el){ el.textContent = cityName; });
    renderChaughadiya(sunriseM, sunsetM, day);
    renderCalendar(d.getFullYear(), d.getMonth());
  }

  var CHAU = [["Udgam","उद्गम",1],["Char","चर",1],["Laabh","लाभ",1],["Amrit","अमृत",1],["Shubh","शुभ",1],["Rog","रोग",0],["Kaal","काल",-1],["Udgam","उद्गम",1]];
  function renderChaughadiya(sr, ss, day) {
    var span = Math.floor((ss - sr) / 8);
    var start = (day + 2) % 8;
    var html = "";
    for (var i = 0; i < 8; i++) {
      var c = CHAU[(start + i) % 8];
      var cls = c[2] > 0 ? "good" : (c[2] < 0 ? "bad" : "");
      html += '<div class="' + cls + '"><b>' + (hi() ? c[1] : c[0]) + '</b>' + minsToTime(sr + i*span) + " – " + minsToTime(sr + (i+1)*span) + "</div>";
    }
    document.getElementById("chaughadiya").innerHTML = html;
  }

  function renderCalendar(y, m) {
    var first = new Date(y, m, 1);
    document.getElementById("calMonthLabel").textContent = first.toLocaleDateString(loc(), {month:"long", year:"numeric"});
    var startDay = (first.getDay() + 6) % 7;
    var daysInMonth = new Date(y, m+1, 0).getDate();
    var daysPrev = new Date(y, m, 0).getDate();
    var dows = [tr("dowMon"), tr("dowTue"), tr("dowWed"), tr("dowThu"), tr("dowFri"), tr("dowSat"), tr("dowSun")];
    var html = dows.map(function(dd){ return '<div class="dow">'+dd+"</div>"; }).join("");
    var today = startOfDay(new Date());
    for (var i = startDay - 1; i >= 0; i--) html += '<div class="day other">' + (daysPrev - i) + "</div>";
    for (var dnum = 1; dnum <= daysInMonth; dnum++) {
      var cur = new Date(y, m, dnum);
      var cls = "day";
      if (startOfDay(cur).getTime() === today.getTime()) cls += " today";
      else if (cur.getDay() === 0 || cur.getDate() === 11 || cur.getDate() === 26) cls += " festival";
      html += '<div class="' + cls + '">' + dnum + "</div>";
    }
    var trail = (7 - ((startDay + daysInMonth) % 7)) % 7;
    for (var t = 1; t <= trail; t++) html += '<div class="day other">' + t + "</div>";
    document.getElementById("miniCal").innerHTML = html;
  }

  document.getElementById("pPrev").addEventListener("click", function(){ state.date.setDate(state.date.getDate()-1); render(); });
  document.getElementById("pNext").addEventListener("click", function(){ state.date.setDate(state.date.getDate()+1); render(); });
  document.getElementById("pToday").addEventListener("click", function(){ state.date = startOfDay(new Date()); render(); });
  document.getElementById("pDate").addEventListener("change", function(){ if (this.value) { state.date = startOfDay(new Date(this.value + "T00:00:00")); render(); } });
  document.getElementById("pCity").addEventListener("change", render);
  window.addEventListener("astro:langchange", render);

  var q = new URLSearchParams(window.location.search).get("date");
  if (q) { var d0 = new Date(q + "T00:00:00"); if (!isNaN(d0)) state.date = startOfDay(d0); }
  render();
})();
