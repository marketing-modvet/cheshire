(function(){
'use strict';
var HASVID=['01','03','04','05','06','07','08','09','10','11','12'];
var D={bards:[],venues:[],districts:[],rules:null,acts:null,fest:null};
var DIST_COL={'Арканум':['#5b2fb0','#1f1450'],'Лазурные Террасы':['#2a74c8','#10305f'],'Сердце':['#b8872a','#4a2f10'],'Меднодым':['#b35a2a','#3a1c10'],'Торговое Кольцо':['#2f8f6a','#0f3a2c'],'Застенье':['#6b6470','#26222b']};
var IC={
music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
mic:'<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><path d="M12 19v3"/>',
door:'<path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" x2="3" y1="12" y2="12"/>',
bird:'<path d="M16 7h.01"/><path d="M3.4 18H12a8 8 0 0 0 8-8V7a4 4 0 0 0-7.28-2.3L2 20"/><path d="m20 7 2 .5-2 .5"/><path d="M10 18v3"/><path d="M14 17.75V21"/><path d="M7 18a6 6 0 0 0 3.84-10.61"/>',
scale:'<path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/>',
heart:'<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
sparkles:'<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/><path d="M5 17l.6 1.4L7 19l-1.4.6L5 21l-.6-1.4L3 19l1.4-.6z"/>',
utensils:'<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>',
chef:'<path d="M17 21a1 1 0 0 0 1-1v-5.35c0-.457.316-.844.727-1.041a4 4 0 0 0-2.134-7.589 5 5 0 0 0-9.186 0 4 4 0 0 0-2.134 7.588c.411.198.727.585.727 1.041V20a1 1 0 0 0 1 1Z"/><path d="M6 17h12"/>',
stall:'<path d="M3 9l1-5h16l1 5"/><path d="M4 9v11h16V9"/><path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0"/><path d="M9 20v-5h6v5"/>',
beer:'<path d="M17 11h1a3 3 0 0 1 0 6h-1"/><path d="M9 12v6"/><path d="M13 12v6"/><path d="M14 7.5c-1 0-1.44.5-3 .5s-2-.5-3-.5-1.72.5-2.5.5a2.5 2.5 0 0 1 0-5c.78 0 1.57.5 2.5.5S9.44 2 11 2s2 1.5 3 1.5 1.72-.5 2.5-.5a2.5 2.5 0 0 1 0 5c-.78 0-1.5-.5-2.5-.5Z"/><path d="M5 8v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8"/>',
flask:'<path d="M10 2v7.527a2 2 0 0 1-.211.896L4.72 20.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45l-5.069-10.127A2 2 0 0 1 14 9.527V2"/><path d="M8.5 2h7"/><path d="M7 16h10"/>',
gear:'<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="7"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"/>',
cap:'<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/><path d="M22 10v6"/>',
swords:'<polyline points="14.5 17.5 3 6 3 3 6 3 17.5 14.5"/><line x1="13" x2="19" y1="19" y2="13"/><line x1="16" x2="20" y1="16" y2="20"/><line x1="19" x2="21" y1="21" y2="19"/><polyline points="14.5 6.5 18 3 21 3 21 6 17.5 9.5"/><line x1="5" x2="9" y1="14" y2="18"/><line x1="7" x2="4" y1="17" y2="20"/><line x1="3" x2="5" y1="19" y2="21"/>',
shirt:'<path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"/>',
gavel:'<path d="m14 13-8.5 8.5a2.12 2.12 0 0 1-3-3L11 10"/><path d="m16 16 6-6"/><path d="m8 8 6-6"/><path d="m9 7 8 8"/><path d="m21 11-8-8"/>',
sword:'<path d="M14.5 17.5 3 6V3h3l11.5 11.5"/><path d="M13 19l6-6"/><path d="m16 16 4 4"/><path d="m19 21 2-2"/>',
coins:'<circle cx="8" cy="8" r="6"/><path d="M18.09 10.37A6 6 0 1 1 10.34 18"/><path d="M7 6h1v4"/><path d="m16.71 13.88.7.71-2.82 2.82"/>',
lute:'<circle cx="8.5" cy="15.5" r="5.5"/><path d="m12.5 11.5 8-8"/><path d="m17.5 2.5 4 4"/><circle cx="8.5" cy="15.5" r="1.2"/>',
trophy:'<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>',
dice:'<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="8" cy="8" r="1" fill="currentColor"/><circle cx="16" cy="8" r="1" fill="currentColor"/><circle cx="12" cy="12" r="1" fill="currentColor"/><circle cx="8" cy="16" r="1" fill="currentColor"/><circle cx="16" cy="16" r="1" fill="currentColor"/>',
scroll:'<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M9 13h6M9 17h6"/>',
building:'<path d="M3 21h18"/><path d="M5 21V9l7-5 7 5v12"/><path d="M9 21v-6h6v6"/><path d="M12 9v.01"/>',
bed:'<path d="M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8"/><path d="M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4"/><path d="M12 4v6"/><path d="M2 18h20"/>',
tent:'<path d="M3.5 21 14 3"/><path d="M20.5 21 10 3"/><path d="M15.5 21 12 15l-3.5 6"/><path d="M2 21h20"/>',
users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
user:'<circle cx="12" cy="8" r="4"/><path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1"/>',
star:'<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
hourglass:'<path d="M5 22h14M5 2h14M17 22v-4.17a2 2 0 0 0-.59-1.42L12 12l-4.41 4.41A2 2 0 0 0 7 17.83V22M7 2v4.17a2 2 0 0 0 .59 1.42L12 12l4.41-4.41A2 2 0 0 0 17 6.17V2"/>',
gem:'<path d="M6 3h12l4 6-10 13L2 9Z"/><path d="M11 3 8 9l4 13 4-13-3-6"/><path d="M2 9h20"/>',
medal:'<path d="M7.21 15 2.66 7.14a2 2 0 0 1 .13-2.2L4.4 2.8A2 2 0 0 1 6 2h12a2 2 0 0 1 1.6.8l1.6 2.14a2 2 0 0 1 .14 2.2L16.79 15"/><path d="M11 12 5.12 2.2"/><path d="m13 12 5.88-9.8"/><path d="M8 7h8"/><circle cx="12" cy="17" r="5"/>',
ban:'<circle cx="12" cy="12" r="10"/><path d="m4.9 4.9 14.2 14.2"/>',
play:'<circle cx="12" cy="12" r="10"/><polygon points="10 8 16 12 10 16 10 8" fill="currentColor"/>',
team:'<circle cx="12" cy="8" r="3.5"/><circle cx="5" cy="10" r="2.5"/><circle cx="19" cy="10" r="2.5"/><path d="M6 20v-1.5a6 6 0 0 1 12 0V20"/><path d="M1.5 19v-1a3.5 3.5 0 0 1 3.5-3.5"/><path d="M22.5 19v-1a3.5 3.5 0 0 0-3.5-3.5"/>',
wallet:'<path d="M19 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0 0 4h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5"/><circle cx="16.5" cy="14" r="1.2" fill="currentColor"/>',
handshake:'<path d="m11 17 2 2a1 1 0 1 0 3-3"/><path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.9-3.9a3 3 0 0 0-4.2 0l-.9.9a1.8 1.8 0 0 1-2.5 0L7 8"/><path d="m21 3 1 11h-2"/><path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3"/><path d="M3 4h8"/>',
bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
cross:'<path d="M12 2v20M5 8h14"/>',
};
function ic(n,cls){return '<svg class="ic'+(cls?' '+cls:'')+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(IC[n]||'')+'</svg>'}
var $=function(s,r){return (r||document).querySelector(s)};
var view=$('#view');
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function fmt(n){return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'\u00a0')}
function dur(s){s=Math.round(s);return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')}
function load(u){var d=window.FESTIVAL_DATA; if(d&&d[u])return Promise.resolve(d[u]); return fetch(u).then(function(r){return r.json()})}

/* ---------- player ---------- */
var P={list:[],i:-1,audio:$('#audio')};
function setQueue(list,i){P.list=list;play(i)}
function play(i){
  var t=P.list[i]; if(!t)return; P.i=i;
  P.audio.src=t.file; P.audio.play().catch(function(){});
  $('#player').hidden=false; $('#p-title').textContent=t.title; $('#p-bard').textContent=t.bard;
  markPlaying();
}
function markPlaying(){
  var cur=P.list[P.i]; document.querySelectorAll('.track').forEach(function(el){
    var on=cur&&el.dataset.file===cur.file&&!P.audio.paused; el.classList.toggle('playing',!!on);
    var pl=el.querySelector('.pl'); if(pl)pl.textContent=on?'❚❚':'▶';
  });
  $('#p-play').textContent=P.audio.paused?'▶':'❚❚';
}
P.audio.addEventListener('play',markPlaying);P.audio.addEventListener('pause',markPlaying);
P.audio.addEventListener('ended',function(){ if(P.i<P.list.length-1)play(P.i+1); else markPlaying(); });
P.audio.addEventListener('loadedmetadata',function(){$('#p-dur').textContent=dur(P.audio.duration)});
P.audio.addEventListener('timeupdate',function(){
  if(P.audio.duration){$('#p-seek').value=Math.round(P.audio.currentTime/P.audio.duration*1000)}
  $('#p-cur').textContent=dur(P.audio.currentTime);
});
/* volume */
var VK='festival-volume', VOL={v:0.8,m:false};
try{var sv=JSON.parse(localStorage.getItem(VK)||'null'); if(sv&&typeof sv.v==='number'){VOL.v=Math.min(1,Math.max(0,sv.v)); VOL.m=!!sv.m}}catch(e){}
function volIcon(){
  var lvl=(VOL.m||VOL.v===0)?0:(VOL.v<0.4?1:2);
  var w='<path d="M11 5 6 9H2v6h4l5 4V5z"/>';
  var x=lvl===0?'<line x1="23" x2="17" y1="9" y2="15"/><line x1="17" x2="23" y1="9" y2="15"/>':(lvl===1?'<path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>':'<path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>');
  return '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+w+x+'</svg>';
}
function applyVol(save){
  P.audio.volume=VOL.v; P.audio.muted=VOL.m;
  var s=$('#p-volume'); s.value=Math.round(VOL.v*100); s.style.setProperty('--vp',(VOL.m?0:VOL.v*100)+'%');
  var b=$('#p-mute'); b.innerHTML=volIcon(); b.setAttribute('aria-label',VOL.m?'Включить звук':'Выключить звук');
  if(save){try{localStorage.setItem(VK,JSON.stringify(VOL))}catch(e){}}
}
$('#p-volume').addEventListener('input',function(e){VOL.v=e.target.value/100; VOL.m=VOL.v===0; applyVol(true)});
$('#p-mute').addEventListener('click',function(){ if(VOL.m||VOL.v===0){VOL.m=false; if(VOL.v===0)VOL.v=0.5}else VOL.m=true; applyVol(true)});
applyVol(false);
$('#p-seek').addEventListener('input',function(e){ if(P.audio.duration)P.audio.currentTime=P.audio.duration*e.target.value/1000 });
$('#p-play').addEventListener('click',function(){ if(P.audio.paused)P.audio.play(); else P.audio.pause() });
$('#p-next').addEventListener('click',function(){ if(P.i<P.list.length-1)play(P.i+1) });
$('#p-prev').addEventListener('click',function(){ if(P.audio.currentTime>3)P.audio.currentTime=0; else if(P.i>0)play(P.i-1) });
$('#p-close').addEventListener('click',function(){ P.audio.pause(); $('#player').hidden=true; markPlaying() });
view.addEventListener('click',function(e){
  var t=e.target.closest('.track'); if(!t)return;
  var q=t.closest('[data-queue]'); var idx=[].indexOf.call(q.querySelectorAll('.track'),t);
  var list=[].map.call(q.querySelectorAll('.track'),function(el){return {file:el.dataset.file,title:el.dataset.title,bard:el.dataset.bard}});
  if(P.list[P.i]&&P.list[P.i].file===t.dataset.file){ if(P.audio.paused)P.audio.play(); else P.audio.pause(); return; }
  setQueue(list,idx);
});
function trackHtml(s,b,i){
  return '<div class="track" data-file="'+esc(s.file)+'" data-title="'+esc(s.title)+'" data-bard="'+esc(b.name)+'"><span class="pl">▶</span><span class="tt"><b>'+esc(s.title)+'</b><span>'+esc(b.name)+'</span></span><span class="dur">'+dur(s.duration)+'</span></div>';
}

/* ---------- helpers ---------- */
function bardNo(b){return b.id.slice(0,2)}
function venueImg(v){
  var c=DIST_COL[v.district]||['#4a3a8a','#1a1240'];
  return '<div class="vimg" style="background:linear-gradient(135deg,'+c[0]+','+c[1]+')"><span class="num">'+String(v.id).padStart(2,'0')+'</span><img src="'+esc(v.image)+'" alt="'+esc(v.name)+'" onerror="this.remove()"><span class="ph-t">'+esc(v.name)+'<span class="ph-s">'+esc(v.district)+'</span></span></div>';
}
function rentTxt(v){return v.rent?fmt(v.rent)+' GP / сутки':'по запросу'}
function vcard(v){
  return '<a class="vcard" href="#/venues/'+v.id+'">'+venueImg(v)+'<div class="body"><h3>'+esc(v.name)+'</h3><span class="kicker">'+esc(v.district)+'</span><p style="color:var(--muted);font-size:.88rem;margin:.4rem 0 0">'+esc(v.type)+'</p><div class="vstats"><span class="vs"><b>'+fmt(v.capacity)+'</b> зрителей</span><span class="vs '+(v.beds?'':'fade')+'"><b>'+v.beds+'</b> мест</span>'+(v.base?'<span class="vs"><b>✓</b> база</span>':'')+'<span class="vs stg '+v.stage+'">'+(v.stage==='big'?'большая сцена':'малая сцена')+'</span>'+'</div>'+(v.rent?'<div class="rent"><span>Аренда за сутки</span><b>'+fmt(v.rent)+' GP</b></div>':'')+'</div></a>';
}

/* ---------- views ---------- */
function home(){
  var bases=D.venues.filter(function(v){return v.base}).length;
  var cap=D.venues.reduce(function(a,v){return a+v.capacity},0), beds=D.venues.reduce(function(a,v){return a+v.beds},0);
  return '<section class="hero"><div><span class="kicker">Фестиваль бардов</span><h1>Двенадцать Струн Лорисанны</h1><p class="lead">Двенадцать исполнителей. Шесть районов великого города. Двадцать площадок от подземного погреба до площади на четыре с половиной тысячи зрителей. Здесь собрано всё, что нужно участникам и их командам.</p></div>'+
  '<div class="stats"><div class="stat"><b>'+D.bards.length+'</b><span>конкурсных заявок</span></div><div class="stat"><b>'+D.bards.reduce(function(a,x){return a+x.people.length},0)+'</b><span>именных участника</span></div><div class="stat"><b>'+D.venues.length+'</b><span>площадок</span></div><div class="stat"><b>'+bases+'</b><span>баз для команд</span></div><div class="stat"><b>'+fmt(cap)+'</b><span>мест для зрителей</span></div><div class="stat"><b>'+beds+'</b><span>спальных мест</span></div><div class="stat"><b>1 000 000+</b><span>GP призовой фонд</span></div><div class="stat"><b>1–7</b><span>декабря · первый тур</span></div></div></section>'+
  '<h2 class="homeh">Фестиваль</h2><div class="tiles">'+
  tile('#/bards','users','Участники','Двенадцать заявок: портреты, плакаты, история и бюджет каждого исполнителя.')+
  tile('#/songs','music','Песни','Все песни фестиваля в одном плейлисте.')+
  tile('#/venues','building','Площадки','Двадцать мест выступлений в шести районах.')+
  tile('#/schedule','mic','Расписание','Сетка выступлений первого тура: кто и где выступает 1–7 декабря.')+
  tile('#/rules','scroll','Правила','Регламент турнира, жюри, голосование и квалификация.')+
  tile('#/prizes','trophy','Призы','Призовой фонд более 1 000 000 GP и награды первого тура.')+
  tile('#/odds','dice','Ставки','Стартовые котировки на победителя «Двенадцати Струн».')+
  tile('#/activities','tent','Активности','Фестиваль деликатесов, турниры, ярмарки, аукцион и календарь декабря.')+'</div>'+
  '<h2 class="homeh">Для команды Ариокси</h2><div class="tiles">'+
  tile('#/performances','star','Выступления','Площадки Ариокси, оценки судей и баллы районов.')+
  tile('#/team','heart','Команда','Должности и люди команды: фото, назначения, перетаскивание.')+
  tile('#/budget','coins','Бюджет','Приход от спонсоров, расходы, проживание и баланс.')+
  tile('#/sponsors','handshake','Спонсоры','Титульный, большие и малые спонсоры, подтверждение и пожертвования.')+
  tile('#/services','bell','Сервисы','Костюмы, реклама, транспорт, зелья: заказ услуг с выбором даты.')+
  tile('#/bases','bed','Базы','Где жить команде: спальные места, бронь по датам и подсчёт под ваш состав.')+'</div>';
}
function tile(h,i,t,p){return '<a class="tile" href="'+h+'"><span class="ticon">'+ic(i)+'</span><h3>'+t+'</h3><p>'+p+'</p></a>'}
function money(n){return fmt(n)+'\u00a0GP'}
function oddsChip(no){var o=(D.fest.odds.rows||[]).filter(function(r){return r[0]===no})[0]; return o?'<a class="chip gold" href="#/odds">'+ic('dice')+' Ставки 1:'+o[2]+'</a>':''}
function dots(b){return (b.colorHex||[]).map(function(c){return '<i class="dot" style="background:'+c+'"></i>'}).join('')}
function bards(){
  var tot=D.bards.reduce(function(a,b){return a+b.budget},0);
  var h='<span class="kicker">Участники</span><h1>Официальный каталог участников</h1><p class="lead">'+D.bards.length+' заявок и '+D.bards.reduce(function(a,b){return a+b.people.length},0)+' именных участника. Совокупный заявленный бюджет — '+money(tot)+'. Порядок по номерам, без ранжирования по бюджету.</p>'+
   '<div class="banner zoom"><img src="img/cover.png" alt="Двенадцать Струн Лорисанны"></div><div class="grid" style="margin-top:1.4rem">';
  D.bards.forEach(function(b){
    h+='<a class="card" href="#/bards/'+b.no+'" style="--c:'+((b.colorHex||['#e6c36a'])[0])+'"><div class="ph"><span class="no">'+b.no+'</span>'+(b.card?'<img src="'+esc(b.card)+'" alt="'+esc(b.name)+'" loading="lazy">':'')+'</div><div class="body"><h3>'+esc(b.name)+'</h3><span class="reg">'+esc(b.country)+'</span><p class="gen">'+esc(b.style)+'</p><div class="dots">'+dots(b)+'</div>'+bFlag(b.no,'cflag')+'</div></a>';
  });
  return h+'</div>';
}
function personCard(p){
  return '<figure class="person"><div class="pimg zoom">'+(p.image?'<img src="'+esc(p.image)+'" alt="'+esc(p.name)+'" loading="lazy">':'<div class="pnone">Портрет\u00a0скоро</div>')+(p.placeholder?'<span class="tmp">временный</span>':'')+'</div><figcaption><span class="plabel">'+esc(p.label)+'</span><b>'+esc(p.name)+'</b><span>'+esc(p.race)+'</span><span class="prole">'+esc(p.role)+'</span></figcaption></figure>';
}
function bFlag(no,cls){var k=FLAGK[no]; if(!k)return ''; var b=D.bards.filter(function(x){return x.no===no})[0]; return '<img class="'+cls+'" src="img/flags/'+k+'_256.png" alt="Герб: '+esc(b?b.country:'')+'" title="'+esc(b?b.country:'')+'" loading="lazy">'}
function bard(no){
  var b=D.bards.filter(function(x){return x.no===no})[0]; if(!b)return notFound();
  var i=D.bards.indexOf(b), prev=D.bards[(i+D.bards.length-1)%D.bards.length], next=D.bards[(i+1)%D.bards.length];
  var c=(b.colorHex||['#e6c36a'])[0];
  var h='<a class="back" href="#/bards">← Все участники</a><div class="bhead" style="--c:'+c+'">'+bFlag(b.no,'bflag')+'<span class="kicker">Участник № '+b.no+'</span><h1>'+esc(b.name)+'</h1><div class="chips"><span class="chip gold">'+esc(b.country)+'</span><span class="chip">'+esc(b.style)+'</span><span class="chip cols">'+dots(b)+'<em>'+esc(b.colors)+'</em></span>'+oddsChip(b.no)+'</div></div>';
  h+='<div class="people n'+b.people.length+'">'+b.people.map(personCard).join('')+'</div>';
  if(b.notes&&b.notes.length)h+='<p class="notes">'+b.notes.map(esc).join(' · ')+'</p>';
  if(HASVID.indexOf(b.no)>=0)h+='<div class="vidbox"><video controls preload="none" playsinline poster="video/'+b.no+'.jpg" src="video/'+b.no+'.mp4"></video><span class="vidcap">'+ic('play')+' Короткое видео · '+esc(b.name)+'</span></div>';
  h+='<div class="bio panel"><h2>Об исполнителе</h2><p>'+esc(b.bio)+'</p></div>';
  if(b.poster)h+='<div class="banner zoom" style="margin:1.2rem 0"><img src="'+esc(b.poster)+'" alt="Плакат: '+esc(b.name)+'" loading="lazy"></div>';
  h+='<div class="two"><div class="panel"><h2>Бюджет и спонсоры</h2><dl class="kv"><dt>Бюджет</dt><dd><b class="gold">'+money(b.budget)+'</b> <span class="muted">ориентировочно</span></dd><dt>Спонсоры</dt><dd>'+(b.sponsorsHidden?'<span class="chip">Скрыты</span>':b.sponsors.map(function(s){return '<span class="chip gold">'+esc(s)+'</span>'}).join(' '))+'</dd></dl></div>';
  if(b.songs&&b.songs.length)h+='<div class="panel"><h2>Пример музыки</h2><div class="tracks" data-queue>'+b.songs.map(function(s,j){return trackHtml(s,{name:b.name},j)}).join('')+'</div></div>';
  else h+='<div class="panel"><h2>Пример музыки</h2><p class="muted">Музыкальная программа пока не объявлена.</p></div>';
  h+='</div>';
  var gal=[]; if(b.vertical)gal.push(b.vertical); (b.scenes||[]).forEach(function(s){gal.push(s)});
  if(gal.length)h+='<h2 style="margin-top:1.6rem">Галерея</h2><div class="gallery">'+gal.map(function(g){return '<div class="gimg zoom"><img src="'+esc(g)+'" alt="" loading="lazy"></div>'}).join('')+'</div>';
  h+='<p style="margin-top:1.6rem;display:flex;justify-content:space-between;gap:1rem;flex-wrap:wrap"><a href="#/bards/'+prev.no+'">← '+esc(prev.name)+'</a><a href="#/bards/'+next.no+'">'+esc(next.name)+' →</a></p>';
  return h;
}
function songs(){
  var h='<span class="kicker">Плейлист</span><h1>Песни фестиваля</h1><p class="lead">Нажмите на песню, чтобы слушать. Плеер остаётся внизу, пока вы переходите по разделам.</p><div class="tracks" data-queue style="margin-top:1.2rem">';
  D.bards.forEach(function(b){ b.songs.forEach(function(s,j){h+=trackHtml(s,b,j)}) });
  return h+'</div>';
}

var HOT=[['Лазурные Террасы',52.3,13.6],['Торговое Кольцо',26.7,26.3],['Арканум',73.8,30.3],['Сердце',49.3,46.2],['Меднодым',57.3,71],['Застенье',9.3,88.8]];
function mapHtml(){
  return '<div class="citymap"><img class="zoom" src="img/city_map.jpg" alt="Карта Лорисанны с районами">'+HOT.map(function(h){return '<button type="button" class="hot" data-d="'+esc(h[0])+'" style="left:'+h[1]+'%;top:'+h[2]+'%" aria-label="'+esc(h[0])+'"></button>'}).join('')+'<span class="mapcap">Нажмите на название района — ниже откроются его площадки</span></div>';
}
function venues(distFilter,baseOnly){
  var dists=D.districts;
  var h='<span class="kicker">Лорисанна</span><h1>Площадки фестиваля</h1><p class="lead">Вместимость — максимальное число зрителей. Спальные места — это люди, а не номера. Жанры — рекомендации, а не ограничения.</p>'+mapHtml()+'<div class="filters" id="vf"><button class="fbtn on" data-d="">Все районы</button>'+dists.map(function(d){return '<button class="fbtn" data-d="'+esc(d.name)+'">'+esc(d.name)+'</button>'}).join('')+'</div><div id="vlist"></div>';
  return h;
}
function renderVenueList(d){
  var out='';
  D.districts.filter(function(x){return !d||x.name===d}).forEach(function(x){
    var vs=D.venues.filter(function(v){return v.district===x.name});
    out+='<div class="dist"><div class="dhead">'+(x.key?'<div class="dimg zoom"><img src="img/districts/'+x.key+'.jpg" alt="'+esc(x.name)+'" loading="lazy" onerror="this.parentNode.remove()"></div>':'')+'<div class="dtext"><span class="kicker">'+esc(x.where)+'</span><h2>'+esc(x.name)+'</h2>'+(x.tagline?'<p class="dtag">'+esc(x.tagline)+'</p>':'')+'<p class="lead" style="font-size:.98rem">'+esc(x.desc)+'</p>'+(x.desc2?'<p class="lead" style="font-size:.98rem;margin-top:0">'+esc(x.desc2)+'</p>':'')+'<div class="chips"><span class="chip gold">'+x.venues+' площадок</span><span class="chip gold">'+fmt(x.capacity)+' зрителей</span><span class="chip gold">'+x.beds+' спальных мест</span></div></div></div><div class="grid">'+vs.map(vcard).join('')+'</div></div>';
  });
  $('#vlist').innerHTML=out;
}
function venue(id){
  var v=D.venues.filter(function(x){return x.id===+id})[0]; if(!v)return notFound();
  var i=D.venues.indexOf(v), prev=D.venues[(i+D.venues.length-1)%D.venues.length], next=D.venues[(i+1)%D.venues.length];
  var s=function(t,x){return x?'<div class="sec"><h3>'+t+'</h3><p>'+esc(x)+'</p></div>':''};
  return '<a class="back" href="#/venues">← Все площадки</a><div class="vd"><div class="zoom">'+venueImg(v)+'</div><div><span class="kicker">'+esc(v.district)+' · '+esc(v.type)+'</span><h1>'+esc(v.name)+'</h1><div class="chips"><span class="chip gold">'+fmt(v.capacity)+' зрителей</span><span class="chip '+(v.beds?'gold':'red')+'">'+v.beds+' спальных мест</span><span class="chip '+(v.base?'':'red')+'">'+(v.base?'Может служить базой':'Не база')+'</span>'+'<span class="chip '+(v.stage==='big'?'gold':'')+'">'+(v.stage==='big'?'Большая сцена':'Малая сцена')+'</span>'+(v.rent?'<span class="chip gold">Аренда: '+rentTxt(v)+'</span>':'')+'</div><p class="lead">'+esc(v.desc)+'</p>'+
   s('Архитектура и интерьер',v.architecture)+s('Площадка выступлений',v.stage)+s('Проживание',v.lodging)+s('Публика',v.audience)+s('Подходящая музыка',v.music)+
   '<p style="margin-top:1.6rem;display:flex;justify-content:space-between;gap:1rem;flex-wrap:wrap"><a href="#/venues/'+prev.id+'">← '+esc(prev.name)+'</a><a href="#/venues/'+next.id+'">'+esc(next.name)+' →</a></p></div></div>'+(v.gallery&&v.gallery.length?'<h2 style="margin-top:2rem">Галерея</h2><div class="gallery vgal">'+v.gallery.map(function(g){return '<div class="gimg zoom"><img src="'+esc(g)+'" alt="" loading="lazy"></div>'}).join('')+'</div>':'');
}
function bases(){
  return '<span class="kicker">Где жить команде</span><h1>Базы</h1><p class="lead">Шестнадцать площадок могут служить базой. Укажите, сколько человек в вашей команде, и подсвеченные карточки покажут, где хватит спальных мест.</p>'+
  '<div class="calc"><label for="team"><b>Людей в команде:</b></label><input id="team" type="number" min="1" max="60" value="4"><span id="calc-res" class="lead" style="font-size:.95rem"></span></div>'+
  '<div class="filters" id="bf"><button class="fbtn on" data-s="beds">По спальным местам</button><button class="fbtn" data-s="district">По районам</button><button class="fbtn" data-s="capacity">По вместимости зала</button></div><div class="bkinfo" id="bkinfo"></div><div class="grid" id="blist"></div>';
}
function renderBases(sort,n){
  BKS.sort=sort; BKS.n=n;
  var list=D.venues.filter(function(v){return v.base}).slice();
  if(sort==='beds')list.sort(function(a,b){return b.beds-a.beds});
  else if(sort==='capacity')list.sort(function(a,b){return b.capacity-a.capacity});
  else list.sort(function(a,b){return a.district.localeCompare(b.district,'ru')||a.id-b.id});
  var fit=list.filter(function(v){return v.beds>=n}).length;
  $('#calc-res').textContent='Подходит '+fit+' из '+list.length+' баз'+(n>0?' для команды из '+n+' чел.':'');
  bkInfoSet();
  $('#blist').innerHTML=list.map(function(v){return '<div class="bkitem'+((SPS&&SPS.stays.some(function(e){return e.v===v.id}))?' booked':'')+'">'+vcard(v).replace('class="vcard"','class="vcard'+(v.beds<n?' dim':'')+'"')+bkBox(v)+'</div>'}).join('');
}
function bkInfoSet(){var e=$('#bkinfo'); if(e)e.innerHTML=bkInfoHtml()}
function sect(icon,title,body,cls){return '<section class="fs '+(cls||'')+'"><h2><span class="hicon">'+ic(icon)+'</span>'+esc(title)+'</h2>'+body+'</section>'}
function rules(){
  var R=D.fest.rules;
  var h='<span class="kicker">Фестиваль</span><h1>Правила и регламент турнира</h1><p class="lead">'+esc(R.intro)+'</p>';
  /* general */
  h+=sect('scale',R.general_title,'<p>'+esc(R.general_lead)+'</p><div class="ban-grid">'+R.general.map(function(g){return '<div class="ban"><span class="bicon">'+ic(g[0])+'<i>'+ic('ban')+'</i></span><p>'+esc(g[1])+'</p></div>'}).join('')+'</div>');
  /* sponsors */
  h+=sect('handshake',R.sp_title,'<p>'+esc(R.sp_lead)+'</p><div class="sptiers">'+R.sp_tiers.map(function(x,i){return '<div class="sptier t'+i+'"><span class="spn">'+x[1]+'</span><div><b>'+esc(x[0])+'</b><span>'+esc(x[2])+'</span></div></div>'}).join('')+'</div>');
  /* medical */
  var ank='';for(var i=1;i<=10;i++)ank+='<i class="rez">'+i+'</i>';
  h+=sect('sparkles',R.med_title,'<div class="med"><div class="ring"><b>10</b><span>бесплатных воскрешений</span></div><div><div class="rezrow">'+ank+'</div><p>'+esc(R.med1)+'</p><p class="warn">'+esc(R.med2)+'</p></div></div>');
  /* round 1 */
  var days='';for(var d=1;d<=7;d++)days+='<span class="day">'+d+'<small>дек</small></span>';
  var shows='';for(var s=1;s<=4;s++)shows+='<div class="show small"><span>'+ic('music')+'</span><b>'+s+'</b><em>малая сцена</em></div>';
  shows+='<div class="show big"><span>'+ic('star')+'</span><b>5</b><em>большая сцена</em></div>';
  h+=sect('mic',R.r1_title,'<div class="days">'+days+'</div><div class="shows">'+shows+'</div><div class="chips"><span class="chip gold">5 обязательных выступлений</span><span class="chip gold">не менее 2 районов Лорисанны</span></div><p>'+esc(R.r1)+'</p>');
  h+=sect('star',R.stage_title,'<p>'+esc(R.stage_lead)+'</p><div class="stages"><div class="stg-col small"><h3>'+ic('music')+' Малые сцены <em>'+R.stage_small.length+'</em></h3><ul>'+R.stage_small.map(function(n){return '<li>'+esc(n)+'</li>'}).join('')+'</ul></div><div class="stg-col big"><h3>'+ic('star')+' Большие сцены <em>'+R.stage_big.length+'</em></h3><ul>'+R.stage_big.map(function(n){return '<li>'+esc(n)+'</li>'}).join('')+'</ul></div></div>');
  /* jury */
  var seats='';for(var j=1;j<=9;j++)seats+='<span class="seat" title="Член жюри '+j+'">'+ic('user')+'<small>'+j+'</small></span>';
  var sc=[[0,'неудовлетворительно'],[1,'удовлетворительно'],[2,'хорошо'],[3,'выдающееся выступление']];
  var ex=[2,3,1,2,2], best=1, worst=2;
  var exh=ex.map(function(v,k){return '<span class="exs'+(k===best?' best':'')+(k===worst?' worst':'')+'">'+v+(k===best?'<i>лучшая</i>':'')+(k===worst?'<i>худшая</i>':'')+'</span>'}).join('');
  h+=sect('gavel',R.jury_title,'<div class="seats">'+seats+'<span class="seatcap">9 членов жюри</span></div><p>'+esc(R.jury1)+'</p><div class="scale">'+sc.map(function(x){return '<div class="sc s'+x[0]+'"><b>'+x[0]+'</b><span>'+x[1]+'</span></div>'}).join('')+'</div><p>'+esc(R.jury2)+'</p><div class="example"><span class="exl">Пример: оценки за 5 выступлений</span><div class="exrow">'+exh+'</div><span class="exr">В зачёт идут две оценки: лучшая и худшая.</span></div>');
  /* audience */
  var dn=['Арканум','Лазурные Террасы','Сердце','Меднодым','Торговое Кольцо','Застенье'];
  h+=sect('heart',R.aud_title,'<div class="aud"><div class="podium"><div class="pl2"><b>2</b><span>2 балла</span></div><div class="pl1"><b>1</b><span>3 балла</span></div><div class="pl3"><b>3</b><span>1 балл</span></div></div><div><div class="chips">'+dn.map(function(n){return '<span class="chip">'+n+'</span>'}).join('')+'</div><p>'+esc(R.aud)+'</p></div></div>');
  /* qualification */
  h+=sect('door',R.q_title,'<div class="qual"><div class="ring gold"><b>6</b><span>зачётных баллов</span></div><div><p>'+esc(R.q)+'</p><p class="muted">'+esc(R.later)+'</p></div></div>');
  /* reference */
  h+=sect('scroll',R.ref_title,'<ul class="reflist">'+R.ref.map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ul>','ref');
  return h;
}
function prizes(){
  var P=D.fest.prizes, all=P.round1.concat(P.special), mx=Math.max.apply(null,all.map(function(a){return a[1]}));
  function rows(list){return '<div class="prz">'+list.map(function(a){return '<div class="pz"><span class="pzi">'+ic(a[2])+'</span><div class="pzt"><b>'+esc(a[0])+'</b><div class="bar"><i style="width:'+Math.round(a[1]/mx*100)+'%"></i></div></div><span class="pzv">'+fmt(a[1])+' GP</span></div>'}).join('')+'</div>'}
  return '<span class="kicker">Награды</span><h1>Призовой фонд</h1>'+
  '<div class="jackpot"><div class="coins">'+ic('coins')+ic('trophy')+ic('coins')+'</div><p class="jl">'+esc(P.intro)+'</p><div class="jn">'+P.total.replace(/ /g,'\u00a0')+'<small>GP</small></div></div>'+
  '<p class="lead">'+esc(P.lead)+'</p>'+
  sect('medal',P.round1_title,rows(P.round1))+sect('star',P.special_title,rows(P.special))+
  '<p class="muted note">'+esc(P.note)+'</p>';
}
function odRows(m){return ((D.fest.odds||{})[m==='pass'?'pass_rows':'rows']||[])}
function odList(rows){
  var top=1/rows[0][2];
  return rows.map(function(r,i){
    var b=D.bards.filter(function(x){return x.no===r[0]})[0]||{};
    var w=Math.max(2,Math.round((1/r[2])/top*100));
    return '<a class="od" href="#/bards/'+r[0]+'" style="--c:'+((b.colorHex||['#e6c36a'])[0])+'"><span class="rk">'+(i+1)+'</span><span class="oimg">'+(b.card?'<img src="'+esc(b.card)+'" alt="" loading="lazy">':'')+'</span><span class="on"><b>'+esc(r[1])+'</b><span class="bar"><i style="width:'+w+'%"></i></span></span><span class="oq"><small>котировка</small>1:'+r[2]+'</span></a>';
  }).join('');
}
function odds(){
  var O=D.fest.odds;
  var hint='<p class="muted" style="font-size:.85rem;margin-top:-.2rem">Полоса показывает относительный вес фаворита: чем длиннее, тем ниже котировка. Нажмите на участника, чтобы открыть его страницу.</p>';
  return '<span class="kicker">Тотализатор</span><h1>Фестивальные ставки</h1><h2 class="oh">'+esc(O.title)+'</h2><p class="lead">'+esc(O.intro)+'</p>'+
  '<p><a class="chip gold" href="#odw" onclick="var e=document.getElementById(\'odw\');if(e){e.scrollIntoView({behavior:\'smooth\'});return false}">'+ic('dice')+' Сделать ставку ↓</a></p>'+
  sect('dice',O.table_title,hint+'<div class="odds">'+odList(O.rows)+'</div>')+
  sect('dice',O.pass_title,'<p class="muted" style="font-size:.85rem;margin-top:-.2rem">'+esc(O.pass_intro||'')+'</p><div class="odds">'+odList(O.pass_rows||[])+'</div>')+
  '<section class="fs" id="odw"><h2><span class="hicon">'+ic('coins')+'</span>Сделать ставку</h2>'+
  '<form class="spform odform" id="odform"><input type="text" id="odn" maxlength="40" placeholder="Ваше имя" autocomplete="off" required><input type="number" id="oda" min="1" max="1000000" step="1" placeholder="Сумма, GP" required><select id="odm"><option value="win">Победа в турнире</option><option value="pass">Проход во второй раунд</option></select><select id="odb"></select><button type="submit" class="fbtn on">Поставить</button><span class="odprev" id="odp"></span></form>'+
  '<h3 class="odh">Принятые ставки</h3><div id="odl"><p class="spload">Загрузка\u2026</p></div></section>'+
  '<div class="rule notes-box">'+O.notes.map(function(n){return '<p>'+esc(n)+'</p>'}).join('')+'</div>';
}
function odRender(){
  var el=$('#odl'); if(!el||!SPS)return; var bets=(SPS.bets||[]).slice().reverse();
  if(!bets.length){el.innerHTML='<p class="muted">Пока ни одной ставки. Сделайте первую!</p>';return}
  var totA=0,totW=0;
  var h=bets.map(function(e){
    var r=odRows(e.m).filter(function(x){return x[0]===e.b})[0]||[e.b,'?'];
    var win=Math.round(e.a*e.c); totA+=e.a; totW+=win;
    return '<div class="odbet"><div class="odwho"><b>'+esc(e.n)+'</b><span class="muted">'+(e.m==='pass'?'Проход во второй раунд':'Победа в турнире')+' · '+esc(r[1])+' · 1:'+e.c+'</span></div><div class="odamt"><small>ставка</small>'+money(e.a)+'</div><div class="odwin"><small>возможный выигрыш</small>'+money(win)+'</div><button type="button" class="fbtn" data-rm="'+esc(e.id)+'" title="Отозвать ставку">✕</button></div>';
  }).join('');
  el.innerHTML=h+'<p class="odtot">Всего ставок: <b>'+bets.length+'</b> · на сумму <b>'+money(totA)+'</b> · возможные выплаты <b>'+money(totW)+'</b></p>';
}
function odBind(){
  stStart();
  var nm=$('#odn'); try{nm.value=localStorage.getItem('festival-bettor')||''}catch(e){}
  function cur(){var m=$('#odm').value,b=$('#odb').value;return odRows(m).filter(function(r){return r[0]===b})[0]}
  function prev(){var a=parseInt($('#oda').value,10),r=cur(); $('#odp').innerHTML=(a>0&&r)?'Возможный выигрыш: <b>'+money(Math.round(a*r[2]))+'</b>':''}
  function fill(){var m=$('#odm').value,sel=$('#odb'),old=sel.value; sel.innerHTML=odRows(m).map(function(r){return '<option value="'+r[0]+'">'+esc(r[1])+' · 1:'+r[2]+'</option>'}).join(''); if(old)sel.value=old; prev()}
  fill();
  $('#odm').addEventListener('change',fill); $('#odb').addEventListener('change',prev); $('#oda').addEventListener('input',prev);
  $('#odform').addEventListener('submit',function(e){
    e.preventDefault(); var n=nm.value.trim(),a=parseInt($('#oda').value,10),m=$('#odm').value,b=$('#odb').value;
    if(!n||!(a>0))return;
    spAct({a:'bet_add',n:n,amt:a,m:m,b:b}).then(function(ok){ if(ok){ try{localStorage.setItem('festival-bettor',n)}catch(e){} $('#oda').value=''; prev(); spToast('Ставка принята') } });
  });
  $('#odl').addEventListener('click',function(e){var x=e.target.closest('[data-rm]'); if(!x)return; if(!confirm('Отозвать эту ставку?'))return; spAct({a:'bet_remove',id:x.dataset.rm})});
}
var CATICON={'Кулинария':'utensils','Состязания':'medal','Магия и наука':'flask','Мода и торговля':'gem'};
function evCards(cat){
  var E=D.fest.events;
  return E.items.filter(function(e){return !cat||e[1]===cat}).map(function(e){return '<div class="panel ev'+(e[5]?' hasimg':'')+'">'+(e[5]?'<div class="evimg zoom"><img src="'+esc(e[5])+'" alt="'+esc(e[2])+'" loading="lazy"><span class="evi">'+ic(e[0])+'</span></div>':'<span class="evi">'+ic(e[0])+'</span>')+'<div class="evbody"><span class="where">'+esc(e[1])+'</span><h3>'+esc(e[2])+'</h3><p>'+esc(e[3])+'</p>'+evDetails(e)+(e[4]?'<span class="soon">'+ic('hourglass')+' '+esc(e[4])+'</span>':'')+'</div></div>'}).join('');
}

/* ---------- event details & december calendar ---------- */
function evDay(d){return d+'\u00a0дек'}
function evMoney(a){return typeof a==='number'?(a>0?money(a):'Бесплатно'):esc(a)}
function evDetails(e){
  var d=e[6]; if(!d)return '';
  var h='<div class="evd">';
  var when='';
  if(d.stages)when=d.stages.map(function(s){return '<i class="dchip st"><em>'+esc(s[0])+'</em>'+evDay(s[1])+'</i>'}).join('');
  else if(d.range&&d.days)when='<i class="dchip rg">'+(d.rangeText?esc(d.rangeText):'с\u00a0'+evDay(d.range[0])+' по\u00a0'+evDay(d.range[1]))+'</i>';
  else if(d.range)when='<i class="dchip rg">'+(d.rangeText?esc(d.rangeText):'с\u00a0'+evDay(d.range[0])+' по\u00a0'+evDay(d.range[1]))+'</i>';
  else if(d.days)when=d.days.map(function(x){return '<i class="dchip">'+evDay(x)+'</i>'}).join('');
  if(d.days&&d.range&&d.rangeText===undefined){}
  if(when)h+='<div class="evr"><span class="evl">Когда</span><span class="evv">'+when+'</span></div>';
  if(d.place)h+='<div class="evr"><span class="evl">Где</span><span class="evv">'+esc(d.place)+'</span></div>';
  if(d.fees&&d.fees.length)h+='<div class="evr"><span class="evl">Стоимость</span><span class="evv"><ul class="fees">'+d.fees.map(function(f){return '<li><span>'+esc(f[0])+'</span><b'+((typeof f[1]==='number'&&f[1]===0)||f[1]==='Бесплатно'?' class="free"':'')+'>'+evMoney(f[1])+'</b></li>'}).join('')+'</ul></span></div>';
  if(d.prize)h+='<div class="evprize"><span>'+ic('medal')+' Призовой фонд</span><b>'+money(d.prize)+'</b></div>';
  if(d.note)h+='<p class="evn">'+esc(d.note)+'</p>';
  return h+'</div>';
}
var EVCOL=['#f2b84b','#e8845a','#d96b8a','#7fe0d0','#8fb6ff','#b48cf2','#6fcf7f','#ff7a8a','#e6c36a','#9fd0e8'];
function decCalendar(){
  var E=D.fest.events, days=31, cells='';
  var pt={}, bars={};
  E.items.forEach(function(e,i){
    var d=e[6]; if(!d)return; var col=EVCOL[i%EVCOL.length];
    var list=[]; if(d.stages)d.stages.forEach(function(s){list.push(s[1])}); else if(d.days)list=d.days.slice();
    list.forEach(function(x){(pt[x]=pt[x]||[]).push({c:col,t:e[2]})});
    if(d.range&&!d.stages&&!d.days){for(var x=d.range[0];x<=d.range[1];x++)(bars[x]=bars[x]||[]).push({c:col,t:e[2]})}
    if(d.range&&d.days){for(var y=d.range[0];y<=d.range[1];y++)(bars[y]=bars[y]||[]).push({c:col,t:e[2]})}
  });
  for(var x=1;x<=days;x++){
    var p=pt[x]||[], b=bars[x]||[], tip=p.concat(b).map(function(q){return q.t}).join('; ');
    cells+='<div class="cd'+(x<=7?' r1':'')+(p.length||b.length?' has':'')+'"'+(tip?' title="'+esc(evDay(x)+': '+tip)+'"':'')+'><b>'+x+'</b><span class="cdd">'+p.map(function(q){return '<i style="background:'+q.c+'"></i>'}).join('')+'</span><span class="cdb">'+b.map(function(q){return '<i style="background:'+q.c+'"></i>'}).join('')+'</span></div>';
  }
  var leg=E.items.map(function(e,i){return e[6]?'<span class="cl"><i style="background:'+EVCOL[i%EVCOL.length]+'"></i>'+esc(e[2].replace(/[«»]/g,'').split(' — ')[0])+'</span>':''}).join('');
  return '<section class="deccal"><h2>Календарь декабря 1662</h2><p class="muted" style="margin:.2rem 0 1rem">Точки отмечают дни проведения, тонкие полоски внизу клетки показывают многодневные события. Золотая рамка: первый тур музыкального конкурса, 1–7 декабря.</p><div class="calgrid">'+cells+'</div><div class="callg">'+leg+'</div></section>';
}

function goldCup(){
  var N=["Эдриан Вейл", "Ариокси", "Амара", "Рашид Альвейр", "Клыки Бури", "Броггар", "Элиар Фаэльвин", "Раэль Монтера и Изабель Коста", "Морвейн Касс", "Валесса Дрейн", "Эсфия Бум", "Три Ласточки"];
  var cards=N.map(function(n,i){var k=(i<9?'0':'')+(i+1);return '<img class="zoom" src="img/cup/card'+k+'.jpg" alt="'+esc(n)+'" title="'+esc(n)+'" loading="lazy">'}).join('');
  return '<section class="cup"><span class="kicker">Новое событие · Состязания</span><h2>Кубок Золотой Лиры</h2>'+
  '<img class="cupposter zoom" src="img/cup/poster_cup.jpg" alt="Кубок Золотой Лиры: турнир по карточной игре «Легенды Альраанира»">'+
  '<div class="cupsum"><div><span>Призовой фонд</span><b>'+money(300000)+'</b></div><div><span>Взнос за участие</span><b>'+money(4000)+'</b></div></div>'+
  '<p class="lead">Турнир по карточной игре «Легенды Альраанира». Играть будут по новой игровой системе, которую представят 20 ноября.</p>'+
  '<h2 class="cupnew">Новый набор карт «Двенадцать струн Лорисанны»</h2>'+
  '<img class="cupposter zoom" src="img/cup/poster_cards.jpg" alt="Легенды Альраанира: Двенадцать струн Лорисанны, набор из 12 карт бардов" loading="lazy">'+
  '<div class="cupcards">'+cards+'</div></section>';
}

function activities(){
  var E=D.fest.events, A=D.acts;
  var f='<button class="fbtn on" data-c="">Все</button>'+E.cats.map(function(c){return '<button class="fbtn" data-c="'+esc(c)+'">'+ic(CATICON[c])+' '+esc(c)+'</button>'}).join('');
  var h='<span class="kicker">Целый месяц в Лорисанне</span><h1>Мероприятия и активности фестиваля</h1><p class="lead">'+esc(E.intro)+'</p>'+
  '<a class="feature" href="#/rules"><span class="evi big">'+ic('lute')+'</span><div><span class="where">Главное событие · первый тур 1–7 декабря</span><h3>Музыкальный конкурс «Двенадцать Струн Лорисанны»</h3><p>Двенадцать участников, шесть районов, пять обязательных выступлений. Правила, призы и ставки — в соседних разделах.</p></div></a>'+
  decCalendar()+goldCup()+'<div class="filters" id="ef">'+f+'</div><div class="evgrid" id="evlist">'+evCards('')+'</div>';
  if(A&&A.items&&A.items.length&&!A.hidden){
    h+='<h2 style="margin-top:2.4rem">'+esc(E.team_title)+'</h2>'+(A.draft?'<p><span class="draft">ЧЕРНОВИК · идеи для выбора и правок</span></p>':'')+'<p class="lead">'+esc(A.intro)+'</p><div class="grid" style="margin-top:1.2rem">'+
    A.items.map(function(a){return '<div class="panel act"><span class="where">'+esc(a.where)+'</span><h3>'+esc(a.title)+'</h3><p style="margin:0">'+esc(a.what)+'</p><div class="row"><b>Подходит:</b> '+esc(a.who)+'</div><div class="row"><b>Награда:</b> '+esc(a.reward)+'</div></div>'}).join('')+'</div>';
  }
  return h;
}
var SOON={};
function soon(k){var s=SOON[k];return '<span class="kicker">Фестиваль</span><h1>'+s[1]+'</h1><div class="soonbox"><span class="soonicon">'+ic(s[0])+'</span><h2>Будет доступно ближе к фестивалю</h2><p>'+esc(s[2])+'. Раздел откроется, когда подойдёт время.</p><a class="btn-soon" href="#/">На главную</a></div>'}
/* ---------- sponsors ---------- */
var SPT={title:{n:'Титульный спонсор',cnt:1,cap:'без ограничений на сумму',icon:'star'},big:{n:'Большие спонсоры',cnt:2,cap:'до 100\u00a0000 GP каждый',icon:'medal'},small:{n:'Малые спонсоры',cnt:4,cap:'до 20\u00a0000 GP каждый',icon:'coins'}};
var DON_MAX=5000, spFormOpen=false, spPend=null, SPS=null, spTimer=null, spBusy=false;
function spMoney(x){return x.amount>0?money(x.amount):'Бартер'}
function spFind(id){return (D.sp.items||[]).filter(function(x){return x.id===id})[0]}
function spState(){return SPS}
function spInit(x){return x.name.replace(/[«»"]/g,'').split(/\s+/).filter(Boolean).slice(0,2).map(function(w){return w.charAt(0)}).join('')}
function spEmb(x){
  if(x.image)return '<img src="'+esc(x.image)+'" alt="'+esc(x.name)+'" loading="lazy">';
  var c=x.color||['#5b2fb0','#1f1450'];
  return '<div class="spemb" style="background:linear-gradient(145deg,'+c[0]+','+c[1]+')">'+ic(x.icon||'gem')+'<b>'+esc(spInit(x))+'</b></div>';
}
function spSlot(s,t,i,id){
  var x=id?spFind(id):null, lk=!!(id&&s.locked[id]);
  return '<div class="spslot'+(x?' full':'')+(lk?' locked':'')+'" data-t="'+t+'" data-i="'+i+'">'+
    '<div class="spsq">'+(x?spEmb(x)+(lk?'<span class="splock">'+ic('lock')+'</span>':'<button type="button" class="spx" data-act="rm" aria-label="Убрать">\u2715</button>'):'<div class="spempty">'+ic(SPT[t].icon)+'<span>Свободный слот</span></div>')+'</div>'+
    '<div class="spname">'+(x?esc(x.name):'\u00a0')+'</div>'+
    '<div class="spamt">'+(x?spMoney(x):'\u2014')+'</div>'+
    (x?(lk?'<div class="spok">\u2713 Подтверждён</div>':'<button type="button" class="spconf'+(spPend===id?' pend':'')+'" data-act="conf" data-id="'+id+'">'+(spPend===id?'Точно? Нажмите ещё раз':'Подтвердить')+'</button>'):'')+'</div>';
}
function spDonations(s){
  var h='<div class="spgrp"><h3><span class="hicon">'+ic('heart')+'</span>Частные пожертвования<em>до '+fmt(DON_MAX)+'\u00a0GP каждое, без ограничений по количеству</em></h3><div class="spdons">';
  s.don.forEach(function(d){h+='<div class="spdon"><span class="spdi">'+ic('coins')+'</span><span class="spdn">'+(d.n?esc(d.n):'Аноним')+'</span><b>'+money(d.a)+'</b><button type="button" class="spdx" data-act="drm" data-k="'+esc(d.id)+'" aria-label="Убрать">\u2715</button></div>'});
  if(spFormOpen)h+='<form class="spform" id="spform"><input type="text" id="spdname" maxlength="40" placeholder="Имя (необязательно)" autocomplete="off"><input type="number" id="spdamt" min="1" max="'+DON_MAX+'" step="1" placeholder="Сумма, GP" required><button type="submit" class="fbtn on">Добавить</button><button type="button" class="fbtn" data-act="dcancel">Отмена</button></form>';
  else h+='<button type="button" class="spplus" data-act="dadd" aria-label="Добавить пожертвование"><span>+</span><small>Добавить пожертвование</small></button>';
  return h+'</div></div>';
}
function spLeft(s){
  var tot=0,n=0,dt=0; ['title','big','small'].forEach(function(t){s[t].forEach(function(id){if(id&&spFind(id)){tot+=spFind(id).amount;n++}})}); s.don.forEach(function(d){dt+=d.a});
  var h='';
  ['title','big','small'].forEach(function(t){
    h+='<div class="spgrp"><h3><span class="hicon">'+ic(SPT[t].icon)+'</span>'+SPT[t].n+'<em>'+SPT[t].cap+'</em></h3><div class="spgrid g'+t+'">'+s[t].map(function(id,i){return spSlot(s,t,i,id)}).join('')+'</div></div>';
  });
  h+=spDonations(s);
  return h+'<div class="sptotal"><span>Спонсоров: <b>'+n+'\u00a0/\u00a07</b></span><span>Пожертвований: <b>'+s.don.length+'</b> ('+money(dt)+')</span><span>Всего: <b>'+money(tot+dt)+'</b></span><button type="button" class="fbtn" data-act="reset">Сбросить неподтверждённое</button></div>';
}
function spRight(s){
  var chosen={}; ['title','big','small'].forEach(function(t){s[t].forEach(function(id){if(id)chosen[id]=1})});
  var h='';
  ['title','big','small'].forEach(function(t){
    var list=(D.sp.items||[]).filter(function(x){return x.tier===t});
    h+='<div class="spgrp"><h3><span class="hicon">'+ic(SPT[t].icon)+'</span>'+SPT[t].n+'<em>предложения: '+list.length+'</em></h3><div class="sppool">'+list.map(function(x){
      var lk=s.locked[x.id];
      return '<button type="button" class="spcard'+(chosen[x.id]?' used':'')+'" data-id="'+x.id+'" draggable="'+(chosen[x.id]?'false':'true')+'" title="'+esc(x.name)+'"><span class="spsq">'+spEmb(x)+(chosen[x.id]?'<span class="spchk">'+(lk?ic('lock'):'\u2713')+'</span>':'')+'</span><span class="spname">'+esc(x.name)+'</span><span class="spamt">'+spMoney(x)+'</span></button>';
    }).join('')+'</div></div>';
  });
  return h;
}
function sponsors(){
  return '<span class="kicker">Фестиваль</span><h1>'+esc(D.sp.title)+'</h1><p class="lead">'+esc(D.sp.lead)+'</p>'+
   '<div class="spwrap" id="spw"><div class="spcol"><h2 class="sph">Ваши спонсоры <small>подтверждённого спонсора убрать нельзя</small></h2><div id="spl"><p class="spload">Загрузка\u2026</p></div></div><div class="spcol"><h2 class="sph">Потенциальные спонсоры <small>нажмите или перетащите на слот</small></h2><div id="spr"></div></div></div>';
}
function spToast(m){var t=document.createElement('div');t.className='sptoast';t.textContent=m;document.body.appendChild(t);setTimeout(function(){t.classList.add('hide')},2600);setTimeout(function(){t.remove()},3100)}
function spRender(){ if(!SPS)return; if($('#spl')){$('#spl').innerHTML=spLeft(SPS); $('#spr').innerHTML=spRight(SPS)} if($('#blist'))renderBases(BKS.sort,BKS.n); if($('#bdw'))bdRender(); if($('#shw'))shRender(); if($('#tml'))tmRender(); if($('#pfw'))pfRender(); if($('#svw'))svRender(); if($('#odw'))odRender()}
function spFetchState(quiet){
  return fetch(D.sp.api+'/state',{cache:'no-store'}).then(function(r){return r.json()}).then(function(s){
    var changed=!SPS||SPS.rev!==s.rev; SPS=s; if(changed&&!spFormOpen&&!spPend&&!bdFormOpen&&bkOpen===null&&!tmPosForm&&!tmPplForm&&pfOpen===null&&svOpen===null)spRender(); return s;
  }).catch(function(){ if(!quiet&&$('#spl')&&!SPS)$('#spl').innerHTML='<p class="spload">Нет связи с сервером. Попробуйте обновить страницу.</p>' });
}
function spAct(q){
  if(spBusy)return Promise.resolve(); spBusy=true;
  return fetch(D.sp.api+'/action',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(q)}).then(function(r){return r.json().then(function(j){return {ok:r.ok,j:j}})}).then(function(x){
    if(x.j&&x.j.state)SPS=x.j.state; else if(x.ok)SPS=x.j;
    if(!x.ok)spToast((x.j&&x.j.error)||'Не удалось выполнить действие.');
    spBusy=false; spRender(); return x.ok;
  }).catch(function(){spBusy=false; spToast('Нет связи с сервером. Действие не сохранено.'); return false});
}
function stStart(){
  spFormOpen=false; spPend=null; SPS=null; spBusy=false; bdFormOpen=false; bkOpen=null;
  clearInterval(spTimer); spFetchState();
  spTimer=setInterval(function(){ if(!/^#\/(sponsors|bases|budget|schedule|team|performances|services|odds)/.test(location.hash)){clearInterval(spTimer);return} spFetchState(true)},8000);
}
function spBind(){
  stStart();
  var w=$('#spw');
  w.addEventListener('click',function(e){
    var act=e.target.closest('[data-act]'); var s=SPS; if(!s)return;
    if(act){
      var a=act.dataset.act;
      if(a==='reset'){spPend=null; spAct({a:'reset'}); return}
      if(a==='rm'){var sl=act.closest('.spslot'); spAct({a:'remove',t:sl.dataset.t,i:+sl.dataset.i}); return}
      if(a==='conf'){var id=act.dataset.id; if(spPend===id){spPend=null; spAct({a:'confirm',id:id}).then(function(ok){if(ok)spToast('Спонсор подтверждён: '+spFind(id).name)})} else{spPend=id; spRender(); setTimeout(function(){if(spPend===id){spPend=null; spRender()}},4000)} return}
      if(a==='dadd'){spFormOpen=true; spRender(); var f=$('#spdamt'); if(f)f.focus(); return}
      if(a==='dcancel'){spFormOpen=false; spRender(); return}
      if(a==='drm'){spAct({a:'don_remove',id:act.dataset.k}); return}
    }
    var c=e.target.closest('.spcard'); if(!c)return;
    var id2=c.dataset.id, x=spFind(id2), k=s[x.tier].indexOf(id2);
    if(k>=0){ if(s.locked[id2]){spToast('Подтверждённого спонсора убрать нельзя.');return} spAct({a:'remove',t:x.tier,i:k}); return}
    spAct({a:'place',id:id2});
  });
  w.addEventListener('submit',function(e){
    if(e.target.id!=='spform')return; e.preventDefault();
    var a=Math.floor(+$('#spdamt').value), n=($('#spdname').value||'').trim().slice(0,40);
    if(!(a>=1)){spToast('Укажите сумму от 1 GP.');return}
    if(a>DON_MAX){spToast('Максимальная сумма одного пожертвования: '+fmt(DON_MAX)+' GP.');return}
    spFormOpen=false; spAct({a:'don_add',n:n,amt:a});
  });
  w.addEventListener('dragstart',function(e){var c=e.target.closest('.spcard'); if(!c||c.classList.contains('used')){e.preventDefault();return} e.dataTransfer.setData('text/plain',c.dataset.id); e.dataTransfer.effectAllowed='copy'});
  w.addEventListener('dragover',function(e){var sl=e.target.closest('.spslot'); if(sl){e.preventDefault(); sl.classList.add('over')}});
  w.addEventListener('dragleave',function(e){var sl=e.target.closest('.spslot'); if(sl)sl.classList.remove('over')});
  w.addEventListener('drop',function(e){
    var sl=e.target.closest('.spslot'); if(!sl)return; e.preventDefault();
    var id=e.dataTransfer.getData('text/plain'), x=spFind(id); if(!x)return;
    if(x.tier!==sl.dataset.t){spToast('Этот спонсор относится к категории «'+SPT[x.tier].n+'»'); spRender(); return}
    spAct({a:'place',id:id,slot:+sl.dataset.i});
  });
}

/* ---------- budget & base bookings ---------- */
var D_MIN='1662-11-09', D_MAX='1662-12-31', bdFormOpen=false, bkOpen=null, bkForm={from:'1662-12-01',to:'1662-12-08'}, BKS={sort:'beds',n:4};
function dfmt(s){var a=String(s).split('-');return a[2]+'.'+a[1]+'.'+a[0]}
function dshort(s){var a=String(s).split('-');return a[2]+'.'+a[1]}
function dutc(s){var a=s.split('-');return Date.UTC(+a[0],+a[1]-1,+a[2])}
function nightsBetween(a,b){return Math.round((dutc(b)-dutc(a))/864e5)}
function plNights(n){var m=n%10,c=n%100;return n+'\u00a0'+((m===1&&c!==11)?'ночь':(m>=2&&m<=4&&(c<10||c>=20))?'ночи':'ночей')}
function okDate(s){return /^\d{4}-\d{2}-\d{2}$/.test(s||'')&&s>=D_MIN&&s<=D_MAX}
function venueById(id){return D.venues.filter(function(v){return v.id===id})[0]}
function stayStr(e){return dshort(e.from)+'\u2013'+dfmt(e.to)+' \u00b7 '+plNights(e.n)}
function bkSum(v,f,t){var n=(okDate(f)&&okDate(t))?nightsBetween(f,t):0;return n>0?plNights(n)+' \u00d7 '+fmt(v.rent)+' = <b>'+money(n*v.rent)+'</b>':'Выезд должен быть позже заезда'}
function bkFormHtml(v){
  return '<form class="bkform" data-v="'+v.id+'"><label>Заезд<input type="date" name="from" min="'+D_MIN+'" max="'+D_MAX+'" value="'+esc(bkForm.from)+'" required></label><label>Выезд<input type="date" name="to" min="'+D_MIN+'" max="'+D_MAX+'" value="'+esc(bkForm.to)+'" required></label><div class="bksum">'+bkSum(v,bkForm.from,bkForm.to)+'</div><div class="bkact"><button type="submit" class="fbtn on">Забронировать</button><button type="button" class="fbtn" data-act="bk_cancel">Отмена</button></div></form>';
}
function bkBox(v){
  var lk=(D.sched.blocks||[]).filter(function(k){return k.v===v.id&&k.base})[0];
  if(lk)return '<div class="bkbox locked"><div class="bkstay"><span class="bkd">'+shFlag(lk.b,32)+'<span>'+esc(lk.note)+'</span></span></div></div>';
  if(!v.rent)return '<div class="bkbox"><div class="bkprice">Цена по запросу</div></div>';
  var h='<div class="bkbox">';
  if(SPS){
    SPS.stays.filter(function(e){return e.v===v.id}).sort(function(a,b){return a.from<b.from?-1:1}).forEach(function(e){
      h+='<div class="bkstay"><span class="bkd">'+ic('bed')+'<span>'+stayStr(e)+'</span></span><b>'+money(e.a)+'</b><button type="button" class="spdx" data-act="bk_rm" data-id="'+esc(e.id)+'" aria-label="Снять бронь">\u2715</button></div>';
    });
    h+=(bkOpen===v.id)?bkFormHtml(v):'<button type="button" class="bkbtn" data-act="bk_open" data-v="'+v.id+'">+ Забронировать</button>';
  }
  return h+'</div>';
}
function bkInfoHtml(){
  if(!SPS)return 'Загрузка броней\u2026';
  var st=SPS.stays,tot=0,nn=0; st.forEach(function(e){tot+=e.a;nn+=e.n});
  if(!st.length)return 'Броней пока нет. Выберите базу и нажмите «Забронировать».';
  return 'Броней: <b>'+st.length+'</b> \u00b7 ночей: <b>'+nn+'</b> \u00b7 итого <b>'+money(tot)+'</b> \u2014 учтено в разделе <a href="#/budget">Бюджет</a>';
}
function bkBind(){
  stStart();
  var L=$('#blist');
  L.addEventListener('click',function(e){
    var b=e.target.closest('[data-act]'); if(!b)return; var a=b.dataset.act;
    if(a==='bk_open'){bkOpen=+b.dataset.v; renderBases(BKS.sort,BKS.n); return}
    if(a==='bk_cancel'){bkOpen=null; renderBases(BKS.sort,BKS.n); return}
    if(a==='bk_rm'){ if(window.confirm('Снять бронь?'))spAct({a:'stay_remove',id:b.dataset.id}); return}
  });
  L.addEventListener('input',function(e){
    var f=e.target.closest('.bkform'); if(!f)return;
    bkForm.from=f.elements.from.value; bkForm.to=f.elements.to.value;
    f.querySelector('.bksum').innerHTML=bkSum(venueById(+f.dataset.v),bkForm.from,bkForm.to);
  });
  L.addEventListener('submit',function(e){
    var f=e.target.closest('.bkform'); if(!f)return; e.preventDefault();
    var id=+f.dataset.v;
    if(!okDate(bkForm.from)||!okDate(bkForm.to)){spToast('Даты должны быть с 09.11.1662 по 31.12.1662.');return}
    if(nightsBetween(bkForm.from,bkForm.to)<=0){spToast('Дата выезда должна быть позже даты заезда.');return}
    bkOpen=null;
    spAct({a:'stay_add',v:id,from:bkForm.from,to:bkForm.to}).then(function(ok){ if(ok)spToast('База забронирована.'); else{bkOpen=id; renderBases(BKS.sort,BKS.n)} });
  });
}
function budget(){
  return '<span class="kicker">Фестиваль</span><h1>Бюджет Ариокси</h1><p class="lead">Приход (дебет): деньги от спонсоров и частные пожертвования. Расход (кредит): всё, что вы тратите, включая аренду баз. Даты расходов принимаются с 09.11.1662 по 31.12.1662. Данные хранятся на сервере и видны всем.</p><div id="bdw"><p class="spload">Загрузка\u2026</p></div>';
}
function bdPlaced(s){var out=[];['title','big','small'].forEach(function(t){s[t].forEach(function(id){var x=id&&spFind(id);if(x)out.push({x:x,t:t,lk:!!s.locked[id]})})});return out}
function bdRender(){
  var s=SPS, sp=bdPlaced(s), spT=0, conf=0, dn=0, i;
  sp.forEach(function(o){spT+=o.x.amount; if(o.lk)conf+=o.x.amount}); s.don.forEach(function(d){dn+=d.a});
  var inc=spT+dn;
  var ex=[]; s.stays.forEach(function(e){ex.push({k:'stay',e:e,d:e.from,a:e.a})}); s.exp.forEach(function(e){ex.push({k:'exp',e:e,d:e.d,a:e.a})}); (s.svc||[]).forEach(function(e){ex.push({k:'svc',e:e,d:e.d,a:e.a})});
  ex.sort(function(a,b){return a.d<b.d?-1:a.d>b.d?1:0});
  var out=0; ex.forEach(function(r){out+=r.a});
  var bal=inc-out;
  var h='<div class="bdsum"><div class="bdbox in"><span>Приход (дебет)</span><b>'+money(inc)+'</b></div><div class="bdbox out"><span>Расход (кредит)</span><b>'+money(out)+'</b></div><div class="bdbox bal '+(bal<0?'neg':'pos')+'"><span>Баланс</span><b>'+(bal>0?'+':bal<0?'\u2212':'')+money(Math.abs(bal))+'</b></div></div>';
  /* income */
  var hi='<h2 class="sph">Приход <small>дебет: спонсоры и пожертвования</small></h2>';
  hi+='<h3 class="bdh">'+ic('handshake')+' Спонсоры</h3>';
  if(!sp.length)hi+='<p class="bdempty">Спонсоры ещё не выбраны.</p>';
  sp.forEach(function(o){hi+='<div class="bdrow"><span class="bdimg">'+spEmb(o.x)+'</span><div class="bdt"><b>'+esc(o.x.name)+'</b><small>'+SPT[o.t].n+' \u00b7 '+(o.lk?'подтверждён':'ожидает подтверждения')+'</small></div><span class="bda in">'+(o.x.amount>0?'+'+money(o.x.amount):'Бартер')+'</span></div>'});
  hi+='<h3 class="bdh">'+ic('heart')+' Пожертвования</h3>';
  if(!s.don.length)hi+='<p class="bdempty">Пожертвований пока нет.</p>';
  s.don.forEach(function(d){hi+='<div class="bdrow"><span class="bdimg ico">'+ic('coins')+'</span><div class="bdt"><b>'+(d.n?esc(d.n):'Аноним')+'</b><small>Частное пожертвование</small></div><span class="bda in">+'+money(d.a)+'</span></div>'});
  hi+='<div class="bdtot"><span>Итого приход</span><b>'+money(inc)+'</b></div>';
  if(spT>conf)hi+='<p class="bdnote">Из них не подтверждено: '+money(spT-conf)+'. Подтвердить спонсоров можно на <a href="#/sponsors">странице спонсоров</a>.</p>';
  else hi+='<p class="bdnote">Изменить состав можно на <a href="#/sponsors">странице спонсоров</a>.</p>';
  /* expense */
  var ho='<h2 class="sph">Расход <small>кредит: статьи расходов и проживание на базах</small></h2>';
  if(!ex.length)ho+='<p class="bdempty">Расходов пока нет. Нажмите «+», чтобы добавить статью.</p>';
  ex.forEach(function(r){
    if(r.k==='stay'){var v=venueById(r.e.v); ho+='<div class="bdrow"><span class="bdimg ico">'+ic('bed')+'</span><div class="bdt"><b>Проживание: <a href="#/bases">'+esc(v?v.name:'база')+'</a></b><small>'+stayStr(r.e)+'</small></div><span class="bda out">\u2212'+money(r.a)+'</span><button type="button" class="spdx" data-act="bd_stay_rm" data-id="'+esc(r.e.id)+'" aria-label="Снять бронь">\u2715</button></div>'}
    else if(r.k==='svc'){var f=svFind(r.e.i); ho+='<div class="bdrow"><span class="bdimg ico">'+ic('bell')+'</span><div class="bdt"><b>Услуга: '+esc(f?f.i.name:r.e.i)+'</b><small><a href="#/services/'+esc(r.e.c)+'">'+esc(f?f.c.name:'')+'</a> \u00b7 '+dfmt(r.e.d)+(r.e.q>1?' \u00b7 '+r.e.q+' \u00d7 '+fmt(r.e.u)+' GP':'')+'</small></div><span class="bda out">\u2212'+money(r.a)+'</span><button type="button" class="spdx" data-act="bd_svc_rm" data-id="'+esc(r.e.id)+'" aria-label="Отменить заказ">\u2715</button></div>'}
    else ho+='<div class="bdrow"><span class="bdimg ico">'+ic('coins')+'</span><div class="bdt"><b>'+esc(r.e.t)+'</b><small>'+dfmt(r.e.d)+'</small></div><span class="bda out">\u2212'+money(r.a)+'</span><button type="button" class="spdx" data-act="bd_rm" data-id="'+esc(r.e.id)+'" aria-label="Удалить">\u2715</button></div>';
  });
  if(bdFormOpen)ho+='<form class="spform bdform" id="bdform"><input type="text" id="bdt" maxlength="60" placeholder="Статья расходов" autocomplete="off" required><input type="date" id="bdd" min="'+D_MIN+'" max="'+D_MAX+'" value="1662-12-01" required><input type="number" id="bda" min="1" step="1" placeholder="Сумма, GP" required><button type="submit" class="fbtn on">Добавить</button><button type="button" class="fbtn" data-act="bd_cancel">Отмена</button></form>';
  else ho+='<button type="button" class="spplus" data-act="bd_add" aria-label="Добавить статью расходов"><span>+</span><small>Добавить статью расходов</small></button>';
  ho+='<div class="bdtot"><span>Итого расход</span><b>'+money(out)+'</b></div><p class="bdnote">Проживание добавляется автоматически при бронировании базы на <a href="#/bases">странице баз</a>, а услуги компаний при заказе на странице <a href="#/services">Сервисы</a>.</p>';
  h+='<div class="bdgrid"><section class="bdcol in">'+hi+'</section><section class="bdcol out">'+ho+'</section></div>';
  $('#bdw').innerHTML=h;
}
function bdBind(){
  stStart();
  var w=$('#bdw');
  w.addEventListener('click',function(e){
    var b=e.target.closest('[data-act]'); if(!b)return; var a=b.dataset.act;
    if(a==='bd_add'){bdFormOpen=true; bdRender(); var f=$('#bdt'); if(f)f.focus(); return}
    if(a==='bd_cancel'){bdFormOpen=false; bdRender(); return}
    if(a==='bd_rm'){spAct({a:'exp_remove',id:b.dataset.id}); return}
    if(a==='bd_svc_rm'){ if(window.confirm('Отменить заказ услуги?'))spAct({a:'svc_remove',id:act.dataset.id}); return}
    if(a==='bd_stay_rm'){ if(window.confirm('Снять бронь?'))spAct({a:'stay_remove',id:b.dataset.id}); return}
  });
  w.addEventListener('submit',function(e){
    if(e.target.id!=='bdform')return; e.preventDefault();
    var t=($('#bdt').value||'').trim(), d=$('#bdd').value, a=Math.floor(+$('#bda').value);
    if(!t){spToast('Укажите название статьи расходов.');return}
    if(!okDate(d)){spToast('Дата должна быть с 09.11.1662 по 31.12.1662.');return}
    if(!(a>=1)){spToast('Укажите сумму от 1 GP.');return}
    bdFormOpen=false;
    spAct({a:'exp_add',t:t,d:d,amt:a}).then(function(ok){ if(!ok){bdFormOpen=true; bdRender(); $('#bdt').value=t; $('#bdd').value=d; $('#bda').value=a} });
  });
}


/* ---------- schedule ---------- */
var FLAGK={'01':'krenerlon','02':'tvaansin','03':'atgate','04':'liga','05':'volnye_plemena','06':'sindreya','07':'meraantis','08':'erberdale','09':'frietril','10':'shalron','11':'liradiya','12':'dzartiya'};
var SHORTN={'01':'Амара','02':'Ариокси','03':'Эдриан Вейл','04':'Три Ласточки','05':'Эсфия Бум','06':'Валесса','07':'Морвейн','08':'Раэль и Изабель','09':'Элиар','10':'Броггар','11':'Клыки Бури','12':'Рашид'};
var SH={bard:'02',kind:'m'};
try{ var _sb=localStorage.getItem('festival-sched-bard'); if(_sb&&FLAGK[_sb])SH.bard=_sb; var _sk=localStorage.getItem('festival-sched-kind'); if(_sk==='p'||_sk==='m')SH.kind=_sk }catch(e){}
function shFlag(no,sz){return '<img class="shflag" src="img/flags/'+FLAGK[no]+'_'+(sz||64)+'.png" alt="" loading="lazy">'}
function bardByNo(no){return D.bards.filter(function(b){return b.no===no})[0]}
function bardCol(no){var b=bardByNo(no);return (b&&b.colorHex&&b.colorHex[0])||'#e6c36a'}
function shBlock(v){return (D.sched.blocks||[]).filter(function(k){return k.v===v&&k.stage})[0]}
function shDistricts(){var o=[],m={};D.venues.forEach(function(v){if(!m[v.district]){m[v.district]=[];o.push(v.district)}m[v.district].push(v)});return o.map(function(d){return {n:d,v:m[d]}})}
function schedule(){
  var opts=D.bards.map(function(b){return '<option value="'+b.no+'"'+(b.no===SH.bard?' selected':'')+'>'+b.no+' \u00b7 '+esc(SHORTN[b.no])+' ('+esc(b.country)+')</option>'}).join('');
  return '<span class="kicker">Первый тур \u00b7 1\u20137 декабря 1662</span><h1>Расписание выступлений</h1><p class="lead">Общая сетка всех двадцати площадок. Нажмите на свободную клетку и выберите в меню тип выступления: обязательное или частное. По умолчанию вы бронируете за Ариокси; остальных участников отмечаем так же, переключив список. Занятая клетка снимается нажатием на неё. Данные общие и хранятся на сервере.</p>'+
  '<div class="shbar"><label>Бронирую за<select id="shb">'+opts+'</select></label></div>'+
  '<div id="shw"><p class="spload">Загрузка\u2026</p></div>';
}
function shCount(no){var c={m:0,p:0,small:0,big:0,dist:{},days:{},dup:[]};(SPS.sched||[]).forEach(function(e){if(e.b!==no)return; var v=venueById(e.v); if(e.k==='m'){c.m++; if(v.stage==='big')c.big++; else c.small++; c.dist[v.district]=1} else c.p++; if(c.days[e.d])c.dup.push(e.d); c.days[e.d]=1}); c.nd=Object.keys(c.dist).length; return c}
function shProg(){
  var no=SH.bard, c=shCount(no), b=bardByNo(no);
  function chip(ok,t,warn){return '<span class="shchip'+(ok?' ok':'')+(warn?' warn':'')+'">'+(ok?'\u2713 ':'')+t+'</span>'}
  var h='<div class="shprog" style="--c:'+bardCol(no)+'">'+shFlag(no,128)+'<div class="shpn"><b>'+esc(SHORTN[no])+'</b><small>'+esc(b.country)+'</small></div><div class="shpc">';
  h+=chip(c.m===5,'Обязательных: '+c.m+'\u00a0/\u00a05',c.m>5);
  h+=chip(c.small===4,'малые сцены: '+c.small+'\u00a0/\u00a04',c.small>4);
  h+=chip(c.big===1,'большая сцена: '+c.big+'\u00a0/\u00a01',c.big>1);
  h+=chip(c.nd>=2,'районов: '+c.nd+' (нужно от 2)',false);
  h+='<span class="shchip">Частных: '+c.p+'</span>';
  if(c.dup.length)h+='<span class="shchip warn">Два выступления в один день: '+c.dup.map(function(d){return d+'\u00a0дек'}).join(', ')+'</span>';
  if(no==='04')h+='<span class="shchip">Дом Семи Струн закреплён до 31.12.1662</span>';
  return h+'</div></div>';
}
function shRender(){
  var _m=document.querySelector('.shmenu'); if(_m)_m.hidden=true;
  var s=SPS, days=D.sched.days, h='';
  h+=shProg();
  h+='<div class="shwrap"><table class="sht"><thead><tr><th class="shv">Площадка</th>'+days.map(function(d){return '<th>'+d+'<small>дек</small></th>'}).join('')+'</tr></thead><tbody>';
  var map={}; (s.sched||[]).forEach(function(e){map[e.v+'_'+e.d]=e});
  shDistricts().forEach(function(g){
    var col=(DIST_COL[g.n]||['#4a3a8a'])[0];
    h+='<tr class="shd"><th colspan="'+(days.length+1)+'" style="--dc:'+col+'">'+esc(g.n)+'</th></tr>';
    g.v.forEach(function(v){
      var bl=shBlock(v.id);
      h+='<tr><th class="shv"><a href="#/venues/'+v.id+'"><span class="shn">'+String(v.id).padStart(2,'0')+'</span><span class="shvt"><b>'+esc(v.name)+'</b><small>'+(v.stage==='big'?'большая сцена':'малая сцена')+' \u00b7 '+fmt(v.capacity)+' зрит.</small></span></a></th>';
      days.forEach(function(d){
        if(bl){h+='<td class="blk" style="--c:'+bardCol(bl.b)+'" title="'+esc(bl.note)+'">'+shFlag(bl.b,64)+'<span>'+esc(SHORTN[bl.b])+'</span></td>'; return}
        var e=map[v.id+'_'+d];
        if(e){h+='<td class="bk'+(e.b===SH.bard?' mine':'')+'" style="--c:'+bardCol(e.b)+'" data-id="'+esc(e.id)+'" title="'+esc(SHORTN[e.b]+' \u2014 '+(e.k==='m'?'обязательное':'частное')+'. Нажмите, чтобы снять')+'">'+shFlag(e.b,64)+'<span>'+esc(SHORTN[e.b])+'</span><i>'+(e.k==='m'?'\u2605':'\u266a')+'</i></td>'}
        else h+='<td class="em" data-v="'+v.id+'" data-d="'+d+'"><span>+</span></td>';
      });
      h+='</tr>';
    });
  });
  h+='</tbody></table></div>';
  /* legend */
  h+='<div class="shleg">'+D.bards.map(function(b){var c=shCount(b.no); return '<span class="shl" style="--c:'+bardCol(b.no)+'">'+shFlag(b.no,32)+'<b>'+esc(SHORTN[b.no])+'</b><em>'+c.m+'\u2605 '+c.p+'\u266a</em></span>'}).join('')+'<span class="shl note">\u2605 обязательное \u00b7 \u266a частное</span></div>';
  $('#shw').innerHTML=h;
}
function shBind(){
  stStart();
  var w=$('#shw');
  $('#shb').addEventListener('change',function(){SH.bard=this.value; try{localStorage.setItem('festival-sched-bard',SH.bard)}catch(e){} if(SPS)shRender()});
  var menu=document.createElement('div'); menu.className='shmenu'; menu.hidden=true; menu.innerHTML='<div class="shmt"></div><button type="button" data-k="m">\u2605 Обязательное</button><button type="button" data-k="p">\u266a Частное</button><button type="button" class="x" data-k="">Отмена</button>'; document.body.appendChild(menu);
  var mv=null; function mclose(){menu.hidden=true; mv=null; var o=document.querySelector('td.em.sel'); if(o)o.classList.remove('sel')}
  menu.addEventListener('click',function(e){var b=e.target.closest('button'); if(!b||!mv)return; var q=mv; mclose(); if(b.dataset.k)spAct({a:'sched_add',v:q.v,d:q.d,b:SH.bard,k:b.dataset.k})});
  document.addEventListener('click',function(e){if(menu.hidden)return; if(e.target.closest('.shmenu')||e.target.closest('td.em'))return; mclose()});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')mclose()});
  w._mclose=mclose;
  w.addEventListener('click',function(e){
    var em=e.target.closest('td.em'); 
    if(em){
      var vv=venueById(+em.dataset.v); mclose(); mv={v:+em.dataset.v,d:+em.dataset.d}; em.classList.add('sel');
      menu.querySelector('.shmt').innerHTML='<b>'+esc(SHORTN[SH.bard])+'</b><small>'+esc(vv.name)+', '+mv.d+' декабря</small>';
      var r=em.getBoundingClientRect(); menu.hidden=false;
      var mw=menu.offsetWidth, mh=menu.offsetHeight;
      var left=Math.max(8,Math.min(window.innerWidth-mw-8,r.left+r.width/2-mw/2)), top=r.bottom+6; if(top+mh>window.innerHeight-8)top=Math.max(8,r.top-mh-6);
      menu.style.left=left+'px'; menu.style.top=top+'px'; return}
    var bk=e.target.closest('td.bk');
    if(bk){var en=(SPS.sched||[]).filter(function(x){return x.id===bk.dataset.id})[0]; if(!en)return; var v=venueById(en.v);
      if(window.confirm('Снять бронь: '+SHORTN[en.b]+', '+v.name+', '+en.d+' декабря?'))spAct({a:'sched_remove',id:en.id})}
  });
}


/* ---------- team ---------- */
var tmPosForm=false, tmPplForm=false, tmDrag=null;
function tmHue(s){var h=0;for(var i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))%360;return h}
function tmAv(p){return '<span class="tmav" style="--h:'+tmHue(p.id+p.n)+'">'+esc((p.n||'?').charAt(0).toUpperCase())+'</span>'}
function tmAll(s){
  var out=[],ids={};
  ((D.team&&D.team.people)||[]).forEach(function(p){ids[p.id]=1; out.push({id:p.id,name:p.name,note:p.note||'',image:p.image||'',fixed:true})});
  (s.tppl||[]).forEach(function(p){ if(!ids[p.id])out.push({id:p.id,name:p.n,note:p.r||'',image:'',fixed:false})});
  return out;
}
function tmPerson(s,id){return tmAll(s).filter(function(x){return x.id===id})[0]}
function tmPosOf(s,pid){return s.tasg.filter(function(a){return a.p===pid}).map(function(a){return s.tpos.filter(function(x){return x.id===a.s})[0]}).filter(Boolean)}
function tmPeopleOf(s,sid){return s.tasg.filter(function(a){return a.s===sid}).map(function(a){return tmPerson(s,a.p)}).filter(Boolean)}
function tmLeft(s){
  var h='<div class="tmpos">';
  s.tpos.forEach(function(pos){
    var pl=tmPeopleOf(s,pos.id);
    h+='<div class="tmslot'+(pl.length?' full':'')+'" data-s="'+esc(pos.id)+'"><div class="tmsh"><span class="tmsn">'+esc(pos.n)+'</span><span class="tmsc">'+pl.length+'</span><button type="button" class="tmrm" data-act="tpos_rm" data-id="'+esc(pos.id)+'" aria-label="Удалить должность">\u2715</button></div>';
    if(!pl.length)h+='<div class="tmempty">Не назначен \u00b7 нажмите на человека справа или перетащите сюда</div>';
    else h+='<div class="tmgrid">'+pl.map(function(p){return '<div class="tmt tmpic"><span class="spsq">'+spEmb(p)+'<button type="button" class="spx" data-act="tunset" data-p="'+esc(p.id)+'" data-s="'+esc(pos.id)+'" aria-label="Снять с должности">\u2715</button></span><span class="spname">'+esc(p.name)+'</span></div>'}).join('')+'</div>';
    h+='</div>';
  });
  if(tmPosForm)h+='<form class="spform" id="tmposform"><input type="text" id="tmpn" maxlength="40" placeholder="Название должности" autocomplete="off" required><button type="submit" class="fbtn on">Добавить</button><button type="button" class="fbtn" data-act="tpos_cancel">Отмена</button></form>';
  else h+='<button type="button" class="spplus" data-act="tpos_add" aria-label="Добавить должность"><span>+</span><small>Добавить должность</small></button>';
  return h+'</div>';
}
function tmRight(s){
  var h='<div class="sppool tmpic">';
  tmAll(s).forEach(function(p){
    var ps=tmPosOf(s,p.id);
    h+='<div class="spcard tmcard" role="button" data-p="'+esc(p.id)+'" draggable="true" tabindex="0" title="'+esc(p.name)+' \u2014 нажмите, чтобы выбрать должность"><span class="spsq">'+spEmb(p)+(ps.length?'<span class="tmbadge">'+ps.length+'</span>':'')+(p.fixed?'':'<button type="button" class="spx" data-act="tppl_rm" data-id="'+esc(p.id)+'" aria-label="Убрать человека">\u2715</button>')+'</span><span class="spname">'+esc(p.name)+'</span><span class="tmrole">'+(ps.length?ps.map(function(x){return esc(x.n)}).join(', '):(p.note?esc(p.note):'без должности'))+'</span></div>';
  });
  h+='</div>';
  if(tmPplForm)h+='<form class="spform" id="tmpplform"><input type="text" id="tmhn" maxlength="40" placeholder="Имя" autocomplete="off" required><input type="text" id="tmhr" maxlength="60" placeholder="Заметка (необязательно)" autocomplete="off"><button type="submit" class="fbtn on">Добавить</button><button type="button" class="fbtn" data-act="tppl_cancel">Отмена</button></form>';
  else h+='<button type="button" class="spplus" style="margin-top:1rem" data-act="tppl_add" aria-label="Добавить человека"><span>+</span><small>Добавить человека</small></button>';
  return h;
}

function team(){
  return '<span class="kicker">Фестиваль</span><h1>Команда Ариокси</h1><p class="lead">Слева должности, справа люди. Нажмите на человека (или его фото) и выберите должность либо перетащите его на нужную. Один человек может занимать несколько должностей. Кнопка «+» добавляет новую должность или нового человека. Данные общие и хранятся на сервере.</p>'+
  '<div class="spwrap" id="tmw"><div class="spcol"><h2 class="sph">Должности <small>кто за что отвечает</small></h2><div id="tml"><p class="spload">Загрузка\u2026</p></div></div><div class="spcol"><h2 class="sph">Люди <small>нажмите на человека, чтобы выбрать должность</small></h2><div id="tmr"></div></div></div>';
}
function tmRender(){ if(!SPS||!$('#tml'))return; $('#tml').innerHTML=tmLeft(SPS); $('#tmr').innerHTML=tmRight(SPS)}
function tmBind(){
  stStart(); tmPosForm=false; tmPplForm=false;
  var w=$('#tmw');
  var menu=document.createElement('div'); menu.className='shmenu tmmenu'; menu.hidden=true; document.body.appendChild(menu);
  var mp=null;
  function mclose(){menu.hidden=true; mp=null}
  function mopen(card){
    var s=SPS; if(!s)return; var p=tmPerson(s,card.dataset.p); if(!p)return; mp=p.id;
    var has={}; s.tasg.forEach(function(a){if(a.p===p.id)has[a.s]=1});
    menu.innerHTML='<div class="shmt"><b>'+esc(p.name)+'</b><small>Выберите должность</small></div>'+s.tpos.map(function(x){return '<button type="button" data-s="'+esc(x.id)+'">'+(has[x.id]?'\u2713 ':'')+esc(x.n)+'</button>'}).join('')+'<button type="button" class="x" data-s="">Закрыть</button>';
    menu.hidden=false; var r=card.getBoundingClientRect(), mw=menu.offsetWidth, mh=menu.offsetHeight;
    var left=Math.max(8,Math.min(window.innerWidth-mw-8,r.left+r.width/2-mw/2)), top=r.bottom+6; if(top+mh>window.innerHeight-8)top=Math.max(8,window.innerHeight-mh-8);
    menu.style.left=left+'px'; menu.style.top=top+'px';
  }
  menu.addEventListener('click',function(e){var b=e.target.closest('button'); if(!b||!mp)return; var p=mp, sid=b.dataset.s; mclose(); if(sid)spAct({a:'tasg_toggle',p:p,s:sid})});
  document.addEventListener('click',function(e){if(menu.hidden)return; if(e.target.closest('.tmmenu')||e.target.closest('.tmcard'))return; mclose()});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')mclose()});
  w.addEventListener('click',function(e){
    var act=e.target.closest('[data-act]'); var s=SPS; if(!s)return;
    if(act){
      var a=act.dataset.act;
      if(a==='tpos_add'){tmPosForm=true; tmRender(); var f=$('#tmpn'); if(f)f.focus(); return}
      if(a==='tpos_cancel'){tmPosForm=false; tmRender(); return}
      if(a==='tppl_add'){tmPplForm=true; tmRender(); var f2=$('#tmhn'); if(f2)f2.focus(); return}
      if(a==='tppl_cancel'){tmPplForm=false; tmRender(); return}
      if(a==='tpos_rm'){var ps=s.tpos.filter(function(x){return x.id===act.dataset.id})[0]; var n=tmPeopleOf(s,act.dataset.id).length; if(window.confirm('Удалить должность «'+(ps?ps.n:'')+'»'+(n?' (назначено людей: '+n+')':'')+'?'))spAct({a:'tpos_remove',id:act.dataset.id}); return}
      if(a==='tppl_rm'){var pp=tmPerson(s,act.dataset.id); if(window.confirm('Убрать из списка: '+(pp?pp.name:'')+'?'))spAct({a:'tppl_remove',id:act.dataset.id}); return}
      if(a==='tunset'){spAct({a:'tasg_unset',p:act.dataset.p,s:act.dataset.s}); return}
    }
    var c=e.target.closest('.tmcard'); if(c){ if(!menu.hidden&&mp===c.dataset.p){mclose(); return} mopen(c) }
  });
  w.addEventListener('keydown',function(e){if((e.key==='Enter'||e.key===' ')&&e.target.classList.contains('tmcard')){e.preventDefault(); mopen(e.target)}});
  w.addEventListener('submit',function(e){
    e.preventDefault();
    if(e.target.id==='tmposform'){var n=($('#tmpn').value||'').trim(); if(!n)return; tmPosForm=false; spAct({a:'tpos_add',n:n}).then(function(ok){if(!ok){tmPosForm=true; tmRender(); $('#tmpn').value=n}})}
    else if(e.target.id==='tmpplform'){var n2=($('#tmhn').value||'').trim(), r2=($('#tmhr').value||'').trim(); if(!n2)return; tmPplForm=false; spAct({a:'tppl_add',n:n2,r:r2}).then(function(ok){if(!ok){tmPplForm=true; tmRender(); $('#tmhn').value=n2; $('#tmhr').value=r2}})}
  });
  w.addEventListener('dragstart',function(e){var c=e.target.closest('.tmcard'); if(!c){e.preventDefault();return} mclose(); tmDrag=c.dataset.p; e.dataTransfer.setData('text/plain',tmDrag); e.dataTransfer.effectAllowed='copy'});
  w.addEventListener('dragover',function(e){var sl=e.target.closest('.tmslot'); if(sl){e.preventDefault(); sl.classList.add('over')}});
  w.addEventListener('dragleave',function(e){var sl=e.target.closest('.tmslot'); if(sl)sl.classList.remove('over')});
  w.addEventListener('drop',function(e){var sl=e.target.closest('.tmslot'); if(!sl)return; e.preventDefault(); sl.classList.remove('over'); var p=e.dataTransfer.getData('text/plain')||tmDrag; if(p)spAct({a:'tasg_set',p:p,s:sl.dataset.s})});
}


/* ---------- performances (Ariokse) ---------- */
var PF_ME='02', pfOpen=null, pfForm={j:'',s:null}, PF_DISTS=['Арканум','Лазурные Террасы','Сердце','Меднодым','Торговое Кольцо','Застенье'];
var PF_SC=['неудовлетворительно','удовлетворительно','хорошо','выдающееся выступление'];
function pfMine(s){return (s.sched||[]).filter(function(e){return e.b===PF_ME}).sort(function(a,b){return a.d-b.d})}
function pfScore(s,id){return (s.scores||[]).filter(function(x){return x.id===id})[0]}
function pfVote(s,d){return (s.dvotes||[]).filter(function(x){return x.d===d})[0]}
function performances(){
  return '<span class="kicker">Первый тур \u00b7 Ариокси</span><h1>Выступления Ариокси</h1><p class="lead">Все выступления Ариокси из расписания: площадка, судья и его оценка за обязательные выступления, а ниже баллы от районов. Выступления добавляются на странице <a href="#/schedule">Расписание</a>. Оценки и баллы вносит организатор, данные общие и хранятся на сервере.</p><div id="pfw"><p class="spload">Загрузка\u2026</p></div>';
}
function pfSumm(s){
  var mine=pfMine(s), man=mine.filter(function(e){return e.k==='m'}), pri=mine.length-man.length;
  var sc=man.map(function(e){return pfScore(s,e.id)}).filter(Boolean).map(function(x){return x.s});
  var best=sc.length?Math.max.apply(null,sc):null, worst=sc.length?Math.min.apply(null,sc):null;
  var jt=sc.length>=2?best+worst:null, dv=0, dn=0; (s.dvotes||[]).forEach(function(x){dv+=x.p; dn++});
  var total=(jt||0)+dv;
  return {mine:mine,man:man,pri:pri,sc:sc,best:best,worst:worst,jt:jt,dv:dv,dn:dn,total:total,done:(sc.length>=5&&dn>=6)};
}
function pfCard(s,e){
  var v=venueById(e.v), sc=pfScore(s,e.id), man=e.k==='m';
  var h='<div class="pfc'+(man?'':' priv')+'"><div class="pfd"><b>'+e.d+'</b><small>декабря</small></div><div class="pfv"><a href="#/venues/'+v.id+'"><b>'+esc(v.name)+'</b></a><small>'+esc(v.district)+' \u00b7 '+(v.stage==='big'?'большая сцена':'малая сцена')+'</small><span class="pfk '+(man?'m':'p')+'">'+(man?'\u2605 Обязательное':'\u266a Частное')+'</span></div>';
  if(!man)h+='<div class="pfj none"><small>Частное выступление: оценка жюри не выставляется</small></div>';
  else if(pfOpen===e.id){
    h+='<form class="pfform" data-id="'+esc(e.id)+'"><input type="text" name="j" list="pfjudges" maxlength="40" placeholder="Имя судьи" value="'+esc(pfForm.j)+'" autocomplete="off" required><div class="pfsc">'+[0,1,2,3].map(function(n){return '<button type="button" class="pfs s'+n+(pfForm.s===n?' on':'')+'" data-n="'+n+'" title="'+PF_SC[n]+'">'+n+'</button>'}).join('')+'</div><div class="pfact"><button type="submit" class="fbtn on">Сохранить</button><button type="button" class="fbtn" data-act="pf_cancel">Отмена</button></div></form>';
  }
  else if(sc)h+='<div class="pfj"><div class="pfjn"><small>Судья</small><b>'+esc(sc.j)+'</b><small>'+PF_SC[sc.s]+'</small></div><span class="pfb s'+sc.s+'">'+sc.s+'</span><div class="pfe"><button type="button" class="spdx" data-act="pf_edit" data-id="'+esc(e.id)+'" aria-label="Изменить оценку" title="Изменить">\u270e</button><button type="button" class="spdx" data-act="pf_clear" data-id="'+esc(e.id)+'" aria-label="Убрать оценку" title="Убрать">\u2715</button></div></div>';
  else h+='<div class="pfj none"><small>Оценки пока нет</small><button type="button" class="bkbtn" data-act="pf_edit" data-id="'+esc(e.id)+'">+ Внести оценку судьи</button></div>';
  return h+'</div>';
}
function pfRender(){
  if(!SPS||!$('#pfw'))return;
  var s=SPS, S=pfSumm(s), h='';
  var names={}; (s.scores||[]).forEach(function(x){names[x.j]=1});
  h+='<datalist id="pfjudges">'+Object.keys(names).map(function(n){return '<option value="'+esc(n)+'">'}).join('')+'</datalist>';
  function box(l,v,c){return '<div class="bdbox '+(c||'')+'"><span>'+l+'</span><b>'+v+'</b></div>'}
  h+='<div class="bdsum pf4">'+box('Выступлений',S.mine.length+'<small> обяз. '+S.man.length+' \u00b7 частн. '+S.pri+'</small>')+box('Оценки жюри',(S.jt===null?'\u2014':S.jt)+'<small> лучшая '+(S.best===null?'\u2014':S.best)+' + худшая '+(S.worst===null?'\u2014':S.worst)+'</small>','in')+box('Голоса районов',S.dv+'<small> районов: '+S.dn+'\u00a0/\u00a06</small>','in')+box('Всего баллов',S.total+'<small> нужно 6 для второго тура</small>',S.total>=6?'bal pos':'bal')+'</div>';
  if(!S.done)h+='<p class="bdnote pfnote">Итог предварительный: учтены только внесённые оценки и баллы ('+S.sc.length+' из '+S.man.length+' оценок, районов '+S.dn+' из 6). По правилам в зачёт идут оценка за лучшее и за худшее обязательное выступление плюс баллы районов.</p>';
  h+='<h2 class="pfh"><span class="hicon">'+ic('mic')+'</span>Выступления</h2>';
  if(!S.mine.length)h+='<div class="soonbox" style="margin-top:.5rem"><h2>Выступлений пока нет</h2><p>Забронируйте площадки для Ариокси на странице расписания, и они появятся здесь.</p><a class="btn-soon" href="#/schedule">В расписание</a></div>';
  else h+='<div class="pflist">'+S.mine.map(function(e){return pfCard(s,e)}).join('')+'</div>';
  h+='<h2 class="pfh"><span class="hicon">'+ic('heart')+'</span>Голосование районов</h2><p class="muted" style="margin:.2rem 0 1rem">Зрители каждого района голосуют за трёх конкурсантов: 3, 2 или 1 балл. Если Ариокси не вошла в тройку района, ставьте 0. Нажмите на число, чтобы внести баллы; повторное нажатие стирает.</p><div class="pfdist">';
  PF_DISTS.forEach(function(d){
    var col=(DIST_COL[d]||['#4a3a8a'])[0], vt=pfVote(s,d);
    h+='<div class="pfdc" style="--dc:'+col+'"><div class="pfdn">'+esc(d)+'</div><div class="pfdv'+(vt?' set s'+vt.p:'')+'">'+(vt?vt.p:'\u2014')+'</div><small>'+(vt?(vt.p===1?'балл':(vt.p>=2&&vt.p<=3)?'балла':'баллов'):'нет данных')+'</small><div class="pfdb">'+[0,1,2,3].map(function(n){return '<button type="button" class="pfs s'+n+(vt&&vt.p===n?' on':'')+'" data-act="dv" data-d="'+esc(d)+'" data-n="'+n+'">'+n+'</button>'}).join('')+'</div></div>';
  });
  h+='</div><div class="bdtot"><span>Баллы районов, итого</span><b>'+S.dv+'</b></div>';
  $('#pfw').innerHTML=h;
}
function pfBind(){
  stStart(); pfOpen=null; var w=$('#pfw');
  w.addEventListener('click',function(e){
    var act=e.target.closest('[data-act]'); var s=SPS;
    var sb=e.target.closest('.pfform .pfs'); if(sb){pfForm.s=+sb.dataset.n; sb.parentNode.querySelectorAll('.pfs').forEach(function(x){x.classList.toggle('on',x===sb)}); return}
    if(!act||!s)return; var a=act.dataset.act;
    if(a==='pf_edit'){var id=act.dataset.id, ex=pfScore(s,id); pfOpen=id; pfForm={j:ex?ex.j:'',s:ex?ex.s:null}; pfRender(); var f=w.querySelector('.pfform input'); if(f)f.focus(); return}
    if(a==='pf_cancel'){pfOpen=null; pfRender(); return}
    if(a==='pf_clear'){if(window.confirm('Убрать оценку судьи?'))spAct({a:'score_clear',id:act.dataset.id}); return}
    if(a==='dv'){var d=act.dataset.d, n=+act.dataset.n, vt=pfVote(s,d); spAct({a:'dvote_set',d:d,p:(vt&&vt.p===n)?null:n}); return}
  });
  w.addEventListener('input',function(e){if(e.target.name==='j')pfForm.j=e.target.value});
  w.addEventListener('submit',function(e){
    var f=e.target.closest('.pfform'); if(!f)return; e.preventDefault();
    var j=(f.elements.j.value||'').trim(); if(!j){spToast('Укажите имя судьи.');return}
    if(pfForm.s===null){spToast('Выберите оценку от 0 до 3.');return}
    var id=f.dataset.id, sc=pfForm.s; pfOpen=null;
    spAct({a:'score_set',id:id,j:j,s:sc}).then(function(ok){if(!ok){pfOpen=id; pfForm={j:j,s:sc}; pfRender()}});
  });
}


/* ---------- services ---------- */
var svCur=null, svOpen=null, svForm={d:'1662-12-01',q:1,u:0};
function svComp(id){return ((D.svc&&D.svc.companies)||[]).filter(function(c){return c.id===id})[0]}
function svItems(c){var o=[];c.groups.forEach(function(g){g.items.forEach(function(i){o.push(i)})});return o}
function svFind(id){var r=null;D.svc.companies.forEach(function(c){svItems(c).forEach(function(i){if(i.id===id)r={c:c,i:i}})});return r}
function svPrice(i){return i.price===null?'по договорённости':(i.from?'от\u00a0':'')+money(i.price)}
function svSum(i,q,u){q=Math.max(1,Math.min(99,Math.floor(q)||1)); var p=i.from?(+u||i.price):i.price; return q+' \u00d7 '+fmt(p)+' = <b>'+money(q*p)+'</b>'+(i.from?' <em>(цена «от», итог уточняется)</em>':'')}
function services(a){
  svCur=a&&svComp(a)?a:null;
  return '<div id="svw">'+(svCur?'':'<span class="kicker">Фестиваль</span><h1>'+esc(D.svc.title)+'</h1>')+'<p class="spload">Загрузка\u2026</p></div>';
}
function svOrders(s,cid){
  var list=(s.svc||[]).filter(function(e){return !cid||e.c===cid}).sort(function(a,b){return a.d<b.d?-1:a.d>b.d?1:0});
  var tot=0; list.forEach(function(e){tot+=e.a});
  var h='<div class="svo"><h3>'+(cid?'Ваши заказы у этой компании':'Ваши заказы')+'<em>'+(list.length?list.length+' \u00b7 '+money(tot)+' \u00b7 в расходах\u00a0<a href="#/budget">Бюджета</a>':'пока пусто')+'</em></h3>';
  list.forEach(function(e){
    var f=svFind(e.i), c=svComp(e.c);
    h+='<div class="svorow"><span class="svod">'+dshort(e.d)+'</span><div class="bdt"><b>'+esc(f?f.i.name:e.i)+'</b><small><a href="#/services/'+esc(e.c)+'">'+esc(c?c.name:'')+'</a> \u00b7 '+dfmt(e.d)+(e.q>1?' \u00b7 '+e.q+' \u00d7 '+fmt(e.u)+' GP':'')+'</small></div><span class="bda out">'+money(e.a)+'</span><button type="button" class="spdx" data-act="sv_rm" data-id="'+esc(e.id)+'" aria-label="Отменить заказ">\u2715</button></div>';
  });
  return h+'</div>';
}
function svForm_(i){
  return '<tr class="svfr"><td colspan="3"><form class="svform" data-i="'+esc(i.id)+'"><label>Дата<input type="date" name="d" min="'+D_MIN+'" max="'+D_MAX+'" value="'+esc(svForm.d)+'" required></label><label>Количество<input type="number" name="q" min="1" max="99" step="1" value="'+svForm.q+'" required></label>'+(i.from?'<label>Цена за единицу, GP<input type="number" name="u" min="'+i.price+'" step="1" value="'+(svForm.u||i.price)+'" required></label>':'')+'<div class="svsum">'+svSum(i,svForm.q,svForm.u)+'</div><div class="bkact"><button type="submit" class="fbtn on">Заказать</button><button type="button" class="fbtn" data-act="sv_cancel">Отмена</button></div></form></td></tr>';
}
function svRender(){
  if(!SPS||!$('#svw'))return;
  var s=SPS, h='', Dd=D.svc;
  if(!svCur){
    h+='<span class="kicker">Фестиваль</span><h1>'+esc(Dd.title)+'</h1><p class="lead">'+esc(Dd.lead)+'</p>';
    h+=svOrders(s,null);
    Dd.cats.forEach(function(ct,ci){
      var cs=Dd.companies.filter(function(c){return c.cat===ci}); if(!cs.length)return;
      h+='<h2 class="svh">'+['I','II','III','IV','V','VI'][ci]+'. '+esc(ct)+'</h2><div class="svgrid">'+cs.map(function(c){
        var ps=svItems(c).filter(function(i){return i.price!==null}).map(function(i){return i.price}), mn=ps.length?Math.min.apply(null,ps):null, n=svItems(c).length;
        return '<a class="svcard" href="#/services/'+c.id+'"><span class="spsq"><img src="'+esc(c.image)+'" alt="'+esc(c.name)+'" loading="lazy"></span><span class="svb"><b>'+esc(c.name)+'</b><small>'+esc(c.tagline)+'</small><span class="svm">'+n+' услуг'+(mn!==null?' \u00b7 от\u00a0'+money(mn):'')+'</span></span></a>';
      }).join('')+'</div>';
    });
    h+='<section class="fs svgen"><h2>Общие условия предоставления услуг</h2><ul class="reflist">'+Dd.general.map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ul></section>';
  } else {
    var c=svComp(svCur);
    h+='<a class="back" href="#/services">\u2190 Все сервисы</a><div class="svhead"><div class="spsq zoom"><img src="'+esc(c.image)+'" alt="'+esc(c.name)+'"></div><div><span class="kicker">'+['I','II','III','IV','V','VI'][c.cat]+'. '+esc(Dd.cats[c.cat])+'</span><h1>'+esc(c.name)+'</h1><p class="svtag">'+esc(c.tagline)+'</p>'+c.desc.map(function(p){return '<p>'+esc(p)+'</p>'}).join('')+'</div></div>';
    c.groups.forEach(function(g){
      h+='<h3 class="svgt">'+(g.title?esc(g.title):'Услуги и стоимость')+'</h3><table class="svt"><tbody>';
      g.items.forEach(function(i){
        h+='<tr><td class="svn">'+esc(i.name)+'</td><td class="svp">'+svPrice(i)+'</td><td class="svk">'+(i.price===null?'<span class="svdog">договорная</span>':(svOpen===i.id?'<button type="button" class="fbtn" data-act="sv_cancel">Отмена</button>':'<button type="button" class="bkbtn" data-act="sv_open" data-id="'+esc(i.id)+'">+ Заказать</button>'))+'</td></tr>';
        if(svOpen===i.id)h+=svForm_(i);
      });
      h+='</tbody></table>';
    });
    if(c.notes.length)h+='<div class="svnotes">'+c.notes.map(function(n){return '<p>'+esc(n)+'</p>'}).join('')+'</div>';
    h+=svOrders(s,c.id);
  }
  $('#svw').innerHTML=h;
}
function svBind(){
  stStart(); svOpen=null;
  var w=$('#svw');
  w.addEventListener('click',function(e){
    var act=e.target.closest('[data-act]'); if(!act||!SPS)return; var a=act.dataset.act;
    if(a==='sv_open'){var f=svFind(act.dataset.id); svOpen=act.dataset.id; svForm.q=1; svForm.u=f.i.price||0; svRender(); return}
    if(a==='sv_cancel'){svOpen=null; svRender(); return}
    if(a==='sv_rm'){if(window.confirm('Отменить заказ?'))spAct({a:'svc_remove',id:act.dataset.id}); return}
  });
  w.addEventListener('input',function(e){
    var f=e.target.closest('.svform'); if(!f)return;
    svForm.d=f.elements.d.value; svForm.q=+f.elements.q.value; if(f.elements.u)svForm.u=+f.elements.u.value;
    f.querySelector('.svsum').innerHTML=svSum(svFind(f.dataset.i).i,svForm.q,svForm.u);
  });
  w.addEventListener('submit',function(e){
    var f=e.target.closest('.svform'); if(!f)return; e.preventDefault();
    var id=f.dataset.i, it=svFind(id).i, q=Math.floor(+f.elements.q.value), d=f.elements.d.value, u=f.elements.u?Math.floor(+f.elements.u.value):it.price;
    if(!okDate(d)){spToast('Дата должна быть с 09.11.1662 по 31.12.1662.');return}
    if(!(q>=1&&q<=99)){spToast('Количество от 1 до 99.');return}
    if(it.from&&!(u>=it.price)){spToast('Цена не может быть ниже '+fmt(it.price)+' GP.');return}
    svOpen=null;
    spAct({a:'svc_add',i:id,d:d,q:q,u:u}).then(function(ok){if(ok)spToast('Заказ добавлен в расходы.'); else{svOpen=id; svRender()}});
  });
}

function notFound(){return '<h1>Не найдено</h1><p><a href="#/">На главную</a></p>'}

/* ---------- router ---------- */
function route(){
  var h=location.hash.replace(/^#\/?/,'').split('/'); var r=h[0]||'home', a=h[1];
  var el=null, section=r;
  document.querySelectorAll('.shmenu').forEach(function(m){m.remove()});
  if(r==='home')view.innerHTML=home();
  else if(r==='bards')view.innerHTML=a?bard(a):bards();
  else if(r==='songs')view.innerHTML=songs();
  else if(r==='venues'){ if(a)view.innerHTML=venue(a); else{view.innerHTML=venues(); renderVenueList(''); function setD(d){document.querySelectorAll('#vf .fbtn').forEach(function(x){x.classList.toggle('on',x.dataset.d===d)});document.querySelectorAll('.hot').forEach(function(x){x.classList.toggle('on',x.dataset.d===d)});renderVenueList(d); if(d){var t=$('#vf');t.scrollIntoView({behavior:'smooth',block:'start'})}} $('#vf').addEventListener('click',function(e){var b=e.target.closest('.fbtn');if(!b)return;setD(b.dataset.d)}); document.querySelectorAll('.hot').forEach(function(h){h.addEventListener('click',function(){setD(h.classList.contains('on')?'':h.dataset.d)})})} }
  else if(r==='bases'){ view.innerHTML=bases(); var sort='beds'; var inp=$('#team'); renderBases(sort,+inp.value); bkBind(); inp.addEventListener('input',function(){renderBases(sort,+inp.value||0)}); $('#bf').addEventListener('click',function(e){var b=e.target.closest('.fbtn');if(!b)return;sort=b.dataset.s;this.querySelectorAll('.fbtn').forEach(function(x){x.classList.toggle('on',x===b)});renderBases(sort,+inp.value||0)}); }
  else if(r==='rules')view.innerHTML=rules();
  else if(r==='sponsors'){view.innerHTML=sponsors(); spBind()}
  else if(r==='schedule'){view.innerHTML=schedule(); shBind()}
  else if(r==='services'){view.innerHTML=services(a); svBind()}
  else if(r==='performances'){view.innerHTML=performances(); pfBind()}
  else if(r==='team'){view.innerHTML=team(); tmBind()}
  else if(r==='budget'){view.innerHTML=budget(); bdBind()}
  else if(r==='expenses'){location.hash='#/budget'; return}
  else if(SOON[r])view.innerHTML=soon(r);
  else if(r==='prizes')view.innerHTML=prizes();
  else if(r==='odds'){view.innerHTML=odds(); odBind()}
  else if(r==='activities'){view.innerHTML=activities(); $('#ef').addEventListener('click',function(e){var b=e.target.closest('.fbtn');if(!b)return;this.querySelectorAll('.fbtn').forEach(function(x){x.classList.toggle('on',x===b)});$('#evlist').innerHTML=evCards(b.dataset.c)})}
  else view.innerHTML=notFound();
  document.querySelectorAll('#nav a').forEach(function(l){var on=l.dataset.r===section||(section==='home'&&l.dataset.r==='home');l.classList.toggle('on',on)});
  $('#nav').classList.remove('open'); window.scrollTo(0,0); markPlaying();
}
window.addEventListener('hashchange',route);
$('#menu-btn').addEventListener('click',function(){$('#nav').classList.toggle('open')});


/* ---------- lightbox ---------- */
var LB=document.createElement('div');LB.id='lb';LB.hidden=true;LB.innerHTML='<img alt=""><button type="button" aria-label="Закрыть">✕</button>';document.body.appendChild(LB);
LB.addEventListener('click',function(){LB.hidden=true});
document.addEventListener('keydown',function(e){if(e.key==='Escape')LB.hidden=true});
document.addEventListener('click',function(e){var z=e.target.closest('.zoom'); if(!z)return; var im=z.tagName==='IMG'?z:z.querySelector('img'); if(!im||e.target.closest('.hot'))return; LB.querySelector('img').src=im.src; LB.hidden=false;});

/* ---------- start ---------- */
function enter(){
  $('#splash').classList.add('hide'); $('#app').hidden=false; sessionStorage.setItem('festival-entered','1');
  if(!location.hash)location.hash='#/'; route();
}
$('#continue').addEventListener('click',enter);
$('#to-cover').addEventListener('click',function(e){e.preventDefault();$('#splash').classList.remove('hide');window.scrollTo(0,0)});
Promise.all([load('data/bards.json'),load('data/venues.json'),load('data/rules.json'),load('data/activities.json'),load('data/festival.json'),load('data/sponsors.json'),load('data/schedule.json'),load('data/team.json'),load('data/services.json')]).then(function(r){
  D.bards=r[0]; D.venues=r[1].venues; D.districts=r[1].districts; D.rules=r[2]; D.acts=r[3]; D.fest=r[4]; D.sp=r[5]; D.sched=r[6]; D.team=r[7]; D.svc=r[8];
  var skip=/[?&]skip/.test(location.search)||sessionStorage.getItem('festival-entered')==='1';
  if(skip){$('#splash').classList.add('hide');$('#app').hidden=false;route()}
}).catch(function(e){document.body.insertAdjacentHTML('beforeend','<p style="position:fixed;top:1rem;left:1rem;z-index:99;color:#ff7a8a">Не удалось загрузить данные: '+esc(e)+'</p>')});
})();
