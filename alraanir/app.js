const secs=[...document.querySelectorAll('main section')],q=document.getElementById('q'),none=document.getElementById('none');
function show(){
  const v=q.value.trim().toLowerCase();
  let id=location.hash.slice(1)||'home', hits=0;
  if(!secs.some(s=>s.id===id)) id='home';
  document.querySelectorAll('.item').forEach(e=>{const ok=!v||e.textContent.toLowerCase().includes(v);e.hidden=!ok});
  secs.forEach(s=>{
    if(!v){s.hidden=s.id!==id;return}
    const n=s.id==='home'?0:s.querySelectorAll('.item:not([hidden])').length;
    s.hidden=!n;hits+=n;
  });
  document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('on',!v&&a.dataset.t===id));
  none.hidden=!v||hits>0;
  document.body.classList.toggle('searching',!!v);
}
q.addEventListener('input',()=>{show();scrollTo(0,0)});
addEventListener('hashchange',()=>{q.value='';show();scrollTo(0,0)});
show();
