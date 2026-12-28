'use strict';
// Настройки: номер и прайс. Меняйте цену здесь, на сайте она обновится везде.
const PHONE='79273374908';
// [название, цена, подпись, 'от']
const PRICE=[
['Губы',[['Губы, Корея, 1 мл',9000,'Тесоро, Элласти, Револакс, Дермалакс, Eptq'],['Губы, Корея, 0,5 мл',5500,'Те же препараты'],['Губы, Франция, 1 мл',14000,'Стилаж'],['Докол остатка препарата',1000,'В течение 30 дней'],['Удаление филлера полностью',4000],['Удаление филлера частично',2500],['Доудаление',2500]]],
['Ботулинотерапия',[['Межбровье',3000],['Глаза',3500],['Межбровье и лоб',5500],['Межбровье, лоб и глаза',7500],['Открытый взгляд',2000],['Кроличьи морщины носа',2000],['Сужение и поднятие кончика носа',2000],['Кисетные морщины',2000,'Над верхней губой'],['Расслабление подбородка',2000],['Сужение овала лица',5000,'Жевательные и височные мышцы'],['Платизма',7000,'Мышца шеи'],['Всё лицо и шея',14000,'Full Face']],'Мужчинам цену назову после осмотра. Докол через 14–21 день: от 180 до 2 000 ₽.'],
['Контурная пластика',[['Контурная пластика, 1 мл',6500,'Подбородок или носогубные складки'],['Контурная пластика, 2 мл',11500,'Скулы: 1–2 мл'],['Контурная пластика, 3 мл',16500,'Углы нижней челюсти: 2–4 мл'],['Контурная пластика, 4 мл',21500],['Бланширование морщин, Корея или Россия, 1 мл',9500,'И кольца Венеры на шее'],['Бланширование морщин, Европа, 1 мл',12500,'И кольца Венеры на шее']]],
['Чистки и пилинги',[['Комбинированная чистка',3000,'Пилинг в подарок'],['Комбинированная чистка и всесезонный пилинг',4500,'Биорепил, Peach Peel и другие'],['Ультразвуковая чистка и пилинг',2000],['Ультразвуковая чистка и всесезонный пилинг',3500,'Биорепил, Peach Peel и другие'],['Всесезонный пилинг',2500,'Биорепил, Peach Peel и другие'],['Миндальный, азелаиновый или молочный пилинг',1500],['«Мать невесты», DMK',4500]]],
['Качество кожи',[['Мезотен Аквалайт',6500,'Биоревитализация'],['Пинк Глоу',7500,'Биоревитализация'],['Кияра',5000,'Биоревитализация'],['Хуарон',3000,'Биоревитализация'],['Миллионер Браш',6000,'Биоревитализация'],['Новакутан',11000,'Биоревитализация'],['Мезоксантин',11000,'Биоревитализация'],['Мезовартон',11000,'Биоревитализация'],['Ньювеа Гидроделюкс',9000,'Биоревитализация'],['Белларти Нуклео',11000,'Биоревитализация'],['Коллапро',9500,'Коллагенотерапия'],['Ревакол',13000,'Коллагенотерапия'],['Микроколлост',15000,'Коллагенотерапия'],['Полимолочная кислота',15000,'','от'],['Плазмолифтинг, 1 пробирка',2000],['Плазмолифтинг, 2 пробирки',3000],['Плазмолифтинг, 4 пробирки',5000],['Мезотерапия волос',2500,'','от'],['Мезотерапия области глаз',3000,'','от']]],
['Нити',[['Мононити, 20 штук',7000],['Мононити, 50 штук',15000],['Мононити, 100 штук',26000],['Коги, 1 нить',3000]]],
['Тело',[['Лабутены',7000,'Ботулинотерапия при усталости ног'],['Вдовий горб',5500,'Ботулинотерапия'],['Лебединая шея',7000,'Траптокс'],['Лечение мигрени',6000,'Ботулинотерапия','от'],['Повышенная потливость, 100 единиц',8000],['Повышенная потливость, 200 единиц',11000],['Липолитик Fusion Meso F-PPC, 5 мл',2500,'Лицо и тело'],['Липолитик «Стройность», 2 мл',9500,'Лицо и тело'],['Липолитик «Лайт Фит», 2 мл',3500,'Лицо и тело'],['Липолитик «Липолонг», 4 мл',11000,'Лицо и тело'],['«Доктор Липо», 10 мл',2500,'Тело'],['«Доктор Липо», 20 мл',4500,'Тело'],['«Доктор Липо», 30 мл',6500,'Тело'],['«Доктор Липо», 40 мл',8500,'Тело'],['«Доктор Липо», 50 мл',10000,'Тело'],['Липоредукция подбородка',20000],['Липоредукция живота',35000],['Липоредукция боков',25000],['Липоредукция живота и боков',50000],['Липоредукция спины',25000],['Липоредукция живота, боков и спины',60000]]],
['Консультации',[['Первичная консультация',2500],['Повторная консультация',2000,'В течение 30 дней'],['Ведение, 1 месяц',5000,'Первичная консультация входит'],['Ведение, 3 месяца',12000,'Первичная консультация входит'],['Ведение, 6 месяцев',20000,'Первичная консультация входит'],['Подбор домашнего ухода',2000,'Аптечные средства и масс-маркет. При покупке средств у меня бесплатно']]]];
const ALL={};PRICE.forEach(([c,l])=>l.forEach(([n,p,d,f])=>ALL[n]={n,p,d,f,c}));
// слои кожи: [название, текст, процедуры]
const DEEP=[
['Поверхность','Поры, высыпания, неровный тон. Здесь работают чистка и пилинг.',['Комбинированная чистка','Всесезонный пилинг']],
['Дерма','Сухость и тусклый цвет. Возвращаю коже влагу и поддерживаю коллаген.',['Хуарон','Плазмолифтинг, 1 пробирка','Коллапро']],
['Объём','Губы, скулы, подбородок, носогубные складки. Форму поддерживает филлер.',['Губы, Корея, 0,5 мл','Губы, Корея, 1 мл','Контурная пластика, 1 мл']],
['Мышцы','Морщины на лбу и у глаз, напряжённый овал. Перед процедурой делаю мимические пробы.',['Межбровье','Межбровье, лоб и глаза','Сужение овала лица']],
['Причина','Щитовидная железа, железо в крови, вес. Если дело в них, одного ухода мало. Смотрю на это как эндокринолог и терапевт.',['Первичная консультация','Ведение, 1 месяц']]];
const DIP=[['2022','Лечебное дело','Башкирский государственный медицинский университет','d-bgmu'],['2022','Косметология','Профессиональная переподготовка, «Анатоми», Уфа','d-kosm'],['2024','Эндокринология','Профессиональная переподготовка, Центр аккредитации и лицензирования, Уфа','d-endo'],['2024','Антивозрастная медицина','Программа PreventAge, 251 час, Москва','d-prev'],['2024','Ординатура по терапии','Башкирский государственный медицинский университет','d-ord']];

const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const el=(t,p={},...k)=>{const e=Object.assign(document.createElement(t),p);e.append(...k);return e};
const rub=n=>n.toLocaleString('ru')+' ₽',cost=x=>(x.f?'от ':'')+rub(x.p),wa=t=>`https://wa.me/${PHONE}?text=${encodeURIComponent(t)}`;
let pick=new Set;try{pick=new Set((JSON.parse(localStorage.getItem('indira2'))||[]).filter(n=>ALL[n]))}catch{}
const dlg=$('.vis'),zoom=$('.zoom');let last;
const show=(d,b)=>{last=b;d.showModal();document.documentElement.style.overflow='hidden'};
[dlg,zoom].forEach(d=>{d.addEventListener('close',()=>{document.documentElement.style.overflow='';last&&last.focus({preventScroll:true})});d.onclick=e=>{if(e.target===d)d.close()}});
$('[data-close]').onclick=()=>dlg.close();$('[data-zclose]').onclick=()=>zoom.close();$$('[data-open]').forEach(b=>b.onclick=()=>show(dlg,b));

/* строка процедуры с выбором */
function row(n){const x=ALL[n],b=el('button',{type:'button',className:'row'},el('span',{className:'nm'},el('b',{textContent:x.n}),...(x.d?[el('small',{textContent:x.d})]:[])),el('span',{className:'pr',textContent:cost(x)}),el('i',{ariaHidden:'true'}));b.dataset.n=n;b.setAttribute('aria-pressed',pick.has(n));b.onclick=()=>{pick.has(n)?pick.delete(n):pick.add(n);sync()};return b}
function sync(){try{localStorage.setItem('indira2',JSON.stringify([...pick]))}catch{}
 const L=[...pick].map(n=>ALL[n]),s=L.reduce((a,x)=>a+x.p,0),t=(L.some(x=>x.f)?'от ':'')+rub(s),k=L.length,w=k%10===1&&k%100!==11?'процедура':k%10>1&&k%10<5&&(k%100<10||k%100>20)?'процедуры':'процедур';
 $$('.row').forEach(b=>b.setAttribute('aria-pressed',pick.has(b.dataset.n)));
 $$('[data-count]').forEach(c=>{c.hidden=!k;c.textContent=k});$('[data-dock]').classList.toggle('on',k>0);$('[data-dsum]').textContent=t;$('[data-dn]').textContent=`${k} ${w}`;
 $('[data-empty]').hidden=k>0;$('[data-tot]').hidden=!k;$('[data-tot]').textContent='Итого '+t;
 $('[data-lines]').replaceChildren(...L.map(x=>el('li',{},el('span',{textContent:x.n}),el('b',{textContent:cost(x)}),el('button',{type:'button',className:'x',textContent:'Убрать',ariaLabel:'Убрать: '+x.n,onclick:()=>{pick.delete(x.n);sync()}}))));msg()}
function msg(){const v=n=>$(`[name=${n}]:checked`).value,nm=$('[name=name]').value.trim(),m=$('[name=msg]').value.trim(),L=[...pick].map(n=>ALL[n]);
 $('[data-wa]').href=wa([`Здравствуйте, Индира Ильшатовна! ${nm?'Меня зовут '+nm+'. ':''}Хочу записаться на приём.`,...(L.length?['',...L.map(x=>`• ${x.n}, ${cost(x)}`)]:[]),'',`Город: ${v('city')}. Удобно ${v('when')}.`,...(m?['Что беспокоит: '+m]:[])].join('\n'))}
dlg.addEventListener('input',msg);$('[data-hello]').href=wa('Здравствуйте, Индира Ильшатовна! Хочу записаться на приём.');$('[data-teach]').href=wa('Здравствуйте, Индира Ильшатовна! Интересует обучение. Подскажите программу и стоимость.');

/* прайс */
function tab(i,first){$$('[data-tabs] button').forEach((b,k)=>{b.setAttribute('aria-selected',k===i);b.tabIndex=k===i?0:-1;if(k===i&&!first)b.parentElement.scrollTo({left:b.offsetLeft-b.parentElement.clientWidth/2+b.offsetWidth/2,behavior:calm?'auto':'smooth'})});const [,l,n]=PRICE[i];$('[data-plist]').replaceChildren(el('div',{className:'rows'},...l.map(x=>row(x[0]))),...(n?[el('p',{className:'small',textContent:n})]:[]))}
$('[data-tabs]').append(...PRICE.map(([c],i)=>{const b=el('button',{type:'button',role:'tab',textContent:c,onclick:()=>tab(i)});b.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){const k=(i+d+PRICE.length)%PRICE.length;tab(k);$$('[data-tabs] button')[k].focus()}};return b}));tab(0,true);

/* дипломы */
$('[data-dip]').append(...DIP.map(([y,t,d,f])=>{const b=el('button',{type:'button',ariaLabel:'Открыть диплом: '+t},el('img',{src:`img/${f}.webp`,alt:'',loading:'lazy',width:1160,height:875}));b.onclick=()=>{const i=$('img',zoom);i.src=`img/${f}.webp`;i.alt='Диплом: '+t;show(zoom,b)};const l=el('li',{},b,el('div',{},el('h3',{textContent:t}),el('p',{textContent:`${d}, ${y} год`})));l.dataset.r='';return l}));

/* до и после */
$$('[data-ba]').forEach(b=>{const i=$('input',b),f=()=>b.style.setProperty('--x',i.value+'%');i.oninput=()=>{b.dataset.t='1';f()};f();
 if(!calm)new IntersectionObserver((es,o)=>{if(!es.some(e=>e.isIntersecting))return;o.disconnect();const t0=performance.now();(function s(t){if(b.dataset.t)return;const k=Math.min(1,(t-t0)/1900);i.value=50+Math.sin(k*Math.PI*2)*28*(1-k*.3);f();if(k<1)requestAnimationFrame(s);else{i.value=50;f()}})(t0)},{threshold:.6}).observe(b)});

/* движение */
const io=new IntersectionObserver(es=>es.filter(e=>e.isIntersecting).forEach((e,i)=>{e.target.style.setProperty('--d',i*.08+'s');e.target.classList.add('in');io.unobserve(e.target)}),{rootMargin:'0px 0px -8% 0px'});$$('[data-r],[data-m]').forEach(e=>io.observe(e));sync();

/* шапка и первый экран */
const fig=$('.fig'),ttl=$('.hero h1'),bar=$('.bar');
/* погружение: слои рисуются один раз, капля преломляет то, что под ней */
const deep=$('.deep'),cv=$('.deep canvas'),cx=cv.getContext('2d'),card=$('[data-card]'),gauge=$('[data-gauge]');
let W,H,D,lay=[],cur=-1,pos=0,vel=0,seen=false,raf=0;
const COL=[['#f0c6c6','#dc9ea3'],['#d58d97','#b9606f'],['#e2ac8e','#c67e67'],['#a23a4c','#6d1c2e'],['#2b0e18','#12060b']];
function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const wave=(x,i)=>Math.sin(x*.0042+i*1.9)*26+Math.sin(x*.011+i*3.1)*11;
function paint(i){const o=document.createElement('canvas'),P=90,h=H+P*2;o.width=W*D;o.height=h*D;const c=o.getContext('2d'),r=rng(i*77+5);c.scale(D,D);
 c.beginPath();c.moveTo(0,h);for(let x=0;x<=W+8;x+=8)c.lineTo(x,P+wave(x,i)-(i?0:-H*.16));c.lineTo(W,h);c.closePath();c.save();c.clip();
 const g=c.createLinearGradient(0,P,0,h);g.addColorStop(0,COL[i][0]);g.addColorStop(1,COL[i][1]);c.fillStyle=g;c.fillRect(0,0,W,h);
 if(i===0){const rh=24;for(let y=P+H*.12,k=0;y<h;y+=rh+k*.35,k++){let x=-60*r();while(x<W+60){const w=46+r()*46,hh=(rh+k*.3)*.8,yy=y+wave(x+w/2,0)*(1-k/60);c.fillStyle=`rgba(255,255,255,${.06+r()*.2})`;c.beginPath();c.ellipse(x+w/2,yy,w*.47,hh*.5,0,0,7);c.fill();if(k>9&&r()>.45){c.fillStyle='rgba(150,60,80,.32)';c.beginPath();c.arc(x+w/2,yy,3.4,0,7);c.fill()}x+=w}}}
 if(i===1){c.lineCap='round';for(let k=0;k<150;k++){const y=r()*h,a=r()*7,am=18+r()*46,f=.003+r()*.006;c.strokeStyle=r()>.4?`rgba(255,226,222,${.08+r()*.26})`:`rgba(110,24,48,${.08+r()*.2})`;c.lineWidth=1+r()*8;c.beginPath();for(let x=-20;x<=W+20;x+=14)c.lineTo(x,y+Math.sin(x*f+a)*am+Math.sin(x*f*2.7+a*2)*am*.3);c.stroke()}}
 if(i===2){const R=Math.max(34,Math.min(W,H)*.075);for(let y=0;y<h+R;y+=R*1.5)for(let x=(Math.round(y/(R*1.5))%2)*R*.9-R;x<W+R;x+=R*1.8){const q=R*(.78+r()*.3),X=x+r()*18,Y=y+r()*18,b=c.createRadialGradient(X-q*.35,Y-q*.4,q*.08,X,Y,q);b.addColorStop(0,'rgba(255,238,214,.85)');b.addColorStop(.5,'rgba(240,184,146,.6)');b.addColorStop(1,'rgba(160,76,66,.45)');c.fillStyle=b;c.beginPath();c.arc(X,Y,q,0,7);c.fill()}}
 if(i===3){const bh=46;for(let y=0;y<h+bh;y+=bh){const a=r()*7;for(let k=0;k<bh;k+=3){c.strokeStyle=`rgba(${k<8?'255,150,150':'40,4,14'},${k<8?.34-k*.03:.05+r()*.22})`;c.lineWidth=2.4;c.beginPath();for(let x=-10;x<=W+10;x+=16)c.lineTo(x,y+k+Math.sin(x*.004+a*.12+y*.006)*22);c.stroke()}c.strokeStyle='rgba(255,196,190,.1)';c.lineWidth=2;for(let x=r()*9;x<W;x+=11){const yy=y+Math.sin(x*.004+a*.12+y*.006)*22;c.beginPath();c.moveTo(x,yy+6);c.lineTo(x+3,yy+bh-5);c.stroke()}}}
 if(i===4){o.v=[];c.lineCap='round';const br=(x,y,a,l,w)=>{if(w<.7||l<14)return;const X=x+Math.cos(a)*l,Y=y+Math.sin(a)*l,mx=(x+X)/2+(r()-.5)*l*.5,my=(y+Y)/2+(r()-.5)*l*.5;c.strokeStyle=`rgba(224,84,108,${.18+w*.055})`;c.lineWidth=w;c.shadowColor='#e0546c';c.shadowBlur=w*2.6;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(mx,my,X,Y);c.stroke();o.v.push([x,y,mx,my,X,Y,w]);br(X,Y,a+(r()-.35)*.8,l*(.8+r()*.18),w*.8);if(r()>.25)br(X,Y,a-(r()+.25)*.9,l*.72,w*.62)};
  for(const [x,y,a] of [[W*.5,h,-1.57],[W,h*.9,-2.6],[0,h*.95,-.5],[W*.75,h,-1.2],[W*.25,h,-1.9]])br(x,y,a,Math.max(Math.min(W,H)*.2,H*.165),9);c.shadowBlur=0}
 c.restore();c.strokeStyle='rgba(255,240,238,.5)';c.lineWidth=2;c.beginPath();for(let x=0;x<=W+8;x+=8)c.lineTo(x,P+wave(x,i)-(i?0:-H*.16));c.stroke();return o}
function size(){const b=cv.getBoundingClientRect();if(W===Math.round(b.width)&&Math.abs(H-b.height)<90)return;W=Math.round(b.width);H=Math.round(b.height);D=Math.min(devicePixelRatio||1,W<700?2:1.5);cv.width=W*D;cv.height=H*D;lay=COL.map((_,i)=>paint(i))}
function scene(c,y0,t){c.fillStyle='#d58b98';c.fillRect(0,0,W,H);for(let i=0;i<5;i++){const y=i*H-y0-90;if(y<H&&y>-H-180)c.drawImage(lay[i],0,y,W,H+180)}
 const y=4*H-y0-90;if(y<H&&!calm)for(let k=0;k<lay[4].v.length;k+=5){const v=lay[4].v[k],u=(t*.0004+k*.137)%1,m=1-u;c.fillStyle='rgba(255,214,206,.85)';c.beginPath();c.arc(m*m*v[0]+2*m*u*v[2]+u*u*v[4],y+m*m*v[1]+2*m*u*v[3]+u*u*v[5],Math.max(1.1,v[6]*.3),0,7);c.fill()}}
let off;
function frame(t){raf=0;const b=deep.getBoundingClientRect(),p=Math.max(0,Math.min(1,-b.top/(b.height-H))),z=p*4*H,d=z-pos;pos=calm?z:pos+d*.16;vel+=((calm?0:d*.16)-vel)*.2;
 cx.setTransform(D,0,0,D,0,0);scene(cx,pos,t);
 const m=W<900,x=m?W*.5:W*.62,y=m?H*.27:H*.5,R=m?Math.min(W*.2,H*.12):Math.min(W*.115,H*.2),s=Math.max(-.35,Math.min(.35,vel/160)),w=calm?0:Math.sin(t*.0016)*.025,rx=R*(1-Math.abs(s)*.45+w),ry=R*(1+Math.abs(s)*.8-w);
 const path=()=>{cx.beginPath();const tip=Math.max(0,s)*2.3+.12;cx.moveTo(x,y-ry*(1+tip));cx.bezierCurveTo(x+rx*.3,y-ry*(1-tip*.1),x+rx*1.02,y-ry*.62,x+rx,y+ry*.06);cx.bezierCurveTo(x+rx*.98,y+ry*.62,x+rx*.55,y+ry,x,y+ry);cx.bezierCurveTo(x-rx*.55,y+ry,x-rx*.98,y+ry*.62,x-rx,y+ry*.06);cx.bezierCurveTo(x-rx*1.02,y-ry*.62,x-rx*.3,y-ry*(1-tip*.1),x,y-ry*(1+tip));cx.closePath()};
 off=off||document.createElement('canvas');const q=Math.ceil(R*2.8*D);if(off.width!==q)off.width=off.height=q;const oc=off.getContext('2d');oc.drawImage(cv,(x-R*1.4)*D,(y-R*1.4)*D,q,q,0,0,q,q);
 cx.save();cx.shadowColor='rgba(50,4,18,.5)';cx.shadowBlur=60;cx.shadowOffsetY=34;path();cx.fillStyle='#c98792';cx.fill();cx.restore();
 cx.save();path();cx.clip();cx.translate(x,y);cx.rotate(Math.PI);const k=R*1.75;cx.drawImage(off,-k,-k,k*2,k*2);cx.rotate(-Math.PI);
 let g=cx.createRadialGradient(0,ry*.1,rx*.3,0,0,ry*1.15);g.addColorStop(0,'rgba(255,255,255,.2)');g.addColorStop(.62,'rgba(255,255,255,0)');g.addColorStop(.86,'rgba(70,6,26,.34)');g.addColorStop(1,'rgba(255,240,240,.75)');cx.fillStyle=g;cx.fillRect(-R*2,-R*4,R*4,R*7);
 g=cx.createLinearGradient(0,ry*.35,0,ry);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(255,255,255,.55)');cx.fillStyle=g;cx.beginPath();cx.ellipse(0,ry*.66,rx*.6,ry*.26,0,0,7);cx.fill();
 cx.filter='blur(2px)';cx.fillStyle='rgba(255,255,255,.92)';cx.beginPath();cx.ellipse(-rx*.42,-ry*.36,rx*.13,ry*.27,.5,0,7);cx.fill();cx.beginPath();cx.arc(-rx*.56,ry*.06,rx*.05,0,7);cx.fill();cx.filter='none';cx.restore();
 const i=Math.min(4,Math.round(p*4));if(i!==cur)step(i);
 if(seen&&(!calm||Math.abs(d)>.5))raf=requestAnimationFrame(frame)}
function step(i){cur=i;const [t,d,l]=DEEP[i];card.replaceChildren(el('div',{className:'in'},el('h3',{textContent:t}),el('p',{textContent:d}),...l.map(row)));$$('button',gauge).forEach((b,k)=>b.setAttribute('aria-current',k===i))}
gauge.append(...DEEP.map(([t],i)=>el('li',{},el('button',{type:'button',textContent:t,onclick:()=>{const b=deep.getBoundingClientRect();scrollTo({top:scrollY+b.top+(b.height-H)*i/4+1,behavior:calm?'auto':'smooth'})}}))));step(0);
const go=()=>{if(!raf)raf=requestAnimationFrame(frame)};
new IntersectionObserver(e=>{seen=e[0].isIntersecting;if(seen){size();go()}},{rootMargin:'30% 0px'}).observe(deep);
addEventListener('resize',()=>{size();go()});
/* крупная фраза загорается по словам */
const say=$('.say p');say.replaceChildren(...say.textContent.trim().split(/\s+/).flatMap(w=>[el('span',{textContent:w}),' ']));const ws=$$('span',say);
function onS(){if(seen)go();const y=scrollY,h=innerHeight;bar.classList.toggle('on',y>h*.7);if(calm){ws.forEach(w=>w.className='on');return}
 if(y<h*1.2){fig.style.translate=`0 ${y*.05}px`;ttl.style.translate=`0 ${y*.32}px`}
 const b=say.getBoundingClientRect(),k=(h*.86-b.top)/(h*.5+b.height*.4);ws.forEach((w,i)=>w.classList.toggle('on',i/ws.length<k))}
addEventListener('scroll',onS,{passive:true});onS();
