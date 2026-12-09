(function () {
  "use strict";
  var I18N = window.AstroI18n || null;
  function lang() { return I18N ? I18N.getLang() : "hi"; }
  function loc() { return lang() === "hi" ? "hi-IN" : "en-IN"; }
  function tr(k, v) { return I18N ? I18N.t(k, v) : k; }
  function L(s, f) { return lang() === "hi" ? (s[f + "Hi"] || s[f]) : s[f]; }

  var SIGNS = [
    {id:"mesha",g:"♈︎",name:"Mesha",nameHi:"मेष",odia:"ମେଷ",eng:"Aries",lord:"Mars (Mangal)",lordHi:"मंगल",num:7,color:"Red",colorHi:"लाल",mantra:"ॐ अंगारकाय नमः",
     overall:"A steady start favours a conversation you have been postponing. The Moon's support in your sign helps you act rather than merely plan — but choose one priority, not three.",
     overallHi:"स्थिर शुरुआत वह बातचीत आसान बनाएगी जिसे आप टाल रहे थे। आपकी राशि में चंद्रमा का समर्थन योजना बनाने के बजाय अमल करने में सहायता करेगा — लेकिन एक प्राथमिकता चुनें, तीन नहीं।",
     career:"A senior appreciates your directness today. Put a pending proposal in writing before noon; decisions taken after a short discussion are more likely to stick.",
     careerHi:"आज कोई वरिष्ठ आपकी सीधी बात की सराहना करेगा। दोपहर से पहले लंबित प्रस्ताव लिखित में दें; छोटी चर्चा के बाद लिए गए निर्णय टिकने की अधिक संभावना रखते हैं।",
     finance:"Money moves slowly but surely. A small, delayed repayment reaches you. Avoid lending in haste and re-check any auto-debit.",
     financeHi:"धन धीरे लेकिन निश्चित रूप से आगे बढ़ेगा। रुका हुआ छोटा भुगतान आपको मिलेगा। जल्दबाज़ी में उधार देने से बचें और ऑटो-डेबिट दोबारा जांचें।",
     love:"Honesty improves a close relationship. Singles may hear from someone from an older circle — take time before deciding.",
     loveHi:"ईमानदारी किसी करीबी रिश्ते को सुधारेगी। अविवाहितों को पुराने परिचय-वृत्त से किसी का संदेश मिल सकता है — निर्णय से पहले समय लें।",
     health:"Heat and acidity need attention. Keep meals on time and avoid skipping breakfast.",
     healthHi:"गर्मी और एसिडिटी पर ध्यान दें। भोजन समय पर लें और नाश्ता न छोड़ें।",
     remedy:"Offer water to the rising sun and recite Hanuman Chalisa on Tuesday evenings.",
     remedyHi:"उगते सूर्य को जल अर्पित करें और मंगलवार शाम हनुमान चालीसा का पाठ करें।",
     meters:{Energy:80,Mood:70,Luck:65}, metersHi:{Energy:80,Mood:70,Luck:65}},
    {id:"vrishabha",g:"♉︎",name:"Vrishabha",nameHi:"वृषभ",odia:"ବୃଷ",eng:"Taurus",lord:"Venus (Shukra)",lordHi:"शुक्र",num:3,color:"White",colorHi:"सफ़ेद",mantra:"ॐ शुक्राय नमः",
     overall:"Home and family decisions take priority today. A calm, practical approach at home reduces stress at work later in the week.",
     overallHi:"आज घर और परिवार के निर्णय प्राथमिकता में हैं। घर पर शांत और व्यावहारिक दृष्टिकोण सप्ताह में बाद में कार्यस्थल का तनाव कम करेगा।",
     career:"Your patience gets noticed. A repetitive task completed carefully today prevents rework tomorrow.",
     careerHi:"आपका धैर्य नोटिस किया जाएगा। आज सावधानी से पूरा किया गया दोहराव वाला कार्य कल के पुनःकार्य को रोकेगा।",
     finance:"Good day for reviewing household expenses. A purchase postponed since last month becomes clearer in price and timing.",
     financeHi:"घरेलू खर्चों की समीक्षा के लिए अच्छा दिन है। पिछले महीने से टाली गई खरीद की कीमत और समय अब स्पष्ट होगा।",
     love:"A shared meal or family gathering strengthens bonds. Express appreciation in words, not only actions.",
     loveHi:"साथ भोजन या पारिवारिक मेलजोल बंधन मजबूत करेगा। कृतज्ञता केवल कार्यों से नहीं, शब्दों से भी व्यक्त करें।",
     health:"Throat and digestion are sensitive. Warm food and adequate sleep help.",
     healthHi:"गला और पाचन संवेदनशील हैं। गर्म भोजन और पर्याप्त नींद सहायता करेगी।",
     remedy:"Light a ghee lamp near Tulsi in the evening and keep white flowers at home.",
     remedyHi:"शाम को तुलसी के पास घी का दीपक जलाएं और घर में सफ़ेद फूल रखें।",
     meters:{Energy:65,Mood:75,Luck:60}, metersHi:{Energy:65,Mood:75,Luck:60}},
    {id:"mithuna",g:"♊︎",name:"Mithuna",nameHi:"मिथुन",odia:"ମିଥୁନ",eng:"Gemini",lord:"Mercury (Budh)",lordHi:"बुध",num:5,color:"Green",colorHi:"हरा",mantra:"ॐ बुधाय नमः",
     overall:"A short trip, call or message brings useful information. Communication is your strength today — keep documents organised.",
     overallHi:"छोटी यात्रा, कॉल या संदेश उपयोगी जानकारी लाएगा। आज संवाद आपकी शक्ति है — दस्तावेज़ व्यवस्थित रखें।",
     career:"Interviews, presentations and written work go well. Double-check spelling and numbers before sending.",
     careerHi:"साक्षात्कार, प्रस्तुतियाँ और लिखित कार्य अच्छे रहेंगे। भेजने से पहले वर्तनी और अंक दो बार जांचें।",
     finance:"A small opportunity through your network needs verification before commitment.",
     financeHi:"आपके नेटवर्क से मिला छोटा अवसर प्रतिबद्धता से पहले सत्यापन मांगता है।",
     love:"Light-hearted conversation rebuilds warmth. Avoid screens during family time.",
     loveHi:"हल्की-फुल्की बातचीत गर्माहट फिर से बनाएगी। पारिवारिक समय में स्क्रीन से बचें।",
     health:"Mental restlessness possible. Short walks between work sessions help focus.",
     healthHi:"मानसिक बेचैनी संभव है। कार्य सत्रों के बीच छोटी सैर ध्यान बनाए रखने में सहायता करेगी।",
     remedy:"Chant Vishnu Sahasranamam in the morning for clarity of speech and thought.",
     remedyHi:"वाणी और विचार की स्पष्टता के लिए सुबह विष्णु सहस्रनाम का पाठ करें।",
     meters:{Energy:78,Mood:72,Luck:74}, metersHi:{Energy:78,Mood:72,Luck:74}},
    {id:"karka",g:"♋︎",name:"Karka",nameHi:"कर्क",odia:"କର୍କଟ",eng:"Cancer",lord:"Moon (Chandra)",lordHi:"चंद्रमा",num:2,color:"Cream",colorHi:"क्रीम",mantra:"ॐ चन्द्राय नमः",
     overall:"Emotional clarity improves by afternoon. A senior family member's advice proves practical and saves you effort.",
     overallHi:"दोपहर तक भावनात्मक स्पष्टता सुधरेगी। परिवार के किसी बड़े की सलाह व्यावहारिक साबित होगी और आपका प्रयास बचाएगी।",
     career:"Working behind the scenes suits you today. A quiet completion of pending work earns trust.",
     careerHi:"आज पर्दे के पीछे काम करना आपके अनुकूल है। लंबित कार्य को शांति से पूरा करना विश्वास अर्जित करेगा।",
     finance:"Home-related spending (repairs, appliances) may come up. Compare options before buying.",
     financeHi:"घर से जुड़ा खर्च (मरम्मत, उपकरण) सामने आ सकता है। खरीद से पहले विकल्पों की तुलना करें।",
     love:"Home becomes the centre of happiness. Cooking or serving food for family lifts everyone's mood.",
     loveHi:"घर खुशी का केंद्र बनेगा। परिवार के लिए खाना बनाना या परोसना सबका मन हल्का करेगा।",
     health:"Water retention and sleep quality need care. Reduce salt at night.",
     healthHi:"जल-संचय और नींद की गुणवत्ता पर ध्यान दें। रात में नमक कम करें।",
     remedy:"Keep a steel glass of water near your bed at night; offer milk to Shivling on Monday.",
     remedyHi:"रात को बिस्तर के पास स्टील के गिलास में पानी रखें; सोमवार को शिवलिंग पर दूध अर्पित करें।",
     meters:{Energy:60,Mood:68,Luck:63}, metersHi:{Energy:60,Mood:68,Luck:63}},
    {id:"simha",g:"♌︎",name:"Simha",nameHi:"सिंह",odia:"ସିଂହ",eng:"Leo",lord:"Sun (Surya)",lordHi:"सूर्य",num:1,color:"Gold",colorHi:"सुनहरा",mantra:"ॐ सूर्याय नमः",
     overall:"Recognition at work is likely. The transit supports leadership — channel extra energy into one clear goal instead of spreading thin.",
     overallHi:"कार्यस्थल पर पहचान मिलने की संभावना है। गोचर नेतृत्व का समर्थन करता है — अतिरिक्त ऊर्जा बिखेरने के बजाय एक स्पष्ट लक्ष्य पर लगाएं।",
     career:"A presentation or responsibility handled confidently opens a door. Credit shared with your team multiplies goodwill.",
     careerHi:"आत्मविश्वास से संभाला गया प्रस्तुति या उत्तरदायित्व एक द्वार खोलेगा। टीम के साथ श्रेय साझा करने से सद्भावना बढ़ेगी।",
     finance:"A hopeful income signal, but verify documents before signing anything bigger.",
     financeHi:"आशाजनक आय संकेत है, लेकिन बड़ी राशि पर हस्ताक्षर से पहले दस्तावेज़ जांचें।",
     love:"Your warmth attracts attention. Singles get a promising introduction through family.",
     loveHi:"आपकी गर्मजोशी ध्यान आकर्षित करेगी। अविवाहितों को परिवार से आशाजनक परिचय मिलेगा।",
     health:"Eyes and BP need routine care. Avoid excessive screen glare.",
     healthHi:"आँखों और ब्लड प्रेशर की नियमित देखभाल करें। स्क्रीन की अत्यधिक चमक से बचें।",
     remedy:"Offer Arghya to the Sun at sunrise with a copper vessel.",
     remedyHi:"सूर्योदय पर ताँबे के लोटे से सूर्य को अर्घ्य दें।",
     meters:{Energy:88,Mood:82,Luck:79}, metersHi:{Energy:88,Mood:82,Luck:79}},
    {id:"kanya",g:"♍︎",name:"Kanya",nameHi:"कन्या",odia:"କନ୍ୟା",eng:"Virgo",lord:"Mercury (Budh)",lordHi:"बुध",num:6,color:"Grey Green",colorHi:"धूसर हरा",mantra:"ॐ बुधाय नमः",
     overall:"Details matter today — a small correction now prevents larger rework later. Your analytical strength is exactly what a pending matter needs.",
     overallHi:"आज विवरण मायने रखते हैं — अब किया गया छोटा सुधार बाद में बड़े पुनःकार्य को रोकता है। आपकी विश्लेषणात्मक शक्ति वही है जिसकी लंबित मामले को आवश्यकता है।",
     career:"Editing, auditing and planning tasks progress quickly. Someone may seek your help with a complex file.",
     careerHi:"संपादन, ऑडिट और योजना के कार्य तेज़ी से आगे बढ़ेंगे। कोई जटिल फ़ाइल में आपकी सहायता मांग सकता है।",
     finance:"A budget review reveals a saving you missed. Avoid impulse gadgets.",
     financeHi:"बजट समीक्षा से छूटी हुई बचत सामने आएगी। आवेग में गैजेट खरीदने से बचें।",
     love:"Small kindnesses — remembering a detail, fixing something at home — speak loudly.",
     loveHi:"छोटी दयालुताएँ — कोई विवरण याद रखना, घर में कुछ ठीक करना — ज़ोर से बोलती हैं।",
     health:"Digestive routine benefits from regularity. Portion control at lunch helps.",
     healthHi:"नियमित दिनचर्या से पाचन को लाभ होगा। दोपहर के भोजन में मात्रा नियंत्रण सहायता करेगा।",
     remedy:"Feed green moong to birds in the morning for steady Mercury.",
     remedyHi:"स्थिर बुध के लिए सुबह पक्षियों को हरी मूंग खिलाएं।",
     meters:{Energy:70,Mood:64,Luck:62}, metersHi:{Energy:70,Mood:64,Luck:62}},
    {id:"tula",g:"♎︎",name:"Tula",nameHi:"तुला",odia:"ତୁଳା",eng:"Libra",lord:"Venus (Shukra)",lordHi:"शुक्र",num:8,color:"Pastel Blue",colorHi:"हल्का नीला",mantra:"ॐ शुक्राय नमः",
     overall:"A partnership decision needs patience. Listen fully before responding — the missing detail arrives in the second half of the conversation.",
     overallHi:"साझेदारी का निर्णय धैर्य मांगता है। जवाब देने से पहले पूरी बात सुनें — छूटा विवरण बातचीत के दूसरे हिस्से में आएगा।",
     career:"Collaboration works, but clarify roles early to avoid duplication.",
     careerHi:"सहयोग काम करेगा, लेकिन दोहराव से बचने के लिए भूमिकाएँ शुरू में ही स्पष्ट करें।",
     finance:"Joint expenses need a clear split. Put agreements in writing.",
     financeHi:"संयुक्त खर्चों का स्पष्ट बँटवारा ज़रूरी है। समझौते लिखित में रखें।",
     love:"Balance returns after a small misunderstanding is cleared honestly.",
     loveHi:"ईमानदारी से छोटी ग़लतफ़हमी दूर होने के बाद संतुलन लौटेगा।",
     health:"Lower-back comfort: posture breaks every hour help.",
     healthHi:"कमर के आराम के लिए: हर घंटे आसन तोड़कर उठना सहायता करेगा।",
     remedy:"Keep rose petals in your purse/wallet; Friday worship of Goddess Lakshmi helps harmony.",
     remedyHi:"पर्स/वॉलेट में गुलाब की पंखुड़ियाँ रखें; शुक्रवार को देवी लक्ष्मी की पूजा सामंजस्य बढ़ाती है।",
     meters:{Energy:66,Mood:71,Luck:68}, metersHi:{Energy:66,Mood:71,Luck:68}},
    {id:"vrishchika",g:"♏︎",name:"Vrischika",nameHi:"वृश्चिक",odia:"ବୃଶ୍ଚିକ",eng:"Scorpio",lord:"Mars & Ketu",lordHi:"मंगल व केतु",num:9,color:"Maroon",colorHi:"गहरा लाल",mantra:"ॐ केतवे नमः",
     overall:"Research and quiet work pay off today. Keep financial plans private for now; let results speak before announcements.",
     overallHi:"आज शोध और शांत कार्य रंग लाएगा। फिलहाल वित्तीय योजनाएँ निजी रखें; घोषणा से पहले परिणाम बोलने दें।",
     career:"A behind-the-scenes analysis impresses a decision-maker. Avoid workplace gossip.",
     careerHi:"पर्दे के पीछे किया गया विश्लेषण किसी निर्णयकर्ता को प्रभावित करेगा। कार्यस्थल की गपशप से बचें।",
     finance:"Insurance or loan paperwork moves when you follow up once, firmly.",
     financeHi:"बीमा या ऋण के कागज़ात तब आगे बढ़ेंगे जब आप एक बार दृढ़ता से फ़ॉलो-अप करेंगे।",
     love:"Depth over display. A private conversation strengthens trust.",
     loveHi:"दिखावे से गहराई बेहतर है। निजी बातचीत विश्वास मजबूत करेगी।",
     health:"Stress shows in the shoulders. Gentle stretching and early dinner help.",
     healthHi:"तनाव कंधों में दिखता है। हल्की स्ट्रेचिंग और जल्दी रात का भोजन सहायता करेगा।",
     remedy:"Light a mustard-oil lamp at Hanuman shrine on Tuesday.",
     remedyHi:"मंगलवार को हनुमान मंदिर में सरसों के तेल का दीपक जलाएं।",
     meters:{Energy:73,Mood:62,Luck:66}, metersHi:{Energy:73,Mood:62,Luck:66}},
    {id:"dhanu",g:"♐︎",name:"Dhanu",nameHi:"धनु",odia:"ଧନୁ",eng:"Sagittarius",lord:"Jupiter (Guru)",lordHi:"गुरु",num:4,color:"Yellow",colorHi:"पीला",mantra:"ॐ गुरवे नमः",
     overall:"Travel or study plans gain momentum. Confirm bookings before paying. A teacher's or mentor's guidance is particularly useful today.",
     overallHi:"यात्रा या अध्ययन की योजनाओं को गति मिलेगी। भुगतान से पहले बुकिंग पक्की करें। आज शिक्षक या मार्गदर्शक का मार्गदर्शन विशेष रूप से उपयोगी है।",
     career:"Higher-study, certification or training decisions move forward. A written plan helps.",
     careerHi:"उच्च अध्ययन, प्रमाणन या प्रशिक्षण के निर्णय आगे बढ़ेंगे। लिखित योजना सहायता करेगी।",
     finance:"An elder's support may reduce a big expense. Avoid speculative commitments.",
     financeHi:"बड़ों का समर्थन बड़ा खर्च कम कर सकता है। सट्टा प्रतिबद्धताओं से बचें।",
     love:"Shared plans — a trip, a course — bring you closer.",
     loveHi:"साझा योजनाएँ — यात्रा, कोई कोर्स — आपको और करीब लाएंगी।",
     health:"Energy is good; keep joints warm and hydrated.",
     healthHi:"ऊर्जा अच्छी है; जोड़ गर्म और शरीर हाइड्रेटेड रखें।",
     remedy:"Apply a tilak of turmeric on forehead on Thursdays.",
     remedyHi:"गुरुवार को माथे पर हल्दी का तिलक लगाएं।",
     meters:{Energy:82,Mood:80,Luck:77}, metersHi:{Energy:82,Mood:80,Luck:77}},
    {id:"makara",g:"♑︎",name:"Makara",nameHi:"मकर",odia:"ମକର",eng:"Capricorn",lord:"Saturn (Shani)",lordHi:"शनि",num:10,color:"Brown & Blue",colorHi:"भूरा व नीला",mantra:"ॐ शनैश्चराय नमः",
     overall:"Discipline shows results. A delayed payment or approval finally moves forward when you follow up methodically.",
     overallHi:"अनुशासन परिणाम दिखाएगा। व्यवस्थित फ़ॉलो-अप करने पर रुका भुगतान या मंज़ूरी अंततः आगे बढ़ेगी।",
     career:"Long-term effort gets recognised. Avoid shortcut decisions under time pressure.",
     careerHi:"दीर्घकालिक प्रयास की पहचान होगी। समय के दबाव में शॉर्टकट निर्णयों से बचें।",
     finance:"Structured saving begins to work. Review one recurring charge you can remove.",
     financeHi:"व्यवस्थित बचत काम करने लगेगी। हटाया जा सकने वाला एक आवर्ती शुल्क देखें।",
     love:"Reliability is your love language today — a promise kept means a lot.",
     loveHi:"विश्वसनीयता आज आपकी प्रेम-भाषा है — निभाया गया वादा बहुत मायने रखता है।",
     health:"Knees and bones: gentle movement, avoid sitting cross-legged long.",
     healthHi:"घुटने और हड्डियाँ: हल्की गतिविधि करें, लंबे समय तक पालथी मारकर न बैठें।",
     remedy:"Serve food to the elderly or workers on Saturday.",
     remedyHi:"शनिवार को बुज़ुर्गों या मज़दूरों को भोजन कराएं।",
     meters:{Energy:69,Mood:66,Luck:71}, metersHi:{Energy:69,Mood:66,Luck:71}},
    {id:"kumbha",g:"♒︎",name:"Kumbha",nameHi:"कुंभ",odia:"କୁମ୍ଭ",eng:"Aquarius",lord:"Saturn (Shani)",lordHi:"शनि",num:11,color:"Blue",colorHi:"नीला",mantra:"ॐ शनैश्चराय नमः",
     overall:"An old contact reappears with a useful lead. Verify the details before committing — the opportunity is real, the terms need checking.",
     overallHi:"पुराना संपर्क फिर सामने आएगा और उपयोगी सुराग मिलेगा। प्रतिबद्ध होने से पहले विवरण जांचें — अवसर असली है, शर्तें जांचनी होंगी।",
     career:"Teamwork and technology tasks go well. Your unconventional suggestion gets a hearing.",
     careerHi:"टीमवर्क और तकनीकी कार्य अच्छी तरह चलेंगे। आपके अपरंपरागत सुझाव को सुनवाई मिलेगी।",
     finance:"A group or network opportunity needs written clarity on returns.",
     financeHi:"समूह या नेटवर्क अवसर के लिए रिटर्न पर लिखित स्पष्टता ज़रूरी है।",
     love:"Friends become family today. Introduce your partner to your circle.",
     loveHi:"आज दोस्त ही परिवार बनेंगे। अपने साथी का परिचय अपने वृत्त से कराएं।",
     health:"Circulation benefits from walking. Avoid very cold drinks late evening.",
     healthHi:"सैर से रक्त संचार को लाभ होगा। देर शाम अत्यधिक ठंडे पेय से बचें।",
     remedy:"Donate black sesame on Saturday at a temple.",
     remedyHi:"शनिवार को मंदिर में काले तिल का दान करें।",
     meters:{Energy:75,Mood:73,Luck:70}, metersHi:{Energy:75,Mood:73,Luck:70}},
    {id:"meena",g:"♓︎",name:"Meena",nameHi:"मीन",odia:"ମୀନ",eng:"Pisces",lord:"Jupiter (Guru)",lordHi:"गुरु",num:12,color:"Sea Green",colorHi:"समुद्री हरा",mantra:"ॐ गुरवे नमः",
     overall:"Creative work flows well. Rest in the evening and avoid over-committing — saying no gracefully protects tomorrow's energy.",
     overallHi:"रचनात्मक कार्य अच्छी तरह चलेगा। शाम को आराम करें और अधिक वादे करने से बचें — विनम्रता से मना करना कल की ऊर्जा बचाता है।",
     career:"Imagination helps in design, writing and problem-solving. Avoid lending your name to others' deadlines.",
     careerHi:"डिज़ाइन, लेखन और समस्या-समाधान में कल्पना सहायता करेगी। अपना नाम दूसरों की समय-सीमाओं के लिए उधार देने से बचें।",
     finance:"A charitable impulse is good; track it in your budget so it stays sustainable.",
     financeHi:"दान की भावना अच्छी है; उसे बजट में दर्ज करें ताकि वह टिकाऊ रहे।",
     love:"A dreamy, attentive mood strengthens emotional bonding.",
     loveHi:"स्वप्निल और ध्यानपूर्ण मनोदशा भावनात्मक बंधन मजबूत करेगी।",
     health:"Feet tired easily — elevate and rest after long standing.",
     healthHi:"पैर जल्दी थकते हैं — लंबे खड़े रहने के बाद ऊँचे रखकर आराम करें।",
     remedy:"Worship Lord Vishnu on Thursday; keep a small peepal leaf in your book.",
     remedyHi:"गुरुवार को भगवान विष्णु की पूजा करें; किताब में पीपल का छोटा पत्ता रखें।",
     meters:{Energy:64,Mood:77,Luck:69}, metersHi:{Energy:64,Mood:77,Luck:69}}
  ];

  var rail = document.getElementById("signRail");
  var dateInput = document.getElementById("horoDate");
  var state = { sign: "mesha", date: startOfDay(new Date()) };

  function startOfDay(d) { var x = new Date(d); x.setHours(0, 0, 0, 0); return x; }
  function toISO(d) { var p = function (n) { return (n < 10 ? "0" : "") + n; }; return d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate()); }
  function fmtDate(d) { return d.toLocaleDateString(loc(), { weekday: "long", day: "numeric", month: "long", year: "numeric" }); }

  function renderRail() {
    var hi = lang() === "hi";
    rail.innerHTML = SIGNS.map(function (s) {
      var secondary = hi ? s.name : s.odia;
      return '<button class="sign-btn' + (s.id === state.sign ? " active" : "") + '" data-sign="' + s.id + '">' +
        '<span class="g">' + s.g + '</span><span>' + L(s, "name") + '</span><span class="o">' + secondary + "</span></button>";
    }).join("");
  }

  function current() {
    for (var i = 0; i < SIGNS.length; i++) if (SIGNS[i].id === state.sign) return SIGNS[i];
    return SIGNS[0];
  }

  function render() {
    var s = current();
    renderRail();
    document.getElementById("horoEyebrow").textContent = L(s, "name") + " · " + s.eng + " · " + s.odia;
    document.getElementById("horoTitle").textContent = L(s, "name") + " (" + s.eng + ") " + tr("horoSuffix");
    document.getElementById("horoDateLabel").textContent = fmtDate(state.date);
    document.getElementById("horoOverall").textContent = L(s, "overall");
    document.getElementById("horoCareer").textContent = L(s, "career");
    document.getElementById("horoFinance").textContent = L(s, "finance");
    document.getElementById("horoLove").textContent = L(s, "love");
    document.getElementById("horoHealth").textContent = L(s, "health");
    document.getElementById("horoRemedy").textContent = L(s, "remedy");
    document.getElementById("horoFacts").innerHTML =
      fact(tr("luckyNumber"), s.num) + fact(tr("luckyColour"), L(s, "color")) + fact(tr("signLord"), L(s, "lord")) + fact(tr("mantra"), s.mantra);
    var m = s.meters;
    document.getElementById("horoMeters").innerHTML =
      meter(tr("energy"), m.Energy) + meter(tr("mood"), m.Mood) + meter(tr("luck"), m.Luck);
    dateInput.value = toISO(state.date);
    try { history.replaceState(null, "", "?sign=" + s.id + "&date=" + toISO(state.date)); } catch (e) {}
  }
  function fact(k, v) { return "<div><b>" + k + "</b><span>" + v + "</span></div>"; }
  function meter(k, v) {
    return '<div class="meter-row"><span class="lbl">' + k + '</span><span class="meter"><i style="width:' + v + '%"></i></span><span class="val">' + tr("per100", { v: v }) + "</span></div>";
  }

  rail.addEventListener("click", function (e) {
    var b = e.target.closest("[data-sign]"); if (!b) return;
    state.sign = b.getAttribute("data-sign"); render();
  });
  document.getElementById("prevDay").addEventListener("click", function () { state.date.setDate(state.date.getDate() - 1); render(); });
  document.getElementById("nextDay").addEventListener("click", function () { state.date.setDate(state.date.getDate() + 1); render(); });
  document.getElementById("horoToday").addEventListener("click", function () { state.date = startOfDay(new Date()); render(); });
  dateInput.addEventListener("change", function () { if (dateInput.value) { state.date = startOfDay(new Date(dateInput.value + "T00:00:00")); render(); } });
  window.addEventListener("astro:langchange", render);

  var params = new URLSearchParams(window.location.search);
  var qSign = params.get("sign");
  if (qSign && SIGNS.some(function (s) { return s.id === qSign; })) state.sign = qSign;
  var qDate = params.get("date");
  if (qDate) { var d = new Date(qDate + "T00:00:00"); if (!isNaN(d)) state.date = d; }
  render();
})();
