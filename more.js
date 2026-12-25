(function(){
  // ===== تحية حسب الوقت =====
  var h = new Date().getHours();
  var greet = (h >= 5 && h < 12) ? "صباح الخير ☀️"
            : (h >= 12 && h < 18) ? "مساء الخير 🌤️"
            : (h >= 18) ? "طاب مساؤك 🌙"
            : "سحر مبارك 🌌";
  var dua = document.querySelector(".ded-dua");
  if (dua && !document.getElementById("greetLine")){
    var g = document.createElement("div");
    g.id = "greetLine";
    g.style.cssText = "margin-top:6px;font-size:11.5px;color:#8aa0b2;letter-spacing:.3px";
    g.textContent = greet;
    dua.appendChild(g);
  }

  // ===== نسبة إنجاز القسم =====
  function pct(){
    if (typeof SECTIONS === "undefined" || typeof counts === "undefined") return;
    var sec = SECTIONS.find(function(s){ return s.id === current; });
    if (!sec) return;
    var done = 0;
    sec.items.forEach(function(it, i){
      if ((counts[sec.id + "-" + i] || 0) >= it.r) done++;
    });
    var p = Math.round(done / sec.items.length * 100);
    var el = document.getElementById("secPct");
    if (!el){
      var title = document.querySelector(".section-title");
      if (!title) return;
      el = document.createElement("span");
      el.id = "secPct";
      el.style.cssText = "font-size:11.5px;color:#e8c97a;margin-right:8px;direction:ltr";
      title.insertBefore(el, title.firstChild.nextSibling);
    }
    el.textContent = p + "%";
  }

  setTimeout(function(){
    if (typeof renderSection === "function" && !renderSection._moreHooked){
      var orig = renderSection;
      renderSection = function(){ orig(); pct(); };
      renderSection._moreHooked = true;
    }
    pct();
  }, 800);

  document.addEventListener("click", function(e){
    if (e.target.closest && e.target.closest(".card")) setTimeout(pct, 60);
    if (e.target.closest && e.target.closest(".tab")) setTimeout(pct, 120);
  });
})();
