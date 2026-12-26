// decoration only: drifting sparks, reveal on scroll, progress line, back-to-top
(()=>{
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const bar=document.body.appendChild(Object.assign(document.createElement('div'),{className:'progress'}));
const up=document.body.appendChild(Object.assign(document.createElement('button'),{className:'up',textContent:'↑',title:'Наверх'}));
up.setAttribute('aria-label','Наверх'); up.onclick=()=>scrollTo(0,0);
const on=()=>{const m=document.documentElement.scrollHeight-innerHeight;bar.style.transform='scaleX('+(m>0?scrollY/m:0)+')';up.classList.toggle('show',scrollY>600)};
addEventListener('scroll',on,{passive:true}); on();
if(calm) return;
document.querySelectorAll('.hero').forEach(h=>{for(let i=0;i<16;i++){const s=document.createElement('i');s.className='spark';
  s.style.cssText='left:'+Math.random()*100+'%;animation-duration:'+(6+Math.random()*8)+'s;animation-delay:-'+Math.random()*12+'s';h.appendChild(s)}});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -40px'});
document.querySelectorAll('.item,.tile,.rule,.calc').forEach(e=>io.observe(e));
})();
