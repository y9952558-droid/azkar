(function(){
  // ===== خلفية نجوم متحركة خفيفة =====
  var c = document.createElement("canvas");
  c.style.cssText = "position:fixed;top:0;left:0;width:100%;height:27vh;pointer-events:none;z-index:0;opacity:.6";
  document.body.appendChild(c);
  var ctx = c.getContext("2d"), stars = [], W, H;
  function resize(){ W = c.width = innerWidth; H = c.height = Math.round(innerHeight*0.27); }
  resize(); addEventListener("resize", resize);
  for (var i = 0; i < 55; i++){
    stars.push({
      x: Math.random()*W, y: Math.random()*H,
      r: Math.random()*1.5 + .3,
      vx: (Math.random()-.5)*.15, vy: (Math.random()-.5)*.15,
      a: Math.random()*.6 + .2,
      gold: Math.random() > .5
    });
  }
  function draw(){
    ctx.clearRect(0,0,W,H);
    for (var i=0;i<stars.length;i++){
      var s = stars[i];
      s.x += s.vx; s.y += s.vy;
      if (s.x < 0) s.x = W; if (s.x > W) s.x = 0;
      if (s.y < 0) s.y = H; if (s.y > H) s.y = 0;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI*2);
      ctx.fillStyle = s.gold ? "rgba(232,201,122," + s.a + ")" : "rgba(0,230,168," + s.a + ")";
      ctx.fill();
    }
    requestAnimationFrame(draw);
  }
  draw();

  // ===== حلقة تقدّم حوالين شارة العدّاد =====
  function paintBadge(){
    document.querySelectorAll(".card").forEach(function(card){
      var b = card.querySelector(".badge");
      if (!b) return;
      var parts = b.textContent.split("/");
      var cur = parseInt(parts[0], 10) || 0;
      var rep = parseInt(parts[1], 10) || 1;
      var pct = Math.min(100, cur / rep * 100);
      var col = card.classList.contains("done") ? "#00e6a8" : "#e8c97a";
      b.style.background = "conic-gradient(" + col + " " + pct + "%, rgba(255,255,255,.07) 0)";
      b.style.boxShadow = "inset 0 0 0 2px rgba(5,7,12,.85)";
      b.style.padding = "4px 11px";
    });
  }
  function hook(){
    if (typeof renderSection === "function"){
      var orig = renderSection;
      renderSection = function(){ orig(); paintBadge(); };
    }
    paintBadge();
  }
  setTimeout(hook, 300);
  document.addEventListener("click", function(){ setTimeout(paintBadge, 30); }, true);

  // ===== انتقال ناعم بين الأقسام =====
  document.addEventListener("click", function(e){
    if (e.target.closest && e.target.closest(".tab")){
      var cards = document.getElementById("cards");
      if (!cards) return;
      cards.style.opacity = "0";
      cards.style.transform = "translateY(10px)";
      setTimeout(function(){
        cards.style.transition = "opacity .35s ease, transform .35s ease";
        cards.style.opacity = "1";
        cards.style.transform = "translateY(0)";
      }, 120);
    }
  });

  // ===== وميض عند اكتمال الذكر =====
  document.addEventListener("click", function(e){
    var card = e.target.closest ? e.target.closest(".card") : null;
    if (!card) return;
    setTimeout(function(){
      if (!card.classList.contains("done")) return;
      card.animate([
        { boxShadow: "0 0 0 0 rgba(0,230,168,.55)" },
        { boxShadow: "0 0 0 18px rgba(0,230,168,0)" }
      ], { duration: 600, easing: "ease-out" });
    }, 50);
  });
})();
