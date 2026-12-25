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

  function reorder(){
    var tabs = document.getElementById("tabs");
    if (!tabs) return;
    var items = Array.prototype.slice.call(tabs.children);
    items.sort(function(a, b){
      var ia = ORDER.indexOf(a.textContent.trim());
      var ib = ORDER.indexOf(b.textContent.trim());
      if (ia === -1) ia = 99;
      if (ib === -1) ib = 99;
      return ia - ib;
    });
    items.forEach(function(el){ tabs.appendChild(el); });
  }

  var tabs = document.getElementById("tabs");
  if (tabs){
    new MutationObserver(function(){ reorder(); }).observe(tabs, { childList: true });
  }
  setTimeout(reorder, 100);
  setTimeout(reorder, 600);
  setTimeout(reorder, 1500);
})();
