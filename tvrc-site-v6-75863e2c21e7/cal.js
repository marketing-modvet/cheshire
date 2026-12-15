(function(){
var CAL={"2026-12-01": ["Neurology", "Oncology", "Cardiology"], "2026-12-02": ["Neurology", "Cardiology"], "2026-12-03": ["Neurology", "Cardiology"], "2026-12-04": ["Neurology", "Cardiology"], "2026-12-05": [], "2026-12-06": [], "2026-12-07": ["Cardiology", "Neurology", "Oncology"], "2026-12-08": ["Cardiology", "Neurology", "Oncology"], "2026-12-09": ["Cardiology", "Neurology", "Oncology"], "2026-12-10": ["Cardiology", "Neurology", "Oncology"], "2026-12-11": ["Cardiology", "Neurology"], "2026-12-12": [], "2026-12-13": [], "2026-12-14": ["Cardiology", "Neurology", "Oncology", "Dermatology"], "2026-12-15": ["Cardiology", "Neurology", "Oncology", "Dermatology"], "2026-12-16": ["Cardiology", "Neurology", "Oncology", "Dermatology"], "2026-12-17": ["Cardiology", "Neurology", "Oncology", "Dermatology"], "2026-12-18": ["Cardiology", "Neurology", "Dermatology"], "2026-12-19": [], "2026-12-20": [], "2026-12-21": ["Cardiology", "Neurology", "Oncology"], "2026-12-22": ["Cardiology", "Neurology"], "2026-12-23": ["Cardiology", "Neurology"], "2026-12-24": ["Cardiology", "Neurology"], "2026-12-25": ["Cardiology", "Neurology"], "2026-12-26": [], "2026-12-27": [], "2026-12-28": ["Cardiology", "Neurology", "Oncology"], "2026-12-29": ["Cardiology", "Neurology"], "2026-12-30": ["Cardiology", "Neurology"], "2026-12-31": ["Cardiology", "Neurology"]};
var B5='https://marketing-modvet.github.io/cheshire/tvrc-site-v5-a576bf7564cd/';
var SP=[
{k:'Cardiology',f:'cardiology.html',img:'s-cardiology.jpg',c:'#ef827f',t:'#0f3d64',d:'Heart and vascular disease in dogs and cats.'},
{k:'Oncology',f:'oncology.html',img:'s-oncology.jpg',c:'#0f3d64',t:'#fff',d:'Diagnosis, staging and tailored cancer treatment.'},
{k:'Neurology',f:'neurology.html',img:'s-neurology.jpg',c:'#4692cf',t:'#fff',d:'Brain, spine and nerve disorders, medical and surgical.'},
{k:'Dermatology',f:'dermatology.html',img:'s-dermatology.jpg',c:'#14aecb',t:'#0f3d64',d:'Persistent skin, ear and coat disease.'},
{k:'Ophthalmology',f:'ophthalmology.html',img:'s-ophthalmology.jpg',c:'#d7edfc',t:'#0f3d64',d:'Medical and surgical eye care.'},
{k:'Computed Tomography',f:'computed-tomography.html',img:'s-ct.jpg',c:'#4692cf',t:'#fff',d:'Detailed 3D imaging for complex cases.'},
{k:'Orthopaedics',f:'orthopaedics.html',img:'s-orthopaedics.jpg',c:'#0f3d64',t:'#fff',d:'Mobility, joints and pain relief.'},
{k:'Laboratory',f:'laboratory.html',img:'s-laboratory.jpg',c:'#14aecb',t:'#0f3d64',d:'In-house and reference diagnostic testing.'}
];
var DOC={
Cardiology:{n:'Dr Waseem Aslam',s:'Waseem',p:'waseem.jpg'},
Oncology:{n:'Dr Monica Clemente',s:'Monica',p:'monica.jpg'},
Neurology:{n:'Dr Cristina Epifanio',s:'Cristina',p:'cristina.jpg'},
Dermatology:{n:'Dr Rares Capitan',s:'Rares',p:'rares.jpg'},
Ophthalmology:{n:'Dr Fabio Brito',s:'Fabio',p:'fabio.jpg'}
};
SP.forEach(function(s){s.url=B5+s.f;});
function pad(n){return n<10?'0'+n:''+n}
function iso(d){return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())}
function add(d,n){var x=new Date(d.getFullYear(),d.getMonth(),d.getDate()+n);return x}
function now(){var d=new Date();if(d.getFullYear()!==2026||d.getMonth()!==11)d=new Date(2026,11,14);return new Date(d.getFullYear(),d.getMonth(),d.getDate())}
function on(d){return CAL[iso(d)]||[]}
function nextFor(k){var d=now();for(var i=0;i<45;i++){var x=add(d,i);if(on(x).indexOf(k)>-1)return x}return null}
function nextWorking(){var d=now();for(var i=0;i<10;i++){var x=add(d,i);if(on(x).length)return x}return d}
function fmt(d,long){return d.toLocaleDateString('en-GB',long?{weekday:'long',day:'numeric',month:'long'}:{weekday:'short',day:'numeric',month:'short'})}
function monday(d){var w=(d.getDay()+6)%7;return add(d,-w)}
function spec(k){for(var i=0;i<SP.length;i++)if(SP[i].k===k)return SP[i]}
window.TVRC={CAL:CAL,SP:SP,DOC:DOC,iso:iso,add:add,now:now,on:on,nextFor:nextFor,nextWorking:nextWorking,fmt:fmt,monday:monday,spec:spec,B5:B5};
})();