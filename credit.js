(function(){
  if (!document.getElementById("ruqaaFont2")){
    var l = document.createElement("link");
    l.id = "ruqaaFont2";
    l.rel = "stylesheet";
    l.href = "https://fonts.googleapis.com/css2?family=Aref+Ruqaa:wght@400;700&display=swap";
    document.head.appendChild(l);
  }

  function addCredit(){
    if (document.getElementById("designCredit")) return;

    var c = document.createElement("div");
    c.id = "designCredit";
    c.textContent = "تَصْمِيم يَحْيَى عَبْدِ الْحَمِيد";
    c.style.cssText =
      "position:fixed;top:72px;right:12px;z-index:6;" +
      "font-family:'Aref Ruqaa','Amiri',serif;" +
      "font-size:clamp(19px,5.4vw,25px);" +
      "line-height:1.95;" +
      "font-weight:400;" +
      "background:linear-gradient(180deg,#fff6d6 0%,#f3d98a 45%,#e8c97a 70%,#d4af5e 100%);" +
      "-webkit-background-clip:text;background-clip:text;color:transparent;" +
      "filter:drop-shadow(0 1px 0 rgba(0,0,0,.7));" +
      "opacity:1;" +
      "pointer-events:none;user-select:none;" +
      "letter-spacing:0;" +
      "word-spacing:3px;" +
      "text-align:left;direction:rtl;" +
      "padding:4px 8px;" +
      "border-radius:8px;" +
      "background-color:rgba(5,7,12,.15);";

    document.body.appendChild(c);
  }

  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", addCredit);
  else addCredit();
})();
