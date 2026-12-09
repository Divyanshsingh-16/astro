(function () {
  "use strict";
  var SIGNS = [
    {id:"mesha",g:"♈︎",en:"Mesha",odia:"ମେଷ",eng:"Aries",lord:"Mars (Mangal)",num:7,color:"Red",mantra:"ॐ अंगारकाय नमः",overall:"A steady start favours a conversation you have been postponing. The Moon's support in your sign helps you act rather than merely plan — but choose one priority, not three.",career:"A senior appreciates your directness today. Put a pending proposal in writing before noon; decisions taken after a short discussion are more likely to stick.",finance:"Money moves slowly but surely. A small, delayed repayment reaches you. Avoid lending in haste and re-check any auto-debit.",love:"Honesty improves a close relationship. Singles may hear from someone from an older circle — take time before deciding.",health:"Heat and acidity need attention. Keep meals on time and avoid skipping breakfast.",remedy:"Offer water to the rising sun and recite Hanuman Chalisa on Tuesday evenings.",meters:{Energy:80,Mood:70,Luck:65}},
    {id:"vrishabha",g:"♉︎",en:"Vrishabha",odia:"ବୃଷ",eng:"Taurus",lord:"Venus (Shukra)",num:3,color:"White",mantra:"ॐ शुक्राय नमः",overall:"Home and family decisions take priority today. A calm, practical approach at home reduces stress at work later in the week.",career:"Your patience gets noticed. A repetitive task completed carefully today prevents rework tomorrow.",finance:"Good day for reviewing household expenses. A purchase postponed since last month becomes clearer in price and timing.",love:"A shared meal or family gathering strengthens bonds. Express appreciation in words, not only actions.",health:"Throat and digestion are sensitive. Warm food and adequate sleep help.",remedy:"Light a ghee lamp near Tulsi in the evening and keep white flowers at home.",meters:{Energy:65,Mood:75,Luck:60}},
    {id:"mithuna",g:"♊︎",en:"Mithuna",odia:"ମିଥୁନ",eng:"Gemini",lord:"Mercury (Budh)",num:5,color:"Green",mantra:"ॐ बुधाय नमः",overall:"A short trip, call or message brings useful information. Communication is your strength today — keep documents organised.",career:"Interviews, presentations and written work go well. Double-check spelling and numbers before sending.",finance:"A small opportunity through your network needs verification before commitment.",love:"Light-hearted conversation rebuilds warmth. Avoid screens during family time.",health:"Mental restlessness possible. Short walks between work sessions help focus.",remedy:"Chant Vishnu Sahasranamam in the morning for clarity of speech and thought.",meters:{Energy:78,Mood:72,Luck:74}},
    {id:"karka",g:"♋︎",en:"Karka",odia:"କର୍କଟ",eng:"Cancer",lord:"Moon (Chandra)",num:2,color:"Cream",mantra:"ॐ चन्द्राय नमः",overall:"Emotional clarity improves by afternoon. A senior family member's advice proves practical and saves you effort.",career:"Working behind the scenes suits you today. A quiet completion of pending work earns trust.",finance:"Home-related spending (repairs, appliances) may come up. Compare options before buying.",love:"Home becomes the centre of happiness. Cooking or serving food for family lifts everyone's mood.",health:"Water retention and sleep quality need care. Reduce salt at night.",remedy:"Keep a steel glass of water near your bed at night; offer milk to Shivling on Monday.",meters:{Energy:60,Mood:68,Luck:63}},
    {id:"simha",g:"♌︎",en:"Simha",odia:"ସିଂହ",eng:"Leo",lord:"Sun (Surya)",num:1,color:"Gold",mantra:"ॐ सूर्याय नमः",overall:"Recognition at work is likely. The transit supports leadership — channel extra energy into one clear goal instead of spreading thin.",career:"A presentation or responsibility handled confidently opens a door. Credit shared with your team multiplies goodwill.",finance:"A hopeful income signal, but verify documents before signing anything bigger.",love:"Your warmth attracts attention. Singles get a promising introduction through family.",health:"Eyes and BP need routine care. Avoid excessive screen glare.",remedy:"Offer Arghya to the Sun at sunrise with a copper vessel.",meters:{Energy:88,Mood:82,Luck:79}},
    {id:"kanya",g:"♍︎",en:"Kanya",odia:"କନ୍ୟା",eng:"Virgo",lord:"Mercury (Budh)",num:6,color:"Grey Green",mantra:"ॐ बुधाय नमः",overall:"Details matter today — a small correction now prevents larger rework later. Your analytical strength is exactly what a pending matter needs.",career:"Editing, auditing and planning tasks progress quickly. Someone may seek your help with a complex file.",finance:"A budget review reveals a saving you missed. Avoid impulse gadgets.",love:"Small kindnesses — remembering a detail, fixing something at home — speak loudly.",health:"Digestive routine benefits from regularity. Portion control at lunch helps.",healthFix:true,remedy:"Feed green moong to birds in the morning for steady Mercury.",meters:{Energy:70,Mood:64,Luck:62}},
    {id:"tula",g:"♎︎",en:"Tula",odia:"ତୁଳା",eng:"Libra",lord:"Venus (Shukra)",num:8,color:"Pastel Blue",mantra:"ॐ शुक्राय नमः",overall:"A partnership decision needs patience. Listen fully before responding — the missing detail arrives in the second half of the conversation.",career:"Collaboration works, but clarify roles early to avoid duplication.",finance:"Joint expenses need a clear split. Put agreements in writing.",love:"Balance returns after a small misunderstanding is cleared honestly.",health:"Lower-back comfort: posture breaks every hour help.",remedy:"Keep rose petals in your purse/wallet; Friday worship of Goddess Lakshmi helps harmony.",meters:{Energy:66,Mood:71,Luck:68}},
    {id:"vrishchika",g:"♏︎",en:"Vrischika",odia:"ବୃଶ୍ଚିକ",eng:"Scorpio",lord:"Mars & Ketu",num:9,color:"Maroon",mantra:"ॐ केतवे नमः",overall:"Research and quiet work pay off today. Keep financial plans private for now; let results speak before announcements.",career:"A behind-the-scenes analysis impresses a decision-maker. Avoid workplace gossip.",finance:"Insurance or loan paperwork moves when you follow up once, firmly.",love:"Depth over display. A private conversation strengthens trust.",health:"Stress shows in the shoulders. Gentle stretching and early dinner help.",remedy:"Light a mustard-oil lamp at Hanuman shrine on Tuesday.",meters:{Energy:73,Mood:62,Luck:66}},
    {id:"dhanu",g:"♐︎",en:"Dhanu",odia:"ଧନୁ",eng:"Sagittarius",lord:"Jupiter (Guru)",num:4,color:"Yellow",mantra:"ॐ गुरवे नमः",overall:"Travel or study plans gain momentum. Confirm bookings before paying. A teacher's or mentor's guidance is particularly useful today.",career:"Higher-study, certification or training decisions move forward. A written plan helps.",finance:"An elder's support may reduce a big expense. Avoid speculative commitments.",love:"Shared plans — a trip, a course — bring you closer.",health:"Energy is good; keep joints warm and hydrated.",remedy:"Apply a tilak of turmeric on forehead on Thursdays.",meters:{Energy:82,Mood:80,Luck:77}},
    {id:"makara",g:"♑︎",en:"Makara",odia:"ମକର",eng:"Capricorn",lord:"Saturn (Shani)",num:10,color:"Brown & Blue",mantra:"ॐ शनैश्चराय नमः",overall:"Discipline shows results. A delayed payment or approval finally moves forward when you follow up methodically.",career:"Long-term effort gets recognised. Avoid shortcut decisions under time pressure.",finance:"Structured saving begins to work. Review one recurring charge you can remove.",love:"Reliability is your love language today — a promise kept means a lot.",health:"Knees and bones: gentle movement, avoid sitting cross-legged long.",remedy:"Serve food to the elderly or workers on Saturday.",meters:{Energy:69,Mood:66,Luck:71}},
    {id:"kumbha",g:"♒︎",en:"Kumbha",odia:"କୁମ୍ଭ",eng:"Aquarius",lord:"Saturn (Shani)",num:11,color:"Blue",mantra:"ॐ शनैश्चराय नमः",overall:"An old contact reappears with a useful lead. Verify the details before committing — the opportunity is real, the terms need checking.",career:"Teamwork and technology tasks go well. Your unconventional suggestion gets a hearing.",finance:"A group or network opportunity needs written clarity on returns.",love:"Friends become family today. Introduce your partner to your circle.",health:"Circulation benefits from walking. Avoid very cold drinks late evening.",remedy:"Donate black sesame on Saturday at a temple.",meters:{Energy:75,Mood:73,Luck:70}},
    {id:"meena",g:"♓︎",en:"Meena",odia:"ମୀନ",eng:"Pisces",lord:"Jupiter (Guru)",num:12,color:"Sea Green",mantra:"ॐ गुरवे नमः",overall:"Creative work flows well. Rest in the evening and avoid over-committing — saying no gracefully protects tomorrow's energy.",career:"Imagination helps in design, writing and problem-solving. Avoid lending your name to others' deadlines.",finance:"A charitable impulse is good; track it in your budget so it stays sustainable.",love:"A dreamy, attentive mood strengthens emotional bonding.",health:"Feet tired easily — elevate and rest after long standing.",remedy:"Worship Lord Vishnu on Thursday; keep a small peepal leaf in your book.",meters:{Energy:64,Mood:77,Luck:69}}
  ];

  var rail = document.getElementById("signRail");
  var dateInput = document.getElementById("horoDate");
  var state = { sign: "mesha", date: startOfDay(new Date()) };

  function startOfDay(d) { var x = new Date(d); x.setHours(0, 0, 0, 0); return x; }
  function toISO(d) { var p = function (n) { return (n < 10 ? "0" : "") + n; }; return d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate()); }
  function fmtDate(d) { return d.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" }); }

  function renderRail() {
    rail.innerHTML = SIGNS.map(function (s) {
      return '<button class="sign-btn' + (s.id === state.sign ? " active" : "") + '" data-sign="' + s.id + '">' +
        '<span class="g">' + s.g + '</span><span>' + s.en + '</span><span class="o">' + s.odia + "</span></button>";
    }).join("");
  }

  function current() {
    for (var i = 0; i < SIGNS.length; i++) if (SIGNS[i].id === state.sign) return SIGNS[i];
    return SIGNS[0];
  }

  function render() {
    var s = current();
    renderRail();
    document.getElementById("horoEyebrow").textContent = s.en + " · " + s.eng + " · " + s.odia;
    document.getElementById("horoTitle").textContent = s.en + " (" + s.eng + ") — Horoscope";
    document.getElementById("horoDateLabel").textContent = fmtDate(state.date);
    document.getElementById("horoOverall").textContent = s.overall;
    document.getElementById("horoCareer").textContent = s.career;
    document.getElementById("horoFinance").textContent = s.finance;
    document.getElementById("horoLove").textContent = s.love;
    document.getElementById("horoHealth").textContent = s.health;
    document.getElementById("horoRemedy").textContent = s.remedy;
    document.getElementById("horoFacts").innerHTML =
      fact("Lucky Number", s.num) + fact("Lucky Colour", s.color) + fact("Sign Lord", s.lord) + fact("Mantra", s.mantra);
    document.getElementById("horoMeters").innerHTML =
      meter("Energy", s.meters.Energy) + meter("Mood", s.meters.Mood) + meter("Luck", s.meters.Luck);
    dateInput.value = toISO(state.date);
    try { history.replaceState(null, "", "?sign=" + s.id + "&date=" + toISO(state.date)); } catch (e) {}
  }
  function fact(k, v) { return "<div><b>" + k + "</b><span>" + v + "</span></div>"; }
  function meter(k, v) {
    return '<div class="meter-row"><span class="lbl">' + k + '</span><span class="meter"><i style="width:' + v + '%"></i></span><span class="val">' + v + "/100</span></div>";
  }

  rail.addEventListener("click", function (e) {
    var b = e.target.closest("[data-sign]"); if (!b) return;
    state.sign = b.getAttribute("data-sign"); render();
  });
  document.getElementById("prevDay").addEventListener("click", function () { state.date.setDate(state.date.getDate() - 1); render(); });
  document.getElementById("nextDay").addEventListener("click", function () { state.date.setDate(state.date.getDate() + 1); render(); });
  document.getElementById("horoToday").addEventListener("click", function () { state.date = startOfDay(new Date()); render(); });
  dateInput.addEventListener("change", function () { if (dateInput.value) { state.date = startOfDay(new Date(dateInput.value + "T00:00:00")); render(); } });

  var params = new URLSearchParams(window.location.search);
  var qSign = params.get("sign");
  if (qSign && SIGNS.some(function (s) { return s.id === qSign; })) state.sign = qSign;
  var qDate = params.get("date");
  if (qDate) { var d = new Date(qDate + "T00:00:00"); if (!isNaN(d)) state.date = d; }
  render();
})();
