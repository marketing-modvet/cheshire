// Calculators for magic.md rules
const CIRC_KA=[0,0,0,0,0,50,250,1000,5000,25000], CIRC_ML=[0,1,2,4,8,15,30,60,120,250];
const nf=(x,d=0)=>Number(x).toLocaleString('ru-RU',{maximumFractionDigits:d});
const ka=g=>g>=1000?nf(g/1000,3)+' кг':nf(g)+' г';
const $=s=>document.querySelector(s), forms={};
document.querySelectorAll('form[data-calc]').forEach(f=>forms[f.dataset.calc]=f);
const val=(f,n)=>Math.max(0,parseFloat(f.elements[n].value)||0);
const out=(k,h)=>forms[k].parentNode.querySelector('output').innerHTML=h;
const rows=a=>'<dl>'+a.map(([k,v])=>'<dt>'+k+'</dt><dd>'+v+'</dd>').join('')+'</dl>';
const big=t=>'<p class="big">'+t+'</p>', warn=t=>'<p class="warn">'+t+'</p>';

// spell: [name, circle, base, consumables]
const SPELLS=[['Своё заклинание',0,0,0],['Fireball',3,0,0],['Glyph of Warding',3,0,200],['Revivify',3,0,300],['Misty Step',2,0,0],['Dimension Door',4,0,0],['Wall of Force',5,50,0],['Far Step',5,50,0],['Raise Dead',5,50,500],['Disintegrate',6,250,0],['Heal',6,250,0],["Heroes' Feast",6,250,1000],['Finger of Death',7,1000,0],['Resurrection',7,1000,1000],['Teleport',7,1000,0],['Simulacrum',7,1000,1500],['Clone (нужен сосуд)',8,5000,0],['Power Word Stun',8,5000,0],['Meteor Swarm',9,25000,0],['True Resurrection',9,25000,25000],['Wish (минимум)',9,25000,0]];
SPELLS.forEach((s,i)=>forms.spell.elements.spell.add(new Option(s[0]+(i?' ('+['0','I','II','III','IV','V','VI','VII','VIII','IX'][s[1]]+')':''),i)));
function spell(){const f=forms.spell,base=val(f,'base'),comp=val(f,'comp'),tar=val(f,'tariff'),q=+f.elements.q.value;
  const e=Math.ceil(base*q), total=Math.ceil(Math.max(e,comp,tar));
  out('spell',big('Расход: <b>'+ka(total)+'</b> КА')+rows([['Стоимость порошка',nf(total)+' зм'],['Энергия круга'+(q<1?' (контур)':''),ka(e)],['Компоненты',ka(comp)],['Тариф переноса',ka(tar)]]));}
forms.spell.elements.spell.addEventListener('change',e=>{const s=SPELLS[e.target.value],f=forms.spell;f.elements.base.value=s[2];f.elements.comp.value=s[3];f.elements.tariff.value=0;spell()});

const SLOTS=['2','3','42','43','432','433','4331','4332','43331','43332','433321','433321','4333211','4333211','43332111','43332111','433321111','433331111','433332111','433332211'];
function fill(){const f=forms.slots,s=SLOTS[f.elements.level.value-1];for(let i=1;i<=9;i++)f.elements['s'+i].value=+(s[i-1]||0);}
function slots(){const f=forms.slots;let ml=0,n=0;for(let i=1;i<=9;i++){const k=Math.floor(val(f,'s'+i));ml+=k*CIRC_ML[i];n+=k;}
  const m=n*10;out('slots',big('Получится <b>'+nf(ml)+' мл</b> ЖА')+rows([['Потрачено ячеек',n],['Время',Math.floor(m/60)+' ч '+m%60+' мин'],['Розничная цена',nf(ml/10,1)+' зм'],['Стандартная карета',nf(ml*2)+' км'],['Стандартный спрайт',nf(Math.floor(ml/5))+' сут., остаток '+nf(ml%5)+' мл']])+(ml>500?warn('Больше вместимости конденсатора (500 мл): понадобятся флаконы.'):''));}
forms.slots.elements.level.addEventListener('change',()=>{fill();slots()});

// device: [name, ml per unit, unit]
const DEV=[['Стандартная карета',.5,'км'],['Лёгкая карета',.2,'км'],['Тяжёлая карета',1,'км'],['Грузовая повозка',2,'км'],['Малый спрайт',1,'сут.'],['Стандартный спрайт',5,'сут.'],['Улучшенный спрайт',10,'сут.'],['Бытовой автоматон',15,'сут.'],['Малый голем',50,'сут.'],['Боевой голем',250,'ч'],['Магическая свеча',1,'мес.'],['Магический фонарь',5,'мес.']];
DEV.forEach((d,i)=>forms.use.elements.dev.add(new Option(d[0]+' ('+d[2]+')',i)));
function use(){const f=forms.use,d=DEV[f.elements.dev.value],q=val(f,'qty'),p=val(f,'period'),st=val(f,'stock'),ml=d[1]*q*p;
  out('use',big('Нужно <b>'+nf(ml,1)+' мл</b> ЖА')+rows([['Цена топлива',nf(ml/10,2)+' зм'],['Флаконов по 100 мл',nf(Math.ceil(ml/100))],['Запаса '+nf(st)+' мл хватит на',q?nf(st/(d[1]*q),1)+' '+d[2]:'—']]));}

const LIM=[.1524,1,10,50,100,500,1000,5000,Infinity];
const COST=[[0,0,0,0],[5,15,30,50],[10,30,75,150],[15,75,150,300],[25,150,300,600],[50,300,750,1500],[75,500,1500,3000],[100,1000,3000,6000],[200,2000,5000,10000],[500,5000,10000,20000]];
const LABEL=['до 500 футов','до 1 км','до 10 км','до 50 км','до 100 км','до 500 км','до 1 000 км','до 5 000 км','свыше 5 000 км','между планами'];
const tm=m=>m>=60?nf(m/60,2)+' ч':nf(m,2)+' мин';
function jump(){const f=forms.jump,sp=f.elements.spell.value,pl=f.elements.planes.checked||sp==='1000p',km=val(f,'km'),lv=+f.elements.level.value,base=parseInt(sp);
  const r=pl?9:LIM.findIndex(l=>km<=l),c=COST[r];
  const [t,m,l,h,g]=['tiny','med','large','huge','garg'].map(n=>Math.floor(val(f,n))),cargo=val(f,'cargo');
  const full=Math.floor(cargo/100),rem=+(cargo-full*100).toFixed(6);
  const pax=c[3]*(t*.5+m+l*4+h*16+g*64), load=full*c[2]+(rem>0?c[rem<=1?0:rem<=10?1:2]:0);
  const tariff=Math.ceil(pax+load), total=Math.max(base,tariff), places=t+m+l*4+h*16+g*64+Math.ceil(cargo/100);
  const short=r===0, free=Math.min(val(f,'dep'),val(f,'arr'));
  let prep='по заклинанию',adapt='сразу';
  if(!short){const base_m=r===9?360:km<=10?1:km<=100?10:km<=500?30:km<=1000?60:180;
    const k=lv>=19?.25:lv>=17?.5:(lv>=13&&lv<=14&&sp==='1000')?2:1;
    prep=(r===9?'от ':'')+tm(base_m*k);adapt=r===9?'7 суток':km<=10?'6 ч':km<=100?'12 ч':km<=500?'24 ч':km<=1000?'48 ч':'72 ч';}
  let w='';
  if(!short&&places>free)w+=warn('Нужно мест: '+places+', свободно: '+free+'. Только с перегрузкой'+(free?' (коэффициент '+nf(places/free,3)+')':'')+'.');
  if(g)w+=warn('Громадные существа: только специальный ритуал.');
  if(!short&&lv<13&&sp==='1000')w+=warn('Свободный Teleport к якорю доступен с 13-го уровня (или по особой связи).');
  if(lv>=13&&lv<=14&&sp==='1000'&&!short)w+=warn('13–14 уровень: нужен подготовленный якорь.');
  if(sp==='0')w+=warn('У предметов и почты своё время активации и свои пределы.');
  out('jump',big('Расход: <b>'+ka(total)+'</b> КА')+rows([['Дальность',LABEL[r]],['Тариф за пассажиров',ka(pax)],['Тариф за груз',ka(load)],['Цена заклинания',ka(base)],['Пространственные места',short?'не считаются':places+' из 9'],['Подготовка',prep],['До следующего дальнего перехода',adapt]])+w);}

const HIT=[[10,'Срыв. Энергия потрачена. Все остаются на месте.'],[20,'Малое отклонение: случайная точка в пределах 1d10 км от цели.'],[30,'Пространственный ожог: все прибывают и получают по 4d10 урона силовым полем.'],[40,'Сильное отклонение: в пределах 1d100 км от цели.'],[50,'Разделение: разные точки в пределах 1d20 км друг от друга.'],[60,'Повреждение контура: перенос успешен, нужен ремонт или новая настройка.'],[70,'Задержка: в месте назначения проходит 1d10 суток.'],[78,'Ошибочная привязка: другой якорь или область высокой концентрации магии.'],[85,'Выброс: случайная точка в пределах исходной дальности от места отправления.'],[90,'Взрыв: перенос сорван, предмет или контур уничтожен, по 8d10 урона силовым полем.'],[95,'Разрыв: временная пространственная аномалия.'],[99,'Межпланарное отклонение: другой план существования.'],[100,'Пространственная катастрофа. Решает мастер.']];
let risk={p:0,mod:0};
function over(){const f=forms.over;let k=Math.max(1,val(f,'x')),dead=false;
  for(const [c,inv] of [['e',0],['p',0],['m',0],['d',0],['t',0]]){const a=val(f,c+'a'),b=val(f,c+'b');if(a>0&&b>0)k*=Math.max(1,a/b);else if(a>0&&f.elements[c+'b'].value==='0'&&c==='e')dead=true;}
  const pc=+((k-1)*100).toFixed(6);
  const [name,p,mod]=pc<=0?['Штатный режим',0,0]:pc<=10?['Незначительная',5,0]:pc<=25?['Умеренная',15,0]:pc<=50?['Значительная',35,0]:pc<=75?['Критическая',60,10]:pc<=100?['Предельная',85,20]:['Запредельная',100,30];
  risk={p,mod};forms.over.parentNode.querySelector('.rollres').innerHTML='';
  out('over',big('Авария: <b>'+p+'%</b>')+rows([['Коэффициент',nf(k,3)],['Перегрузка',nf(pc,1)+'%'],['Степень',name],['Поправка к последствиям',mod?'+'+mod:'0']])+(dead?warn('Вложено 0: полностью разряженное устройство требует отдельного пробуждения.'):''));}
const d100=()=>{const a=new Uint32Array(1);crypto.getRandomValues(a);return a[0]%100+1};
forms.over.parentNode.querySelector('.roll').addEventListener('click',()=>{const el=forms.over.parentNode.querySelector('.rollres'),a=d100();
  if(a>risk.p){el.innerHTML='<p>Бросок '+a+': аварии нет, переход по обычным правилам.</p>';return;}
  const b=d100(),s=Math.min(100,b+risk.mod);el.innerHTML='<p class="warn">Бросок '+a+': авария! Последствия '+b+(risk.mod?' + '+risk.mod:'')+' = '+s+'. '+HIT.find(h=>s<=h[0])[1]+'</p>';});

// open kg, per hour kg, load kg/h, max h, prep, mages, level, recovery
const BR={small:[20,5,250,4,'3 дня','20','13-й','30 дней'],large:[150,30,2000,12,'14 дней','100','15-й','90 дней'],great:[1000,150,10000,24,'60 дней','300','18-й','1 год'],siege:[25,2,500,8,'24 часа','12 на отправлении + 3 на приёме','15-й','7 суток']};
function portal(){const f=forms.portal,t=f.elements.type.value,b=BR[t],asked=val(f,'hours'),h=Math.min(asked,b[3]),kg=b[0]+b[1]*h,load=b[2]*h;
  out('portal',big('Расход: <b>'+nf(kg,1)+' кг</b> КА')+rows([['Стоимость кристаллов',nf(kg*1000)+' зм'],['Пропускная способность',nf(load/1000,2)+' т'],['Живые существа (Средние)',t==='siege'?'не переносит':nf(Math.floor(load/1000))],['Маги',b[5]],['Руководитель',b[6]+' уровень'],['Подготовка',b[4]],['Восстановление',b[7]]])+(asked>b[3]?warn('Предел работы этого моста: '+b[3]+' ч. Посчитано по пределу.'):''));}

function factory(){const f=forms.factory,g=val(f,'grams'),t=+f.elements.tech.value,c=+f.elements.circle.value,[day,cyc]=f.elements.plant.value.split(',').map(Number),ml=g*t;
  out('factory',big('Сырьё: <b>'+nf(ml)+' мл</b> ЖА')+rows([['Ячеек выбранного круга',nf(Math.ceil(ml/CIRC_ML[c]))],['Сырьё по оптовой цене',nf(ml*.04,1)+'–'+nf(ml*.05,1)+' зм'],['Готовый порошок в рознице',nf(g)+' зм'],['Срок, не меньше',nf(Math.ceil(Math.max(cyc,g/day)))+' дней']]));}

const RUN={spell,slots,use,jump,over,portal,factory};
for(const k in forms){forms[k].addEventListener('input',e=>{if(k==='slots'&&e.target.name==='level')return;RUN[k]()});forms[k].addEventListener('change',e=>{if(e.target.name!=='spell'&&e.target.name!=='level')RUN[k]()});}
forms.jump.addEventListener('change',()=>jump());
fill();for(const k in RUN)RUN[k]();

// Rules / calculators switch
function route(){const id=location.hash.slice(1),isCalc=id==='calc'||id.startsWith('c-');
  $('#rules').hidden=isCalc;$('#calc').hidden=!isCalc;
  document.querySelectorAll('.modes a').forEach(a=>a.classList.toggle('on',(a.dataset.m==='calc')===isCalc));
  const t=id&&document.getElementById(id);if(t&&id!=='rules'&&id!=='calc')t.scrollIntoView();}
addEventListener('hashchange',route);route();
