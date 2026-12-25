(function(){
  var ORDER = [
    "التسابيح",
    "أذكار الصباح",
    "أذكار المساء",
    "📜 أحاديث",
    "الدعاء",
    "📿 مخصص",
    "له ❤",
    "أذكار النوم",
    "بعد الصلاة"
  ];
  var busy = false;

  function reorder(){
    var tabs = document.getElementById("tabs");
    if (!tabs || busy) return;
    var items = Array.prototype.slice.call(tabs.children);
    if (!items.length) return;
    var sorted = items.slice().sort(function(a,b){
      var ia = ORDER.indexOf(a.textContent.trim());
      var ib = ORDER.indexOf(b.textContent.trim());
      if (ia === -1) ia = 99;
      if (ib === -1) ib = 99;
      return ia - ib;
    });
    var changed = false;
    for (var i=0;i<items.length;i++){ if (items[i] !== sorted[i]) { changed = true; break; } }
    if (!changed) return;
    busy = true;
    sorted.forEach(function(el){ tabs.appendChild(el); });
    setTimeout(function(){ busy = false; }, 60);
  }

  reorder();
  var n = 0;
  var iv = setInterval(function(){ reorder(); if (++n > 30) clearInterval(iv); }, 300);
})();
