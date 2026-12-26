// interactive political map: select a country, show its pop-up
(()=>{
const root=document.querySelector('.wm'); if(!root) return;
const ALL=JSON.parse(document.getElementById('wm-data').textContent), pop=root.querySelector('.pop');
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let cur=null, zoom=1, era=root.dataset.now, D=ALL[era];
function setEra(e){
  era=e; D=ALL[e];
  root.querySelectorAll('.view').forEach(v=>v.classList.toggle('off',v.dataset.era!==e));
  document.querySelectorAll('.states').forEach(v=>v.classList.toggle('off',v.dataset.era!==e));
  root.querySelectorAll('.eras button').forEach(b=>b.classList.toggle('on',b.dataset.era===e));
  root.querySelectorAll('.view:not(.off) .scroll').forEach(s=>s.querySelector('svg').style.width=zoom*100+'%');
  select(cur&&D[cur]?cur:null);
}
function select(id,scroll){
  cur=id; const d=id&&D[id];
  root.classList.toggle('has',!!d);
  document.querySelectorAll('[data-id]').forEach(e=>e.classList.toggle('sel',e.dataset.id===id&&(e.closest('[data-era]')||{dataset:{}}).dataset.era===era));
  pop.hidden=!d; if(!d) return;
  pop.innerHTML='<button type="button" class="x" aria-label="Закрыть">×</button><div class="ph">'+(d.crest?'<img src="'+d.crest+'" alt="">':'<i style="background:'+d.bg+'"></i>')+
    '<div><h3>'+esc(d.name)+'</h3><p class="sub">'+esc(d.kind)+'</p></div></div><div class="band" style="background:'+d.bg+'"></div><p>'+esc(d.desc)+'</p>'+
    (d.cities.length?'<h4>Города</h4><p>'+d.cities.map(esc).join(', ')+'</p>':'')+
    (d.bard?'<h4>Бард на фестивале</h4><p><a href="../festival/#/bards" target="_blank" rel="noopener">'+esc(d.bard[0])+'</a><br><small>'+esc(d.bard[1])+'</small></p>':'')+
    (d.near.length?'<h4>Соседи</h4><div class="near">'+d.near.map(n=>'<button type="button" data-go="'+n+'">'+esc(D[n].name)+'</button>').join('')+'</div>':'');
  const land=root.querySelector('.view:not(.off) .land[data-id="'+id+'"]');
  if(land){const b=land.getBBox();pop.classList.toggle('left',b.x+b.width/2>land.ownerSVGElement.viewBox.baseVal.width/2);}
  pop.scrollTop=0;
  if(scroll) root.scrollIntoView({block:'start'});
}
document.addEventListener('click',e=>{
  const t=e.target.closest('[data-id],[data-go],.x,[data-z],[data-era]');
  if(!t){ if(e.target.closest('.wm svg')) select(null); return; }
  if(t.dataset.id){
    if(t.classList.contains('land')){ select(t.dataset.id===cur?null:t.dataset.id); return; }
    const q=document.getElementById('q'); if(q&&q.value){q.value='';q.dispatchEvent(new Event('input'))}
    if(t.dataset.era!==era) setEra(t.dataset.era);
    select(t.dataset.id,true);
  }
  else if(t.dataset.go) select(t.dataset.go);
  else if(t.classList.contains('x')) select(null);
  else if(t.dataset.z==='borders'){ root.classList.toggle('plain'); }
  else if(t.dataset.z){ zoom=Math.min(4,Math.max(1,zoom+(t.dataset.z==='in'?.5:-.5)));
    root.querySelectorAll('.scroll').forEach(s=>{const cx=(s.scrollLeft+s.clientWidth/2)/s.scrollWidth,cy=(s.scrollTop+s.clientHeight/2)/s.scrollHeight;
      s.querySelector('svg').style.width=zoom*100+'%'; s.scrollLeft=cx*s.scrollWidth-s.clientWidth/2; s.scrollTop=cy*s.scrollHeight-s.clientHeight/2;}); }
  else if(t.dataset.era&&t.parentElement.classList.contains('eras')) setEra(t.dataset.era);
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape') select(null);
  if((e.key==='Enter'||e.key===' ')&&e.target.classList&&e.target.classList.contains('land')){e.preventDefault();select(e.target.dataset.id)}
});
addEventListener('hashchange',()=>select(null));
setEra(era);
})();
