(function(){
'use strict';
var D={bards:[],venues:[],districts:[],rules:null,acts:null};
var DIST_COL={'Арканум':['#5b2fb0','#1f1450'],'Лазурные Террасы':['#2a74c8','#10305f'],'Сердце':['#b8872a','#4a2f10'],'Меднодым':['#b35a2a','#3a1c10'],'Торговое Кольцо':['#2f8f6a','#0f3a2c'],'Застенье':['#6b6470','#26222b']};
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
  return '<a class="vcard" href="#/venues/'+v.id+'">'+venueImg(v)+'<div class="body"><h3>'+esc(v.name)+'</h3><span class="kicker">'+esc(v.district)+'</span><p style="color:var(--muted);font-size:.88rem;margin:.4rem 0 0">'+esc(v.type)+'</p><div class="vstats"><span class="vs"><b>'+fmt(v.capacity)+'</b> зрителей</span><span class="vs '+(v.beds?'':'fade')+'"><b>'+v.beds+'</b> мест</span>'+(v.base?'<span class="vs"><b>✓</b> база</span>':'')+'</div>'+(v.rent?'<div class="rent"><span>Аренда за сутки</span><b>'+fmt(v.rent)+' GP</b></div>':'')+'</div></a>';
}

/* ---------- views ---------- */
function home(){
  var bases=D.venues.filter(function(v){return v.base}).length;
  var cap=D.venues.reduce(function(a,v){return a+v.capacity},0), beds=D.venues.reduce(function(a,v){return a+v.beds},0);
  return '<section class="hero"><div><span class="kicker">Фестиваль бардов</span><h1>Двенадцать Струн Лорисанны</h1><p class="lead">Двенадцать исполнителей. Шесть районов великого города. Двадцать площадок от подземного погреба до площади на четыре с половиной тысячи зрителей. Здесь собрано всё, что нужно участникам и их командам.</p></div>'+
  '<div class="stats"><div class="stat"><b>'+D.bards.length+'</b><span>конкурсных заявок</span></div><div class="stat"><b>'+D.bards.reduce(function(a,x){return a+x.people.length},0)+'</b><span>именных участника</span></div><div class="stat"><b>'+D.venues.length+'</b><span>площадок</span></div><div class="stat"><b>'+bases+'</b><span>баз для команд</span></div><div class="stat"><b>'+fmt(cap)+'</b><span>мест для зрителей</span></div><div class="stat"><b>'+beds+'</b><span>спальных мест</span></div></div></section>'+
  '<div class="tiles">'+
  '<a class="tile" href="#/bards"><h3>Участники</h3><p>Двенадцать заявок: портреты, плакаты, история и бюджет каждого исполнителя.</p></a>'+
  '<a class="tile" href="#/songs"><h3>Песни</h3><p>Все песни фестиваля в одном плейлисте.</p></a>'+
  '<a class="tile" href="#/venues"><h3>Площадки</h3><p>Двадцать мест выступлений в шести районах.</p></a>'+
  '<a class="tile" href="#/bases"><h3>Базы</h3><p>Где жить команде: спальные места и подсчёт под ваш состав.</p></a>'+
  '<a class="tile" href="#/rules"><h3>Правила</h3><p>Как проходит фестиваль.</p></a>'+
  '<a class="tile" href="#/activities"><h3>Активности</h3><p>Чем заняться остальным членам команды.</p></a></div>';
}
function money(n){return fmt(n)+'\u00a0GP'}
function dots(b){return (b.colorHex||[]).map(function(c){return '<i class="dot" style="background:'+c+'"></i>'}).join('')}
function bards(){
  var tot=D.bards.reduce(function(a,b){return a+b.budget},0);
  var h='<span class="kicker">Участники</span><h1>Официальный каталог участников</h1><p class="lead">'+D.bards.length+' заявок и '+D.bards.reduce(function(a,b){return a+b.people.length},0)+' именных участника. Совокупный заявленный бюджет — '+money(tot)+'. Порядок по номерам, без ранжирования по бюджету.</p>'+
   '<div class="banner zoom"><img src="img/cover.png" alt="Двенадцать Струн Лорисанны"></div><div class="grid" style="margin-top:1.4rem">';
  D.bards.forEach(function(b){
    h+='<a class="card" href="#/bards/'+b.no+'" style="--c:'+((b.colorHex||['#e6c36a'])[0])+'"><div class="ph"><span class="no">'+b.no+'</span>'+(b.card?'<img src="'+esc(b.card)+'" alt="'+esc(b.name)+'" loading="lazy">':'')+'</div><div class="body"><h3>'+esc(b.name)+'</h3><span class="reg">'+esc(b.country)+'</span><p class="gen">'+esc(b.style)+'</p><div class="dots">'+dots(b)+'</div></div></a>';
  });
  return h+'</div>';
}
function personCard(p){
  return '<figure class="person"><div class="pimg zoom">'+(p.image?'<img src="'+esc(p.image)+'" alt="'+esc(p.name)+'" loading="lazy">':'<div class="pnone">Портрет\u00a0скоро</div>')+(p.placeholder?'<span class="tmp">временный</span>':'')+'</div><figcaption><span class="plabel">'+esc(p.label)+'</span><b>'+esc(p.name)+'</b><span>'+esc(p.race)+'</span><span class="prole">'+esc(p.role)+'</span></figcaption></figure>';
}
function bard(no){
  var b=D.bards.filter(function(x){return x.no===no})[0]; if(!b)return notFound();
  var i=D.bards.indexOf(b), prev=D.bards[(i+D.bards.length-1)%D.bards.length], next=D.bards[(i+1)%D.bards.length];
  var c=(b.colorHex||['#e6c36a'])[0];
  var h='<a class="back" href="#/bards">← Все участники</a><div class="bhead" style="--c:'+c+'"><span class="kicker">Участник № '+b.no+'</span><h1>'+esc(b.name)+'</h1><div class="chips"><span class="chip gold">'+esc(b.country)+'</span><span class="chip">'+esc(b.style)+'</span><span class="chip cols">'+dots(b)+'<em>'+esc(b.colors)+'</em></span></div></div>';
  h+='<div class="people n'+b.people.length+'">'+b.people.map(personCard).join('')+'</div>';
  if(b.notes&&b.notes.length)h+='<p class="notes">'+b.notes.map(esc).join(' · ')+'</p>';
  h+='<div class="bio panel"><h2>Об исполнителе</h2><p>'+esc(b.bio)+'</p></div>';
  if(b.poster)h+='<div class="banner zoom" style="margin:1.2rem 0"><img src="'+esc(b.poster)+'" alt="Плакат: '+esc(b.name)+'" loading="lazy"></div>';
  h+='<div class="two"><div class="panel"><h2>Бюджет и спонсоры</h2><dl class="kv"><dt>Бюджет</dt><dd><b class="gold">'+money(b.budget)+'</b> <span class="muted">ориентировочно</span></dd><dt>Спонсоры</dt><dd>'+b.sponsors.map(function(s){return '<span class="chip gold">'+esc(s)+'</span>'}).join(' ')+'</dd></dl></div>';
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
    out+='<div class="dist"><div><h2>'+esc(x.name)+'</h2><span class="kicker">'+esc(x.where)+'</span><p class="lead" style="font-size:.95rem">'+esc(x.desc)+'</p><div class="chips"><span class="chip gold">'+x.venues+' площадок</span><span class="chip gold">'+fmt(x.capacity)+' зрителей</span><span class="chip gold">'+x.beds+' спальных мест</span></div></div><div class="grid">'+vs.map(vcard).join('')+'</div></div>';
  });
  $('#vlist').innerHTML=out;
}
function venue(id){
  var v=D.venues.filter(function(x){return x.id===+id})[0]; if(!v)return notFound();
  var i=D.venues.indexOf(v), prev=D.venues[(i+D.venues.length-1)%D.venues.length], next=D.venues[(i+1)%D.venues.length];
  var s=function(t,x){return x?'<div class="sec"><h3>'+t+'</h3><p>'+esc(x)+'</p></div>':''};
  return '<a class="back" href="#/venues">← Все площадки</a><div class="vd"><div class="zoom">'+venueImg(v)+'</div><div><span class="kicker">'+esc(v.district)+' · '+esc(v.type)+'</span><h1>'+esc(v.name)+'</h1><div class="chips"><span class="chip gold">'+fmt(v.capacity)+' зрителей</span><span class="chip '+(v.beds?'gold':'red')+'">'+v.beds+' спальных мест</span><span class="chip '+(v.base?'':'red')+'">'+(v.base?'Может служить базой':'Не база')+'</span>'+(v.rent?'<span class="chip gold">Аренда: '+rentTxt(v)+'</span>':'')+'</div><p class="lead">'+esc(v.desc)+'</p>'+
   s('Архитектура и интерьер',v.architecture)+s('Площадка выступлений',v.stage)+s('Проживание',v.lodging)+s('Публика',v.audience)+s('Подходящая музыка',v.music)+
   '<p style="margin-top:1.6rem;display:flex;justify-content:space-between;gap:1rem;flex-wrap:wrap"><a href="#/venues/'+prev.id+'">← '+esc(prev.name)+'</a><a href="#/venues/'+next.id+'">'+esc(next.name)+' →</a></p></div></div>'+(v.gallery&&v.gallery.length?'<h2 style="margin-top:2rem">Галерея</h2><div class="gallery vgal">'+v.gallery.map(function(g){return '<div class="gimg zoom"><img src="'+esc(g)+'" alt="" loading="lazy"></div>'}).join('')+'</div>':'');
}
function bases(){
  return '<span class="kicker">Где жить команде</span><h1>Базы</h1><p class="lead">Шестнадцать площадок могут служить базой. Укажите, сколько человек в вашей команде, и подсвеченные карточки покажут, где хватит спальных мест.</p>'+
  '<div class="calc"><label for="team"><b>Людей в команде:</b></label><input id="team" type="number" min="1" max="60" value="4"><span id="calc-res" class="lead" style="font-size:.95rem"></span></div>'+
  '<div class="filters" id="bf"><button class="fbtn on" data-s="beds">По спальным местам</button><button class="fbtn" data-s="district">По районам</button><button class="fbtn" data-s="capacity">По вместимости зала</button></div><div class="grid" id="blist"></div>';
}
function renderBases(sort,n){
  var list=D.venues.filter(function(v){return v.base}).slice();
  if(sort==='beds')list.sort(function(a,b){return b.beds-a.beds});
  else if(sort==='capacity')list.sort(function(a,b){return b.capacity-a.capacity});
  else list.sort(function(a,b){return a.district.localeCompare(b.district,'ru')||a.id-b.id});
  var fit=list.filter(function(v){return v.beds>=n}).length;
  $('#calc-res').textContent='Подходит '+fit+' из '+list.length+' баз'+(n>0?' для команды из '+n+' чел.':'');
  $('#blist').innerHTML=list.map(function(v){return '<div style="display:contents">'+vcard(v).replace('class="vcard"','class="vcard'+(v.beds<n?' dim':'')+'"')+'</div>'}).join('');
}
function rules(){
  var R=D.rules;
  return '<span class="kicker">Фестиваль</span><h1>Правила</h1>'+(R.draft?'<p><span class="draft">ЧЕРНОВИК · ждёт правок Мастера</span></p>':'')+'<p class="lead">'+esc(R.intro)+'</p>'+
  R.sections.map(function(s){return '<div class="rule"><h3>'+esc(s.title)+'</h3>'+(s.text?'<p>'+esc(s.text)+'</p>':'')+(s.items?'<ul>'+s.items.map(function(i){return '<li>'+(i.tbd?'<span class="tbd">[решает Мастер]</span> ':'')+esc(i.t||i)+'</li>'}).join('')+'</ul>':'')+'</div>'}).join('');
}
function activities(){
  var A=D.acts;
  return '<span class="kicker">Для всех в команде</span><h1>Активности</h1>'+(A.draft?'<p><span class="draft">ЧЕРНОВИК · идеи для выбора и правок</span></p>':'')+'<p class="lead">'+esc(A.intro)+'</p><div class="grid" style="margin-top:1.2rem">'+
  A.items.map(function(a){return '<div class="panel act"><span class="where">'+esc(a.where)+'</span><h3>'+esc(a.title)+'</h3><p style="margin:0">'+esc(a.what)+'</p><div class="row"><b>Подходит:</b> '+esc(a.who)+'</div><div class="row"><b>Награда:</b> '+esc(a.reward)+'</div></div>'}).join('')+'</div>';
}
function notFound(){return '<h1>Не найдено</h1><p><a href="#/">На главную</a></p>'}

/* ---------- router ---------- */
function route(){
  var h=location.hash.replace(/^#\/?/,'').split('/'); var r=h[0]||'home', a=h[1];
  var el=null, section=r;
  if(r==='home')view.innerHTML=home();
  else if(r==='bards')view.innerHTML=a?bard(a):bards();
  else if(r==='songs')view.innerHTML=songs();
  else if(r==='venues'){ if(a)view.innerHTML=venue(a); else{view.innerHTML=venues(); renderVenueList(''); function setD(d){document.querySelectorAll('#vf .fbtn').forEach(function(x){x.classList.toggle('on',x.dataset.d===d)});document.querySelectorAll('.hot').forEach(function(x){x.classList.toggle('on',x.dataset.d===d)});renderVenueList(d); if(d){var t=$('#vf');t.scrollIntoView({behavior:'smooth',block:'start'})}} $('#vf').addEventListener('click',function(e){var b=e.target.closest('.fbtn');if(!b)return;setD(b.dataset.d)}); document.querySelectorAll('.hot').forEach(function(h){h.addEventListener('click',function(){setD(h.classList.contains('on')?'':h.dataset.d)})})} }
  else if(r==='bases'){ view.innerHTML=bases(); var sort='beds'; var inp=$('#team'); renderBases(sort,+inp.value); inp.addEventListener('input',function(){renderBases(sort,+inp.value||0)}); $('#bf').addEventListener('click',function(e){var b=e.target.closest('.fbtn');if(!b)return;sort=b.dataset.s;this.querySelectorAll('.fbtn').forEach(function(x){x.classList.toggle('on',x===b)});renderBases(sort,+inp.value||0)}); }
  else if(r==='rules')view.innerHTML=rules();
  else if(r==='activities')view.innerHTML=activities();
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
Promise.all([load('data/bards.json'),load('data/venues.json'),load('data/rules.json'),load('data/activities.json')]).then(function(r){
  D.bards=r[0]; D.venues=r[1].venues; D.districts=r[1].districts; D.rules=r[2]; D.acts=r[3];
  var skip=/[?&]skip/.test(location.search)||sessionStorage.getItem('festival-entered')==='1';
  if(skip){$('#splash').classList.add('hide');$('#app').hidden=false;route()}
}).catch(function(e){document.body.insertAdjacentHTML('beforeend','<p style="position:fixed;top:1rem;left:1rem;z-index:99;color:#ff7a8a">Не удалось загрузить данные: '+esc(e)+'</p>')});
})();
