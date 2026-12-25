(function(){
  var HADITHS = [
    {
      t: "«إنَّما الأعمالُ بالنِّيَّاتِ، وإنَّما لكلِّ امرئٍ ما نوى، فمن كانت هجرتُه إلى اللهِ ورسولِه فهجرتُه إلى اللهِ ورسولِه، ومن كانت هجرتُه إلى دنيا يُصيبُها أو امرأةٍ ينكحُها فهجرتُه إلى ما هاجر إليه.»",
      src: "رواه البخاري ومسلم",
      exp: "النيّة هي روح العمل؛ العمل الواحد يكون عبادة أو عادة بحسب ما في القلب. فمن قصد بعمله وجه الله قُبِل منه، ومن قصد عرضاً من الدنيا فله ما نوى. وأصل الحديث في الهجرة، ولفظه عام في كل عمل."
    },
    {
      t: "«الدِّينُ النَّصيحةُ. قلنا: لِمَن؟ قال: لله، ولكتابِه، ولرسولِه، ولأئمَّةِ المسلمين وعامَّتِهم.»",
      src: "رواه مسلم",
      exp: "النصيحة إرادة الخير للغير. فالنصيحة لله بتوحيده وإخلاص الدين له، وللكتاب بالإيمان به وتلاوته والعمل به، وللرسول بتصديقه وطاعته ونشر سنته، وللأئمة بالطاعة في المعروف والنصح لهم، ولعامة المسلمين بمحبتهم وستر عيوبهم وإرشادهم."
    },
    {
      t: "«من حُسنِ إسلامِ المرءِ تركُه ما لا يَعنيه.»",
      src: "رواه الترمذي وقال: حديث حسن",
      exp: "إسلام المرء يظهر في انصرافه عن الفضول: كلام لا ينفعه، وتدخّل في شؤون الناس، وأسئلة لا تخصه. ترك ما لا يعنيك يحفظ وقتك ولسانك وقلبك."
    },
    {
      t: "«لا يُؤمنُ أحدُكم حتى يُحبَّ لأخيه ما يُحبُّ لنفسِه.»",
      src: "رواه البخاري ومسلم",
      exp: "ليس المراد نفي الإيمان كله، بل كماله؛ فمن كمال الإيمان أن تحب الخير لإخوانك كما تحبه لنفسك، وتسعد بنجاحهم، وتكره لهم ما تكرهه لنفسك."
    },
    {
      t: "«المسلمُ من سَلِمَ المسلمون من لسانِه ويدِه، والمهاجرُ من هَجَرَ ما نَهى اللهُ عنه.»",
      src: "رواه البخاري ومسلم",
      exp: "حقيقة الإسلام مع الله ترك ما نهى عنه، ومع الناس كفّ أذاهم؛ واللسان واليد أكثر ما تأتي منهما الإساءة. فمن سلِم الناس منه فقد أدّى حقاً عظيماً."
    },
    {
      t: "«من كان يؤمنُ باللهِ واليومِ الآخرِ فليقُلْ خيراً أو لِيَصمُت، ومن كان يؤمنُ باللهِ واليومِ الآخرِ فليُكرِمْ جارَه، ومن كان يؤمنُ باللهِ واليومِ الآخرِ فليُكرِمْ ضيفَه.»",
      src: "رواه البخاري ومسلم",
      exp: "الحديث يربط إكرام الجار والضيف والإمساك عن الأذى بالإيمان. والكلام إما خير فيُقال، أو شرّ فيُسكت عنه؛ وليس كل صامت ممدوحاً، إنما الصمت عن الشر."
    },
    {
      t: "«الطُّهورُ شطرُ الإيمانِ، والحمدُ للهِ تملأُ الميزانَ، وسبحانَ اللهِ والحمدُ لله تملآنِ ما بين السماءِ والأرضِ، والصلاةُ نورٌ، والصدقةُ برهانٌ، والصبرُ ضياءٌ، والقرآنُ حُجَّةٌ لك أو عليك، كلُّ الناسِ يَغدو، فبائعٌ نفسَه فمُعتِقُها أو مُوبِقُها.»",
      src: "رواه مسلم",
      exp: "الطهارة تصلح الظاهر كما تصلح النيّة الباطن. والذكر يثقل الميزان، والصلاة نور يهدي صاحبه، والصدقة دليل على صدق الإيمان، والصبر ضوء يضيء الطريق. والقرآن حجة لك إن عملت به، أو حجة عليك إن أهملته. وكل إنسان يبدأ يومه فيختار: أن يعتق نفسه من الهلاك أو يوقعها فيه."
    },
    {
      t: "«اتَّقِ اللهَ حيثُما كنتَ، وأتبِعِ السيئةَ الحسنةَ تمحُها، وخالِقِ الناسَ بخلُقٍ حسنٍ.»",
      src: "رواه الترمذي وقال: حديث حسن",
      exp: "ثلاث وصايا تجمع الدين: تقوى الله في السرّ والعلن، وتدارك الزلل بالعمل الصالح الذي يمحوه، وحسن المعاملة مع الناس."
    },
    {
      t: "«المؤمنُ القويُّ خيرٌ وأحبُّ إلى اللهِ من المؤمنِ الضعيفِ، وفي كلٍّ خيرٌ، احرِصْ على ما ينفعُك، واستعِنْ باللهِ ولا تَعجِزْ، وإن أصابَك شيءٌ فلا تقُلْ: لو أنِّي فعلتُ لكان كذا وكذا، ولكن قُلْ: قدَّرَ اللهُ وما شاءَ فعل، فإنَّ «لو» تفتحُ عملَ الشيطان.»",
      src: "رواه مسلم",
      exp: "القوة هنا قوة الإيمان والعزم والعمل لا قوة البدن وحدها. والحرص على النافع مع الاستعانة بالله يمنع العجز، والرضا بالقدر وترك «لو» يقطع باب الوسوسة والحزن."
    },
    {
      t: "«إنَّ اللهَ لا ينظرُ إلى صورِكم وأموالِكم، ولكن ينظرُ إلى قلوبِكم وأعمالِكم.»",
      src: "رواه مسلم",
      exp: "ظاهر الإنسان وماله لا قيمة له عند الله إلا بما في قلبه من إيمان وعمل صالح؛ فالميزان عند الله القلب والعمل لا الصورة والمال."
    },
    {
      t: "«من سلكَ طريقًا يلتمسُ فيه علمًا، سهَّلَ اللهُ له طريقًا إلى الجنَّةِ.»",
      src: "رواه مسلم",
      exp: "طلب العلم عبادة، ومن سلك طريق العلم يسّره الله له وهداه إلى طريق الجنة."
    },
    {
      t: "«الكلمةُ الطيِّبةُ صدقةٌ.»",
      src: "متفق عليه",
      exp: "الكلام الطيب — كذكر الله والسلام والثناء — عمل صالح يُثاب عليه صاحبه ولو كان كلمة."
    },
    {
      t: "«تبسُّمُكَ في وجهِ أخيكَ لكَ صدقةٌ.»",
      src: "رواه الترمذي وقال: حديث حسن صحيح",
      exp: "الابتسامة في وجه أخيك عمل صالح يُثاب عليه المرء، وهي من أسهل أبواب الخير."
    },
    {
      t: "«لا يرحَمُ اللهُ من لا يرحَمُ الناسَ.»",
      src: "متفق عليه",
      exp: "من قسا قلبه ولم يرحم الضعفاء والصغار، فلا يرجو رحمة الله له يوم القيامة؛ فالجزاء من جنس العمل."
    },
    {
      t: "«المسلمُ أخو المسلمِ، لا يَظلِمُه ولا يَسلِمُه.»",
      src: "رواه مسلم",
      exp: "المسلمون إخوة، يحرم ظلم بعضهم لبعض، ويجب على المسلم أن ينصر أخاه ولا يخذله."
    },
    {
      t: "«من نفَّسَ عن مؤمنٍ كربةً من كُرَبِ الدنيا، نفَّسَ اللهُ عنه كربةً من كُرَبِ يومِ القيامةِ.»",
      src: "رواه مسلم",
      exp: "تفريج الكرب عن الناس سبب لتفريج الله كربك يوم القيامة؛ فمن كان في عون الناس كان الله في عونه."
    },
    {
      t: "«حقُّ المسلمِ على المسلمِ خمسٌ: ردُّ السلامِ، وعيادةُ المريضِ، واتِّباعُ الجنائزِ، وإجابةُ الدعوةِ، وتشميتُ العاطسِ.»",
      src: "متفق عليه",
      exp: "خمسة حقوق بين المسلمين: إفشاء السلام، وزيارة المريض، والصلاة على الجنازة، وإجابة الدعوة، والدعاء للعاطس بالرحمة."
    },
    {
      t: "«من غشَّنا فليسَ منَّا.»",
      src: "رواه مسلم",
      exp: "الغش في البيع والشراء والنصح والعمل محرَّم، ومن غشَّ فليس على طريق النبي صلى الله عليه وسلم."
    },
    {
      t: "«واللهُ في عونِ العبدِ ما كان العبدُ في عونِ أخيه.»",
      src: "رواه مسلم",
      exp: "من أعان أخاه المسلم في حاجته، أعانه الله في حاجاته؛ فالله في عون العبد ما دام العبد في عون أخيه."
    }
  ];

  var style = document.createElement("style");
  style.textContent =
    ".hcard{background:rgba(255,255,255,.055);border:1px solid rgba(255,255,255,.09);border-radius:20px;padding:16px;backdrop-filter:blur(14px);animation:cardIn .45s ease both}" +
    ".hcard .htxt{font-size:15.5px;line-height:2;color:#eef6fb}" +
    ".hcard .hsrc{margin-top:10px;font-size:11.5px;color:#e8c97a;font-weight:650}" +
    ".hcard .hexp{margin-top:10px;padding-top:10px;border-top:1px dashed rgba(255,255,255,.12);font-size:13.5px;line-height:1.9;color:#a9bcc9}" +
    ".hcard .hexp::before{content:'الشرح: ';color:#00e6a8;font-weight:700}";
  document.head.appendChild(style);

  var page = document.createElement("div");
  page.id = "hadithPage";
  page.style.cssText = "display:none;flex-direction:column;gap:12px;padding-bottom:50px";

  var head = document.createElement("div");
  head.style.cssText = "text-align:center;font-size:12px;letter-spacing:2px;color:#e8c97a;margin:4px 0 6px";
  head.textContent = "أحاديث نبوية مختارة مع شرح مبسّط";
  page.appendChild(head);

  HADITHS.forEach(function(h, i){
    var c = document.createElement("div");
    c.className = "hcard";
    c.style.animationDelay = (i * 0.04) + "s";
    var t = document.createElement("div"); t.className = "htxt"; t.textContent = h.t;
    var s = document.createElement("div"); s.className = "hsrc"; s.textContent = h.src;
    var e = document.createElement("div"); e.className = "hexp"; e.textContent = h.exp;
    c.appendChild(t); c.appendChild(s); c.appendChild(e);
    page.appendChild(c);
  });

  var area = document.querySelector(".scroll-area");
  if (area) area.appendChild(page);

  var showing = false;
  var hideList = [];
  function hideOthers(){
    ["search", "secProg", "cards", "todayChip", "dailyBox", "totalChip"].forEach(function(id){
      var el = document.getElementById(id);
      if (el){ hideList.push([el, el.style.display]); el.style.display = "none"; }
    });
    var st = document.querySelector(".section-title");
    if (st){ hideList.push([st, st.style.display]); st.style.display = "none"; }
  }
  function restoreOthers(){
    hideList.forEach(function(pair){ pair[0].style.display = pair[1]; });
    hideList = [];
  }

  function showHadith(){
    if (showing) return;
    showing = true;
    hideOthers();
    page.style.display = "flex";
    if (area) area.scrollTop = 0;
  }
  function hideHadith(){
    if (!showing) return;
    showing = false;
    page.style.display = "none";
    restoreOthers();
  }

  function ensureTab(){
    var tabs = document.getElementById("tabs");
    if (!tabs || document.getElementById("hadithTab")) return;
    var b = document.createElement("button");
    b.className = "tab";
    b.id = "hadithTab";
    b.textContent = "📜 أحاديث";
    tabs.appendChild(b);
  }

  document.addEventListener("click", function(e){
    var tab = e.target.closest ? e.target.closest(".tab") : null;
    if (!tab) return;
    if (tab.id === "hadithTab"){
      e.stopPropagation();
      document.querySelectorAll(".tab").forEach(function(x){ x.classList.remove("active"); });
      tab.classList.add("active");
      showHadith();
    } else {
      hideHadith();
      setTimeout(ensureTab, 50);
    }
  }, true);

  var tabsEl = document.getElementById("tabs");
  if (tabsEl){
    new MutationObserver(function(){ ensureTab(); }).observe(tabsEl, { childList: true });
  }
  ensureTab();
})();
