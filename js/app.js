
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
  arrowR:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14m0 0-6-6m6 6-6 6"/></svg>',
  help:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.3A2.6 2.6 0 1 1 12 12.4V14"/><path d="M12 17.2h.01"/></svg>',
  clipboard:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="4.5" width="14" height="17" rx="2"/><path d="M9 4.5a3 3 0 0 1 6 0"/><path d="m9 14 2 2 4-4.5"/></svg>',
  learn:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.5 12a8.5 8.5 0 1 1-2.4-5.9"/><path d="M20.8 3.4v4.4h-4.4"/><path d="M10 8.8v6.4l5.2-3.2Z" fill="currentColor" stroke="none"/></svg>',
  hadith:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h4"/></svg>',
  mic:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="2.5" width="6" height="11.5" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0"/><path d="M12 17.5V21M8.5 21h7"/></svg>',
  voice:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5v5h3.5L12 19V5L7.5 9.5H4Z" fill="currentColor" stroke="none"/><path d="M15.5 9.5a4 4 0 0 1 0 5M18 7a7.5 7.5 0 0 1 0 10"/></svg>'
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
function stripAr(s){return s.replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640\u08D3-\u08E1\u08E3-\u08FF]/g,"")
  .replace(/[ٱإآأٲٳٵ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه").replace(/[ؤٶ]/g,"و").replace(/[ئٸ]/g,"ي")
  /* Urdu-script letters a recogniser on an Urdu-locale device returns
     for the same Arabic sounds: اللہ، الرحیم، ک — same word, never a
     mistake (this alone used to flag بِسْمِ اللَّهِ itself). The
     retroflex/aspirate letters ٹ ڈ ڑ پ چ ژ only exist in Urdu
     spelling, so folding them to their nearest Arabic letter can
     never turn one Arabic word into another. */
  .replace(/[\u06BE\u06C1\u06C3]/g,"ه").replace(/[\u06CC\u06D2\u06D3]/g,"ي")
  .replace(/[\u06A9\u06AF]/g,"ك").replace(/\u06BA/g,"ن")
  .replace(/\u0679/g,"ت").replace(/\u0688/g,"د").replace(/\u0691/g,"ر")
  .replace(/\u067E/g,"ب").replace(/\u0686/g,"ج").replace(/\u0698/g,"ز")
  .replace(/\u06BE/g,"ه")}
function norm(s){return stripAr(String(s).toLowerCase()).replace(/[^a-z0-9\u0600-\u06FF\u0900-\u097F: ]/g," ").replace(/\s+/g," ").trim()}
function progressPct(){return DB? (state.read.size/DB.ayahs.length*100):0}
function completedParahs(){var c=0;for(var j=1;j<=30;j++){if(juzAyahs[j].every(function(g){return state.read.has(g)}))c++}return c}
function fmtTime(s){if(!isFinite(s)||s<0)s=0;var m=Math.floor(s/60),ss=Math.floor(s%60);return m+":"+(ss<10?"0":"")+ss}

/* ================= navigation ================= */
var NAV = [
 ["home","Home",I.home],["surahs","Surahs",I.book],["parahs","Parahs",I.layers],
 ["qa","سوال جواب",I.help],["test","ٹیسٹ",I.clipboard],
 ["search","Search",I.search],["bookmarks","Bookmarks",I.bookmark],
 ["learning","Learning",I.learn],
 ["hadith","حدیث",I.hadith],
 ["encyclopedia","موسوعہ حدیث",I.book],
 ["stories","قصص الانبیاء",I.book]
];
function navLabel(n){
  var ur = (n[0]==="qa"||n[0]==="test"||n[0]==="hadith"||n[0]==="encyclopedia"||n[0]==="stories");
  return '<span'+(ur?' class="ur" lang="ur" dir="rtl"':"")+'>'+n[1]+'</span>';
}
function renderNav(){
  var html = NAV.map(function(n){
    var on = state.view===n[0] || (state.view==="learn-reader"&&n[0]==="learning") || (state.view==="reader" && ((state.reader.mode==="surah"&&n[0]==="surahs")||(state.reader.mode==="parah"&&n[0]==="parahs")));
    return '<button data-action="nav" data-view="'+n[0]+'" class="'+(on?"on":"")+'">'+n[2]+navLabel(n)+'</button>';
  }).join("");
  html += '<button data-action="theme">'+(document.documentElement.dataset.theme==="dark"?I.sun:I.moon)+
          '<span>'+(document.documentElement.dataset.theme==="dark"?"Light mode":"Dark mode")+'</span></button>';
  html += '<button data-action="voice-picker">'+I.voice+
          '<span>Awaaz · <span class="ur" lang="ur" dir="rtl">آواز</span></span></button>';
  $("#sideNav").innerHTML = html;
  var QUICK=["home","surahs","search","encyclopedia"];
  $("#mobileNav").innerHTML = NAV.filter(function(n){return QUICK.indexOf(n[0])>-1}).map(function(n){
    var on = state.view===n[0] || (state.view==="learn-reader"&&n[0]==="learning") || (state.view==="reader" && ((state.reader.mode==="surah"&&n[0]==="surahs")||(state.reader.mode==="parah"&&n[0]==="parahs")));
    return '<button data-action="nav" data-view="'+n[0]+'" class="'+(on?"on":"")+'">'+n[2]+navLabel(n)+'</button>';
  }).join("");
  $("#themeBtnTop").innerHTML = document.documentElement.dataset.theme==="dark"?I.sun:I.moon;
}
function go(view){closeDrawer();stopListening();stopLearning();stopSpeak();state.view=view;render();window.scrollTo({top:0})}
function openDrawer(){
  document.body.classList.add("drawer-open");
  var sc=$("#drawerScrim"); if(sc)sc.hidden=false;
  var b=$("#menuBtn"); if(b)b.setAttribute("aria-expanded","true");
}
function closeDrawer(){
  if(!document.body.classList.contains("drawer-open"))return;
  document.body.classList.remove("drawer-open");
  var sc=$("#drawerScrim"); if(sc)sc.hidden=true;
  var b=$("#menuBtn"); if(b)b.setAttribute("aria-expanded","false");
}
document.addEventListener("keydown",function(e){if(e.key==="Escape")closeDrawer()});
/* edge swipe: left kinare se swipe = drawer open, drawer par left swipe = close */
(function(){
  var sx=null,sy=null;
  document.addEventListener("touchstart",function(e){
    if(window.innerWidth>900)return;
    var t=e.changedTouches[0]; sx=t.clientX; sy=t.clientY;
  },{passive:true});
  document.addEventListener("touchend",function(e){
    if(sx==null||window.innerWidth>900)return;
    var t=e.changedTouches[0],dx=t.clientX-sx,dy=Math.abs(t.clientY-sy);
    if(dy<70){
      if(sx<28&&dx>64)openDrawer();
      else if(document.body.classList.contains("drawer-open")&&dx<-64)closeDrawer();
    }
    sx=null;
  },{passive:true});
})();
function tarjumaOnByDefault(){state.showUr=true;state.showEn=true;state.showHi=true}
function doOpenSurah(n,focusG){stopListening();stopLearning();stopSpeak();pauseAutoScroll();tarjumaOnByDefault();state.reader={mode:"surah",id:n,focus:(focusG==null?null:focusG),limit:90};state.view="reader";render();afterReaderOpen();if(focusG==null)startAutoScroll(1500)}
function doOpenParah(j,focusG){stopListening();stopLearning();stopSpeak();pauseAutoScroll();tarjumaOnByDefault();state.reader={mode:"parah",id:j,focus:(focusG==null?null:focusG),limit:90};state.view="reader";render();afterReaderOpen();if(focusG==null)startAutoScroll(1500)}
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
  var lb=document.getElementById("learnBar");
  if(lb){lb.hidden=state.view!=="learn-reader";if(!lb.hidden)learnUpdateBar()}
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
function surahCard(s,action){
  return '<button class="surah-card" data-action="'+(action||"open-surah")+'" data-n="'+s[0]+'">'+
    '<span class="s-num">'+s[0]+'</span>'+
    '<span class="s-main"><span class="s-name">'+esc(s[2])+'</span>'+
    '<span class="s-meta" style="display:block">'+esc(s[3])+' · '+revLabel(s[4])+' · '+s[5]+' Ayahs</span></span>'+
    '<span class="s-ar" lang="ar" dir="rtl">'+esc(s[1].replace(/^سُورَةُ\s*/,"").replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g,""))+'</span></button>';
}
function parahCard(j,action){
  var list=juzAyahs[j], first=ayah(list[0]), last=ayah(list[list.length-1]);
  var done=list.every(function(g){return state.read.has(g)});
  var readCount=list.filter(function(g){return state.read.has(g)}).length;
  return '<button class="parah-card'+(done?" done":"")+'" data-action="'+(action||"open-parah")+'" data-n="'+j+'">'+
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
   'Recitation audio via the Islamic Network CDN · Hadith: Sahih al-Bukhari · Hadith Encyclopedia: <a href="https://hadeethenc.com" target="_blank" rel="noopener">HadeethEnc.com</a> · Stories of the Prophets: <a href="https://islamhouse.com" target="_blank" rel="noopener">IslamHouse.com</a>.<br>AL QURAN — القرآن الكريم · 114 Surahs · 30 Parahs · 6,236 Ayahs</footer>';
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
    '<div class="ayah-top">'+tarjumaBtnHTML(g)+'<span class="ref-badge">'+esc(s[2])+' · '+a[0]+':'+a[1]+'</span>'+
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
      '<div class="hstat"><b>200</b><span class="ur" lang="ur">سوال جواب</span></div>'+
      '<div class="hstat"><b>'+HADITH.length+'</b><span class="ur" lang="ur">حدیث</span></div>'+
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

  h+='<div class="home-qa-row">'+
    '<div class="card home-qa-card"><div class="hq-ur" lang="ur" dir="rtl">سوال جواب</div>'+
      '<p>نبی کریم ﷺ، تمام انبیاء، قرآن، صحابہ کرام اور غزوات کے بارے میں 200 سوالات، ہر سوال کے ساتھ اس کا درست جواب۔</p>'+
      '<button class="btn primary" data-action="nav" data-view="qa">'+I.help+' <span class="ur" lang="ur">سوال جواب پڑھیں</span></button></div>'+
    '<div class="card home-qa-card"><div class="hq-ur" lang="ur" dir="rtl">ٹیسٹ</div>'+
      '<p>انہی سوالات میں سے 20 سوالات کا ٹیسٹ دیں — کل 100 نمبر۔ غلط جوابات سرخ رنگ میں درست جواب کے ساتھ دکھائے جائیں گے۔</p>'+
      '<button class="btn gold" data-action="nav" data-view="test">'+I.clipboard+' Start Test · <span class="ur" lang="ur">ٹیسٹ شروع کریں</span></button></div>'+
    '<div class="card home-qa-card home-learn-card"><div class="hq-ur" lang="ur" dir="rtl">لرننگ</div>'+
      '<p>قاری صاحب ایک آیت پڑھیں گے، آپ ان کے پیچھے پڑھیں گے۔ غلط پڑھا تو قاری صاحب دوبارہ پڑھیں گے — صرف عربی متن، کوئی ترجمہ نہیں۔</p>'+
      '<button class="btn primary" data-action="nav" data-view="learning">'+I.learn+' Learning · <span class="ur" lang="ur">لرننگ شروع کریں</span></button></div>'+
    '<div class="card home-qa-card"><div class="hq-ur" lang="ur" dir="rtl">حدیث</div>'+
      '<p>صحیح بخاری کی '+HADITH.length+' مشہور احادیث — عربی متن، اردو ترجمہ اور حوالے کے ساتھ، تلاش اور موضوع کے فلٹر سمیت۔</p>'+
      '<button class="btn primary" data-action="nav" data-view="hadith">'+I.hadith+' <span class="ur" lang="ur">حدیث پڑھیں</span></button></div>'+
    '<div class="card home-qa-card"><div class="hq-ur" lang="ur" dir="rtl">موسوعہ حدیث</div>'+
      '<p>ہزاروں احادیث موضوع کے حساب سے، عربی متن، ترجمہ اور آسان شرح کے ساتھ — اردو، ہندی اور انگریزی میں۔ Source: HadeethEnc.com</p>'+
      '<button class="btn primary" data-action="nav" data-view="encyclopedia">'+I.book+' <span class="ur" lang="ur">موسوعہ کھولیں</span></button></div>'+
    '<div class="card home-qa-card"><div class="hq-ur" lang="ur" dir="rtl">قصص الانبیاء</div>'+
      '<p>Stories of the Prophets — Adam, Nuh, Ibrahim, Musa and Isa (peace be upon them), the Seerah, and Urdu Qasas-ul-Anbiya by Ibn Kathir. Source: IslamHouse.com</p>'+
      '<button class="btn primary" data-action="nav" data-view="stories">'+I.book+' <span class="ur" lang="ur">قصص پڑھیں</span></button></div>'+
'</div>';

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
    '<button class="btn tarjuma-main'+(tarjuma.active?" on":"")+'" data-action="tarjuma-menu" aria-label="Play Tarjuma — Qari Sahab recites each Ayah, then its translation is read aloud">'+tarjumaMainBtnHTML()+'</button>'+
    '<div class="tarjuma-menu" id="tarjumaMenu"'+(tarjuma.menuOpen&&!tarjuma.active?"":" hidden")+'>'+
      '<span class="t-label">Tarjuma language</span>'+
      '<button class="tarjuma-opt" data-action="tarjuma-start" data-lang="ur"><span class="ur" lang="ur" dir="rtl">اردو</span> Urdu</button>'+
      '<button class="tarjuma-opt" data-action="tarjuma-start" data-lang="hi"><span lang="hi">हिन्दी</span> Hindi</button>'+
      '<button class="tarjuma-opt" data-action="tarjuma-start" data-lang="en">English</button>'+
      '<button class="tarjuma-opt vp-open" data-action="voice-picker" aria-label="Choose the Tarjuma voice — آواز منتخب کریں">'+I.voice+' Awaaz <span class="ur" lang="ur" dir="rtl">آواز</span></button>'+
      '<span class="tarjuma-menu-note">Qari Sahab Ayah padhenge, phir tarjuma — baari baari, poori Surah / Parah. Awaaz se mard (male) awaaz chunein aur sun kar test karein.</span></div>'+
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

/* ================= سوال جواب + ٹیسٹ =================
   200 Urdu questions. Each entry: [question, correct answer,
   wrong option 1, wrong option 2, wrong option 3]. The Q&A tab shows
   question + correct answer; the Test tab shuffles all four options. */
var QA_CATS = [
 [0,40,"سیرتِ نبوی ﷺ"],[40,80,"انبیاء کرام"],[80,110,"قرآن مجید"],
 [110,140,"صحابہ کرام"],[140,165,"غزوات و تاریخ"],[165,200,"اسلام کی بنیادی باتیں"]
];
function qaCat(i){
  for(var k=0;k<QA_CATS.length;k++)if(i>=QA_CATS[k][0]&&i<QA_CATS[k][1])return QA_CATS[k][2];
  return "";
}
var QA = [
/* 1–40 سیرتِ نبوی ﷺ */
["حضرت محمد ﷺ کب پیدا ہوئے؟","12 ربیع الاول، عام الفیل میں (تقریباً 570 عیسوی)","10 محرم کو","27 رجب کو","1 رمضان کو"],
["حضرت محمد ﷺ کہاں پیدا ہوئے؟","مکہ مکرمہ میں","مدینہ منورہ میں","طائف میں","خیبر میں"],
["حضرت محمد ﷺ کے والد کا نام کیا تھا؟","حضرت عبداللہ بن عبدالمطلب","حضرت ابو طالب","حضرت عبدالمطلب","حضرت حمزہ"],
["حضرت محمد ﷺ کی والدہ کا نام کیا تھا؟","حضرت آمنہ بنت وہب","حضرت حلیمہ سعدیہ","حضرت خدیجہ بنت خویلد","حضرت فاطمہ بنت اسد"],
["حضرت محمد ﷺ کے دادا کا نام کیا تھا؟","حضرت عبدالمطلب","حضرت ہاشم","حضرت قصی","ابو لہب"],
["بنو سعد کی وہ دایہ کون تھیں جن کے پاس آپ ﷺ نے بچپن گزارا؟","حضرت حلیمہ سعدیہ","حضرت ام ایمن","حضرت سمیہ","حضرت برکہ"],
["حضرت محمد ﷺ کے والد کی وفات کب ہوئی؟","آپ ﷺ کی پیدائش سے پہلے","جب آپ ﷺ چھ سال کے تھے","جب آپ ﷺ پچیس سال کے تھے","ہجرت کے بعد"],
["حضرت محمد ﷺ کی والدہ کی وفات کے وقت آپ ﷺ کی عمر تقریباً کتنی تھی؟","چھ سال","دو سال","بارہ سال","پچیس سال"],
["حضرت محمد ﷺ کی والدہ کی وفات کہاں ہوئی؟","ابواء کے مقام پر (مکہ اور مدینہ کے درمیان)","مکہ مکرمہ میں","مدینہ منورہ میں","طائف میں"],
["دادا حضرت عبدالمطلب کے بعد آپ ﷺ کی پرورش کس چچا نے کی؟","حضرت ابو طالب نے","حضرت عباس نے","حضرت حمزہ نے","ابو لہب نے"],
["نبوت سے پہلے مکہ والے آپ ﷺ کو کس لقب سے پکارتے تھے؟","الامین (امانت دار)","الصدیق","الفاروق","ذوالنورین"],
["حضرت محمد ﷺ کی پہلی شادی کس سے ہوئی؟","حضرت خدیجہ بنت خویلد سے","حضرت عائشہ سے","حضرت سودہ سے","حضرت حفصہ سے"],
["پہلی شادی کے وقت حضرت محمد ﷺ کی عمر کتنی تھی؟","25 سال","40 سال","20 سال","30 سال"],
["پہلی وحی آپ ﷺ پر کہاں نازل ہوئی؟","غارِ حرا میں","غارِ ثور میں","کوہِ صفا پر","مسجدِ حرام میں"],
["پہلی وحی کے وقت آپ ﷺ کی عمر کتنی تھی؟","40 سال","25 سال","33 سال","50 سال"],
["سب سے پہلے نازل ہونے والی آیات کس سورہ کی تھیں؟","سورہ العلق کی ابتدائی آیات","سورہ الفاتحہ کی","سورہ المدثر کی","سورہ القلم کی"],
["وحی کا سب سے پہلا لفظ کیا تھا؟","اِقْرَأْ (پڑھیے)","قُلْ (کہیے)","اَلْحَمْدُ","یٰسٓ"],
["وحی لے کر آنے والے فرشتے کون ہیں؟","حضرت جبرائیل علیہ السلام","حضرت میکائیل علیہ السلام","حضرت اسرافیل علیہ السلام","حضرت رضوان علیہ السلام"],
["سب سے پہلے ایمان لانے والی خاتون کون تھیں؟","حضرت خدیجہ بنت خویلد","حضرت عائشہ","حضرت فاطمہ","حضرت سمیہ"],
["آزاد مردوں میں سب سے پہلے اسلام قبول کرنے والے کون تھے؟","حضرت ابوبکر صدیق","حضرت عمر بن خطاب","حضرت عثمان بن عفان","حضرت طلحہ بن عبیداللہ"],
["بچوں میں سب سے پہلے اسلام قبول کرنے والے کون تھے؟","حضرت علی بن ابی طالب","حضرت زید بن حارثہ","حضرت حسن بن علی","حضرت عبداللہ بن عباس"],
["غلاموں میں سب سے پہلے اسلام قبول کرنے والے کون تھے؟","حضرت زید بن حارثہ","حضرت بلال حبشی","حضرت عمار بن یاسر","حضرت سلمان فارسی"],
["مدینہ منورہ کی طرف ہجرت کس عیسوی سال میں ہوئی؟","622 عیسوی میں","610 عیسوی میں","632 عیسوی میں","570 عیسوی میں"],
["ہجرتِ مدینہ میں آپ ﷺ کے ساتھ کون تھے؟","حضرت ابوبکر صدیق","حضرت عمر بن خطاب","حضرت علی بن ابی طالب","حضرت زید بن حارثہ"],
["ہجرت کی رات آپ ﷺ کے بستر پر کون سوئے تھے؟","حضرت علی بن ابی طالب","حضرت ابوبکر صدیق","حضرت حمزہ","حضرت عباس"],
["ہجرت کے راستے میں آپ ﷺ نے کس غار میں قیام فرمایا؟","غارِ ثور میں","غارِ حرا میں","غارِ کہف میں","غارِ نور میں"],
["مدینہ پہنچنے سے پہلے آپ ﷺ نے سب سے پہلے کس مسجد کی بنیاد رکھی؟","مسجدِ قبا کی","مسجدِ نبوی کی","مسجدِ قبلتین کی","مسجدِ حرام کی"],
["مسجدِ نبوی کہاں تعمیر ہوئی؟","مدینہ منورہ میں","مکہ مکرمہ میں","طائف میں","تبوک میں"],
["قبلہ کی تبدیلی کا حکم کس مسجد سے منسوب ہے؟","مسجدِ قبلتین سے","مسجدِ قبا سے","مسجدِ نبوی سے","مسجدِ اقصیٰ سے"],
["حضرت محمد ﷺ کے بیٹے کتنے تھے؟","تین — حضرت قاسم، حضرت عبداللہ اور حضرت ابراہیم","دو — حضرت قاسم اور حضرت ابراہیم","چار — حضرت قاسم، عبداللہ، ابراہیم اور حسن","پانچ"],
["حضرت محمد ﷺ کے سب سے بڑے بیٹے کون تھے؟","حضرت قاسم","حضرت عبداللہ","حضرت ابراہیم","حضرت حسن"],
["حضرت محمد ﷺ کی بیٹیاں کتنی تھیں؟","چار — حضرت زینب، حضرت رقیہ، حضرت ام کلثوم اور حضرت فاطمہ","تین","پانچ","دو"],
["حضرت محمد ﷺ کی سب سے چھوٹی بیٹی کون تھیں؟","حضرت فاطمہ الزہرا","حضرت زینب","حضرت رقیہ","حضرت ام کلثوم"],
["حضرت فاطمہ الزہرا کے شوہر کون تھے؟","حضرت علی بن ابی طالب","حضرت عثمان بن عفان","حضرت ابوبکر صدیق","حضرت عمر بن خطاب"],
["ازواجِ مطہرات کی مشہور تعداد کتنی ہے؟","گیارہ","نو","سات","تیرہ"],
["حضرت محمد ﷺ کی آخری زوجہ کون تھیں جن سے آپ ﷺ نے نکاح فرمایا؟","حضرت میمونہ بنت حارث","حضرت عائشہ","حضرت حفصہ","حضرت ام سلمہ"],
["حضرت محمد ﷺ کی وفات کب ہوئی؟","12 ربیع الاول 11 ہجری کو","10 محرم 10 ہجری کو","رمضان 11 ہجری میں","ذوالحجہ 10 ہجری میں"],
["حضرت محمد ﷺ کی وفات کہاں ہوئی؟","مدینہ منورہ میں، حضرت عائشہ کے حجرے میں","مکہ مکرمہ میں","طائف میں","تبوک میں"],
["وفات کے وقت حضرت محمد ﷺ کی عمر کتنی تھی؟","63 سال","60 سال","65 سال","70 سال"],
["حضرت محمد ﷺ کا مزار مبارک کہاں ہے؟","مدینہ منورہ میں حضرت عائشہ کے حجرے میں، مسجدِ نبوی کے ساتھ","جنت البقیع میں","مسجدِ قبا کے پاس","مکہ مکرمہ میں"],
/* 41–80 انبیاء کرام */
["سب سے پہلے نبی کون تھے؟","حضرت آدم علیہ السلام","حضرت نوح علیہ السلام","حضرت ادریس علیہ السلام","حضرت ابراہیم علیہ السلام"],
["’ابوالبشر‘ کس نبی کا لقب ہے؟","حضرت آدم علیہ السلام کا","حضرت نوح علیہ السلام کا","حضرت ابراہیم علیہ السلام کا","حضرت اسماعیل علیہ السلام کا"],
["کشتی بنانے والے نبی کون تھے؟","حضرت نوح علیہ السلام","حضرت ہود علیہ السلام","حضرت صالح علیہ السلام","حضرت لوط علیہ السلام"],
["قومِ عاد کی طرف بھیجے گئے نبی کون تھے؟","حضرت ہود علیہ السلام","حضرت صالح علیہ السلام","حضرت شعیب علیہ السلام","حضرت لوط علیہ السلام"],
["قومِ ثمود کی طرف بھیجے گئے نبی کون تھے؟","حضرت صالح علیہ السلام","حضرت ہود علیہ السلام","حضرت یونس علیہ السلام","حضرت الیاس علیہ السلام"],
["اونٹنی کا معجزہ کس نبی کو عطا ہوا؟","حضرت صالح علیہ السلام کو","حضرت ہود علیہ السلام کو","حضرت موسیٰ علیہ السلام کو","حضرت عیسیٰ علیہ السلام کو"],
["’خلیل اللہ‘ کس نبی کا لقب ہے؟","حضرت ابراہیم علیہ السلام کا","حضرت اسماعیل علیہ السلام کا","حضرت اسحاق علیہ السلام کا","حضرت یعقوب علیہ السلام کا"],
["خانہ کعبہ کی بنیادیں کن دو نبیوں نے اٹھائیں؟","حضرت ابراہیم اور حضرت اسماعیل علیہما السلام نے","حضرت آدم اور حضرت شیث علیہما السلام نے","حضرت نوح اور حضرت سام نے","حضرت موسیٰ اور حضرت ہارون علیہما السلام نے"],
["اکثر مفسرین کے مطابق حضرت ابراہیم علیہ السلام نے کس بیٹے کو ذبح کے لیے پیش کیا تھا؟","حضرت اسماعیل علیہ السلام کو","حضرت اسحاق علیہ السلام کو","حضرت یوسف علیہ السلام کو","حضرت یعقوب علیہ السلام کو"],
["آبِ زمزم کس کے قریب زمین سے پھوٹا تھا؟","حضرت اسماعیل علیہ السلام کے قریب","حضرت اسحاق علیہ السلام کے قریب","حضرت یوسف علیہ السلام کے قریب","حضرت یحییٰ علیہ السلام کے قریب"],
["’اسرائیل‘ کس نبی کا لقب ہے؟","حضرت یعقوب علیہ السلام کا","حضرت یوسف علیہ السلام کا","حضرت موسیٰ علیہ السلام کا","حضرت اسحاق علیہ السلام کا"],
["حضرت یوسف علیہ السلام کے والد کون تھے؟","حضرت یعقوب علیہ السلام","حضرت اسحاق علیہ السلام","حضرت ابراہیم علیہ السلام","حضرت بنیامین"],
["کنویں میں ڈالے جانے والے نبی کون تھے؟","حضرت یوسف علیہ السلام","حضرت موسیٰ علیہ السلام","حضرت یونس علیہ السلام","حضرت ایوب علیہ السلام"],
["خوابوں کی تعبیر کا خاص علم کس نبی کو عطا ہوا؟","حضرت یوسف علیہ السلام کو","حضرت سلیمان علیہ السلام کو","حضرت یحییٰ علیہ السلام کو","حضرت یعقوب علیہ السلام کو"],
["بیماری کی سخت آزمائش میں صبر کی مثال کون سے نبی ہیں؟","حضرت ایوب علیہ السلام","حضرت یونس علیہ السلام","حضرت زکریا علیہ السلام","حضرت الیاس علیہ السلام"],
["مچھلی کے پیٹ میں رہنے والے نبی کون تھے؟","حضرت یونس علیہ السلام","حضرت یوسف علیہ السلام","حضرت ہود علیہ السلام","حضرت صالح علیہ السلام"],
["’کلیم اللہ‘ کس نبی کا لقب ہے؟","حضرت موسیٰ علیہ السلام کا","حضرت عیسیٰ علیہ السلام کا","حضرت ابراہیم علیہ السلام کا","حضرت ہارون علیہ السلام کا"],
["تورات کس نبی پر نازل ہوئی؟","حضرت موسیٰ علیہ السلام پر","حضرت عیسیٰ علیہ السلام پر","حضرت داؤد علیہ السلام پر","حضرت ابراہیم علیہ السلام پر"],
["حضرت موسیٰ علیہ السلام کے بھائی جو خود بھی نبی تھے، کون تھے؟","حضرت ہارون علیہ السلام","حضرت یوشع علیہ السلام","حضرت الیاس علیہ السلام","حضرت زکریا علیہ السلام"],
["فرعون کے مقابلے کے لیے کون سے دو نبی بھیجے گئے؟","حضرت موسیٰ اور حضرت ہارون علیہما السلام","حضرت یوسف اور حضرت بنیامین","حضرت داؤد اور حضرت سلیمان علیہما السلام","حضرت زکریا اور حضرت یحییٰ علیہما السلام"],
["عصا کے سانپ بن جانے کا معجزہ کس نبی کو ملا؟","حضرت موسیٰ علیہ السلام کو","حضرت عیسیٰ علیہ السلام کو","حضرت صالح علیہ السلام کو","حضرت ابراہیم علیہ السلام کو"],
["سمندر کے پھٹنے سے بنی اسرائیل کو نجات کس نبی کے زمانے میں ملی؟","حضرت موسیٰ علیہ السلام کے زمانے میں","حضرت نوح علیہ السلام کے زمانے میں","حضرت یوسف علیہ السلام کے زمانے میں","حضرت سلیمان علیہ السلام کے زمانے میں"],
["زبور کس نبی پر نازل ہوئی؟","حضرت داؤد علیہ السلام پر","حضرت سلیمان علیہ السلام پر","حضرت موسیٰ علیہ السلام پر","حضرت عیسیٰ علیہ السلام پر"],
["لوہے کے نرم ہو جانے کا معجزہ کس نبی کو عطا ہوا؟","حضرت داؤد علیہ السلام کو","حضرت سلیمان علیہ السلام کو","حضرت ایوب علیہ السلام کو","حضرت یوسف علیہ السلام کو"],
["جنات اور ہوا کس نبی کے تابع کیے گئے تھے؟","حضرت سلیمان علیہ السلام کے","حضرت داؤد علیہ السلام کے","حضرت یوسف علیہ السلام کے","حضرت موسیٰ علیہ السلام کے"],
["ملکہ سبا کے پاس خط بھیجنے والے نبی کون تھے؟","حضرت سلیمان علیہ السلام","حضرت داؤد علیہ السلام","حضرت یوسف علیہ السلام","حضرت زکریا علیہ السلام"],
["انجیل کس نبی پر نازل ہوئی؟","حضرت عیسیٰ علیہ السلام پر","حضرت موسیٰ علیہ السلام پر","حضرت یحییٰ علیہ السلام پر","حضرت زکریا علیہ السلام پر"],
["بغیر والد کے پیدا ہونے والے نبی کون تھے؟","حضرت عیسیٰ علیہ السلام","حضرت یحییٰ علیہ السلام","حضرت اسحاق علیہ السلام","حضرت اسماعیل علیہ السلام"],
["حضرت عیسیٰ علیہ السلام کی والدہ کون تھیں؟","حضرت مریم علیہا السلام","حضرت آسیہ","حضرت ہاجرہ","حضرت زلیخا"],
["گہوارے (پالنے) میں لوگوں سے گفتگو کرنے والے نبی کون تھے؟","حضرت عیسیٰ علیہ السلام","حضرت یحییٰ علیہ السلام","حضرت موسیٰ علیہ السلام","حضرت اسماعیل علیہ السلام"],
["حضرت یحییٰ علیہ السلام کے والد کون تھے؟","حضرت زکریا علیہ السلام","حضرت عمران","حضرت الیاس علیہ السلام","حضرت ہارون علیہ السلام"],
["سورہ مریم میں ’ہم نے انہیں بلند مکان پر اٹھا لیا‘ کس نبی کے بارے میں فرمایا گیا؟","حضرت ادریس علیہ السلام کے بارے میں","حضرت الیاس علیہ السلام کے بارے میں","حضرت یحییٰ علیہ السلام کے بارے میں","حضرت زکریا علیہ السلام کے بارے میں"],
["قومِ لوط کی طرف بھیجے گئے نبی کون تھے؟","حضرت لوط علیہ السلام","حضرت ہود علیہ السلام","حضرت صالح علیہ السلام","حضرت شعیب علیہ السلام"],
["اہلِ مدین کی طرف بھیجے گئے نبی کون تھے؟","حضرت شعیب علیہ السلام","حضرت لوط علیہ السلام","حضرت ہود علیہ السلام","حضرت یونس علیہ السلام"],
["’خطیب الانبیاء‘ کس نبی کا لقب ہے؟","حضرت شعیب علیہ السلام کا","حضرت ہود علیہ السلام کا","حضرت صالح علیہ السلام کا","حضرت ابراہیم علیہ السلام کا"],
["حضرت الیاس علیہ السلام کس قوم کی طرف بھیجے گئے تھے؟","بنی اسرائیل کی طرف","قومِ عاد کی طرف","قومِ ثمود کی طرف","اہلِ مدین کی طرف"],
["حضرت عزیر کا ذکر قرآن مجید کی کس سورہ میں آیا ہے؟","سورہ التوبہ میں","سورہ البقرہ میں","سورہ آل عمران میں","سورہ مریم میں"],
["اولوالعزم انبیاء کی مشہور تعداد کتنی ہے؟","پانچ","چار","چھ","سات"],
["ان میں سے کون اولوالعزم انبیاء میں شامل نہیں ہیں؟","حضرت یوسف علیہ السلام","حضرت نوح علیہ السلام","حضرت موسیٰ علیہ السلام","حضرت عیسیٰ علیہ السلام"],
["اللہ تعالیٰ کے آخری نبی کون ہیں؟","حضرت محمد ﷺ","حضرت عیسیٰ علیہ السلام","حضرت موسیٰ علیہ السلام","حضرت ابراہیم علیہ السلام"],
/* 81–110 قرآن مجید */
["قرآن مجید میں کل کتنی سورتیں ہیں؟","114","110","120","99"],
["قرآن مجید کے کل کتنے پارے (اجزاء) ہیں؟","30","28","32","40"],
["قرآن مجید کی سب سے لمبی سورہ کون سی ہے؟","سورہ البقرہ","سورہ آل عمران","سورہ النساء","سورہ المائدہ"],
["قرآن مجید کی سب سے چھوٹی سورہ کون سی ہے؟","سورہ الکوثر","سورہ العصر","سورہ الاخلاص","سورہ الفیل"],
["’ام الکتاب‘ کس سورہ کو کہا جاتا ہے؟","سورہ الفاتحہ کو","سورہ البقرہ کو","سورہ یٰسین کو","سورہ الملک کو"],
["’قلبِ قرآن‘ کس سورہ کو کہا گیا ہے؟","سورہ یٰسین کو","سورہ الرحمٰن کو","سورہ الکہف کو","سورہ الملک کو"],
["’عروس القرآن‘ کس سورہ کا لقب ہے؟","سورہ الرحمٰن کا","سورہ یٰسین کا","سورہ الواقعہ کا","سورہ مریم کا"],
["آیت الکرسی کس سورہ میں ہے؟","سورہ البقرہ میں (آیت 255)","سورہ آل عمران میں","سورہ النساء میں","سورہ الانعام میں"],
["قرآن کی سب سے لمبی آیت (قرض والی آیت) کس سورہ میں ہے؟","سورہ البقرہ میں (آیت 282)","سورہ النساء میں","سورہ المائدہ میں","سورہ التوبہ میں"],
["کس سورہ کے شروع میں بسم اللہ نہیں ہے؟","سورہ التوبہ کے","سورہ الانفال کے","سورہ یونس کے","سورہ ہود کے"],
["کس سورہ میں بسم اللہ سورہ کے اندر آیت کے طور پر بھی آئی ہے؟","سورہ النمل میں","سورہ ہود میں","سورہ یوسف میں","سورہ الکہف میں"],
["مکی سورتیں کن سورتوں کو کہتے ہیں؟","ہجرت سے پہلے نازل ہونے والی سورتوں کو","ہجرت کے بعد نازل ہونے والی سورتوں کو","صرف طائف میں نازل ہونے والی سورتوں کو","صرف مسجدِ حرام میں نازل ہونے والی سورتوں کو"],
["مدنی سورتیں کن سورتوں کو کہتے ہیں؟","ہجرت کے بعد نازل ہونے والی سورتوں کو","ہجرت سے پہلے نازل ہونے والی سورتوں کو","صرف مکہ میں نازل ہونے والی سورتوں کو","صرف مسجدِ نبوی میں نازل ہونے والی سورتوں کو"],
["سورہ الفاتحہ میں کل کتنی آیات ہیں؟","سات","پانچ","آٹھ","دس"],
["قرآن مجید تقریباً کتنے عرصے میں نازل ہوا؟","تقریباً 23 سال میں","10 سال میں","13 سال میں","40 سال میں"],
["مکہ مکرمہ میں قرآن کا نزول تقریباً کتنے سال جاری رہا؟","13 سال","10 سال","23 سال","3 سال"],
["مدینہ منورہ میں قرآن کا نزول تقریباً کتنے سال جاری رہا؟","10 سال","13 سال","7 سال","23 سال"],
["ان میں سے کس سورہ کا آغاز ’الم‘ سے ہوتا ہے؟","سورہ البقرہ کا","سورہ الفاتحہ کا","سورہ یٰسین کا","سورہ الملک کا"],
["سورہ الکہف کے مطابق اصحابِ کہف غار میں کتنے سال سوئے رہے؟","309 سال","100 سال","40 سال","70 سال"],
["ہاتھی والوں (اصحابِ فیل) کا واقعہ کس سورہ میں بیان ہوا ہے؟","سورہ الفیل میں","سورہ قریش میں","سورہ الھمزہ میں","سورہ العصر میں"],
["ابو لہب کا ذکر کس سورہ میں آیا ہے؟","سورہ المسد (اللہب) میں","سورہ الفیل میں","سورہ الکافرون میں","سورہ النصر میں"],
["سورہ الاخلاص کا مرکزی موضوع کیا ہے؟","اللہ تعالیٰ کی توحید","نماز کے احکام","روزے کے احکام","حج کے احکام"],
["حضرت یوسف علیہ السلام کا واقعہ تفصیل سے کس سورہ میں بیان ہوا ہے؟","سورہ یوسف میں","سورہ ہود میں","سورہ القصص میں","سورہ طٰہٰ میں"],
["حضرت موسیٰ اور حضرت خضر علیہما السلام کا واقعہ کس سورہ میں ہے؟","سورہ الکہف میں","سورہ طٰہٰ میں","سورہ القصص میں","سورہ الاعراف میں"],
["کس سورہ کا نام حضرت عیسیٰ علیہ السلام کی والدہ کے نام پر ہے؟","سورہ مریم کا","سورہ النساء کا","سورہ الاحزاب کا","سورہ المجادلہ کا"],
["قرآن مجید میں کسی خاتون کے نام پر واحد سورہ کون سی ہے؟","سورہ مریم","سورہ النساء","سورہ الاحزاب","سورہ الممتحنہ"],
["قرآن مجید کی آیات کی مشہور تعداد کتنی ہے؟","6,236","5,000","7,000","6,666"],
["قرآن مجید میں نام کے ساتھ سب سے زیادہ ذکر کس نبی کا آیا ہے؟","حضرت موسیٰ علیہ السلام کا","حضرت ابراہیم علیہ السلام کا","حضرت نوح علیہ السلام کا","حضرت عیسیٰ علیہ السلام کا"],
["’محمد‘ نام قرآن مجید میں کتنی بار آیا ہے؟","چار بار","پانچ بار","تین بار","دس بار"],
["مصحف کو معیاری شکل میں یکجا کر کے اس کی نقول مختلف شہروں میں بھیجنے والے خلیفہ کون تھے؟","حضرت عثمان غنی","حضرت عمر بن خطاب","حضرت علی بن ابی طالب","حضرت ابوبکر صدیق"],
/* 111–140 صحابہ کرام */
["مسلمانوں کے پہلے خلیفہ کون تھے؟","حضرت ابوبکر صدیق","حضرت عمر بن خطاب","حضرت عثمان بن عفان","حضرت علی بن ابی طالب"],
["مسلمانوں کے دوسرے خلیفہ کون تھے؟","حضرت عمر بن خطاب","حضرت ابوبکر صدیق","حضرت علی بن ابی طالب","حضرت عثمان بن عفان"],
["مسلمانوں کے تیسرے خلیفہ کون تھے؟","حضرت عثمان بن عفان","حضرت علی بن ابی طالب","حضرت عمر بن خطاب","حضرت طلحہ بن عبیداللہ"],
["مسلمانوں کے چوتھے خلیفہ کون تھے؟","حضرت علی بن ابی طالب","حضرت حسن بن علی","حضرت معاویہ بن ابی سفیان","حضرت عثمان بن عفان"],
["’الصدیق‘ کس صحابی کا لقب ہے؟","حضرت ابوبکر کا","حضرت عمر کا","حضرت عثمان کا","حضرت علی کا"],
["’الفاروق‘ کس صحابی کا لقب ہے؟","حضرت عمر بن خطاب کا","حضرت ابوبکر کا","حضرت حمزہ کا","حضرت خالد بن ولید کا"],
["’ذوالنورین‘ کس صحابی کا لقب ہے؟","حضرت عثمان بن عفان کا","حضرت علی بن ابی طالب کا","حضرت طلحہ بن عبیداللہ کا","حضرت زبیر بن عوام کا"],
["’حیدر‘ کس کا مشہور لقب ہے؟","حضرت علی بن ابی طالب کا","حضرت حمزہ کا","حضرت جعفر بن ابی طالب کا","حضرت خالد بن ولید کا"],
["حضرت علی بن ابی طالب کے والد کون تھے؟","حضرت ابو طالب","حضرت عباس","حضرت حمزہ","حضرت عبدالمطلب"],
["حضرت علی بن ابی طالب کی والدہ کون تھیں؟","حضرت فاطمہ بنت اسد","حضرت آمنہ بنت وہب","حضرت خدیجہ بنت خویلد","حضرت حلیمہ سعدیہ"],
["حضرت علی کا حضرت محمد ﷺ سے کیا رشتہ تھا؟","چچا زاد بھائی اور داماد","ماموں","حقیقی بھائی","بیٹا"],
["حضرت علی بن ابی طالب کی زوجہ کون تھیں؟","حضرت فاطمہ الزہرا","حضرت عائشہ","حضرت حفصہ","حضرت زینب بنت جحش"],
["حضرت علی کے مشہور بیٹے کون تھے؟","حضرت حسن اور حضرت حسین","حضرت قاسم اور حضرت عبداللہ","حضرت حمزہ اور حضرت عباس","حضرت طلحہ اور حضرت زبیر"],
["غزوہ خیبر میں نبی کریم ﷺ نے جھنڈا کس صحابی کو عطا فرمایا تھا؟","حضرت علی بن ابی طالب کو","حضرت عمر بن خطاب کو","حضرت ابوبکر صدیق کو","حضرت خالد بن ولید کو"],
["حضرت علی بن ابی طالب کی شہادت کہاں ہوئی؟","کوفہ میں","مدینہ منورہ میں","مکہ مکرمہ میں","دمشق میں"],
["حضرت علی بن ابی طالب نے اپنی خلافت کا دارالحکومت کس شہر کو بنایا؟","کوفہ کو","مدینہ منورہ کو","بصرہ کو","دمشق کو"],
["غزوہ احد کے شہداء کے سردار (سید الشہداء) کون تھے؟","حضرت حمزہ بن عبدالمطلب","حضرت جعفر بن ابی طالب","حضرت مصعب بن عمیر","حضرت سعد بن معاذ"],
["اسلام کی پہلی شہید خاتون کون تھیں؟","حضرت سمیہ بنت خیاط","حضرت خدیجہ بنت خویلد","حضرت فاطمہ الزہرا","حضرت نسیبہ بنت کعب"],
["اسلام کے پہلے مؤذن کون تھے؟","حضرت بلال حبشی","حضرت زید بن حارثہ","حضرت عمار بن یاسر","حضرت سلمان فارسی"],
["’سیف اللہ‘ (اللہ کی تلوار) کس صحابی کا لقب ہے؟","حضرت خالد بن ولید کا","حضرت علی بن ابی طالب کا","حضرت حمزہ کا","حضرت سعد بن ابی وقاص کا"],
["’امین الامت‘ کس صحابی کا لقب ہے؟","حضرت ابو عبیدہ بن جراح کا","حضرت معاذ بن جبل کا","حضرت زید بن ثابت کا","حضرت ابی بن کعب کا"],
["قرآن مجید جمع کرنے والی کمیٹی کے سربراہ کون سے صحابی تھے؟","حضرت زید بن ثابت","حضرت معاویہ بن ابی سفیان","حضرت علی بن ابی طالب","حضرت ابی بن کعب"],
["’عشرہ مبشرہ‘ کتنے صحابہ کو کہا جاتا ہے؟","دس صحابہ کو","چار صحابہ کو","سات صحابہ کو","بارہ صحابہ کو"],
["ان میں سے کون عشرہ مبشرہ میں شامل ہیں؟","حضرت طلحہ بن عبیداللہ","حضرت بلال حبشی","حضرت عمار بن یاسر","حضرت سلمان فارسی"],
["حضرت حسن بن علی نے کس سے صلح کر کے خلافت ان کے سپرد کی تھی؟","حضرت معاویہ بن ابی سفیان سے","یزید بن معاویہ سے","حضرت عمرو بن عاص سے","مروان بن حکم سے"],
["حضرت حسین بن علی کی شہادت کہاں ہوئی؟","کربلا کے میدان میں","کوفہ شہر کے اندر","مدینہ منورہ میں","دمشق میں"],
["واقعہ کربلا کس ہجری سال میں پیش آیا؟","61 ہجری میں","40 ہجری میں","11 ہجری میں","73 ہجری میں"],
["’ام المؤمنین‘ کا لقب کن کے لیے استعمال ہوتا ہے؟","نبی کریم ﷺ کی ازواجِ مطہرات کے لیے","تمام صحابیات کے لیے","حضرت فاطمہ الزہرا کے لیے","حضرت مریم کے لیے"],
["سب سے زیادہ احادیث روایت کرنے والے صحابی کون ہیں؟","حضرت ابوہریرہ","حضرت عبداللہ بن عباس","حضرت انس بن مالک","حضرت عائشہ"],
["دارِ ارقم، جہاں ابتدائی مسلمان چھپ کر جمع ہوتے تھے، کہاں تھا؟","مکہ مکرمہ میں","مدینہ منورہ میں","طائف میں","خیبر میں"],
/* 141–165 غزوات و تاریخ */
["غزوہ بدر کس ہجری سال میں ہوا؟","2 ہجری میں","1 ہجری میں","3 ہجری میں","5 ہجری میں"],
["مشہور روایت کے مطابق غزوہ بدر رمضان کی کس تاریخ کو ہوا؟","17 رمضان کو","1 رمضان کو","27 رمضان کو","10 رمضان کو"],
["غزوہ بدر میں مسلمانوں کی تعداد تقریباً کتنی تھی؟","313","1000","700","3000"],
["غزوہ بدر میں قریش کے لشکر کی تعداد تقریباً کتنی تھی؟","1000","313","300","10000"],
["غزوہ احد کس ہجری سال میں ہوا؟","3 ہجری میں","2 ہجری میں","5 ہجری میں","8 ہجری میں"],
["غزوہ احد میں نبی کریم ﷺ نے تیر اندازوں کو کس پہاڑی پر مقرر فرمایا تھا؟","جبلِ عینین (تیر اندازوں والی پہاڑی) پر","جبلِ احد کی چوٹی پر","جبلِ ثور پر","جبلِ حرا پر"],
["غزوہ خندق (احزاب) کس ہجری سال میں ہوا؟","5 ہجری میں","3 ہجری میں","6 ہجری میں","8 ہجری میں"],
["مدینہ کے گرد خندق کھودنے کا مشورہ کس صحابی نے دیا تھا؟","حضرت سلمان فارسی نے","حضرت ابوبکر صدیق نے","حضرت عمر بن خطاب نے","حضرت علی بن ابی طالب نے"],
["صلحِ حدیبیہ کس ہجری سال میں ہوئی؟","6 ہجری میں","5 ہجری میں","7 ہجری میں","8 ہجری میں"],
["فتحِ مکہ کس ہجری سال میں ہوئی؟","8 ہجری میں","6 ہجری میں","9 ہجری میں","10 ہجری میں"],
["مشہور روایت کے مطابق فتحِ مکہ رمضان کی کس تاریخ کو ہوئی؟","20 رمضان کو","1 رمضان کو","10 رمضان کو","27 رمضان کو"],
["غزوہ حنین کب ہوا؟","فتحِ مکہ کے بعد اسی سال","غزوہ بدر کے بعد","غزوہ خندق کے بعد","غزوہ تبوک کے بعد"],
["غزوہ تبوک میں مسلمان لشکر کس سمت روانہ ہوا تھا؟","شام کی طرف، رومی سرحد کی جانب","یمن کی طرف","فارس کی طرف","مصر کی طرف"],
["غزوہ خیبر کس ہجری سال میں ہوا؟","7 ہجری میں","5 ہجری میں","8 ہجری میں","2 ہجری میں"],
["جنگِ موتہ میں مسلمانوں کا مقابلہ کس سے تھا؟","رومیوں سے","فارسیوں سے","قریش سے","اہلِ خیبر سے"],
["جنگِ موتہ میں سب سے پہلے شہید ہونے والے کمانڈر کون تھے؟","حضرت زید بن حارثہ","حضرت جعفر بن ابی طالب","حضرت عبداللہ بن رواحہ","حضرت خالد بن ولید"],
["جنگِ قادسیہ میں مسلمانوں کے سپہ سالار کون تھے؟","حضرت سعد بن ابی وقاص","حضرت خالد بن ولید","حضرت ابو عبیدہ بن جراح","حضرت عمرو بن عاص"],
["جنگِ یرموک میں مسلمانوں کا مقابلہ کس سلطنت سے تھا؟","رومی (بازنطینی) سلطنت سے","فارس کی سلطنت سے","منگولوں سے","صلیبیوں سے"],
["مصر فتح کرنے والے مسلمان سپہ سالار کون تھے؟","حضرت عمرو بن عاص","حضرت خالد بن ولید","حضرت سعد بن ابی وقاص","حضرت معاویہ بن ابی سفیان"],
["’جبل الطارق‘ کا نام کس مسلمان سپہ سالار سے منسوب ہے؟","طارق بن زیاد سے","موسیٰ بن نصیر سے","عبدالرحمن الداخل سے","یوسف بن تاشفین سے"],
["حضرت عمر کے دور میں بیت المقدس کی چابیاں کس نے ان کے حوالے کی تھیں؟","وہاں کے پادری صفرونیوس نے","ہرقل نے","مقوقس نے","کسریٰ نے"],
["مسلمانوں کا پہلا بحری بیڑا کس خلیفہ کے دور میں تیار ہوا؟","حضرت عثمان غنی کے دور میں","حضرت ابوبکر صدیق کے دور میں","حضرت عمر بن خطاب کے دور میں","حضرت علی بن ابی طالب کے دور میں"],
["ہجری تقویم کا آغاز باقاعدہ طور پر کس خلیفہ نے مقرر کیا؟","حضرت عمر بن خطاب نے","حضرت ابوبکر صدیق نے","حضرت عثمان غنی نے","حضرت علی بن ابی طالب نے"],
["محکمہ دیوان (رجسٹر کا نظام) کس خلیفہ نے قائم کیا؟","حضرت عمر بن خطاب نے","حضرت عثمان غنی نے","حضرت علی بن ابی طالب نے","حضرت معاویہ بن ابی سفیان نے"],
["کوفہ اور بصرہ کے شہر کس خلیفہ کے دور میں آباد ہوئے؟","حضرت عمر بن خطاب کے دور میں","حضرت ابوبکر صدیق کے دور میں","حضرت عثمان غنی کے دور میں","حضرت علی بن ابی طالب کے دور میں"],
/* 166–200 اسلام کی بنیادی باتیں */
["اسلام کے ارکان کتنے ہیں؟","پانچ","چار","چھ","سات"],
["اسلام کا پہلا رکن کیا ہے؟","کلمہ شہادت","نماز","روزہ","زکوٰۃ"],
["دن میں فرض نمازیں کتنی ہیں؟","پانچ","تین","چار","سات"],
["فجر کی فرض رکعتیں کتنی ہیں؟","دو","چار","تین","ایک"],
["مغرب کی فرض رکعتیں کتنی ہیں؟","تین","دو","چار","پانچ"],
["جمعہ کی فرض رکعتیں کتنی ہیں؟","دو","چار","تین","ایک"],
["فرض روزے کس مہینے میں رکھے جاتے ہیں؟","رمضان المبارک میں","شعبان میں","محرم میں","ذوالحجہ میں"],
["لیلۃ القدر کس مہینے میں آتی ہے؟","رمضان المبارک میں","رجب میں","شعبان میں","محرم میں"],
["حج کس اسلامی مہینے میں ادا کیا جاتا ہے؟","ذوالحجہ میں","رمضان میں","محرم میں","صفر میں"],
["یومِ عرفہ ذوالحجہ کی کس تاریخ کو ہوتا ہے؟","9 ذوالحجہ کو","8 ذوالحجہ کو","10 ذوالحجہ کو","1 ذوالحجہ کو"],
["عید الاضحیٰ کس تاریخ کو منائی جاتی ہے؟","10 ذوالحجہ کو","9 ذوالحجہ کو","1 شوال کو","15 شعبان کو"],
["عید الفطر کس تاریخ کو منائی جاتی ہے؟","1 شوال کو","1 رمضان کو","10 ذوالحجہ کو","12 ربیع الاول کو"],
["مال پر زکوٰۃ کی مشہور شرح کتنی ہے؟","ڈھائی فیصد","پانچ فیصد","دس فیصد","بیس فیصد"],
["نماز میں رخ کس طرف کیا جاتا ہے؟","مکہ مکرمہ میں خانہ کعبہ کی طرف","بیت المقدس کی طرف","مسجدِ نبوی کی طرف","مسجدِ قبا کی طرف"],
["مسلمانوں کا پہلا قبلہ کون سا تھا؟","بیت المقدس","خانہ کعبہ","مسجدِ قبا","مسجدِ نبوی"],
["مسجدِ اقصیٰ کہاں واقع ہے؟","بیت المقدس میں","مکہ مکرمہ میں","مدینہ منورہ میں","دمشق میں"],
["وحی لانے والے فرشتے کون ہیں؟","حضرت جبرائیل علیہ السلام","حضرت میکائیل علیہ السلام","حضرت اسرافیل علیہ السلام","حضرت مالک علیہ السلام"],
["بارش اور رزق کے انتظام پر مقرر فرشتے کون ہیں؟","حضرت میکائیل علیہ السلام","حضرت جبرائیل علیہ السلام","حضرت اسرافیل علیہ السلام","حضرت رضوان علیہ السلام"],
["قیامت کے دن صور پھونکنے والے فرشتے کون ہیں؟","حضرت اسرافیل علیہ السلام","حضرت میکائیل علیہ السلام","حضرت جبرائیل علیہ السلام","حضرت مالک علیہ السلام"],
["جہنم کے داروغہ فرشتے کا نام کیا ہے؟","حضرت مالک علیہ السلام","حضرت رضوان علیہ السلام","حضرت منکر علیہ السلام","حضرت نکیر علیہ السلام"],
["جنت کے داروغہ فرشتے کا مشہور نام کیا ہے؟","حضرت رضوان علیہ السلام","حضرت مالک علیہ السلام","حضرت جبرائیل علیہ السلام","حضرت میکائیل علیہ السلام"],
["ان میں سے کون سی کتاب آسمانی کتابوں میں شامل نہیں ہے؟","وید","تورات","زبور","انجیل"],
["ایمان کے ارکان کتنے ہیں؟","چھ","پانچ","سات","چار"],
["ان میں سے کون سی چیز ایمان کے ارکان میں شامل ہے؟","تقدیر پر ایمان","حج","روزہ","زکوٰۃ"],
["کلمہ طیبہ کا درست معنی کیا ہے؟","اللہ کے سوا کوئی معبود نہیں، محمد ﷺ اللہ کے رسول ہیں","اللہ سب سے بڑا ہے","تمام تعریفیں اللہ کے لیے ہیں","میں گواہی دیتا ہوں کہ نماز فرض ہے"],
["اذان میں ’حَیَّ عَلَی الْفَلَاح‘ کا معنی کیا ہے؟","کامیابی کی طرف آؤ","نماز کی طرف آؤ","اللہ سب سے بڑا ہے","میں گواہی دیتا ہوں"],
["سورہ المائدہ کے مطابق وضو کے فرائض کتنے مشہور ہیں؟","چار","تین","پانچ","سات"],
["تیمم کس چیز سے کیا جاتا ہے؟","پاک مٹی سے","پانی سے","راکھ سے","نمک سے"],
["مسجدِ حرام کہاں واقع ہے؟","مکہ مکرمہ میں","مدینہ منورہ میں","بیت المقدس میں","طائف میں"],
["مسجدِ نبوی کہاں واقع ہے؟","مدینہ منورہ میں","مکہ مکرمہ میں","کوفہ میں","دمشق میں"],
["حدیث میں بیان کردہ تین خاص مساجد میں کون سی مسجد شامل نہیں ہے؟","مسجدِ قبا","مسجدِ حرام","مسجدِ نبوی","مسجدِ اقصیٰ"],
["آبِ زمزم کا کنواں کہاں ہے؟","مکہ مکرمہ میں مسجدِ حرام کے قریب","مدینہ منورہ میں","منیٰ میں","عرفات میں"],
["صفا اور مروہ کے درمیان سعی کہاں کی جاتی ہے؟","مکہ مکرمہ میں","مدینہ منورہ میں","منیٰ میں","مزدلفہ میں"],
["رمیِ جمرات (شیطان کو کنکریاں مارنا) کہاں کیا جاتا ہے؟","منیٰ میں","عرفات میں","مزدلفہ میں","مکہ شہر کے اندر"],
["حج میں مزدلفہ کی رات کب گزاری جاتی ہے؟","9 ذوالحجہ کو عرفہ کے دن غروبِ آفتاب کے بعد والی رات","8 ذوالحجہ کی رات","10 ذوالحجہ کی رات","11 ذوالحجہ کی رات"]
];
var qaState = {cat:-1, query:""};
var testState = {phase:"intro", range:null, qs:[], picks:{}};

function qaCardHTML(i){
  var q=QA[i];
  return '<article class="qa-card"><div class="qa-top"><span class="qa-num">'+(i+1)+'</span>'+
    '<span class="qa-cat-tag" lang="ur" dir="rtl">'+esc(qaCat(i))+'</span></div>'+
    '<p class="qa-q" lang="ur" dir="rtl">'+esc(q[0])+'</p>'+
    '<p class="qa-a" lang="ur" dir="rtl"><b>جواب:</b> '+esc(q[1])+'</p></article>';
}
function qaListHTML(){
  var query=norm(qaState.query), out=[];
  for(var i=0;i<QA.length;i++){
    if(qaState.cat>-1&&(i<QA_CATS[qaState.cat][0]||i>=QA_CATS[qaState.cat][1]))continue;
    if(query&&norm(QA[i][0]+" "+QA[i][1]).indexOf(query)<0)continue;
    out.push(qaCardHTML(i));
  }
  if(!out.length)return '<div class="card empty" style="grid-column:1/-1"><div class="e-ar">۞</div>'+
    '<span class="ur" lang="ur" dir="rtl">اس تلاش سے کوئی سوال نہیں ملا۔</span></div>';
  return out.join("");
}
function qaCountText(){
  var n=0, query=norm(qaState.query);
  for(var i=0;i<QA.length;i++){
    if(qaState.cat>-1&&(i<QA_CATS[qaState.cat][0]||i>=QA_CATS[qaState.cat][1]))continue;
    if(query&&norm(QA[i][0]+" "+QA[i][1]).indexOf(query)<0)continue;
    n++;
  }
  return n+" of "+QA.length+" questions";
}
function qaHTML(){
  var cats='<button class="qa-cat'+(qaState.cat===-1?" on":"")+'" data-action="qa-cat" data-c="-1" lang="ur" dir="rtl">تمام سوالات</button>'+
    QA_CATS.map(function(c,k){
      return '<button class="qa-cat'+(qaState.cat===k?" on":"")+'" data-action="qa-cat" data-c="'+k+'" lang="ur" dir="rtl">'+esc(c[2])+'</button>';
    }).join("");
  return '<div class="wrap"><section class="qa-head" style="margin-top:34px">'+
   '<div class="sec-head"><div><h2><span class="ur" lang="ur" dir="rtl">سوال جواب</span></h2>'+
   '<p>200 questions about Islam in Urdu — Prophet Muhammad ﷺ, all the Prophets, the Quran, the Sahaba, the battles and the basics of Islam, each with its correct answer.</p></div>'+
   '<button class="btn gold" data-action="nav" data-view="test">'+I.clipboard+' Start Test · <span class="ur" lang="ur">ٹیسٹ</span></button></div>'+
   '<div class="filter-row"><label class="search-box">'+I.search+
     '<input id="qaSearch" type="search" placeholder="Search questions… سوال تلاش کریں" value="'+esc(qaState.query)+'" aria-label="Search questions"></label></div>'+
   '<div class="qa-cats">'+cats+'</div>'+
   '<p class="qa-count" id="qaCount">'+qaCountText()+'</p>'+
   '<div class="qa-list" id="qaList">'+qaListHTML()+'</div></section>'+footerHTML()+'</div>';
}

function testRanges(){
  var out=[];
  for(var s=0;s<QA.length;s+=50)out.push([s,Math.min(s+50,QA.length)]);
  return out;
}
function shuffle(a){
  for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}
  return a;
}
function startTestRange(s,e){
  var pool=[];
  for(var i=s;i<e;i++)pool.push(i);
  shuffle(pool);
  testState.range=[s,e];
  testState.qs=pool.slice(0,Math.min(20,pool.length)).map(function(idx){
    var q=QA[idx];
    return {idx:idx, options:shuffle([q[1],q[2],q[3],q[4]])};
  });
  testState.picks={};
  testState.phase="run";
  render(); window.scrollTo({top:0});
}
function testAnswered(){
  return Object.keys(testState.picks).length;
}
function testHTML(){
  var h='<div class="wrap">';
  if(testState.phase==="intro"){
    h+='<div class="test-hero"><div class="t-ur" lang="ur" dir="rtl">ٹیسٹ</div>'+
      '<p><span class="ur" lang="ur" dir="rtl">سوال جواب کے 200 سوالات میں سے ٹیسٹ دیں۔ پہلے سوالات کا حصہ منتخب کریں، پھر اسی حصے میں سے 20 سوالات آئیں گے۔ ہر سوال کے 5 نمبر، کل 100 نمبر۔</span></p>'+
      '<button class="test-start" data-action="test-start">Start Test · <span class="ur" lang="ur">ٹیسٹ شروع کریں</span></button>'+
      '<div class="test-facts">'+
        '<div class="hstat"><b>20</b><span>Questions</span></div>'+
        '<div class="hstat"><b>100</b><span>Marks</span></div>'+
        '<div class="hstat"><b>5</b><span>Marks each</span></div>'+
        '<div class="hstat"><b>200</b><span class="ur" lang="ur">سوال جواب</span></div>'+
      '</div></div>'+
      '<div style="text-align:center;margin-top:22px"><button class="btn" data-action="nav" data-view="qa">'+I.help+
      ' <span class="ur" lang="ur">پہلے سوال جواب پڑھ لیں</span></button></div>';
  }else if(testState.phase==="range"){
    h+='<section style="margin-top:34px"><div class="sec-head"><div>'+
      '<h2><span class="ur" lang="ur" dir="rtl" style="font-family:\'Noto Nastaliq Urdu\',serif;color:var(--gold);font-size:1.9rem;line-height:1.9">سوالات کا حصہ منتخب کریں</span></h2>'+
      '<p>Choose a range of 50 questions. The test will pick 20 questions at random from that range only.</p></div></div>'+
      '<div class="range-grid">'+testRanges().map(function(r){
        return '<button class="range-card" data-action="test-range" data-s="'+r[0]+'" data-e="'+r[1]+'">'+
          '<div class="r-big">'+(r[0]+1)+' – '+r[1]+'</div>'+
          '<div class="r-ur" lang="ur" dir="rtl">سوال '+(r[0]+1)+' تا '+r[1]+'</div></button>';
      }).join("")+'</div>'+
      '<div style="margin-top:24px;display:flex;gap:10px;flex-wrap:wrap">'+
      '<button class="btn" data-action="test-back">'+I.arrowL+' Back</button>'+
      '<button class="btn" data-action="nav" data-view="qa">'+I.help+' <span class="ur" lang="ur">سوال جواب</span></button></div></section>';
  }else if(testState.phase==="run"){
    var r=testState.range;
    h+='<div class="test-bar"><div class="tb-row">'+
      '<span class="tb-title" lang="ur" dir="rtl">ٹیسٹ — سوال '+(r[0]+1)+' تا '+r[1]+'</span>'+
      '<span class="tb-meta" id="testProgress">'+testAnswered()+' / '+testState.qs.length+' answered · 100 marks</span></div>'+
      '<div class="progress-track"><div class="progress-fill" id="testProgFill" style="width:'+
        (testState.qs.length?testAnswered()/testState.qs.length*100:0)+'%"></div></div></div>';
    h+=testState.qs.map(function(tq,qi){
      var q=QA[tq.idx], letters=["A","B","C","D"];
      return '<article class="test-q"><div class="qa-top"><span class="qa-num">'+(qi+1)+'</span>'+
        '<span class="qa-cat-tag" lang="ur" dir="rtl">'+esc(qaCat(tq.idx))+' · سوال نمبر '+(tq.idx+1)+'</span></div>'+
        '<p class="qa-q" lang="ur" dir="rtl">'+esc(q[0])+'</p>'+
        '<div class="test-opts">'+tq.options.map(function(opt,oi){
          var picked=testState.picks[qi]===opt;
          return '<button class="test-opt'+(picked?" picked":"")+'" data-action="test-pick" data-q="'+qi+'" data-o="'+oi+'" '+
            'aria-pressed="'+picked+'" lang="ur" dir="rtl"><span class="o-letter">'+letters[oi]+'</span><span>'+esc(opt)+'</span></button>';
        }).join("")+'</div></article>';
    }).join("");
    h+='<button class="test-submit" data-action="test-submit">Submit Test · <span class="ur" lang="ur">نتیجہ دیکھیں</span></button>'+
      '<div style="text-align:center;margin-top:16px"><button class="btn" data-action="test-back">'+I.arrowL+
      ' <span class="ur" lang="ur">ٹیسٹ چھوڑ کر واپس جائیں</span></button></div>';
  }else{ /* result */
    var correct=[], wrong=[];
    testState.qs.forEach(function(tq,qi){
      var q=QA[tq.idx], pick=testState.picks[qi];
      if(pick===q[1])correct.push({tq:tq,pick:pick});
      else wrong.push({tq:tq,pick:pick});
    });
    var score=correct.length*5;
    var msg=score===100?"ماشاء اللہ! تمام جوابات درست ہیں۔":
            score>=80?"بہت خوب! آپ نے عمدہ کارکردگی دکھائی۔":
            score>=50?"اچھی کوشش! غلط جوابات نیچے درست جواب کے ساتھ دیے گئے ہیں۔":
            "کوئی بات نہیں — سوال جواب دوبارہ پڑھ کر پھر ٹیسٹ دیں، ان شاء اللہ بہتر ہوگا۔";
    h+='<div class="result-score"><div class="rs-ur" lang="ur" dir="rtl">آپ کا نتیجہ</div>'+
      '<div class="rs-big">'+score+'<small> / 100</small></div>'+
      '<div class="rs-msg" lang="ur" dir="rtl">'+esc(msg)+'</div>'+
      '<div class="rs-facts">'+
        '<div class="hstat"><b>'+correct.length+'</b><span>Correct ✓</span></div>'+
        '<div class="hstat"><b>'+wrong.length+'</b><span>Wrong ✗</span></div>'+
        '<div class="hstat"><b>'+(testState.range[0]+1)+'–'+testState.range[1]+'</b><span>Range</span></div>'+
      '</div></div>'+
      '<div class="result-actions">'+
        '<button class="btn primary" data-action="test-again">'+I.clipboard+' <span class="ur" lang="ur">اسی حصے کا دوبارہ ٹیسٹ</span></button>'+
        '<button class="btn gold" data-action="test-start"><span class="ur" lang="ur">دوسرا حصہ منتخب کریں</span></button>'+
        '<button class="btn" data-action="nav" data-view="qa">'+I.help+' <span class="ur" lang="ur">سوال جواب پڑھیں</span></button>'+
      '</div>';
    h+='<div class="res-sec"><h3 class="good" lang="ur" dir="rtl">✓ درست جوابات ('+correct.length+')</h3>'+
      (correct.length?correct.map(function(it){
        var q=QA[it.tq.idx];
        return '<div class="res-item good"><p class="qa-q" lang="ur" dir="rtl">'+esc(q[0])+'</p>'+
          '<p class="res-line" lang="ur" dir="rtl"><span class="ok">آپ کا جواب ✓:</span> '+esc(it.pick)+'</p></div>';
      }).join(""):'<div class="res-none"><span class="ur" lang="ur" dir="rtl">کوئی جواب درست نہیں ہوا۔</span></div>')+'</div>';
    h+='<div class="res-sec"><h3 class="bad" lang="ur" dir="rtl">✗ غلط جوابات ('+wrong.length+')</h3>'+
      (wrong.length?wrong.map(function(it){
        var q=QA[it.tq.idx];
        return '<div class="res-item bad"><p class="qa-q" lang="ur" dir="rtl">'+esc(q[0])+'</p>'+
          '<p class="res-line" lang="ur" dir="rtl"><span class="wrong">آپ کا جواب ✗:</span> '+
            (it.pick?esc(it.pick):'<span class="wrong">جواب نہیں دیا</span>')+'</p>'+
          '<p class="res-line" lang="ur" dir="rtl"><span class="ok">درست جواب ✓:</span> '+esc(q[1])+'</p></div>';
      }).join(""):'<div class="res-none"><span class="ur" lang="ur" dir="rtl">ماشاء اللہ! کوئی جواب غلط نہیں ہوا۔</span></div>')+'</div>';
  }
  return h+footerHTML()+'</div>';
}

/* ================= حدیث — Sahih al-Bukhari =================
   A large curated collection of well-known authentic hadiths from
   Sahih al-Bukhari, each with the Arabic text, its Urdu translation
   (tarjuma), the narrator and the exact reference (book + number).
   Sahih al-Bukhari holds 7,500+ narrations in total, so more will be
   added book by book, in shaa Allah.
   Entry: [category, narrator (Urdu), Arabic, Urdu tarjuma, reference] */
var HADITH_CATS = [
 "ایمان و اسلام","علم و قرآن","طہارت و وضو","نماز","زکوٰۃ و صدقہ","روزہ",
 "حج و حرمین","اخلاق و آداب","دعا و ذکر","کھانا، لباس و روزمرہ",
 "گھر و خاندان","تجارت و معاملات","صحابہ و فضائل","آخرت و دل کی نرمی"
];
var HADITH = [
/* ایمان و اسلام */
[0,"حضرت عمر بن خطاب رضی اللہ عنہ","إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى، فَمَنْ كَانَتْ هِجْرَتُهُ إِلَى دُنْيَا يُصِيبُهَا أَوْ إِلَى امْرَأَةٍ يَنْكِحُهَا فَهِجْرَتُهُ إِلَى مَا هَاجَرَ إِلَيْهِ","اعمال کا دارومدار نیتوں پر ہے اور ہر شخص کو وہی ملے گا جس کی اس نے نیت کی۔ پس جس کی ہجرت دنیا حاصل کرنے یا کسی عورت سے نکاح کرنے کے لیے ہو، تو اس کی ہجرت اسی چیز کی طرف ہے جس کی طرف اس نے ہجرت کی۔","صحیح بخاری · کتاب بدء الوحی · حدیث 1"],
[0,"حضرت عبداللہ بن عمر رضی اللہ عنہما","بُنِيَ الإِسْلاَمُ عَلَى خَمْسٍ: شَهَادَةِ أَنْ لاَ إِلَهَ إِلاَّ اللَّهُ وَأَنَّ مُحَمَّدًا رَسُولُ اللَّهِ، وَإِقَامِ الصَّلاَةِ، وَإِيتَاءِ الزَّكَاةِ، وَالْحَجِّ، وَصَوْمِ رَمَضَانَ","اسلام کی بنیاد پانچ چیزوں پر ہے: گواہی دینا کہ اللہ کے سوا کوئی معبود نہیں اور محمد ﷺ اللہ کے رسول ہیں، نماز قائم کرنا، زکوٰۃ دینا، حج کرنا اور رمضان کے روزے رکھنا۔","صحیح بخاری · کتاب الایمان · حدیث 8"],
[0,"حضرت ابوہریرہ رضی اللہ عنہ","الإِيمَانُ بِضْعٌ وَسِتُّونَ شُعْبَةً، وَالْحَيَاءُ شُعْبَةٌ مِنَ الإِيمَانِ","ایمان کی ساٹھ سے زیادہ شاخیں ہیں اور حیا بھی ایمان کی ایک شاخ ہے۔","صحیح بخاری · کتاب الایمان · حدیث 9"],
[0,"حضرت عبداللہ بن عمرو رضی اللہ عنہما","الْمُسْلِمُ مَنْ سَلِمَ الْمُسْلِمُونَ مِنْ لِسَانِهِ وَيَدِهِ، وَالْمُهَاجِرُ مَنْ هَجَرَ مَا نَهَى اللَّهُ عَنْهُ","مسلمان وہ ہے جس کی زبان اور ہاتھ سے دوسرے مسلمان محفوظ رہیں، اور مہاجر وہ ہے جو ان چیزوں کو چھوڑ دے جن سے اللہ نے منع فرمایا ہے۔","صحیح بخاری · کتاب الایمان · حدیث 10"],
[0,"حضرت انس بن مالک رضی اللہ عنہ","لاَ يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ","تم میں سے کوئی شخص اس وقت تک (کامل) ایمان والا نہیں ہو سکتا جب تک وہ اپنے بھائی کے لیے بھی وہی پسند نہ کرے جو اپنے لیے پسند کرتا ہے۔","صحیح بخاری · کتاب الایمان · حدیث 13"],
[0,"حضرت انس بن مالک رضی اللہ عنہ","لاَ يُؤْمِنُ أَحَدُكُمْ حَتَّى أَكُونَ أَحَبَّ إِلَيْهِ مِنْ وَالِدِهِ وَوَلَدِهِ وَالنَّاسِ أَجْمَعِينَ","تم میں سے کوئی اس وقت تک ایمان والا نہیں ہو سکتا جب تک میں اس کے نزدیک اس کے والد، اس کی اولاد اور تمام لوگوں سے زیادہ محبوب نہ ہو جاؤں۔","صحیح بخاری · کتاب الایمان · حدیث 15"],
[0,"حضرت انس بن مالک رضی اللہ عنہ","ثَلاَثٌ مَنْ كُنَّ فِيهِ وَجَدَ حَلاَوَةَ الإِيمَانِ: أَنْ يَكُونَ اللَّهُ وَرَسُولُهُ أَحَبَّ إِلَيْهِ مِمَّا سِوَاهُمَا، وَأَنْ يُحِبَّ الْمَرْءَ لاَ يُحِبُّهُ إِلاَّ لِلَّهِ، وَأَنْ يَكْرَهَ أَنْ يَعُودَ فِي الْكُفْرِ كَمَا يَكْرَهُ أَنْ يُقْذَفَ فِي النَّارِ","تین باتیں جس میں ہوں گی وہ ایمان کی مٹھاس پائے گا: اللہ اور اس کے رسول ﷺ اسے سب سے زیادہ محبوب ہوں، کسی سے محبت کرے تو صرف اللہ کے لیے کرے، اور کفر میں لوٹنا اسے اتنا ہی ناپسند ہو جتنا آگ میں ڈالا جانا ناپسند ہے۔","صحیح بخاری · کتاب الایمان · حدیث 16"],
[0,"حضرت ابوہریرہ رضی اللہ عنہ","آيَةُ الْمُنَافِقِ ثَلاَثٌ: إِذَا حَدَّثَ كَذَبَ، وَإِذَا وَعَدَ أَخْلَفَ، وَإِذَا اؤْتُمِنَ خَانَ","منافق کی تین نشانیاں ہیں: جب بات کرے تو جھوٹ بولے، جب وعدہ کرے تو خلاف ورزی کرے اور جب اس کے پاس امانت رکھی جائے تو خیانت کرے۔","صحیح بخاری · کتاب الایمان · حدیث 33"],
[0,"حضرت ابوہریرہ رضی اللہ عنہ","إِنَّ الدِّينَ يُسْرٌ، وَلَنْ يُشَادَّ الدِّينَ أَحَدٌ إِلاَّ غَلَبَهُ، فَسَدِّدُوا وَقَارِبُوا وَأَبْشِرُوا، وَاسْتَعِينُوا بِالْغَدْوَةِ وَالرَّوْحَةِ وَشَيْءٍ مِنَ الدُّلْجَةِ","بے شک دین آسان ہے، اور جو شخص دین میں سختی کرے گا دین اس پر غالب آ جائے گا۔ پس سیدھی راہ پر رہو، قریب قریب چلو، خوش خبری سنو، اور صبح و شام اور رات کے کچھ حصے (کی عبادت) سے مدد لو۔","صحیح بخاری · کتاب الایمان · حدیث 39"],
[0,"حضرت نعمان بن بشیر رضی اللہ عنہما","الْحَلاَلُ بَيِّنٌ وَالْحَرَامُ بَيِّنٌ، وَبَيْنَهُمَا مُشَبَّهَاتٌ لاَ يَعْلَمُهَا كَثِيرٌ مِنَ النَّاسِ، فَمَنِ اتَّقَى الْمُشَبَّهَاتِ اسْتَبْرَأَ لِدِينِهِ وَعِرْضِهِ، وَمَنْ وَقَعَ فِي الشُّبُهَاتِ وَقَعَ فِي الْحَرَامِ، أَلاَ وَإِنَّ فِي الْجَسَدِ مُضْغَةً إِذَا صَلَحَتْ صَلَحَ الْجَسَدُ كُلُّهُ، وَإِذَا فَسَدَتْ فَسَدَ الْجَسَدُ كُلُّهُ، أَلاَ وَهِيَ الْقَلْبُ","حلال بھی واضح ہے اور حرام بھی واضح ہے، اور ان کے درمیان مشتبہ چیزیں ہیں جنہیں بہت سے لوگ نہیں جانتے۔ جو مشتبہ چیزوں سے بچا، اس نے اپنے دین اور عزت کو بچا لیا، اور جو مشتبہ چیزوں میں پڑا وہ حرام میں پڑ گیا۔ سن لو! جسم میں گوشت کا ایک ٹکڑا ہے، جب وہ درست ہو جائے تو سارا جسم درست ہو جاتا ہے اور جب وہ بگڑ جائے تو سارا جسم بگڑ جاتا ہے، سن لو وہ دل ہے۔","صحیح بخاری · کتاب الایمان · حدیث 52"],
[0,"حضرت جریر بن عبداللہ رضی اللہ عنہ","بَايَعْتُ رَسُولَ اللَّهِ ﷺ عَلَى إِقَامِ الصَّلاَةِ، وَإِيتَاءِ الزَّكَاةِ، وَالنُّصْحِ لِكُلِّ مُسْلِمٍ","میں نے رسول اللہ ﷺ سے نماز قائم کرنے، زکوٰۃ دینے اور ہر مسلمان کی خیر خواہی کرنے پر بیعت کی۔","صحیح بخاری · کتاب الایمان · حدیث 57"],
[0,"حضرت عبداللہ بن مسعود رضی اللہ عنہ","سِبَابُ الْمُسْلِمِ فُسُوقٌ وَقِتَالُهُ كُفْرٌ","مسلمان کو گالی دینا فسق ہے اور اس سے لڑنا کفر (کی بات) ہے۔","صحیح بخاری · کتاب الایمان · حدیث 48"],
[0,"حضرت ابوہریرہ رضی اللہ عنہ","الإِيمَانُ أَنْ تُؤْمِنَ بِاللَّهِ وَمَلاَئِكَتِهِ وَكُتُبِهِ وَلِقَائِهِ وَرُسُلِهِ، وَتُؤْمِنَ بِالْبَعْثِ، وَالإِحْسَانُ أَنْ تَعْبُدَ اللَّهَ كَأَنَّكَ تَرَاهُ، فَإِنْ لَمْ تَكُنْ تَرَاهُ فَإِنَّهُ يَرَاكَ","ایمان یہ ہے کہ تم اللہ پر، اس کے فرشتوں پر، اس کی کتابوں پر، اس سے ملاقات پر اور اس کے رسولوں پر ایمان لاؤ اور دوبارہ اٹھائے جانے پر ایمان لاؤ۔ اور احسان یہ ہے کہ تم اللہ کی عبادت اس طرح کرو گویا تم اسے دیکھ رہے ہو، اگر تم اسے نہیں دیکھتے تو وہ تمہیں دیکھ رہا ہے۔ (یہ حضرت جبرائیل علیہ السلام کے سوالات کے جواب میں فرمایا گیا)","صحیح بخاری · کتاب الایمان · حدیث 50"],
/* علم و قرآن */
[1,"حضرت معاویہ رضی اللہ عنہ","مَنْ يُرِدِ اللَّهُ بِهِ خَيْرًا يُفَقِّهْهُ فِي الدِّينِ","اللہ جس کے ساتھ بھلائی کا ارادہ فرماتا ہے، اسے دین کی سمجھ عطا فرما دیتا ہے۔","صحیح بخاری · کتاب العلم · حدیث 71"],
[1,"حضرت عبداللہ بن مسعود رضی اللہ عنہ","لاَ حَسَدَ إِلاَّ فِي اثْنَتَيْنِ: رَجُلٌ آتَاهُ اللَّهُ مَالاً فَسَلَّطَ عَلَى هَلَكَتِهِ فِي الْحَقِّ، وَرَجُلٌ آتَاهُ اللَّهُ الْحِكْمَةَ فَهُوَ يَقْضِي بِهَا وَيُعَلِّمُهَا","حسد (رشک) صرف دو آدمیوں پر جائز ہے: ایک وہ جسے اللہ نے مال دیا اور اسے حق کے راستے میں خرچ کرنے کی توفیق دی، اور دوسرا وہ جسے اللہ نے حکمت (علم) دی، وہ اس کے مطابق فیصلہ کرتا ہے اور اسے سکھاتا ہے۔","صحیح بخاری · کتاب العلم · حدیث 73"],
[1,"حضرت ابوہریرہ رضی اللہ عنہ","أَسْعَدُ النَّاسِ بِشَفَاعَتِي يَوْمَ الْقِيَامَةِ مَنْ قَالَ لاَ إِلَهَ إِلاَّ اللَّهُ خَالِصًا مِنْ قَلْبِهِ أَوْ نَفْسِهِ","قیامت کے دن میری شفاعت سے سب سے زیادہ سعادت مند وہ ہوگا جس نے خلوصِ دل سے ’لا الہ الا اللہ‘ کہا۔","صحیح بخاری · کتاب العلم · حدیث 99"],
[1,"حضرت عبداللہ بن عمرو رضی اللہ عنہما","إِنَّ اللَّهَ لاَ يَقْبِضُ الْعِلْمَ انْتِزَاعًا يَنْتَزِعُهُ مِنَ الْعِبَادِ، وَلَكِنْ يَقْبِضُ الْعِلْمَ بِقَبْضِ الْعُلَمَاءِ، حَتَّى إِذَا لَمْ يُبْقِ عَالِمًا اتَّخَذَ النَّاسُ رُءُوسًا جُهَّالاً، فَسُئِلُوا فَأَفْتَوْا بِغَيْرِ عِلْمٍ، فَضَلُّوا وَأَضَلُّوا","اللہ علم کو بندوں کے سینوں سے کھینچ کر نہیں اٹھائے گا، بلکہ علماء کو اٹھا کر علم اٹھا لے گا۔ یہاں تک کہ جب کوئی عالم باقی نہ رہے گا تو لوگ جاہلوں کو سردار بنا لیں گے، ان سے پوچھا جائے گا تو وہ بغیر علم کے فتویٰ دیں گے، خود بھی گمراہ ہوں گے اور دوسروں کو بھی گمراہ کریں گے۔","صحیح بخاری · کتاب العلم · حدیث 100"],
[1,"حضرت ابوہریرہ رضی اللہ عنہ","مَنْ كَذَبَ عَلَيَّ مُتَعَمِّدًا فَلْيَتَبَوَّأْ مَقْعَدَهُ مِنَ النَّارِ","جس نے جان بوجھ کر مجھ پر جھوٹ باندھا، وہ اپنا ٹھکانا جہنم میں بنا لے۔","صحیح بخاری · کتاب العلم · حدیث 110"],
[1,"حضرت عبداللہ بن عمرو رضی اللہ عنہما","بَلِّغُوا عَنِّي وَلَوْ آيَةً، وَحَدِّثُوا عَنْ بَنِي إِسْرَائِيلَ وَلاَ حَرَجَ، وَمَنْ كَذَبَ عَلَيَّ مُتَعَمِّدًا فَلْيَتَبَوَّأْ مَقْعَدَهُ مِنَ النَّارِ","میری طرف سے (لوگوں تک) پہنچاؤ، خواہ ایک ہی آیت ہو، اور بنی اسرائیل کی باتیں بیان کرنے میں کوئی حرج نہیں، اور جس نے جان بوجھ کر مجھ پر جھوٹ باندھا وہ اپنا ٹھکانا جہنم میں بنا لے۔","صحیح بخاری · کتاب احادیث الانبیاء · حدیث 3461"],
[1,"حضرت عثمان بن عفان رضی اللہ عنہ","خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ","تم میں سب سے بہتر وہ ہے جو قرآن سیکھے اور سکھائے۔","صحیح بخاری · کتاب فضائل القرآن · حدیث 5027"],
[1,"حضرت عائشہ رضی اللہ عنہا","مَثَلُ الَّذِي يَقْرَأُ الْقُرْآنَ وَهُوَ حَافِظٌ لَهُ مَعَ السَّفَرَةِ الْكِرَامِ الْبَرَرَةِ، وَمَثَلُ الَّذِي يَقْرَأُ الْقُرْآنَ وَهُوَ يَتَعَاهَدُهُ وَهُوَ عَلَيْهِ شَدِيدٌ فَلَهُ أَجْرَانِ","جو شخص قرآن پڑھتا ہے اور وہ اسے یاد ہے، وہ معزز و نیک لکھنے والے فرشتوں کے ساتھ ہوگا، اور جو قرآن پڑھتا ہے اور اسے سنبھال سنبھال کر پڑھتا ہے اور اس پر دشوار ہوتا ہے، اس کے لیے دوہرا اجر ہے۔","صحیح بخاری · کتاب التفسیر · حدیث 4937"],
[1,"حضرت ابومسعود انصاری رضی اللہ عنہ","مَنْ قَرَأَ بِالآيَتَيْنِ مِنْ آخِرِ سُورَةِ الْبَقَرَةِ فِي لَيْلَةٍ كَفَتَاهُ","جس نے رات کو سورہ البقرہ کی آخری دو آیتیں پڑھ لیں، وہ اس کے لیے کافی ہو جائیں گی۔","صحیح بخاری · کتاب فضائل القرآن · حدیث 5009"],
[1,"حضرت ابوسعید خدری رضی اللہ عنہ","وَالَّذِي نَفْسِي بِيَدِهِ إِنَّهَا لَتَعْدِلُ ثُلُثَ الْقُرْآنِ","اس ذات کی قسم جس کے ہاتھ میں میری جان ہے، سورہ الاخلاص (قُلْ هُوَ اللَّهُ أَحَدٌ) قرآن کے ایک تہائی کے برابر ہے۔","صحیح بخاری · کتاب فضائل القرآن · حدیث 5013"],
[1,"حضرت ابوہریرہ رضی اللہ عنہ","إِذَا أَوَيْتَ إِلَى فِرَاشِكَ فَاقْرَأْ آيَةَ الْكُرْسِيِّ، لَنْ يَزَالَ عَلَيْكَ مِنَ اللَّهِ حَافِظٌ، وَلاَ يَقْرَبُكَ شَيْطَانٌ حَتَّى تُصْبِحَ","جب تم اپنے بستر پر سونے جاؤ تو آیت الکرسی پڑھ لو، اللہ کی طرف سے ایک محافظ تم پر مقرر رہے گا اور صبح تک شیطان تمہارے قریب نہیں آئے گا۔","صحیح بخاری · کتاب الوکالۃ · حدیث 2311"],
/* طہارت و وضو */
[2,"حضرت ابوہریرہ رضی اللہ عنہ","لاَ يَقْبَلُ اللَّهُ صَلاَةَ أَحَدِكُمْ إِذَا أَحْدَثَ حَتَّى يَتَوَضَّأَ","جب تم میں سے کسی کا وضو ٹوٹ جائے تو اللہ اس کی نماز قبول نہیں فرماتا جب تک وہ وضو نہ کر لے۔","صحیح بخاری · کتاب الوضوء · حدیث 135"],
[2,"حضرت ابوہریرہ رضی اللہ عنہ","إِذَا تَوَضَّأَ أَحَدُكُمْ فَلْيَجْعَلْ فِي أَنْفِهِ مَاءً ثُمَّ لِيَنْتَثِرْ، وَمَنِ اسْتَجْمَرَ فَلْيُوتِرْ، وَإِذَا اسْتَيْقَظَ أَحَدُكُمْ مِنْ نَوْمِهِ فَلْيَغْسِلْ يَدَهُ قَبْلَ أَنْ يُدْخِلَهَا فِي وَضُوئِهِ، فَإِنَّ أَحَدَكُمْ لاَ يَدْرِي أَيْنَ بَاتَتْ يَدُهُ","جب تم میں سے کوئی وضو کرے تو ناک میں پانی ڈال کر جھاڑے، اور جو ڈھیلے استعمال کرے وہ طاق عدد میں لے، اور جب تم میں سے کوئی نیند سے جاگے تو وضو کے پانی میں ہاتھ ڈالنے سے پہلے ہاتھ دھو لے، کیونکہ تم میں سے کوئی نہیں جانتا کہ اس کا ہاتھ رات بھر کہاں رہا۔","صحیح بخاری · کتاب الوضوء · حدیث 162"],
[2,"حضرت عثمان بن عفان رضی اللہ عنہ","مَنْ تَوَضَّأَ نَحْوَ وُضُوئِي هَذَا ثُمَّ صَلَّى رَكْعَتَيْنِ لاَ يُحَدِّثُ فِيهِمَا نَفْسَهُ، غُفِرَ لَهُ مَا تَقَدَّمَ مِنْ ذَنْبِهِ","جس نے میرے اس وضو کی طرح وضو کیا، پھر دو رکعتیں اس طرح پڑھیں کہ ان میں دل میں کوئی (دنیاوی) خیال نہ لایا، اس کے پچھلے گناہ معاف کر دیے جائیں گے۔","صحیح بخاری · کتاب الوضوء · حدیث 159"],
[2,"حضرت عبداللہ بن عمرو رضی اللہ عنہما","وَيْلٌ لِلأَعْقَابِ مِنَ النَّارِ","ایڑیوں کے لیے جہنم کی آگ سے ہلاکت ہے (یعنی وضو میں ایڑیاں خشک نہ رہ جائیں)۔","صحیح بخاری · کتاب العلم · حدیث 60"],
[2,"حضرت ابوہریرہ رضی اللہ عنہ","لَوْلاَ أَنْ أَشُقَّ عَلَى أُمَّتِي لأَمَرْتُهُمْ بِالسِّوَاكِ عِنْدَ كُلِّ صَلاَةٍ","اگر مجھے اپنی امت پر مشقت کا اندیشہ نہ ہوتا تو میں انہیں ہر نماز کے وقت مسواک کرنے کا حکم دیتا۔","صحیح بخاری · کتاب الجمعۃ · حدیث 887"],
[2,"حضرت جابر بن عبداللہ رضی اللہ عنہما","أُعْطِيتُ خَمْسًا لَمْ يُعْطَهُنَّ أَحَدٌ قَبْلِي: نُصِرْتُ بِالرُّعْبِ مَسِيرَةَ شَهْرٍ، وَجُعِلَتْ لِيَ الأَرْضُ مَسْجِدًا وَطَهُورًا، فَأَيُّمَا رَجُلٍ مِنْ أُمَّتِي أَدْرَكَتْهُ الصَّلاَةُ فَلْيُصَلِّ","مجھے پانچ چیزیں ایسی دی گئی ہیں جو مجھ سے پہلے کسی کو نہیں دی گئیں: ایک مہینے کی مسافت تک رعب سے میری مدد کی گئی، اور ساری زمین میرے لیے مسجد اور پاک کرنے والی (تیمم کے لیے) بنا دی گئی، پس میری امت کے جس شخص کو جہاں نماز کا وقت آ جائے وہ وہیں نماز پڑھ لے۔","صحیح بخاری · کتاب التیمم · حدیث 335"],
[2,"حضرت ابوہریرہ رضی اللہ عنہ","مَنِ اغْتَسَلَ يَوْمَ الْجُمُعَةِ غُسْلَ الْجَنَابَةِ ثُمَّ رَاحَ فَكَأَنَّمَا قَرَّبَ بَدَنَةً، وَمَنْ رَاحَ فِي السَّاعَةِ الثَّانِيَةِ فَكَأَنَّمَا قَرَّبَ بَقَرَةً، وَمَنْ رَاحَ فِي السَّاعَةِ الثَّالِثَةِ فَكَأَنَّمَا قَرَّبَ كَبْشًا أَقْرَنَ، وَمَنْ رَاحَ فِي السَّاعَةِ الرَّابِعَةِ فَكَأَنَّمَا قَرَّبَ دَجَاجَةً، وَمَنْ رَاحَ فِي السَّاعَةِ الْخَامِسَةِ فَكَأَنَّمَا قَرَّبَ بَيْضَةً، فَإِذَا خَرَجَ الإِمَامُ حَضَرَتِ الْمَلاَئِكَةُ يَسْتَمِعُونَ الذِّكْرَ","جو شخص جمعہ کے دن غسلِ جنابت کی طرح غسل کر کے (پہلے وقت میں) مسجد جائے، گویا اس نے اونٹ کی قربانی پیش کی؛ جو دوسرے وقت میں جائے گویا گائے، جو تیسرے وقت میں جائے گویا سینگوں والا مینڈھا، جو چوتھے وقت میں جائے گویا مرغی، اور جو پانچویں وقت میں جائے گویا انڈا صدقہ کیا۔ پھر جب امام (خطبے کے لیے) نکلتا ہے تو فرشتے حاضر ہو کر خطبہ سنتے ہیں۔","صحیح بخاری · کتاب الجمعۃ · حدیث 881"],
[2,"حضرت ابوہریرہ رضی اللہ عنہ","يَا بِلاَلُ، حَدِّثْنِي بِأَرْجَى عَمَلٍ عَمِلْتَهُ فِي الإِسْلاَمِ، فَإِنِّي سَمِعْتُ دَفَّ نَعْلَيْكَ بَيْنَ يَدَيَّ فِي الْجَنَّةِ، قَالَ: مَا عَمِلْتُ عَمَلاً أَرْجَى عِنْدِي أَنِّي لَمْ أَتَطَهَّرْ طُهُورًا فِي سَاعَةِ لَيْلٍ أَوْ نَهَارٍ إِلاَّ صَلَّيْتُ بِذَلِكَ الطُّهُورِ مَا كُتِبَ لِي أَنْ أُصَلِّيَ","اے بلال! مجھے وہ عمل بتاؤ جس پر تمہیں اسلام میں سب سے زیادہ امید ہے، کیونکہ میں نے جنت میں اپنے آگے تمہارے جوتوں کی آہٹ سنی ہے۔ حضرت بلال نے عرض کیا: مجھے اپنے کسی عمل پر اتنی امید نہیں جتنی اس پر ہے کہ میں دن یا رات کی جس گھڑی میں بھی وضو کرتا ہوں، اس وضو سے جتنی نماز میرے لیے مقدر ہوتی ہے پڑھ لیتا ہوں۔","صحیح بخاری · کتاب التہجد · حدیث 1149"],
[2,"حضرت ابوہریرہ رضی اللہ عنہ","الْفِطْرَةُ خَمْسٌ: الْخِتَانُ، وَالاِسْتِحْدَادُ، وَقَصُّ الشَّارِبِ، وَتَقْلِيمُ الأَظْفَارِ، وَنَتْفُ الآبَاطِ","فطرت کی پانچ چیزیں ہیں: ختنہ کرنا، زیرِ ناف بال صاف کرنا، مونچھیں کاٹنا، ناخن کاٹنا اور بغلوں کے بال اکھیڑنا۔","صحیح بخاری · کتاب اللباس · حدیث 5889"],
/* نماز */
[3,"حضرت ابوہریرہ رضی اللہ عنہ","أَرَأَيْتُمْ لَوْ أَنَّ نَهَرًا بِبَابِ أَحَدِكُمْ يَغْتَسِلُ فِيهِ كُلَّ يَوْمٍ خَمْسًا، مَا تَقُولُ ذَلِكَ يُبْقِي مِنْ دَرَنِهِ؟ قَالُوا: لاَ يُبْقِي مِنْ دَرَنِهِ شَيْئًا، قَالَ: فَذَلِكَ مَثَلُ الصَّلَوَاتِ الْخَمْسِ، يَمْحُو اللَّهُ بِهِ الْخَطَايَا","تمہارا کیا خیال ہے، اگر تم میں سے کسی کے دروازے پر ایک نہر ہو جس میں وہ ہر دن پانچ مرتبہ نہائے تو کیا اس کے جسم پر کچھ میل باقی رہے گا؟ صحابہ نے کہا: کچھ بھی باقی نہیں رہے گا۔ آپ ﷺ نے فرمایا: یہی مثال پانچ نمازوں کی ہے، اللہ ان کے ذریعے گناہ مٹا دیتا ہے۔","صحیح بخاری · کتاب مواقیت الصلاۃ · حدیث 528"],
[3,"حضرت ابوموسیٰ اشعری رضی اللہ عنہ","مَنْ صَلَّى الْبَرْدَيْنِ دَخَلَ الْجَنَّةَ","جس نے دو ٹھنڈے وقتوں کی نمازیں (فجر اور عصر) پڑھیں، وہ جنت میں داخل ہوگا۔","صحیح بخاری · کتاب مواقیت الصلاۃ · حدیث 574"],
[3,"حضرت بریدہ رضی اللہ عنہ","مَنْ تَرَكَ صَلاَةَ الْعَصْرِ فَقَدْ حَبِطَ عَمَلُهُ","جس نے عصر کی نماز چھوڑ دی، اس کا عمل ضائع ہو گیا۔","صحیح بخاری · کتاب مواقیت الصلاۃ · حدیث 553"],
[3,"حضرت عبداللہ بن عمر رضی اللہ عنہما","صَلاَةُ الْجَمَاعَةِ تَفْضُلُ صَلاَةَ الْفَذِّ بِسَبْعٍ وَعِشْرِينَ دَرَجَةً","جماعت کی نماز اکیلے کی نماز سے ستائیس درجے افضل ہے۔","صحیح بخاری · کتاب الاذان · حدیث 645"],
[3,"حضرت ابوسعید خدری رضی اللہ عنہ","إِذَا سَمِعْتُمُ النِّدَاءَ فَقُولُوا مِثْلَ مَا يَقُولُ الْمُؤَذِّنُ","جب تم اذان سنو تو وہی کہو جو مؤذن کہتا ہے۔","صحیح بخاری · کتاب الاذان · حدیث 611"],
[3,"حضرت جابر بن عبداللہ رضی اللہ عنہما","مَنْ قَالَ حِينَ يَسْمَعُ النِّدَاءَ: اللَّهُمَّ رَبَّ هَذِهِ الدَّعْوَةِ التَّامَّةِ وَالصَّلاَةِ الْقَائِمَةِ، آتِ مُحَمَّدًا الْوَسِيلَةَ وَالْفَضِيلَةَ، وَابْعَثْهُ مَقَامًا مَحْمُودًا الَّذِي وَعَدْتَهُ، حَلَّتْ لَهُ شَفَاعَتِي يَوْمَ الْقِيَامَةِ","جس نے اذان سن کر کہا: اے اللہ! اس کامل پکار اور قائم ہونے والی نماز کے رب، محمد ﷺ کو وسیلہ اور فضیلت عطا فرما اور انہیں اس مقامِ محمود پر فائز فرما جس کا تو نے ان سے وعدہ کیا ہے — تو قیامت کے دن اس کے لیے میری شفاعت واجب ہو جائے گی۔","صحیح بخاری · کتاب الاذان · حدیث 614"],
[3,"حضرت ابوہریرہ رضی اللہ عنہ","الْمَلاَئِكَةُ تُصَلِّي عَلَى أَحَدِكُمْ مَا دَامَ فِي مُصَلاَّهُ الَّذِي صَلَّى فِيهِ مَا لَمْ يُحْدِثْ: اللَّهُمَّ اغْفِرْ لَهُ، اللَّهُمَّ ارْحَمْهُ، لاَ يَزَالُ أَحَدُكُمْ فِي صَلاَةٍ مَا دَامَتِ الصَّلاَةُ تَحْبِسُهُ","فرشتے تم میں سے اس شخص کے لیے دعا کرتے رہتے ہیں جب تک وہ اپنی نماز کی جگہ بیٹھا رہے اور اس کا وضو نہ ٹوٹے: اے اللہ! اسے بخش دے، اے اللہ! اس پر رحم فرما۔ اور تم میں سے کوئی اس وقت تک نماز ہی میں شمار ہوتا ہے جب تک نماز اسے (مسجد میں) روکے رکھے۔","صحیح بخاری · کتاب الاذان · حدیث 659"],
[3,"حضرت ابوہریرہ رضی اللہ عنہ","مَنْ غَدَا إِلَى الْمَسْجِدِ أَوْ رَاحَ، أَعَدَّ اللَّهُ لَهُ فِي الْجَنَّةِ نُزُلاً كُلَّمَا غَدَا أَوْ رَاحَ","جو شخص صبح یا شام مسجد کی طرف جائے، اللہ اس کے لیے جنت میں مہمانی تیار کرتا ہے، ہر مرتبہ جب وہ صبح یا شام جائے۔","صحیح بخاری · کتاب الاذان · حدیث 662"],
[3,"حضرت ابوقتادہ رضی اللہ عنہ","إِذَا دَخَلَ أَحَدُكُمُ الْمَسْجِدَ فَلْيَرْكَعْ رَكْعَتَيْنِ قَبْلَ أَنْ يَجْلِسَ","جب تم میں سے کوئی مسجد میں داخل ہو تو بیٹھنے سے پہلے دو رکعتیں پڑھ لے۔","صحیح بخاری · کتاب الصلاۃ · حدیث 444"],
[3,"حضرت عبداللہ بن عمر رضی اللہ عنہما","اجْعَلُوا آخِرَ صَلاَتِكُمْ بِاللَّيْلِ وِتْرًا","رات کی اپنی آخری نماز وتر کو بناؤ۔","صحیح بخاری · کتاب الوتر · حدیث 998"],
[3,"حضرت ابوہریرہ رضی اللہ عنہ","مَنْ قَامَ رَمَضَانَ إِيمَانًا وَاحْتِسَابًا غُفِرَ لَهُ مَا تَقَدَّمَ مِنْ ذَنْبِهِ","جس نے رمضان میں ایمان اور ثواب کی نیت سے قیام (تراویح) کیا، اس کے پچھلے گناہ معاف کر دیے جائیں گے۔","صحیح بخاری · کتاب الایمان · حدیث 37"],
[3,"حضرت ابوہریرہ رضی اللہ عنہ","يَنْزِلُ رَبُّنَا تَبَارَكَ وَتَعَالَى كُلَّ لَيْلَةٍ إِلَى السَّمَاءِ الدُّنْيَا حِينَ يَبْقَى ثُلُثُ اللَّيْلِ الآخِرُ، يَقُولُ: مَنْ يَدْعُونِي فَأَسْتَجِيبَ لَهُ، مَنْ يَسْأَلُنِي فَأُعْطِيَهُ، مَنْ يَسْتَغْفِرُنِي فَأَغْفِرَ لَهُ","ہمارا رب تبارک و تعالیٰ ہر رات، جب رات کا آخری تہائی حصہ باقی رہ جاتا ہے، آسمانِ دنیا کی طرف نزول فرماتا ہے اور فرماتا ہے: کون ہے جو مجھے پکارے کہ میں اس کی دعا قبول کروں؟ کون ہے جو مجھ سے مانگے کہ میں اسے عطا کروں؟ کون ہے جو مجھ سے مغفرت مانگے کہ میں اسے بخش دوں؟","صحیح بخاری · کتاب التہجد · حدیث 1145"],
[3,"حضرت عبداللہ بن عمرو رضی اللہ عنہما","أَحَبُّ الصَّلاَةِ إِلَى اللَّهِ صَلاَةُ دَاوُدَ، وَأَحَبُّ الصِّيَامِ إِلَى اللَّهِ صِيَامُ دَاوُدَ، كَانَ يَنَامُ نِصْفَ اللَّيْلِ وَيَقُومُ ثُلُثَهُ وَيَنَامُ سُدُسَهُ، وَيَصُومُ يَوْمًا وَيُفْطِرُ يَوْمًا","اللہ کو سب سے محبوب نماز حضرت داؤد علیہ السلام کی نماز ہے اور سب سے محبوب روزے حضرت داؤد علیہ السلام کے روزے ہیں: وہ آدھی رات سوتے، ایک تہائی رات قیام کرتے اور چھٹے حصے میں سو جاتے، اور ایک دن روزہ رکھتے اور ایک دن افطار کرتے تھے۔","صحیح بخاری · کتاب التہجد · حدیث 1131"],
[3,"حضرت عبادہ بن صامت رضی اللہ عنہ","لاَ صَلاَةَ لِمَنْ لَمْ يَقْرَأْ بِفَاتِحَةِ الْكِتَابِ","اس شخص کی نماز نہیں ہوتی جس نے سورہ الفاتحہ نہ پڑھی۔","صحیح بخاری · کتاب الاذان · حدیث 756"],
[3,"حضرت مالک بن حویرث رضی اللہ عنہ","صَلُّوا كَمَا رَأَيْتُمُونِي أُصَلِّي، وَإِذَا حَضَرَتِ الصَّلاَةُ فَلْيُؤَذِّنْ لَكُمْ أَحَدُكُمْ، وَلْيَؤُمَّكُمْ أَكْبَرُكُمْ","نماز اس طرح پڑھو جس طرح تم نے مجھے نماز پڑھتے دیکھا ہے، اور جب نماز کا وقت آ جائے تو تم میں سے کوئی اذان دے اور تم میں جو بڑا ہو وہ امامت کرے۔","صحیح بخاری · کتاب الاذان · حدیث 631"],
[3,"حضرت ابوہریرہ رضی اللہ عنہ","إِذَا أُقِيمَتِ الصَّلاَةُ فَلاَ تَأْتُوهَا تَسْعَوْنَ، وَأْتُوهَا تَمْشُونَ وَعَلَيْكُمُ السَّكِينَةُ، فَمَا أَدْرَكْتُمْ فَصَلُّوا، وَمَا فَاتَكُمْ فَأَتِمُّوا","جب نماز کی اقامت ہو جائے تو دوڑتے ہوئے نہ آؤ، بلکہ چلتے ہوئے آؤ اور سکون اختیار کرو، پھر جتنی نماز مل جائے پڑھ لو اور جو رہ جائے اسے پورا کر لو۔","صحیح بخاری · کتاب الاذان · حدیث 636"],
[3,"حضرت ابوہریرہ رضی اللہ عنہ","مَنْ أَدْرَكَ رَكْعَةً مِنَ الصَّلاَةِ فَقَدْ أَدْرَكَ الصَّلاَةَ","جس نے نماز کی ایک رکعت پا لی، اس نے نماز پا لی۔","صحیح بخاری · کتاب مواقیت الصلاۃ · حدیث 580"],
[3,"حضرت ابوہریرہ رضی اللہ عنہ","إِذَا اشْتَدَّ الْحَرُّ فَأَبْرِدُوا بِالصَّلاَةِ، فَإِنَّ شِدَّةَ الْحَرِّ مِنْ فَيْحِ جَهَنَّمَ","جب گرمی سخت ہو جائے تو نماز (ظہر) ٹھنڈے وقت میں پڑھو، کیونکہ گرمی کی شدت جہنم کی بھاپ سے ہے۔","صحیح بخاری · کتاب مواقیت الصلاۃ · حدیث 533"],
[3,"حضرت انس بن مالک رضی اللہ عنہ","مَنْ صَلَّى صَلاَتَنَا، وَاسْتَقْبَلَ قِبْلَتَنَا، وَأَكَلَ ذَبِيحَتَنَا، فَذَلِكَ الْمُسْلِمُ الَّذِي لَهُ ذِمَّةُ اللَّهِ وَذِمَّةُ رَسُولِهِ، فَلاَ تُخْفِرُوا اللَّهَ فِي ذِمَّتِهِ","جو ہماری نماز پڑھے، ہمارے قبلے کی طرف رخ کرے اور ہمارا ذبیحہ کھائے، وہی مسلمان ہے جس کے لیے اللہ اور اس کے رسول ﷺ کی ذمہ داری ہے، پس اللہ کی ذمہ داری کو نہ توڑو۔","صحیح بخاری · کتاب الصلاۃ · حدیث 391"],
[3,"حضرت انس بن مالک رضی اللہ عنہ","سَوُّوا صُفُوفَكُمْ، فَإِنَّ تَسْوِيَةَ الصُّفُوفِ مِنْ إِقَامَةِ الصَّلاَةِ","اپنی صفیں سیدھی کرو، کیونکہ صفوں کو سیدھا کرنا نماز قائم کرنے میں سے ہے۔","صحیح بخاری · کتاب الاذان · حدیث 723"],
/* زکوٰۃ و صدقہ */
[4,"حضرت عدی بن حاتم رضی اللہ عنہ","اتَّقُوا النَّارَ وَلَوْ بِشِقِّ تَمْرَةٍ","آگ سے بچو، خواہ کھجور کے ایک ٹکڑے (کے صدقے) سے ہی ہو۔","صحیح بخاری · کتاب الزکاۃ · حدیث 1417"],
[4,"حضرت عبداللہ بن عمر رضی اللہ عنہما","الْيَدُ الْعُلْيَا خَيْرٌ مِنَ الْيَدِ السُّفْلَى، وَالْيَدُ الْعُلْيَا هِيَ الْمُنْفِقَةُ، وَالسُّفْلَى هِيَ السَّائِلَةُ","اوپر والا ہاتھ نیچے والے ہاتھ سے بہتر ہے؛ اوپر والا ہاتھ خرچ کرنے والا ہے اور نیچے والا مانگنے والا ہے۔","صحیح بخاری · کتاب الزکاۃ · حدیث 1429"],
[4,"حضرت ابوہریرہ رضی اللہ عنہ","مَنْ تَصَدَّقَ بِعَدْلِ تَمْرَةٍ مِنْ كَسْبٍ طَيِّبٍ، وَلاَ يَقْبَلُ اللَّهُ إِلاَّ الطَّيِّبَ، فَإِنَّ اللَّهَ يَتَقَبَّلُهَا بِيَمِينِهِ، ثُمَّ يُرَبِّيهَا لِصَاحِبِهَا كَمَا يُرَبِّي أَحَدُكُمْ فَلُوَّهُ حَتَّى تَكُونَ مِثْلَ الْجَبَلِ","جس نے پاک کمائی میں سے کھجور کے برابر صدقہ کیا — اور اللہ صرف پاک ہی قبول فرماتا ہے — تو اللہ اسے اپنے دائیں ہاتھ سے قبول فرماتا ہے، پھر اسے اس کے مالک کے لیے اس طرح بڑھاتا ہے جس طرح تم میں سے کوئی اپنے بچے گھوڑے کو پالتا ہے، یہاں تک کہ وہ پہاڑ کے برابر ہو جاتا ہے۔","صحیح بخاری · کتاب الزکاۃ · حدیث 1410"],
[4,"حضرت ابوہریرہ رضی اللہ عنہ","أَنْ تَصَدَّقَ وَأَنْتَ صَحِيحٌ شَحِيحٌ تَخْشَى الْفَقْرَ وَتَأْمُلُ الْغِنَى، وَلاَ تُمْهِلْ حَتَّى إِذَا بَلَغَتِ الْحُلْقُومَ قُلْتَ لِفُلاَنٍ كَذَا وَلِفُلاَنٍ كَذَا، وَقَدْ كَانَ لِفُلاَنٍ","(سب سے افضل صدقہ یہ ہے کہ) تم اس حال میں صدقہ کرو کہ تم تندرست ہو، مال کی محبت رکھتے ہو، فقر سے ڈرتے ہو اور مالداری کی امید رکھتے ہو؛ اور اتنی دیر نہ کرو کہ جان حلق تک آ پہنچے تو کہو: فلاں کے لیے اتنا اور فلاں کے لیے اتنا، حالانکہ وہ تو فلاں کا ہو ہی چکا ہوتا ہے۔","صحیح بخاری · کتاب الزکاۃ · حدیث 1419"],
[4,"حضرت ابوہریرہ رضی اللہ عنہ","سَبْعَةٌ يُظِلُّهُمُ اللَّهُ فِي ظِلِّهِ يَوْمَ لاَ ظِلَّ إِلاَّ ظِلُّهُ: إِمَامٌ عَادِلٌ، وَشَابٌّ نَشَأَ فِي عِبَادَةِ رَبِّهِ، وَرَجُلٌ قَلْبُهُ مُعَلَّقٌ فِي الْمَسَاجِدِ، وَرَجُلاَنِ تَحَابَّا فِي اللَّهِ اجْتَمَعَا عَلَيْهِ وَتَفَرَّقَا عَلَيْهِ، وَرَجُلٌ دَعَتْهُ امْرَأَةٌ ذَاتُ مَنْصِبٍ وَجَمَالٍ فَقَالَ إِنِّي أَخَافُ اللَّهَ، وَرَجُلٌ تَصَدَّقَ بِصَدَقَةٍ فَأَخْفَاهَا حَتَّى لاَ تَعْلَمَ شِمَالُهُ مَا تُنْفِقُ يَمِينُهُ، وَرَجُلٌ ذَكَرَ اللَّهَ خَالِيًا فَفَاضَتْ عَيْنَاهُ","سات آدمیوں کو اللہ اس دن اپنے سائے میں جگہ دے گا جس دن اس کے سائے کے سوا کوئی سایہ نہ ہوگا: عادل امام، وہ نوجوان جو اپنے رب کی عبادت میں پروان چڑھا، وہ شخص جس کا دل مسجدوں سے لگا رہے، وہ دو آدمی جو اللہ کے لیے محبت کریں، اسی پر جمع ہوں اور اسی پر جدا ہوں، وہ شخص جسے منصب و جمال والی عورت بلائے اور وہ کہے: میں اللہ سے ڈرتا ہوں، وہ شخص جو صدقہ اس طرح چھپا کر دے کہ اس کے بائیں ہاتھ کو خبر نہ ہو کہ دایاں ہاتھ کیا خرچ کر رہا ہے، اور وہ شخص جو تنہائی میں اللہ کو یاد کرے تو اس کی آنکھوں سے آنسو بہہ نکلیں۔","صحیح بخاری · کتاب الاذان · حدیث 660"],
[4,"حضرت ابوہریرہ رضی اللہ عنہ","كُلُّ سُلاَمَى مِنَ النَّاسِ عَلَيْهِ صَدَقَةٌ كُلَّ يَوْمٍ تَطْلُعُ فِيهِ الشَّمْسُ: يَعْدِلُ بَيْنَ الاِثْنَيْنِ صَدَقَةٌ، وَيُعِينُ الرَّجُلَ عَلَى دَابَّتِهِ فَيَحْمِلُ عَلَيْهَا أَوْ يَرْفَعُ عَلَيْهَا مَتَاعَهُ صَدَقَةٌ، وَالْكَلِمَةُ الطَّيِّبَةُ صَدَقَةٌ، وَكُلُّ خُطْوَةٍ يَمْشِيهَا إِلَى الصَّلاَةِ صَدَقَةٌ، وَيُمِيطُ الأَذَى عَنِ الطَّرِيقِ صَدَقَةٌ","انسان کے ہر جوڑ پر ہر دن، جس میں سورج طلوع ہو، صدقہ ہے: دو آدمیوں کے درمیان انصاف کرنا صدقہ ہے، کسی کو اس کی سواری پر سوار ہونے میں مدد دینا یا اس کا سامان اس پر رکھ دینا صدقہ ہے، اچھی بات کہنا صدقہ ہے، نماز کی طرف اٹھایا گیا ہر قدم صدقہ ہے اور راستے سے تکلیف دہ چیز ہٹا دینا صدقہ ہے۔","صحیح بخاری · کتاب الجہاد · حدیث 2989"],
[4,"حضرت جابر بن عبداللہ رضی اللہ عنہما","كُلُّ مَعْرُوفٍ صَدَقَةٌ","ہر نیکی صدقہ ہے۔","صحیح بخاری · کتاب الادب · حدیث 6021"],
[4,"حضرت ابوہریرہ رضی اللہ عنہ","بَيْنَمَا رَجُلٌ يَمْشِي بِطَرِيقٍ وَجَدَ غُصْنَ شَوْكٍ عَلَى الطَّرِيقِ فَأَخَذَهُ، فَشَكَرَ اللَّهُ لَهُ فَغَفَرَ لَهُ","ایک شخص راستے میں چل رہا تھا کہ اسے راستے میں کانٹوں والی ٹہنی ملی، اس نے اسے ہٹا دیا، تو اللہ نے اس کی قدر کی اور اسے بخش دیا۔","صحیح بخاری · کتاب المظالم · حدیث 2472"],
[4,"حضرت عبداللہ بن عمر رضی اللہ عنہما","الْمُسْلِمُ أَخُو الْمُسْلِمِ لاَ يَظْلِمُهُ وَلاَ يُسْلِمُهُ، مَنْ كَانَ فِي حَاجَةِ أَخِيهِ كَانَ اللَّهُ فِي حَاجَتِهِ، وَمَنْ فَرَّجَ عَنْ مُسْلِمٍ كُرْبَةً فَرَّجَ اللَّهُ عَنْهُ كُرْبَةً مِنْ كُرُبَاتِ يَوْمِ الْقِيَامَةِ، وَمَنْ سَتَرَ مُسْلِمًا سَتَرَهُ اللَّهُ يَوْمَ الْقِيَامَةِ","مسلمان مسلمان کا بھائی ہے، نہ اس پر ظلم کرتا ہے نہ اسے (دشمن کے) حوالے کرتا ہے۔ جو اپنے بھائی کی حاجت پوری کرنے میں لگا رہے، اللہ اس کی حاجت پوری فرماتا ہے۔ جو کسی مسلمان کی ایک تکلیف دور کرے، اللہ قیامت کی تکلیفوں میں سے اس کی ایک تکلیف دور فرمائے گا، اور جو کسی مسلمان کی پردہ پوشی کرے، اللہ قیامت کے دن اس کی پردہ پوشی فرمائے گا۔","صحیح بخاری · کتاب المظالم · حدیث 2442"],
/* روزہ */
[5,"حضرت ابوہریرہ رضی اللہ عنہ","مَنْ صَامَ رَمَضَانَ إِيمَانًا وَاحْتِسَابًا غُفِرَ لَهُ مَا تَقَدَّمَ مِنْ ذَنْبِهِ","جس نے رمضان کے روزے ایمان اور ثواب کی نیت سے رکھے، اس کے پچھلے گناہ معاف کر دیے جائیں گے۔","صحیح بخاری · کتاب الصوم · حدیث 1901"],
[5,"حضرت ابوہریرہ رضی اللہ عنہ","إِذَا دَخَلَ رَمَضَانُ فُتِّحَتْ أَبْوَابُ الْجَنَّةِ، وَغُلِّقَتْ أَبْوَابُ النَّارِ، وَسُلْسِلَتِ الشَّيَاطِينُ","جب رمضان آتا ہے تو جنت کے دروازے کھول دیے جاتے ہیں، جہنم کے دروازے بند کر دیے جاتے ہیں اور شیطانوں کو زنجیروں میں جکڑ دیا جاتا ہے۔","صحیح بخاری · کتاب الصوم · حدیث 1899"],
[5,"حضرت ابوہریرہ رضی اللہ عنہ","مَنْ لَمْ يَدَعْ قَوْلَ الزُّورِ وَالْعَمَلَ بِهِ، فَلَيْسَ لِلَّهِ حَاجَةٌ فِي أَنْ يَدَعَ طَعَامَهُ وَشَرَابَهُ","جو شخص جھوٹی بات اور اس پر عمل کرنا نہ چھوڑے، تو اللہ کو اس کے کھانا پینا چھوڑنے کی کوئی حاجت نہیں۔","صحیح بخاری · کتاب الصوم · حدیث 1903"],
[5,"حضرت ابوہریرہ رضی اللہ عنہ","الصِّيَامُ جُنَّةٌ، فَلاَ يَرْفُثْ وَلاَ يَجْهَلْ، وَإِنِ امْرُؤٌ قَاتَلَهُ أَوْ شَاتَمَهُ فَلْيَقُلْ: إِنِّي صَائِمٌ، وَالَّذِي نَفْسِي بِيَدِهِ لَخُلُوفُ فَمِ الصَّائِمِ أَطْيَبُ عِنْدَ اللَّهِ مِن رِيحِ الْمِسْكِ، يَتْرُكُ طَعَامَهُ وَشَرَابَهُ وَشَهْوَتَهُ مِنْ أَجْلِي، الصِّيَامُ لِي وَأَنَا أَجْزِي بِهِ، وَالْحَسَنَةُ بِعَشْرِ أَمْثَالِهَا","روزہ ڈھال ہے، پس روزہ دار نہ فحش بات کرے نہ جہالت کرے، اور اگر کوئی اس سے لڑے یا گالی دے تو کہہ دے: میں روزے سے ہوں۔ اس ذات کی قسم جس کے ہاتھ میں میری جان ہے، روزہ دار کے منہ کی بو اللہ کے نزدیک کستوری کی خوشبو سے زیادہ پسندیدہ ہے۔ وہ میری خاطر اپنا کھانا، پینا اور خواہش چھوڑتا ہے؛ روزہ میرے لیے ہے اور میں ہی اس کا بدلہ دوں گا، اور نیکی کا بدلہ دس گنا ہے۔","صحیح بخاری · کتاب الصوم · حدیث 1894"],
[5,"حضرت انس بن مالک رضی اللہ عنہ","تَسَحَّرُوا، فَإِنَّ فِي السَّحُورِ بَرَكَةً","سحری کھایا کرو، کیونکہ سحری میں برکت ہے۔","صحیح بخاری · کتاب الصوم · حدیث 1923"],
[5,"حضرت سہل بن سعد رضی اللہ عنہ","لاَ يَزَالُ النَّاسُ بِخَيْرٍ مَا عَجَّلُوا الْفِطْرَ","لوگ اس وقت تک خیر پر رہیں گے جب تک افطار میں جلدی کرتے رہیں گے۔","صحیح بخاری · کتاب الصوم · حدیث 1957"],
[5,"حضرت ابوہریرہ رضی اللہ عنہ","مَنْ نَسِيَ وَهُوَ صَائِمٌ فَأَكَلَ أَوْ شَرِبَ فَلْيُتِمَّ صَوْمَهُ، فَإِنَّمَا أَطْعَمَهُ اللَّهُ وَسَقَاهُ","جو روزے کی حالت میں بھول کر کھا یا پی لے، وہ اپنا روزہ پورا کرے، کیونکہ اسے اللہ نے کھلایا اور پلایا ہے۔","صحیح بخاری · کتاب الصوم · حدیث 1933"],
[5,"حضرت ابوہریرہ رضی اللہ عنہ","لِلصَّائِمِ فَرْحَتَانِ يَفْرَحُهُمَا: إِذَا أَفْطَرَ فَرِحَ، وَإِذَا لَقِيَ رَبَّهُ فَرِحَ بِصَوْمِهِ","روزہ دار کے لیے دو خوشیاں ہیں جن سے وہ خوش ہوتا ہے: جب افطار کرتا ہے تو خوش ہوتا ہے، اور جب اپنے رب سے ملے گا تو اپنے روزے پر خوش ہوگا۔","صحیح بخاری · کتاب الصوم · حدیث 1904"],
[5,"حضرت عائشہ رضی اللہ عنہا","تَحَرَّوْا لَيْلَةَ الْقَدْرِ فِي الْوِتْرِ مِنَ الْعَشْرِ الأَوَاخِرِ مِنْ رَمَضَانَ","لیلۃ القدر کو رمضان کے آخری عشرے کی طاق راتوں میں تلاش کرو۔","صحیح بخاری · کتاب فضل لیلۃ القدر · حدیث 2017"],
[5,"حضرت ابوہریرہ رضی اللہ عنہ","مَنْ قَامَ لَيْلَةَ الْقَدْرِ إِيمَانًا وَاحْتِسَابًا غُفِرَ لَهُ مَا تَقَدَّمَ مِنْ ذَنْبِهِ","جس نے لیلۃ القدر میں ایمان اور ثواب کی نیت سے قیام کیا، اس کے پچھلے گناہ معاف کر دیے جائیں گے۔","صحیح بخاری · کتاب الایمان · حدیث 35"],
[5,"حضرت ابوسعید خدری رضی اللہ عنہ","مَنْ صَامَ يَوْمًا فِي سَبِيلِ اللَّهِ بَعَّدَ اللَّهُ وَجْهَهُ عَنِ النَّارِ سَبْعِينَ خَرِيفًا","جس نے اللہ کے راستے میں ایک دن کا روزہ رکھا، اللہ اس کے چہرے کو جہنم سے ستر سال کی مسافت دور کر دے گا۔","صحیح بخاری · کتاب الجہاد · حدیث 2840"],
[5,"حضرت ابوہریرہ رضی اللہ عنہ","لاَ يَصُومَنَّ أَحَدُكُمْ يَوْمَ الْجُمُعَةِ إِلاَّ يَوْمًا قَبْلَهُ أَوْ بَعْدَهُ","تم میں سے کوئی جمعہ کے دن روزہ نہ رکھے، مگر اس سے ایک دن پہلے یا ایک دن بعد بھی رکھے (تو جائز ہے)۔","صحیح بخاری · کتاب الصوم · حدیث 1985"],
[5,"حضرت ابوہریرہ رضی اللہ عنہ","مَنْ أَنْفَقَ زَوْجَيْنِ فِي سَبِيلِ اللَّهِ نُودِيَ مِنْ أَبْوَابِ الْجَنَّةِ: يَا عَبْدَ اللَّهِ هَذَا خَيْرٌ، فَمَنْ كَانَ مِنْ أَهْلِ الصَّلاَةِ دُعِيَ مِنْ بَابِ الصَّلاَةِ، وَمَنْ كَانَ مِنْ أَهْلِ الْجِهَادِ دُعِيَ مِنْ بَابِ الْجِهَادِ، وَمَنْ كَانَ مِنْ أَهْلِ الصِّيَامِ دُعِيَ مِنْ بَابِ الرَّيَّانِ، وَمَنْ كَانَ مِنْ أَهْلِ الصَّدَقَةِ دُعِيَ مِنْ بَابِ الصَّدَقَةِ","جس نے اللہ کے راستے میں کسی چیز کا جوڑا خرچ کیا، اسے جنت کے دروازوں سے پکارا جائے گا: اے اللہ کے بندے! یہ بہتر ہے۔ جو نماز والوں میں سے ہوگا اسے باب الصلاۃ سے بلایا جائے گا، جو جہاد والوں میں سے ہوگا اسے باب الجہاد سے، جو روزے والوں میں سے ہوگا اسے باب الریان سے، اور جو صدقے والوں میں سے ہوگا اسے باب الصدقہ سے بلایا جائے گا۔","صحیح بخاری · کتاب الصوم · حدیث 1897"],
/* حج و حرمین */
[6,"حضرت ابوہریرہ رضی اللہ عنہ","مَنْ حَجَّ لِلَّهِ فَلَمْ يَرْفُثْ وَلَمْ يَفْسُقْ، رَجَعَ كَيَوْمِ وَلَدَتْهُ أُمُّهُ","جس نے اللہ کے لیے حج کیا اور نہ فحش بات کی نہ گناہ کیا، وہ اس دن کی طرح (گناہوں سے پاک) لوٹے گا جس دن اس کی ماں نے اسے جنا تھا۔","صحیح بخاری · کتاب الحج · حدیث 1521"],
[6,"حضرت ابوہریرہ رضی اللہ عنہ","الْعُمْرَةُ إِلَى الْعُمْرَةِ كَفَّارَةٌ لِمَا بَيْنَهُمَا، وَالْحَجُّ الْمَبْرُورُ لَيْسَ لَهُ جَزَاءٌ إِلاَّ الْجَنَّةُ","ایک عمرہ دوسرے عمرے تک درمیان کے گناہوں کا کفارہ ہے، اور حجِ مبرور (مقبول حج) کا بدلہ جنت کے سوا کچھ نہیں۔","صحیح بخاری · کتاب العمرۃ · حدیث 1773"],
[6,"حضرت عبداللہ بن عمر رضی اللہ عنہما","لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ، لَبَّيْكَ لاَ شَرِيكَ لَكَ لَبَّيْكَ، إِنَّ الْحَمْدَ وَالنِّعْمَةَ لَكَ وَالْمُلْكَ، لاَ شَرِيكَ لَكَ","حاضر ہوں اے اللہ! حاضر ہوں، حاضر ہوں، تیرا کوئی شریک نہیں، حاضر ہوں۔ بے شک تمام تعریفیں اور نعمتیں تیرے لیے ہیں اور بادشاہی بھی تیری ہے، تیرا کوئی شریک نہیں۔","صحیح بخاری · کتاب الحج · حدیث 1549"],
[6,"حضرت عائشہ رضی اللہ عنہا","يَا رَسُولَ اللَّهِ، نَرَى الْجِهَادَ أَفْضَلَ الْعَمَلِ، أَفَلاَ نُجَاهِدُ؟ قَالَ: لاَ، لَكِنْ أَفْضَلُ الْجِهَادِ حَجٌّ مَبْرُورٌ","حضرت عائشہ رضی اللہ عنہا نے عرض کیا: یا رسول اللہ! ہم جہاد کو سب سے افضل عمل سمجھتی ہیں، کیا ہم جہاد نہ کریں؟ آپ ﷺ نے فرمایا: نہیں، بلکہ سب سے افضل جہاد حجِ مبرور ہے۔","صحیح بخاری · کتاب الحج · حدیث 1520"],
[6,"حضرت عبداللہ بن عباس رضی اللہ عنہما","مَا الْعَمَلُ فِي أَيَّامٍ أَفْضَلَ مِنْهَا فِي هَذِهِ، قَالُوا: وَلاَ الْجِهَادُ؟ قَالَ: وَلاَ الْجِهَادُ، إِلاَّ رَجُلٌ خَرَجَ يُخَاطِرُ بِنَفْسِهِ وَمَالِهِ فَلَمْ يَرْجِعْ بِشَيْءٍ","ان دنوں (ذوالحجہ کے پہلے دس دنوں) میں کیا گیا عمل دوسرے دنوں کے عمل سے افضل ہے۔ صحابہ نے کہا: جہاد بھی نہیں؟ فرمایا: جہاد بھی نہیں، مگر وہ شخص جو اپنی جان و مال خطرے میں ڈال کر نکلے اور کچھ بھی واپس نہ لائے۔","صحیح بخاری · کتاب العیدین · حدیث 969"],
[6,"حضرت ابوہریرہ رضی اللہ عنہ","لاَ تُشَدُّ الرِّحَالُ إِلاَّ إِلَى ثَلاَثَةِ مَسَاجِدَ: مَسْجِدِ الْحَرَامِ، وَمَسْجِدِ الرَّسُولِ ﷺ، وَمَسْجِدِ الأَقْصَى","(عبادت کی نیت سے) سفر صرف تین مسجدوں کی طرف کیا جائے: مسجدِ حرام، مسجدِ رسول ﷺ (مسجدِ نبوی) اور مسجدِ اقصیٰ۔","صحیح بخاری · کتاب فضل الصلاۃ · حدیث 1189"],
[6,"حضرت ابوہریرہ رضی اللہ عنہ","صَلاَةٌ فِي مَسْجِدِي هَذَا خَيْرٌ مِنْ أَلْفِ صَلاَةٍ فِيمَا سِوَاهُ، إِلاَّ الْمَسْجِدَ الْحَرَامَ","میری اس مسجد (مسجدِ نبوی) میں ایک نماز دوسری مسجدوں کی ہزار نمازوں سے بہتر ہے، سوائے مسجدِ حرام کے۔","صحیح بخاری · کتاب فضل الصلاۃ · حدیث 1190"],
[6,"حضرت عبداللہ بن زید رضی اللہ عنہ","مَا بَيْنَ بَيْتِي وَمِنْبَرِي رَوْضَةٌ مِنْ رِيَاضِ الْجَنَّةِ","میرے گھر اور میرے منبر کے درمیان کی جگہ جنت کے باغوں میں سے ایک باغ ہے۔","صحیح بخاری · کتاب فضل الصلاۃ · حدیث 1195"],
/* اخلاق و آداب */
[7,"حضرت ابوہریرہ رضی اللہ عنہ","لَيْسَ الشَّدِيدُ بِالصُّرَعَةِ، إِنَّمَا الشَّدِيدُ الَّذِي يَمْلِكُ نَفْسَهُ عِنْدَ الْغَضَبِ","طاقتور وہ نہیں جو کشتی میں دوسرے کو پچھاڑ دے، طاقتور تو وہ ہے جو غصے کے وقت اپنے آپ پر قابو رکھے۔","صحیح بخاری · کتاب الادب · حدیث 6114"],
[7,"حضرت ابوہریرہ رضی اللہ عنہ","أَنَّ رَجُلاً قَالَ لِلنَّبِيِّ ﷺ: أَوْصِنِي، قَالَ: لاَ تَغْضَبْ، فَرَدَّدَ مِرَارًا، قَالَ: لاَ تَغْضَبْ","ایک شخص نے نبی ﷺ سے عرض کیا: مجھے نصیحت کیجیے۔ آپ ﷺ نے فرمایا: غصہ نہ کرو۔ اس نے بار بار کہا، آپ ﷺ نے ہر بار فرمایا: غصہ نہ کرو۔","صحیح بخاری · کتاب الادب · حدیث 6116"],
[7,"حضرت ابوہریرہ رضی اللہ عنہ","مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الآخِرِ فَلاَ يُؤْذِ جَارَهُ، وَمَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الآخِرِ فَلْيُكْرِمْ ضَيْفَهُ، وَمَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الآخِرِ فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ","جو اللہ اور آخرت کے دن پر ایمان رکھتا ہو وہ اپنے پڑوسی کو تکلیف نہ دے، جو اللہ اور آخرت کے دن پر ایمان رکھتا ہو وہ اپنے مہمان کی عزت کرے، اور جو اللہ اور آخرت کے دن پر ایمان رکھتا ہو وہ بھلی بات کہے یا خاموش رہے۔","صحیح بخاری · کتاب الادب · حدیث 6018"],
[7,"حضرت ابوہریرہ رضی اللہ عنہ","وَاللَّهِ لاَ يُؤْمِنُ، وَاللَّهِ لاَ يُؤْمِنُ، وَاللَّهِ لاَ يُؤْمِنُ، قِيلَ: وَمَنْ يَا رَسُولَ اللَّهِ؟ قَالَ: الَّذِي لاَ يَأْمَنُ جَارُهُ بَوَائِقَهُ","اللہ کی قسم وہ ایمان والا نہیں، اللہ کی قسم وہ ایمان والا نہیں، اللہ کی قسم وہ ایمان والا نہیں۔ پوچھا گیا: کون یا رسول اللہ؟ فرمایا: وہ جس کا پڑوسی اس کی تکلیفوں سے محفوظ نہ ہو۔","صحیح بخاری · کتاب الادب · حدیث 6016"],
[7,"حضرت عائشہ رضی اللہ عنہا","مَا زَالَ جِبْرِيلُ يُوصِينِي بِالْجَارِ حَتَّى ظَنَنْتُ أَنَّهُ سَيُوَرِّثُهُ","حضرت جبرائیل علیہ السلام مجھے پڑوسی کے بارے میں مسلسل وصیت کرتے رہے یہاں تک کہ میں نے گمان کیا کہ وہ اسے وارث بنا دیں گے۔","صحیح بخاری · کتاب الادب · حدیث 6014"],
[7,"حضرت عبداللہ بن عمرو رضی اللہ عنہما","لَيْسَ الْوَاصِلُ بِالْمُكَافِئِ، وَلَكِنِ الْوَاصِلُ الَّذِي إِذَا قُطِعَتْ رَحِمُهُ وَصَلَهَا","صلہ رحمی کرنے والا وہ نہیں جو بدلہ چکانے کے لیے ملے، بلکہ صلہ رحمی کرنے والا وہ ہے کہ جب اس سے رشتہ توڑا جائے تو وہ اسے جوڑے۔","صحیح بخاری · کتاب الادب · حدیث 5991"],
[7,"حضرت انس بن مالک رضی اللہ عنہ","مَنْ أَحَبَّ أَنْ يُبْسَطَ لَهُ فِي رِزْقِهِ، وَيُنْسَأَ لَهُ فِي أَثَرِهِ، فَلْيَصِلْ رَحِمَهُ","جو چاہے کہ اس کے رزق میں کشادگی ہو اور اس کی عمر میں برکت ہو، وہ صلہ رحمی کرے۔","صحیح بخاری · کتاب الادب · حدیث 5986"],
[7,"حضرت جریر بن عبداللہ رضی اللہ عنہ","مَنْ لاَ يَرْحَمْ لاَ يُرْحَمْ","جو رحم نہیں کرتا، اس پر رحم نہیں کیا جائے گا۔","صحیح بخاری · کتاب الادب · حدیث 5997"],
[7,"حضرت عائشہ رضی اللہ عنہا","مَهْلاً يَا عَائِشَةُ، إِنَّ اللَّهَ يُحِبُّ الرِّفْقَ فِي الأَمْرِ كُلِّهِ","ٹھہرو اے عائشہ! بے شک اللہ ہر معاملے میں نرمی کو پسند فرماتا ہے۔","صحیح بخاری · کتاب الادب · حدیث 6024"],
[7,"حضرت عمران بن حصین رضی اللہ عنہما","الْحَيَاءُ لاَ يَأْتِي إِلاَّ بِخَيْرٍ","حیا صرف بھلائی ہی لاتی ہے۔","صحیح بخاری · کتاب الادب · حدیث 6117"],
[7,"حضرت ابوہریرہ رضی اللہ عنہ","إِيَّاكُمْ وَالظَّنَّ، فَإِنَّ الظَّنَّ أَكْذَبُ الْحَدِيثِ، وَلاَ تَحَسَّسُوا، وَلاَ تَجَسَّسُوا، وَلاَ تَحَاسَدُوا، وَلاَ تَدَابَرُوا، وَلاَ تَبَاغَضُوا، وَكُونُوا عِبَادَ اللَّهِ إِخْوَانًا","بدگمانی سے بچو، کیونکہ بدگمانی سب سے جھوٹی بات ہے۔ اور ٹوہ میں نہ رہو، جاسوسی نہ کرو، آپس میں حسد نہ کرو، ایک دوسرے سے منہ نہ پھیرو، آپس میں بغض نہ رکھو، اور اے اللہ کے بندو! بھائی بھائی بن جاؤ۔","صحیح بخاری · کتاب الادب · حدیث 6064"],
[7,"حضرت عبداللہ بن عمر رضی اللہ عنہما","الظُّلْمُ ظُلُمَاتٌ يَوْمَ الْقِيَامَةِ","ظلم قیامت کے دن اندھیروں کا سبب ہوگا۔","صحیح بخاری · کتاب المظالم · حدیث 2447"],
[7,"حضرت انس بن مالک رضی اللہ عنہ","انْصُرْ أَخَاكَ ظَالِمًا أَوْ مَظْلُومًا، قَالُوا: يَا رَسُولَ اللَّهِ، هَذَا نَنْصُرُهُ مَظْلُومًا، فَكَيْفَ نَنْصُرُهُ ظَالِمًا؟ قَالَ: تَأْخُذُ فَوْقَ يَدَيْهِ","اپنے بھائی کی مدد کرو، خواہ وہ ظالم ہو یا مظلوم۔ صحابہ نے کہا: یا رسول اللہ! مظلوم کی تو ہم مدد کریں گے، ظالم کی مدد کیسے کریں؟ فرمایا: اس کے ہاتھ پکڑ لو (یعنی اسے ظلم سے روک دو)۔","صحیح بخاری · کتاب المظالم · حدیث 2444"],
[7,"حضرت ابوہریرہ رضی اللہ عنہ","لاَ يُلْدَغُ الْمُؤْمِنُ مِنْ جُحْرٍ وَاحِدٍ مَرَّتَيْنِ","مومن ایک ہی سوراخ سے دو مرتبہ نہیں ڈسا جاتا۔","صحیح بخاری · کتاب الادب · حدیث 6133"],
[7,"حضرت عبداللہ بن مسعود رضی اللہ عنہ","الْمَرْءُ مَعَ مَنْ أَحَبَّ","آدمی اسی کے ساتھ ہوگا جس سے وہ محبت کرتا ہے۔","صحیح بخاری · کتاب الادب · حدیث 6168"],
[7,"حضرت ابوموسیٰ اشعری رضی اللہ عنہ","الْمُؤْمِنُ لِلْمُؤْمِنِ كَالْبُنْيَانِ يَشُدُّ بَعْضُهُ بَعْضًا، وَشَبَّكَ بَيْنَ أَصَابِعِهِ","مومن مومن کے لیے عمارت کی طرح ہے جس کا ایک حصہ دوسرے کو مضبوط کرتا ہے — اور آپ ﷺ نے اپنی انگلیاں ایک دوسرے میں ڈال کر دکھایا۔","صحیح بخاری · کتاب الصلاۃ · حدیث 481"],
[7,"حضرت نعمان بن بشیر رضی اللہ عنہما","تَرَى الْمُؤْمِنِينَ فِي تَرَاحُمِهِمْ وَتَوَادِّهِمْ وَتَعَاطُفِهِمْ كَمَثَلِ الْجَسَدِ، إِذَا اشْتَكَى عُضْوًا تَدَاعَى لَهُ سَائِرُ جَسَدِهِ بِالسَّهَرِ وَالْحُمَّى","تم مومنوں کو آپس کی رحمت، محبت اور شفقت میں ایک جسم کی طرح دیکھو گے: جب جسم کا ایک عضو تکلیف میں ہو تو سارا جسم بے خوابی اور بخار میں اس کا ساتھ دیتا ہے۔","صحیح بخاری · کتاب الادب · حدیث 6011"],
[7,"حضرت عبداللہ بن عمرو رضی اللہ عنہما","أَيُّ الإِسْلاَمِ خَيْرٌ؟ قَالَ: تُطْعِمُ الطَّعَامَ، وَتَقْرَأُ السَّلاَمَ عَلَى مَنْ عَرَفْتَ وَمَنْ لَمْ تَعْرِفْ","(پوچھا گیا) اسلام کی کون سی بات بہتر ہے؟ فرمایا: کھانا کھلاؤ اور سلام کرو، چاہے تم اسے جانتے ہو یا نہ جانتے ہو۔","صحیح بخاری · کتاب الایمان · حدیث 12"],
[7,"حضرت ابوہریرہ رضی اللہ عنہ","يُسَلِّمُ الصَّغِيرُ عَلَى الْكَبِيرِ، وَالْمَارُّ عَلَى الْقَاعِدِ، وَالْقَلِيلُ عَلَى الْكَثِيرِ","چھوٹا بڑے کو سلام کرے، گزرنے والا بیٹھے ہوئے کو اور تھوڑے زیادہ کو سلام کریں۔","صحیح بخاری · کتاب الاستئذان · حدیث 6231"],
/* دعا و ذکر */
[8,"حضرت ابوہریرہ رضی اللہ عنہ","لِكُلِّ نَبِيٍّ دَعْوَةٌ، فَأُرِيدُ إِنْ شَاءَ اللَّهُ أَنْ أَخْتَبِئَ دَعْوَتِي شَفَاعَةً لأُمَّتِي يَوْمَ الْقِيَامَةِ","ہر نبی کے لیے ایک (مقبول) دعا ہے، اور میں چاہتا ہوں کہ ان شاء اللہ اپنی دعا کو قیامت کے دن اپنی امت کی شفاعت کے لیے بچا کر رکھوں۔","صحیح بخاری · کتاب الدعوات · حدیث 6304"],
[8,"حضرت ابوہریرہ رضی اللہ عنہ","يُسْتَجَابُ لأَحَدِكُمْ مَا لَمْ يَعْجَلْ، يَقُولُ: دَعَوْتُ فَلَمْ يُسْتَجَبْ لِي","تم میں سے ہر ایک کی دعا قبول ہوتی ہے جب تک وہ جلدی نہ کرے اور یہ نہ کہنے لگے: میں نے دعا کی مگر قبول نہیں ہوئی۔","صحیح بخاری · کتاب الدعوات · حدیث 6340"],
[8,"حضرت ابوہریرہ رضی اللہ عنہ","كَلِمَتَانِ خَفِيفَتَانِ عَلَى اللِّسَانِ، ثَقِيلَتَانِ فِي الْمِيزَانِ، حَبِيبَتَانِ إِلَى الرَّحْمَنِ: سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، سُبْحَانَ اللَّهِ الْعَظِيمِ","دو کلمے زبان پر ہلکے، ترازو میں بھاری اور رحمن کو بہت محبوب ہیں: سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، سُبْحَانَ اللَّهِ الْعَظِيمِ (اللہ پاک ہے اپنی تعریف کے ساتھ، اللہ پاک ہے جو عظمت والا ہے)۔","صحیح بخاری · کتاب الدعوات · حدیث 6406"],
[8,"حضرت ابوہریرہ رضی اللہ عنہ","مَنْ قَالَ: سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، فِي يَوْمٍ مِائَةَ مَرَّةٍ، حُطَّتْ خَطَايَاهُ وَإِنْ كَانَتْ مِثْلَ زَبَدِ الْبَحْرِ","جس نے ایک دن میں سو مرتبہ ’سبحان اللہ وبحمدہ‘ کہا، اس کے گناہ مٹا دیے جائیں گے خواہ سمندر کی جھاگ کے برابر ہوں۔","صحیح بخاری · کتاب الدعوات · حدیث 6405"],
[8,"حضرت ابوموسیٰ اشعری رضی اللہ عنہ","يَا عَبْدَ اللَّهِ بْنَ قَيْسٍ، أَلاَ أَدُلُّكَ عَلَى كَنْزٍ مِنْ كُنُوزِ الْجَنَّةِ؟ فَقُلْتُ: بَلَى يَا رَسُولَ اللَّهِ، قَالَ: قُلْ: لاَ حَوْلَ وَلاَ قُوَّةَ إِلاَّ بِاللَّهِ","اے عبداللہ بن قیس! کیا میں تمہیں جنت کے خزانوں میں سے ایک خزانہ نہ بتاؤں؟ میں نے کہا: ضرور یا رسول اللہ! فرمایا: کہو: لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ (گناہ سے بچنے اور نیکی کی طاقت صرف اللہ کی مدد سے ہے)۔","صحیح بخاری · کتاب الدعوات · حدیث 6384"],
[8,"حضرت شداد بن اوس رضی اللہ عنہ","سَيِّدُ الاِسْتِغْفَارِ: اللَّهُمَّ أَنْتَ رَبِّي لاَ إِلَهَ إِلاَّ أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ لَكَ بِذَنْبِي، فَاغْفِرْ لِي، فَإِنَّهُ لاَ يَغْفِرُ الذُّنُوبَ إِلاَّ أَنْتَ","استغفار کا سردار یہ ہے: اے اللہ! تو میرا رب ہے، تیرے سوا کوئی معبود نہیں، تو نے مجھے پیدا کیا اور میں تیرا بندہ ہوں، اور میں اپنی استطاعت بھر تیرے عہد اور وعدے پر قائم ہوں۔ میں اپنے کیے کے شر سے تیری پناہ چاہتا ہوں، تیری نعمت کا اقرار کرتا ہوں جو مجھ پر ہے اور اپنے گناہ کا بھی اقرار کرتا ہوں، پس مجھے بخش دے، کیونکہ گناہوں کو تیرے سوا کوئی نہیں بخشتا۔ (جو اسے دن میں یقین کے ساتھ پڑھے اور اسی دن مر جائے وہ جنتی ہے، اور جو رات میں پڑھے اور اسی رات مر جائے وہ بھی جنتی ہے)","صحیح بخاری · کتاب الدعوات · حدیث 6306"],
[8,"حضرت ابوہریرہ رضی اللہ عنہ","وَاللَّهِ إِنِّي لأَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ فِي الْيَوْمِ أَكْثَرَ مِنْ سَبْعِينَ مَرَّةً","اللہ کی قسم! میں دن میں ستر سے زیادہ مرتبہ اللہ سے مغفرت مانگتا اور اس کی طرف توبہ کرتا ہوں۔","صحیح بخاری · کتاب الدعوات · حدیث 6307"],
[8,"حضرت کعب بن عجرہ رضی اللہ عنہ","قُولُوا: اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ، كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ، اللَّهُمَّ بَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ، كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ","کہو: اے اللہ! محمد ﷺ اور آلِ محمد پر رحمت بھیج جیسے تو نے آلِ ابراہیم پر رحمت بھیجی، بے شک تو تعریف والا، بزرگی والا ہے۔ اے اللہ! محمد ﷺ اور آلِ محمد پر برکت نازل فرما جیسے تو نے آلِ ابراہیم پر برکت نازل فرمائی، بے شک تو تعریف والا، بزرگی والا ہے۔ (درودِ ابراہیمی)","صحیح بخاری · کتاب احادیث الانبیاء · حدیث 3370"],
[8,"حضرت عبادہ بن صامت رضی اللہ عنہ","مَنْ تَعَارَّ مِنَ اللَّيْلِ فَقَالَ: لاَ إِلَهَ إِلاَّ اللَّهُ وَحْدَهُ لاَ شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، الْحَمْدُ لِلَّهِ، وَسُبْحَانَ اللَّهِ، وَلاَ إِلَهَ إِلاَّ اللَّهُ، وَاللَّهُ أَكْبَرُ، وَلاَ حَوْلَ وَلاَ قُوَّةَ إِلاَّ بِاللَّهِ، ثُمَّ قَالَ: اللَّهُمَّ اغْفِرْ لِي، أَوْ دَعَا اسْتُجِيبَ لَهُ، فَإِنْ تَوَضَّأَ وَصَلَّى قُبِلَتْ صَلاَتُهُ","جو شخص رات کو جاگے اور کہے: اللہ کے سوا کوئی معبود نہیں، وہ اکیلا ہے اس کا کوئی شریک نہیں، اسی کی بادشاہی ہے اور اسی کے لیے تعریف ہے اور وہ ہر چیز پر قادر ہے۔ تمام تعریفیں اللہ کے لیے ہیں، اللہ پاک ہے، اللہ کے سوا کوئی معبود نہیں، اللہ سب سے بڑا ہے، اور گناہ سے بچنے اور نیکی کی طاقت صرف اللہ کی مدد سے ہے — پھر کہے: اے اللہ! مجھے بخش دے، یا کوئی دعا کرے تو قبول ہوگی، اور اگر وضو کر کے نماز پڑھے تو اس کی نماز قبول ہوگی۔","صحیح بخاری · کتاب التہجد · حدیث 1154"],
[8,"حضرت ابوہریرہ رضی اللہ عنہ","إِذَا أَوَى أَحَدُكُمْ إِلَى فِرَاشِهِ فَلْيَنْفُضْ فِرَاشَهُ بِدَاخِلَةِ إِزَارِهِ، فَإِنَّهُ لاَ يَدْرِي مَا خَلَفَهُ عَلَيْهِ، ثُمَّ يَقُولُ: بِاسْمِكَ رَبِّي وَضَعْتُ جَنْبِي وَبِكَ أَرْفَعُهُ، إِنْ أَمْسَكْتَ نَفْسِي فَارْحَمْهَا، وَإِنْ أَرْسَلْتَهَا فَاحْفَظْهَا بِمَا تَحْفَظُ بِهِ عِبَادَكَ الصَّالِحِينَ","جب تم میں سے کوئی اپنے بستر پر جائے تو اپنے تہبند کے اندرونی حصے سے بستر جھاڑ لے، کیونکہ وہ نہیں جانتا کہ اس کے پیچھے بستر پر کیا آ گیا ہے۔ پھر کہے: اے میرے رب! تیرے نام کے ساتھ میں نے اپنا پہلو رکھا اور تیرے ہی سہارے اسے اٹھاؤں گا۔ اگر تو میری جان روک لے تو اس پر رحم فرما، اور اگر اسے واپس بھیج دے تو اس کی اس طرح حفاظت فرما جس طرح تو اپنے نیک بندوں کی حفاظت فرماتا ہے۔","صحیح بخاری · کتاب الدعوات · حدیث 6320"],
[8,"حضرت عبداللہ بن عباس رضی اللہ عنہما","لاَ إِلَهَ إِلاَّ اللَّهُ الْعَظِيمُ الْحَلِيمُ، لاَ إِلَهَ إِلاَّ اللَّهُ رَبُّ الْعَرْشِ الْعَظِيمِ، لاَ إِلَهَ إِلاَّ اللَّهُ رَبُّ السَّمَاوَاتِ وَرَبُّ الأَرْضِ وَرَبُّ الْعَرْشِ الْكَرِيمِ","اللہ کے سوا کوئی معبود نہیں جو عظمت والا، بردبار ہے۔ اللہ کے سوا کوئی معبود نہیں جو عرشِ عظیم کا رب ہے۔ اللہ کے سوا کوئی معبود نہیں جو آسمانوں کا رب، زمین کا رب اور عرشِ کریم کا رب ہے۔ (نبی ﷺ پریشانی کے وقت یہ دعا پڑھتے تھے)","صحیح بخاری · کتاب الدعوات · حدیث 6346"],
[8,"حضرت انس بن مالک رضی اللہ عنہ","اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَالْعَجْزِ وَالْكَسَلِ، وَالْبُخْلِ وَالْجُبْنِ، وَضَلَعِ الدَّيْنِ وَغَلَبَةِ الرِّجَالِ","اے اللہ! میں فکر و غم سے، عاجزی و سستی سے، بخل و بزدلی سے، قرض کے بوجھ اور لوگوں کے غلبے سے تیری پناہ چاہتا ہوں۔","صحیح بخاری · کتاب الدعوات · حدیث 6363"],
/* کھانا، لباس و روزمرہ */
[9,"حضرت عمر بن ابی سلمہ رضی اللہ عنہ","يَا غُلاَمُ، سَمِّ اللَّهَ، وَكُلْ بِيَمِينِكَ، وَكُلْ مِمَّا يَلِيكَ","اے بچے! اللہ کا نام لو (بسم اللہ پڑھو)، دائیں ہاتھ سے کھاؤ اور اپنے سامنے سے کھاؤ۔","صحیح بخاری · کتاب الاطعمہ · حدیث 5376"],
[9,"حضرت ابوہریرہ رضی اللہ عنہ","طَعَامُ الاِثْنَيْنِ كَافِي الثَّلاَثَةِ، وَطَعَامُ الثَّلاَثَةِ كَافِي الأَرْبَعَةِ","دو آدمیوں کا کھانا تین کے لیے کافی ہوتا ہے اور تین کا کھانا چار کے لیے کافی ہوتا ہے۔","صحیح بخاری · کتاب الاطعمہ · حدیث 5392"],
[9,"حضرت عبداللہ بن عمر رضی اللہ عنہما","الْمُؤْمِنُ يَأْكُلُ فِي مِعًى وَاحِدٍ، وَالْكَافِرُ يَأْكُلُ فِي سَبْعَةِ أَمْعَاءٍ","مومن ایک آنت میں کھاتا ہے اور کافر سات آنتوں میں کھاتا ہے۔","صحیح بخاری · کتاب الاطعمہ · حدیث 5393"],
[9,"حضرت ابوقتادہ رضی اللہ عنہ","إِذَا بَالَ أَحَدُكُمْ فَلاَ يَأْخُذَنَّ ذَكَرَهُ بِيَمِينِهِ، وَلاَ يَسْتَنْجِ بِيَمِينِهِ، وَلاَ يَتَنَفَّسْ فِي الإِنَاءِ","جب تم میں سے کوئی پیشاب کرے تو دائیں ہاتھ سے نہ پکڑے، دائیں ہاتھ سے استنجا نہ کرے اور (پیتے وقت) برتن میں سانس نہ لے۔","صحیح بخاری · کتاب الاشربہ · حدیث 5630"],
[9,"حضرت عبداللہ بن عباس رضی اللہ عنہما","إِذَا أَكَلَ أَحَدُكُمْ طَعَامًا فَلاَ يَمْسَحْ يَدَهُ حَتَّى يَلْعَقَهَا أَوْ يُلْعِقَهَا","جب تم میں سے کوئی کھانا کھائے تو ہاتھ نہ پونچھے یہاں تک کہ اسے چاٹ لے یا کسی کو چٹا دے۔","صحیح بخاری · کتاب الاطعمہ · حدیث 5456"],
[9,"حضرت ابوہریرہ رضی اللہ عنہ","مَا أَسْفَلَ مِنَ الْكَعْبَيْنِ مِنَ الإِزَارِ فَفِي النَّارِ","تہبند کا جو حصہ ٹخنوں سے نیچے ہو، وہ آگ میں ہے۔","صحیح بخاری · کتاب اللباس · حدیث 5787"],
[9,"حضرت عبداللہ بن عمر رضی اللہ عنہما","لاَ يَنْظُرُ اللَّهُ إِلَى مَنْ جَرَّ ثَوْبَهُ خُيَلاَءَ","اللہ اس شخص کی طرف (رحمت کی نظر سے) نہیں دیکھے گا جو تکبر سے اپنا کپڑا گھسیٹتا ہوا چلے۔","صحیح بخاری · کتاب اللباس · حدیث 5783"],
[9,"حضرت ابوہریرہ رضی اللہ عنہ","إِذَا انْتَعَلَ أَحَدُكُمْ فَلْيَبْدَأْ بِالْيُمْنَى، وَإِذَا نَزَعَ فَلْيَبْدَأْ بِالشِّمَالِ، لِيَكُنِ الْيُمْنَى أَوَّلَهُمَا تُنْعَلُ وَآخِرَهُمَا تُنْزَعُ","جب تم میں سے کوئی جوتا پہنے تو دائیں پاؤں سے شروع کرے اور جب اتارے تو بائیں سے شروع کرے، تاکہ دایاں پاؤں پہننے میں پہلا اور اتارنے میں آخری ہو۔","صحیح بخاری · کتاب اللباس · حدیث 5856"],
[9,"حضرت انس بن مالک رضی اللہ عنہ","مَنْ لَبِسَ الْحَرِيرَ فِي الدُّنْيَا فَلَنْ يَلْبَسَهُ فِي الآخِرَةِ","جس (مرد) نے دنیا میں ریشم پہنا، وہ آخرت میں اسے نہیں پہنے گا۔","صحیح بخاری · کتاب اللباس · حدیث 5832"],
[9,"حضرت ابوجحیفہ رضی اللہ عنہ","لاَ آكُلُ مُتَّكِئًا","میں ٹیک لگا کر نہیں کھاتا۔","صحیح بخاری · کتاب الاطعمہ · حدیث 5398"],
[9,"حضرت انس بن مالک رضی اللہ عنہ","الأَيْمَنَ فَالأَيْمَنَ","دائیں طرف والے کو دو، پھر اس کے دائیں والے کو۔ (پینے کی چیز پہلے دائیں طرف والے کو دی جائے)","صحیح بخاری · کتاب الاشربہ · حدیث 5619"],
[9,"حضرت ابوہریرہ رضی اللہ عنہ","إِذَا عَطَسَ أَحَدُكُمْ فَلْيَقُلِ: الْحَمْدُ لِلَّهِ، وَلْيَقُلْ لَهُ أَخُوهُ أَوْ صَاحِبُهُ: يَرْحَمُكَ اللَّهُ، فَإِذَا قَالَ لَهُ: يَرْحَمُكَ اللَّهُ، فَلْيَقُلْ: يَهْدِيكُمُ اللَّهُ وَيُصْلِحُ بَالَكُمْ","جب تم میں سے کسی کو چھینک آئے تو کہے: الحمد للہ (تمام تعریفیں اللہ کے لیے ہیں)، اور اس کا بھائی یا ساتھی کہے: یرحمک اللہ (اللہ تم پر رحم کرے)، اور جب وہ یرحمک اللہ کہے تو چھینکنے والا کہے: یہدیکم اللہ ویصلح بالکم (اللہ تمہیں ہدایت دے اور تمہارا حال درست کرے)۔","صحیح بخاری · کتاب الادب · حدیث 6224"],
[9,"حضرت ابوہریرہ رضی اللہ عنہ","التَّثَاؤُبُ مِنَ الشَّيْطَانِ، فَإِذَا تَثَاءَبَ أَحَدُكُمْ فَلْيَرُدَّهُ مَا اسْتَطَاعَ، فَإِنَّ أَحَدَكُمْ إِذَا تَثَاءَبَ ضَحِكَ مِنْهُ الشَّيْطَانُ","جمائی شیطان کی طرف سے ہے، پس جب تم میں سے کسی کو جمائی آئے تو جہاں تک ہو سکے اسے روکے، کیونکہ جب تم میں سے کوئی جمائی لیتا ہے تو شیطان اس پر ہنستا ہے۔","صحیح بخاری · کتاب الادب · حدیث 6223"],
/* گھر و خاندان */
[10,"حضرت عبداللہ بن مسعود رضی اللہ عنہ","يَا مَعْشَرَ الشَّبَابِ، مَنِ اسْتَطَاعَ مِنْكُمُ الْبَاءَةَ فَلْيَتَزَوَّجْ، فَإِنَّهُ أَغَضُّ لِلْبَصَرِ وَأَحْصَنُ لِلْفَرْجِ، وَمَنْ لَمْ يَسْتَطِعْ فَعَلَيْهِ بِالصَّوْمِ، فَإِنَّهُ لَهُ وِجَاءٌ","اے نوجوانو! تم میں سے جو نکاح کی استطاعت رکھتا ہو وہ نکاح کر لے، کیونکہ یہ نگاہ کو نیچا رکھنے اور شرمگاہ کی حفاظت کرنے والا ہے، اور جو استطاعت نہ رکھے وہ روزے رکھے، کیونکہ روزہ اس کے لیے ڈھال ہے۔","صحیح بخاری · کتاب النکاح · حدیث 5066"],
[10,"حضرت ابوہریرہ رضی اللہ عنہ","تُنْكَحُ الْمَرْأَةُ لأَرْبَعٍ: لِمَالِهَا، وَلِحَسَبِهَا، وَلِجَمَالِهَا، وَلِدِينِهَا، فَاظْفَرْ بِذَاتِ الدِّينِ تَرِبَتْ يَدَاكَ","عورت سے چار باتوں کی وجہ سے نکاح کیا جاتا ہے: اس کے مال، اس کے حسب و نسب، اس کے جمال اور اس کے دین کی وجہ سے۔ پس تم دین والی کو حاصل کرو، تمہارے ہاتھ خاک آلود ہوں (یعنی کامیاب ہو)۔","صحیح بخاری · کتاب النکاح · حدیث 5090"],
[10,"حضرت ابوہریرہ رضی اللہ عنہ","اسْتَوْصُوا بِالنِّسَاءِ خَيْرًا، فَإِنَّ الْمَرْأَةَ خُلِقَتْ مِنْ ضِلَعٍ، وَإِنَّ أَعْوَجَ شَيْءٍ فِي الضِّلَعِ أَعْلاَهُ، فَإِنْ ذَهَبْتَ تُقِيمُهُ كَسَرْتَهُ، وَإِنْ تَرَكْتَهُ لَمْ يَزَلْ أَعْوَجَ، فَاسْتَوْصُوا بِالنِّسَاءِ خَيْرًا","عورتوں کے ساتھ بھلائی کی وصیت قبول کرو، کیونکہ عورت پسلی سے پیدا کی گئی ہے اور پسلی کا سب سے ٹیڑھا حصہ اس کا اوپر والا حصہ ہے؛ اگر تم اسے سیدھا کرنے لگو گے تو توڑ دو گے اور اگر چھوڑ دو گے تو وہ ٹیڑھی ہی رہے گی، پس عورتوں کے ساتھ بھلائی کی وصیت قبول کرو۔","صحیح بخاری · کتاب احادیث الانبیاء · حدیث 3331"],
[10,"حضرت عائشہ رضی اللہ عنہا","مَنِ ابْتُلِيَ مِنْ هَذِهِ الْبَنَاتِ بِشَيْءٍ فَأَحْسَنَ إِلَيْهِنَّ كُنَّ لَهُ سِتْرًا مِنَ النَّارِ","جسے ان بیٹیوں کے ذریعے آزمایا گیا اور اس نے ان کے ساتھ اچھا سلوک کیا، تو وہ اس کے لیے جہنم سے پردہ بن جائیں گی۔","صحیح بخاری · کتاب الادب · حدیث 5995"],
[10,"حضرت ابوہریرہ رضی اللہ عنہ","جَاءَ رَجُلٌ إِلَى رَسُولِ اللَّهِ ﷺ فَقَالَ: يَا رَسُولَ اللَّهِ، مَنْ أَحَقُّ النَّاسِ بِحُسْنِ صَحَابَتِي؟ قَالَ: أُمُّكَ، قَالَ: ثُمَّ مَنْ؟ قَالَ: ثُمَّ أُمُّكَ، قَالَ: ثُمَّ مَنْ؟ قَالَ: ثُمَّ أُمُّكَ، قَالَ: ثُمَّ مَنْ؟ قَالَ: ثُمَّ أَبُوكَ","ایک شخص رسول اللہ ﷺ کے پاس آیا اور کہا: یا رسول اللہ! میرے اچھے سلوک کا سب سے زیادہ حق دار کون ہے؟ فرمایا: تمہاری ماں۔ اس نے کہا: پھر کون؟ فرمایا: پھر تمہاری ماں۔ اس نے کہا: پھر کون؟ فرمایا: پھر تمہاری ماں۔ اس نے کہا: پھر کون؟ فرمایا: پھر تمہارے والد۔","صحیح بخاری · کتاب الادب · حدیث 5971"],
[10,"حضرت جبیر بن مطعم رضی اللہ عنہ","لاَ يَدْخُلُ الْجَنَّةَ قَاطِعٌ","قطع رحمی کرنے والا جنت میں داخل نہیں ہوگا۔","صحیح بخاری · کتاب الادب · حدیث 5984"],
[10,"حضرت ابوبکرہ رضی اللہ عنہ","أَلاَ أُنَبِّئُكُمْ بِأَكْبَرِ الْكَبَائِرِ؟ قَالُوا: بَلَى يَا رَسُولَ اللَّهِ، قَالَ: الإِشْرَاكُ بِاللَّهِ، وَعُقُوقُ الْوَالِدَيْنِ، وَقَوْلُ الزُّورِ","کیا میں تمہیں سب سے بڑے گناہ نہ بتاؤں؟ صحابہ نے کہا: ضرور یا رسول اللہ! فرمایا: اللہ کے ساتھ شرک کرنا، والدین کی نافرمانی کرنا اور جھوٹی بات کہنا۔","صحیح بخاری · کتاب الادب · حدیث 5976"],
[10,"حضرت عبداللہ بن عمر رضی اللہ عنہما","كُلُّكُمْ رَاعٍ وَكُلُّكُمْ مَسْئُولٌ عَنْ رَعِيَّتِهِ","تم میں سے ہر ایک نگران ہے اور ہر ایک سے اس کی رعیت کے بارے میں پوچھا جائے گا۔","صحیح بخاری · کتاب الجمعۃ · حدیث 893"],
/* تجارت و معاملات */
[11,"حضرت حکیم بن حزام رضی اللہ عنہ","الْبَيِّعَانِ بِالْخِيَارِ مَا لَمْ يَتَفَرَّقَا، فَإِنْ صَدَقَا وَبَيَّنَا بُورِكَ لَهُمَا فِي بَيْعِهِمَا، وَإِنْ كَذَبَا وَكَتَمَا مُحِقَتْ بَرَكَةُ بَيْعِهِمَا","خریدار اور فروخت کنندہ کو اس وقت تک اختیار ہے جب تک وہ جدا نہ ہوں۔ اگر دونوں سچ بولیں اور (عیب وغیرہ) بیان کر دیں تو ان کی خرید و فروخت میں برکت دی جاتی ہے، اور اگر جھوٹ بولیں اور چھپائیں تو ان کی خرید و فروخت کی برکت مٹا دی جاتی ہے۔","صحیح بخاری · کتاب البیوع · حدیث 2079"],
[11,"حضرت جابر بن عبداللہ رضی اللہ عنہما","رَحِمَ اللَّهُ رَجُلاً سَمْحًا إِذَا بَاعَ، وَإِذَا اشْتَرَى، وَإِذَا اقْتَضَى","اللہ اس شخص پر رحم فرمائے جو بیچتے وقت، خریدتے وقت اور تقاضا کرتے وقت نرمی اختیار کرے۔","صحیح بخاری · کتاب البیوع · حدیث 2076"],
[11,"حضرت عبداللہ بن عمر رضی اللہ عنہما","لاَ يَبِيعُ بَعْضُكُمْ عَلَى بَيْعِ بَعْضٍ","تم میں سے کوئی اپنے بھائی کی خرید و فروخت پر خرید و فروخت نہ کرے۔","صحیح بخاری · کتاب البیوع · حدیث 2139"],
[11,"حضرت ابوہریرہ رضی اللہ عنہ","مَطْلُ الْغَنِيِّ ظُلْمٌ، فَإِذَا أُتْبِعَ أَحَدُكُمْ عَلَى مَلِيءٍ فَلْيَتْبَعْ","مالدار کا (قرض کی ادائیگی میں) ٹال مٹول کرنا ظلم ہے، اور جب تم میں سے کسی کو مالدار کے حوالے کیا جائے تو وہ حوالہ قبول کر لے۔","صحیح بخاری · کتاب الحوالۃ · حدیث 2287"],
[11,"حضرت ابوہریرہ رضی اللہ عنہ","ثَلاَثَةٌ أَنَا خَصْمُهُمْ يَوْمَ الْقِيَامَةِ: رَجُلٌ أَعْطَى بِي ثُمَّ غَدَرَ، وَرَجُلٌ بَاعَ حُرًّا فَأَكَلَ ثَمَنَهُ، وَرَجُلٌ اسْتَأْجَرَ أَجِيرًا فَاسْتَوْفَى مِنْهُ وَلَمْ يُعْطِهِ أَجْرَهُ","تین آدمیوں کا میں قیامت کے دن مدعی ہوں گا: وہ شخص جس نے میرے نام پر عہد کیا پھر دھوکا دیا، وہ شخص جس نے آزاد آدمی کو بیچ کر اس کی قیمت کھائی، اور وہ شخص جس نے مزدور سے پورا کام لیا مگر اسے اس کی مزدوری نہ دی۔","صحیح بخاری · کتاب الاجارۃ · حدیث 2227"],
[11,"حضرت عائشہ رضی اللہ عنہا","مَنْ أَحْدَثَ فِي أَمْرِنَا هَذَا مَا لَيْسَ مِنْهُ فَهُوَ رَدٌّ","جس نے ہمارے اس دین میں کوئی نئی بات نکالی جو اس میں سے نہیں ہے، وہ مردود ہے۔","صحیح بخاری · کتاب الصلح · حدیث 2697"],
[11,"حضرت معقل بن یسار رضی اللہ عنہ","مَا مِنْ عَبْدٍ يَسْتَرْعِيهِ اللَّهُ رَعِيَّةً يَمُوتُ يَوْمَ يَمُوتُ وَهُوَ غَاشٌّ لِرَعِيَّتِهِ إِلاَّ حَرَّمَ اللَّهُ عَلَيْهِ الْجَنَّةَ","جس بندے کو اللہ کسی رعیت کا نگران بنائے اور وہ اس حال میں مرے کہ اپنی رعیت کے ساتھ دھوکا کرنے والا ہو، اللہ اس پر جنت حرام کر دے گا۔","صحیح بخاری · کتاب الاحکام · حدیث 7150"],
[11,"حضرت عبداللہ بن عمر رضی اللہ عنہما","السَّمْعُ وَالطَّاعَةُ عَلَى الْمَرْءِ الْمُسْلِمِ فِيمَا أَحَبَّ وَكَرِهَ، مَا لَمْ يُؤْمَرْ بِمَعْصِيَةٍ، فَإِذَا أُمِرَ بِمَعْصِيَةٍ فَلاَ سَمْعَ وَلاَ طَاعَةَ","مسلمان پر سننا اور ماننا لازم ہے، چاہے اسے پسند ہو یا ناپسند، جب تک اسے گناہ کا حکم نہ دیا جائے؛ اور جب گناہ کا حکم دیا جائے تو نہ سننا ہے نہ ماننا۔","صحیح بخاری · کتاب الاحکام · حدیث 7144"],
/* صحابہ و فضائل */
[12,"حضرت ابوہریرہ رضی اللہ عنہ","مَثَلِي وَمَثَلُ الأَنْبِيَاءِ مِنْ قَبْلِي كَمَثَلِ رَجُلٍ بَنَى بَيْتًا فَأَحْسَنَهُ وَأَجْمَلَهُ إِلاَّ مَوْضِعَ لَبِنَةٍ مِنْ زَاوِيَةٍ، فَجَعَلَ النَّاسُ يَطُوفُونَ بِهِ وَيَعْجَبُونَ لَهُ وَيَقُولُونَ: هَلاَّ وُضِعَتْ هَذِهِ اللَّبِنَةُ؟ قَالَ: فَأَنَا اللَّبِنَةُ، وَأَنَا خَاتَمُ النَّبِيِّينَ","میری اور مجھ سے پہلے انبیاء کی مثال اس شخص کی طرح ہے جس نے ایک گھر بنایا، اسے خوبصورت اور عمدہ بنایا مگر ایک کونے میں ایک اینٹ کی جگہ چھوڑ دی۔ لوگ اس کے گرد گھومتے، تعجب کرتے اور کہتے: یہ اینٹ کیوں نہ لگائی گئی؟ آپ ﷺ نے فرمایا: وہ اینٹ میں ہوں اور میں خاتم النبیین ہوں۔","صحیح بخاری · کتاب المناقب · حدیث 3535"],
[12,"حضرت عمر بن خطاب رضی اللہ عنہ","لاَ تُطْرُونِي كَمَا أَطْرَتِ النَّصَارَى ابْنَ مَرْيَمَ، فَإِنَّمَا أَنَا عَبْدُهُ، فَقُولُوا: عَبْدُ اللَّهِ وَرَسُولُهُ","میری تعریف میں حد سے نہ بڑھو جیسے نصاریٰ نے حضرت عیسیٰ ابن مریم علیہ السلام کی تعریف میں حد سے بڑھے۔ میں تو اللہ کا بندہ ہوں، پس کہو: اللہ کے بندے اور اس کے رسول۔","صحیح بخاری · کتاب احادیث الانبیاء · حدیث 3445"],
[12,"حضرت عبداللہ بن مسعود رضی اللہ عنہ","خَيْرُ النَّاسِ قَرْنِي، ثُمَّ الَّذِينَ يَلُونَهُمْ، ثُمَّ الَّذِينَ يَلُونَهُمْ","سب سے بہتر لوگ میرے زمانے کے ہیں، پھر ان کے بعد والے، پھر ان کے بعد والے۔","صحیح بخاری · کتاب الشہادات · حدیث 2652"],
[12,"حضرت ابوسعید خدری رضی اللہ عنہ","لاَ تَسُبُّوا أَصْحَابِي، فَلَوْ أَنَّ أَحَدَكُمْ أَنْفَقَ مِثْلَ أُحُدٍ ذَهَبًا مَا بَلَغَ مُدَّ أَحَدِهِمْ وَلاَ نَصِيفَهُ","میرے صحابہ کو برا نہ کہو۔ اگر تم میں سے کوئی احد پہاڑ کے برابر سونا خرچ کرے تو بھی ان کے ایک مد (مٹھی بھر) بلکہ اس کے آدھے کے برابر بھی نہیں پہنچ سکتا۔","صحیح بخاری · کتاب فضائل اصحاب النبی · حدیث 3673"],
[12,"حضرت سعد بن ابی وقاص رضی اللہ عنہ","أَنْتَ مِنِّي بِمَنْزِلَةِ هَارُونَ مِنْ مُوسَى، إِلاَّ أَنَّهُ لاَ نَبِيَّ بَعْدِي","(اے علی!) تم میرے لیے ایسے ہو جیسے ہارون موسیٰ علیہما السلام کے لیے تھے، مگر یہ کہ میرے بعد کوئی نبی نہیں۔","صحیح بخاری · کتاب فضائل اصحاب النبی · حدیث 3706"],
[12,"حضرت سہل بن سعد رضی اللہ عنہ","لأُعْطِيَنَّ الرَّايَةَ غَدًا رَجُلاً يَفْتَحُ اللَّهُ عَلَى يَدَيْهِ، يُحِبُّ اللَّهَ وَرَسُولَهُ، وَيُحِبُّهُ اللَّهُ وَرَسُولُهُ","کل میں جھنڈا اس شخص کو دوں گا جس کے ہاتھ پر اللہ فتح عطا فرمائے گا، وہ اللہ اور اس کے رسول ﷺ سے محبت کرتا ہے اور اللہ اور اس کا رسول ﷺ اس سے محبت کرتے ہیں۔ (پھر آپ ﷺ نے جھنڈا حضرت علی رضی اللہ عنہ کو عطا فرمایا اور خیبر فتح ہوا)","صحیح بخاری · کتاب فضائل اصحاب النبی · حدیث 3701"],
[12,"حضرت مسور بن مخرمہ رضی اللہ عنہما","فَاطِمَةُ بَضْعَةٌ مِنِّي، فَمَنْ أَغْضَبَهَا أَغْضَبَنِي","فاطمہ میرے جسم کا ٹکڑا ہے، جس نے اسے ناراض کیا اس نے مجھے ناراض کیا۔","صحیح بخاری · کتاب فضائل اصحاب النبی · حدیث 3714"],
[12,"حضرت عبداللہ بن عمر رضی اللہ عنہما","هُمَا رَيْحَانَتَايَ مِنَ الدُّنْيَا","یہ دونوں (حسن و حسین رضی اللہ عنہما) دنیا میں میرے دو پھول ہیں۔","صحیح بخاری · کتاب فضائل اصحاب النبی · حدیث 3753"],
[12,"حضرت ابوسعید خدری رضی اللہ عنہ","إِنَّ أَمَنَّ النَّاسِ عَلَيَّ فِي صُحْبَتِهِ وَمَالِهِ أَبُو بَكْرٍ، وَلَوْ كُنْتُ مُتَّخِذًا خَلِيلاً غَيْرَ رَبِّي لاَتَّخَذْتُ أَبَا بَكْرٍ، وَلَكِنْ أُخُوَّةُ الإِسْلاَمِ وَمَوَدَّتُهُ، لاَ يَبْقَيَنَّ فِي الْمَسْجِدِ بَابٌ إِلاَّ سُدَّ إِلاَّ بَابُ أَبِي بَكْرٍ","لوگوں میں اپنی صحبت اور مال کے لحاظ سے مجھ پر سب سے زیادہ احسان کرنے والے ابوبکر ہیں۔ اگر میں اپنے رب کے سوا کسی کو خلیل (گہرا دوست) بناتا تو ابوبکر کو بناتا، لیکن اسلام کی بھائی چارگی اور محبت (کافی) ہے۔ مسجد میں کوئی دروازہ باقی نہ رکھا جائے، سب بند کر دیے جائیں سوائے ابوبکر کے دروازے کے۔","صحیح بخاری · کتاب فضائل اصحاب النبی · حدیث 3654"],
[12,"حضرت ابوہریرہ رضی اللہ عنہ","لَقَدْ كَانَ فِيمَنْ كَانَ قَبْلَكُمْ مِنَ الأُمَمِ مُحَدَّثُونَ، فَإِنْ يَكُنْ فِي أُمَّتِي أَحَدٌ فَإِنَّهُ عُمَرُ","تم سے پہلی امتوں میں ایسے لوگ ہوتے تھے جن سے (اللہ کی طرف سے الہام کے ذریعے) بات کی جاتی تھی، اگر میری امت میں کوئی ایسا ہے تو وہ عمر ہیں۔","صحیح بخاری · کتاب فضائل اصحاب النبی · حدیث 3689"],
[12,"حضرت انس بن مالک رضی اللہ عنہ","آيَةُ الإِيمَانِ حُبُّ الأَنْصَارِ، وَآيَةُ النِّفَاقِ بُغْضُ الأَنْصَارِ","ایمان کی نشانی انصار سے محبت ہے اور نفاق کی نشانی انصار سے بغض ہے۔","صحیح بخاری · کتاب الایمان · حدیث 17"],
/* آخرت و دل کی نرمی */
[13,"حضرت عبداللہ بن عمر رضی اللہ عنہما","كُنْ فِي الدُّنْيَا كَأَنَّكَ غَرِيبٌ أَوْ عَابِرُ سَبِيلٍ","دنیا میں اس طرح رہو گویا تم پردیسی ہو یا راستہ چلنے والے مسافر۔","صحیح بخاری · کتاب الرقاق · حدیث 6416"],
[13,"حضرت عبداللہ بن عباس رضی اللہ عنہما","نِعْمَتَانِ مَغْبُونٌ فِيهِمَا كَثِيرٌ مِنَ النَّاسِ: الصِّحَّةُ وَالْفَرَاغُ","دو نعمتوں میں بہت سے لوگ نقصان میں ہیں: صحت اور فراغت۔","صحیح بخاری · کتاب الرقاق · حدیث 6412"],
[13,"حضرت عبداللہ بن عباس رضی اللہ عنہما","لَوْ كَانَ لاِبْنِ آدَمَ وَادِيَانِ مِنْ مَالٍ لاَبْتَغَى ثَالِثًا، وَلاَ يَمْلأُ جَوْفَ ابْنِ آدَمَ إِلاَّ التُّرَابُ، وَيَتُوبُ اللَّهُ عَلَى مَنْ تَابَ","اگر ابن آدم کے پاس مال کی دو وادیاں ہوں تو وہ تیسری کی خواہش کرے گا، اور ابن آدم کا پیٹ مٹی کے سوا کوئی چیز نہیں بھر سکتی، اور اللہ اس کی توبہ قبول فرماتا ہے جو توبہ کرے۔","صحیح بخاری · کتاب الرقاق · حدیث 6436"],
[13,"حضرت انس بن مالک رضی اللہ عنہ","يَكْبُرُ ابْنُ آدَمَ وَيَكْبُرُ مَعَهُ اثْنَانِ: حُبُّ الْمَالِ، وَطُولُ الْعُمُرِ","ابن آدم بوڑھا ہوتا جاتا ہے اور اس کے ساتھ دو چیزیں بڑھتی جاتی ہیں: مال کی محبت اور لمبی عمر کی خواہش۔","صحیح بخاری · کتاب الرقاق · حدیث 6421"],
[13,"حضرت سہل بن سعد رضی اللہ عنہ","مَنْ يَضْمَنْ لِي مَا بَيْنَ لَحْيَيْهِ وَمَا بَيْنَ رِجْلَيْهِ أَضْمَنْ لَهُ الْجَنَّةَ","جو شخص مجھے اس چیز کی ضمانت دے جو اس کے دو جبڑوں کے درمیان ہے (زبان) اور اس چیز کی جو اس کی دو ٹانگوں کے درمیان ہے (شرمگاہ)، میں اسے جنت کی ضمانت دیتا ہوں۔","صحیح بخاری · کتاب الرقاق · حدیث 6474"],
[13,"حضرت ابوہریرہ رضی اللہ عنہ","إِنَّ الْعَبْدَ لَيَتَكَلَّمُ بِالْكَلِمَةِ مَا يَتَبَيَّنُ فِيهَا، يَزِلُّ بِهَا فِي النَّارِ أَبْعَدَ مِمَّا بَيْنَ الْمَشْرِقِ وَالْمَغْرِبِ","بندہ ایک بات کہہ دیتا ہے جس میں وہ غور نہیں کرتا، اور اس کی وجہ سے جہنم میں مشرق و مغرب کے فاصلے سے بھی زیادہ دور جا گرتا ہے۔","صحیح بخاری · کتاب الرقاق · حدیث 6477"],
[13,"حضرت عائشہ رضی اللہ عنہا","سُئِلَ النَّبِيُّ ﷺ: أَيُّ الأَعْمَالِ أَحَبُّ إِلَى اللَّهِ؟ قَالَ: أَدْوَمُهَا وَإِنْ قَلَّ، وَقَالَ: اكْلَفُوا مِنَ الأَعْمَالِ مَا تُطِيقُونَ","نبی ﷺ سے پوچھا گیا: اللہ کو سب سے محبوب عمل کون سا ہے؟ فرمایا: جو ہمیشہ کیا جائے خواہ تھوڑا ہو۔ اور فرمایا: اتنے ہی عمل کرو جتنے کی تم طاقت رکھتے ہو۔","صحیح بخاری · کتاب الرقاق · حدیث 6464"],
[13,"حضرت ابوہریرہ رضی اللہ عنہ","لَنْ يُدْخِلَ أَحَدًا عَمَلُهُ الْجَنَّةَ، قَالُوا: وَلاَ أَنْتَ يَا رَسُولَ اللَّهِ؟ قَالَ: لاَ، وَلاَ أَنَا، إِلاَّ أَنْ يَتَغَمَّدَنِيَ اللَّهُ بِفَضْلٍ وَرَحْمَةٍ، فَسَدِّدُوا وَقَارِبُوا","کسی کو اس کا عمل جنت میں داخل نہیں کرے گا۔ صحابہ نے کہا: آپ کو بھی نہیں یا رسول اللہ؟ فرمایا: مجھے بھی نہیں، مگر یہ کہ اللہ مجھے اپنے فضل و رحمت سے ڈھانپ لے۔ پس سیدھی راہ پر رہو اور قریب قریب چلو۔","صحیح بخاری · کتاب المرضیٰ · حدیث 5673"],
[13,"حضرت ابوسعید خدری و ابوہریرہ رضی اللہ عنہما","مَا يُصِيبُ الْمُسْلِمَ مِنْ نَصَبٍ وَلاَ وَصَبٍ وَلاَ هَمٍّ وَلاَ حُزْنٍ وَلاَ أَذًى وَلاَ غَمٍّ، حَتَّى الشَّوْكَةِ يُشَاكُهَا، إِلاَّ كَفَّرَ اللَّهُ بِهَا مِنْ خَطَايَاهُ","مسلمان کو جو بھی تھکاوٹ، بیماری، فکر، غم، تکلیف یا پریشانی پہنچتی ہے، یہاں تک کہ کانٹا بھی جو اسے چبھتا ہے، اللہ اس کے ذریعے اس کے گناہ مٹا دیتا ہے۔","صحیح بخاری · کتاب المرضیٰ · حدیث 5641"],
[13,"حضرت ابوہریرہ رضی اللہ عنہ","مَنْ يُرِدِ اللَّهُ بِهِ خَيْرًا يُصِبْ مِنْهُ","اللہ جس کے ساتھ بھلائی کا ارادہ فرماتا ہے، اسے آزمائش میں ڈالتا ہے۔","صحیح بخاری · کتاب المرضیٰ · حدیث 5645"],
[13,"حضرت ابوہریرہ رضی اللہ عنہ","مَا أَنْزَلَ اللَّهُ دَاءً إِلاَّ أَنْزَلَ لَهُ شِفَاءً","اللہ نے کوئی بیماری نہیں اتاری مگر اس کی شفا بھی اتاری ہے۔","صحیح بخاری · کتاب الطب · حدیث 5678"],
[13,"حضرت عائشہ رضی اللہ عنہا","فِي الْحَبَّةِ السَّوْدَاءِ شِفَاءٌ مِنْ كُلِّ دَاءٍ إِلاَّ السَّامَ","کلونجی میں ہر بیماری کی شفا ہے سوائے موت کے۔","صحیح بخاری · کتاب الطب · حدیث 5688"],
[13,"حضرت ابوہریرہ رضی اللہ عنہ","مَنْ شَهِدَ الْجَنَازَةَ حَتَّى يُصَلِّيَ فَلَهُ قِيرَاطٌ، وَمَنْ شَهِدَ حَتَّى تُدْفَنَ فَلَهُ قِيرَاطَانِ، قِيلَ: وَمَا الْقِيرَاطَانِ؟ قَالَ: مِثْلُ الْجَبَلَيْنِ الْعَظِيمَيْنِ","جو جنازے میں حاضر ہو یہاں تک کہ نماز پڑھ لے، اس کے لیے ایک قیراط (اجر) ہے، اور جو دفن تک حاضر رہے اس کے لیے دو قیراط ہیں۔ پوچھا گیا: دو قیراط کیا ہیں؟ فرمایا: دو بڑے پہاڑوں کے برابر۔","صحیح بخاری · کتاب الجنائز · حدیث 1325"],
[13,"حضرت ابوہریرہ رضی اللہ عنہ","أَسْرِعُوا بِالْجَنَازَةِ، فَإِنْ تَكُ صَالِحَةً فَخَيْرٌ تُقَدِّمُونَهَا، وَإِنْ يَكُ سِوَى ذَلِكَ فَشَرٌّ تَضَعُونَهُ عَنْ رِقَابِكُمْ","جنازے کو جلدی لے چلو، کیونکہ اگر وہ نیک ہے تو تم اسے بھلائی کی طرف آگے بڑھا رہے ہو، اور اگر اس کے علاوہ ہے تو وہ ایک برائی ہے جسے تم اپنی گردنوں سے اتار رہے ہو۔","صحیح بخاری · کتاب الجنائز · حدیث 1315"],
[13,"حضرت انس بن مالک رضی اللہ عنہ","لاَ يَتَمَنَّيَنَّ أَحَدُكُمُ الْمَوْتَ لِضُرٍّ نَزَلَ بِهِ، فَإِنْ كَانَ لاَ بُدَّ مُتَمَنِّيًا فَلْيَقُلِ: اللَّهُمَّ أَحْيِنِي مَا كَانَتِ الْحَيَاةُ خَيْرًا لِي، وَتَوَفَّنِي إِذَا كَانَتِ الْوَفَاةُ خَيْرًا لِي","تم میں سے کوئی کسی تکلیف کی وجہ سے موت کی تمنا نہ کرے۔ اگر تمنا کرنا ہی پڑے تو یوں کہے: اے اللہ! مجھے زندہ رکھ جب تک زندگی میرے لیے بہتر ہو، اور مجھے وفات دے جب وفات میرے لیے بہتر ہو۔","صحیح بخاری · کتاب المرضیٰ · حدیث 5671"],
[13,"حضرت عائشہ رضی اللہ عنہا","مَنْ أَحَبَّ لِقَاءَ اللَّهِ أَحَبَّ اللَّهُ لِقَاءَهُ، وَمَنْ كَرِهَ لِقَاءَ اللَّهِ كَرِهَ اللَّهُ لِقَاءَهُ","جو اللہ سے ملاقات کو پسند کرتا ہے، اللہ اس سے ملاقات کو پسند فرماتا ہے، اور جو اللہ سے ملاقات کو ناپسند کرتا ہے، اللہ اس سے ملاقات کو ناپسند فرماتا ہے۔","صحیح بخاری · کتاب الرقاق · حدیث 6507"],
[13,"حضرت عبداللہ بن مسعود رضی اللہ عنہ","أَوَّلُ مَا يُقْضَى بَيْنَ النَّاسِ يَوْمَ الْقِيَامَةِ فِي الدِّمَاءِ","قیامت کے دن لوگوں کے درمیان سب سے پہلے خون (قتل) کے بارے میں فیصلہ کیا جائے گا۔","صحیح بخاری · کتاب الرقاق · حدیث 6533"],
[13,"حضرت عائشہ رضی اللہ عنہا","لَيْسَ أَحَدٌ يُحَاسَبُ يَوْمَ الْقِيَامَةِ إِلاَّ هَلَكَ، فَقُلْتُ: يَا رَسُولَ اللَّهِ، أَلَيْسَ قَدْ قَالَ اللَّهُ تَعَالَى: فَسَوْفَ يُحَاسَبُ حِسَابًا يَسِيرًا؟ فَقَالَ: إِنَّمَا ذَلِكَ الْعَرْضُ، وَلَكِنْ مَنْ نُوقِشَ الْحِسَابَ يَهْلِكْ","قیامت کے دن جس کا حساب لیا جائے گا وہ ہلاک ہو جائے گا۔ میں نے کہا: یا رسول اللہ! کیا اللہ تعالیٰ نے نہیں فرمایا: ’پس اس کا حساب آسان لیا جائے گا‘؟ آپ ﷺ نے فرمایا: وہ تو صرف پیشی ہے، لیکن جس سے حساب میں پوچھ گچھ کی گئی وہ ہلاک ہو جائے گا۔","صحیح بخاری · کتاب الرقاق · حدیث 6536"],
[13,"حضرت ابوہریرہ رضی اللہ عنہ","حُجِبَتِ النَّارُ بِالشَّهَوَاتِ، وَحُجِبَتِ الْجَنَّةُ بِالْمَكَارِهِ","جہنم خواہشوں سے ڈھانپی گئی ہے اور جنت ناگوار چیزوں (مشقتوں) سے ڈھانپی گئی ہے۔","صحیح بخاری · کتاب الرقاق · حدیث 6487"],
[13,"حضرت ابوہریرہ رضی اللہ عنہ","كُلُّ أُمَّتِي يَدْخُلُونَ الْجَنَّةَ إِلاَّ مَنْ أَبَى، قَالُوا: يَا رَسُولَ اللَّهِ، وَمَنْ يَأْبَى؟ قَالَ: مَنْ أَطَاعَنِي دَخَلَ الْجَنَّةَ، وَمَنْ عَصَانِي فَقَدْ أَبَى","میری ساری امت جنت میں داخل ہوگی سوائے اس کے جو انکار کرے۔ صحابہ نے کہا: یا رسول اللہ! انکار کون کرے گا؟ فرمایا: جس نے میری اطاعت کی وہ جنت میں داخل ہوا اور جس نے میری نافرمانی کی اس نے انکار کیا۔","صحیح بخاری · کتاب الاعتصام · حدیث 7280"],
[13,"حضرت سہل بن سعد رضی اللہ عنہ","مَوْضِعُ سَوْطٍ فِي الْجَنَّةِ خَيْرٌ مِنَ الدُّنْيَا وَمَا فِيهَا","جنت میں کوڑے رکھنے کی جگہ دنیا اور جو کچھ اس میں ہے اس سے بہتر ہے۔","صحیح بخاری · کتاب بدء الخلق · حدیث 3250"],
[13,"حضرت ابوہریرہ رضی اللہ عنہ","الشُّهَدَاءُ خَمْسَةٌ: الْمَطْعُونُ، وَالْمَبْطُونُ، وَالْغَرِقُ، وَصَاحِبُ الْهَدَمِ، وَالشَّهِيدُ فِي سَبِيلِ اللَّهِ","شہید پانچ ہیں: طاعون سے مرنے والا، پیٹ کی بیماری سے مرنے والا، ڈوب کر مرنے والا، عمارت گرنے سے مرنے والا اور اللہ کے راستے میں شہید ہونے والا۔","صحیح بخاری · کتاب الجہاد · حدیث 2829"],
[13,"حضرت سہل بن سعد رضی اللہ عنہ","رِبَاطُ يَوْمٍ فِي سَبِيلِ اللَّهِ خَيْرٌ مِنَ الدُّنْيَا وَمَا عَلَيْهَا، وَمَوْضِعُ سَوْطِ أَحَدِكُمْ مِنَ الْجَنَّةِ خَيْرٌ مِنَ الدُّنْيَا وَمَا عَلَيْهَا","اللہ کے راستے میں ایک دن کی سرحد کی حفاظت دنیا اور جو کچھ اس پر ہے اس سے بہتر ہے، اور تم میں سے کسی کے کوڑے کی جگہ جنت میں دنیا اور جو کچھ اس پر ہے اس سے بہتر ہے۔","صحیح بخاری · کتاب الجہاد · حدیث 2892"],
[13,"حضرت انس بن مالک رضی اللہ عنہ","لَغَدْوَةٌ فِي سَبِيلِ اللَّهِ أَوْ رَوْحَةٌ خَيْرٌ مِنَ الدُّنْيَا وَمَا فِيهَا","اللہ کے راستے میں ایک صبح یا ایک شام دنیا اور جو کچھ اس میں ہے اس سے بہتر ہے۔","صحیح بخاری · کتاب الجہاد · حدیث 2794"],
[13,"حضرت عبداللہ بن ابی اوفیٰ رضی اللہ عنہما","لاَ تَتَمَنَّوْا لِقَاءَ الْعَدُوِّ، وَاسْأَلُوا اللَّهَ الْعَافِيَةَ، فَإِذَا لَقِيتُمُوهُمْ فَاصْبِرُوا، وَاعْلَمُوا أَنَّ الْجَنَّةَ تَحْتَ ظِلاَلِ السُّيُوفِ","دشمن سے مقابلے کی تمنا نہ کرو اور اللہ سے عافیت مانگو، پھر جب ان سے مقابلہ ہو جائے تو ثابت قدم رہو اور جان لو کہ جنت تلواروں کے سایوں تلے ہے۔","صحیح بخاری · کتاب الجہاد · حدیث 3024"],
[13,"حضرت سہل بن سعد رضی اللہ عنہ","إِنَّمَا الأَعْمَالُ بِالْخَوَاتِيمِ","اعمال کا دارومدار خاتمے پر ہے۔","صحیح بخاری · کتاب الرقاق · حدیث 6493"]
];
var hadithState = {cat:-1, query:"", open:-1};



/* ---- voice engine: device speech for Hadith / Tarjuma ----
   Hadiths and translations have no Qari recordings the way Quran
   Ayahs do, so the device's own speech voice reads the written text
   aloud. The voice must sound like a good man speaking — clear, a
   little heavy/deep, never rushed — so for every language (Urdu,
   Hindi, English, Arabic) the engine picks the best DEEP MALE voice
   the device actually has: enhanced/premium quality beats compact,
   a known male voice beats an unknown one, and novelty/robot voices
   are pushed to the bottom. The reader can also open the Awaaz
   (voice) picker, hear every male voice on the device, and choose
   his own — that choice is remembered on this device and always
   wins over the automatic pick.
   Delivery is prosodic, not flat: the text is cut into segments at
   sentence and clause boundaries and spoken with real pauses —
   a breath at commas, a full stop at ayah/sentence ends — at a
   slightly slower rate and slightly lower (heavier) pitch. Words
   that carry truth or weight (Allah, indeed, حق, بیشک, सच…) are
   given a pause before them and spoken slower and deeper, so they
   land with emphasis; questions lift a little at the end. A device
   voice cannot laugh or feel wonder like a human — the picker says
   so honestly — but pauses, pacing and emphasis make the reading
   natural and understandable.
   The engine is also built around the ways iPad Safari speech goes
   silently wrong, so a button never sits on "Playing" in silence:
   - voices load asynchronously: getVoices() is empty at first and
     only fills on voiceschanged — we wait for it (event + polling)
     and only speak once a voice of the right language is found;
   - iOS only unlocks speech from a tap: a silent micro-utterance
     inside the tap unlocks it, so later speech (e.g. Tarjuma after
     the Qari finishes an Ayah, with no tap) is allowed to speak;
   - cancel() then speak() in the same tick goes silent on iOS: when
     something was speaking we cancel, wait a beat, then speak;
   - an utterance with no live reference can be garbage-collected
     mid-speech: we keep a reference until it ends;
   - long text stalls: speech is segmented and spoken part by part,
     with a watchdog if onend never arrives;
   - if speech has not really started within a few seconds, or no
     voice of that language exists on the device, the button reverts
     and a clear message explains how to add the voice on iPad. */
var tts = {voices:[], loaded:false, checked:false, unlocked:false, primePending:false,
           utter:null, seq:0, waiters:[], pollTimer:null,
           resumeTimer:null, userPaused:false};
/* the reader's own voice choice per language (voiceURI), remembered
   on this device — voices differ from device to device, so the
   choice belongs to the device, and if it ever disappears the
   automatic best-male pick simply takes over again */
var ttsChoice = {};
try{
  var ttsSavedChoice = window.localStorage &&
    window.localStorage.getItem("alquran.voiceChoice");
  if(ttsSavedChoice) ttsChoice = JSON.parse(ttsSavedChoice) || {};
}catch(e){ ttsChoice = {}; }
function ttsSaveChoice(){
  try{
    if(window.localStorage)
      window.localStorage.setItem("alquran.voiceChoice", JSON.stringify(ttsChoice));
  }catch(e){}
}
function ttsSupported(){return !!(window.speechSynthesis&&window.SpeechSynthesisUtterance)}
function ttsRefreshVoices(){
  if(!ttsSupported())return tts.voices;
  try{
    var v=window.speechSynthesis.getVoices()||[];
    if(v.length){tts.voices=v;tts.loaded=true}
  }catch(e){}
  return tts.voices;
}
function ttsFlushWaiters(ok){
  var w=tts.waiters; tts.waiters=[];
  if(tts.pollTimer){clearInterval(tts.pollTimer);tts.pollTimer=null}
  w.forEach(function(fn){fn(ok)});
}
if(ttsSupported()){
  ttsRefreshVoices();
  var ttsPrevOnVoices=window.speechSynthesis.onvoiceschanged;
  window.speechSynthesis.onvoiceschanged=function(e){
    ttsRefreshVoices();
    if(tts.loaded)ttsFlushWaiters(true);
    if(typeof voicePickerOpen!=="undefined"&&voicePickerOpen)renderVoicePicker();
    if(ttsPrevOnVoices)try{ttsPrevOnVoices(e)}catch(err){}
  };
}
function ttsWhenVoices(cb){
  ttsRefreshVoices();
  if(tts.loaded){cb(true);return}
  var done=false;
  tts.waiters.push(function(ok){if(!done){done=true;cb(ok)}});
  if(!tts.pollTimer){
    var tries=0;
    tts.pollTimer=setInterval(function(){
      tries++; ttsRefreshVoices();
      if(tts.loaded)ttsFlushWaiters(true);
      else if(tries>=16){tts.checked=true;ttsFlushWaiters(false)} /* ~4s, then say so honestly */
    },250);
  }
}
function ttsPrime(){
  /* Call inside the tap. iOS Safari refuses speech that was never
     unlocked by a user gesture; this silent utterance unlocks it. */
  if(!ttsSupported())return;
  try{window.speechSynthesis.resume()}catch(e){}
  ttsRefreshVoices();
  if(tts.unlocked||tts.primePending)return;
  try{
    var u=new SpeechSynthesisUtterance(".");
    u.volume=0; u.rate=10;
    tts.primePending=true;
    u.onend=u.onerror=function(){tts.primePending=false;tts.unlocked=true};
    tts.utter=u;
    window.speechSynthesis.speak(u);
  }catch(e){tts.primePending=false}
}

/* ---- choosing the voice: best deep male voice on the device ---- */
var TTS_FEMALE=["female","mariam","maryam","laila","layla","amira","salma",
  "lekha","veena","priya","swara","kalpana","neerja","kajal","ananya","heera",
  "zira","samantha","karen","moira","tessa","fiona","serena","kate","stephanie",
  "allison","ava","susan","catherine","joelle","noelle","nicky","shelley","flo",
  "grandma","kathy","victoria","agnes","princess","vicki","martha","matilda",
  "nicole","aria","jenny","michelle","ana","emma","uzma","shakila","aisha",
  "fatima","zainab","zaynab","huda","rania","dina","noura","sara","hala","muna",
  "amina","yasmin","rana","heba","salwa","ghada","iman","lina","dalia","farah",
  "nada","reem","samar","sana","wafa","zahra","khadija","noor","amal","asma",
  "hanan","maha","manal","marwa","nadia","najwa","nawal","rasha","rima","sahar",
  "abeer","ahlam","bushra","deema","hadeel","haifa","hind","jana","karima",
  "lamis","lana","latifa","lubna","malak","manar","maram","maysoon","nadine",
  "nahla","najla","nasreen","nisreen","shatha","tahani","widad","zariyah",
  "moaza","ayesha","farzana","hina","iqra","mahnoor","mehwish","nargis","shabnam",
  "shazia","sobia","sonia","tabassum","tahira","tania","tasneem","tehmina",
  "uzma","wajiha","yasmeen","zahida","zainab","zara","zartaj","zeenat","zubaida"];
var TTS_MALE=["male","maged","hamed","tarik","tarek","omar","khalid","yusuf",
  "yousef","salman","aslam","neel","hemant","ravi","prabhat","madhur","daniel",
  "aaron","alex","fred","tom","arthur","gordon","rishi","oliver","david",
  "george","brian","christopher","eric","guy","james","liam","matthew","roger",
  "william","ryan","bruce","junior","ralph","reed","rocko","eddy","grandpa",
  "lee","malcolm","jamie","mark","andrew","steffan","russell","shakir","salim",
  "bassam","jamal","hassan","ahmed","ahmad","mohammed","mohamed","muhammad",
  "karim","rami","walid","ziad","majd","naayf","fadi","sami","tamer","wael",
  "yasser","zaki","adel","adnan","akram","ali","amin","amir","ammar","amr",
  "anwar","arif","arjun","arman","arshad","asad","ashfaq","ashish","ashok",
  "ashraf","asif","asim","atif","ayman","ayub","azhar","aziz","bilal","hamza",
  "imran","irfan","irshad","kabir","manav","manoj","mukesh","naresh","nikhil",
  "pankaj","pradeep","rahul","rajesh","rakesh","ramesh","rohit","sahil","sandeep",
  "sanjay","shubham","sunil","suresh","tanveer","usman","vikram","adil","fazal",
  "fahed","rashid","hamdan","laith","ismael","hedi"];
/* voices known for a deeper, heavier, respectable male sound */
var TTS_DEEP=["daniel","arthur","fred","alex","aaron","george","brian","maged",
  "hamed","hemant","prabhat","rishi","oliver","david","christopher","matthew",
  "william","gordon","tom","bruce","ralph","shakir","bassam","jamal","khalid"];
var TTS_REGIONS={ar:["ar-sa","ar-eg","ar-001","ar-ae","ar-kw","ar-qa","ar-jo",
                    "ar-lb","ar-iq","ar"],
  ur:["ur-pk","ur-in","ur"],
  hi:["hi-in","hi"],
  en:["en-gb","en-us","en-in","en-au","en-ie","en-za","en-ca","en-nz","en"]};
function ttsNameTokens(v){
  return (" "+(v.name||"")+" "+(v.voiceURI||"")+" ").toLowerCase()
    .split(/[^a-z]+/).filter(Boolean);
}
function ttsGender(v){
  var tokens=ttsNameTokens(v), i;
  for(i=0;i<TTS_FEMALE.length;i++)if(tokens.indexOf(TTS_FEMALE[i])>-1)return "f";
  for(i=0;i<TTS_MALE.length;i++)if(tokens.indexOf(TTS_MALE[i])>-1)return "m";
  return "";
}
function ttsVoiceQuality(v){
  var n=(v.name||"")+" "+(v.voiceURI||"");
  if(/premium/i.test(n))return "premium";
  if(/enhanced/i.test(n))return "enhanced";
  if(/natural|neural/i.test(n))return "natural";
  if(/siri/i.test(n))return "siri";
  if(/eloquence/i.test(n))return "eloquence";
  if(/compact/i.test(n))return "compact";
  return "standard";
}
function ttsVoiceScore(v,lang){
  var base=String(lang).toLowerCase();
  var vl=(v.lang||"").toLowerCase().replace(/_/g,"-");
  var g=ttsGender(v), q=ttsVoiceQuality(v), s=0;
  /* a known male voice first — always; then quality, so an enhanced
     male voice is never passed over for a compact/default one */
  s+= g==="m"?1000:(g===""?350:0);
  s+= {premium:520,enhanced:480,natural:460,siri:420,standard:120,
       eloquence:-150,compact:0}[q];
  var prefs=TTS_REGIONS[base]||[base];
  var ri=prefs.indexOf(vl);
  if(ri>-1)s+=(prefs.length-ri)*18;
  else if(vl===base)s+=10;
  var tokens=ttsNameTokens(v);
  for(var i=0;i<TTS_DEEP.length;i++)
    if(tokens.indexOf(TTS_DEEP[i])>-1){s+=60;break}
  if(v.localService)s+=25;
  if(v.default)s+=8;
  /* novelty / robot voices: never for Tarjuma or Hadith */
  if(/zarvox|boing|bubbles|cellos|trinoids|whisper|wobble|bad news|good news|jester|organ|superstar|bahh|bells|badger|novelty/i
      .test(v.name||""))s-=1500;
  return s;
}
function ttsVoicesFor(lang){
  var base=String(lang).toLowerCase(), out=[];
  ttsRefreshVoices().forEach(function(v){
    var vl=(v.lang||"").toLowerCase().replace(/_/g,"-");
    if(vl===base||vl.indexOf(base+"-")===0)
      out.push({voice:v,gender:ttsGender(v),quality:ttsVoiceQuality(v),
                score:ttsVoiceScore(v,lang)});
  });
  out.sort(function(a,b){return b.score-a.score});
  return out;
}
function ttsPickVoice(lang,preferMale){
  var cands=ttsVoicesFor(lang);
  if(!cands.length)return null;
  var chosen=null, want=ttsChoice[lang], i;
  if(want)for(i=0;i<cands.length;i++)
    if(cands[i].voice.voiceURI===want){chosen=cands[i];break}
  var pick=chosen||cands[0];
  var maleCount=0, bestMale=null;
  cands.forEach(function(c){
    if(c.gender==="m"){maleCount++;if(!bestMale)bestMale=c}
  });
  return {voice:pick.voice,gender:pick.gender,quality:pick.quality,
          count:cands.length,maleCount:maleCount,chosen:!!chosen,
          bestMale:bestMale};
}

/* ---- prosody: pauses, pacing and emphasis ----
   Base delivery per language: slightly slower than normal and a
   slightly lower pitch, so the voice sounds heavier and every word
   is clear. Segments then add real pauses and emphasis. */
var TTS_PROSODY={
  ur:{rate:0.88,pitch:0.90},
  hi:{rate:0.90,pitch:0.90},
  en:{rate:0.92,pitch:0.90},
  ar:{rate:0.82,pitch:0.92}
};
/* words that carry truth / weight: pause before them, then speak
   them slower and deeper so the meaning lands */
var TTS_EMPHASIS={
  en:["allah","indeed","surely","verily","certainly","undoubtedly","truth",
      "truthful","never","always","remember","mercy","merciful","paradise",
      "hellfire","righteous","believers","believe","warning","rejoice",
      "glad tidings","lord","fear allah","be mindful"],
  ur:["اللہ","الله","خدا","بیشک","بے شک","یقیناً","یقینا","حق","سچ","ہرگز",
      "ہمیشہ","رحمت","مہربان","جنت","جہنم","ایمان","پرہیزگار","خبردار","سنو",
      "دیکھو","یاد رکھو","ڈرو","بشارت","انعام","قیامت","آخرت"],
  hi:["अल्लाह","निश्चय","सचमुच","निस्संदेह","सच","सत्य","हमेशा","दया",
      "दयावान","कृपालु","जन्नत","स्वर्ग","जहन्नम","नरक","ईमान","डरो","सुनो",
      "देखो","याद रखो","चेतावनी","क़यामत","कयामत","आख़िरत","आखिरत"],
  ar:["الله","اللَّه","الحق","صدق","أبدا","أبدًا","رحمة","الجنة","النار",
      "اتقوا","آمنوا","اذكروا","بشرى","إنما","لقد","قيامة","القيامة"]
};
var TTS_CONJUNCTIONS={
  ur:["اور","کہ","جو","تو","پھر","لیکن","مگر","بلکہ","جب","تب","اگر","چنانچہ",
      "حالانکہ","تاکہ","کیونکہ","اس لیے","لہٰذا","لہذا"],
  hi:["और","कि","जो","तो","फिर","लेकिन","परन्तु","परंतु","जब","तब","यदि",
      "क्योंकि","इसलिए","ताकि","हालाँकि","हालांकि","अतः","अतएव"],
  en:["and","but","which","who","whom","that","for","so","yet","because",
      "when","while","if","then","therefore","indeed"],
  ar:["ثم","فقال","قال","حتى","إذا","لما","بينما","فإن","وإن","لكي","كي"]
};
function ttsNormToken(t){
  return String(t).toLowerCase()
    .replace(/^[.,،؛:!?؟।"'“”‘’()«»\[\]{}<>|/\\-]+/,"")
    .replace(/[.,،؛:!?؟।"'“”‘’()«»\[\]{}<>|/\\-]+$/,"");
}
function ttsClauses(body,lang){
  /* split at clause punctuation, keeping the pause each mark earns */
  var parts=String(body).split(/\s*([،,;؛:：—–]|\s-\s)\s*/);
  var clauses=[];
  for(var i=0;i<parts.length;i+=2){
    var text=(parts[i]||"").trim();
    if(!text)continue;
    var delim=parts[i+1]||"";
    var pause=/[،,]/.test(delim)?280:/[;؛:：]/.test(delim)?400:delim?340:0;
    clauses.push({text:text,pause:pause});
  }
  if(!clauses.length)clauses.push({text:body,pause:0});
  /* long unpunctuated runs (Urdu/Hindi Tarjuma often has no commas):
     give the voice a breath at a conjunction near the middle */
  var limit=(lang==="en")?120:95;
  var out=[];
  clauses.forEach(function(cl){ttsSplitLong(cl,lang,limit,out)});
  return out;
}
function ttsSplitLong(cl,lang,limit,out){
  if(cl.text.length<=limit){out.push(cl);return}
  var words=cl.text.split(/\s+/), conjs=TTS_CONJUNCTIONS[lang]||[];
  var total=cl.text.length, pos=0, best=-1, bestDist=1e9, i, w;
  var offsets=[];
  for(i=0;i<words.length;i++){offsets.push(pos);pos+=words[i].length+1}
  for(i=1;i<words.length;i++){
    w=ttsNormToken(words[i]);
    var isConj=conjs.indexOf(w)>-1||
      (i+1<words.length&&conjs.indexOf(w+" "+ttsNormToken(words[i+1]))>-1);
    if(!isConj)continue;
    var at=offsets[i];
    if(at<total*0.3||at>total*0.78)continue;
    var dist=Math.abs(at-total/2);
    if(dist<bestDist){bestDist=dist;best=i}
  }
  if(best<0){ /* no conjunction: breathe at the space nearest the middle */
    var mid=Math.floor(total/2), cut=cl.text.lastIndexOf(" ",mid);
    if(cut<25)cut=cl.text.indexOf(" ",mid);
    if(cut<25){out.push(cl);return}
    ttsSplitLong({text:cl.text.slice(0,cut).trim(),pause:220},lang,limit,out);
    ttsSplitLong({text:cl.text.slice(cut).trim(),pause:cl.pause},lang,limit,out);
    return;
  }
  ttsSplitLong({text:words.slice(0,best).join(" "),pause:260},lang,limit,out);
  ttsSplitLong({text:words.slice(best).join(" "),pause:cl.pause},lang,limit,out);
}
function ttsPushEmphatic(push,text,lang,pause,rateMul,pitchMul,budget){
  /* find the earliest weighty word; pause before it and give it
     weight (slower, deeper), then carry on with the rest */
  var keys=TTS_EMPHASIS[lang]||[];
  if(!keys.length||budget.left<=0){push(text,pause,rateMul,pitchMul);return}
  var words=String(text).split(/\s+/);
  var norm=words.map(ttsNormToken);
  var at=-1, span=1, foundKey=null;
  for(var i=0;i<words.length&&at<0;i++){
    for(var k=0;k<keys.length;k++){
      if(budget.used[keys[k]])continue; /* zor ek baar — phir aam lehja */
      var kw=keys[k].split(/\s+/);
      if(i+kw.length>words.length)continue;
      var ok=true;
      for(var j=0;j<kw.length;j++)
        if(norm[i+j]!==ttsNormToken(kw[j])){ok=false;break}
      if(ok){at=i;span=kw.length;foundKey=keys[k];break}
    }
  }
  if(at<0){push(text,pause,rateMul,pitchMul);return}
  budget.left--;
  budget.used[foundKey]=true;
  var beforeWords=words.slice(0,at),
      afterWords=words.slice(at+span);
  /* a tiny fragment never stands alone ("And" / "Allah" / "is…"):
     it rides with the weighty word instead of breaking the flow */
  var head=beforeWords.length<=2?beforeWords.join(" "):"",
      tail=afterWords.length<=2?afterWords.join(" "):"";
  var word=(head?head+" ":"")+words.slice(at,at+span).join(" ")+
           (tail?" "+tail:"");
  var before=head?"":beforeWords.join(" "),
      after=tail?"":afterWords.join(" ");
  if(before)push(before,190,rateMul,pitchMul); /* ruk kar — then the word */
  push(word,after?260:pause,rateMul*0.86,pitchMul*0.95);
  if(after)ttsPushEmphatic(push,after,lang,pause,rateMul,pitchMul,budget);
}
function ttsSegments(text,lang){
  var clean=String(text).replace(/\s+/g," ").trim();
  if(!clean)return[];
  var base=TTS_PROSODY[lang]||{rate:0.92,pitch:0.92};
  var segs=[], budget={left:5,used:{}}; /* emphasis stays special, not every word */
  function push(t,pause,rateMul,pitchMul){
    t=String(t).trim(); if(!t)return;
    segs.push({text:t,pause:pause||0,
      rate:+(base.rate*(rateMul||1)).toFixed(3),
      pitch:+(base.pitch*(pitchMul||1)).toFixed(3)});
  }
  var sentences=clean.match(/[^.۔؟?!।؛;…]+(?:[.۔؟?!।؛;…]+|$)/g)||[clean];
  sentences.forEach(function(sen){
    sen=sen.trim(); if(!sen)return;
    var ender=(sen.match(/[.۔؟?!।؛;…]+$/)||[""])[0];
    var isQ=/[؟?]/.test(ender), isEx=ender.indexOf("!")>-1;
    var body=ender?sen.slice(0,sen.length-ender.length).trim():sen;
    if(!body)body=sen;
    var clauses=ttsClauses(body,lang);
    clauses.forEach(function(cl,ci){
      var last=ci===clauses.length-1;
      /* full stop at sentence / ayah end; a question lifts a little,
         an exclamation carries a little more weight */
      var pause=last?(isQ||isEx?640:580):cl.pause;
      ttsPushEmphatic(push,cl.text,lang,pause,
        isEx?0.97:1, isQ?1.08:(isEx?1.05:1), budget);
    });
  });
  if(!segs.length)
    segs.push({text:clean,pause:0,rate:base.rate,pitch:base.pitch});
  segs[segs.length-1].pause=0;
  return segs;
}
function ttsStop(){
  tts.seq++;
  tts.userPaused=false;
  tts.primePending=false;
  if(tts.resumeTimer){clearInterval(tts.resumeTimer);tts.resumeTimer=null}
  if(ttsSupported())try{window.speechSynthesis.cancel()}catch(e){}
  tts.utter=null;
}
function ttsSpeak(opts){
  /* opts: {text, lang, voiceOverride, onVoice, onStart, onEnd, onFail}
     onStart fires only when speech really begins; onFail(reason) with
     reason unsupported | no-voices | no-voice | timeout | error. */
  ttsPrime();
  if(!ttsSupported()){if(opts.onFail)opts.onFail("unsupported");return}
  var mySeq=++tts.seq;
  tts.userPaused=false;
  var segs=ttsSegments(opts.text,opts.lang);
  if(!segs.length){if(opts.onFail)opts.onFail("error");return}
  ttsWhenVoices(function(loaded){
    if(mySeq!==tts.seq)return;
    var pick=null;
    if(opts.voiceOverride){
      pick={voice:opts.voiceOverride,
            gender:ttsGender(opts.voiceOverride),
            quality:ttsVoiceQuality(opts.voiceOverride),
            count:1,maleCount:0,chosen:true,bestMale:null};
    }else if(loaded){
      pick=ttsPickVoice(opts.lang,true);
    }
    if(!pick){if(opts.onFail)opts.onFail(loaded?"no-voice":"no-voices");return}
    if(opts.onVoice)opts.onVoice(pick);
    var wasBusy=false;
    try{
      wasBusy=(window.speechSynthesis.speaking||window.speechSynthesis.pending)
        &&!tts.primePending;
    }catch(e){}
    if(wasBusy)try{window.speechSynthesis.cancel()}catch(e){}
    var idx=0, started=false, finished=false, startTimer=null, partTimer=null;
    function cleanup(){
      if(startTimer)clearTimeout(startTimer);
      if(partTimer)clearTimeout(partTimer);
      if(tts.resumeTimer){clearInterval(tts.resumeTimer);tts.resumeTimer=null}
    }
    function fail(reason){
      if(finished||mySeq!==tts.seq)return;
      finished=true; cleanup();
      try{window.speechSynthesis.cancel()}catch(e){}
      if(opts.onFail)opts.onFail(reason);
    }
    function done(){
      if(finished||mySeq!==tts.seq)return;
      finished=true; cleanup();
      if(opts.onEnd)opts.onEnd();
    }
    function waitPause(ms){
      /* a real silence between segments — commas breathe, full
         stops rest; a user pause holds the silence too */
      if(!ms){speakSeg();return}
      var waited=0;
      (function tick(){
        if(finished||mySeq!==tts.seq)return;
        if(tts.userPaused){setTimeout(tick,160);return}
        waited+=40;
        if(waited>=ms){speakSeg();return}
        setTimeout(tick,40);
      })();
    }
    function speakSeg(){
      if(finished||mySeq!==tts.seq)return;
      if(idx>=segs.length){done();return}
      var seg=segs[idx];
      var u=new SpeechSynthesisUtterance(seg.text);
      u.voice=pick.voice;
      u.lang=pick.voice.lang||opts.lang;
      u.rate=seg.rate;
      u.pitch=seg.pitch;
      u.volume=1;
      tts.utter=u; /* live reference, or the utterance can vanish mid-speech */
      u.onstart=function(){
        if(mySeq!==tts.seq)return;
        tts.unlocked=true;
        if(startTimer){clearTimeout(startTimer);startTimer=null}
        if(!started){started=true;if(opts.onStart)opts.onStart()}
      };
      u.onend=function(){
        if(finished||mySeq!==tts.seq)return;
        if(partTimer)clearTimeout(partTimer);
        idx++; waitPause(seg.pause);
      };
      u.onerror=function(ev){
        if(finished||mySeq!==tts.seq)return;
        var err=ev&&ev.error?ev.error:"";
        if(err==="interrupted"||err==="canceled")return; /* our own cancel */
        if(partTimer)clearTimeout(partTimer);
        if(!started&&idx===0){fail("error");return}
        idx++; waitPause(seg.pause); /* skip a bad part, keep reading */
      };
      try{window.speechSynthesis.speak(u)}catch(e){fail("error");return}
      try{window.speechSynthesis.resume()}catch(e){}
      /* watchdog: if onend never arrives, move on instead of hanging */
      var est=Math.max(12000,seg.text.length*700/seg.rate);
      partTimer=setTimeout(function(){
        if(finished||mySeq!==tts.seq||tts.userPaused)return;
        idx++; waitPause(seg.pause);
      },est);
    }
    startTimer=setTimeout(function(){if(!started)fail("timeout")},4500);
    if(tts.resumeTimer)clearInterval(tts.resumeTimer);
    tts.resumeTimer=setInterval(function(){
      if(mySeq!==tts.seq){
        clearInterval(tts.resumeTimer);tts.resumeTimer=null;return;
      }
      try{
        if(!tts.userPaused&&window.speechSynthesis.paused)
          window.speechSynthesis.resume();
      }catch(e){}
    },4000);
    /* cancel-then-speak in the same tick goes silent on iOS */
    if(wasBusy)setTimeout(speakSeg,90);
    else speakSeg();
  });
}

/* ---- Awaaz picker: hear and choose the male voice per language ----
   Lists the voices this device actually has for Urdu, Hindi, English
   and Arabic — male voices first, best quality first — and lets the
   reader tap one to hear it and keep it. "Auto" keeps the engine's
   best deep male pick. Where the device has no male voice, or only
   a light compact one, the picker says so plainly and gives the
   iPad steps to download an enhanced voice. */
var voicePickerOpen=false;
var VP_LANGS=[
  {code:"ur",name:"Urdu",ur:"اردو",use:"Tarjuma"},
  {code:"hi",name:"Hindi",ur:"ہندی",use:"Tarjuma",hi:"हिन्दी"},
  {code:"en",name:"English",ur:"انگریزی",use:"Tarjuma"},
  {code:"ar",name:"Arabic",ur:"عربی",use:"Hadith · سنیں"}
];
var VP_TEST={
  ur:"بسم اللہ الرحمن الرحیم۔ بیشک، یہ اردو آواز ہے۔ ترجمہ اسی آواز میں، رک رک کر اور واضح سنایا جائے گا۔",
  hi:"अल्लाह के नाम से, जो बड़ा कृपालु और अत्यन्त दयावान है। निश्चय, यह हिन्दी आवाज़ है। तरजुमा इसी आवाज़ में सुनाया जाएगा।",
  en:"In the name of Allah, the Most Merciful. Indeed, this is the English voice. The translation will be read in this voice, slowly and clearly.",
  ar:"بسم الله الرحمن الرحيم. إنما هذه هي الأصوات العربية. ستُقرأ الأحاديث والأدعية بهذا الصوت."
};
function vpQualityLabel(q){
  return {premium:"Premium · سب سے بہترین",enhanced:"Enhanced · بہترین",
          natural:"Natural · بہترین",siri:"Siri",standard:"Standard",
          eloquence:"Eloquence · روبوٹ جیسی",compact:"Compact · ہلکی آواز"}[q]||q;
}
function vpGenderLabel(g){
  return g==="m"?"Mard · مرد":g==="f"?"Aurat · عورت":"—";
}
function vpStepsHTML(langName){
  return '<span lang="ur" dir="rtl">بہترین (Enhanced) مرد آواز ڈاؤن لوڈ کرنے کے لیے: '+
    'Settings ← Accessibility ← Spoken Content ← Voices ← '+langName+
    ' منتخب کریں، پھر Enhanced آواز ڈاؤن لوڈ کریں۔ اس کے بعد یہاں واپس آ کر وہی آواز منتخب کریں۔</span><br>'+
    'Download a better male voice: Settings → Accessibility → Spoken Content → '+
    'Voices → '+langName+' → download the Enhanced voice, then come back here '+
    'and choose it.';
}
function vpSectionHTML(L){
  var cands=ttsVoicesFor(L.code);
  var pick=cands.length?ttsPickVoice(L.code,true):null;
  var chosenURI=ttsChoice[L.code]||"";
  var head='<div class="vp-sec-head"><h3>'+
    (L.hi?'<span lang="hi">'+L.hi+'</span> ':'')+
    '<span class="ur" lang="ur" dir="rtl">'+L.ur+'</span> '+L.name+
    ' <span class="vp-use">'+L.use+'</span></h3></div>';
  if(!ttsSupported())
    return '<section class="vp-sec">'+head+
      '<p class="vp-warn"><span lang="ur" dir="rtl">اس ڈیوائس میں آواز کی سہولت موجود نہیں ہے۔</span><br>'+
      'Voice is not available on this device/browser.</p></section>';
  if(!cands.length&&!tts.loaded&&!tts.checked)
    return '<section class="vp-sec">'+head+
      '<p class="vp-hint">Awaazein load ho rahi hain… '+
      '<span class="ur" lang="ur" dir="rtl">آوازیں لوڈ ہو رہی ہیں…</span></p></section>';
  if(!cands.length)
    return '<section class="vp-sec">'+head+
      '<p class="vp-warn"><b><span lang="ur" dir="rtl">اس ڈیوائس میں '+L.ur+
      ' آواز موجود نہیں ہے۔</span></b><br>No '+L.name+
      ' voice is installed on this device.<br>'+vpStepsHTML(L.name)+'</p></section>';
  var warn="";
  if(pick.maleCount===0)
    warn='<p class="vp-warn"><b><span lang="ur" dir="rtl">اس ڈیوائس میں '+L.ur+
      ' مرد آواز موجود نہیں ہے</span></b> — اس لیے ابھی '+esc(pick.voice.name)+
      ' آواز استعمال ہوگی۔<br>No '+L.name+' male voice on this device, so '+
      esc(pick.voice.name)+' is used for now.<br>'+vpStepsHTML(L.name)+'</p>';
  else if(pick.bestMale&&(pick.bestMale.quality==="compact"||
           pick.bestMale.quality==="eloquence"))
    warn='<p class="vp-warn"><span lang="ur" dir="rtl">اس ڈیوائس میں '+L.ur+
      ' کی صرف ہلکی (Compact) مرد آواز ہے۔ Enhanced آواز ڈاؤن لوڈ کرنے سے آواز صاف اور بھاری ہو جائے گی۔</span><br>'+
      'Only a light (compact) '+L.name+' male voice is installed. '+
      'An Enhanced voice will sound clearer and deeper.<br>'+
      vpStepsHTML(L.name)+'</p>';
  var autoOn=!chosenURI;
  var rows='<button class="vp-row'+(autoOn?" on":"")+'" data-action="voice-pick" '+
    'data-lang="'+L.code+'" data-uri="" aria-pressed="'+(autoOn?"true":"false")+'">'+
    '<span class="vp-row-main"><span class="vp-name">Auto — sab se achhi mard awaaz '+
    '<span class="ur" lang="ur" dir="rtl">خودکار</span></span>'+
    '<span class="vp-sub">Abhi: '+esc(cands[0].voice.name)+' · '+
    vpGenderLabel(cands[0].gender)+' · '+vpQualityLabel(cands[0].quality)+
    '</span></span>'+
    '<span class="vp-row-side">'+(autoOn?I.check:"")+I.play+'</span></button>';
  rows+=cands.map(function(c){
    var on=chosenURI===c.voice.voiceURI;
    return '<button class="vp-row'+(on?" on":"")+'" data-action="voice-pick" '+
      'data-lang="'+L.code+'" data-uri="'+esc(c.voice.voiceURI)+
      '" aria-pressed="'+(on?"true":"false")+'" aria-label="Choose and test voice '+
      esc(c.voice.name)+'">'+
      '<span class="vp-row-main"><span class="vp-name">'+esc(c.voice.name)+'</span>'+
      '<span class="vp-badges">'+
      '<span class="vp-badge'+(c.gender==="m"?" male":"")+'">'+vpGenderLabel(c.gender)+'</span>'+
      '<span class="vp-badge'+((c.quality==="enhanced"||c.quality==="premium"||
        c.quality==="natural")?" good":(c.quality==="compact"||
        c.quality==="eloquence")?" weak":"")+'">'+vpQualityLabel(c.quality)+'</span>'+
      '<span class="vp-badge">'+esc(c.voice.lang||L.code)+'</span>'+
      (c.voice.default?'<span class="vp-badge">Default</span>':"")+
      '</span></span>'+
      '<span class="vp-row-side">'+(on?I.check:"")+I.play+'</span></button>';
  }).join("");
  return '<section class="vp-sec">'+head+warn+
    '<p class="vp-hint">Kisi awaaz par tap karein — wohi sunai degi aur wohi '+
    'pasand yaad rahegi. <span class="ur" lang="ur" dir="rtl">کسی آواز پر ٹیپ کریں، وہی سنائی دے گی اور وہی یاد رہے گی۔</span></p>'+
    '<div class="vp-rows">'+rows+'</div></section>';
}
function renderVoicePicker(){
  var body=document.getElementById("voicePickerBody");
  if(!body)return;
  body.innerHTML=
    '<p class="vp-intro"><span class="ur" lang="ur" dir="rtl">ترجمہ اور حدیث کی آواز یہاں سے منتخب کریں۔ '+
    'ہر زبان کے لیے اس ڈیوائس کی سب سے اچھی، بھاری مرد آواز خودکار طور پر منتخب ہے — '+
    'آواز آہستہ، رک رک کر اور اہم لفظ پر زور دے کر پڑھے گی۔</span><br>'+
    'Choose the voice for Tarjuma and Hadith. For each language the best '+
    'deep male voice on this device is picked automatically, and it reads slowly, '+
    'with pauses and emphasis on the important words. '+
    'Sach ye hai ke device ki awaaz insaan ki tarah hans ya hairan nahi ho sakti — '+
    'lekin rukna, ahista bolna aur ahem lafz par zor dena, ye sab set kar diya gaya hai.</p>'+
    VP_LANGS.map(vpSectionHTML).join("")+
    '<p class="vp-foot"><span class="ur" lang="ur" dir="rtl">قاری صاحب کی تلاوت اصل انسانی آواز ہے، وہ ویسی ہی رہے گی۔ '+
    'یہ انتخاب صرف ترجمہ اور حدیث کی آواز کے لیے ہے۔</span><br>'+
    'Qari Sahab\'s recitation is a real human voice and stays exactly as it is — '+
    'this choice is only for the Tarjuma and Hadith voice.</p>';
}
function openVoicePicker(){
  hideVoiceNotice();
  stopSpeak(); /* never two voices at once while choosing */
  if(!audio.paused)audio.pause();
  voicePickerOpen=true;
  var el=document.getElementById("voicePicker");
  if(el)el.hidden=false;
  renderVoicePicker();
  ttsPrime();
  ttsWhenVoices(function(){if(voicePickerOpen)renderVoicePicker()});
  var card=document.getElementById("voicePickerCard");
  if(card)card.scrollTop=0;
}
function closeVoicePicker(){
  voicePickerOpen=false;
  ttsStop();
  var el=document.getElementById("voicePicker");
  if(el)el.hidden=true;
}
function pickVoice(lang,uri){
  if(uri)ttsChoice[lang]=uri;
  else delete ttsChoice[lang];
  ttsSaveChoice();
  renderVoicePicker();
  /* hear it at once, with the same pauses and emphasis as Tarjuma */
  var voice=null;
  if(uri){
    var cands=ttsVoicesFor(lang);
    for(var i=0;i<cands.length;i++)
      if(cands[i].voice.voiceURI===uri){voice=cands[i].voice;break}
  }
  ttsSpeak({text:VP_TEST[lang],lang:lang,voiceOverride:voice,
    onFail:function(reason){voiceFailNotice(lang,reason)}});
  var L=VP_LANGS.filter(function(x){return x.code===lang})[0];
  toast((L?L.name:lang)+" awaaz: "+(voice?voice.name:"Auto — sab se achhi mard awaaz"));
}
(function(){
  var overlay=document.getElementById("voicePicker");
  if(overlay)overlay.addEventListener("click",function(e){
    if(e.target===overlay)closeVoicePicker();
  });
  document.addEventListener("keydown",function(e){
    if(e.key==="Escape"&&voicePickerOpen)closeVoicePicker();
  });
})();

/* ---- voice notice: an honest, readable message when speech cannot
   happen, instead of a button stuck on "Playing" in silence ---- */
var voiceNoticeTimer=null;
function voiceNotice(html){
  var el=document.getElementById("voiceNotice");
  if(!el){toast(html.replace(/<[^>]+>/g," "));return}
  el.querySelector(".vn-text").innerHTML=html;
  el.classList.add("show");
  clearTimeout(voiceNoticeTimer);
  voiceNoticeTimer=setTimeout(hideVoiceNotice,30000);
}
function hideVoiceNotice(){
  var el=document.getElementById("voiceNotice");
  if(el)el.classList.remove("show");
  clearTimeout(voiceNoticeTimer);
}
function noVoiceNotice(lang){
  var names={ar:["عربی","Arabic"],ur:["اردو","Urdu"],
             hi:["ہندی","Hindi"],en:["انگریزی","English"]};
  var n=names[lang]||names.ar;
  var extra=lang==="ur"
    ?" اگر فہرست میں اردو نہ ملے تو اس iPad میں اردو آواز موجود نہیں — پھر ہندی یا English ترجمہ منتخب کریں۔":"";
  voiceNotice(
    '<b><span lang="ur" dir="rtl">اس ڈیوائس میں '+n[0]+' آواز موجود نہیں ہے، اس لیے آواز نہیں آئی۔</span></b><br>'+
    '<span lang="ur" dir="rtl">iPad میں آواز شامل کرنے کے لیے: Settings ← Accessibility ← Spoken Content ← Voices ← '+n[1]+' منتخب کر کے آواز ڈاؤن لوڈ کریں، پھر دوبارہ سنیں دبائیں۔'+extra+'</span><br>'+
    'No '+n[1]+' voice is installed on this device, so nothing could be spoken. '+
    'Add one in Settings → Accessibility → Spoken Content → Voices → '+n[1]+
    ' (download it), then tap Play again.'+
    (lang==="ur"?' If Urdu is not listed there, this iPad has no Urdu voice — choose Hindi or English Tarjuma instead.':'')+
    '<br><button class="vn-btn" data-action="voice-picker">'+I.voice+
    'Awaaz dekhein <span class="ur" lang="ur" dir="rtl">آواز منتخب کریں</span></button>');
}
function voiceFailNotice(lang,reason){
  if(reason==="unsupported"){
    voiceNotice('<b><span lang="ur" dir="rtl">اس ڈیوائس میں آواز کی سہولت موجود نہیں ہے۔</span></b><br>'+
      'Voice is not available on this device/browser.');
  }else if(reason==="timeout"||reason==="error"){
    voiceNotice('<b><span lang="ur" dir="rtl">آواز شروع نہیں ہو سکی۔</span></b><br>'+
      '<span lang="ur" dir="rtl">iPad کا volume بڑھا کر اور silent (خاموش) بٹن دیکھ کر دوبارہ دبائیں۔ اگر پھر بھی آواز نہ آئے تو Settings ← Accessibility ← Spoken Content ← Voices میں جا کر آواز ڈاؤن لوڈ کریں۔</span><br>'+
      'The voice could not start. Check the volume / silent switch and tap again; '+
      'if it stays silent, download a voice in Settings → Accessibility → Spoken Content → Voices.');
  }else noVoiceNotice(lang);
}

/* ---- Hadith voice button: سنیں ----
   "روکیں" (Playing) shows ONLY while speech is really speaking; while
   the voice is being found the button says آواز آ رہی ہے…, and on any
   failure it reverts to سنیں with the message above. The spoken text
   is exactly the Arabic Hadith written on screen. */
var speakState={key:null,phase:"idle"}; /* idle | loading | playing */
function paintSpeakBtn(){
  document.querySelectorAll("[data-speak-key]").forEach(function(btn){
    var on=btn.getAttribute("data-speak-key")===speakState.key;
    btn.classList.toggle("on",on&&speakState.phase==="playing");
    btn.classList.toggle("loading",on&&speakState.phase==="loading");
    btn.innerHTML=on&&speakState.phase==="playing"
      ?I.pause+'<span class="ur" lang="ur" dir="rtl">روکیں</span>'
      :on&&speakState.phase==="loading"
      ?'<span class="ur" lang="ur" dir="rtl">آواز آ رہی ہے…</span>'
      :I.play+'<span class="ur" lang="ur" dir="rtl">سنیں</span>';
  });
}
function resetSpeakState(){
  speakState.key=null; speakState.phase="idle"; paintSpeakBtn();
}
function stopSpeak(){
  /* stops every device voice: Hadith, single Tarjuma and the
     continuous Play Tarjuma mode — never two voices at once */
  stopTarjumaMode();
  ttsStop();
  resetSpeakState();
  resetTarjumaSingle();
}
function speakArabic(text,key){
  if(speakState.key===key){stopSpeak();return}
  stopSpeak();
  speakState.key=key; speakState.phase="loading"; paintSpeakBtn();
  var clean=String(text)
    .replace(/ﷺ/g,"صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ")
    .replace(/[۞۩﴿﴾]/g," ")
    .replace(/\s+/g," ").trim();
  ttsSpeak({text:clean,lang:"ar",preferMale:true,
    onVoice:function(pick){noteIfNoMaleVoice("ar",pick)},
    onStart:function(){
      if(speakState.key===key){speakState.phase="playing";paintSpeakBtn()}
    },
    onEnd:function(){if(speakState.key===key)resetSpeakState()},
    onFail:function(reason){
      if(speakState.key===key)resetSpeakState();
      voiceFailNotice("ar",reason);
    }});
}
function voiceBtnHTML(action,i,key){
  var on=speakState.key===key;
  var label=on&&speakState.phase==="playing"
    ?I.pause+'<span class="ur" lang="ur" dir="rtl">روکیں</span>'
    :on&&speakState.phase==="loading"
    ?'<span class="ur" lang="ur" dir="rtl">آواز آ رہی ہے…</span>'
    :I.play+'<span class="ur" lang="ur" dir="rtl">سنیں</span>';
  return '<button class="hd-voice'+(on&&speakState.phase==="playing"?" on":"")+
    (on&&speakState.phase==="loading"?" loading":"")+'" data-action="'+action+
    '" data-i="'+i+'" data-speak-key="'+key+
    '" aria-label="Listen in Arabic — عربی میں سنیں">'+label+'</button>';
}

/* ---- Play Tarjuma: translation read aloud ----
   Every Ayah card has a yellow ▶ Tarjuma button on its left that reads
   that Ayah's translation aloud. "Play Tarjuma" at the top of the
   reading view opens Urdu / Hindi / English; choosing one runs the
   whole Surah/Parah baari baari: Qari Sahab recites Ayah 1, then the
   translation voice reads Ayah 1's Tarjuma, then the Qari recites
   Ayah 2, then its Tarjuma, and so on. They take turns — the Qari
   waits while the Tarjuma speaks and the Tarjuma waits while the Qari
   recites. A male voice is preferred; if the device has none for that
   language, the voice it does have is used and the reader is told. */
var TARJUMA_LANGS={
  ur:{label:"Urdu",idx:6},
  hi:{label:"Hindi",idx:5},
  en:{label:"English",idx:4}
};
var tarjuma={active:false,lang:null,list:[],pos:-1,phase:null,paused:false,
             pendingAdvance:false,menuOpen:false,startToken:0,voiceNoteShown:{}};
var tarjumaSingle={g:null,phase:"idle",lang:null};
var tarjumaLang=null; /* last language chosen from the Play Tarjuma menu */
function tarjumaText(g,lang){
  return String(ayah(g)[TARJUMA_LANGS[lang].idx]||"")
    .replace(/ﷺ/g,"صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ")
    .replace(/[\[\]()]/g," ")
    .replace(/\s+-\s+/g,", ")
    .replace(/^\s*-\s+|\s+-\s*$/g,"")
    .replace(/\s+/g," ").trim();
}
function singleTarjumaLang(){
  if(tarjumaLang)return tarjumaLang;
  if(state.showUr)return "ur";
  if(state.showHi)return "hi";
  if(state.showEn)return "en";
  return "ur";
}
function noteIfNoMaleVoice(lang,pick){
  /* never silently use a bad voice: if this device has no male voice
     for the language, or only a light compact one, say so plainly
     (once per language) with the way to fix it */
  if(!pick||tarjuma.voiceNoteShown[lang])return;
  var names={ar:["عربی","Arabic"],ur:["اردو","Urdu"],
             hi:["ہندی","Hindi"],en:["انگریزی","English"]};
  var n=names[lang]||names.ar;
  var btn='<br><button class="vn-btn" data-action="voice-picker">'+I.voice+
    'Awaaz chunein <span class="ur" lang="ur" dir="rtl">آواز منتخب کریں</span></button>';
  if(pick.gender!=="m"&&!pick.chosen){
    tarjuma.voiceNoteShown[lang]=true;
    voiceNotice(
      '<b><span lang="ur" dir="rtl">اس ڈیوائس میں '+n[0]+' مرد آواز موجود نہیں ہے، '+
      'اس لیے ابھی '+esc(pick.voice.name)+' آواز سے پڑھا جائے گا۔</span></b><br>'+
      '<span lang="ur" dir="rtl">بھاری مرد آواز کے لیے: Settings ← Accessibility ← '+
      'Spoken Content ← Voices ← '+n[1]+' میں Enhanced مرد آواز ڈاؤن لوڈ کریں، '+
      'پھر یہاں آواز منتخب کریں۔</span><br>'+
      'No '+n[1]+' male voice is installed on this device, so '+
      esc(pick.voice.name)+' is being used. Download an Enhanced male voice in '+
      'Settings → Accessibility → Spoken Content → Voices → '+n[1]+
      ', then choose it here.'+btn);
  }else if(pick.gender==="m"&&!pick.chosen&&
           (pick.quality==="compact"||pick.quality==="eloquence")){
    tarjuma.voiceNoteShown[lang]=true;
    voiceNotice(
      '<b><span lang="ur" dir="rtl">'+n[0]+' آواز: '+esc(pick.voice.name)+
      ' — یہ ہلکی (Compact) آواز ہے۔</span></b><br>'+
      '<span lang="ur" dir="rtl">Enhanced آواز ڈاؤن لوڈ کرنے سے آواز صاف اور بھاری '+
      'ہو جائے گی: Settings ← Accessibility ← Spoken Content ← Voices ← '+n[1]+
      ' ← Enhanced آواز ڈاؤن لوڈ کریں۔</span><br>'+
      'The '+n[1]+' voice ('+esc(pick.voice.name)+') is the light compact one. '+
      'Download the Enhanced voice in Settings → Accessibility → Spoken Content '+
      '→ Voices → '+n[1]+' for a clearer, deeper voice.'+btn);
  }
}
function tarjumaBtnHTML(g){
  var speaking=(tarjuma.active&&tarjuma.list[tarjuma.pos]===g&&
      tarjuma.phase==="tarjuma"&&!tarjuma.paused)||
    (tarjumaSingle.g===g&&tarjumaSingle.phase==="playing");
  var loading=tarjumaSingle.g===g&&tarjumaSingle.phase==="loading";
  var label=loading?'<span>Tarjuma…</span>'
    :speaking?I.pause+'<span>Tarjuma</span>'
    :I.play+'<span>Tarjuma</span>';
  return '<button class="tarjuma-btn'+(speaking?" on":"")+(loading?" loading":"")+
    '" data-action="tarjuma-ayah" data-g="'+g+
    '" aria-label="Play Tarjuma (translation) of Ayah '+refOf(g)+
    '" title="Play Tarjuma — ترجمہ سنیں">'+label+
    '<span class="ur" lang="ur" dir="rtl">ترجمہ</span></button>';
}
function tarjumaMainBtnHTML(){
  if(tarjuma.active)
    return I.x+'<span>Stop Tarjuma · '+TARJUMA_LANGS[tarjuma.lang].label+'</span>';
  return I.play+'<span>Play Tarjuma</span>'+
    '<span class="ur" lang="ur" dir="rtl">ترجمہ سنیں</span>';
}
function paintTarjumaBtns(){
  document.querySelectorAll('[data-action="tarjuma-ayah"]').forEach(function(b){
    var holder=document.createElement("div");
    holder.innerHTML=tarjumaBtnHTML(+b.dataset.g);
    b.className=holder.firstChild.className;
    b.innerHTML=holder.firstChild.innerHTML;
  });
  document.querySelectorAll('[data-action="tarjuma-menu"]').forEach(function(b){
    b.innerHTML=tarjumaMainBtnHTML();
    b.classList.toggle("on",tarjuma.active);
  });
}
function resetTarjumaSingle(){
  tarjumaSingle.g=null; tarjumaSingle.phase="idle"; paintTarjumaBtns();
}
function playTarjumaSingle(g){
  if(tarjuma.active){
    var wasCurrent=tarjuma.list[tarjuma.pos]===g;
    stopTarjumaMode();
    if(wasCurrent)return; /* tapping the speaking Ayah just stops */
  }
  if(tarjumaSingle.g===g&&tarjumaSingle.phase!=="idle"){
    ttsStop(); resetTarjumaSingle(); return;
  }
  var lang=singleTarjumaLang();
  stopSpeak();
  if(!audio.paused)audio.pause(); /* Qari and Tarjuma never talk over each other */
  tarjumaSingle.g=g; tarjumaSingle.phase="loading"; tarjumaSingle.lang=lang;
  paintTarjumaBtns();
  ttsSpeak({text:tarjumaText(g,lang),lang:lang,preferMale:true,
    onVoice:function(pick){noteIfNoMaleVoice(lang,pick)},
    onStart:function(){
      if(tarjumaSingle.g===g){tarjumaSingle.phase="playing";paintTarjumaBtns()}
    },
    onEnd:function(){if(tarjumaSingle.g===g)resetTarjumaSingle()},
    onFail:function(reason){
      if(tarjumaSingle.g===g)resetTarjumaSingle();
      voiceFailNotice(lang,reason);
    }});
}
function tarjumaPlayerInfo(){
  var g=tarjuma.list[tarjuma.pos]; if(g==null)return;
  var a=ayah(g), s=surah(a[0]);
  $("#pTitle").textContent="Surah "+s[2]+" · Ayah "+a[0]+":"+a[1];
  $("#pSub").textContent=(tarjuma.phase==="tarjuma"
    ?"Tarjuma · "+TARJUMA_LANGS[tarjuma.lang].label
    :QARIS.filter(function(q){return q[0]===state.qari})[0][1]+" reciting")+
    " · "+(tarjuma.pos+1)+" of "+tarjuma.list.length+" — Qari, then Tarjuma";
  $("#player").classList.add("show");
}
function startTarjumaMode(lang){
  tarjumaLang=lang;
  var list=readerList();
  if(!list.length)return;
  stopListening();
  if(typeof learn!=="undefined"&&learn.active)stopLearning();
  stopSpeak();
  audio.pause();
  tarjuma.menuOpen=false;
  var menu=document.getElementById("tarjumaMenu");
  if(menu)menu.hidden=true;
  var token=++tarjuma.startToken;
  ttsPrime(); /* inside the tap: unlocks speech for the Tarjuma turns */
  /* check the voice first — never start the Qari and then go silent */
  ttsWhenVoices(function(loaded){
    if(token!==tarjuma.startToken)return;
    var pick=loaded?ttsPickVoice(lang,true):null;
    if(!pick){
      voiceFailNotice(lang,loaded?"no-voice":"no-voices");
      paintTarjumaBtns();
      return;
    }
    noteIfNoMaleVoice(lang,pick);
    tarjuma.active=true; tarjuma.lang=lang; tarjuma.list=list;
    tarjuma.pos=0; tarjuma.paused=false; tarjuma.pendingAdvance=false;
    pauseAutoScroll(); /* the page follows Ayah by Ayah instead */
    toast("Play Tarjuma · "+TARJUMA_LANGS[lang].label+
      " — Qari Sahab Ayah padhenge, phir tarjuma, baari baari");
    tarjumaQariTurn();
  });
}
function tarjumaQariTurn(){
  if(!tarjuma.active)return;
  var g=tarjuma.list[tarjuma.pos];
  tarjuma.phase="qari"; tarjuma.paused=false; tarjuma.pendingAdvance=false;
  queue=[g]; qPos=0; /* one Ayah only: its end hands over to the Tarjuma */
  playGlobal(g);
  tarjumaPlayerInfo();
  paintTarjumaBtns(); updatePlayerBtn();
}
function tarjumaAdvance(){
  if(tarjuma.pos<tarjuma.list.length-1){tarjuma.pos++;tarjumaQariTurn()}
  else finishTarjumaMode();
}
function tarjumaSpeakTurn(){
  if(!tarjuma.active)return;
  var g=tarjuma.list[tarjuma.pos], lang=tarjuma.lang;
  tarjuma.phase="tarjuma"; tarjuma.paused=false; tarjuma.pendingAdvance=false;
  playingGlobal=g; highlightPlaying(true);
  tarjumaPlayerInfo(); paintTarjumaBtns(); updatePlayerBtn();
  ttsSpeak({text:tarjumaText(g,lang),lang:lang,preferMale:true,
    onStart:function(){if(tarjuma.active)paintTarjumaBtns()},
    onEnd:function(){
      if(!tarjuma.active)return;
      if(tarjuma.paused){tarjuma.pendingAdvance=true;return}
      tarjumaAdvance();
    },
    onFail:function(reason){
      if(!tarjuma.active)return;
      stopTarjumaMode();
      voiceFailNotice(lang,reason);
    }});
}
function finishTarjumaMode(){
  tarjuma.active=false; tarjuma.phase=null; tarjuma.paused=false;
  playingGlobal=null; highlightPlaying(false);
  updatePlayerBtn(); paintTarjumaBtns();
  toast("Tarjuma complete · صدق الله العظيم");
}
function stopTarjumaMode(){
  tarjuma.startToken++; /* cancels a start still waiting for voices */
  if(!tarjuma.active)return;
  tarjuma.active=false; tarjuma.phase=null; tarjuma.paused=false;
  tarjuma.pendingAdvance=false;
  ttsStop();
  audio.pause();
  paintTarjumaBtns(); updatePlayerBtn();
}
function tarjumaTogglePause(){
  if(!tarjuma.active)return;
  if(tarjuma.paused){
    tarjuma.paused=false; tts.userPaused=false;
    if(tarjuma.phase==="tarjuma"&&tarjuma.pendingAdvance){
      tarjuma.pendingAdvance=false; tarjumaAdvance();
    }else if(tarjuma.phase==="qari"){
      audio.play().catch(function(){});
    }else if(ttsSupported()){
      try{window.speechSynthesis.resume()}catch(e){}
    }
  }else{
    tarjuma.paused=true; tts.userPaused=true;
    if(tarjuma.phase==="qari")audio.pause();
    else if(ttsSupported())try{window.speechSynthesis.pause()}catch(e){}
  }
  updatePlayerBtn(); paintTarjumaBtns();
}
function tarjumaMove(delta){
  if(!tarjuma.active)return;
  var np=tarjuma.pos+delta;
  if(np<0){toast("This is the first Ayah");return}
  if(np>=tarjuma.list.length){toast("This is the last Ayah");return}
  tarjuma.pos=np;
  ttsStop(); audio.pause();
  tarjumaQariTurn();
}
/* prev arrow bottom-left, next arrow bottom-right; the first item has
   only the right (next) arrow, the last only the left (previous) one */
function hdNavHTML(kind,pos,total,label){
  var prev = pos>0
    ? '<button class="hd-arrow prev" data-action="'+kind+'-prev" aria-label="Previous '+label+'">'+
      I.arrowL+'<span class="ur" lang="ur" dir="rtl">پچھلی</span></button>' : "";
  var next = pos<total-1
    ? '<button class="hd-arrow next" data-action="'+kind+'-next" aria-label="Next '+label+'">'+
      '<span class="ur" lang="ur" dir="rtl">اگلی</span>'+I.arrowR+'</button>' : "";
  if(!prev&&!next)return "";
  return '<div class="hd-nav" dir="ltr">'+prev+next+'</div>';
}
function scrollToOpen(id){
  var el = document.getElementById(id);
  if(el)el.scrollIntoView({behavior:"smooth",block:"start"});
}

/* ---- حدیث view ----
   Topic options at the top with proper spacing, then numbered square
   boxes — Hadith No. 1, Hadith No. 2, ... for every Hadith. Clicking
   a box opens only that one Hadith (above the boxes) with a voice
   button and prev/next arrows at its bottom corners. */
function hadithFiltered(){
  var query=norm(hadithState.query), out=[];
  for(var i=0;i<HADITH.length;i++){
    if(hadithState.cat>-1&&HADITH[i][0]!==hadithState.cat)continue;
    if(query&&norm(HADITH[i][1]+" "+HADITH[i][2]+" "+HADITH[i][3]+" "+HADITH[i][4]+" "+HADITH_CATS[HADITH[i][0]]).indexOf(query)<0)continue;
    out.push(i);
  }
  return out;
}
function hadithCountText(){
  return hadithFiltered().length+" of "+HADITH.length+" Hadiths";
}
function hadithBoxesHTML(){
  var list=hadithFiltered();
  if(!list.length)return '<div class="card empty" style="grid-column:1/-1"><div class="e-ar">۞</div>'+
    '<span class="ur" lang="ur" dir="rtl">اس تلاش سے کوئی حدیث نہیں ملی۔</span></div>';
  return list.map(function(i,pos){
    return '<button class="hd-box'+(hadithState.open===pos?" on":"")+'" data-action="hadith-open" data-p="'+pos+
      '" aria-label="Hadith No. '+(pos+1)+'">'+
      '<span class="b-num">'+(pos+1)+'</span>'+
      '<span class="b-label ur" lang="ur" dir="rtl">حدیث نمبر '+(pos+1)+'</span>'+
      '<span class="b-sub ur" lang="ur" dir="rtl">'+esc(HADITH_CATS[HADITH[i][0]])+'</span></button>';
  }).join("");
}
function hadithOpenHTML(){
  var list=hadithFiltered(), pos=hadithState.open;
  if(pos<0||pos>=list.length)return "";
  var i=list[pos], h=HADITH[i];
  return '<article class="hd-card hd-open" id="hadithOpenCard"><div class="qa-top"><span class="qa-num">'+(pos+1)+'</span>'+
    '<span class="qa-cat-tag" lang="ur" dir="rtl">'+esc(HADITH_CATS[h[0]])+'</span>'+
    '<span class="hd-narrator" lang="ur" dir="rtl">راوی: '+esc(h[1])+'</span>'+
    '<span class="hd-tools">'+voiceBtnHTML("speak-hadith",i,"hadith-"+i)+
    '<button class="icon-btn" data-action="copy-hadith" data-i="'+i+'" aria-label="Copy this Hadith" title="Copy">'+I.copy+'</button>'+
    '<button class="icon-btn" data-action="hadith-close" aria-label="Close this Hadith" title="Close">'+I.x+'</button></span></div>'+
    '<p class="hd-ar" lang="ar" dir="rtl">'+esc(h[2])+'</p>'+
    '<p class="hd-ur" lang="ur" dir="rtl"><b>ترجمہ:</b> '+esc(h[3])+'</p>'+
    '<div class="hd-ref" lang="ur" dir="rtl">'+esc(h[4])+'</div>'+
    hdNavHTML("hadith",pos,list.length,"Hadith")+'</article>';
}
function hadithHTML(){
  var cats='<button class="qa-cat'+(hadithState.cat===-1?" on":"")+'" data-action="hadith-cat" data-c="-1" lang="ur" dir="rtl">تمام احادیث</button>'+
    HADITH_CATS.map(function(c,k){
      return '<button class="qa-cat'+(hadithState.cat===k?" on":"")+'" data-action="hadith-cat" data-c="'+k+'" lang="ur" dir="rtl">'+esc(c)+'</button>';
    }).join("");
  return '<div class="wrap"><section class="qa-head" style="margin-top:34px">'+
   '<div class="sec-head"><div><h2><span class="ur" lang="ur" dir="rtl">حدیث</span></h2>'+
   '<p><span class="ur" lang="ur" dir="rtl">صحیح بخاری کی مشہور احادیث — عربی متن، اردو ترجمہ اور حوالے کے ساتھ۔ صحیح بخاری میں کل ساڑھے سات ہزار سے زیادہ روایات ہیں؛ یہاں '+HADITH.length+' منتخب احادیث ہیں اور ان شاء اللہ کتاب بہ کتاب مزید شامل کی جائیں گی۔</span></p></div>'+
   '<span class="hd-head-btns"><button class="btn" data-action="voice-picker" aria-label="Choose the Hadith voice — آواز منتخب کریں">'+I.voice+' Awaaz <span class="ur" lang="ur" dir="rtl">آواز</span></button>'+
'</span></div>'+
   '<div class="filter-row"><label class="search-box">'+I.search+
     '<input id="hadithSearch" type="search" placeholder="Search Hadith… حدیث تلاش کریں" value="'+esc(hadithState.query)+'" aria-label="Search Hadiths"></label></div>'+
   '<div class="qa-cats hd-cats">'+cats+'</div>'+
   '<p class="hd-hint ur" lang="ur" dir="rtl">موضوع منتخب کریں، پھر کسی ڈبے پر کلک کریں — وہی حدیث کھل جائے گی۔</p>'+
   '<p class="qa-count" id="hadithCount">'+hadithCountText()+'</p>'+
   '<div id="hadithOpen">'+hadithOpenHTML()+'</div>'+
   '<div class="hd-boxes" id="hadithBoxes">'+hadithBoxesHTML()+'</div></section>'+footerHTML()+'</div>';
}


/* ================= Learning (لرننگ) =================
   Repeat-after-me learning, Ayah by Ayah, for every Parah and Surah.
   Only the Arabic text is shown — no translation of any kind.
   The green play button at the top-left of each Ayah plays Qari Sahab
   reciting that whole Ayah. START at the bottom begins the lesson:
   Qari Sahab reads the Ayah, then the reader reads after him; read it
   wrong and he reads it again and the reader repeats again; read it
   correctly and the next Ayah begins the same way. */
var learn={mode:null,id:null,list:[],idx:0,limit:60,active:false,phase:"idle",
  attempts:0,correct:0,doneSet:new Set(),expected:[],ptr:0,
  wrongWords:{},skippedIdx:{},fixedWords:{},heard:[],interim:"",
  interimTokens:[],interimCommitted:0,dedupe:[],interimTimer:null,
  rec:null,makeRec:null,audioToken:0,audioDone:null,audioRetry:false,
  audioTimer:null,audioPaused:false,phaseTimer:null,silenceTimer:null,
  lastSpeechAt:0,userStartAt:0,heardAny:false,silentTries:0,
  prefixPhrases:[],prefixCands:null,splitPending:null,splitTimer:null,
  heldFirst:null,filter:"",statusText:"",lastBeepAt:0};
var learnAudioEl=document.getElementById("learnAudio");
function learnCurrentG(){return learn.list.length?learn.list[learn.idx]:null}
function learnTitle(){
  if(learn.mode==="parah")return "Parah "+learn.id+" · "+PARAH_NAMES[learn.id-1][0];
  if(learn.mode==="surah")return "Surah "+surah(learn.id)[2];
  return "Learning";
}
function learnSetStatus(txt){learn.statusText=txt;learnUpdateBar()}
function learnResetAttempt(){
  var g=learnCurrentG();
  learn.expected=g==null?[]:buildExpected([g]);
  learn.expected.forEach(function(t,i){t._i=i});
  learn.ptr=0;learn.wrongWords={};learn.skippedIdx={};learn.fixedWords={};
  learn.heard=[];learn.interim="";learn.interimTokens=[];learn.interimCommitted=0;
  learn.dedupe=[];learn.splitPending=null;learn.prefixCands=null;learn.heldFirst=null;
  learn.prefixPhrases=openingPhrases();
}
function learnWordsHTML(g){
  var words=ayahWords(g);
  if(g!==learnCurrentG())return esc(ayah(g)[3]);
  return words.map(function(w,i){
    return '<span class="lw" data-wi="'+i+'">'+esc(w)+'</span>';
  }).join(" ");
}
function learnPaintWords(){
  var g=learnCurrentG();if(g==null)return;
  var card=document.getElementById("learn-ayah-"+g);
  if(!card)return;
  var spans=card.querySelectorAll(".lw");
  if(!spans.length){
    var p=card.querySelector(".la-ar");
    if(p)p.innerHTML=learnWordsHTML(g);
    spans=card.querySelectorAll(".lw");
  }
  var skippedWords={};
  Object.keys(learn.skippedIdx).forEach(function(k){
    skippedWords[learn.expected[+k].wordIdx]=true;
  });
  spans.forEach(function(sp){
    var wi=+sp.dataset.wi,cls="lw";
    var toks=learn.expected.filter(function(t){return t.wordIdx===wi});
    var allDone=toks.length&&toks.every(function(t){return t._i<learn.ptr});
    var isNow=toks.some(function(t){return t._i===learn.ptr});
    if(learn.wrongWords[wi]!=null)cls+=" lw-wrong";
    else if(skippedWords[wi])cls+=" lw-missed";
    else if(allDone)cls+=learn.fixedWords[wi]?" lw-fixed":" lw-done";
    else if(learn.phase==="wrong")cls+=" lw-missed";
    else if(isNow&&(learn.phase==="user"||learn.phase==="qari"))cls+=" lw-now";
    sp.className=cls;
  });
}
function learnUpdateBar(){
  var bar=document.getElementById("learnBar");
  if(!bar)return;
  bar.className="learn-bar phase-"+learn.phase;
  var g=learnCurrentG();
  document.getElementById("lbRef").textContent=g==null?"":"Ayah "+refOf(g);
  document.getElementById("lbProg").textContent=learn.list.length
    ?"Ayah "+(learn.idx+1)+" of "+learn.list.length+" · Sahi ✓ "+learn.correct+
     (learn.attempts?" · Koshish "+(learn.attempts+1):""):"";
  document.getElementById("lbStatus").textContent=learn.statusText;
  var heardEl=document.getElementById("lbHeard");
  var finalText=learn.heard.join(" ").trim(),interim=(learn.interim||"").trim();
  heardEl.innerHTML='<span class="h-label">🎙 YOU SAID</span>'+
    (finalText||interim
      ?(finalText?'<span class="h-ar" lang="ar" dir="rtl">'+esc(finalText)+'</span>':"")+
       (interim?(finalText?" ":"")+'<span class="h-ar h-interim" lang="ar" dir="rtl">'+esc(interim)+'</span>':"")
      :'<span class="h-none">— nothing heard yet —</span>');
  var startBtn=document.getElementById("lbStart");
  startBtn.textContent=learn.active?"STOP":(learn.phase==="done"?"START AGAIN":"START");
  startBtn.classList.toggle("stop",learn.active);
  document.getElementById("lbDone").hidden=learn.phase!=="user";
  document.getElementById("lbPrev").disabled=learn.idx<=0;
  document.getElementById("lbNext").disabled=learn.idx>=learn.list.length-1;
  document.querySelectorAll(".learn-play").forEach(function(b){
    var playing=+b.dataset.g===g&&(learn.phase==="qari"||learn.phase==="preview")&&
      learnAudioEl&&!learnAudioEl.paused;
    b.classList.toggle("playing",!!playing);
    b.innerHTML=playing?I.pause:I.play;
  });
}
function learnShowCurrent(scroll){
  var g=learnCurrentG();if(g==null)return;
  if(learn.idx>=learn.limit){
    learn.limit=Math.min(learn.list.length,learn.idx+90);
    $("#view").innerHTML=learnReaderHTML();renderNav();bindInputs();updateFab();
  }
  document.querySelectorAll(".learn-ayah").forEach(function(card){
    var cg=+card.dataset.g,isCur=cg===g;
    card.classList.toggle("current",isCur);
    card.classList.toggle("done-ayah",learn.doneSet.has(cg));
    var doneEl=card.querySelector(".la-done");
    if(doneEl)doneEl.textContent=learn.doneSet.has(cg)?"✓ Sahi":"";
    if(!isCur){
      var p=card.querySelector(".la-ar");
      if(p&&p.querySelector(".lw"))p.textContent=ayah(cg)[3];
    }
  });
  learnPaintWords();learnUpdateBar();
  if(scroll){
    var el=document.getElementById("learn-ayah-"+g);
    /* top-aligned (scroll-margin clears the top bar) so the whole Ayah
       sits above the START bar instead of behind it */
    if(el)el.scrollIntoView({block:"start",behavior:"smooth"});
  }
}
function learnStopRec(){
  clearTimeout(learn.interimTimer);clearTimeout(learn.splitTimer);
  if(learn.rec){var r=learn.rec;learn.rec=null;try{r.stop()}catch(e){}}
}
function learnStopAudio(){
  learn.audioToken++;learn.audioDone=null;learn.audioPaused=false;
  clearInterval(learn.audioTimer);
  if(learnAudioEl){try{learnAudioEl.pause()}catch(e){}}
}
function stopLearning(){
  if(typeof learn==="undefined")return;
  learn.active=false;learn.phase="idle";
  clearTimeout(learn.phaseTimer);clearInterval(learn.silenceTimer);
  learnStopRec();learnStopAudio();
  var bar=document.getElementById("learnBar");
  if(bar)bar.hidden=true;
}
function learnPlayAudio(g,onDone){
  var token=++learn.audioToken;
  learn.audioDone=onDone;learn.audioRetry=false;learn.audioPaused=false;
  if(!audio.paused)audio.pause();
  var a=learnAudioEl;
  a.muted=false;a.src=audioURL(g);
  var lastTime=-1,stallSince=Date.now();
  clearInterval(learn.audioTimer);
  learn.audioTimer=setInterval(function(){
    if(token!==learn.audioToken){clearInterval(learn.audioTimer);return}
    if(a.paused||a.ended)return;
    if(Math.abs(a.currentTime-lastTime)>0.05){lastTime=a.currentTime;stallSince=Date.now()}
    else if(Date.now()-stallSince>14000){
      /* voice stalled (connection) — do not leave the lesson hanging */
      clearInterval(learn.audioTimer);
      var cb=learn.audioDone;learn.audioDone=null;
      try{a.pause()}catch(e){}
      if(cb)cb(true);
    }
  },1000);
  var p;
  try{p=a.play()}catch(e){p=null}
  if(p&&p.catch)p.catch(function(){
    if(token!==learn.audioToken)return;
    if(!learn.audioRetry){
      learn.audioRetry=true;a.src=audioURL(g,64);
      var p2;try{p2=a.play()}catch(e){p2=null}
      if(p2&&p2.catch)p2.catch(function(){
        if(token!==learn.audioToken)return;
        clearInterval(learn.audioTimer);
        var cb=learn.audioDone;learn.audioDone=null;
        if(cb)cb(true);
      });
    }
  });
  learnUpdateBar();
}
if(learnAudioEl){
  learnAudioEl.addEventListener("ended",function(){
    clearInterval(learn.audioTimer);
    var cb=learn.audioDone;learn.audioDone=null;learn.audioPaused=false;
    if(cb)cb(false);else learnUpdateBar();
  });
  learnAudioEl.addEventListener("error",function(){
    if(!learnAudioEl.src||(learn.phase!=="qari"&&learn.phase!=="preview"))return;
    var g=learnCurrentG();
    if(!learn.audioRetry&&g!=null){
      learn.audioRetry=true;learnAudioEl.src=audioURL(g,64);
      learnAudioEl.play().catch(function(){});
    }else{
      clearInterval(learn.audioTimer);
      var cb=learn.audioDone;learn.audioDone=null;
      if(cb)cb(true);
    }
  });
  learnAudioEl.addEventListener("play",learnUpdateBar);
  learnAudioEl.addEventListener("pause",learnUpdateBar);
}
function learnQariTurn(){
  var g=learnCurrentG();if(g==null)return;
  clearTimeout(learn.phaseTimer);clearInterval(learn.silenceTimer);
  learnStopRec();learnResetAttempt();
  learn.phase="qari";
  learnSetStatus("🔊 Qari Sahab Ayah "+refOf(g)+" padh rahe hain — gaur se suniye, phir unke peeche padhiye…");
  learnShowCurrent(true);
  learnPlayAudio(g,function(failed){
    if(!learn.active)return;
    if(failed)toast("Qari ki awaz nahi chal saki — connection check kijiye");
    learnUserTurn(failed);
  });
}
function learnPreview(){
  var g=learnCurrentG();if(g==null)return;
  clearTimeout(learn.phaseTimer);clearInterval(learn.silenceTimer);
  learnStopRec();learnResetAttempt();
  learn.phase="preview";
  learnSetStatus("🔊 Qari Sahab Ayah "+refOf(g)+" padh rahe hain… START dabayein to unke peeche padhna shuru hoga.");
  learnShowCurrent(false);
  learnPlayAudio(g,function(failed){
    learn.phase="idle";
    learnSetStatus(failed
      ?"Qari ki awaz nahi chal saki — internet connection check karke green ▶ phir dabayein."
      :"START dabayein — Qari Sahab Ayah "+refOf(g)+" padhenge, phir aap unke peeche padhenge.");
  });
}
function learnUnavailable(msg){
  learn.active=false;learn.phase="idle";
  clearTimeout(learn.phaseTimer);clearInterval(learn.silenceTimer);
  learnStopRec();learnStopAudio();
  learnSetStatus("⚠ "+msg+" Green ▶ se Qari Sahab ko sun sakte hain, aur Next (›) se agli Ayah par ja sakte hain.");
  toast("Microphone available nahi hai");
}
function learnUserTurn(audioFailed){
  var g=learnCurrentG();if(g==null||!learn.active)return;
  var SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!SR){
    learnUnavailable("Is browser mein microphone speech recognition nahi hai. Up-to-date Safari/Chrome mein kholiye; file version mein Safari mic rok sakta hai, website version mein chalega.");
    return;
  }
  learn.phase="user";learn.heardAny=false;
  learn.userStartAt=Date.now();learn.lastSpeechAt=Date.now();
  learnSetStatus((audioFailed?"Qari ki awaz nahi chali, magar aap text dekh kar padhiye. ":"")+
    "🎙 Ab aap padhiye — Ayah "+refOf(g)+". Qari Sahab ke peeche poori Ayah padhiye, microphone ON hai.");
  learnShowCurrent(true);
  learn.makeRec=function(){
    var rec=new SR();
    rec.lang="ar-SA";
    rec.continuous=!isIOSLike();
    rec.interimResults=true;rec.maxAlternatives=5;
    rec.onresult=function(ev){
      if(rec!==learn.rec||learn.phase!=="user")return;
      learn.lastSpeechAt=Date.now();
      var interim="";
      for(var i=ev.resultIndex;i<ev.results.length;i++){
        var r=ev.results[i],txt=bestTranscript(r,learn.expected,learn.ptr);
        if(r.isFinal){
          var tokens=arTokens(txt);
          if(learn.dedupe.length){
            var pool=tokens.slice();
            learn.dedupe.forEach(function(d){
              for(var k=0;k<Math.min(pool.length,learn.dedupe.length+2);k++){
                if(matchWord(pool[k],d)){pool.splice(k,1);break}
              }
            });
            tokens=pool;
          }
          learn.dedupe=[];learn.interimTokens=[];learn.interimCommitted=0;
          if(tokens.length){
            learn.heard.push(txt.trim());learn.heardAny=true;learn.silentTries=0;
            learnFeedTokens(tokens);
          }
        }else interim+=txt;
      }
      learn.interim=interim;
      learn.interimTokens=arTokens(interim);
      if(interim.trim()){learn.heardAny=true;learn.silentTries=0}
      learnArmInterim();
      learnUpdateBar();
    };
    rec.onerror=function(ev){
      if(rec!==learn.rec)return;
      var err=ev.error||"unknown";
      if(err==="not-allowed"||err==="service-not-allowed"){
        learnUnavailable("Microphone allow nahi hua. Settings → Safari → Microphone → Allow karke START dabayein. File version mein Safari mic rok sakta hai — website version mein chalega.");
      }else if(err==="audio-capture"){
        learnUnavailable("Is device par microphone nahi mila ya start nahi hua. Microphone check karke START phir dabayein.");
      }else if(err==="language-not-supported"){
        learnUnavailable("Is device/browser par Arabic speech recognition support nahi hai, isliye tilawat check nahi ho sakti.");
      }else if(err==="network"){
        learnSetStatus("⚠ Connection gaya — speech recognition ko internet chahiye. Connection check kijiye, microphone phir se jud raha hai…");
      }
    };
    rec.onend=function(){
      if(rec!==learn.rec)return;
      learnCommitInterim(true);
      learn.interim="";learn.interimTokens=[];learn.interimCommitted=0;learn.dedupe=[];
      if(learn.active&&learn.phase==="user"){
        setTimeout(function(){
          if(learn.active&&learn.phase==="user"&&learn.rec===rec){
            try{rec.start()}catch(e){
              if(learn.makeRec){learn.rec=learn.makeRec();try{learn.rec.start()}catch(e2){}}
            }
          }
        },120);
      }
      learnUpdateBar();
    };
    return rec;
  };
  learn.rec=learn.makeRec();
  try{learn.rec.start()}catch(e){}
  clearInterval(learn.silenceTimer);
  learn.silenceTimer=setInterval(function(){
    if(!learn.active||learn.phase!=="user")return;
    var now=Date.now();
    /* a slow, careful reader pauses between words — that is not a
       mistake, so give real silence before judging the attempt */
    if(learn.heardAny&&now-learn.lastSpeechAt>(Object.keys(learn.wrongWords).length?7000:4500)){learnJudge();return}
    if(!learn.heardAny&&now-learn.userStartAt>15000){
      learn.silentTries++;
      if(learn.silentTries>=2){
        learnUnavailable("Awaz sunai nahi de rahi. Microphone ke qareeb padhiye, ya Settings → Safari → Microphone mein Allow karke START dabayein.");
      }else{
        learn.attempts++;
        learnSetStatus("Awaz sunai nahi di — Qari Sahab dobara padh rahe hain, phir aap peeche padhiye…");
        clearInterval(learn.silenceTimer);
        learn.phaseTimer=setTimeout(function(){if(learn.active)learnQariTurn()},900);
        learn.phase="wrong";learnStopRec();learnUpdateBar();
      }
    }
  },400);
}
function learnArmInterim(){
  clearTimeout(learn.interimTimer);
  if(learn.interimTokens.length>learn.interimCommitted)
    learn.interimTimer=setTimeout(function(){learnCommitInterim(false)},1400);
}
function learnCommitInterim(flushAll){
  clearTimeout(learn.interimTimer);
  if(!learn.active||learn.phase!=="user")return;
  var toks=learn.interimTokens;
  if(toks.length<=learn.interimCommitted)return;
  var end=flushAll?toks.length:Math.max(learn.interimCommitted,toks.length-1);
  if(end<=learn.interimCommitted){
    learn.interimTimer=setTimeout(function(){learnCommitInterim(true)},1300);
    return;
  }
  var fresh=toks.slice(learn.interimCommitted,end);
  if(!flushAll&&!tokensPlausible(fresh,learn.expected,learn.ptr)){
    learn.interimTimer=setTimeout(function(){learnCommitInterim(true)},2400);
    return;
  }
  learn.interimCommitted=end;
  learn.dedupe=learn.dedupe.concat(fresh);
  learn.heard.push(fresh.join(" "));learn.heardAny=true;
  learnFeedTokens(fresh);
  if(learn.interimCommitted<toks.length)
    learn.interimTimer=setTimeout(function(){learnCommitInterim(true)},1300);
}
function learnSwallowPrefix(h){
  if(learn.prefixCands){
    var stepped=tryPrefix(h,learn.prefixPhrases,learn.prefixCands);
    if(stepped){learn.prefixCands=stepped.cands;return true}
    learn.prefixCands=null;return false;
  }
  var exp=learn.expected[learn.ptr];
  if(!exp||matchWord(h,exp.w))return false; /* reading the text itself */
  if(learn.ptr<4&&isBismillahAt(learn.expected,0))return false;
  for(var i=0;i<6&&learn.ptr+i<learn.expected.length;i++)
    if(matchWord(learn.expected[learn.ptr+i].w,"بسم")||
       matchWord(learn.expected[learn.ptr+i].w,"أعوذ"))return false;
  var started=tryPrefix(h,learn.prefixPhrases,null);
  if(started){learn.prefixCands=started.cands;return true}
  return false;
}
function learnCheckComplete(){
  if(Object.keys(learn.wrongWords).length)return false; /* a flagged word must be read correctly first — next Ayah never starts before that */
  if(learn.ptr<learn.expected.length)return false;
  var badSkip=Object.keys(learn.skippedIdx).some(function(k){
    return learn.expected[+k].w.length>2;
  });
  if(badSkip)return false;
  learnCorrect();
  return true;
}
function learnFeedTokens(tokens){
  tokens.forEach(function(h){
    if(learn.phase!=="user")return;
    if(learn.splitPending){
      var first=learn.splitPending,exp=learn.expected[learn.ptr];
      learn.splitPending=null;clearTimeout(learn.splitTimer);
      if(exp&&(matchWord(first+h,exp.w)||(exp.wordIdx===0&&firstWordMatch(first+h,exp.w)))){
        if(learn.wrongWords[exp.wordIdx]!=null){
          delete learn.wrongWords[exp.wordIdx];learn.fixedWords[exp.wordIdx]=true;
        }
        learn.ptr++;learnPaintWords();learnCheckComplete();return;
      }
      if(exp&&isPrefixOfWord(first+h,exp.w)){
        learn.splitPending=first+h;
        clearTimeout(learn.splitTimer);
        learn.splitTimer=setTimeout(function(){
          if(!learn.splitPending||learn.phase!=="user")return;
          var f2=learn.splitPending;learn.splitPending=null;
          learnProcessToken(f2,true);learnUpdateBar();
        },1500);
        return;
      }
      learnProcessToken(first,true);
      if(learn.phase!=="user")return;
    }
    learnProcessToken(h,false);
  });
  learnUpdateBar();
}
function learnProcessToken(h,noSplit){
  if(!h||learn.phase!=="user")return;
  if((h==="امين"||h==="أمين"||h==="صدق"))return;
  if(h.length===1&&!(learn.expected[learn.ptr]&&h===learn.expected[learn.ptr].w))
    return; /* one clipped letter is never a mistake */
  if(learnSwallowPrefix(h))return;
  if(learn.heldFirst){learnResolveHeldFirst(h,noSplit);return}
  /* a skipped word read now clears the skip — checked first, because
     the pointer may already be at the end of the Ayah */
  var skippedKeys=Object.keys(learn.skippedIdx);
  for(var s=0;s<skippedKeys.length;s++){
    var si=+skippedKeys[s];
    if(matchWord(h,learn.expected[si].w)){
      delete learn.skippedIdx[si];
      var swi=learn.expected[si].wordIdx;
      if(learn.wrongWords[swi]!=null){
        delete learn.wrongWords[swi];learn.fixedWords[swi]=true;
      }
      if(si===learn.ptr)learn.ptr++; /* gate opens, reading continues */
      learnPaintWords();learnCheckComplete();return;
    }
  }
  var exp=learn.expected[learn.ptr];
  if(!exp)return;
  if(matchWord(h,exp.w)||(exp.wordIdx===0&&firstWordMatch(h,exp.w))){
    if(learn.wrongWords[exp.wordIdx]!=null){
      delete learn.wrongWords[exp.wordIdx];learn.fixedWords[exp.wordIdx]=true;
    }
    learn.ptr++;learnPaintWords();learnCheckComplete();return;
  }
  if(matchWord(h,arNormWord(exp.orig))){
    var sameWord=0;
    while(learn.expected[learn.ptr+sameWord]&&
          learn.expected[learn.ptr+sameWord].g===exp.g&&
          learn.expected[learn.ptr+sameWord].wordIdx===exp.wordIdx)sameWord++;
    if(sameWord>1){learn.ptr+=sameWord;learnPaintWords();learnCheckComplete();return}
  }
  var k,joined;
  for(k=2;k<=4&&learn.ptr+k<=learn.expected.length;k++){
    joined=learn.expected.slice(learn.ptr,learn.ptr+k)
      .map(function(t){return t.w}).join("");
    if(matchWord(h,joined)){
      for(var m=0;m<k;m++)delete learn.wrongWords[learn.expected[learn.ptr+m].wordIdx];
      learn.ptr+=k;learnPaintWords();learnCheckComplete();return;
    }
  }
  var gateWrong=learn.wrongWords[exp.wordIdx]!=null;
  if(!gateWrong)for(k=1;k<=2&&learn.ptr+k<learn.expected.length;k++){
    if(k===2&&h.length<=2)continue; /* tiny common word: do not jump two */
    if(matchWord(h,learn.expected[learn.ptr+k].w)){
      var firstFlagged=-1;
      for(var j=0;j<k;j++){
        /* the FIRST word of the Ayah is never flagged as skipped: the
           recogniser eats it when the session restarts (الحمد error) */
        if(learn.expected[learn.ptr+j].wordIdx===0)continue;
        learn.skippedIdx[learn.ptr+j]=true;
        if(firstFlagged<0)firstFlagged=learn.ptr+j;
      }
      if(firstFlagged>-1){
        /* stop at the skipped word — read it correctly first, only
           then continue; the next Ayah does not start before that */
        learn.ptr=firstFlagged;
        var fexp=learn.expected[firstFlagged];
        learn.wrongWords[fexp.wordIdx]=h;
        learnPaintWords();
        var nowB=Date.now();
        if(nowB-learn.lastBeepAt>900){learn.lastBeepAt=nowB;beepBeep()}
        learnSetStatus("🔴 Ek lafz reh gaya — sahi lafz hai: "+fexp.orig+
          " — pehle use sahi padhiye, phir aage badhiye. Agli Ayah tabhi "+
          "shuru hogi jab ye sahi hoga.");
        return;
      }
      learn.ptr+=k+1;learnPaintWords();learnCheckComplete();return;
    }
  }
  if(gateWrong){
    /* reading ahead past the flagged word: swallowed silently, never
       advances — the flagged word must be read correctly first */
    for(k=learn.ptr+1;k<=Math.min(learn.ptr+6,learn.expected.length-1);k++)
      if(matchWord(h,learn.expected[k].w))return;
  }
  for(k=learn.ptr-1;k>=Math.max(0,learn.ptr-3);k--){
    if(matchWord(h,learn.expected[k].w))return; /* repeating recent words */
  }
  if(isPrefixOfWord(h,exp.w)){
    if(!noSplit){
      learn.splitPending=h;
      clearTimeout(learn.splitTimer);
      learn.splitTimer=setTimeout(function(){
        if(!learn.splitPending||learn.phase!=="user")return;
        var first=learn.splitPending;learn.splitPending=null;
        learnProcessToken(first,true);learnUpdateBar();
      },1500);
      return;
    }
    /* recogniser cut the word short (الح for الحمد): accept, never flag */
    if(h.length>=2){
      if(learn.wrongWords[exp.wordIdx]!=null){
        delete learn.wrongWords[exp.wordIdx];learn.fixedWords[exp.wordIdx]=true;
      }
      learn.ptr++;learnPaintWords();learnCheckComplete();return;
    }
  }
  if(exp.wordIdx===0&&!noSplit&&learn.wrongWords[exp.wordIdx]==null){
    /* first word heard garbled: do not flag yet — if the next words
       line up, the recogniser clipped it (the الحمد error) */
    learn.heldFirst={h:h,idx:learn.ptr};return;
  }
  learn.wrongWords[exp.wordIdx]=h;
  learnPaintWords();
  var now=Date.now();
  if(now-learn.lastBeepAt>900){learn.lastBeepAt=now;beepBeep()}
  learnSetStatus("🔴 Galti — sahi lafz hai: "+exp.orig+
    " — use sahi padhiye, phir aage badhiye. Agli Ayah tabhi shuru hogi jab "+
    "ye sahi padhenge. Poori Ayah galat hui to Qari Sahab dobara padhenge.");
}
function learnResolveHeldFirst(h,noSplit){
  var hf=learn.heldFirst;learn.heldFirst=null;
  if(hf.idx!==learn.ptr){learnProcessToken(h,noSplit);return}
  var exp=learn.expected[hf.idx];
  if(firstWordMatch(h,exp.w)){
    learn.ptr=hf.idx+1;learnPaintWords();learnCheckComplete();return;
  }
  for(var k=1;k<=2&&hf.idx+k<learn.expected.length;k++){
    if(matchWord(h,learn.expected[hf.idx+k].w)){
      /* following words line up — first word was clipped/garbled by
         the recogniser, not misread. No flag. */
      learn.ptr=hf.idx+k+1;learnPaintWords();learnCheckComplete();return;
    }
  }
  if(isPrefixOfWord(h,exp.w)){learnProcessToken(h,noSplit);return}
  learn.wrongWords[exp.wordIdx]=hf.h; /* a real wrong first word */
  learnPaintWords();
  var now=Date.now();
  if(now-learn.lastBeepAt>900){learn.lastBeepAt=now;beepBeep()}
  learnSetStatus("🔴 Galti — sahi lafz hai: "+exp.orig+
    " — use sahi padhiye, phir aage badhiye. Agli Ayah tabhi shuru hogi jab "+
    "ye sahi padhenge.");
  learnProcessToken(h,noSplit); /* gate swallows reading-ahead words */
}
function learnJudge(){
  if(learn.phase!=="user")return;
  if(learnCheckComplete())return;
  learnWrong();
}
function correctChime(){
  try{
    initBeep();if(!beepCtx)return;
    [[659,0],[880,0.16]].forEach(function(n){
      var o=beepCtx.createOscillator(),gn=beepCtx.createGain(),
          t=beepCtx.currentTime+n[1];
      o.type="sine";o.frequency.value=n[0];
      gn.gain.setValueAtTime(0.0001,t);
      gn.gain.exponentialRampToValueAtTime(0.2,t+0.02);
      gn.gain.exponentialRampToValueAtTime(0.0001,t+0.3);
      o.connect(gn);gn.connect(beepCtx.destination);
      o.start(t);o.stop(t+0.34);
    });
  }catch(e){}
}
function learnCorrect(){
  var g=learnCurrentG();
  learn.phase="correct";
  clearInterval(learn.silenceTimer);learnStopRec();
  learn.doneSet.add(g);learn.correct++;markRead(g);state.lastRead=g;
  correctChime();
  learnSetStatus("✓ Shabash! Ayah "+refOf(g)+" sahi padhi."+
    (learn.idx<learn.list.length-1?" Agli Ayah — Qari Sahab padhenge, phir aap…":""));
  learnShowCurrent(false);
  learn.phaseTimer=setTimeout(function(){
    if(!learn.active)return;
    if(learn.idx<learn.list.length-1){
      learn.idx++;learn.attempts=0;learn.silentTries=0;
      learnQariTurn();
    }else{
      learn.active=false;learn.phase="done";
      learnSetStatus("MashaAllah! "+learnTitle()+" mukammal ho gaya — "+
        learn.correct+" Ayah sahi padhi. صدق الله العظيم");
      learnUpdateBar();
    }
  },1300);
}
function learnWrong(){
  var g=learnCurrentG();
  learn.phase="wrong";learn.attempts++;
  clearInterval(learn.silenceTimer);learnStopRec();
  beepBeep();
  learnSetStatus("🔴 Ayah "+refOf(g)+" sahi nahi hui — laal lafz dekhiye. "+
    "Qari Sahab dobara padhenge, phir aap unke peeche dobara padhiye.");
  learnPaintWords();learnUpdateBar();
  var card=document.getElementById("learn-ayah-"+g);
  if(card){card.classList.add("mistake-flash");
    setTimeout(function(){card.classList.remove("mistake-flash")},2000)}
  learn.phaseTimer=setTimeout(function(){
    if(learn.active)learnQariTurn();
  },2100);
}
function learnStartSession(){
  if(!learn.list.length)return;
  stopListening();pauseAutoScroll();
  if(learn.phase==="done"){
    learn.idx=0;learn.doneSet=new Set();learn.correct=0;
  }
  learn.active=true;learn.attempts=0;learn.silentTries=0;
  initBeep();
  learnShowCurrent(true);
  learnQariTurn();
}
function learnStopSession(){
  learn.active=false;learn.phase="idle";
  clearTimeout(learn.phaseTimer);clearInterval(learn.silenceTimer);
  learnStopRec();learnStopAudio();learnResetAttempt();
  var g=learnCurrentG();
  learnSetStatus("Learning band hai. START dabayein to Qari Sahab Ayah "+
    (g==null?"":refOf(g))+" padhenge aur aap unke peeche padhenge.");
  learnShowCurrent(false);
}
function learnMove(delta){
  var ni=learn.idx+delta;
  if(ni<0||ni>=learn.list.length)return;
  clearTimeout(learn.phaseTimer);clearInterval(learn.silenceTimer);
  learnStopRec();learnStopAudio();
  learn.idx=ni;learn.attempts=0;learn.silentTries=0;
  if(learn.active)learnQariTurn();
  else{
    learn.phase="idle";learnResetAttempt();
    learnSetStatus("Ayah "+refOf(learnCurrentG())+
      " — green ▶ se Qari Sahab ko suniye, ya START dabakar unke peeche padhiye.");
    learnShowCurrent(true);
  }
}
function learnReplay(){
  clearTimeout(learn.phaseTimer);
  if(learn.active){
    if(learn.phase==="user")learn.attempts++;
    learnQariTurn();
  }else learnPreview();
}
function learnPlayToggle(g){
  var idx=learn.list.indexOf(g);
  if(idx<0)return;
  if(idx!==learn.idx){
    clearTimeout(learn.phaseTimer);clearInterval(learn.silenceTimer);
    learnStopRec();learnStopAudio();
    learn.idx=idx;learn.attempts=0;learn.silentTries=0;
    if(learn.active)learnQariTurn();else learnPreview();
    return;
  }
  if((learn.phase==="qari"||learn.phase==="preview")&&learnAudioEl&&!learnAudioEl.paused){
    learnAudioEl.pause();learn.audioPaused=true;
    learnSetStatus("Qari Sahab ruke hue hain — green ▶ phir dabayein to wahin se aage padhenge.");
    learnUpdateBar();return;
  }
  if((learn.phase==="qari"||learn.phase==="preview")&&learn.audioPaused){
    learn.audioPaused=false;
    learnAudioEl.play().catch(function(){});
    learnSetStatus("🔊 Qari Sahab Ayah "+refOf(g)+" padh rahe hain — gaur se suniye…");
    learnUpdateBar();return;
  }
  learnReplay();
}
function doOpenLearn(mode,id){
  stopListening();stopLearning();pauseAutoScroll();
  if(!audio.paused)audio.pause();
  $("#player").classList.remove("show");playingGlobal=null;
  learn.mode=mode;learn.id=id;
  learn.list=mode==="parah"?juzAyahs[id].slice()
    :DB.ayahs.map(function(_,g){return g}).slice(surahStart[id],surahStart[id]+surah(id)[5]);
  learn.idx=0;learn.limit=60;learn.active=false;learn.phase="idle";
  learn.attempts=0;learn.correct=0;learn.doneSet=new Set();learn.silentTries=0;
  learnResetAttempt();
  learn.statusText="START dabayein — Qari Sahab pehli Ayah padhenge, phir aap unke peeche padhenge.";
  state.view="learn-reader";render();window.scrollTo({top:0});
  learnShowCurrent(true); /* first Ayah + green play sit clear of the START bar */
}
function openLearn(mode,id){
  if(!DB){doOpenLearn(mode,id);return}
  var list=mode==="parah"?juzAyahs[id]
    :DB.ayahs.map(function(_,g){return g}).slice(surahStart[id],surahStart[id]+surah(id)[5]);
  var texts=bookPageTexts(list);
  var titleAr,titleEn,sub,badge;
  if(mode==="parah"){
    titleAr="الجزء "+id+" · "+PARAH_NAMES[id-1][1];
    titleEn="LEARNING — PARAH "+id;
    sub=PARAH_NAMES[id-1][0]+" · "+list.length+" Ayahs · Sirf Arabic, koi tarjuma nahi";
    badge='LEARNING · PARAH '+id+' · <span class="ar-ui">لرننگ · الجزء '+arabicNum(id)+'</span>';
  }else{
    var s=surah(id);
    titleAr=s[1];titleEn="LEARNING — "+s[2].toUpperCase();
    sub=revLabel(s[4])+" Surah · "+s[5]+" Ayahs · Sirf Arabic, koi tarjuma nahi";
    badge='LEARNING · SURAH '+id+' · <span class="ar-ui">لرننگ · سورة '+arabicNum(id)+'</span>';
  }
  playBookOpening({
    titleAr:titleAr,titleEn:titleEn,sub:sub,badge:badge,
    caption:'Learning · <span class="ar-ui">لرننگ</span> — '+esc(titleEn.replace("LEARNING — ","")),
    chunks:texts.chunks,excerpt:texts.excerpt,
    onReveal:function(){doOpenLearn(mode,id)}
  });
}
function learnSurahGridHTML(){
  var q=norm(learn.filter);
  var list=DB.surahs.filter(function(s){
    return !q||norm(s[2]).indexOf(q)>-1||norm(s[3]).indexOf(q)>-1||
      norm(s[1]).indexOf(q)>-1||String(s[0])===q;
  });
  if(!list.length)return '<div class="card empty" style="grid-column:1/-1"><div class="e-ar">۞</div>No Surah matches “'+esc(learn.filter)+'”.</div>';
  return list.map(function(s){return surahCard(s,"learn-open-surah")}).join("");
}
function learningHTML(){
  var h='<div class="wrap"><div class="learn-hero">'+
    '<div class="lh-ur" lang="ur" dir="rtl">لرننگ</div>'+
    '<div class="lh-en">LEARNING</div>'+
    '<p><span class="ur" lang="ur" dir="rtl">قاری صاحب ایک آیت پڑھیں گے، آپ ان کے پیچھے پڑھیں گے۔ غلط پڑھا تو قاری صاحب دوبارہ پڑھیں گے اور آپ دوبارہ پیچھے پڑھیں گے۔ صحیح پڑھا تو اگلی آیت شروع ہو جائے گی۔ صرف عربی متن ہوگا، کوئی ترجمہ نہیں۔</span><br>'+
    'Qari Sahab reads one Ayah, you read after him. Read it wrong and he reads it again for you to repeat; read it correctly and the next Ayah begins. Arabic text only — no translation.</p>'+
    '<div class="learn-steps">'+
      '<div class="learn-step"><b>1</b><span class="ur" lang="ur" dir="rtl">پارہ یا سورہ منتخب کریں</span><span>Choose a Parah or Surah below</span></div>'+
      '<div class="learn-step"><b>2</b><span class="ur" lang="ur" dir="rtl">START دبائیں، قاری صاحب پڑھیں گے</span><span>Tap START and listen to Qari Sahab</span></div>'+
      '<div class="learn-step"><b>3</b><span class="ur" lang="ur" dir="rtl">ان کے پیچھے پڑھیں</span><span>Read the same Ayah after him</span></div>'+
    '</div></div>';
  h+='<section><div class="sec-head"><div><h2>Parahs<span class="ar-ui">الأجزاء</span></h2>'+
     '<p>All 30 Parahs — pehle Parah chunein, phir Qari Sahab ke peeche Ayah by Ayah padhein.</p></div></div>'+
     '<div class="parah-grid">'+Array.from({length:30},function(_,i){
       return parahCard(i+1,"learn-open-parah")}).join("")+'</div></section>';
  h+='<section><div class="sec-head"><div><h2>Surahs<span class="ar-ui">السور</span></h2>'+
     '<p>All 114 Surahs — koi bhi Surah chunein aur usi tarah seekhein.</p></div></div>'+
     '<div class="filter-row"><label class="search-box">'+I.search+
       '<input id="learnSurahFilter" type="search" placeholder="Find a Surah — try Yaseen, Al-Kahf, 36…" value="'+esc(learn.filter)+'" aria-label="Filter Surahs for Learning"></label></div>'+
     '<div class="surah-grid" id="learnSurahGrid">'+learnSurahGridHTML()+'</div></section>';
  return h+footerHTML()+'</div>';
}
function learnAyahHTML(g,pos){
  var a=ayah(g),s=surah(a[0]),cur=g===learnCurrentG();
  return '<article class="learn-ayah'+(cur?" current":"")+
    (learn.doneSet.has(g)?" done-ayah":"")+'" id="learn-ayah-'+g+'" data-g="'+g+'">'+
    '<div class="la-top">'+
      '<button class="learn-play" data-action="learn-play" data-g="'+g+'" '+
        'aria-label="Play Ayah '+refOf(g)+' — Qari Sahab poori Ayah padhenge" '+
        'title="Qari Sahab se ye Ayah suniye">'+I.play+'</button>'+
      '<span class="ref-badge">'+esc(s[2])+' · '+a[0]+':'+a[1]+'</span>'+
      '<span class="la-meta">Ayah '+(pos+1)+' of '+learn.list.length+' · Parah '+a[2]+'</span>'+
      '<span class="la-done">'+(learn.doneSet.has(g)?"✓ Sahi":"")+'</span>'+
    '</div>'+
    '<p class="la-ar" lang="ar" dir="rtl">'+learnWordsHTML(g)+'</p></article>';
}
function learnReaderHTML(){
  var list=learn.list,head;
  if(learn.mode==="parah"){
    var f=ayah(list[0]),l=ayah(list[list.length-1]);
    head='<div class="reader-head"><div class="r-ar" lang="ar" dir="rtl">الجزء '+learn.id+' · '+esc(PARAH_NAMES[learn.id-1][1])+'</div>'+
      '<h2>LEARNING · PARAH '+learn.id+' — '+esc(PARAH_NAMES[learn.id-1][0]).toUpperCase()+'</h2>'+
      '<div class="r-meta">'+esc(surah(f[0])[2])+' '+f[0]+':'+f[1]+' → '+esc(surah(l[0])[2])+' '+l[0]+':'+l[1]+
      ' · '+list.length+' Ayahs · Sirf Arabic — koi tarjuma nahi</div></div>';
  }else{
    var s=surah(learn.id);
    head='<div class="reader-head"><div class="r-ar" lang="ar" dir="rtl">'+esc(s[1])+'</div>'+
      '<h2>LEARNING · '+s[0]+'. '+esc(s[2]).toUpperCase()+'</h2>'+
      '<div class="r-meta">'+esc(s[3])+' · '+revLabel(s[4])+' Surah · '+s[5]+
      ' Ayahs · Sirf Arabic — koi tarjuma nahi</div></div>';
  }
  var tools='<div class="learn-tools">'+
    '<button class="btn" data-action="nav" data-view="learning">'+I.arrowL+' Learning · <span class="ur" lang="ur">لرننگ</span></button>'+
    '<div class="tool-group"><span class="t-label">Qari</span>'+
      '<select class="qari" id="learnQariSel" aria-label="Choose reciter for Learning">'+
        QARIS.map(function(q){return '<option value="'+q[0]+'"'+(state.qari===q[0]?" selected":"")+'>'+esc(q[1])+'</option>'}).join("")+
      '</select></div>'+
    '<div class="tool-group"><span class="t-label">Arabic</span>'+
      '<button class="chip" data-action="ar-minus" aria-label="Decrease Arabic font size">A−</button>'+
      '<button class="chip" data-action="ar-plus" aria-label="Increase Arabic font size">A+</button></div>'+
    '</div>';
  if(learn.idx>=learn.limit)learn.limit=Math.min(list.length,learn.idx+90);
  var shown=list.slice(0,learn.limit),body="",prevSurah=null;
  shown.forEach(function(g,i){
    var a=ayah(g);
    if(learn.mode==="parah"&&a[0]!==prevSurah){
      var s=surah(a[0]);
      body+='<div class="surah-divider"><div class="sd-ar" lang="ar" dir="rtl">'+esc(s[1])+'</div>'+
        '<div class="sd-en">'+s[0]+'. '+esc(s[2])+'</div></div>';
      if(a[1]===1&&a[0]!==1&&a[0]!==9)body+='<p class="bismillah-banner" lang="ar" dir="rtl">'+BISMILLAH+'</p>';
    }
    if(learn.mode==="surah"&&i===0&&learn.id!==1&&learn.id!==9)
      body+='<p class="bismillah-banner" lang="ar" dir="rtl">'+BISMILLAH+'</p>';
    body+=learnAyahHTML(g,i);
    prevSurah=a[0];
  });
  var more=list.length>learn.limit
    ?'<button class="btn primary load-more" data-action="learn-load-more">Show more Ayahs ('+(list.length-learn.limit)+' remaining)</button>':"";
  return '<div class="wrap learn-wrap">'+head+tools+'<div id="learnAyahList">'+body+'</div>'+more+footerHTML()+'</div>';
}
document.getElementById("lbPrev").innerHTML=I.prev;
document.getElementById("lbNext").innerHTML=I.next;
document.querySelector('[data-action="learn-replay"]').innerHTML=I.play+" Qari";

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
  else if(state.view==="qa")v.innerHTML=qaHTML();
  else if(state.view==="test")v.innerHTML=testHTML();
  else if(state.view==="hadith")v.innerHTML=hadithHTML();
  else if(state.view==="encyclopedia")v.innerHTML=encyclopediaHTML();
  else if(state.view==="stories")v.innerHTML=storiesHTML();
  else if(state.view==="learning")v.innerHTML=learningHTML();
  else if(state.view==="learn-reader")v.innerHTML=learnReaderHTML();
  renderNav();
  bindInputs();
  if(state.view==="reader")setupObservers();
  else pauseAutoScroll();
  updateFab();
  if(state.view==="learn-reader")learnPaintWords();
}
function bindInputs(){
  var hf=$("#homeSurahFilter"), sf=$("#surahFilter"), si=$("#searchInput"), qs=$("#qariSel"), bf=$("#bmFile"), qas=$("#qaSearch");
  var lsf=$("#learnSurahFilter"), lqs=$("#learnQariSel");
  var hs=$("#hadithSearch");
  if(hs)hs.addEventListener("input",function(){
    stopSpeak();
    hadithState.query=hs.value;
    hadithState.open=-1;
    var open=$("#hadithOpen"), boxes=$("#hadithBoxes"), cnt=$("#hadithCount");
    if(open)open.innerHTML=hadithOpenHTML();
    if(boxes)boxes.innerHTML=hadithBoxesHTML();
    if(cnt)cnt.textContent=hadithCountText();
  });
  if(lsf)lsf.addEventListener("input",function(){
    learn.filter=lsf.value;
    var grid=$("#learnSurahGrid");
    if(grid)grid.innerHTML=learnSurahGridHTML();
  });
  if(lqs)lqs.addEventListener("change",function(){
    state.qari=lqs.value;
    toast("Reciter: "+lqs.options[lqs.selectedIndex].text);
    if(learn.active&&(learn.phase==="qari"||learn.phase==="user"))learnQariTurn();
    else if(learn.phase==="preview")learnPreview();
  });
  if(qas)qas.addEventListener("input",function(){
    qaState.query=qas.value;
    var list=$("#qaList"), cnt=$("#qaCount");
    if(list)list.innerHTML=qaListHTML();
    if(cnt)cnt.textContent=qaCountText();
  });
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
  stopSpeak(); /* Qari recitation replaces Tarjuma / device voice */
  if(typeof learn!=="undefined"&&learn.active)stopLearning();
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
    b.innerHTML=(+b.dataset.g===playingGlobal&&(!audio.paused||(tarjuma.active&&!tarjuma.paused)))?I.pause:I.play;
  });
}
function updatePlayerBtn(){
  var btn=document.querySelector('[data-action="p-toggle"]');
  if(!btn)return;
  btn.innerHTML=tarjuma.active?(tarjuma.paused?I.play:I.pause)
    :(audio.paused?I.play:I.pause);
}
audio.addEventListener("ended",function(){
  audioRetryFor=null;
  if(tarjuma.active&&tarjuma.phase==="qari"){tarjumaSpeakTurn();return}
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
  }else if(tarjuma.active&&tarjuma.phase==="qari"){
    audioRetryFor=null;
    toast("Qari audio could not load for this Ayah — playing its Tarjuma");
    tarjumaSpeakTurn();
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
  gateIdx:-1,gateAhead:false,heldFirst:null,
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
/* The vowel (harkat) on a word's first letter is part of the reading:
   ٱلرَّحْمَٰن read "Ir-Rahman" is a mistake, not an accent. Plain
   normalisation used to erase it — إ folded to ا and every kasra
   stripped — so إِ لرحمن matched الرحمن exactly and was never
   flagged. So an EXPLICIT initial vowel is kept as a marker on the
   normalised word: أ = a-vowel, إ = i-vowel, ؤ = u-vowel. A plain
   initial ا means "no vowel shown" (the recogniser usually writes
   none) and stays ambiguous: it matches any marker. Only an explicit
   marker against a different explicit marker is a harkat mistake
   (see harkatConflict in matchWord). The expected side gets its
   marker from the Quran text itself: a written hamza or vowel mark,
   or hamzatul-wasl pronounced by its rule (ال = a; otherwise u when
   the third letter carries damma, else i — ٱقْرَأْ iqra, ٱدْعُ ud'u). */
function initialVowelMarker(w){
  var s=String(w).replace(/^[\sۖۗۘۙۚۛۜ۝۞﴿﴾()«».,;:!?؟،؛"']+/,"");
  var c=s.charAt(0);
  if(c==="إ"||c==="\u0673")return "إ";
  if(c==="أ"||c==="آ"||c==="\u0672"||c==="\u0675")return "أ";
  if(c!=="ا"&&c!=="ٱ")return null;
  var marks=s.slice(1).match(/^[\u064B-\u065F\u0670]*/)[0];
  if(marks.indexOf("\u0650")>-1)return "إ"; /* kasra */
  if(marks.indexOf("\u064E")>-1)return "أ"; /* fatha */
  if(marks.indexOf("\u064F")>-1)return "ؤ"; /* damma */
  if(c==="ا")return null; /* plain alif: vowel not shown */
  /* hamzatul-wasl with no vowel written: ال is read "a" (ar-rahman,
     al-hamdu); any other word takes u if its third letter has damma,
     else i (iqra, ihdina, ud'u) */
  var letters=[],i,ch;
  for(i=0;i<s.length&&letters.length<3;i++){
    ch=s.charAt(i);
    if(/[\u0621-\u064A\u0671]/.test(ch))letters.push(i);
  }
  if(letters.length>1&&s.charAt(letters[1])==="ل")return "أ";
  if(letters.length>2){
    var third=s.slice(letters[2]+1).match(/^[\u064B-\u065F]*/)[0];
    return third.indexOf("\u064F")>-1?"ؤ":"إ";
  }
  return "إ";
}
function foldVowelMarkers(w){
  return String(w).replace(/[أإؤ]/g,"ا");
}
function harkatConflict(heard,expected){
  var hm="أإؤ".indexOf(String(heard).charAt(0))>-1?String(heard).charAt(0):null;
  var em="أإؤ".indexOf(String(expected).charAt(0))>-1?String(expected).charAt(0):null;
  return !!(hm&&em&&hm!==em);
}
function arNormWord(w){
  /* the Uthmani dagger alef is a long "aa" the recogniser writes out in
     full (مَٰلِك -> مالك), so keep it as an alef instead of dropping it */
  var marker=initialVowelMarker(w);
  var n=stripAr(String(w).replace(/\uFDF2/g,"الله")
      .replace(/\uFDFD/g,"بسم الله الرحمن الرحيم")
      .replace(/\uFDFA/g,"صلي الله عليه وسلم")
      .replace(/\uFDFB/g,"جل جلاله")
      .replace(/\u0670/g,"ا"))
    .replace(/[ۖۗۘۙۚۛۜ۝۞ۣ۟۠ۡۢۤۥۦۧۨ۩۪ۭ۫۬﴿﴾()«».,;:!?؟،؛"']/g,"")
    .trim();
  n=UTHMANI_SPELLING[n]||n;
  if(marker&&n.charAt(0)==="ا")n=marker+n.slice(1);
  return n;
}
function isIOSLike(){
  return /iP(hone|ad|od)/.test(navigator.userAgent)||
    (navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
}
function arTokens(text){
  var out=[];
  String(text).split(/\s+/).forEach(function(w){
    arNormWord(w).split(/\s+/).forEach(function(t){if(t.length>0)out.push(t)});
  });
  return out;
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
  /* الحمد الله for الحمد لله is the recogniser's commonest spelling */
  if(w==="لله"){v.push("الله");v.push("له")}
  if(w==="الله")v.push("لله");
  function add(x){if(x&&x.length>=2&&v.indexOf(x)===-1)v.push(x)}
  if(w.indexOf("ال")===0&&w.length>3)add(w.slice(2));
  if(/^[وفبل]/.test(w)&&w.length>3)add(w.slice(1));
  if(/^[وف]ال/.test(w)&&w.length>4)add(w.slice(3));
  /* attached preposition + article heard as one lump: بالحق، كالذي،
     ولله — and للذين where ل + ال is written لل */
  if(/^[بكل]ال/.test(w)&&w.length>4)add(w.slice(3));
  if(/^لل/.test(w)&&w.length>3){add("ال"+w.slice(2));add(w.slice(2))}
  if(/^[وف][بكل]ال/.test(w)&&w.length>5)add(w.slice(4));
  /* ة is read "t" in idafa and "h" in pause; the recogniser writes
     whichever it heard: رحمت الله for رحمة الله, and the reverse */
  if(/ه$/.test(w)&&w.length>=3)add(w.slice(0,-1)+"ت");
  if(/ت$/.test(w)&&w.length>=4)add(w.slice(0,-1)+"ه");
  /* sun letters: الشمس is pronounced ash-shams and the recogniser may
     write اشمس; الذين may come back اللذين with a doubled ل */
  if(w.indexOf("ال")===0&&w.length>3&&"تثدذرزسشصضطظن".indexOf(w.charAt(2))>-1)
    add("ا"+w.slice(2));
  var collapsed=w.replace(/(.)\1+/g,"$1");
  if(w!=="الله"&&collapsed.length>=4)add(collapsed); /* اللذين -> الذين */
  if(w.indexOf("ء")>-1)add(w.replace(/ء/g,"")); /* شيء -> شي, سماء -> سما */
  if(/ا$/.test(w)&&w.length>=4)add(w.slice(0,-1)); /* tanween كتابا -> كتاب */
  return v;
}
/* True when the only difference is one long-vowel letter (ا و ي) written
   or dropped by the recogniser: باسم/بسم, ملك/مالك, يقولون/يقولن.
   A changed consonant (رحيم/رجيم, صراط/سراط) is a real misreading and
   must NOT match, so mistakes are actually caught. */
function vowelOnlyDiff(h,e){
  if(Math.abs(h.length-e.length)!==1)return false;
  var long=h.length>e.length?h:e, short=h.length>e.length?e:h;
  for(var i=1;i<long.length;i++){
    if("اوي".indexOf(long.charAt(i))>-1&&long.slice(0,i)+long.slice(i+1)===short)
      return true;
  }
  return false;
}
/* Letters a reader with a natural, non-Qari accent pronounces close
   together, and the recogniser then writes the neighbour: السراط for
   الصراط, الزين for الذين, الهمد for الحمد, المستكيم for المستقيم.
   That is the right word read in one's own voice — never a mistake.
   Only the word itself is checked, not the Qari's tune or accent.
   Short words are not folded (قل must not become كل). */
function phonFold(w){
  return w.replace(/[صث]/g,"س").replace(/[ذظض]/g,"ز").replace(/ط/g,"ت")
    .replace(/ح/g,"ه").replace(/ق/g,"ك").replace(/غ/g,"خ");
}
/* Consonant skeleton: the word with its long vowels (ا و ي) removed,
   first letter kept. The recogniser writes long vowels unreliably —
   يقولون may come back يقلن, صالحات as صلحات — but the consonants
   it heard are the word that was read. Two words whose skeletons
   differ (رحيم رحم / رجيم رجم, يعلمون يعلمن / يعملون يعملن) are
   genuinely different words and still flag. */
function arSkeleton(w){
  if(w.length<2)return w;
  return w.charAt(0)+w.slice(1).replace(/[اوي]/g,"");
}
function skeletonDiff(h,e){
  if(Math.min(h.length,e.length)<4)return false;
  if(Math.abs(h.length-e.length)>2)return false;
  if(h.charAt(0)!==e.charAt(0))return false;
  var hs=arSkeleton(h),es=arSkeleton(e);
  if(hs.length<3||hs!==es)return false;
  /* A long vowel the recogniser dropped is forgiven; a long vowel
     it heard as a DIFFERENT one is not — المؤمنون read as
     المؤمنين is a real ending mistake and must still flag.
     (Final ى/ا is one sound written two ways: موسى/موسا.) */
  function vowels(w){
    return w.replace(/ي$/,"ا").slice(1).split("").filter(function(c){
      return "اوي".indexOf(c)>-1;
    }).join("");
  }
  var hv=vowels(h),ev=vowels(e);
  if(h.length===e.length)return hv===ev;
  var shortV=h.length<e.length?hv:ev,longV=h.length<e.length?ev:hv,at=0;
  for(var i=0;i<longV.length&&at<shortV.length;i++)
    if(longV[i]===shortV[at])at++;
  return at===shortV.length;
}
/* One recogniser slip in a longer word: a letter dropped/added, a
   vowel written differently, or an acoustically close pair swapped
   (س/ز, ت/د, ع/ا…). A strong consonant swapped for an unrelated
   one (العالمين heard as الظالمين, الرحيم as الرجيم) is a real
   misreading, not a slip, and must still flag. */
function oneSlipOk(h,e){
  if(editDist(h,e)>1)return false;
  if(h.length!==e.length)return true;
  /* و/ي is NOT a close pair: ون vs ين (المؤمنون/المؤمنين) is a
     real ending difference the recogniser hears clearly */
  var close=["عا","ءع","ءا","سز","تد","جش","سش","بف","بم","نم","لر","هخ","عخ","دز","اي","او"];
  for(var i=0;i<h.length;i++){
    if(h[i]===e[i])continue;
    return close.indexOf(h[i]+e[i])>-1||close.indexOf(e[i]+h[i])>-1;
  }
  return true;
}
/* One adjacent-letter swap by the recogniser (يعلومن for يعلمون):
   same letters, two neighbours transposed. A genuinely different
   word needs a letter changed, not just swapped, so this stays
   strict — first letter must agree and length at least 5. */
function transposed(h,e){
  if(h.length!==e.length||h.length<5||h.charAt(0)!==e.charAt(0))return false;
  var diff=[];
  for(var i=0;i<h.length;i++)if(h[i]!==e[i])diff.push(i);
  if(!(diff.length===2&&diff[1]===diff[0]+1&&
    h[diff[0]]===e[diff[1]]&&h[diff[1]]===e[diff[0]]))return false;
  /* only when a long vowel moved (يعلومن for يعلمون): two strong
     consonants swapped is a different word read aloud
     (يعملون for يعلمون) and must still flag */
  return "اوي".indexOf(h[diff[0]])>-1||"اوي".indexOf(h[diff[1]])>-1;
}
/* Every normalized word in the Quran, built once from the loaded
   text. If the recogniser wrote a DIFFERENT real Quran word
   (الحميد for الحمد, الدنيا for الدين, الظالمين for الضالين),
   that is what was read — a real mistake — not a spelling slip.
   Orthographic variants of the same word (بالحق/الحق, رحمت/رحمة,
   كتابا/كتاب, الله/لله) share a variant form and still match, as
   does ملك/مالك, both read in 1:4. A heard form that is not a
   Quran word at all (السراط, المستكيم, يقلن) is the recogniser
   garbling the right word, and the lenient rules below apply. */
var QURAN_WORDS=null;
function quranWords(){
  if(QURAN_WORDS)return QURAN_WORDS;
  if(typeof DB==="undefined"||!DB||!DB.ayahs)return null;
  QURAN_WORDS={};
  DB.ayahs.forEach(function(a){
    a[3].split(/\s+/).forEach(function(w){
      var n=foldVowelMarkers(arNormWord(w));
      if(n)QURAN_WORDS[n]=true;
    });
  });
  return QURAN_WORDS;
}
function differentQuranWord(heard,expected){
  heard=foldVowelMarkers(heard);expected=foldVowelMarkers(expected);
  if(heard===expected)return false;
  var vocab=quranWords();
  if(!vocab||!vocab[heard]||!vocab[expected])return false;
  var pair=[heard,expected].sort().join("|");
  if(pair==="مالك|ملك"||pair==="يخادعون|يخدعون")return false;
  var hv=wordVariants(heard),ev=wordVariants(expected);
  for(var i=0;i<hv.length;i++)if(ev.indexOf(hv[i])>-1){
    /* الصلواه/الصلوات share a form only through the final ه/ت
       swap on a long word — those are two different words.
       Short ة words (رحمت/رحمة) are one word, two spellings. */
    var finalSwap=heard.length===expected.length&&heard.length>6&&
      heard.slice(0,-1)===expected.slice(0,-1)&&
      "هت".indexOf(heard.charAt(heard.length-1))>-1&&
      "هت".indexOf(expected.charAt(expected.length-1))>-1;
    return finalSwap;
  }
  return true;
}
function matchWord(heard,expected){
  if(!heard||!expected)return false;
  /* An explicit wrong initial vowel (إلرحمن read for ٱلرَّحْمَٰن) is a
     real harkat mistake: flag it before every lenient rule below, or
     the garble-tolerance would forgive it. A plain initial ا carries
     no vowel information and never conflicts. */
  if(harkatConflict(heard,expected))return false;
  heard=foldVowelMarkers(heard);expected=foldVowelMarkers(expected);
  if(differentQuranWord(heard,expected))return false;
  var hv=wordVariants(heard),ev=wordVariants(expected),i,j;
  for(i=0;i<hv.length;i++)for(j=0;j<ev.length;j++){
    var h=hv[i],e=ev[j];
    if(h===e)return true;
    var hf=phonFold(h),ef=phonFold(e);
    if(Math.min(h.length,e.length)>=4&&hf===ef)return true; /* accent only */
    /* recogniser cut the ending off a longer word (يعلمو for يعلمون) */
    if(Math.min(h.length,e.length)>=5&&Math.abs(h.length-e.length)<=2&&
       (h.indexOf(e)===0||e.indexOf(h)===0))return true;
    if(vowelOnlyDiff(h,e)||vowelOnlyDiff(hf,ef))return true;
    if(skeletonDiff(h,e)||skeletonDiff(hf,ef))return true;
    if(transposed(h,e)||transposed(hf,ef))return true;
    /* longer words: one recogniser slip in the middle still counts as
       the right word, but the first and last letters must agree, so a
       genuinely different word (يعلمون/يعملون, two changes; الرجيم
       for الرحيم, shorter) still flags */
    if(Math.min(h.length,e.length)>=7&&hf.charAt(0)===ef.charAt(0)&&
       hf.charAt(hf.length-1)===ef.charAt(ef.length-1)&&oneSlipOk(hf,ef))return true;
  }
  return false;
}
/* The recogniser routinely clips or garbles the FIRST word of an Ayah
   (the session restarts after the pause between Ayahs and eats its
   beginning — الحمد itself used to come back flagged every time).
   So the first word gets extra grace: a cut-short form, the word with
   its beginning clipped off (لحمد / حمد for الحمد), or one recogniser
   letter-slip in a longer word all count as the right word. */
function isPrefixOfWord(h,e){
  if(!h||!e||h.length<2)return false;
  if(harkatConflict(h,e))return false;
  h=foldVowelMarkers(h);e=foldVowelMarkers(e);
  var hv=wordVariants(h),ev=wordVariants(e),i,j;
  for(i=0;i<hv.length;i++)for(j=0;j<ev.length;j++){
    if(hv[i].length>=2&&hv[i].length<ev[j].length&&ev[j].indexOf(hv[i])===0)return true;
    var hf=phonFold(hv[i]),ef=phonFold(ev[j]);
    if(hf.length>=2&&hf.length<ef.length&&ef.indexOf(hf)===0)return true;
  }
  return false;
}
function firstWordMatch(h,e){
  if(harkatConflict(h,e))return false;
  if(matchWord(h,e)||isPrefixOfWord(h,e))return true;
  var hf=phonFold(foldVowelMarkers(h)),ef=phonFold(foldVowelMarkers(e));
  /* beginning clipped by the microphone: heard is the tail of the word */
  if(ef.length>=4&&hf.length>=3&&ef.slice(ef.length-hf.length)===hf)return true;
  if(Math.min(hf.length,ef.length)>=4&&oneSlipOk(hf,ef))return true;
  return false;
}
/* How well one heard token fits one expected word, for choosing
   between the recogniser's alternatives. Exact beats variant beats
   near-miss; a token that fits nothing scores 0. This only picks
   which alternative to judge — acceptance itself is matchWord. */
function matchQuality(h,e){
  if(!h||!e)return 0;
  if(harkatConflict(h,e))return -6; /* same word, wrong harkat: worse than garble */
  if(h===e)return 10;
  if(matchWord(h,e))return 8;
  if(isPrefixOfWord(h,e))return 3;
  var hf=phonFold(foldVowelMarkers(h)),ef=phonFold(foldVowelMarkers(e));
  if(Math.min(hf.length,ef.length)>=4&&editDist(hf,ef)<=1)return 4;
  var cp=0;
  while(cp<Math.min(hf.length,ef.length)&&hf[cp]===ef[cp])cp++;
  if(cp>=3)return 2;
  return 0;
}
var OPENING_WORDS=["اعوذ","أعوذ","بالله","الشيطان","ألشيطان","الرجيم","ألرجيم","بسم",
  "الرحمن","ألرحمن","الرحيم","ألرحيم","امين","أمين","صدق"];
/* Pick the alternative that best lines up with the words the reader
   should be on. Scored as a sequence alignment (not word by word),
   so joined tokens (انشاءالله), split words, a skipped word, or
   re-reading a few words back all line up properly instead of
   throwing every following word off. The recogniser's own
   confidence is only a tie-breaker. */
function bestTranscript(result,expected,ptr){
  if(!result||!result.length)return "";
  if(result.length===1||!expected||!expected.length||ptr>=expected.length)
    return result[0]?result[0].transcript:"";
  /* If the recogniser's TOP alternative clearly heard a different
     initial vowel on the very word expected here (إلرحمن for
     ٱلرَّحْمَٰن), that is the reading — a lower alternative spelling
     it plainly must not wash the harkat mistake away. Only the exact
     same word with only the vowel changed triggers this, never a
     generally garbled token. */
  var topToks=arTokens(result[0].transcript);
  for(var ti=0;ti<topToks.length&&ti<3;ti++){
    for(var ej=Math.max(0,ptr-1);ej<Math.min(expected.length,ptr+3);ej++){
      if(harkatConflict(topToks[ti],expected[ej].w)&&
         foldVowelMarkers(topToks[ti])===foldVowelMarkers(expected[ej].w))
        return result[0].transcript;
    }
  }
  var best=result[0].transcript,bestScore=-1e9;
  for(var a=0;a<result.length;a++){
    var txt=result[a].transcript,toks=arTokens(txt);
    var lo=Math.max(0,ptr-4),hi=Math.min(expected.length,ptr+toks.length+8);
    var NEG=-1e9,dp=[],i,j,k;
    for(i=0;i<=toks.length;i++){dp.push([]);for(j=lo;j<=hi;j++)dp[i][j]=NEG}
    for(j=lo;j<=Math.min(hi,ptr+2);j++)dp[0][j]=-Math.abs(j-ptr)*1.5;
    for(i=0;i<toks.length;i++){
      for(j=lo;j<=hi;j++){
        var cur=dp[i][j];
        if(cur===NEG)continue;
        var h=toks[i];
        /* heard token fits nothing here: opening words are free,
           anything else costs — but one garbled token must not
           destroy the alignment of the rest */
        var skipCost=OPENING_WORDS.indexOf(h)>-1?0:-3;
        if(cur+skipCost>dp[i+1][j])dp[i+1][j]=cur+skipCost;
        if(j<hi&&cur-4>dp[i][j+1])dp[i][j+1]=cur-4; /* expected word skipped */
        if(j<expected.length){
          var q=matchQuality(h,expected[j].w);
          if(q>0&&cur+q>dp[i+1][j+1])dp[i+1][j+1]=cur+q;
          /* several expected words heard as one token */
          for(k=2;k<=4&&j+k<=expected.length;k++){
            var joined=expected.slice(j,j+k).map(function(t){return t.w}).join("");
            var jq=matchQuality(h,joined);
            if(jq>=8&&cur+jq*k*0.9>dp[i+1][j+k])dp[i+1][j+k]=cur+jq*k*0.9;
          }
          /* one expected word split across two/three heard tokens */
          if(i+1<toks.length&&matchWord(h+toks[i+1],expected[j].w)&&
             cur+9>dp[i+2][j+1])dp[i+2][j+1]=cur+9;
          if(i+2<toks.length&&matchWord(h+toks[i+1]+toks[i+2],expected[j].w)&&
             cur+9>dp[i+3][j+1])dp[i+3][j+1]=cur+9;
        }
      }
    }
    var score=NEG;
    for(j=lo;j<=hi;j++)if(dp[toks.length][j]>score)score=dp[toks.length][j];
    score+=(result[a].confidence||0)*0.5;
    if(score>bestScore){bestScore=score;best=txt}
  }
  return best;
}
/* Would these interim tokens be judged as correct reading (or as
   opening/repeated words)? Interim results are revised constantly,
   so a token that fits nothing yet is probably half-heard — it is
   given a moment to settle before it can flag a mistake. Final
   results are always judged at once. */
function tokensPlausible(tokens,expected,ptr){
  var p=ptr;
  for(var i=0;i<tokens.length;i++){
    var h=tokens[i];
    if((h==="امين"||h==="أمين"||h==="صدق")||h.length===1)continue;
    var exp=expected[p];
    if(exp&&(matchWord(h,exp.w)||(exp.wordIdx===0&&firstWordMatch(h,exp.w)))){p++;continue}
    var joinedOk=false;
    for(var k=2;k<=4&&p+k<=expected.length;k++){
      var joined=expected.slice(p,p+k).map(function(t){return t.w}).join("");
      if(matchWord(h,joined)){p+=k;joinedOk=true;break}
    }
    if(joinedOk)continue;
    if(exp&&isPrefixOfWord(h,exp.w))continue; /* word still being spoken */
    var ahead=false;
    for(var sk=1;sk<=3&&p+sk<expected.length;sk++)
      if(matchWord(h,expected[p+sk].w)){p+=sk+1;ahead=true;break}
    if(ahead)continue;
    var back=false;
    for(var b=Math.max(0,p-4);b<p;b++)
      if(matchWord(h,expected[b].w)){back=true;break}
    if(back)continue;
    if(OPENING_WORDS.indexOf(h)>-1)continue;
    return false;
  }
  return true;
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
  /* the topmost Ayah still on screen is where the reader begins;
     starting lower down flagged their correct first words */
  var els=document.querySelectorAll(".ayah"),i;
  for(i=0;i<els.length;i++){
    if(els[i].getBoundingClientRect().bottom>150)return +els[i].dataset.g;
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
      },450);
    }
  },120);
}
/* ---------- the word checker ----------
   One pointer walks the expected words. Every heard word is judged once,
   in order, against that pointer — no re-alignment of the whole history,
   so a correct word can never be lost or eaten by earlier state. */
var batchFlags=[],batchCleared=[],batchEvent=0,lastFlagEvent=0,lastClearEvent=0;
/* Saying A'udhu… or Bismillah… is never a mistake — before a Surah,
   before an Ayah, or when restarting an Ayah after a slip. Those words
   are swallowed wherever they are said, unless the Ayah text itself is
   Bismillah (then they are the reading and count normally). Partial
   starts (الله الرحمن الرحيم) and joined tokens (بسمالله,
   الرحمنالرحيم) are accepted too. */
function openingPhrases(){
  return [["أعوذ","بالله","من","ألشيطان","ألرجيم"],
          ["بالله","من","ألشيطان","ألرجيم"],
          ["بسم","ألله","ألرحمن","ألرحيم"],
          ["ألله","ألرحمن","ألرحيم"]];
}
function isBismillahAt(expected,idx){
  var bismillah=["بسم","ألله","ألرحمن","ألرحيم"];
  for(var b=0;b<4;b++){
    var t=expected[idx+b];
    if(!t||!matchWord(t.w,bismillah[b]))return false;
  }
  return true;
}
/* One step of an opening phrase. Returns {cands} when the token was
   swallowed (cands null once the phrase is complete), else null. */
function tryPrefix(h,phrases,cands){
  var starts=cands||phrases.map(function(p){return{phrase:p,pos:0}});
  var next=[],matched=false;
  starts.forEach(function(c){
    for(var k=1;k<=3&&c.pos+k<=c.phrase.length;k++){
      if(matchWord(h,c.phrase.slice(c.pos,c.pos+k).join(""))){
        matched=true;
        if(c.pos+k<c.phrase.length)next.push({phrase:c.phrase,pos:c.pos+k});
      }
    }
  });
  if(!matched)return null;
  return {cands:next.length?next:null};
}
function resetPrefix(){
  listen.prefixPhrases=openingPhrases();
  listen.prefixCands=null;
}
/* Returns true if the token was swallowed as opening words. */
function swallowPrefix(h){
  var exp=listen.expected[listen.ptr];
  if(listen.prefixCands){
    var stepped=tryPrefix(h,listen.prefixPhrases,listen.prefixCands);
    if(stepped){listen.prefixCands=stepped.cands;return true}
    listen.prefixCands=null; /* not the opening phrase after all */
    return false;
  }
  if(!exp||matchWord(h,exp.w))return false; /* reading the text itself */
  /* inside an Ayah that IS Bismillah, its words are the reading */
  if(exp.wordIdx<4&&isBismillahAt(listen.expected,firstTokenOf(exp.g)))
    return false;
  /* the text itself says بسم just ahead (e.g. 27:30) — do not eat it */
  for(var i=0;i<6&&listen.ptr+i<listen.expected.length;i++)
    if(matchWord(listen.expected[listen.ptr+i].w,"بسم")||
       matchWord(listen.expected[listen.ptr+i].w,"أعوذ"))return false;
  var started=tryPrefix(h,listen.prefixPhrases,null);
  if(started){listen.prefixCands=started.cands;return true}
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
  /* CORRECTION GATE: once a word is flagged, reading stops there.
     Qari Sahab recites the correct word, the reader re-reads it
     correctly, and only then does reading move ahead — the next Ayah
     never starts before the correction. */
  listen.gateIdx=listen.gateIdx<0?idx:Math.min(listen.gateIdx,idx);
  listen.ptr=listen.gateIdx;
}
function clearMistake(entry){
  if(!entry||entry.corrected)return;
  entry.corrected=true;
  if(listen.gateIdx===entry.expIdx)listen.gateIdx=-1;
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
       (e.type!=="skipped"||e.batch<listen.batchSeq||e.expIdx===listen.gateIdx))clearMistake(e);
  });
}
function processToken(h,noSplit){
  if(!h||listen.finished)return;
  if((h==="امين"||h==="أمين"||h==="صدق"))return; /* Ameen / Sadaqallah are not mistakes */
  if(h.length===1&&!(listen.expected[listen.ptr]&&h===listen.expected[listen.ptr].w))
    return; /* one clipped letter is never a mistake */
  if(swallowPrefix(h))return;
  if(listen.gateIdx>-1){processGateToken(h,noSplit);return}
  if(listen.heldFirst){resolveHeldFirst(h,noSplit);return}
  var exp=listen.expected[listen.ptr];
  if(!exp){
    /* pointer at the very end: a flagged word read now still clears */
    var openEnd=Object.keys(listen.openByIdx);
    for(var oe=0;oe<openEnd.length;oe++){
      var oi=+openEnd[oe];
      if(matchWord(h,listen.expected[oi].w)){clearMistake(listen.openByIdx[oi]);return}
    }
    return;
  }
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
  /* the correct word — always accepted, always moves ahead. The first
     word of an Ayah also accepts its clipped/garbled recogniser form. */
  if(matchWord(h,exp.w)||(exp.wordIdx===0&&firstWordMatch(h,exp.w))){
    advanceTo(listen.ptr+1);return}
  /* Muqatta'at heard as the written letters: الم for الف لام ميم */
  if(matchWord(h,arNormWord(exp.orig))){
    var sameWord=0;
    while(listen.expected[listen.ptr+sameWord]&&
          listen.expected[listen.ptr+sameWord].g===exp.g&&
          listen.expected[listen.ptr+sameWord].wordIdx===exp.wordIdx)sameWord++;
    if(sameWord>1){advanceTo(listen.ptr+sameWord);return}
  }
  /* several words heard as one token: إن شاء الله -> انشاءالله,
     يا أيها -> يايها, and the Muqatta'at الف لام ميم -> الم */
  for(var mk=2;mk<=4&&listen.ptr+mk<=listen.expected.length;mk++){
    var joined=listen.expected.slice(listen.ptr,listen.ptr+mk)
      .map(function(t){return t.w}).join("");
    if(matchWord(h,joined)){advanceTo(listen.ptr+mk);return}
  }
  /* skipped words: look a little further ahead so one skip does not
     turn every following correct word into a false mistake. A tiny
     common word (من، ما، لا…) never jumps more than one word. */
  for(var sk=1;sk<=3&&listen.ptr+sk<listen.expected.length;sk++){
    if(sk>1&&h.length<=2)break;
    if(matchWord(h,listen.expected[listen.ptr+sk].w)){
      var flaggedSkip=false;
      for(var sj=0;sj<sk;sj++){
        /* the FIRST word of an Ayah is never flagged as skipped: the
           recogniser eats it when the session restarts after the pause
           between Ayahs — that is exactly how الحمد kept flagging */
        if(listen.expected[listen.ptr+sj].wordIdx===0)continue;
        flagMistake("skipped",listen.ptr+sj,h);flaggedSkip=true;
      }
      if(flaggedSkip)return; /* gate holds at the skipped word */
      advanceTo(listen.ptr+sk+1);return;
    }
  }
  /* a flagged word read correctly, even a little behind the pointer:
     the mistake clears and the light turns green */
  var openIdx=Object.keys(listen.openByIdx);
  for(var i=0;i<openIdx.length;i++){
    var idx=+openIdx[i];
    if(matchWord(h,listen.expected[idx].w)||
       (listen.expected[idx].wordIdx===0&&firstWordMatch(h,listen.expected[idx].w))){
      clearMistake(listen.openByIdx[idx]);
      if(idx<listen.ptr)listen.backPtr=idx+1; /* may re-read forward from there */
      return;
    }
  }
  /* restarting this Ayah from its first word, or repeating recent words */
  var ayahStart=firstTokenOf(exp.g);
  if(listen.ptr>ayahStart&&firstWordMatch(h,listen.expected[ayahStart].w)){
    clearMistake(listen.openByIdx[ayahStart]);
    listen.backPtr=ayahStart+1;
    return;
  }
  for(var k=listen.ptr-1;k>=Math.max(ayahStart,listen.ptr-4);k--){
    if(matchWord(h,listen.expected[k].w)){listen.backPtr=k+1;return}
  }
  /* reading again from an earlier Ayah's first word (Listening may have
     started a little ahead of where the reader began): follow them
     back instead of flagging every correct word */
  if(h.length>=2&&"من ما لا في ان لم لن هو هي".split(" ").indexOf(h)===-1){
    for(var ri=listen.ptr-1;ri>=Math.max(0,listen.ptr-80);ri--){
      var rt=listen.expected[ri];
      if(rt.wordIdx===0&&rt.g!==exp.g&&firstWordMatch(h,rt.w)){
        clearMistake(listen.openByIdx[ri]);
        listen.ptr=ri+1;listen.backPtr=-1;
        return;
      }
    }
  }
  /* first half of a word the recogniser split — wait for the second half */
  if(isPrefixOfWord(h,exp.w)){
    if(!noSplit){
      listen.splitPending=h;
      clearTimeout(listen.splitTimer);
      listen.splitTimer=setTimeout(flushSplit,1500);
      return;
    }
    /* the recogniser cut the word short (الح for الحمد, بس for بسم) and
       moved on: the reader was plainly on this word — accept it, never
       flag a cut-short word, however short the recogniser left it */
    if(h.length>=2){
      advanceTo(listen.ptr+1);return;
    }
  }
  if(exp.wordIdx===0&&!noSplit){
    /* First word of the Ayah heard garbled: do NOT flag it yet. If the
       next words line up, the recogniser clipped the first word (the
       الحمد error) and there is no mistake at all. Only if the next
       word does not line up either is it a real wrong first word. */
    listen.heldFirst={h:h,idx:listen.ptr};return;
  }
  flagMistake("wrong",listen.ptr,h); /* gate: stays until re-read correctly */
}
/* While the correction gate is on, only the flagged word (read
   correctly) opens it. Reading ahead is swallowed silently — never
   flagged, never advances — so the next Ayah cannot start until the
   reader has re-read the flagged word correctly. Re-reading the Ayah
   from its start up to the flagged word is followed silently. A
   genuinely wrong attempt flags again and Qari Sahab repeats it. */
function processGateToken(h,noSplit){
  var gi=listen.gateIdx,gExp=listen.expected[gi];
  if(!gExp){listen.gateIdx=-1;return}
  function wordMatch(tok){
    return matchWord(h,tok.w)||(tok.wordIdx===0&&firstWordMatch(h,tok.w));
  }
  if(wordMatch(gExp)){
    clearMistake(listen.openByIdx[gi]);
    listen.backPtr=-1;
    advanceTo(gi+1);
    return;
  }
  for(var mk=2;mk<=3&&gi+mk<=listen.expected.length;mk++){
    var joined=listen.expected.slice(gi,gi+mk)
      .map(function(t){return t.w}).join("");
    if(matchWord(h,joined)){
      clearMistake(listen.openByIdx[gi]);
      listen.backPtr=-1;
      advanceTo(gi+mk);return;
    }
  }
  if(isPrefixOfWord(h,gExp.w)){
    if(!noSplit){
      listen.splitPending=h;
      clearTimeout(listen.splitTimer);
      listen.splitTimer=setTimeout(flushSplit,1500);
      return;
    }
    if(h.length>=2){clearMistake(listen.openByIdx[gi]);advanceTo(gi+1);return}
  }
  var ayahStart=firstTokenOf(gExp.g);
  if(listen.backPtr>-1&&listen.backPtr<gi&&
     wordMatch(listen.expected[listen.backPtr])){listen.backPtr++;return}
  for(var k=ayahStart;k<gi;k++){
    if(wordMatch(listen.expected[k])){listen.backPtr=k+1;return}
  }
  for(var a=gi+1;a<=Math.min(gi+8,listen.expected.length-1);a++){
    if(wordMatch(listen.expected[a])){listen.gateAhead=true;return}
  }
  flagMistake("wrong",gi,h); /* wrong again: Qari Sahab recites it again */
}
function resolveHeldFirst(h,noSplit){
  var hf=listen.heldFirst;listen.heldFirst=null;
  if(hf.idx!==listen.ptr){processToken(h,noSplit);return}
  var exp=listen.expected[hf.idx];
  if(firstWordMatch(h,exp.w)){advanceTo(hf.idx+1);return}
  for(var k=1;k<=3&&hf.idx+k<listen.expected.length;k++){
    if(matchWord(h,listen.expected[hf.idx+k].w)){
      /* the following words line up — the first word was clipped or
         garbled by the recogniser, not misread. No flag. */
      advanceTo(hf.idx+k+1);return;
    }
  }
  if(isPrefixOfWord(h,exp.w)){processToken(h,noSplit);return}
  flagMistake("wrong",hf.idx,hf.h); /* a real wrong first word */
  processGateToken(h,noSplit);
}
function beginBatch(){
  listen.batchSeq++;listen.gateAhead=false;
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
      if(exp&&(matchWord(first+h,exp.w)||(exp.wordIdx===0&&firstWordMatch(first+h,exp.w)))){advanceTo(listen.ptr+1);return}
      /* split into three parts (المس تق يم): still a prefix of the
         expected word, so keep waiting for the rest instead of
         judging the first part on its own */
      if(exp&&isPrefixOfWord(first+h,exp.w)){
        listen.splitPending=first+h;
        clearTimeout(listen.splitTimer);
        listen.splitTimer=setTimeout(flushSplit,1500);
        return;
      }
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
  if(listen.ptr>=listen.expected.length){
    var openLeft=Object.keys(listen.openByIdx);
    if(openLeft.length){
      var om=listen.openByIdx[openLeft[0]];
      updateListenPanel("Ek lafz reh gaya hai — Ayah "+refOf(om.exp.g)+
        " ka sahi lafz padhiye: "+om.exp.orig+
        " — sahi padhte hi galti clear hogi aur light green ho jayegi.");
      return;
    }
    finishListening();return;
  }
  if(listen.gateIdx>-1){
    /* correction pending: stay on this Ayah, whatever was read ahead */
    var gt=listen.expected[listen.gateIdx];
    listen.currentG=gt.g;listen.restartG=gt.g;
    highlightListenAyah(false);
    if(!batchFlags.length)
      updateListenPanel("⏸ Pehle sahi lafz padhiye: "+gt.orig+
        " — jab ye sahi padhenge tabhi aage badhenge; agli Ayah uske baad hi "+
        "shuru hogi. Microphone ON hai, bas sahi lafz padhiye.");
    else updateListenPanel(null);
    return;
  }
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
    "Qari Sahab will recite it now — listen, then <strong>you read it "+
    "correctly</strong>. Reading stops here: the next Ayah will NOT start "+
    "until you have read this word correctly. Then the light turns "+
    "<strong>green</strong>, the mistake clears and reading moves ahead. "+
    "Microphone stays ON — just read.";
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
    setCorrectionUI("Now <strong>you</strong> read it correctly — microphone "+
      "is ON, just read "+
      '<span class="m-ar" lang="ar" dir="rtl">'+esc(span.text)+"</span> aloud. "+
      "Agli Ayah tabhi shuru hogi jab ye sahi padhenge.",true);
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
function commitInterim(flushAll){
  clearTimeout(listen.interimTimer);
  if(!listen.active||listen.finished)return;
  if(Date.now()<listen.holdUntil){
    listen.interimCommitted=listen.interimTokens.length;return;
  }
  var toks=listen.interimTokens;
  if(toks.length<=listen.interimCommitted)return;
  for(var i=0;i<listen.interimCommitted;i++){
    if(!matchWord(toks[i],listen.committedList[i])){
      /* recogniser revised words already judged — wait for its final
         instead of judging the same speech twice; if no final ever
         comes, judge only the still-unjudged tail */
      if(!flushAll){
        listen.interimTimer=setTimeout(function(){commitInterim(true)},1700);
        return;
      }
      break;
    }
  }
  /* The last interim word may still be half-spoken or about to be
     revised, so judge everything except it first; it is judged a
     moment later if it stays unchanged, or at once on flush. This
     stops half-words being flagged as mistakes. */
  var end=flushAll?toks.length:Math.max(listen.interimCommitted,toks.length-1);
  if(end<=listen.interimCommitted){
    listen.interimTimer=setTimeout(function(){commitInterim(true)},1300);
    return;
  }
  var fresh=toks.slice(listen.interimCommitted,end);
  /* Interim words that fit nothing are usually half-heard and about
     to be revised by the recogniser — give them a moment to settle
     instead of flagging a mistake the reader never made. If they
     stay as they are, the flush judges them and a real mistake
     still flags. */
  if(!flushAll&&!tokensPlausible(fresh,listen.expected,listen.ptr)){
    listen.interimTimer=setTimeout(function(){commitInterim(true)},2400);
    return;
  }
  listen.interimCommitted=end;
  listen.committedList=toks.slice(0,end);
  listen.dedupe=listen.dedupe.concat(fresh);
  listen.heardRaw.push(fresh.join(" "));
  listen.heardAnything=true;
  feedTokens(fresh);
  if(listen.interimCommitted<toks.length)
    listen.interimTimer=setTimeout(function(){commitInterim(true)},1300);
}
function armInterimCommit(){
  clearTimeout(listen.interimTimer);
  if(listen.interimTokens.length>listen.interimCommitted)
    listen.interimTimer=setTimeout(function(){commitInterim(false)},1300);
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
  stopLearning();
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
  listen.gateIdx=-1;listen.gateAhead=false;listen.heldFirst=null;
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
  rec.continuous=!isIOSLike();
  rec.interimResults=true;rec.maxAlternatives=5;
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
      var r=ev.results[i],txt=bestTranscript(r,listen.expected,listen.ptr);
      if(r.isFinal){
        var tokens=arTokens(txt);
        /* Drop words already judged from a committed interim, wherever
           they sit in the final. A word the recogniser revised stays
           and is judged — so a corrected re-read can clear a mistake
           instead of being swallowed as a duplicate. */
        if(listen.dedupe.length){
          var pool=tokens.slice();
          listen.dedupe.forEach(function(d){
            for(var k=0;k<Math.min(pool.length,listen.dedupe.length+2);k++){
              if(matchWord(pool[k],d)){pool.splice(k,1);break}
            }
          });
          tokens=pool;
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
    commitInterim(true); /* judge any words Safari never marked final */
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
  listen.gateIdx=-1;listen.heldFirst=null;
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
  listen.gateIdx=-1;listen.gateAhead=false;listen.heldFirst=null;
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
    case "menu-open": openDrawer(); break;
    case "menu-close": closeDrawer(); break;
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
      else{stopSpeak();startListening()}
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
      if(tarjuma.active)tarjumaTogglePause();
      else if(!audio.src&&playingGlobal!=null)playGlobal(playingGlobal);
      else if(audio.paused){stopListening();audio.play();
        if(state.view==="reader"&&!autoOn)startAutoScroll(0)}
      else audio.pause();
      break;
    case "p-prev": if(tarjuma.active)tarjumaMove(-1); else if(qPos>0){qPos--;playGlobal(queue[qPos])} else toast("This is the first Ayah"); break;
    case "p-next": if(tarjuma.active)tarjumaMove(1); else if(qPos<queue.length-1){qPos++;playGlobal(queue[qPos])} else toast("This is the last Ayah"); break;
    case "p-close": stopSpeak(); audio.pause(); $("#player").classList.remove("show"); playingGlobal=null; highlightPlaying(false); break;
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
    case "learn-open-parah": openLearn("parah",+el.dataset.n); break;
    case "learn-open-surah": openLearn("surah",+el.dataset.n); break;
    case "learn-play": stopSpeak(); learnPlayToggle(g); break;
    case "learn-start": if(learn.active)learnStopSession(); else{stopSpeak();learnStartSession()} break;
    case "learn-replay": learnReplay(); break;
    case "learn-done": learnJudge(); break;
    case "learn-prev": learnMove(-1); break;
    case "learn-next": learnMove(1); break;
    case "learn-load-more": learn.limit+=120; render(); break;
    case "qa-cat": qaState.cat=+el.dataset.c; render(); break;
    case "hadith-cat": stopSpeak(); hadithState.cat=+el.dataset.c; hadithState.open=-1; render(); break;
    case "hadith-open": stopSpeak(); hadithState.open=+el.dataset.p; render(); scrollToOpen("hadithOpenCard"); break;
    case "hadith-prev": stopSpeak(); if(hadithState.open>0)hadithState.open--; render(); scrollToOpen("hadithOpenCard"); break;
    case "hadith-next": stopSpeak(); if(hadithState.open<hadithFiltered().length-1)hadithState.open++; render(); scrollToOpen("hadithOpenCard"); break;
    case "hadith-close": stopSpeak(); hadithState.open=-1; render(); break;
    case "enc-lang": stopSpeak(); enc.lang=el.dataset.lang; enc.cats=null; enc.error="";
      if(enc.screen==="one"&&enc.oneId)encOpenOne(enc.oneId);
      else if(enc.screen==="list"){enc.list=[];encLoadList(1)}
      else encLoadCats();
      break;
    case "qasas-open": stopSpeak(); qasasOpenId=el.dataset.id; render(); window.scrollTo({top:0}); break;
    case "qasas-back": stopSpeak(); qasasOpenId=null; render(); window.scrollTo({top:0}); break;
    case "enc-cat": stopSpeak(); encOpenCat(el.dataset.id,el.dataset.title); break;
    case "enc-open": stopSpeak(); encOpenOne(el.dataset.id); break;
    case "enc-more": encLoadList(enc.page+1); break;
    case "enc-back-cats": stopSpeak(); enc.screen="cats"; enc.error=""; render(); window.scrollTo({top:0}); break;
    case "enc-back-list": stopSpeak(); enc.screen="list"; enc.error=""; render(); window.scrollTo({top:0}); break;
    case "enc-retry":
      if(enc.screen==="one"&&enc.oneId)encOpenOne(enc.oneId);
      else if(enc.screen==="list"){enc.list=[];encLoadList(1)}
      else encLoadCats();
      break;
    case "speak-enc": if(enc.one)speakArabic(enc.one.hadeeth_ar||"","enc-"+enc.one.id); break;
    case "copy-enc": if(enc.one){var eh=enc.one;
      copyText((eh.hadeeth_ar||"")+"\n\n"+(eh.hadeeth||"")+
        (eh.explanation?"\n\n"+encL().expl+": "+eh.explanation:"")+
        "\n— "+(eh.attribution||"")+"\nSource: HadeethEnc.com",encL().copy);} break;
    case "tarjuma-menu":
      if(tarjuma.active){stopTarjumaMode();toast("Play Tarjuma stopped")}
      else{
        tarjuma.menuOpen=!tarjuma.menuOpen;
        var tm=document.getElementById("tarjumaMenu");
        if(tm)tm.hidden=!tarjuma.menuOpen;
      }
      break;
    case "tarjuma-start": startTarjumaMode(el.dataset.lang); break;
    case "tarjuma-ayah": playTarjumaSingle(g); break;
    case "voice-notice-close": hideVoiceNotice(); break;
    case "voice-picker": openVoicePicker(); break;
    case "voice-picker-close": closeVoicePicker(); break;
    case "voice-pick": pickVoice(el.dataset.lang,el.dataset.uri||""); break;
    case "speak-hadith": speakArabic(HADITH[+el.dataset.i][2],"hadith-"+el.dataset.i); break;
    case "copy-hadith": {var hh=HADITH[+el.dataset.i];
      copyText(hh[2]+"\n\nترجمہ: "+hh[3]+"\n— "+hh[4],"Hadith copied"); break}
    case "test-start": testState.phase="range"; render(); window.scrollTo({top:0}); break;
    case "test-back": testState.phase="intro"; testState.qs=[]; testState.picks={}; render(); window.scrollTo({top:0}); break;
    case "test-range": startTestRange(+el.dataset.s,+el.dataset.e); break;
    case "test-again": if(testState.range)startTestRange(testState.range[0],testState.range[1]); break;
    case "test-pick": {
      var qi=+el.dataset.q, oi=+el.dataset.o;
      testState.picks[qi]=testState.qs[qi].options[oi];
      el.closest(".test-q").querySelectorAll(".test-opt").forEach(function(b){
        var on=b===el;
        b.classList.toggle("picked",on);
        b.setAttribute("aria-pressed",on?"true":"false");
      });
      var prog=$("#testProgress"), fill=$("#testProgFill");
      if(prog)prog.textContent=testAnswered()+" / "+testState.qs.length+" answered · 100 marks";
      if(fill)fill.style.width=(testState.qs.length?testAnswered()/testState.qs.length*100:0)+"%";
      break;
    }
    case "test-submit": {
      var left=testState.qs.length-testAnswered();
      testState.phase="result"; render(); window.scrollTo({top:0});
      if(left>0)toast(left+" question"+(left===1?" was":"s were")+" left unanswered — counted as wrong");
      break;
    }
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

/* ================= موسوعہ حدیث — Hadith Encyclopedia =================
   Thousands of authentic hadiths with translation and a simple
   explanation, loaded LIVE from the HadeethEnc.com API
   (https://hadeethenc.com/api/v1) — nothing of theirs is stored in
   this app or its repository. Used with the kind permission of
   IslamHouse / HadeethEnc.com: every text is shown complete and
   unchanged, always credited "Source: HadeethEnc.com", and free
   for every reader. Languages: Urdu, Hindi, English. */
var ENC_API="https://hadeethenc.com/api/v1";
var enc={lang:"ur",screen:"cats",cats:null,catId:null,catTitle:"",
  list:[],page:1,lastPage:1,loading:false,error:"",one:null,oneId:null,
  cache:{}};
var ENC_LABELS={
 ur:{title:"موسوعہ حدیث",sub:"موضوع منتخب کریں، پھر حدیث کھولیں — عربی متن، اردو ترجمہ اور آسان شرح کے ساتھ۔",
     loading:"لوڈ ہو رہا ہے…",hadiths:"احادیث",expl:"شرح",hints:"فوائد",grade:"درجہ",ref:"حوالہ",
     more:"مزید احادیث دکھائیں",back:"← تمام موضوعات",backList:"← فہرست پر واپس",
     err:"مواد لوڈ نہیں ہو سکا۔ انٹرنیٹ چیک کر کے دوبارہ کوشش کریں۔",retry:"دوبارہ کوشش کریں",
     copy:"حدیث نقل ہو گئی",words:"مشکل الفاظ کے معنی"},
 hi:{title:"हदीस विश्वकोश",sub:"विषय चुनें, फिर हदीस खोलें — अरबी पाठ, हिन्दी अनुवाद और सरल व्याख्या के साथ।",
     loading:"लोड हो रहा है…",hadiths:"हदीसें",expl:"व्याख्या",hints:"लाभ",grade:"दर्जा",ref:"संदर्भ",
     more:"और हदीसें दिखाएँ",back:"← सभी विषय",backList:"← सूची पर वापस",
     err:"सामग्री लोड नहीं हो सकी। इंटरनेट जाँचकर फिर कोशिश करें।",retry:"फिर कोशिश करें",
     copy:"हदीस कॉपी हो गई",words:"कठिन शब्दों के अर्थ"},
 en:{title:"Hadith Encyclopedia",sub:"Pick a topic, then open a hadith — Arabic text, English translation and a simple explanation.",
     loading:"Loading…",hadiths:"Hadiths",expl:"Explanation",hints:"Benefits",grade:"Grade",ref:"Reference",
     more:"Show more hadiths",back:"← All topics",backList:"← Back to list",
     err:"The content could not be loaded. Check your internet and try again.",retry:"Try again",
     copy:"Hadith copied",words:"Word meanings"}
};
function encL(){return ENC_LABELS[enc.lang]}
function encDir(){return enc.lang==="ur"?' dir="rtl"':""}
function encFontCls(){return enc.lang==="ur"?"hd-ur":(enc.lang==="hi"?"enc-hi":"enc-en")}
function encFetch(path){
  if(enc.cache[path])return Promise.resolve(enc.cache[path]);
  return fetch(ENC_API+path).then(function(r){
    if(!r.ok)throw new Error("HTTP "+r.status);
    return r.json();
  }).then(function(d){enc.cache[path]=d;return d});
}
function encLoadCats(){
  enc.loading=true;enc.error="";render();
  encFetch("/categories/roots/?language="+enc.lang).then(function(d){
    enc.cats=d;enc.loading=false;if(state.view==="encyclopedia")render();
  }).catch(function(){enc.loading=false;enc.error="cats";if(state.view==="encyclopedia")render()});
}
function encOpenCat(id,title){
  enc.screen="list";enc.catId=id;enc.catTitle=title;enc.list=[];enc.page=1;enc.lastPage=1;
  encLoadList(1);window.scrollTo({top:0});
}
function encLoadList(page){
  enc.loading=true;enc.error="";render();
  encFetch("/hadeeths/list/?language="+enc.lang+"&category_id="+enc.catId+
    "&page="+page+"&per_page=20").then(function(d){
    enc.list=enc.list.concat(d.data||[]);
    enc.page=page;
    enc.lastPage=(d.meta&&d.meta.last_page)||page;
    enc.loading=false;if(state.view==="encyclopedia")render();
  }).catch(function(){enc.loading=false;enc.error="list";if(state.view==="encyclopedia")render()});
}
function encOpenOne(id){
  enc.screen="one";enc.oneId=id;enc.one=null;enc.loading=true;enc.error="";
  render();window.scrollTo({top:0});
  encFetch("/hadeeths/one?language="+enc.lang+"&id="+id).then(function(d){
    enc.one=d;enc.loading=false;if(state.view==="encyclopedia")render();
  }).catch(function(){enc.loading=false;enc.error="one";if(state.view==="encyclopedia")render()});
}
function encSourceHTML(){
  return '<p class="enc-source">Source: <a href="https://hadeethenc.com/'+enc.lang+
    '/home" target="_blank" rel="noopener">HadeethEnc.com</a> — Encyclopedia of Translated Prophetic Hadiths</p>';
}
function encLangBarHTML(){
  var langs=[["ur","اردو"],["hi","हिन्दी"],["en","English"]];
  return '<div class="seg enc-langs" role="group" aria-label="Hadith language">'+
    langs.map(function(l){
      return '<button data-action="enc-lang" data-lang="'+l[0]+'" class="'+
        (enc.lang===l[0]?"on":"")+'" lang="'+l[0]+'">'+l[1]+'</button>';
    }).join("")+'</div>';
}
function encErrorHTML(){
  var L=encL();
  return '<div class="card empty" style="margin-top:22px"><div class="e-ar">۞</div>'+
    '<span'+encDir()+' lang="'+enc.lang+'">'+esc(L.err)+'</span><br>'+
    '<button class="btn primary" data-action="enc-retry" style="margin-top:14px">'+esc(L.retry)+'</button></div>';
}
function encLoadingHTML(){
  return '<div class="loader" style="padding:60px 0"><div class="l-ar">الحديث</div><p>'+
    esc(encL().loading)+'</p></div>';
}

/* ================= Qasas-ul-Anbiya (Stories of the Prophets) =================
   Text complete and unchanged, stored offline with permission.
   Source: IslamHouse.com — every story/book shows its title, author/website
   and "Source: IslamHouse.com" with the link of its page. */
var qasasOpenId=null;
function qasasItems(){return window.QASAS_DATA||[]}
function qasasDir(it){return it.lang==="ur"?' dir="rtl"':''}
function qasasFontCls(it){return it.lang==="ur"?"qasas-ur":(it.lang==="hi"?"qasas-hi":"qasas-en")}
function qasasSourceHTML(it){
  return '<p class="enc-source qasas-source">'+esc(it.title)+
    (it.author?' · '+esc(it.author):'')+
    '<br>Source: <a href="'+esc(it.url)+'" target="_blank" rel="noopener">IslamHouse.com</a> · '+
    '<a href="'+esc(it.url)+'" target="_blank" rel="noopener">'+esc(it.url)+'</a></p>';
}
function storiesHTML(){
  var items=qasasItems();
  var head='<div class="wrap"><section class="qa-head" style="margin-top:34px">'+
    '<div class="sec-head"><div><h2>Qasas-ul-Anbiya <span class="ur" lang="ur" dir="rtl">قصص الانبیاء</span></h2>'+
    '<p>Stories of the Prophets (peace be upon them) and the Seerah — English, Urdu and Hindi. '+
    'Source: IslamHouse.com</p></div></div>';
  if(!items.length)return head+'<p class="enc-source">Stories are loading…</p></section></div>'+footerHTML();
  var open=null;
  for(var i=0;i<items.length;i++)if(items[i].id===qasasOpenId)open=items[i];
  if(open&&open.kind==="story"){
    return head+'<button class="btn" data-action="qasas-back">← All Stories</button>'+
      '<article class="hd-card hd-open enc-one qasas-one">'+
      '<h3 class="enc-one-title" lang="'+open.lang+'"'+qasasDir(open)+'>'+esc(open.title)+'</h3>'+
      (open.desc?'<p class="qasas-desc" lang="'+open.lang+'"'+qasasDir(open)+'>'+esc(open.desc)+'</p>':'')+
      '<div class="qasas-body '+qasasFontCls(open)+'" lang="'+open.lang+'"'+qasasDir(open)+'>'+open.html+'</div>'+
      qasasSourceHTML(open)+
      '<p class="qasas-pdf"><a class="btn" href="'+esc(open.pdf)+'" target="_blank" rel="noopener">Original PDF · IslamHouse.com</a></p>'+
      '</article></section></div>'+footerHTML();
  }
  function card(it){
    var tag=it.lang==="en"?"English":(it.lang==="ur"?"اردو":"हिन्दी");
    var inner='<span class="qa-cat-tag">'+tag+'</span>'+
      '<h3 class="qasas-card-title '+qasasFontCls(it)+'" lang="'+it.lang+'"'+qasasDir(it)+'>'+esc(it.title)+'</h3>'+
      (it.desc?'<p class="qasas-desc" lang="'+it.lang+'"'+qasasDir(it)+'>'+esc(it.desc)+'</p>':'')+
      '<p class="qasas-author">'+esc(it.author||"")+'</p>'+
      '<p class="enc-source qasas-source">Source: IslamHouse.com</p>';
    if(it.kind==="story")
      return '<button class="card qasas-card" data-action="qasas-open" data-id="'+it.id+'">'+inner+
        '<span class="btn primary qasas-read">Read Story</span></button>';
    return '<div class="card qasas-card">'+inner+
      '<p class="qasas-pdf"><a class="btn primary" href="'+esc(it.pdf)+'" target="_blank" rel="noopener">Read Book (PDF'+(it.size?' · '+esc(it.size):'')+')</a> '+
      '<a class="btn" href="'+esc(it.url)+'" target="_blank" rel="noopener">IslamHouse Page</a></p></div>';
  }
  var en=items.filter(function(x){return x.lang==="en"});
  var ur=items.filter(function(x){return x.lang==="ur"});
  var hi=items.filter(function(x){return x.lang==="hi"});
  var body='<h3 class="enc-cat-title" lang="en">English — Stories &amp; Seerah</h3>'+
    '<div class="qasas-grid">'+en.map(card).join("")+'</div>'+
    '<h3 class="enc-cat-title" lang="ur" dir="rtl">اردو — قصص الانبیاء و سیرت</h3>'+
    '<div class="qasas-grid">'+ur.map(card).join("")+'</div>'+
    '<h3 class="enc-cat-title" lang="hi">हिन्दी — संक्षिप्त जीवनी</h3>'+
    '<div class="qasas-grid">'+hi.map(card).join("")+'</div>';
  return head+body+'</section></div>'+footerHTML();
}
function encyclopediaHTML(){
  var L=encL();
  var head='<div class="wrap"><section class="qa-head" style="margin-top:34px">'+
    '<div class="sec-head"><div><h2><span'+(enc.lang==="ur"?' class="ur" lang="ur" dir="rtl"':' lang="'+enc.lang+'"')+'>'+
    esc(L.title)+'</span></h2>'+
    '<p><span'+encDir()+' lang="'+enc.lang+'">'+esc(L.sub)+'</span></p></div>'+
    encLangBarHTML()+'</div>';
  var body="";
  if(enc.screen==="cats"){
    if(enc.error==="cats")body=encErrorHTML();
    else if(!enc.cats){if(!enc.loading)setTimeout(encLoadCats,0);body=encLoadingHTML()}
    else body='<div class="parah-grid enc-cats">'+enc.cats.map(function(c){
      return '<button class="parah-card enc-cat" data-action="enc-cat" data-id="'+c.id+
        '" data-title="'+esc(c.title)+'">'+
        '<span class="p-num">'+I.hadith+'</span>'+
        '<div class="p-name"'+encDir()+' lang="'+enc.lang+'">'+esc(c.title)+'</div>'+
        '<div class="p-meta">'+c.hadeeths_count+' '+esc(L.hadiths)+'</div></button>';
    }).join("")+'</div>';
  }else if(enc.screen==="list"){
    body='<button class="btn" data-action="enc-back-cats">'+esc(L.back)+'</button>'+
      '<h3 class="enc-cat-title"'+encDir()+' lang="'+enc.lang+'">'+esc(enc.catTitle)+'</h3>';
    if(enc.error==="list"&&!enc.list.length)body+=encErrorHTML();
    else{
      body+='<div class="enc-list">'+enc.list.map(function(h){
        return '<button class="result enc-item" data-action="enc-open" data-id="'+h.id+'">'+
          '<span class="enc-item-title"'+encDir()+' lang="'+enc.lang+'">'+esc(h.title)+'</span></button>';
      }).join("")+'</div>';
      if(enc.loading)body+=encLoadingHTML();
      else if(enc.page<enc.lastPage)
        body+='<button class="btn primary load-more" data-action="enc-more">'+esc(L.more)+'</button>';
    }
  }else if(enc.screen==="one"){
    body='<button class="btn" data-action="enc-back-list">'+esc(L.backList)+'</button>';
    if(enc.error==="one")body+=encErrorHTML();
    else if(!enc.one||enc.loading)body+=encLoadingHTML();
    else{
      var h=enc.one, cls=encFontCls();
      body+='<article class="hd-card hd-open enc-one">'+
        '<div class="qa-top"><span class="qa-cat-tag"'+encDir()+' lang="'+enc.lang+'">'+esc(enc.catTitle)+'</span>'+
        '<span class="hd-tools">'+voiceBtnHTML("speak-enc",0,"enc-"+h.id)+
        '<button class="icon-btn" data-action="copy-enc" aria-label="Copy this Hadith" title="Copy">'+I.copy+'</button></span></div>'+
        '<h3 class="enc-one-title"'+encDir()+' lang="'+enc.lang+'">'+esc(h.title)+'</h3>'+
        '<p class="hd-ar" lang="ar" dir="rtl">'+esc(h.hadeeth_ar||"")+'</p>'+
        '<p class="'+cls+'" lang="'+enc.lang+'"'+encDir()+'>'+esc(h.hadeeth||"")+'</p>';
      if(h.explanation)
        body+='<div class="enc-sec"><h4'+encDir()+' lang="'+enc.lang+'">'+esc(L.expl)+'</h4>'+
          '<p class="'+cls+'" lang="'+enc.lang+'"'+encDir()+'>'+esc(h.explanation)+'</p></div>';
      if(h.hints&&h.hints.length)
        body+='<div class="enc-sec"><h4'+encDir()+' lang="'+enc.lang+'">'+esc(L.hints)+'</h4>'+
          '<ul class="enc-hints '+cls+'" lang="'+enc.lang+'"'+encDir()+'>'+
          h.hints.map(function(x){return '<li>'+esc(String(x).trim())+'</li>'}).join("")+'</ul></div>';
      if(h.words_meanings_ar&&h.words_meanings_ar.length)
        body+='<div class="enc-sec"><h4 lang="ar" dir="rtl">معاني الكلمات</h4>'+
          h.words_meanings_ar.map(function(w){
            return '<p class="enc-word" lang="ar" dir="rtl"><b>'+esc(w.word||"")+'</b> — '+esc(w.meaning||"")+'</p>';
          }).join("")+'</div>';
      body+='<div class="enc-meta">'+
        (h.attribution?'<span class="hd-ref" lang="'+enc.lang+'"'+encDir()+'>'+esc(L.ref)+': '+esc(h.attribution)+'</span>':"")+
        (h.grade?'<span class="hd-ref" lang="'+enc.lang+'"'+encDir()+'>'+esc(L.grade)+': '+esc(h.grade)+'</span>':"")+
        '</div>'+encSourceHTML()+'</article>';
    }
  }
  return head+body+encSourceHTML()+'</section>'+footerHTML()+'</div>';
}
