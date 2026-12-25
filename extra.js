(function(){
  var KEY_TODAY = "azkar_today";
  function todayStr(){
    var d = new Date();
    return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate();
  }
  function getToday(){
    try {
      var o = JSON.parse(localStorage.getItem(KEY_TODAY) || "{}");
      if (o.date === todayStr()) return o.count || 0;
    } catch(e){}
    return 0;
  }
  function setToday(c){
    localStorage.setItem(KEY_TODAY, JSON.stringify({ date: todayStr(), count: c }));
    var el = document.getElementById("todayChip");
    if (el) el.textContent = "اليوم: " + c + " تسبيحة";
  }
  function bumpToday(){ setToday(getToday() + 1); }

  document.addEventListener("click", function(e){
    var card = e.target.closest ? e.target.closest(".card") : null;
    if (card && !card.classList.contains("done")) bumpToday();
  }, true);

  var search = document.getElementById("search");
  if (search && search.parentNode){
    var chip = document.createElement("div");
    chip.id = "todayChip";
    chip.style.cssText = "margin:2px 4px 10px;font-size:12px;color:#8aa0b2;letter-spacing:.3px";
    chip.textContent = "اليوم: " + getToday() + " تسبيحة";
    search.parentNode.insertBefore(chip, search.nextSibling);
  }

  var resetBtn = document.getElementById("resetBtn");
  if (resetBtn && resetBtn.parentNode){
    var readBtn = document.createElement("button");
    readBtn.className = "reset";
    readBtn.style.cssText = "margin-left:8px;background:rgba(232,201,122,.12);color:#e8c97a";
    readBtn.textContent = "📖 قراءة";
    resetBtn.parentNode.insertBefore(readBtn, resetBtn);
    readBtn.onclick = openRead;
  }

  var overlay = document.createElement("div");
  overlay.id = "readOverlay";
  overlay.style.cssText = "position:fixed;inset:0;background:rgba(5,7,12,.97);backdrop-filter:blur(14px);z-index:45;display:none;flex-direction:column;justify-content:center;align-items:center;padding:26px 20px;text-align:center";
  overlay.innerHTML =
    '<div id="readCounter" style="font-size:12px;color:#8aa0b2;margin-bottom:16px"></div>' +
    '<div id="readText" style="font-size:23px;line-height:2.1;color:#eef6fb;max-width:440px;max-height:56vh;overflow-y:auto"></div>' +
    '<div style="display:flex;gap:10px;margin-top:26px;flex-wrap:wrap;justify-content:center">' +
      '<button id="readPrev" style="padding:11px 20px;border-radius:14px;border:none;background:rgba(255,255,255,.09);color:#eef6fb;font-family:inherit;font-size:14px;cursor:pointer">→ السابق</button>' +
      '<button id="readNext" style="padding:11px 20px;border-radius:14px;border:none;background:rgba(255,255,255,.09);color:#eef6fb;font-family:inherit;font-size:14px;cursor:pointer">التالي ←</button>' +
      '<button id="readClose" style="padding:11px 20px;border-radius:14px;border:none;background:linear-gradient(135deg,#f7e3a8,#c9a24a);color:#1a1408;font-family:inherit;font-size:14px;font-weight:700;cursor:pointer">إغلاق</button>' +
    '</div>';
  document.body.appendChild(overlay);

  var ridx = 0, rlist = [];
  function showRead(){
    if (!rlist.length){ overlay.style.display = "none"; return; }
    ridx = (ridx + rlist.length) % rlist.length;
    document.getElementById("readText").textContent = rlist[ridx].t;
    document.getElementById("readCounter").textContent = (ridx + 1) + " من " + rlist.length + (rlist[ridx].n ? " • " + rlist[ridx].n : "");
  }
  function openRead(){
    if (typeof currentItems === "undefined" || !currentItems.length) return;
    rlist = currentItems; ridx = 0;
    overlay.style.display = "flex";
    showRead();
  }
  document.getElementById("readPrev").onclick = function(){ ridx--; showRead(); };
  document.getElementById("readNext").onclick = function(){ ridx++; showRead(); };
  document.getElementById("readClose").onclick = function(){ overlay.style.display = "none"; };
  overlay.addEventListener("click", function(e){ if (e.target === overlay) overlay.style.display = "none"; });

  document.addEventListener("keydown", function(e){
    if (overlay.style.display !== "flex") return;
    if (e.key === "ArrowLeft"){ ridx++; showRead(); }
    if (e.key === "ArrowRight"){ ridx--; showRead(); }
    if (e.key === "Escape") overlay.style.display = "none";
  });
})();
