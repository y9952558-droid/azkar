(function(){
  // ===== ذكر اليوم =====
  var POOL = [
    "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، سُبْحَانَ اللَّهِ الْعَظِيمِ.",
    "لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ.",
    "أَسْتَغْفِرُ اللَّهَ الْعَظِيمَ وَأَتُوبُ إِلَيْهِ.",
    "اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَىٰ نَبِيِّنَا مُحَمَّدٍ.",
    "حَسْبِيَ اللَّهُ وَنِعْمَ الْوَكِيلُ.",
    "لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ.",
    "سُبْحَانَ اللَّهِ وَالْحَمْدُ لِلَّهِ وَلَا إِلَٰهَ إِلَّا اللَّهُ وَاللَّهُ أَكْبَرُ.",
    "اللَّهُمَّ أَعِنِّي عَلَىٰ ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ.",
    "رَبِّ اغْفِرْ لِي وَتُبْ عَلَيَّ إِنَّكَ أَنْتَ التَّوَّابُ الرَّحِيمُ.",
    "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ.",
    "يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ.",
    "اللَّهُمَّ اجْعَلْ خَيْرَ عُمُرِي آخِرَهُ، وَخَيْرَ عَمَلِي خَاتِمَتَهُ."
  ];
  var now = new Date();
  var doy = Math.floor((now - new Date(now.getFullYear(), 0, 0)) / 86400000);
  var today = POOL[doy % POOL.length];

  var area = document.querySelector(".scroll-area");
  var tabs = document.getElementById("tabs");
  if (area && tabs && !document.getElementById("dailyBox")) {
    var b = document.createElement("div");
    b.id = "dailyBox";
    b.style.cssText = "margin:0 4px 10px;padding:12px 14px;border-radius:16px;background:linear-gradient(135deg,rgba(232,201,122,.14),rgba(0,230,168,.06));border:1px solid rgba(232,201,122,.3);cursor:pointer;display:flex;gap:10px;align-items:center";
    b.innerHTML = '<span style="font-size:18px">✨</span><div style="flex:1;min-width:0">'
      + '<div style="font-size:11px;color:#e8c97a;margin-bottom:3px">ذكر اليوم</div>'
      + '<div class="dailyTxt" style="font-size:13.5px;line-height:1.6"></div></div>';
    b.querySelector(".dailyTxt").textContent = today;
    area.insertBefore(b, tabs);

    var modal = document.createElement("div");
    modal.id = "dailyModal";
    modal.style.cssText = "position:fixed;inset:0;background:rgba(5,7,12,.9);backdrop-filter:blur(12px);z-index:40;display:none;justify-content:center;align-items:center;padding:24px";
    modal.innerHTML = '<div style="text-align:center;max-width:420px">'
      + '<div style="font-size:12px;letter-spacing:2px;color:#e8c97a;margin-bottom:14px">✨ ذكر اليوم</div>'
      + '<div id="dailyBig" style="font-size:22px;line-height:2;color:#eef6fb"></div>'
      + '<button id="dailyCopy" style="margin-top:20px;padding:11px 22px;border-radius:14px;border:none;background:linear-gradient(135deg,#f7e3a8,#c9a24a);color:#1a1408;font-family:inherit;font-size:14px;font-weight:700;cursor:pointer">⧉ نسخ</button>'
      + '</div>';
    document.body.appendChild(modal);
    modal.querySelector("#dailyBig").textContent = today;
    modal.querySelector("#dailyCopy").onclick = function(){
      if (navigator.clipboard) navigator.clipboard.writeText(today);
    };
    modal.onclick = function(e){ if (e.target === modal) modal.style.display = "none"; };
    b.onclick = function(){ modal.style.display = "flex"; };
  }

  // ===== احتفال إتمام القسم =====
  var celebrated = {};
  function burst(){
    var colors = ["#e8c97a","#f7e3a8","#00e6a8","#ffffff"];
    for (var i = 0; i < 34; i++){
      var s = document.createElement("span");
      var a = Math.random() * Math.PI * 2;
      var d = 70 + Math.random() * 130;
      s.style.cssText = "position:fixed;left:50%;top:45%;width:7px;height:7px;border-radius:50%;background:"
        + colors[i % colors.length]
        + ";pointer-events:none;z-index:50;opacity:1;transition:transform .9s cubic-bezier(.2,.8,.3,1),opacity .9s";
      document.body.appendChild(s);
      (function(el, ang, dist){
        requestAnimationFrame(function(){
          el.style.transform = "translate(" + Math.cos(ang)*dist + "px," + (Math.sin(ang)*dist - 30) + "px) scale(0)";
          el.style.opacity = "0";
        });
        setTimeout(function(){ el.remove(); }, 1000);
      })(s, a, d);
    }
  }
  function check(){
    if (typeof SECTIONS === "undefined" || typeof counts === "undefined") return;
    var sec = SECTIONS.find(function(x){ return x.id === current; });
    if (!sec) return;
    var done = 0;
    sec.items.forEach(function(it, i){
      if ((counts[sec.id + "-" + i] || 0) >= it.r) done++;
    });
    if (done === sec.items.length && sec.items.length > 0){
      if (!celebrated[sec.id]){
        celebrated[sec.id] = true;
        burst();
        if (navigator.vibrate) navigator.vibrate([30, 40, 30]);
      }
    } else {
      celebrated[sec.id] = false;
    }
  }
  document.addEventListener("click", function(e){
    if (e.target.closest(".card")) setTimeout(check, 80);
  });
})();
