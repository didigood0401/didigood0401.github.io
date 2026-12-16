'use strict';
const $=q=>document.querySelector(q),$$=q=>[...document.querySelectorAll(q)];
const settings={A:'На стене за стойкой только роспись. Справа поднимается часть столешницы и открывается створка для прохода сотрудников.',B:'Название видно от входа над мониторами. На фасаде стойки осталась тонкая вставка цвета шампанского. Справа проход шириной 810 мм.'};
const pos={A:'Стойка по центру',B:'Стойка слева'};
const labels=['Стойка','Вход','Сбоку','Проход','Вывеска'];
const titles=['Вид спереди','От входа','Стойка сбоку','Проход в зал','Вывеска'];
const routes=[
 ['Бахилы','Бахилы и гигиена',50,65,'Shoes','Из светлой консоли слева от входа виден край бахил цвета фуксии. Справа от него отдельная урна с клапаном. Над консолью расположен дозатор с лотком.'],
 ['Гардероб','Гардероб и банкетка',75,68,'B6','Раздвижные двери шкафа оставляют проход свободным. Напротив консоли с бахилами можно присесть на банкетку длиной 1,6 м. Над ней круглое зеркало.'],
 ['Регистрация','Регистрация',69,43,'Desk','Две рабочие станции, место для подписи документов и терминал оплаты. Высота столешницы со стороны посетителя 900 мм.'],
 ['Проход','Проход к кабинетам',52,51,'B4','Световая линия огибает верхние углы и спускается по бокам проёма. Между ней и металлической кромкой проходит эмалевый кант в тон консоли.'],
 ['Ожидание','Места у окна',26,54,'Window','Четыре одинаковых кресла и два стола у окна. Вдоль стены напротив прохода расположена мягкая скамья. Свет с улицы регулируют две рулонные шторы.'],
 ['Кофе','Кофейная стойка',38,67,'Bar','Кофемашина и закрытая витрина собраны на общей тумбе рядом с окном. Столешницу можно протереть после использования. Запас посуды хранится за фасадами.']
];
const mats=[
 ['Стены и роспись','Обои с фактурой кремовой шпаклёвки','B5','#d6bfaa','Мелкий рельеф обоев виден сквозь полупрозрачные слои росписи. Для влажной уборки подбираем моющееся покрытие и проверяем образец с нанесённым рисунком.'],
 ['Пол','Кварцвинил под камень','Stone','#ad9b89','Прямоугольные плашки 329 × 659 мм идут вдоль входного зала. Спокойный рисунок известняка переходит через проём в соседнюю комнату. Для подбора важны плотные стыки и возможность влажной уборки.'],
 ['Потолок и свет','Armstrong · модуль 600 × 600 мм','Ceiling','#e6e1d9','В сетку подвесного потолка встроены световые панели Armstrong. Для кассет предусмотрена моющаяся поверхность. По краю проходит тёплая подсветка. Оттенок кассет и степень матовости проверяем под тем же светом.'],
 ['Окна и шторы','Моющиеся рамы и рулонные шторы','Window','#b6cfd9','Для окна предложены гладкие рамы и подоконник без открытых пор. Для каждой створки предусмотрена отдельная рулонная штора с полотном для влажной протирки. Шторы поднимаются для мытья стекла.'],
 ['Обивка','Винил с мелкими вкраплениями','Fabric','#086854','Один насыщенный оттенок на банкетках, креслах и стульях. Скруглённые подушки с тонким кантом. Подбираем обивку с мелким зерном и поверхностью, которую можно протирать.'],
 ['Стойка и вставка','Белый композит и металл','A5','#fffdf9','Белый композит огибает углы стойки. Вдоль фасада идёт тонкая металлическая вставка. В варианте А она разделена по линии открывания правой секции.']
];
let tone='E',lit=true,v='B',view=0,zone=0,midx=0,layer='Plan',compare=false;
const fmt=i=>String(i+1).padStart(2,'0'),path=n=>n.endsWith('.svg')?n:((tone!=='E'&&!['Stone','Ceiling'].includes(n))?(n.startsWith('Map')?'Map'+tone+n.slice(3):tone+n):n)+'.webp',idxs=[2,1,3,4,5];
const pic=(x=v,i=view)=>i===3?'B4':x+idxs[i],routePic=i=>i===2?v+'2':routes[i][4];
const setImg=(el,id,alt)=>{let url=path(id);if(el.getAttribute('src')!==url){el.src=url;if(el.animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches)el.animate([{opacity:.55},{opacity:1}],{duration:245})}el.alt=alt};
const press=(s,fn)=>$$(s).forEach((el,i)=>el.setAttribute('aria-pressed',String(fn(el,i))));
const make=(place,text,props,click)=>{let e=document.createElement('button');e.textContent=text;for(let k in props)e.setAttribute(k,props[k]);e.onclick=click;$(place).append(e);return e};
const targetName=()=>layer==='Clinic'?'Clinic.svg':layer+'-'+v+'.svg';
function moveSlide(d){view=(view+d+labels.length)%labels.length;showHero()}
function showHero(){
 const single=view===3||view===4;if(single)compare=false;
 $('#compare').hidden=single;$('#compare').setAttribute('aria-pressed',String(compare));$('#compare').textContent=compare?'Один вид':'Сравнить А и Б';
 labels[4]=v==='A'?'Фасад':'Вывеска';titles[4]=v==='A'?'Деталь стойки':'Вывеска';const last=$('.film button:last-child');last.lastChild.nodeValue=labels[4];last.setAttribute('aria-label',titles[4]);$('#num').textContent=fmt(view)+' / 05';$('#caption').textContent=titles[view];
 $('#split').hidden=!compare;$('#heroOpen').hidden=compare;
 setImg($('#heroPhoto'),pic(),titles[view]+'. '+pos[v]);
 if(!single){$('#leftPhoto').src=path(pic('A'));$('#rightPhoto').src=path(pic('B'))}
 $$('.film button').forEach((bt,i)=>{bt.querySelector('img').src=path(pic(v,i))});
 press('.film button',(_,i)=>i===view)
}
labels.forEach((s,i)=>{const bt=make('.film',s,{'aria-label':titles[i]},()=>{view=i;showHero()});const img=new Image();img.alt='';bt.prepend(img)});
$('#prev').onclick=()=>moveSlide(-1);$('#next').onclick=()=>moveSlide(1);
$('#compare').onclick=()=>{compare=!compare;if(compare){$('#split input').value='50';$('#split').style.setProperty('--x','50%')}showHero();if(compare)$('#split input').focus({preventScroll:true})};
$('#split input').oninput=e=>$('#split').style.setProperty('--x',e.target.value+'%');
function showRoute(){
 const t=routes[zone];setImg($('#mapView'),'Map'+v,'Разрез. '+pos[v]);setImg($('#pointPic'),routePic(zone),t[1]);
 $('#pointText').innerHTML='<h3><span>'+fmt(zone)+'</span>'+t[1]+'</h3><p>'+t[5]+(zone===2?' '+settings[v]:'')+'</p>';
 press('#markers button',(_,i)=>i===zone);press('#keynames button',(_,i)=>i===zone);
 $('#advance').firstChild.nodeValue=zone===5?'К началу маршрута ':'Дальше по маршруту ';
 $('#markers').children[2].style.left=(v==='A'?71:68)+'%';
}
routes.forEach(([s,title,x,y],i)=>{
 const click=()=>{zone=i;showRoute();if(innerWidth<701)$('#pointOpen').scrollIntoView({block:'start'})};
 const pt=make('#markers',i+1,{'aria-label':title,title,'class':'spot'},click);pt.style.cssText='left:'+x+'%;top:'+y+'%';
 make('#keynames',fmt(i)+'  '+s,{},click)
});
$('#advance').onclick=()=>{zone=(zone+1)%6;showRoute();if(innerWidth<701)$('#pointOpen').scrollIntoView({block:'start'})};
mats.forEach(([name,call,pic,color,detail],i)=>{
 const sec=document.createElement('section');sec.id='mat'+i;$('#materialsList').append(sec);
 const btn=make('#mat'+i,name,{'aria-expanded':String(i===0),'aria-controls':'txt'+i},()=>{midx=i;showMat();const box=$('.matbox');if(innerWidth<701&&(box.getBoundingClientRect().top<-10||box.getBoundingClientRect().bottom>innerHeight))box.scrollIntoView({block:'start'})});
 const chip=document.createElement('i');chip.className='sample';chip.style.backgroundColor=color;btn.prepend(chip);
 const desc=document.createElement('p');desc.id='txt'+i;desc.textContent=detail;sec.append(desc);
});
function showMat(){
 const [name,call,img]=mats[midx];
 $('#matIndex').textContent=fmt(midx)+' / 06   ·   '+name;
 $('#matOpen').setAttribute('aria-label','Увеличить. '+call);
 setImg($('#matPic'),img,name+'. '+call);$('#callout').textContent=call;
 $$('#materialsList button').forEach((el,i)=>{el.setAttribute('aria-expanded',String(i===midx));el.nextElementSibling.hidden=i!==midx})
}
function stepMat(d){midx=(midx+d+mats.length)%mats.length;showMat()}
$('#matNext').onclick=()=>stepMat(1);
$('#matPrev').onclick=()=>stepMat(-1);
$('#matOpen').onkeydown=e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();stepMat(e.key==='ArrowRight'?1:-1)}};
gesture($('#matOpen'),stepMat);
function showPlan(){
 const words=layer==='Plan'?[v==='A'?'Справа у стойки откидная секция шириной 450 мм. При открытой секции от неподвижной части до стены остаётся 885 мм. Механизм нужно согласовать с изготовителем.':'Стойка сдвинута влево. Справа проход шириной 810 мм остаётся открытым.','Цифры на листе обозначают бахилы, шкаф, банкетку, стойку и проход в соседний зал.']:layer==='Power'?['Для каждого рабочего места предусмотрены четыре розетки и сетевой порт. На правой стене отмечена сервисная пара, за стойкой вывод для арки.','Это эскиз расположения точек. Питание подсветки по периметру и подключение оборудования уточняются в рабочем проекте.']:['Вход ведёт в зону регистрации. Слева расположен зал ожидания с кофе, за ним коридор к кабинетам. Педиатрия занимает отдельное помещение.','На общей схеме показан вариант А. Выбор стойки меняет только входную группу.'];
 $('#planInfo').innerHTML=words.map(t=>'<p>'+t+'</p>').join('');
 press('[data-plan]',bt=>bt.dataset.plan===layer);
 setImg($('#drawing'),targetName(),$('.planlist [aria-pressed=true]').textContent);
 $('.plancontent .switch').hidden=layer==='Clinic'
}
function select(a){
 v=a;compare=false;press('[data-v]',e=>e.dataset.v===v);$('#choice').textContent=settings[v];showHero();showRoute();showPlan()
}
$$('[data-v]').forEach(e=>e.onclick=()=>select(e.dataset.v));$$('[data-plan]').forEach(e=>e.onclick=()=>{layer=e.dataset.plan;showPlan()});
const modal=$('#zoom');let set=[],current=0;
function scale(on){
 $('.canvas').classList.toggle('enlarge',on);$('#scale').setAttribute('aria-pressed',String(on));$('#scale').textContent=on?'Уместить  −':'Увеличить  +';
 const target=$('.canvas');requestAnimationFrame(()=>{target.scrollLeft=(target.scrollWidth-target.clientWidth)/2;target.scrollTop=(target.scrollHeight-target.clientHeight)/2})
}
function slide(by){
 current=(current+by+set.length)%set.length;const [pic,title]=set[current];
 setImg($('#full'),pic,title);$('.canvas').classList.toggle('sheet',pic.endsWith('.svg'));$('#zoomcap').textContent=title;
 $('#back').hidden=$('#forward').hidden=set.length===1;scale(false)
}
function openSet(arr,i=0){set=arr;current=i;modal.showModal();slide(0)}
$('#heroOpen').onclick=()=>openSet(titles.map((title,i)=>[pic(v,i),title+' · '+pos[v]]),view);
$('#mapOpen').onclick=()=>openSet([['MapA','А · Стойка по центру'],['MapB','Б · Стойка слева']],v==='A'?0:1);
$('#pointOpen').onclick=()=>openSet(routes.map((r,i)=>[routePic(i),r[1]]),zone);
$('#matOpen').onclick=()=>{modal.dataset.series='materials';openSet(mats.map(m=>[m[2],m[1]]),midx)};
modal.addEventListener('close',()=>{if(modal.dataset.series==='materials'){midx=current;showMat();delete modal.dataset.series}});
const loungeSet=()=>$$('[data-large]').filter(x=>!x.closest('[hidden]')).map(x=>[x.dataset.large,x.querySelector('img').alt]);
$$('[data-large]').forEach((e,i)=>e.onclick=()=>openSet(loungeSet(),i));
$('#seating').onclick=()=>openSet([['Sofa','Диван у экрана'],['Chair','Коралловый стул'],['B6','Диван у зеркала'],['Fabric','Кожа и кант'],['B4','Эмаль и свет в проёме'],['Window','Места у окна']]);
$('#sheetOpen').onclick=$('#planOpen').onclick=()=>openSet([[targetName(),$('#drawing').alt]]);
$('#dismiss').onclick=()=>modal.close();$('#scale').onclick=$('#full').onclick=()=>scale(!$('.canvas').classList.contains('enlarge'));
$('#back').onclick=()=>slide(-1);$('#forward').onclick=()=>slide(1);
document.addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight'].includes(e.key)||e.target.matches('input'))return;
 const d=e.key==='ArrowRight'?1:-1;
 if(modal.open)slide(d);else if(e.target.closest('.gallery'))moveSlide(d)
});
function gesture(el,handler){let x,y;
 el.addEventListener('touchstart',ev=>{if(ev.touches.length!==1){x=null;return}x=ev.touches[0].clientX;y=ev.touches[0].clientY},{passive:true});
 el.addEventListener('touchend',ev=>{if(x==null||el.classList.contains('enlarge'))return;
 let dx=ev.changedTouches[0].clientX-x,dy=ev.changedTouches[0].clientY-y;
 if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.5)handler(dx>0?-1:1);x=null},{passive:true})}
gesture($('#heroOpen'),moveSlide);gesture($('.canvas'),slide);
function setLamp(on){
 lit=on;press('[data-lit]',e=>e.dataset.lit===String(+on));
 setImg($('#signpic'),on?'B5':'Off',on?'Вывеска с подсветкой':'Вывеска без подсветки');
 $('#lightText').textContent=on?'Свет за буквами включён. Контуры подсвечены на кремовой стене.':'Свет за буквами выключен. На стене видны тени объёмных букв.';
}
$$('[data-lit]').forEach(e=>e.onclick=()=>setLamp(e.dataset.lit==='1'));
$('#signOpen').onclick=()=>openSet([['Off','Вывеска без подсветки'],['B5','Вывеска с подсветкой']],lit?1:0);
const loungeText=$('#loungeCopy').textContent,oldRoute=routes.map(a=>[...a]),vinylNote=mats[4][4];
function changeTone(t){
 tone=t;document.documentElement.dataset.tone=t;
 press('button[data-tone]',e=>e.dataset.tone===tone);
 $('#toneText').textContent=t==='L'?'Голубая кожа и рельефная спинка цвета ириса. У коралловых стульев солнечный кант. Все четыре оттенка встречаются на своде арки.':t==='E'?'В центре росписи фиолетовый и голубой переходят в коралловый и солнечный жёлтый.':'Широкие полупрозрачные волны пересекаются. Сквозь цвет видна кремовая фактура стены.';
 const leather=t==='L';
 $('#seating').hidden=$('.leatherDetails').hidden=!leather;
 $('#loungeCopy').textContent=leather?'У двух столиков стоят четыре коралловых стула с открытой спинкой. За ними кожаный диван с мягкими подлокотниками. Обивка повторяет цвета арки.':loungeText;
 routes[1][1]=leather?'Гардероб и диван':oldRoute[1][1];
 routes[1][5]=leather?'На кожаном диване длиной 1,6 м удобно переобуться у входа. За ним круглое зеркало, справа шкаф со сдвижными дверцами.':oldRoute[1][5];
 routes[3][5]=leather?'Левый и правый углы проёма скруглены по-разному. По внутренней кромке проходит тёплый свет. На эмали голубой переходит в фиолетовый, солнечный и коралловый.':oldRoute[3][5];
 routes[4][5]=leather?'Вдоль стены стоит диван с рельефной спинкой. У двух столиков четыре одинаковых коралловых стула на тонких опорах.':oldRoute[4][5];
 $('#markers').children[1].setAttribute('aria-label',routes[1][1]);$('#markers').children[1].title=routes[1][1];
 const win=$('[data-large=Window] img');win.alt=leather?'Стулья у окна и кожаный диван':'Вид от прохода на окно, столик и банкетку';
 $$('#lounge [data-large]').forEach(b=>{let i=b.querySelector('img');if(!b.closest('[hidden]'))setImg(i,b.dataset.large,i.alt)});
 mats[4][4]=leather?'На подушках диванов голубая кожа, на рельефных спинках оттенок ириса. Коралловые стулья отделаны жёлтым кантом. До заказа проверяем на образце, как кожа, швы и кант переносят уборку средствами клиники.':vinylNote;
 $('#txt4').textContent=mats[4][4];
 $('#mat4 i').style.backgroundColor=leather?'#6a56b3':t==='E'?'#066b5d':'#26569c';
 mats[4][1]=leather?'Кожа · четыре цвета':(t==='E'?'Изумрудный':'Синий')+' винил с вкраплениями';
 showHero();showRoute();showMat();setLamp(lit)
}
$$('button[data-tone]').forEach(e=>e.onclick=()=>{if(e.closest('.mattones'))midx=4;changeTone(e.dataset.tone)});
const initial=new URLSearchParams(location.search);
const requested=initial.get('layout')==='a'?'A':'B';
lit=initial.get('sign')!=='day';
select(requested);
changeTone(initial.get('finish')==='leather'?'L':initial.get('finish')==='blue'?'S':'E');
function saveSelection(){
 if(!/^https?:$/.test(location.protocol))return;
 const url=new URL(location.href);
 for(const [key,value] of [['layout',v==='A'?'a':''],['finish',tone==='L'?'leather':tone==='S'?'blue':''],['sign',lit?'':'day']]){
    if(value)url.searchParams.set(key,value);else url.searchParams.delete(key)
 }
 history.replaceState(null,'',url);
}
for (const el of document.querySelectorAll('[data-v],button[data-tone],[data-lit]'))el.addEventListener('click',saveSelection);



// A browser can suppress the click immediately after a fast swipe.
// Accept a stationary single finger on the same control and consume its synthetic click.
for(const button of $$('.matnav button,.mattones button,#back,#forward,#dismiss,#scale,#matOpen')){
 let start=null;
 button.addEventListener('touchstart',ev=>{start=ev.touches.length===1?ev.touches[0]:null},{passive:true});
 button.addEventListener('touchcancel',()=>{start=null},{passive:true});
 button.addEventListener('touchmove',ev=>{
   if(!start||ev.touches.length!==1||Math.hypot(ev.touches[0].clientX-start.clientX,ev.touches[0].clientY-start.clientY)>9)start=null
 },{passive:true});
 button.addEventListener('touchend',ev=>{
   const begin=start;start=null;
   if(!begin||ev.touches.length||!ev.cancelable||ev.defaultPrevented)return;
   const end=ev.changedTouches[0];
   if(begin.identifier===end.identifier&&Math.hypot(end.clientX-begin.clientX,end.clientY-begin.clientY)<9&&button.contains(document.elementFromPoint(end.clientX,end.clientY))){
     ev.preventDefault();button.focus({preventScroll:true});button.click()
   }
 },{passive:false});
}
