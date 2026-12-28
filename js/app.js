
"use strict";
/* ================= icons ================= */
var I = {
  home:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M9.5 21v-6h5v6"/></svg>',
  book:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 6c-2-1.5-4.5-2-8-2v14c3.5 0 6 .5 8 2 2-1.5 4.5-2 8-2V4c-3.5 0-6 .5-8 2Z"/><path d="M12 6v14"/></svg>',
  layers:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 13 9 5 9-5"/></svg>',
  search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.8-3.8"/></svg>',
  bookmark:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12v18l-6-4.5L6 21Z"/></svg>',
  play:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l13-7.5Z"/></svg>',
  pause:'<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4.5" height="16" rx="1"/><rect x="13.5" y="4" width="4.5" height="16" rx="1"/></svg>',
  prev:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 5h2.5v14H6Z"/><path d="M20 5v14L9.5 12Z"/></svg>',
  next:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M15.5 5H18v14h-2.5Z"/><path d="M4 5v14l10.5-7Z"/></svg>',
  copy:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
  share:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="5" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="m8.2 10.8 7.6-4.6M8.2 13.2l7.6 4.6"/></svg>',
  moon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5Z"/></svg>',
  sun:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.5 4.5l1.8 1.8M17.7 17.7l1.8 1.8M19.5 4.5l-1.8 1.8M6.3 17.7l-1.8 1.8"/></svg>',
  x:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 5l14 14M19 5L5 19"/></svg>',
  expand:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',
  check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m4 12.5 5 5L20 6.5"/></svg>',
  download:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12m0 0 4.5-4.5M12 15 7.5 10.5"/><path d="M4 19h16"/></svg>',
  upload:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 15V3m0 0L7.5 7.5M12 3l4.5 4.5"/><path d="M4 19h16"/></svg>',
  arrowL:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5m0 0 6-6m-6 6 6 6"/></svg>',
  arrowR:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14m0 0-6-6m6 6-6 6"/></svg>'
};

/* ================= static meta ================= */
var PARAH_NAMES = [
 ["Alif Lam Meem","الم"],["Sayaqool","سيقول"],["Tilka ar-Rusul","تلك الرسل"],["Lan Tana Loo","لن تنالوا"],
 ["Wal Mohsanat","والمحصنات"],["La Yuhibbullah","لا يحب الله"],["Wa Iza Samiu","وإذا سمعوا"],["Wa Lau Annana","ولو أننا"],
 ["Qalal Malao","قال الملأ"],["Wa A'lamu","واعلموا"],["Ya'taziroon","يعتذرون"],["Wa Mamin Da'aba","وما من دابة"],
 ["Wa Ma Ubarri'u","وما أبرئ"],["Rubama","ربما"],["Subhanallazi","سبحان الذي"],["Qal Alam","قال ألم"],
 ["Iqtaraba","اقترب"],["Qadd Aflaha","قد أفلح"],["Wa Qalallazina","وقال الذين"],["Amman Khalaqa","أمن خلق"],
 ["Utlu Ma Oohi","اتل ما أوحي"],["Wa Manyaqnut","ومن يقنت"],["Wa Mali","وما لي"],["Faman Azlamu","فمن أظلم"],
 ["Elahe Yuraddu","إليه يرد"],["Ha'a Meem","حم"],["Qala Fama Khatbukum","قال فما خطبكم"],["Qadd Sami Allah","قد سمع الله"],
 ["Tabarakallazi","تبارك الذي"],["Amma Yatasa'aloon","عم يتساءلون"]
];
var QARIS = [
 ["ar.alafasy","Mishary Rashid Alafasy"],
 ["ar.mahermuaiqly","Maher Al Muaiqly"],
 ["ar.husary","Mahmoud Khalil Al-Husary"],
 ["ar.shaatree","Abu Bakr Ash-Shaatree"],
 ["ar.hudhaify","Ali Al-Hudhaify"],
 ["ar.ahmedajamy","Ahmed ibn Ali Al-Ajamy"],
 ["ar.muhammadjibreel","Muhammad Jibreel"],
 ["ar.minshawi","Mohamed Siddiq El-Minshawi"]
];
var DAILY_REFS = ["2:152","13:28","94:6","2:286","65:3","14:7","40:60","3:139","16:97","55:13","2:255","29:69","8:46","3:160","11:88","20:114","39:53","57:4","2:45","3:200","15:9","36:58","67:1","112:1","1:5","2:201","17:82","21:87","28:24","40:44"];
var BISMILLAH = "بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ";

/* ================= state (session only) ================= */
var DB = null;               // {surahs:[...], ayahs:[...]}
var byRef = {};              // "2:255" -> global index (0-based)
var surahStart = [];         // surah number -> first global index
var juzAyahs = [];           // juz number -> [global indices]
var state = {
  view:"home",               // home | surahs | parahs | reader | search | bookmarks
  reader:{mode:"surah", id:1, focus:null, limit:90},
  showEn:true, showHi:true, showUr:true,
  arSize:2.0, trSize:1.0,
  qari:QARIS[0][0],
  bookmarks:new Set(),
  read:new Set(),
  lastRead:null,             // global index
  surahFilter:"", surahType:"all",
  searchQ:"",
  scrollSpeed:0.75
};
var audio = document.getElementById("audio");
var queue = [], qPos = -1, playingGlobal = null;

/* ================= helpers ================= */
function $(s,r){return (r||document).querySelector(s)}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function surah(n){return DB.surahs[n-1]} // [num, arName, enName, enTrans, revelation, count]
function ayah(g){return DB.ayahs[g]}    // [surah, numInSurah, juz, ar, en, hi, ur]
function refOf(g){var a=ayah(g);return a[0]+":"+a[1]}
function revLabel(r){return r==="Meccan"?"Makki":"Madani"}
function toast(msg){var t=$("#toast");t.textContent=msg;t.classList.add("show");clearTimeout(t._h);t._h=setTimeout(function(){t.classList.remove("show")},2600)}
function stripAr(s){return s.replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g,"")
  .replace(/[ٱإآأ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه").replace(/ؤ/g,"و").replace(/ئ/g,"ي")}
function norm(s){return stripAr(String(s).toLowerCase()).replace(/[^a-z0-9\u0600-\u06FF\u0900-\u097F: ]/g," ").replace(/\s+/g," ").trim()}
function progressPct(){return DB? (state.read.size/DB.ayahs.length*100):0}
function completedParahs(){var c=0;for(var j=1;j<=30;j++){if(juzAyahs[j].every(function(g){return state.read.has(g)}))c++}return c}
function fmtTime(s){if(!isFinite(s)||s<0)s=0;var m=Math.floor(s/60),ss=Math.floor(s%60);return m+":"+(ss<10?"0":"")+ss}

/* ================= navigation ================= */
var NAV = [
 ["home","Home",I.home],["surahs","Surahs",I.book],["parahs","Parahs",I.layers],
 ["search","Search",I.search],["bookmarks","Bookmarks",I.bookmark]
];
function renderNav(){
  var html = NAV.map(function(n){
    var on = state.view===n[0] || (state.view==="reader" && ((state.reader.mode==="surah"&&n[0]==="surahs")||(state.reader.mode==="parah"&&n[0]==="parahs")));
    return '<button data-action="nav" data-view="'+n[0]+'" class="'+(on?"on":"")+'">'+n[2]+'<span>'+n[1]+'</span></button>';
  }).join("");
  html += '<button data-action="theme">'+(document.documentElement.dataset.theme==="dark"?I.sun:I.moon)+
          '<span>'+(document.documentElement.dataset.theme==="dark"?"Light mode":"Dark mode")+'</span></button>';
  $("#sideNav").innerHTML = html;
  $("#mobileNav").innerHTML = NAV.map(function(n){
    var on = state.view===n[0] || (state.view==="reader" && ((state.reader.mode==="surah"&&n[0]==="surahs")||(state.reader.mode==="parah"&&n[0]==="parahs")));
    return '<button data-action="nav" data-view="'+n[0]+'" class="'+(on?"on":"")+'">'+n[2]+'<span>'+n[1]+'</span></button>';
  }).join("");
  $("#themeBtnTop").innerHTML = document.documentElement.dataset.theme==="dark"?I.sun:I.moon;
}
function go(view){stopListening();state.view=view;render();window.scrollTo({top:0})}
function tarjumaOnByDefault(){state.showUr=true;state.showEn=true;state.showHi=true}
function doOpenSurah(n,focusG){stopListening();pauseAutoScroll();tarjumaOnByDefault();state.reader={mode:"surah",id:n,focus:(focusG==null?null:focusG),limit:90};state.view="reader";render();afterReaderOpen();if(focusG==null)startAutoScroll(1500)}
function doOpenParah(j,focusG){stopListening();pauseAutoScroll();tarjumaOnByDefault();state.reader={mode:"parah",id:j,focus:(focusG==null?null:focusG),limit:90};state.view="reader";render();afterReaderOpen();if(focusG==null)startAutoScroll(1500)}
function arabicNum(n){return String(n).replace(/\d/g,function(d){return "٠١٢٣٤٥٦٧٨٩"[+d]})}
/* Real Quranic text for the animated pages: the opening Ayahs of the
   Surah/Parah being opened, split across the six leaf faces. */
function bookPageTexts(list){
  var parts=[], total=0;
  for(var i=0;i<list.length&&parts.length<14&&total<2600;i++){
    var a=ayah(list[i]), t=a[3]+" \uFD3F"+arabicNum(a[1])+"\uFD3E";
    parts.push(t); total+=t.length;
  }
  var words=parts.join(" ").split(/\s+/), target=Math.max(1,Math.ceil(parts.join(" ").length/6));
  var chunks=[], cur="";
  words.forEach(function(w){
    if(cur&&cur.length+w.length+1>target&&chunks.length<5){chunks.push(cur);cur=w}
    else cur=cur?cur+" "+w:w;
  });
  if(cur)chunks.push(cur);
  while(chunks.length<6)chunks.push("");
  return {chunks:chunks, excerpt:ayah(list[0])[3]};
}
function openSurah(n,focusG){
  if(focusG!=null||!DB){doOpenSurah(n,focusG);return}
  var s=surah(n), start=surahStart[n];
  var list=[]; for(var i=0;i<s[5];i++)list.push(start+i);
  var texts=bookPageTexts(list);
  playBookOpening({
    titleAr:s[1], titleEn:s[0]+". "+s[2].toUpperCase(),
    sub:revLabel(s[4])+" Surah · "+s[5]+" Ayahs",
    badge:'SURAH '+s[0]+' · <span class="ar-ui">سورة '+arabicNum(s[0])+'</span>',
    caption:'Opening Surah '+esc(s[2])+' <span class="ar-ui">'+esc(s[1])+'</span>',
    chunks:texts.chunks, excerpt:texts.excerpt,
    onReveal:function(){doOpenSurah(n,null)}
  });
}
function openParah(j,focusG){
  if(focusG!=null||!DB){doOpenParah(j,focusG);return}
  var list=juzAyahs[j], f=ayah(list[0]), l=ayah(list[list.length-1]);
  var texts=bookPageTexts(list);
  playBookOpening({
    titleAr:"الجزء "+j+" · "+PARAH_NAMES[j-1][1],
    titleEn:"PARAH "+j+" — "+PARAH_NAMES[j-1][0].toUpperCase(),
    sub:surah(f[0])[2]+" "+f[0]+":"+f[1]+" → "+surah(l[0])[2]+" "+l[0]+":"+l[1]+" · "+list.length+" Ayahs",
    badge:'PARAH '+j+' · <span class="ar-ui">الجزء '+arabicNum(j)+'</span>',
    caption:'Opening Parah '+j+' · '+esc(PARAH_NAMES[j-1][0])+' <span class="ar-ui">'+esc(PARAH_NAMES[j-1][1])+'</span>',
    chunks:texts.chunks, excerpt:texts.excerpt,
    onReveal:function(){doOpenParah(j,null)}
  });
}
function openAyah(g){openSurah(ayah(g)[0],g)}

/* ---------- Quran opening animation ---------- */
var bookBusy=false, bookTimers=[], bookReveal=null, bookRevealed=false;
function playBookOpening(opts){
  var overlay=document.getElementById("bookOverlay");
  var reduced=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(!overlay||reduced||bookBusy){opts.onReveal();return}
  pauseAutoScroll();
  bookBusy=true; bookRevealed=false; bookReveal=opts.onReveal;
  document.getElementById("bookTitleAr").textContent=opts.titleAr;
  document.getElementById("bookTitleEn").textContent=opts.titleEn;
  document.getElementById("bookSub").textContent=opts.sub;
  document.getElementById("bookBadge").innerHTML=opts.badge;
  document.getElementById("bookExcerpt").textContent=opts.excerpt;
  document.getElementById("coverName").textContent=opts.titleAr;
  document.getElementById("coverSub").innerHTML=opts.badge;
  document.getElementById("bookCaption").innerHTML=opts.caption;
  document.querySelectorAll(".leaf-text").forEach(function(el){
    el.textContent=opts.chunks[+el.dataset.page]||"";
  });
  overlay.classList.remove("leaving","opening");
  overlay.classList.add("show");
  overlay.setAttribute("aria-hidden","false");
  document.documentElement.style.overflow="hidden";
  void overlay.offsetWidth; /* restart transitions from the closed book */
  requestAnimationFrame(function(){requestAnimationFrame(function(){
    if(bookBusy)overlay.classList.add("opening");
  })});
  bookTimers=[
    setTimeout(revealBook,1080),
    setTimeout(function(){overlay.classList.add("leaving")},1520),
    setTimeout(finishBook,2000)
  ];
}
function revealBook(){
  if(bookRevealed)return;
  bookRevealed=true;
  document.documentElement.style.overflow="";
  if(bookReveal)bookReveal();
}
function finishBook(){
  var overlay=document.getElementById("bookOverlay");
  bookTimers.forEach(clearTimeout); bookTimers=[];
  revealBook();
  if(overlay){
    overlay.classList.remove("show","opening","leaving");
    overlay.setAttribute("aria-hidden","true");
  }
  document.documentElement.style.overflow="";
  bookBusy=false; bookReveal=null;
}
document.getElementById("bookOverlay").addEventListener("click",function(){
  if(!bookBusy)return;
  var overlay=document.getElementById("bookOverlay");
  bookTimers.forEach(clearTimeout); bookTimers=[];
  revealBook();
  overlay.classList.add("leaving");
  bookTimers=[setTimeout(finishBook,240)];
});

/* ---------- slow auto-scroll + Tarjuma / speed controls ----------
   The page drifts down by itself. The moment a finger touches the page
   the drift stops dead and the page stays exactly where the finger holds
   it; dragging up or down is then plain native scrolling — the app never
   calls scrollTo while a finger is down, so it never fights the finger
   and there are no jerks or lag. After the finger lifts and any momentum
   settles, the drift eases back in from that spot, speed ramping up
   gently. Wheel, scroll keys and scrollbar drags yield the same way.
   Only the play/pause button turns auto-scroll fully off. */
var autoOn=false, autoRaf=null, autoLast=0, autoY=0, autoVel=0, autoTimer=null;
var autoState="drift"; /* drift | hold | settle */
var autoSettleStart=0, autoSettleY=0, autoStableSince=0;
var autoMaxY=0, autoMaxAt=0, autoRectAt=0, autoRectTarget=null;
/* pixels per second at 1x. The slider runs 0.25x to 4x; the default stays
   a slow 0.75x (roughly 20 px/s — clearly moving, never rushing), while
   3x/4x (about 78/104 px/s) get through long Surahs and Parahs quickly. */
var AUTO_BASE_PX=26, AUTO_MAX_SPEED=4;
function fmtSpeed(v){return (Math.round(v*100)/100)+"×"}
function tarjumaAllOn(){return state.showUr&&state.showEn&&state.showHi}
function updateFab(){
  var fab=document.getElementById("readerFab");
  var lw=document.getElementById("listenWrap");
  if(lw)lw.classList.toggle("show",state.view==="reader");
  if(!fab)return;
  fab.classList.toggle("show",state.view==="reader");
  var tb=document.getElementById("tarjumaBtn");
  tb.classList.toggle("on",tarjumaAllOn());
  tb.setAttribute("aria-pressed",tarjumaAllOn()?"true":"false");
  var ab=document.getElementById("autoBtn");
  ab.innerHTML=autoOn?I.pause:I.play;
  ab.setAttribute("aria-label",autoOn?"Pause auto-scroll":"Resume auto-scroll");
  document.getElementById("speedRange").value=state.scrollSpeed;
  document.getElementById("speedVal").textContent=fmtSpeed(state.scrollSpeed);
}
function startAutoScroll(delay){
  if(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches){updateFab();return}
  clearTimeout(autoTimer);
  autoOn=true; updateFab();
  document.documentElement.classList.add("autoscrolling");
  autoTimer=setTimeout(function(){
    if(!autoOn||state.view!=="reader")return;
    autoState="drift"; autoY=window.scrollY; autoVel=0; autoLast=0; autoMaxAt=0;
    if(!autoRaf)autoRaf=requestAnimationFrame(autoTick);
  },delay||0);
}
function pauseAutoScroll(){
  autoOn=false; autoVel=0;
  clearTimeout(autoTimer);
  if(autoRaf)cancelAnimationFrame(autoRaf);
  autoRaf=null;
  document.documentElement.classList.remove("autoscrolling");
  updateFab();
}
/* Finger down: stop dead, stay at this one place. The loop halts, so not
   a single scrollTo fights the finger while it holds or drags. */
function autoHold(){
  if(!autoOn)return;
  autoState="hold"; autoVel=0;
}
/* Finger lifted / wheel / keys: wait for momentum to settle, then ease
   back into the drift from wherever the page now is. */
function autoSettle(){
  if(!autoOn)return;
  autoState="settle"; autoVel=0;
  autoSettleStart=performance.now();
  autoSettleY=window.scrollY; autoStableSince=autoSettleStart;
  if(!autoRaf)autoRaf=requestAnimationFrame(autoTick);
}
function autoTick(ts){
  autoRaf=null;
  if(!autoOn||state.view!=="reader")return;
  var dt=autoLast?Math.min(0.05,(ts-autoLast)/1000):0;
  autoLast=ts;
  if(autoState==="hold")return; /* finger down — page is the reader's */
  if(autoState==="settle"){
    var y=window.scrollY;
    if(Math.abs(y-autoSettleY)>0.5){autoSettleY=y;autoStableSince=ts}
    if((ts-autoStableSince>170&&ts-autoSettleStart>320)||ts-autoSettleStart>3200){
      autoState="drift"; autoY=y; autoVel=0; autoLast=ts; autoMaxAt=0;
    }
    autoRaf=requestAnimationFrame(autoTick);
    return;
  }
  /* drift */
  if(dt>0&&!document.hidden){
    /* an outside jump (scrollbar, a tapped Ayah): adopt it and ease in */
    if(Math.abs(window.scrollY-autoY)>8){autoY=window.scrollY;autoVel=0}
    var drift=AUTO_BASE_PX*Math.min(state.scrollSpeed,AUTO_MAX_SPEED); /* px/s */
    var targetVel=drift;
    if(playingGlobal!=null&&!audio.paused){
      /* While the Qari reads, the page keeps moving down together with
         the recitation. The Ayah's position is measured a few times a
         second (not every frame — that forced layout and caused lag). */
      if(ts-autoRectAt>220){
        autoRectAt=ts; autoRectTarget=null;
        var el=document.getElementById("ayah-"+playingGlobal);
        if(el){
          var rect=el.getBoundingClientRect();
          var prog=audio.duration?Math.min(1,audio.currentTime/audio.duration):0;
          autoRectTarget=window.scrollY+rect.top-window.innerHeight*0.30+
            prog*Math.max(0,rect.height-window.innerHeight*0.35)*0.85;
        }
      }
      if(autoRectTarget!=null){
        var diff=autoRectTarget-autoY;
        targetVel=diff>0
          ?Math.max(drift,Math.min(Math.max(115,drift*1.4),diff*1.6))
          :drift*0.25; /* ahead of the voice: creep, never stop or go back */
      }
    }
    /* velocity eases toward its target — starting, stopping and speed
       changes are all gentle, never a jerk */
    autoVel+=(targetVel-autoVel)*Math.min(1,dt*2.6);
    autoY+=autoVel*dt;
    if(ts-autoMaxAt>1500){
      autoMaxAt=ts;
      autoMaxY=Math.max(0,document.documentElement.scrollHeight-window.innerHeight);
    }
    if(autoY>=autoMaxY-2){
      autoMaxY=Math.max(0,document.documentElement.scrollHeight-window.innerHeight);
      autoMaxAt=ts;
      if(autoY>=autoMaxY-2){
        var list=readerList();
        if(state.reader.limit<list.length){
          state.reader.limit+=90; refreshReaderBody(); autoY=window.scrollY; autoMaxAt=0;
        }else if(!(playingGlobal!=null&&!audio.paused)){
          window.scrollTo(0,autoMaxY);
          pauseAutoScroll();
          toast(state.reader.mode==="parah"
            ?"End of Parah "+state.reader.id+" · صدق الله العظيم"
            :"End of Surah "+surah(state.reader.id)[2]+" · صدق الله العظيم");
          return;
        }else autoY=Math.min(autoY,autoMaxY);
      }
    }
    window.scrollTo(0,autoY);
  }
  autoRaf=requestAnimationFrame(autoTick);
}
function autoOnControls(e){
  return !!(e.target&&e.target.closest&&e.target.closest(
    "#readerFab,#player,#bookOverlay,#listenWrap,button,a,select,input,.reader-tools"));
}
window.addEventListener("touchstart",function(e){
  if(autoOn&&!autoOnControls(e))autoHold();
},{passive:true});
function autoTouchEnd(){
  if(autoOn&&autoState==="hold")autoSettle();
}
window.addEventListener("touchend",autoTouchEnd,{passive:true});
window.addEventListener("touchcancel",autoTouchEnd,{passive:true});
window.addEventListener("wheel",function(e){
  if(autoOn&&!autoOnControls(e))autoSettle();
},{passive:true});
window.addEventListener("pointerdown",function(e){
  if(e.pointerType==="mouse"&&autoOn&&!autoOnControls(e))autoHold();
},{passive:true});
window.addEventListener("pointerup",function(e){
  if(e.pointerType==="mouse"&&autoOn&&autoState==="hold")autoSettle();
},{passive:true});
window.addEventListener("keydown",function(e){
  if(autoOn&&["ArrowDown","ArrowUp","PageDown","PageUp"," ","Home","End"].indexOf(e.key)>-1)
    autoSettle();
});
document.getElementById("speedRange").addEventListener("input",function(e){
  state.scrollSpeed=Math.min(AUTO_MAX_SPEED,Math.max(0.25,+e.target.value));
  document.getElementById("speedVal").textContent=fmtSpeed(state.scrollSpeed);
});

/* ================= shared pieces ================= */
function surahCard(s){
  return '<button class="surah-card" data-action="open-surah" data-n="'+s[0]+'">'+
    '<span class="s-num">'+s[0]+'</span>'+
    '<span class="s-main"><span class="s-name">'+esc(s[2])+'</span>'+
    '<span class="s-meta" style="display:block">'+esc(s[3])+' · '+revLabel(s[4])+' · '+s[5]+' Ayahs</span></span>'+
    '<span class="s-ar" lang="ar" dir="rtl">'+esc(s[1].replace(/^سُورَةُ\s*/,"").replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g,""))+'</span></button>';
}
function parahCard(j){
  var list=juzAyahs[j], first=ayah(list[0]), last=ayah(list[list.length-1]);
  var done=list.every(function(g){return state.read.has(g)});
  var readCount=list.filter(function(g){return state.read.has(g)}).length;
  return '<button class="parah-card'+(done?" done":"")+'" data-action="open-parah" data-n="'+j+'">'+
    (done?'<span class="p-done">✓ DONE</span>':"")+
    '<span class="p-num">'+j+'</span>'+
    '<div class="p-name">Parah '+j+' · '+esc(PARAH_NAMES[j-1][0])+'</div>'+
    '<div class="p-ar">'+esc(PARAH_NAMES[j-1][1])+'</div>'+
    '<div class="p-meta">'+esc(surah(first[0])[2])+' '+first[0]+':'+first[1]+' → '+esc(surah(last[0])[2])+' '+last[0]+':'+last[1]+
    '<br>'+list.length+' Ayahs'+(readCount&&!done?' · '+readCount+' read':"")+'</div></button>';
}
function footerHTML(){
  return '<footer><div class="f-ar">صدق الله العظيم</div>'+
   '<div class="f-made">Made by Fazal Tanveer</div>'+
   'Arabic Uthmani text via <a href="https://quran.com" target="_blank" rel="noopener">Quran.com</a> · '+
   'Urdu translation: Fateh Muhammad Jalandhry · English translation: Saheeh International · Hindi translation: Muhammad Farooq Khan &amp; Muhammad Ahmed, via '+
   '<a href="https://alquran.cloud" target="_blank" rel="noopener">AlQuran Cloud</a> · '+
   'Recitation audio via the Islamic Network CDN.<br>AL QURAN — القرآن الكريم · 114 Surahs · 30 Parahs · 6,236 Ayahs</footer>';
}
function ayahActions(g){
  var bm = state.bookmarks.has(g);
  return '<div class="ayah-actions">'+
   '<button class="icon-btn" data-action="play-ayah" data-g="'+g+'" aria-label="Play from Ayah '+refOf(g)+' — recitation continues through every Ayah until you stop it" title="Play from here — continues to the end">'+(playingGlobal===g&&!audio.paused?I.pause:I.play)+'</button>'+
   '<button class="icon-btn'+(bm?" on":"")+'" data-action="bookmark" data-g="'+g+'" aria-label="Bookmark Ayah '+refOf(g)+'">'+I.bookmark+'</button>'+
   '<button class="icon-btn" data-action="copy" data-g="'+g+'" aria-label="Copy Ayah '+refOf(g)+'">'+I.copy+'</button>'+
   '<button class="icon-btn" data-action="share" data-g="'+g+'" aria-label="Share Ayah '+refOf(g)+'">'+I.share+'</button></div>';
}
function ayahHTML(g){
  var a=ayah(g), s=surah(a[0]);
  var h='<article class="ayah'+(playingGlobal===g?" playing":"")+'" id="ayah-'+g+'" data-g="'+g+'">'+
    '<div class="ayah-top"><span class="ref-badge">'+esc(s[2])+' · '+a[0]+':'+a[1]+'</span>'+
    '<span class="juz-tag">Parah '+a[2]+' · Ayah '+(g+1)+' of 6,236</span>'+ayahActions(g)+'</div>'+
    '<p class="a-ar" lang="ar" dir="rtl">'+esc(a[3])+'</p>';
  if(state.showUr) h+='<p class="a-ur" lang="ur" dir="rtl"><span class="tr-label">اردو ترجمہ · فتح محمد جالندھری</span>'+esc(a[6])+'</p>';
  if(state.showEn) h+='<p class="a-en"><span class="tr-label">English · Saheeh International</span>'+esc(a[4])+'</p>';
  if(state.showHi) h+='<p class="a-hi" lang="hi"><span class="tr-label">हिन्दी · फ़ारूक़ ख़ान व अहमद</span>'+esc(a[5])+'</p>';
  return h+'</article>';
}

/* ================= views ================= */
function dailyGlobal(){
  var now=new Date(), start=new Date(now.getFullYear(),0,0);
  var day=Math.floor((now-start)/86400000);
  return byRef[DAILY_REFS[day%DAILY_REFS.length]];
}
function homeHTML(){
  var dg=dailyGlobal(), da=ayah(dg), ds=surah(da[0]);
  var last = state.lastRead==null?0:state.lastRead, la=ayah(last), ls=surah(la[0]);
  var pct=progressPct();
  var h='<header class="hero"><div class="hero-inner"><div class="hero-text">'+
    '<div class="bismillah" lang="ar" dir="rtl">'+BISMILLAH+'</div>'+
    '<h1 lang="ar" dir="rtl">القرآن الكريم</h1>'+
    '<div class="h-en">THE HOLY QURAN</div>'+
    '<p class="h-welcome">Assalamu Alaikum wa Rahmatullah. Welcome to AL QURAN — read the complete Holy Quran with Urdu, English and Hindi translation, beautiful recitation, search and bookmarks, Surah by Surah or Parah by Parah.</p>'+
    '<div class="orn-line"><span>۞</span></div>'+
    '</div>'+
    '<figure class="hero-photo"><div class="frame">'+
      '<img src="assets/images/hero-quran.jpg" alt="A black copy of the Holy Quran with an ornate gold-embossed cover, resting on a dark surface" width="488" height="868">'+
    '</div><figcaption><span class="ar-ui">كتاب الله</span> · The Book of Allah</figcaption></figure>'+
    '<div class="hero-stats">'+
      '<div class="hstat"><b>114</b><span>Surahs</span></div>'+
      '<div class="hstat"><b>30</b><span>Parahs</span></div>'+
      '<div class="hstat"><b>6,236</b><span>Ayahs</span></div>'+
      '<div class="hstat"><b>'+pct.toFixed(1)+'%</b><span>Read</span></div>'+
    '</div></div></header><div class="wrap">';

  h+='<div class="home-row">'+
    '<div class="card continue-card"><div class="k">Continue Reading</div>'+
      '<h3>'+esc(ls[2])+' <span class="ar-ui" style="color:var(--gold)">'+esc(ls[1])+'</span></h3>'+
      '<div class="ref">Surah '+la[0]+' · Ayah '+la[1]+' · Parah '+la[2]+(state.lastRead==null?' · Begin from Al-Faatiha':"")+'</div>'+
      '<p class="snippet" lang="ar" dir="rtl">'+esc(la[3])+'</p>'+
      '<div class="progress-track"><div class="progress-fill" style="width:'+Math.max(pct,pct>0?1.5:0)+'%"></div></div>'+
      '<div class="progress-meta"><span>'+state.read.size.toLocaleString()+' of 6,236 Ayahs read</span><span>'+completedParahs()+' / 30 Parahs complete</span></div>'+
      '<div style="margin-top:16px;display:flex;gap:10px;flex-wrap:wrap">'+
        '<button class="btn primary" data-action="continue">'+I.book+' Continue · '+la[0]+':'+la[1]+'</button>'+
        '<button class="btn" data-action="open-parah" data-n="'+la[2]+'">Open Parah '+la[2]+'</button>'+
      '</div></div>'+
    '<div class="card daily-card"><div class="k">Daily Ayah · آیتِ روز</div>'+
      '<p class="d-ar" lang="ar" dir="rtl">'+esc(da[3])+'</p>'+
      '<p class="d-ur" lang="ur" dir="rtl">'+esc(da[6])+'</p>'+
      '<p class="d-en">'+esc(da[4])+'</p>'+
      '<div class="d-ref">— Surah '+esc(ds[2])+' ('+da[0]+':'+da[1]+')</div>'+
      '<div class="daily-actions">'+
        '<button class="btn" data-action="play-single" data-g="'+dg+'">'+I.play+' Listen</button>'+
        '<button class="btn" data-action="open-ayah" data-g="'+dg+'">Read in context</button>'+
        '<button class="btn" data-action="bookmark" data-g="'+dg+'">'+I.bookmark+' '+(state.bookmarks.has(dg)?"Bookmarked":"Bookmark")+'</button>'+
      '</div></div></div>';

  h+='<div class="card reflect">'+
    '<figure class="reflect-photo"><img src="assets/images/reflect-quran.jpg" loading="lazy" '+
      'alt="An open copy of the Holy Quran, its page of Arabic script framed by an ornate pink and gold border" width="736" height="1308"></figure>'+
    '<div class="reflect-body"><div class="k">Read &amp; Reflect</div>'+
      '<div class="r-verse" lang="ar" dir="rtl">وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا</div>'+
      '<p>“And recite the Qur’an with measured recitation.” — Surah Al-Muzzammil (73:4). '+
      'Open any Surah or Parah below and the Book opens for you, with Urdu, English and Hindi meaning for every Ayah.</p>'+
      '<div class="r-btns">'+
        '<button class="btn primary" data-action="open-surah" data-n="1">'+I.book+' Start from Al-Faatiha</button>'+
        '<button class="btn" data-action="nav" data-view="parahs">Browse the 30 Parahs</button>'+
      '</div></div></div>';

  h+='<section><div class="sec-head"><div><h2>The 30 Parahs<span class="ar-ui">الأجزاء</span></h2>'+
     '<p>Read the Quran Juz by Juz, in the traditional thirty parts.</p></div>'+
     '<button class="btn" data-action="nav" data-view="parahs">All Parahs '+I.arrowR+'</button></div>'+
     '<div class="parah-grid">'+Array.from({length:30},function(_,i){return parahCard(i+1)}).join("")+'</div></section>';

  h+='<section><div class="sec-head"><div><h2>The 114 Surahs<span class="ar-ui">السور</span></h2>'+
     '<p>Every chapter of the Holy Quran, Makki and Madani.</p></div>'+
     '<button class="btn" data-action="nav" data-view="surahs">All Surahs '+I.arrowR+'</button></div>'+
     '<div class="filter-row"><label class="search-box">'+I.search+
       '<input id="homeSurahFilter" type="search" placeholder="Find a Surah — try Yaseen, Al-Kahf, 36…" value="'+esc(state.surahFilter)+'" aria-label="Filter Surahs"></label></div>'+
     '<div class="surah-grid" id="homeSurahGrid">'+surahGridHTML()+'</div></section>';

  return h+footerHTML()+'</div>';
}
function filteredSurahs(){
  var q=norm(state.surahFilter);
  return DB.surahs.filter(function(s){
    if(state.surahType==="makki"&&s[4]!=="Meccan")return false;
    if(state.surahType==="madani"&&s[4]!=="Medinan")return false;
    if(!q)return true;
    return norm(s[2]).indexOf(q)>-1||norm(s[3]).indexOf(q)>-1||norm(s[1]).indexOf(q)>-1||String(s[0])===q;
  });
}
function surahGridHTML(){
  var list=filteredSurahs();
  if(!list.length)return '<div class="card empty" style="grid-column:1/-1"><div class="e-ar">۞</div>No Surah matches “'+esc(state.surahFilter)+'”.</div>';
  return list.map(surahCard).join("");
}
function surahsHTML(){
  return '<div class="wrap"><section style="margin-top:34px">'+
   '<div class="sec-head"><div><h2>Surahs<span class="ar-ui">سور القرآن</span></h2>'+
   '<p>All 114 chapters of the Holy Quran. Tap a Surah to read it in full.</p></div></div>'+
   '<div class="filter-row"><label class="search-box">'+I.search+
     '<input id="surahFilter" type="search" placeholder="Search Surah name or number…" value="'+esc(state.surahFilter)+'" aria-label="Filter Surahs"></label>'+
     '<div class="seg" role="group" aria-label="Revelation type">'+
       ["all","makki","madani"].map(function(t){
         return '<button data-action="surah-type" data-t="'+t+'" class="'+(state.surahType===t?"on":"")+'">'+(t==="all"?"All":t==="makki"?"Makki":"Madani")+'</button>';
       }).join("")+'</div></div>'+
   '<div class="surah-grid" id="surahGrid">'+surahGridHTML()+'</div></section>'+footerHTML()+'</div>';
}
function parahsHTML(){
  return '<div class="wrap"><section style="margin-top:34px">'+
   '<div class="sec-head"><div><h2>Parahs (Juz)<span class="ar-ui">الأجزاء الثلاثون</span></h2>'+
   '<p>The Quran divided into thirty parts — one Parah a day completes a full reading in a month.</p></div></div>'+
   '<div class="parah-grid">'+Array.from({length:30},function(_,i){return parahCard(i+1)}).join("")+'</div>'+
   '</section>'+footerHTML()+'</div>';
}

/* ---------- reader ---------- */
function readerList(){
  var r=state.reader;
  if(r.mode==="surah"){var s=surahStart[r.id];return DB.ayahs.map(function(_,g){return g}).slice(s,s+surah(r.id)[5])}
  return juzAyahs[r.id].slice();
}
function readerHTML(){
  var r=state.reader, list=readerList();
  var head, prevBtn, nextBtn;
  if(r.mode==="surah"){
    var s=surah(r.id), firstJuz=ayah(list[0])[2], lastJuz=ayah(list[list.length-1])[2];
    head='<div class="reader-head"><div class="r-ar" lang="ar" dir="rtl">'+esc(s[1])+'</div>'+
      '<h2>'+s[0]+'. '+esc(s[2]).toUpperCase()+'</h2>'+
      '<div class="r-meta">'+esc(s[3])+' · '+revLabel(s[4])+' Surah · '+s[5]+' Ayahs · Parah '+
      (firstJuz===lastJuz?firstJuz:firstJuz+'–'+lastJuz)+'</div></div>';
    prevBtn=r.id>1?'<button class="btn" data-action="open-surah" data-n="'+(r.id-1)+'">'+I.arrowL+' '+esc(surah(r.id-1)[2])+'</button>':'<span></span>';
    nextBtn=r.id<114?'<button class="btn primary" data-action="open-surah" data-n="'+(r.id+1)+'">'+esc(surah(r.id+1)[2])+' '+I.arrowR+'</button>':'<span></span>';
  }else{
    var f=ayah(list[0]), l=ayah(list[list.length-1]);
    head='<div class="reader-head"><div class="r-ar" lang="ar" dir="rtl">الجزء '+r.id+' · '+esc(PARAH_NAMES[r.id-1][1])+'</div>'+
      '<h2>PARAH '+r.id+' — '+esc(PARAH_NAMES[r.id-1][0]).toUpperCase()+'</h2>'+
      '<div class="r-meta">'+esc(surah(f[0])[2])+' '+f[0]+':'+f[1]+' → '+esc(surah(l[0])[2])+' '+l[0]+':'+l[1]+' · '+list.length+' Ayahs</div></div>';
    prevBtn=r.id>1?'<button class="btn" data-action="open-parah" data-n="'+(r.id-1)+'">'+I.arrowL+' Parah '+(r.id-1)+'</button>':'<span></span>';
    nextBtn=r.id<30?'<button class="btn primary" data-action="open-parah" data-n="'+(r.id+1)+'">Parah '+(r.id+1)+' '+I.arrowR+'</button>':'<span></span>';
  }
  var tools='<div class="reader-tools">'+
    '<button class="btn gold" data-action="play-all">'+I.play+' Play all Ayahs</button>'+
    '<div class="tool-group"><span class="t-label">Translation</span>'+
      '<button class="chip ur-chip'+(state.showUr?" on":"")+'" data-action="toggle-ur" lang="ur">اردو</button>'+
      '<button class="chip'+(state.showEn?" on":"")+'" data-action="toggle-en">English</button>'+
      '<button class="chip'+(state.showHi?" on":"")+'" data-action="toggle-hi">हिन्दी</button></div>'+
    '<div class="tool-group"><span class="t-label">Arabic</span>'+
      '<button class="chip" data-action="ar-minus" aria-label="Decrease Arabic font size">A−</button>'+
      '<button class="chip" data-action="ar-plus" aria-label="Increase Arabic font size">A+</button></div>'+
    '<div class="tool-group"><span class="t-label">Text</span>'+
      '<button class="chip" data-action="tr-minus" aria-label="Decrease translation font size">A−</button>'+
      '<button class="chip" data-action="tr-plus" aria-label="Increase translation font size">A+</button></div>'+
    '<div class="tool-group"><span class="t-label">Qari</span>'+
      '<select class="qari" id="qariSel" aria-label="Choose reciter">'+
        QARIS.map(function(q){return '<option value="'+q[0]+'"'+(state.qari===q[0]?" selected":"")+'>'+esc(q[1])+'</option>'}).join("")+
      '</select></div>'+
    '<button class="chip" data-action="fullscreen">'+I.expand+' Full screen</button>'+
    (r.mode==="parah"?'<button class="chip" data-action="mark-parah">'+I.check+' Mark Parah read</button>':"")+
    '</div>';

  /* ensure focus is within rendered chunk */
  if(r.focus!=null){var fi=list.indexOf(r.focus);if(fi>=r.limit)r.limit=fi+30}
  var shown=list.slice(0,r.limit), body="", prevSurah=null, prevJuz=null;
  shown.forEach(function(g,i){
    var a=ayah(g);
    if(r.mode==="parah"&&a[0]!==prevSurah){
      var s=surah(a[0]);
      body+='<div class="surah-divider"><div class="sd-ar" lang="ar" dir="rtl">'+esc(s[1])+'</div>'+
        '<div class="sd-en">'+s[0]+'. '+esc(s[2])+' — '+esc(s[3])+'</div>'+
        '<div class="sd-meta">'+revLabel(s[4])+' · '+s[5]+' Ayahs</div></div>';
      if(a[1]===1&&a[0]!==1&&a[0]!==9)body+='<p class="bismillah-banner" lang="ar" dir="rtl">'+BISMILLAH+'</p>';
    }
    if(r.mode==="surah"){
      if(i===0&&r.id!==1&&r.id!==9)body+='<p class="bismillah-banner" lang="ar" dir="rtl">'+BISMILLAH+'</p>';
      if(prevJuz!==null&&a[2]!==prevJuz)body+='<div class="juz-marker"><span>۞ Parah '+a[2]+' begins ۞</span></div>';
    }
    body+=ayahHTML(g);
    prevSurah=a[0]; prevJuz=a[2];
  });
  var more = list.length>r.limit
    ? '<button class="btn primary load-more" data-action="load-more">Show more Ayahs ('+(list.length-r.limit)+' remaining)</button><div id="sentinel"></div>'
    : "";
  return '<div class="wrap">'+head+tools+'<div id="ayahList">'+body+'</div>'+more+
    '<div class="reader-nav">'+prevBtn+nextBtn+'</div>'+footerHTML()+'</div>';
}
var readObserver=null, loadObserver=null;
function afterReaderOpen(){
  var r=state.reader;
  if(r.focus!=null){
    var el=document.getElementById("ayah-"+r.focus);
    if(el){el.scrollIntoView({block:"start"});el.classList.add("flash");setTimeout(function(){el.classList.remove("flash")},2400)}
    state.lastRead=r.focus; markRead(r.focus);
  }else window.scrollTo({top:0});
  setupObservers();
}
function setupObservers(){
  if(readObserver)readObserver.disconnect();
  if(loadObserver)loadObserver.disconnect();
  if(state.view!=="reader")return;
  readObserver=new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(e.isIntersecting){
        var g=+e.target.dataset.g;
        markRead(g); state.lastRead=g;
      }
    });
  },{rootMargin:"-35% 0px -55% 0px"});
  document.querySelectorAll(".ayah").forEach(function(el){readObserver.observe(el)});
  var sent=document.getElementById("sentinel");
  if(sent){
    loadObserver=new IntersectionObserver(function(entries){
      if(entries[0].isIntersecting){state.reader.limit+=90;refreshReaderBody()}
    },{rootMargin:"600px"});
    loadObserver.observe(sent);
  }
}
function refreshReaderBody(){
  var y=window.scrollY;
  $("#view").innerHTML=readerHTML(); renderNav(); setupObservers();
  window.scrollTo({top:y});
  if(autoOn)autoY=y; /* Tarjuma etc. re-render — the slow movement carries on */
  updateFab();
  if(playingGlobal!=null)highlightPlaying(false);
  if(typeof listen!=="undefined"&&listen.active)highlightListenAyah(false);
}
function markRead(g){state.read.add(g)}

/* ---------- search ---------- */
function searchHTML(){
  return '<div class="wrap"><section style="margin-top:34px">'+
   '<div class="sec-head"><div><h2>Search the Quran<span class="ar-ui">ابحث في القرآن</span></h2>'+
   '<p>Search Surah names, an Ayah reference like 2:255, Arabic words, or the Urdu, English and Hindi translation.</p></div></div>'+
   '<label class="big-search">'+I.search+'<input id="searchInput" type="search" placeholder="Try: mercy · رحمت · الرحمن · दया · 36:58 · Al-Kahf" value="'+esc(state.searchQ)+'" aria-label="Search the Quran"></label>'+
   '<div class="hints">'+["mercy","رحمت","الرحمن","दया","2:255","patience","نور","Al-Kahf","forgiveness"].map(function(h){
      return '<button class="chip" data-action="hint" data-q="'+esc(h)+'">'+esc(h)+'</button>'}).join("")+'</div>'+
   '<div id="searchResults">'+searchResultsHTML()+'</div>'+
   '</section>'+footerHTML()+'</div>';
}
function searchResultsHTML(){
  var q=state.searchQ.trim();
  if(!q)return '<div class="card empty" style="margin-top:22px"><div class="e-ar">۞</div>Start typing to search all 6,236 Ayahs — Arabic, Urdu, English and Hindi.</div>';
  var refMatch=q.match(/^(\d{1,3})\s*[:.]\s*(\d{1,3})$/);
  var results=[], surahHits=[];
  if(refMatch){
    var g=byRef[+refMatch[1]+":"+ +refMatch[2]];
    if(g!=null)results=[g];
  }else{
    var nq=norm(q);
    surahHits=DB.surahs.filter(function(s){return norm(s[2]).indexOf(nq)>-1||norm(s[3]).indexOf(nq)>-1||norm(s[1]).indexOf(nq)>-1});
    var isAr=/[\u0600-\u06FF]/.test(q), isHi=/[\u0900-\u097F]/.test(q);
    for(var i=0;i<DB.ayahs.length&&results.length<400;i++){
      var a=DB.ayahs[i], hit=false;
      if(isAr)hit=stripAr(a[3]).indexOf(stripAr(q))>-1||stripAr(a[6]).indexOf(stripAr(q))>-1;
      else if(isHi)hit=a[5].indexOf(q)>-1;
      else hit=a[4].toLowerCase().indexOf(q.toLowerCase())>-1||a[5].indexOf(q)>-1;
      if(hit)results.push(i);
    }
  }
  if(!results.length&&!surahHits.length)
    return '<div class="card empty" style="margin-top:22px"><div class="e-ar">۞</div>No results for “'+esc(q)+'”. Try another word, or a reference like 2:255.</div>';
  var h="";
  if(surahHits.length)h+='<div class="surah-grid">'+surahHits.slice(0,12).map(surahCard).join("")+'</div>';
  if(results.length){
    h+='<p style="color:var(--ink2);margin:24px 0 2px">'+(results.length>=400?"400+":results.length)+' Ayah result'+(results.length===1?"":"s")+(results.length>60?" — showing first 60":"")+'</p>';
    h+=results.slice(0,60).map(function(g){
      var a=ayah(g), s=surah(a[0]);
      return '<button class="result" data-action="open-ayah" data-g="'+g+'">'+
        '<span class="result-head"><span class="ref-badge">'+esc(s[2])+' · '+a[0]+':'+a[1]+'</span>'+
        '<span class="juz-tag" style="color:var(--ink2);font-size:.82rem">Parah '+a[2]+'</span></span>'+
        '<span class="r-ar" lang="ar" dir="rtl" style="display:block">'+esc(a[3])+'</span>'+
        '<span class="r-ur" lang="ur" dir="rtl">'+esc(a[6])+'</span>'+
        '<span class="r-tr" style="display:block">'+esc(a[4])+'</span></button>';
    }).join("");
  }
  return h;
}

/* ---------- bookmarks ---------- */
function bookmarksHTML(){
  var list=Array.from(state.bookmarks).sort(function(a,b){return a-b});
  var body;
  if(!list.length){
    body='<div class="card empty"><div class="e-ar">۞</div>No bookmarks yet.<br>Tap the bookmark icon on any Ayah while reading and it will be kept here.</div>';
  }else{
    body=list.map(function(g){
      var a=ayah(g), s=surah(a[0]);
      return '<div class="result" style="cursor:default"><div class="result-head">'+
        '<span class="ref-badge">'+esc(s[2])+' · '+a[0]+':'+a[1]+'</span>'+
        '<span style="color:var(--ink2);font-size:.82rem">Parah '+a[2]+'</span>'+
        '<span class="ayah-actions">'+
          '<button class="icon-btn" data-action="play-single" data-g="'+g+'" aria-label="Play">'+I.play+'</button>'+
          '<button class="icon-btn" data-action="copy" data-g="'+g+'" aria-label="Copy">'+I.copy+'</button>'+
          '<button class="icon-btn on" data-action="bookmark" data-g="'+g+'" aria-label="Remove bookmark">'+I.bookmark+'</button>'+
        '</span></div>'+
        '<p class="r-ar" lang="ar" dir="rtl">'+esc(a[3])+'</p>'+
        '<p class="r-ur" lang="ur" dir="rtl">'+esc(a[6])+'</p>'+
        '<p class="r-tr">'+esc(a[4])+'</p>'+
        '<button class="btn" data-action="open-ayah" data-g="'+g+'" style="margin-top:10px">'+I.book+' Read in context</button></div>';
    }).join("");
  }
  return '<div class="wrap"><section style="margin-top:34px">'+
   '<div class="sec-head"><div><h2>Bookmarks<span class="ar-ui">المفضلة</span></h2>'+
   '<p>'+list.length+' saved Ayah'+(list.length===1?"":"s")+' · kept for this session — export to keep them for later.</p></div>'+
   '<div class="bm-actions">'+
     '<button class="btn" data-action="export-bm" '+(list.length?"":"disabled")+'>'+I.download+' Export</button>'+
     '<button class="btn" data-action="import-bm">'+I.upload+' Import</button>'+
     '<input type="file" id="bmFile" accept="application/json" hidden>'+
   '</div></div>'+body+'</section>'+footerHTML()+'</div>';
}

/* ================= render ================= */
function render(){
  if(!DB)return;
  var v=$("#view");
  if(state.view==="home")v.innerHTML=homeHTML();
  else if(state.view==="surahs")v.innerHTML=surahsHTML();
  else if(state.view==="parahs")v.innerHTML=parahsHTML();
  else if(state.view==="reader")v.innerHTML=readerHTML();
  else if(state.view==="search")v.innerHTML=searchHTML();
  else if(state.view==="bookmarks")v.innerHTML=bookmarksHTML();
  renderNav();
  bindInputs();
  if(state.view==="reader")setupObservers();
  else pauseAutoScroll();
  updateFab();
}
function bindInputs(){
  var hf=$("#homeSurahFilter"), sf=$("#surahFilter"), si=$("#searchInput"), qs=$("#qariSel"), bf=$("#bmFile");
  function filterHandler(input,gridId){
    if(!input)return;
    input.addEventListener("input",function(){
      state.surahFilter=input.value;
      var grid=document.getElementById(gridId);
      if(grid)grid.innerHTML=surahGridHTML();
    });
  }
  filterHandler(hf,"homeSurahGrid"); filterHandler(sf,"surahGrid");
  if(si){
    var t;
    function runSearch(){
      clearTimeout(t);
      t=setTimeout(function(){state.searchQ=si.value;var r=$("#searchResults");if(r)r.innerHTML=searchResultsHTML()},140);
    }
    si.addEventListener("input",runSearch);
    si.addEventListener("change",runSearch);
    si.addEventListener("search",runSearch);
    si.addEventListener("keyup",runSearch);
  }
  if(qs)qs.addEventListener("change",function(){
    state.qari=qs.value;
    toast("Reciter: "+qs.options[qs.selectedIndex].text);
    if(playingGlobal!=null&&!audio.paused)playGlobal(playingGlobal,true);
  });
  if(bf)bf.addEventListener("change",function(){
    var f=bf.files[0]; if(!f)return;
    f.text().then(function(txt){
      try{
        var data=JSON.parse(txt), refs=Array.isArray(data)?data:data.bookmarks;
        var added=0;
        (refs||[]).forEach(function(r){var g=byRef[r];if(g!=null){state.bookmarks.add(g);added++}});
        toast(added?("Imported "+added+" bookmark"+(added===1?"":"s")):"No valid bookmarks in that file");
        render();
      }catch(e){toast("That file could not be read")}
    });
  });
}

/* ================= audio =================
   One tap plays the whole Surah or Parah: the queue holds every remaining
   Ayah and advances on its own, Ayah after Ayah, until the reader presses
   pause/stop or the Surah/Parah finishes. The next Ayah is preloaded while
   the current one plays so there is no gap or stop between Ayahs. */
var preloadAudio=new Audio(); preloadAudio.preload="auto";
var audioRetryFor=null;
function audioURL(g,br){return "https://cdn.islamic.network/quran/audio/"+(br||128)+"/"+state.qari+"/"+(g+1)+".mp3"}
function setQueue(list,startG){
  stopListening(); /* the microphone must not listen to the Qari */
  queue=list; qPos=list.indexOf(startG);
  if(qPos<0){queue=[startG];qPos=0}
  playGlobal(queue[qPos]);
  if(state.view==="reader"&&!autoOn)startAutoScroll(0); /* page moves with the voice */
}
function ensureAyahRendered(g){
  if(state.view!=="reader")return;
  var list=readerList(), idx=list.indexOf(g);
  if(idx>-1&&idx>=state.reader.limit-3&&state.reader.limit<list.length){
    state.reader.limit=Math.min(list.length,idx+90);
    refreshReaderBody();
  }
}
function playGlobal(g,keepPos){
  playingGlobal=g;
  ensureAyahRendered(g);
  var a=ayah(g), s=surah(a[0]);
  audio.src=audioURL(g);
  audio.play().catch(function(){toast("Audio could not start — check your connection and tap play again")});
  if(qPos>-1&&qPos<queue.length-1)preloadAudio.src=audioURL(queue[qPos+1]);
  $("#pTitle").textContent="Surah "+s[2]+" · Ayah "+a[0]+":"+a[1];
  $("#pSub").textContent=QARIS.filter(function(q){return q[0]===state.qari})[0][1]+" · Parah "+a[2]+
    (queue.length>1?" · "+(qPos+1)+" of "+queue.length+" — playing continuously":"");
  $("#player").classList.add("show");
  markRead(g); state.lastRead=g;
  highlightPlaying(true); updatePlayerBtn();
}
function highlightPlaying(scroll){
  document.querySelectorAll(".ayah.playing").forEach(function(el){el.classList.remove("playing")});
  if(playingGlobal==null)return;
  var el=document.getElementById("ayah-"+playingGlobal);
  if(el){
    el.classList.add("playing");
    /* with auto-scroll on, the page glides to the Ayah by itself (autoTick);
       only jump when the reader has paused the drift */
    if(scroll&&!autoOn)el.scrollIntoView({block:"center",behavior:"smooth"});
  }
  document.querySelectorAll('[data-action="play-ayah"]').forEach(function(b){
    b.innerHTML=(+b.dataset.g===playingGlobal&&!audio.paused)?I.pause:I.play;
  });
}
function updatePlayerBtn(){
  var btn=document.querySelector('[data-action="p-toggle"]');
  if(btn)btn.innerHTML=audio.paused?I.play:I.pause;
}
audio.addEventListener("ended",function(){
  audioRetryFor=null;
  if(qPos<queue.length-1){qPos++;playGlobal(queue[qPos])} /* next Ayah, no stopping */
  else{playingGlobal=null;highlightPlaying(false);updatePlayerBtn();toast("Recitation complete. صدق الله العظيم")}
});
audio.addEventListener("error",function(){
  if(!audio.src||playingGlobal==null)return;
  var g=playingGlobal;
  if(audioRetryFor!==g){
    audioRetryFor=g; /* one retry, then move on — never halt the recitation */
    setTimeout(function(){
      if(playingGlobal===g&&audio.paused){audio.src=audioURL(g)+"?retry=1";audio.play().catch(function(){})}
    },500);
  }else if(qPos<queue.length-1){
    audioRetryFor=null; qPos++;
    toast("One Ayah could not load — continuing with the next");
    playGlobal(queue[qPos]);
  }else toast("This recitation could not be loaded — try another Qari");
});
audio.addEventListener("timeupdate",function(){
  $("#pCur").textContent=fmtTime(audio.currentTime);
  $("#pDur").textContent=fmtTime(audio.duration);
  if(audio.duration)$("#pSeek").value=Math.round(audio.currentTime/audio.duration*1000);
});
audio.addEventListener("play",function(){updatePlayerBtn();highlightPlaying(false)});
audio.addEventListener("pause",function(){updatePlayerBtn();highlightPlaying(false)});
$("#pSeek").addEventListener("input",function(e){
  if(audio.duration)audio.currentTime=e.target.value/1000*audio.duration;
});
document.querySelector('[data-action="p-prev"]').innerHTML=I.prev;
document.querySelector('[data-action="p-next"]').innerHTML=I.next;
document.querySelector('[data-action="p-toggle"]').innerHTML=I.play;
document.querySelector('[data-action="p-close"]').innerHTML=I.x;

/* ================= Listening mode =================
   NORMAL, simple word checking. The microphone stays ON the whole time;
   there is no button to tap and no loop to get stuck in. Each word the
   reader says is checked against the next expected word:
   - correct word -> move ahead. If that word had a mistake flagged, the
     mistake clears at once, the light turns GREEN and reading continues.
     A correctly re-read word is ALWAYS accepted.
   - wrong word   -> red light, beep-beep, written mistake, and Qari
     Sahab recites only that word/part, then stops by himself. The reader
     just reads it correctly and moves ahead. Wrong again: he recites it
     again.
   - skipped word -> flagged the same way; reading that word later (even
     after moving on) clears it too.
   Re-reading a few words back, or restarting the Ayah, is never flagged.
   This is word checking, not a teacher: exact Tajweed/makhraj cannot be
   judged from speech recognition, so rule names are a best-effort hint
   only (see tajweedHint). */
var listen={active:false,panelOpen:false,rec:null,makeRec:null,
  expected:[],ptr:0,startPtr:0,currentG:null,restartG:null,
  heardRaw:[],interimRaw:"",interimTokens:[],interimCommitted:0,committedList:[],
  dedupe:[],interimTimer:null,restartTimer:null,
  mistakeLog:[],openByIdx:{},correctedIdx:{},batchSeq:0,lastMistake:null,lastSpan:null,
  prefixPhrases:[],prefixCands:null,backPtr:-1,splitPending:null,splitTimer:null,
  holdUntil:0,corrAudio:null,corrToken:0,corrUnlocked:false,lastQariAt:0,
  micStarted:false,heardAnything:false,errorStreak:0,finished:false,
  startWatchdog:null,quietWatchdog:null,lastBeepAt:0,alertTimer:null,correctTimer:null};
var MUQATTAAT={
  "الم":["الف","لام","ميم"],"المص":["الف","لام","ميم","صاد"],"الر":["الف","لام","را"],
  "المر":["الف","لام","ميم","را"],"كهيعص":["كاف","ها","يا","عين","صاد"],"طه":["طا","ها"],
  "طسم":["طا","سين","ميم"],"طس":["طا","سين"],"يس":["يا","سين"],"ص":["صاد"],
  "حم":["حا","ميم"],"عسق":["عين","سين","قاف"],"ق":["قاف"],"ن":["نون"]
};
var UTHMANI_SPELLING={"ذالك":"ذلك","هاذا":"هذا","هاذه":"هذه","هاولاء":"هولاء",
  "الرحمان":"الرحمن","الاه":"اله","لاكن":"لكن","اولائك":"اوليك","الائك":"اليك"};
function arNormWord(w){
  /* the Uthmani dagger alef is a long "aa" the recogniser writes out in
     full (مَٰلِك -> مالك), so keep it as an alef instead of dropping it */
  var n=stripAr(String(w).replace(/\u0670/g,"ا"))
    .replace(/[ۖۗۘۙۚۛۜ۝۞ۣ۟۠ۡۢۤۥۦۧۨ۩۪ۭ۫۬﴿﴾()«».,;:!?؟،؛"']/g,"")
    .trim();
  return UTHMANI_SPELLING[n]||n;
}
function arTokens(text){
  return String(text).split(/\s+/).map(arNormWord).filter(function(w){return w.length>0});
}
function editDist(a,b){
  var m=a.length,n=b.length,i,j,prev=[],cur=[];
  for(j=0;j<=n;j++)prev[j]=j;
  for(i=1;i<=m;i++){cur[0]=i;
    for(j=1;j<=n;j++)cur[j]=Math.min(prev[j]+1,cur[j-1]+1,prev[j-1]+(a[i-1]===b[j-1]?0:1));
    var t=prev;prev=cur;cur=t;
  }
  return prev[n];
}
function wordVariants(w){
  var v=[w];
  if(w.indexOf("ال")===0&&w.length>3)v.push(w.slice(2));
  if(/^[وفبل]/.test(w)&&w.length>3)v.push(w.slice(1));
  if(/^[وف]ال/.test(w)&&w.length>4)v.push(w.slice(3));
  return v;
}
function matchWord(heard,expected){
  if(!heard||!expected)return false;
  var hv=wordVariants(heard),ev=wordVariants(expected),i,j;
  for(i=0;i<hv.length;i++)for(j=0;j<ev.length;j++){
    var h=hv[i],e=ev[j];
    if(h===e)return true;
    if(Math.min(h.length,e.length)>=4&&Math.abs(h.length-e.length)<=2&&
       (h.indexOf(e)===0||e.indexOf(h)===0))return true;
    var d=editDist(h,e),mx=Math.max(h.length,e.length);
    /* one-letter recogniser spellings count as the same word (باسم for بسم,
       ملك for مالك) so a correctly re-read word is accepted at once */
    if(mx>=4&&d<=1)return true;
    if(mx>=8&&d<=2)return true;
  }
  return false;
}
function buildExpected(list){
  var out=[];
  list.forEach(function(g){
    var words=ayah(g)[3].split(/\s+/).filter(function(w){return arNormWord(w).length>0});
    words.forEach(function(orig,wi){
      var norm=arNormWord(orig);
      var spoken=(wi===0&&MUQATTAAT[norm])?MUQATTAAT[norm]:[norm];
      spoken.forEach(function(sw){
        out.push({w:sw,orig:orig,g:g,wordIdx:wi,wordCount:words.length});
      });
    });
  });
  return out;
}
function firstTokenOf(g){
  for(var i=0;i<listen.expected.length;i++)if(listen.expected[i].g===g)return i;
  return 0;
}
function visibleStartAyah(list){
  var els=document.querySelectorAll(".ayah"),i;
  for(i=0;i<els.length;i++){
    if(els[i].getBoundingClientRect().bottom>window.innerHeight*0.45)return +els[i].dataset.g;
  }
  return list[0];
}
function tajweedHint(exp,next){
  if(!exp)return "";
  var orig=exp.orig||"";
  if(/[نم][\u064B-\u0650]*ّ/.test(orig))
    return "Possible Tajweed point: Ghunna — hold the nasal sound on the doubled Noon/Meem.";
  /* Noon sakinah (a Noon with no vowel on it) or Tanween, and the letter
     that follows it — inside the word (يُنفِقُون) or in the next word. */
  var m=orig.match(/ن(?![\u064B-\u0651])|[ًٌٍ]/);
  if(m){
    var rest=orig.slice(m.index+m[0].length)
      .replace(/[\u064B-\u065F\u0670\u0640ۖۗۘۙۚۛۜ۝۞ۣ۟۠ۡۢۤۥۦۧۨ۩۪ۭ۫۬]/g,"");
    var first=rest.charAt(0);
    if(/^[ىا]$/.test(rest))first=""; /* tanween written before a silent ى/ا: rule is with the next word */
    if(!first&&next&&arNormWord(next.orig).indexOf("ال")!==0)
      first=(next.orig||"").replace(/[\u064B-\u065F\u0670\u0640]/g,"").charAt(0);
    if(first==="ٱ"||first==="إ"||first==="أ"||first==="آ")first="ا";
    if(first&&"تثجدذزسشصضطظفقك".indexOf(first)>-1)
      return "Possible Tajweed point: Ikhfa — hide the Noon sound before the next letter.";
    if(first&&"يرملون".indexOf(first)>-1)
      return "Possible Tajweed point: Idgham"+("ينمو".indexOf(first)>-1?" with Ghunna":"")+" — merge the Noon into the next letter.";
    if(first==="ب")return "Possible Tajweed point: Iqlab — the Noon turns towards a Meem sound.";
    if(first&&"ءهعحغخ".indexOf(first)>-1)
      return "Possible Tajweed point: Izhar — pronounce the Noon clearly from the throat.";
  }
  return "";
}
var beepCtx=null;
function initBeep(){
  try{
    var AC=window.AudioContext||window.webkitAudioContext;
    if(!AC)return;
    if(!beepCtx)beepCtx=new AC();
    if(beepCtx.state==="suspended")beepCtx.resume();
  }catch(e){}
}
function beepBeep(){
  try{
    initBeep();
    if(!beepCtx)return;
    [0,0.22].forEach(function(off){
      var o=beepCtx.createOscillator(),gn=beepCtx.createGain(),t=beepCtx.currentTime+off;
      o.type="sine";o.frequency.value=880;
      gn.gain.setValueAtTime(0.0001,t);
      gn.gain.exponentialRampToValueAtTime(0.22,t+0.02);
      gn.gain.exponentialRampToValueAtTime(0.0001,t+0.16);
      o.connect(gn);gn.connect(beepCtx.destination);
      o.start(t);o.stop(t+0.18);
    });
  }catch(e){}
}
function speakFeedback(parts,done){
  if(!window.speechSynthesis){if(done)done();return}
  try{
    window.speechSynthesis.cancel();
    var remaining=parts.length,finished=false;
    function fin(){if(!finished){finished=true;if(done)done()}}
    if(!remaining){fin();return}
    parts.forEach(function(p){
      var u=new SpeechSynthesisUtterance(p.text);
      u.lang=p.lang;u.rate=p.rate||0.95;
      u.onend=u.onerror=function(){if(--remaining<=0)fin()};
      window.speechSynthesis.speak(u);
    });
    setTimeout(fin,9000); /* never leave the microphone suspended */
  }catch(e){if(done)done()}
}
function resumeRecognition(){
  if(!listen.active||listen.finished)return;
  clearTimeout(listen.restartTimer);
  listen.restartTimer=setTimeout(function(){
    if(!listen.active||listen.finished||!listen.rec)return;
    try{listen.rec.start()}catch(e){
      /* previous session not fully ended yet — try once more, then fresh */
      listen.restartTimer=setTimeout(function(){
        if(!listen.active||listen.finished)return;
        try{listen.rec.start()}catch(e2){
          if(listen.makeRec){
            listen.rec=listen.makeRec();
            try{listen.rec.start()}catch(e3){}
          }
        }
      },650);
    }
  },250);
}
/* ---------- the word checker ----------
   One pointer walks the expected words. Every heard word is judged once,
   in order, against that pointer — no re-alignment of the whole history,
   so a correct word can never be lost or eaten by earlier state. */
var batchFlags=[],batchCleared=[],batchEvent=0,lastFlagEvent=0,lastClearEvent=0;
function resetPrefix(){
  var phrases=[["اعوذ","بالله","من","الشيطان","الرجيم"]];
  var bismillah=["بسم","الله","الرحمن","الرحيم"],isText=true;
  for(var b=0;b<4;b++){
    var t=listen.expected[listen.startPtr+b];
    if(!t||!matchWord(t.w,bismillah[b]))isText=false;
  }
  if(!isText)phrases.push(bismillah);
  listen.prefixPhrases=phrases;listen.prefixCands=null;
}
/* Opening words (A'udhu… / Bismillah) said before an Ayah are swallowed,
   not flagged as mistakes. Returns true if the token was swallowed. */
function swallowPrefix(h){
  var exp=listen.expected[listen.ptr];
  if(listen.prefixCands){
    var next=listen.prefixCands.filter(function(c){return matchWord(h,c.phrase[c.pos])});
    if(next.length){
      listen.prefixCands=next.map(function(c){return{phrase:c.phrase,pos:c.pos+1}})
        .filter(function(c){return c.pos<c.phrase.length});
      if(!listen.prefixCands.length)listen.prefixCands=null;
      return true;
    }
    listen.prefixCands=null; /* not the opening phrase after all */
    return false;
  }
  if(!exp||exp.wordIdx!==0||listen.backPtr>-1)return false;
  if(matchWord(h,exp.w))return false; /* reading the text itself */
  var starts=listen.prefixPhrases.filter(function(p){return matchWord(h,p[0])});
  if(starts.length){
    listen.prefixCands=starts.map(function(p){return{phrase:p,pos:1}});
    return true;
  }
  return false;
}
function flagMistake(type,idx,heard){
  var entry=listen.openByIdx[idx];
  if(entry){entry.heard=heard;entry.type=type}
  else{
    entry={type:type,exp:listen.expected[idx],expIdx:idx,heard:heard,
      corrected:false,batch:listen.batchSeq};
    listen.mistakeLog.push(entry);
    listen.openByIdx[idx]=entry;
  }
  if(batchFlags.indexOf(entry)===-1)batchFlags.push(entry);
  lastFlagEvent=++batchEvent;
  listen.lastMistake=entry;
}
function clearMistake(entry){
  if(!entry||entry.corrected)return;
  entry.corrected=true;
  listen.correctedIdx[entry.expIdx]=true;
  delete listen.openByIdx[entry.expIdx];
  if(batchCleared.indexOf(entry)===-1)batchCleared.push(entry);
  lastClearEvent=++batchEvent;
}
/* Move the pointer forward. Any flagged word the pointer passes because
   it was now read correctly clears at once — except a word flagged as
   skipped in this same breath, which stays open until it is read. */
function advanceTo(newPtr){
  var oldPtr=listen.ptr;
  listen.ptr=newPtr;
  Object.keys(listen.openByIdx).forEach(function(k){
    var e=listen.openByIdx[k];
    if(e.expIdx>=oldPtr&&e.expIdx<newPtr&&
       (e.type!=="skipped"||e.batch<listen.batchSeq))clearMistake(e);
  });
}
function processToken(h,noSplit){
  if(!h||listen.finished)return;
  if(h==="امين"||h==="صدق")return; /* Ameen / Sadaqallah are not mistakes */
  if(swallowPrefix(h))return;
  var exp=listen.expected[listen.ptr];
  if(!exp)return;
  /* Re-reading words already passed: follow along silently, clearing any
     flagged word that is now read correctly. */
  if(listen.backPtr>-1){
    if(matchWord(h,exp.w)){listen.backPtr=-1;advanceTo(listen.ptr+1);return}
    var bt=listen.expected[listen.backPtr];
    if(bt&&listen.backPtr<listen.ptr&&matchWord(h,bt.w)){
      clearMistake(listen.openByIdx[listen.backPtr]);
      listen.backPtr++;
      if(listen.backPtr>=listen.ptr)listen.backPtr=-1;
      return;
    }
    listen.backPtr=-1; /* judge this word normally below */
  }
  /* the correct word — always accepted, always moves ahead */
  if(matchWord(h,exp.w)){advanceTo(listen.ptr+1);return}
  var n1=listen.expected[listen.ptr+1],n2=listen.expected[listen.ptr+2];
  if(n1&&matchWord(h,exp.w+n1.w)){advanceTo(listen.ptr+2);return} /* two words heard as one */
  if(n1&&matchWord(h,n1.w)){flagMistake("skipped",listen.ptr,h);advanceTo(listen.ptr+2);return}
  if(n2&&matchWord(h,n2.w)){
    flagMistake("skipped",listen.ptr,h);
    flagMistake("skipped",listen.ptr+1,h);
    advanceTo(listen.ptr+3);return;
  }
  /* a flagged word read correctly, even a little behind the pointer:
     the mistake clears and the light turns green */
  var openIdx=Object.keys(listen.openByIdx);
  for(var i=0;i<openIdx.length;i++){
    var idx=+openIdx[i];
    if(matchWord(h,listen.expected[idx].w)){
      clearMistake(listen.openByIdx[idx]);
      if(idx<listen.ptr)listen.backPtr=idx+1; /* may re-read forward from there */
      return;
    }
  }
  /* restarting this Ayah from its first word, or repeating recent words */
  var ayahStart=firstTokenOf(exp.g);
  if(listen.ptr>ayahStart&&matchWord(h,listen.expected[ayahStart].w)){
    clearMistake(listen.openByIdx[ayahStart]);
    listen.backPtr=ayahStart+1;
    return;
  }
  for(var k=listen.ptr-1;k>=Math.max(ayahStart,listen.ptr-4);k--){
    if(matchWord(h,listen.expected[k].w)){listen.backPtr=k+1;return}
  }
  /* first half of a word the recogniser split — wait for the second half */
  if(!noSplit&&h.length>=2&&exp.w.length>h.length&&exp.w.indexOf(h)===0){
    listen.splitPending=h;
    clearTimeout(listen.splitTimer);
    listen.splitTimer=setTimeout(flushSplit,1500);
    return;
  }
  flagMistake("wrong",listen.ptr,h); /* pointer stays: re-read it correctly */
}
function beginBatch(){
  listen.batchSeq++;
  batchFlags=[];batchCleared=[];batchEvent=0;lastFlagEvent=0;lastClearEvent=0;
  return listen.currentG;
}
function feedTokens(tokens){
  if(!listen.active||listen.finished||!tokens.length)return;
  if(Date.now()<listen.holdUntil)return; /* Qari is reciting — that is his voice, not the reader's */
  var prevG=beginBatch();
  tokens.forEach(function(h){
    if(listen.splitPending){
      var first=listen.splitPending,exp=listen.expected[listen.ptr];
      listen.splitPending=null;clearTimeout(listen.splitTimer);
      if(exp&&matchWord(first+h,exp.w)){advanceTo(listen.ptr+1);return}
      processToken(first,true);
    }
    processToken(h,false);
  });
  afterBatch(prevG);
}
function flushSplit(){
  if(!listen.splitPending||!listen.active)return;
  var h=listen.splitPending;listen.splitPending=null;
  var prevG=beginBatch();
  processToken(h,true);
  afterBatch(prevG);
}
function afterBatch(prevG){
  renderMistakeLog();
  var tok=listen.expected[Math.min(listen.ptr,listen.expected.length-1)];
  listen.currentG=tok?tok.g:prevG;
  listen.restartG=listen.currentG;
  if(batchFlags.length&&lastFlagEvent>lastClearEvent)showMistake(batchFlags);
  else if(batchCleared.length)showCorrected(batchCleared);
  if(listen.ptr>=listen.expected.length){finishListening();return}
  if(prevG!=null&&listen.currentG!==prevG){
    markRead(prevG);state.lastRead=listen.currentG;
    highlightListenAyah(true); /* page moves down to the next Ayah itself */
    if(!batchFlags.length)
      updateListenPanel("Ayah "+refOf(prevG)+" complete. Continue with Ayah "+
        refOf(listen.currentG)+" — microphone ON, keep reading…");
    else updateListenPanel(null);
  }else{
    highlightListenAyah(false);
    /* a very long Ayah: glide down gently as the words progress */
    var el=document.getElementById("ayah-"+listen.currentG);
    if(el&&tok&&el.offsetHeight>window.innerHeight*0.95){
      var frac=tok.wordCount?tok.wordIdx/tok.wordCount:0;
      var target=el.getBoundingClientRect().top+window.scrollY-90+
                 frac*Math.max(0,el.offsetHeight-window.innerHeight*0.6);
      if(target>window.scrollY+50)window.scrollTo({top:target,behavior:"smooth"});
    }
    updateListenPanel(null);
  }
}
function finishListening(){
  listen.finished=true;
  cancelCorrection();
  var total=listen.mistakeLog.length;
  var open=Object.keys(listen.openByIdx).length;
  updateListenPanel("MashaAllah — you finished "+
    (state.reader.mode==="parah"?"Parah "+state.reader.id:"Surah "+surah(state.reader.id)[2])+
    (total?" with "+total+" mistake"+(total===1?"":"s")+" flagged"+
      (open?" ("+open+" not corrected)":" — all corrected ✓")
     :" without a flagged mistake")+
    ". صدق الله العظيم");
  if(listen.rec){try{listen.rec.stop()}catch(e){}}
  speakFeedback([{text:"MashaAllah, you have finished. Well done.",lang:"en-US"}],
    function(){stopListening(true)});
}
/* ---------- mistake feedback ---------- */
function mistakeText(m){
  var a=ayah(m.exp.g),ref=a[0]+":"+a[1];
  if(m.type==="skipped")return{ref:ref,label:"Skipped word",
    html:"Ayah "+ref+" — <strong>skipped word</strong>. Correct word: "+
      '<span class="m-ar" lang="ar" dir="rtl">'+esc(m.exp.orig)+"</span>"+
      ' · You said: <span class="m-heard" lang="ar" dir="rtl">'+esc(m.heard)+"</span>"};
  if(m.type==="extra")return{ref:ref,label:"Extra word",
    html:"Ayah "+ref+" — <strong>extra word</strong>. You said: "+
      '<span class="m-heard" lang="ar" dir="rtl">'+esc(m.heard)+"</span>"+
      ' · Next correct word: <span class="m-ar" lang="ar" dir="rtl">'+esc(m.exp.orig)+"</span>"};
  return{ref:ref,label:"Wrong word",
    html:"Ayah "+ref+" — <strong>wrong word</strong>. Correct word: "+
      '<span class="m-ar" lang="ar" dir="rtl">'+esc(m.exp.orig)+"</span>"+
      ' · You said: <span class="m-heard" lang="ar" dir="rtl">'+esc(m.heard)+"</span>"};
}
function renderMistakeLog(){
  var wrap=document.getElementById("lpMistakesWrap");
  var list=document.getElementById("lpMistakes");
  var fixed=listen.mistakeLog.filter(function(m){return m.corrected}).length;
  var open=listen.mistakeLog.length-fixed;
  document.getElementById("lpMistakesTitle").textContent=
    "Mistakes ("+open+")"+(fixed?" · "+fixed+" corrected ✓":"");
  wrap.hidden=listen.mistakeLog.length===0;
  list.innerHTML=listen.mistakeLog.map(function(m,i){
    return '<li'+(m.corrected?' class="corrected"':"")+"><strong>"+(i+1)+".</strong> "+
      mistakeText(m).html+(m.corrected?" — <strong>✓ corrected</strong>":"")+"</li>";
  }).join("");
  list.scrollTop=list.scrollHeight; /* newest mistake stays visible */
}
function showMistake(flags){
  var m=flags[flags.length-1],a=ayah(m.exp.g);
  var hint=tajweedHint(m.exp,listen.expected[m.expIdx+1]);
  var wrap=document.getElementById("listenWrap");
  wrap.classList.remove("correct");
  wrap.classList.remove("alert");void wrap.offsetWidth;wrap.classList.add("alert");
  clearTimeout(listen.alertTimer);
  listen.alertTimer=setTimeout(function(){wrap.classList.remove("alert")},2800);
  var card=document.getElementById("ayah-"+m.exp.g);
  if(card){card.classList.add("mistake-flash");
    setTimeout(function(){card.classList.remove("mistake-flash")},2800)}
  var box=document.getElementById("lpMistake");
  box.classList.remove("correct");
  box.innerHTML="<strong>🔴 Mistake!</strong> "+mistakeText(m).html+
    "<br>Correct word — say this:"+
    '<span class="m-correct-big" lang="ar" dir="rtl">'+esc(m.exp.orig)+"</span>"+
    (hint?esc(hint)+"<br>":"")+
    "Qari Sahab will recite it now — listen, then read it correctly. "+
    "The light turns <strong>green</strong>, the mistake clears and reading "+
    "moves ahead. Microphone stays ON — just read.";
  box.classList.add("show");
  var now=Date.now();
  if(now-listen.lastBeepAt>650){listen.lastBeepAt=now;beepBeep()}
  playCorrection(flags); /* Qari recites only the misread part, then stops */
}
function showCorrected(cleared){
  var m=cleared[cleared.length-1],a=ayah(m.exp.g);
  cancelCorrection(); /* Qari stops; the replay box goes away */
  var wrap=document.getElementById("listenWrap");
  wrap.classList.remove("alert");wrap.classList.add("correct");
  clearTimeout(listen.alertTimer);clearTimeout(listen.correctTimer);
  listen.correctTimer=setTimeout(function(){wrap.classList.remove("correct")},3200);
  var box=document.getElementById("lpMistake");
  box.classList.add("show","correct");
  box.innerHTML="<strong>✓ Correct now!</strong> Ayah "+a[0]+":"+a[1]+
    " — you read it right:"+
    '<span class="m-correct-big" lang="ar" dir="rtl">'+esc(m.exp.orig)+"</span>"+
    (listen.ptr<listen.expected.length
      ?"Well done — keep reading. Microphone is ON."
      :"That was the last Ayah here. صدق الله العظيم");
}
/* ---------- Qari recites the misread part ----------
   On a mistake the Qari's recitation turns on by itself, plays ONLY the
   misread word/part and stops by itself. The microphone stays on; words
   heard while he is actually reciting are ignored (that is his voice),
   and the moment he stops the reader just reads the word correctly.
   Exact word timings come from the Quran.com segments API for the Qaris
   it covers; for the others the segment is estimated from word lengths
   inside the Ayah audio. If the voice cannot start, the correct word is
   already on screen and reading simply continues — no error message. */
var QARI_SEGMENT_IDS={"ar.alafasy":7,"ar.shaatree":4,"ar.husary":6,"ar.minshawi":9};
var segmentCache={};
function ayahWords(g){
  return ayah(g)[3].split(/\s+/).filter(function(w){return arNormWord(w).length>0});
}
function correctionSpan(flags){
  var last=flags[flags.length-1],g=last.exp.g,from=last.exp.wordIdx,to=last.exp.wordIdx;
  flags.forEach(function(m){
    if(m.exp.g===g){from=Math.min(from,m.exp.wordIdx);to=Math.max(to,m.exp.wordIdx)}
  });
  return {g:g,from:from,to:to,text:ayahWords(g).slice(from,to+1).join(" ")};
}
function setCorrectionUI(status,showButton){
  var box=document.getElementById("lpCorrection");
  box.hidden=false;
  document.getElementById("lpCorrStatus").innerHTML=status;
  document.getElementById("lpAgainBtn").hidden=!showButton;
}
function hideCorrectionUI(){
  var box=document.getElementById("lpCorrection");
  if(box)box.hidden=true;
  var btn=document.getElementById("lpAgainBtn");
  if(btn)btn.hidden=true;
}
function cancelCorrection(){
  listen.corrToken++;
  listen.holdUntil=0;
  if(listen.corrAudio){try{listen.corrAudio.pause()}catch(e){}}
  hideCorrectionUI();
}
/* iPad Safari refuses to start an audio element by itself (no tap) unless
   that element has already played once inside a tap — so the correction
   player is unlocked, muted and silent, inside the LISTENING tap. */
function correctionAudioEl(){
  if(!listen.corrAudio)
    listen.corrAudio=document.getElementById("corrAudio")||new Audio();
  return listen.corrAudio;
}
function unlockCorrectionAudio(){
  initBeep();
  if(listen.corrUnlocked)return;
  var a=correctionAudioEl();
  try{
    a.muted=true;
    if(!a.src)a.src=audioURL(listen.currentG!=null?listen.currentG:0);
    var p=a.play();
    function done(ok){
      try{a.pause()}catch(e){}
      a.muted=false;
      if(ok)listen.corrUnlocked=true;
    }
    if(p&&p.then)p.then(function(){done(true)},function(){done(false)});
    else done(true);
  }catch(e){a.muted=false}
}
function playAudioSegment(url,range,span,token,onFail){
  var a=correctionAudioEl();
  a.preload="auto";a.muted=false;
  var startSec=0,endSec=0,started=false,finished=false,metaDone=false,timer=null;
  function cleanup(){
    a.removeEventListener("loadedmetadata",onMeta);
    a.removeEventListener("canplay",onMeta);
    a.removeEventListener("timeupdate",onTime);
    a.removeEventListener("ended",onEnded);
    a.removeEventListener("error",onErr);
    clearTimeout(timer);
  }
  function finish(){
    if(finished)return;finished=true;cleanup();
    try{a.pause()}catch(e){}
    if(token!==listen.corrToken||!listen.active)return;
    listen.holdUntil=Date.now()+450; /* short tail for his last sound */
    setCorrectionUI("Now read it correctly — microphone is ON, just read "+
      '<span class="m-ar" lang="ar" dir="rtl">'+esc(span.text)+"</span> aloud.",true);
  }
  function fail(){
    if(finished)return;finished=true;cleanup();
    if(token!==listen.corrToken||!listen.active)return;
    listen.holdUntil=0;
    if(onFail)onFail();
  }
  function onMeta(){
    if(metaDone||finished)return;
    if(token!==listen.corrToken){cleanup();return}
    metaDone=true;
    var r=(typeof range==="function")?range(a.duration||0):range;
    startSec=r[0];endSec=r[1];
    try{a.currentTime=Math.max(0,startSec)}catch(e){}
    var p;
    try{p=a.play()}catch(e){fail();return}
    if(p&&p.catch)p.catch(function(){fail()});
    started=true;
    /* While he recites, ignore what the mic hears — it is his voice.
       The hold starts only when the voice actually starts and always
       ends by itself, so the reader can never be locked out. */
    listen.holdUntil=Date.now()+Math.max(1200,(endSec-startSec)*1000)+500;
    listen.interimTokens=[];listen.interimCommitted=0;
    listen.committedList=[];listen.dedupe=[];listen.interimRaw="";
    clearTimeout(timer);
    timer=setTimeout(finish,Math.max(1800,(endSec-startSec)*1000+3000));
  }
  function onTime(){if(started&&a.currentTime>=endSec)finish() /* stops by itself */}
  function onEnded(){finish()}
  function onErr(){fail()}
  a.addEventListener("loadedmetadata",onMeta);
  a.addEventListener("canplay",onMeta);
  a.addEventListener("timeupdate",onTime);
  a.addEventListener("ended",onEnded);
  a.addEventListener("error",onErr);
  if(a.src!==url)a.src=url;
  else if(a.readyState>=1)onMeta(); /* already loaded: starts at once */
  if(!started)timer=setTimeout(function(){if(!started)fail()},3500);
}
function proportionalRange(span){
  var weights=ayahWords(span.g).map(function(w){
    return Math.max(2,arNormWord(w).length);
  });
  var total=0,before=0,seg=0;
  weights.forEach(function(w,i){
    total+=w;
    if(i<span.from)before+=w;
    if(i>=span.from&&i<=span.to)seg+=w;
  });
  return function(dur){
    if(!dur||!total)return [0,Math.max(0,dur)];
    var s=before/total*dur,e=(before+seg)/total*dur;
    return [Math.max(0,s-0.25),Math.min(dur,e+0.45)];
  };
}
function playCorrection(flags){
  if(!listen.active)return;
  var now=Date.now();
  if(now-listen.lastQariAt<1800)return; /* one recitation at a time */
  listen.lastQariAt=now;
  var span=correctionSpan(flags);
  listen.lastSpan=span;
  if(!audio.paused)audio.pause();
  var token=++listen.corrToken;
  setCorrectionUI("🔊 <strong>Qari Sahab is reciting the correct "+
    (span.from===span.to?"word":"part")+"</strong> — listen: "+
    '<span class="m-ar" lang="ar" dir="rtl">'+esc(span.text)+"</span>",false);
  setTimeout(function(){ /* let the beep-beep finish first */
    if(token!==listen.corrToken||!listen.active)return;
    var a=ayah(span.g),ref=a[0]+":"+a[1],recId=QARI_SEGMENT_IDS[state.qari];
    function giveUp(){
      if(token!==listen.corrToken||!listen.active)return;
      setCorrectionUI("Read the correct word above aloud — microphone is ON: "+
        '<span class="m-ar" lang="ar" dir="rtl">'+esc(span.text)+"</span>",true);
    }
    function mainAudio(br,next){
      if(token!==listen.corrToken||!listen.active)return;
      playAudioSegment(audioURL(span.g,br),proportionalRange(span),span,token,next);
    }
    function proportional(){
      mainAudio(128,function(){mainAudio(64,giveUp)});
    }
    /* In the standalone file version go straight to the main Qari audio —
       it is proven to play there; the timings API cannot be reached. */
    if(!recId||window.location.protocol==="file:"){proportional();return}
    function useSegments(data){
      if(token!==listen.corrToken||!listen.active)return;
      var f=data&&data.audio_files&&data.audio_files[0],segs=f&&f.segments;
      if(!f||!f.url||!segs||!segs.length){proportional();return}
      var start=null,end=null;
      segs.forEach(function(s){
        if(s[1]-1===span.from)start=s[2]/1000;
        if(s[1]-1===span.to)end=s[3]/1000;
      });
      if(start==null||end==null||end<=start){proportional();return}
      var url=/^https?:\/\//.test(f.url)?f.url
        :f.url.indexOf("//")===0?"https:"+f.url
        :"https://verses.quran.com/"+f.url.replace(/^\//,"");
      playAudioSegment(url,[Math.max(0,start-0.05),end+0.15],span,token,proportional);
    }
    var key=recId+"|"+ref;
    if(segmentCache[key]){useSegments(segmentCache[key]);return}
    var ctrl=("AbortController" in window)?new AbortController():null;
    var ft=setTimeout(function(){if(ctrl)ctrl.abort()},2500);
    fetch("https://api.quran.com/api/v4/recitations/"+recId+"/by_ayah/"+ref+"?fields=segments",
        ctrl?{signal:ctrl.signal}:undefined)
      .then(function(r){if(!r.ok)throw new Error("HTTP "+r.status);return r.json()})
      .then(function(data){clearTimeout(ft);segmentCache[key]=data;useSegments(data)})
      .catch(function(){clearTimeout(ft);proportional()});
  },560);
}
function replayCorrection(){
  if(!listen.active||!listen.lastMistake||listen.lastMistake.corrected)return;
  listen.lastQariAt=0;
  playCorrection([listen.lastMistake]);
}
function highlightListenAyah(scroll,gOverride){
  document.querySelectorAll(".ayah.listening-current").forEach(function(el){
    el.classList.remove("listening-current");
  });
  var g=(gOverride!=null?gOverride:listen.currentG);
  if(g==null)return;
  ensureAyahRendered(g);
  var el=document.getElementById("ayah-"+g);
  if(el){
    el.classList.add("listening-current");
    if(scroll)el.scrollIntoView({block:"center",behavior:"smooth"});
  }
}
function tentativePtr(){
  var p=listen.ptr,toks=listen.interimTokens.slice(listen.interimCommitted);
  for(var i=0;i<toks.length&&p<listen.expected.length;i++)
    if(matchWord(toks[i],listen.expected[p].w))p++;
  return p;
}
function updateListenPanel(statusText){
  var panel=document.getElementById("listenPanel");
  panel.hidden=!listen.panelOpen;
  panel.classList.toggle("live",listen.active);
  document.getElementById("lpControls").style.display=listen.active?"flex":"none";
  var btn=document.getElementById("listenBtn");
  btn.classList.toggle("on",listen.active);
  btn.setAttribute("aria-pressed",listen.active?"true":"false");
  document.getElementById("listenBtnState").textContent=listen.active?"ON":"OFF";
  document.getElementById("lpOnOff").textContent=listen.active?"● ON":"OFF";
  if(statusText!=null)document.getElementById("lpStatus").textContent=statusText;
  var tok=listen.expected[Math.min(Math.max(listen.ptr,tentativePtr()),listen.expected.length-1)];
  var wordsEl=document.getElementById("lpWords"),refEl=document.getElementById("lpRef");
  if(listen.active&&tok){
    var a=ayah(tok.g);
    refEl.textContent="Ayah "+a[0]+":"+a[1];
    var words=a[3].split(/\s+/).filter(function(w){return arNormWord(w).length>0});
    var fixedWords={};
    for(var ei=0;ei<listen.expected.length;ei++){
      var et=listen.expected[ei];
      if(et.g>tok.g)break;
      if(et.g===tok.g&&listen.correctedIdx[ei])fixedWords[et.wordIdx]=true;
    }
    wordsEl.innerHTML=words.map(function(w,i){
      var cls=fixedWords[i]?"w-fixed":i<tok.wordIdx?"w-done":i===tok.wordIdx?"w-now":"";
      return '<span class="'+cls+'">'+esc(w)+"</span>";
    }).join(" ");
    wordsEl.hidden=false;
  }else{refEl.textContent="";wordsEl.hidden=true}
  var rb=document.getElementById("lpRestartBtn");
  if(rb)rb.textContent="Restart Ayah"+(listen.restartG!=null&&listen.active
    ?" "+refOf(listen.restartG):"");
  /* Live transcript: exactly what the microphone heard, always visible
     while the panel is open, so it is obvious listening is working. */
  var heardEl=document.getElementById("lpHeardText");
  var finalText=listen.heardRaw.slice(-6).join(" ").trim();
  var interim=(listen.interimRaw||"").trim();
  if(finalText||interim){
    heardEl.innerHTML=(finalText
        ?'<span class="h-ar" lang="ar" dir="rtl">'+esc(finalText)+"</span>":"")+
      (interim?(finalText?" ":"")+
        '<span class="h-ar h-interim" lang="ar" dir="rtl">'+esc(interim)+"</span>":"");
  }else{
    heardEl.innerHTML='<span class="h-none">— nothing heard yet — '+
      (listen.active?"read aloud, close to the microphone…":"listening is OFF")+"</span>";
  }
}
/* Some browsers (notably iPad Safari) deliver only interim results and may
   never mark them final. If the interim words stop changing, judge them
   as final so mistakes are still caught; if the real final then arrives,
   its already-judged opening words are not counted twice. */
function commitInterim(){
  clearTimeout(listen.interimTimer);
  if(!listen.active||listen.finished)return;
  if(Date.now()<listen.holdUntil){
    listen.interimCommitted=listen.interimTokens.length;return;
  }
  var toks=listen.interimTokens;
  if(toks.length<=listen.interimCommitted)return;
  for(var i=0;i<listen.interimCommitted;i++)
    if(!matchWord(toks[i],listen.committedList[i]))return; /* revised: wait for final */
  var fresh=toks.slice(listen.interimCommitted);
  listen.interimCommitted=toks.length;
  listen.committedList=toks.slice();
  listen.dedupe=listen.dedupe.concat(fresh);
  listen.heardRaw.push(fresh.join(" "));
  listen.heardAnything=true;
  feedTokens(fresh);
}
function armInterimCommit(){
  clearTimeout(listen.interimTimer);
  if(listen.interimTokens.length>listen.interimCommitted)
    listen.interimTimer=setTimeout(commitInterim,1500);
}
function listenUnavailable(msg){
  listen.active=false;
  clearTimeout(listen.startWatchdog);clearTimeout(listen.quietWatchdog);
  clearTimeout(listen.restartTimer);clearTimeout(listen.interimTimer);
  cancelCorrection();
  if(listen.rec){try{listen.rec.stop()}catch(e){}listen.rec=null}
  updateListenPanel("⚠ Listening is NOT available — "+msg);
  toast("Listening is not available");
}
function startListening(){
  if(state.view!=="reader"||!DB)return;
  var SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  listen.panelOpen=true;
  if(!SR){
    listenUnavailable("this browser does not support microphone speech recognition. "+
      "Please open AL QURAN in an up-to-date Safari or Chrome, allow microphone access, and tap LISTENING again.");
    return;
  }
  if(!audio.paused)audio.pause();
  pauseAutoScroll();
  var list=readerList();
  listen.expected=buildExpected(list);
  listen.currentG=visibleStartAyah(list);
  listen.startPtr=firstTokenOf(listen.currentG);
  listen.ptr=listen.startPtr;
  listen.heardRaw=[];listen.interimRaw="";listen.interimTokens=[];
  listen.interimCommitted=0;listen.committedList=[];listen.dedupe=[];
  listen.mistakeLog=[];listen.openByIdx={};listen.correctedIdx={};
  listen.lastMistake=null;listen.lastSpan=null;listen.batchSeq=0;
  listen.backPtr=-1;listen.splitPending=null;listen.holdUntil=0;
  listen.finished=false;listen.restartG=listen.currentG;
  listen.micStarted=false;listen.heardAnything=false;listen.errorStreak=0;
  listen.lastBeepAt=0;listen.lastQariAt=0;
  resetPrefix();
  cancelCorrection();
  document.getElementById("lpMistake").classList.remove("show","correct");
  document.getElementById("listenWrap").classList.remove("alert","correct");
  renderMistakeLog();
  listen.makeRec=function(){
  var rec=new SR();
  rec.lang="ar-SA";
  /* iPhone/iPad Safari stops continuous recognition almost immediately;
     short sessions with auto-restart are what actually keeps it listening. */
  rec.continuous=!/iP(hone|ad|od)/.test(navigator.userAgent);
  rec.interimResults=true;rec.maxAlternatives=1;
  rec.onstart=function(){
    listen.micStarted=true;listen.errorStreak=0;
    clearTimeout(listen.startWatchdog);
    if(!listen.heardAnything)
      updateListenPanel("🎙 Microphone ON — listening. Read Ayah "+refOf(listen.currentG)+
        " aloud. What you say appears below under YOU SAID (LIVE), and every mistake is flagged at once.");
  };
  rec.onspeechstart=function(){listen.heardAnything=true;clearTimeout(listen.quietWatchdog)};
  rec.onresult=function(ev){
    if(rec!==listen.rec)return;
    if(Date.now()<listen.holdUntil){
      /* Qari Sahab is reciting — do not judge his voice as the reader's */
      listen.interimRaw="";listen.interimTokens=[];listen.interimCommitted=0;
      listen.committedList=[];listen.dedupe=[];
      return;
    }
    var interim="";
    for(var i=ev.resultIndex;i<ev.results.length;i++){
      var r=ev.results[i],txt=r[0]?r[0].transcript:"";
      if(r.isFinal){
        var tokens=arTokens(txt);
        /* drop opening words already judged from a committed interim */
        while(tokens.length&&listen.dedupe.length&&
              matchWord(tokens[0],listen.dedupe[0])){
          tokens.shift();listen.dedupe.shift();
        }
        listen.dedupe=[];listen.interimTokens=[];listen.interimCommitted=0;
        listen.committedList=[];
        if(tokens.length){
          listen.heardRaw.push(txt.trim());
          listen.heardAnything=true;
          feedTokens(tokens);
        }
      }else interim+=txt;
    }
    listen.interimRaw=interim;
    listen.interimTokens=arTokens(interim);
    if(interim.trim()){listen.heardAnything=true;clearTimeout(listen.quietWatchdog)}
    armInterimCommit();
    updateListenPanel(null);
  };
  rec.onerror=function(ev){
    if(rec!==listen.rec)return;
    var err=ev.error||"unknown";
    if(err==="not-allowed"||err==="service-not-allowed"){
      listenUnavailable("microphone access was blocked or denied. Please allow the microphone "+
        "for this page (Safari: Settings → Safari → Microphone → Allow; also check Settings → Privacy → Microphone), "+
        "then tap LISTENING again. If you opened the file version from the Files app and the microphone "+
        "still will not start, Safari is blocking the mic for files — open the website version for Listening.");
    }else if(err==="audio-capture"){
      listenUnavailable("no microphone could be found or started on this device. "+
        "Check the microphone, then tap LISTENING again.");
    }else if(err==="language-not-supported"){
      listenUnavailable("Arabic speech recognition is not supported on this device/browser, "+
        "so mistakes cannot be checked here.");
    }else if(err==="network"){
      listen.errorStreak++;
      updateListenPanel("⚠ Listening lost its connection — speech recognition needs internet. "+
        "Check your connection; it keeps trying to reconnect. Nothing is being checked right now.");
    }else if(err==="no-speech"||err==="aborted"){
      if(listen.active&&!listen.finished)
        updateListenPanel("🎙 Microphone ON — still listening, nothing heard yet. "+
          "Read aloud, close to the microphone…");
    }else{
      listen.errorStreak++;
      updateListenPanel("⚠ Listening hit an error ("+err+") and is restarting. "+
        "If this keeps happening, tap Stop, then LISTENING again.");
    }
  };
  rec.onend=function(){
    if(rec!==listen.rec)return; /* an old session, replaced */
    commitInterim(); /* judge any words Safari never marked final */
    listen.interimRaw="";listen.interimTokens=[];listen.interimCommitted=0;
    listen.committedList=[];listen.dedupe=[];
    if(listen.active&&!listen.finished)resumeRecognition();
  };
  return rec;
  };
  listen.rec=listen.makeRec();
  listen.active=true;
  updateListenPanel("Starting the microphone… if Safari asks, tap Allow. "+
    "Then read Ayah "+refOf(listen.currentG)+" aloud.");
  highlightListenAyah(true);
  /* Watchdogs: never sit silently pretending to listen. If the microphone
     never starts, or starts but hears nothing, say so clearly. */
  clearTimeout(listen.startWatchdog);clearTimeout(listen.quietWatchdog);
  listen.startWatchdog=setTimeout(function(){
    if(listen.active&&!listen.micStarted)
      listenUnavailable("the microphone did not start. It may be blocked for this page — "+
        "allow microphone access for Safari (Settings → Safari → Microphone → Allow) and tap LISTENING again. "+
        "If you opened the file version from the Files app, Safari may block the mic for files; "+
        "the website version can use the microphone.");
  },6000);
  listen.quietWatchdog=setTimeout(function(){
    if(listen.active&&listen.micStarted&&!listen.heardAnything)
      updateListenPanel("🎙 Microphone is ON but nothing has been heard yet — the YOU SAID (LIVE) line below is still empty. "+
        "Read aloud close to the iPad microphone. If it stays empty while you read, microphone access is blocked: "+
        "allow it in Settings → Safari → Microphone, then tap Stop and LISTENING again.");
  },15000);
  /* Inside this LISTENING tap: unlock the correction player and the beep
     so Qari Sahab's voice can start by itself on a mistake. */
  unlockCorrectionAudio();
  try{listen.rec.start()}catch(e){resumeRecognition()}
}
function stopListening(keepPanel){
  if(typeof listen==="undefined")return;
  var wasActive=listen.active;
  listen.active=false;listen.interimRaw="";listen.finished=false;
  cancelCorrection(); /* Qari correction stops too, box goes away */
  clearTimeout(listen.restartTimer);clearTimeout(listen.interimTimer);
  clearTimeout(listen.splitTimer);
  clearTimeout(listen.startWatchdog);clearTimeout(listen.quietWatchdog);
  if(listen.rec){try{listen.rec.stop()}catch(e){}listen.rec=null}
  if(window.speechSynthesis)try{window.speechSynthesis.cancel()}catch(e){}
  document.querySelectorAll(".ayah.listening-current").forEach(function(el){
    el.classList.remove("listening-current");
  });
  if(!keepPanel)listen.panelOpen=false;
  if(document.getElementById("listenPanel"))
    updateListenPanel(keepPanel?null:"Listening OFF.");
  if(wasActive&&!keepPanel)toast("Listening stopped");
}
function listenRestartAyah(){
  if(!listen.active)return;
  /* Restart the CURRENT Ayah from its first word — never the next line.
     Mistakes flagged in it stay in the list; reading them correctly this
     time clears them and turns the light green. */
  var g=(listen.restartG!=null?listen.restartG:listen.currentG);
  if(window.speechSynthesis)try{window.speechSynthesis.cancel()}catch(e){}
  cancelCorrection();
  clearTimeout(listen.interimTimer);clearTimeout(listen.splitTimer);
  listen.finished=false;
  listen.currentG=g;listen.restartG=g;
  listen.startPtr=firstTokenOf(g);
  listen.ptr=listen.startPtr;
  listen.heardRaw=[];listen.interimRaw="";listen.interimTokens=[];
  listen.interimCommitted=0;listen.committedList=[];listen.dedupe=[];
  listen.backPtr=-1;listen.splitPending=null;listen.holdUntil=0;
  resetPrefix();
  document.getElementById("lpMistake").classList.remove("show","correct");
  document.getElementById("listenWrap").classList.remove("alert","correct");
  updateListenPanel("🎙 Microphone ON — Ayah "+refOf(g)+
    " restarted from its first word. Read it aloud from the beginning.");
  highlightListenAyah(true,g);
  if(listen.rec){try{listen.rec.start()}catch(e){}} /* ensure it is running */
}
function listenSkipAyah(){
  if(!listen.active)return;
  var list=readerList(),idx=list.indexOf(listen.currentG);
  if(idx<0||idx>=list.length-1){toast("This is the last Ayah");return}
  listen.currentG=list[idx+1];
  listen.restartG=listen.currentG;
  listenRestartAyah();
}

/* ================= actions ================= */
function ayahText(g){
  var a=ayah(g), s=surah(a[0]);
  return a[3]+"\n\n"+a[6]+"\n\n"+a[4]+"\n\n— Surah "+s[2]+" ("+a[0]+":"+a[1]+"), The Holy Quran";
}
function copyText(txt,msg){
  function done(){toast(msg||"Copied to clipboard")}
  if(navigator.clipboard&&navigator.clipboard.writeText){
    navigator.clipboard.writeText(txt).then(done).catch(function(){fallback()});
  }else fallback();
  function fallback(){
    var ta=document.createElement("textarea");ta.value=txt;ta.style.position="fixed";ta.style.opacity="0";
    document.body.appendChild(ta);ta.select();
    try{document.execCommand("copy");done()}catch(e){toast("Copy is not available here")}
    ta.remove();
  }
}
document.addEventListener("click",function(e){
  var el=e.target.closest("[data-action]");
  if(!el||el.disabled)return;
  var act=el.dataset.action, g=el.dataset.g!=null?+el.dataset.g:null;
  switch(act){
    case "nav": go(el.dataset.view); break;
    case "theme": {
      var dark=document.documentElement.dataset.theme!=="dark";
      document.documentElement.dataset.theme=dark?"dark":"light";
      renderNav(); toast(dark?"Dark mode":"Light mode"); break;
    }
    case "open-surah": openSurah(+el.dataset.n); break;
    case "open-parah": openParah(+el.dataset.n); break;
    case "open-ayah": openAyah(g); break;
    case "continue": openAyah(state.lastRead==null?0:state.lastRead); break;
    case "surah-type": state.surahType=el.dataset.t; render(); break;
    case "hint": state.searchQ=el.dataset.q; render(); {var si=$("#searchInput");if(si)si.focus()} break;
    case "tarjuma": {
      var turnOn=!tarjumaAllOn();
      state.showUr=turnOn; state.showEn=turnOn; state.showHi=turnOn;
      refreshReaderBody(); /* auto-scroll is untouched — it keeps moving */
      toast(turnOn?"Tarjuma on — Urdu, Hindi & English":"Tarjuma hidden");
      break;
    }
    case "autoscroll-toggle":
      if(autoOn){pauseAutoScroll();toast("Auto-scroll paused")}
      else{stopListening();startAutoScroll(0);toast("Auto-scroll on · Speed "+fmtSpeed(state.scrollSpeed))}
      break;
    case "listening-toggle":
      if(listen.active)stopListening();
      else startListening();
      break;
    case "listening-stop": stopListening(); break;
    case "listening-close": stopListening(); break;
    case "listening-restart": listenRestartAyah(); break;
    case "listening-skip": listenSkipAyah(); break;
    case "listening-again": replayCorrection(); break;
    case "toggle-ur": state.showUr=!state.showUr; refreshReaderBody(); break;
    case "toggle-en": state.showEn=!state.showEn; refreshReaderBody(); break;
    case "toggle-hi": state.showHi=!state.showHi; refreshReaderBody(); break;
    case "ar-plus": state.arSize=Math.min(3.2,+(state.arSize+0.15).toFixed(2)); applySizes(); break;
    case "ar-minus": state.arSize=Math.max(1.3,+(state.arSize-0.15).toFixed(2)); applySizes(); break;
    case "tr-plus": state.trSize=Math.min(1.5,+(state.trSize+0.08).toFixed(2)); applySizes(); break;
    case "tr-minus": state.trSize=Math.max(0.8,+(state.trSize-0.08).toFixed(2)); applySizes(); break;
    case "load-more": state.reader.limit+=120; refreshReaderBody(); break;
    case "mark-parah": {
      juzAyahs[state.reader.id].forEach(markRead);
      toast("Parah "+state.reader.id+" marked as read · "+progressPct().toFixed(1)+"% of the Quran");
      break;
    }
    case "fullscreen": {
      var de=document.documentElement;
      if(document.fullscreenElement)document.exitFullscreen().catch(function(){});
      else if(de.requestFullscreen)de.requestFullscreen().catch(function(){toast("Full screen is not available in this view")});
      else toast("Full screen is not available in this view");
      break;
    }
    case "play-all": {var list=readerList(); setQueue(list,list[0]); break}
    case "play-ayah": {
      if(playingGlobal===g&&audio.src){audio.paused?audio.play():audio.pause()}
      else{
        var list2=(state.view==="reader")?readerList():[g];
        var idx=list2.indexOf(g);
        setQueue(idx>-1?list2.slice(idx):[g],g);
      }
      break;
    }
    case "play-single":
      if(playingGlobal===g&&audio.src){audio.paused?audio.play():audio.pause()}
      else setQueue([g],g);
      break;
    case "p-toggle":
      if(!audio.src&&playingGlobal!=null)playGlobal(playingGlobal);
      else if(audio.paused){stopListening();audio.play();
        if(state.view==="reader"&&!autoOn)startAutoScroll(0)}
      else audio.pause();
      break;
    case "p-prev": if(qPos>0){qPos--;playGlobal(queue[qPos])} else toast("This is the first Ayah"); break;
    case "p-next": if(qPos<queue.length-1){qPos++;playGlobal(queue[qPos])} else toast("This is the last Ayah"); break;
    case "p-close": audio.pause(); $("#player").classList.remove("show"); playingGlobal=null; highlightPlaying(false); break;
    case "bookmark": {
      if(state.bookmarks.has(g)){state.bookmarks.delete(g);toast("Bookmark removed · "+refOf(g))}
      else{state.bookmarks.add(g);toast("Bookmarked · "+refOf(g))}
      if(state.view==="bookmarks"||state.view==="home")render();
      else{
        document.querySelectorAll('[data-action="bookmark"][data-g="'+g+'"]').forEach(function(b){
          b.classList.toggle("on",state.bookmarks.has(g));
        });
      }
      break;
    }
    case "copy": copyText(ayahText(g),"Ayah "+refOf(g)+" copied"); break;
    case "share": {
      var txt=ayahText(g);
      if(navigator.share)navigator.share({title:"AL QURAN · "+refOf(g),text:txt}).catch(function(){});
      else copyText(txt,"Ayah "+refOf(g)+" copied — paste it anywhere to share");
      break;
    }
    case "export-bm": {
      var refs=Array.from(state.bookmarks).sort(function(a,b){return a-b}).map(refOf);
      var blob=new Blob([JSON.stringify({app:"AL QURAN",bookmarks:refs},null,2)],{type:"application/json"});
      var url=URL.createObjectURL(blob), a=document.createElement("a");
      a.href=url;a.download="al-quran-bookmarks.json";document.body.appendChild(a);a.click();a.remove();
      setTimeout(function(){URL.revokeObjectURL(url)},2000);
      toast("Bookmarks exported");
      break;
    }
    case "import-bm": {var bf=$("#bmFile");if(bf)bf.click(); break}
  }
});
function applySizes(){
  document.documentElement.style.setProperty("--ar-size",state.arSize+"rem");
  document.documentElement.style.setProperty("--tr-size",state.trSize+"rem");
}

/* ================= boot ================= */
(function initTheme(){
  var dark=window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches;
  document.documentElement.dataset.theme=dark?"dark":"light";
})();
renderNav();
fetch("assets/quran.json").then(function(r){
  if(!r.ok)throw new Error("HTTP "+r.status);
  return r.json();
}).then(function(data){
  DB=data;
  DB.ayahs.forEach(function(a,g){byRef[a[0]+":"+a[1]]=g});
  DB.surahs.forEach(function(s){surahStart[s[0]]=byRef[s[0]+":1"]});
  for(var j=1;j<=30;j++)juzAyahs[j]=[];
  DB.ayahs.forEach(function(a,g){juzAyahs[a[2]].push(g)});
  console.assert(DB.surahs.length===114&&DB.ayahs.length===6236,"Quran data check");
  render();
}).catch(function(err){
  $("#view").innerHTML='<div class="loader"><div class="l-ar">القرآن الكريم</div>'+
   '<p>The Quran text could not be loaded ('+esc(err.message)+').</p>'+
   '<button class="btn primary" onclick="location.reload()">Try again</button></div>';
});
