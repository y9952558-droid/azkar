(function(){
  // ===== عدّاد إجمالي التسبيحات =====
  var K = "azkar_total";
  function getTotal(){ return parseInt(localStorage.getItem(K) || "0", 10); }
  function bump(n){
    localStorage.setItem(K, String(getTotal() + (n || 1)));
    paint();
  }
  function paint(){
    var el = document.getElementById("totalChip");
    if (el) el.textContent = "✨ الإجمالي: " + getTotal().toLocaleString("ar-EG");
  }

  document.addEventListener("click", function(e){
    var card = e.target.closest ? e.target.closest(".card") : null;
    if (card && !card.classList.contains("done")) bump(1);
    if (e.target && e.target.id === "bigNum") bump(1);
  }, true);

  var search = document.getElementById("search");
  if (search && search.parentNode && !document.getElementById("totalChip")){
    var chip = document.createElement("div");
    chip.id = "totalChip";
    chip.style.cssText = "margin:2px 4px 10px;font-size:12px;color:#e8c97a;letter-spacing:.3px";
    search.parentNode.insertBefore(chip, search.nextSibling.nextSibling);
    paint();
  }

  // ===== زر ذكر عشوائي =====
  var titleRow = document.querySelector(".section-title");
  if (titleRow && !document.getElementById("randBtn")){
    var rb = document.createElement("button");
    rb.id = "randBtn";
    rb.className = "reset";
    rb.style.cssText = "margin-right:8px;background:rgba(232,201,122,.15);color:#e8c97a;font-size:13px";
    rb.textContent = "🎲 عشوائي";
    rb.onclick = function(){
      var cards = document.querySelectorAll("#cards .card");
      if (!cards.length) return;
      var pick = cards[Math.floor(Math.random() * cards.length)];
      pick.scrollIntoView({ behavior: "smooth", block: "center" });
      pick.animate([
        { transform: "scale(1)", boxShadow: "0 0 0 0 rgba(232,201,122,.6)" },
        { transform: "scale(1.02)", boxShadow: "0 0 0 16px rgba(232,201,122,0)" },
        { transform: "scale(1)", boxShadow: "0 0 0 0 rgba(232,201,122,0)" }
      ], { duration: 900, easing: "ease-out" });
      if (navigator.vibrate) navigator.vibrate(15);
    };
    titleRow.insertBefore(rb, titleRow.querySelector("#resetBtn"));
  }
})();
