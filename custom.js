(function(){
  if(!document.getElementById('ruqaaFont')){
    var l=document.createElement('link');
    l.id='ruqaaFont'; l.rel='stylesheet';
    l.href='https://fonts.googleapis.com/css2?family=Aref+Ruqaa:wght@400;700&display=swap';
    document.head.appendChild(l);
  }

  var KT='azkar_custom_text', KN='azkar_custom_target', KC='azkar_custom_count';
  var text = localStorage.getItem(KT) || 'سُبْحَانَ اللَّهِ';
  var target = Math.max(1, parseInt(localStorage.getItem(KN)||'33',10)||33);
  var count = parseInt(localStorage.getItem(KC)||'0',10)||0;

  var page=document.createElement('div');
  page.id='customPage';
  page.style.cssText='display:none;flex-direction:column;gap:14px;padding:6px 0 60px';

  var head=document.createElement('div');
  head.style.cssText='text-align:center;font-size:12px;letter-spacing:2px;color:#e8c97a';
  head.textContent='📿 عدّاد تسبيح مخصص';
  page.appendChild(head);

  var disp=document.createElement('div');
  disp.style.cssText='text-align:center;font-family:"Aref Ruqaa","Amiri",serif;font-size:30px;line-height:2.1;color:#eef6fb;padding:18px 14px;border-radius:20px;background:linear-gradient(180deg,rgba(232,201,122,.10),rgba(255,255,255,.02));border:1px solid rgba(232,201,122,.25);min-height:80px;word-wrap:break-word';
  disp.textContent=text;
  page.appendChild(disp);

  var inp=document.createElement('input');
  inp.type='text';
  inp.placeholder='اكتب الذكر هنا مع التشكيل...';
  inp.value=text;
  inp.style.cssText='width:100%;padding:13px 16px;border-radius:16px;background:rgba(255,255,255,.055);border:1px solid rgba(255,255,255,.09);color:#eef6fb;font-family:"Aref Ruqaa","Amiri",serif;font-size:18px;outline:none';
  inp.oninput=function(){
    var t=inp.value.trim();
    text=t||'سُبْحَانَ اللَّهِ';
    disp.textContent=text;
    localStorage.setItem(KT, inp.value);
  };
  page.appendChild(inp);

  var trow=document.createElement('div');
  trow.style.cssText='display:flex;gap:10px;align-items:center';
  var lab=document.createElement('span');
  lab.textContent='عدد المرات:';
  lab.style.cssText='font-size:12.5px;color:#8aa0b2;white-space:nowrap';
  var ninp=document.createElement('input');
  ninp.type='number'; ninp.min='1'; ninp.value=target;
  ninp.style.cssText='width:110px;padding:11px 14px;border-radius:14px;background:rgba(255,255,255,.055);border:1px solid rgba(255,255,255,.09);color:#eef6fb;font-family:inherit;font-size:15px;outline:none;text-align:center';
  ninp.onchange=function(){
    target=Math.max(1, parseInt(ninp.value,10)||1);
    ninp.value=target;
    localStorage.setItem(KN, String(target));
    paint();
  };
  trow.appendChild(lab); trow.appendChild(ninp);
  page.appendChild(trow);

  var cwrap=document.createElement('div');
  cwrap.style.cssText='display:flex;justify-content:center;margin-top:6px';
  var circle=document.createElement('div');
  circle.style.cssText='position:relative;width:230px;height:230px;border-radius:50%;display:grid;place-items:center;cursor:pointer;user-select:none;background:conic-gradient(#00e6a8 0%, rgba(255,255,255,.07) 0);transition:background .25s';
  var inner=document.createElement('div');
  inner.style.cssText='position:absolute;inset:10px;border-radius:50%;background:#0a1218;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px';
  var num=document.createElement('div');
  num.style.cssText='font-size:64px;font-weight:800;color:#eef6fb;direction:ltr;line-height:1';
  var sub=document.createElement('div');
  sub.style.cssText='font-size:12px;color:#8aa0b2;direction:ltr';
  var hint=document.createElement('div');
  hint.textContent='اضغط للتسبيح';
  hint.style.cssText='font-size:11.5px;color:#5c7180;margin-top:4px';
  inner.appendChild(num); inner.appendChild(sub); inner.appendChild(hint);
  circle.appendChild(inner);
  cwrap.appendChild(circle);
  page.appendChild(cwrap);

  function paint(){
    var pct=Math.min(100, Math.round(count/target*100));
    circle.style.background='conic-gradient(#00e6a8 '+pct+'%, rgba(255,255,255,.07) 0)';
    num.textContent=count;
    sub.textContent='من '+target;
  }

  function burst(){
    var colors=['#e8c97a','#f7e3a8','#00e6a8','#ffffff'];
    for(var i=0;i<28;i++){
      var s=document.createElement('span');
      var a=Math.random()*Math.PI*2;
      var d=60+Math.random()*120;
      s.style.cssText='position:fixed;left:50%;top:45%;width:7px;height:7px;border-radius:50%;background:'+colors[i%4]+';pointer-events:none;z-index:60;opacity:1;transition:transform .9s cubic-bezier(.2,.8,.3,1),opacity .9s';
      document.body.appendChild(s);
      (function(el,ang,dist){
        requestAnimationFrame(function(){
          el.style.transform='translate('+Math.cos(ang)*dist+'px,'+(Math.sin(ang)*dist-30)+'px) scale(0)';
          el.style.opacity='0';
        });
        setTimeout(function(){ el.remove(); },1000);
      })(s,a,d);
    }
  }

  circle.addEventListener('click', function(){
    if(count>=target){
      if(typeof toast==='function') toast('تم بحمد الله ✓');
      return;
    }
    count++;
    localStorage.setItem(KC, String(count));
    paint();
    if(navigator.vibrate) navigator.vibrate(15);
    if(count===target){
      if(typeof toast==='function') toast('ما شاء الله، أتممت الذكر ✨');
      if(navigator.vibrate) navigator.vibrate([30,40,30]);
      burst();
    }
  });

  var brow=document.createElement('div');
  brow.style.cssText='display:flex;gap:10px;justify-content:center;margin-top:4px';
  var reset=document.createElement('button');
  reset.className='reset';
  reset.textContent='تصفير العدّاد';
  reset.onclick=function(){ count=0; localStorage.setItem(KC,'0'); paint(); };
  brow.appendChild(reset);
  page.appendChild(brow);

  var area=document.querySelector('.scroll-area');
  if(area) area.appendChild(page);

  var hidden=[];
  var HIDE=['search','secProg','cards','todayChip','dailyBox','totalChip'];
  function hideOthers(){
    HIDE.forEach(function(id){
      var el=document.getElementById(id);
      if(el){ hidden.push([el, el.style.display]); el.style.display='none'; }
    });
    var st=document.querySelector('.section-title');
    if(st){ hidden.push([st, st.style.display]); st.style.display='none'; }
    var hp=document.getElementById('hadithPage');
    if(hp) hp.style.display='none';
  }
  function restore(){
    hidden.forEach(function(p){ p[0].style.display=p[1]; });
    hidden=[];
  }
  var showing=false;
  function showCustom(){
    if(showing) return;
    showing=true;
    hideOthers();
    page.style.display='flex';
    if(area) area.scrollTop=0;
  }
  function hideCustom(){
    if(!showing) return;
    showing=false;
    page.style.display='none';
    restore();
  }

  window.addEventListener('click', function(e){
    var tab=e.target.closest && e.target.closest('.tab');
    if(!tab) return;
    if(tab.id==='customTab'){ e.stopPropagation(); showCustom(); }
    else hideCustom();
  }, true);

  function ensureTab(){
    var tabs=document.getElementById('tabs');
    if(!tabs || document.getElementById('customTab')) return;
    var b=document.createElement('button');
    b.className='tab';
    b.id='customTab';
    b.textContent='📿 مخصص';
    tabs.appendChild(b);
  }
  var tabsEl=document.getElementById('tabs');
  if(tabsEl) new MutationObserver(ensureTab).observe(tabsEl,{childList:true});
  ensureTab();
  paint();
})();
