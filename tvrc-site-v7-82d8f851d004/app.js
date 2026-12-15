(function(){
var T=window.TVRC;
var opts='<option>Not sure, advise me</option>'+T.SP.map(function(s){return '<option>'+s.k+'</option>'}).join('');
var html='<dialog class="refer" id="rd"><form method="dialog" class="rf"><button class="rx" value="x" aria-label="Close">&times;</button>'+
'<h2>Refer a case</h2><p class="rs">Urgent? Call <a href="tel:043705598">04 370 5598</a>. This is a demo form, nothing is sent.</p>'+
'<div class="rg"><label>Clinic<input required></label><label>Referring vet<input required></label></div>'+
'<div class="rg"><label>Phone or WhatsApp<input type="tel" required></label><label>Email<input type="email"></label></div>'+
'<div class="rg"><label>Patient name<input></label><label>Species<select><option>Dog</option><option>Cat</option><option>Other</option></select></label></div>'+
'<label>Specialty<select id="rsp">'+opts+'</select></label>'+
'<label class="ru"><input type="checkbox"> Urgent, please call me</label>'+
'<label>Reason for referral<textarea rows="3"></textarea></label>'+
'<button class="rb" type="submit" value="send">Send referral</button><p class="rt" hidden>Demo only. On the live site this goes to the referral team.</p></form></dialog>';
document.body.insertAdjacentHTML('beforeend',html);
var d=document.getElementById('rd');
(function(){var h=document.querySelector('header.nav');if(!h)return;var host=h.querySelector('.w')||h;var b=document.createElement('button');b.className='mb';b.id='mbtn';b.setAttribute('aria-label','Menu');b.innerHTML='<i></i>';
var rb=host.querySelector('[data-refer]');b.style.marginLeft='auto';host.appendChild(b);b.onclick=function(){document.body.classList.toggle('mo')};
h.addEventListener('click',function(e){if(e.target.closest('nav a'))document.body.classList.remove('mo')})})();
document.addEventListener('click',function(e){
  var a=e.target.closest('[data-refer]');
  if(a){e.preventDefault();var v=a.getAttribute('data-refer');if(v){var s=document.getElementById('rsp');for(var i=0;i<s.options.length;i++)if(s.options[i].text===v)s.selectedIndex=i}d.showModal();return}
  if(e.target===d)d.close();
});
d.querySelector('form').addEventListener('submit',function(e){var b=e.submitter;if(b&&b.value==='send'){e.preventDefault();d.querySelector('.rt').hidden=false}});
var ob=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');ob.unobserve(x.target)}})},{threshold:.15});
document.querySelectorAll('.rv').forEach(function(x){ob.observe(x)});
})();