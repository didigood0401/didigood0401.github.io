'use strict';
const $=id=>document.getElementById(id),nav=document.querySelector('nav');
const titles=['Пакет','Блокнот','Ручка','Открытка','Деликатес','Весь набор'];
const labels=['Материал','Оформление','Нанесение','Модель','Палитра','Подпись','Наполнение'];
const values=[['Синий матовый','Крафт','Хвойная ткань'],['Звезда','Лента','Северное сияние'],['Золотая фольга','Блинтовое тиснение','Наклейка'],['Dagger Soft Touch','Lobby Soft Touch Gold','Letra Gold','Dagger · белая','Lobby Gold · белая','Dagger · зелёная'],['Северная ночь','Бордо','Хвоя'],['С благодарностью за доверие','За новые совместные успехи','Тепла и благополучия'],['Вяленая утка','Вяленая говядина','Ассорти деликатесов']];
const groups=[[0,1],[2],[3],[4,5],[6],[]],query=new URLSearchParams(location.search);
const state=values.map((_,i)=>Number((query.get('set')||'')[i])||0).map((n,i)=>n>=values[i].length?0:n);
const val=i=>(light&&alt[i]||values[i])[state[i]],costs=[185,99,403,185,101,185],codes=[95910,228704,241313];
let light=query.get('tone')==='light';
const penType=()=>[0,1,2,0,1,0][state[3]];
const barrelColor=()=>['#18396e','#141418','#101015','#fffdfa','#fffdfa','#276648'][state[3]];
const paper='#fff9ed';
const alt=[['Айвори','Песочный','Светлый шалфей'],null,null,null,['Жемчужная','Пудровая','Шалфейная']];
function tone(on){
 if(on===light)return;
 light=on;
 state[3]=(on?[3,4,2,3,4,5]:[0,1,2,0,1,5])[state[3]];
 render()
}
$('light').onclick=()=>tone(true);$('dark').onclick=()=>tone(false);
let tab=query.has('set')?5:0,model=tab===5;
function button(parent,label,pressed,fn){
 const b=document.createElement('button');b.textContent=label;b.onclick=fn;
 if(pressed!==null)b.setAttribute('aria-pressed',pressed);
 parent.append(b);return b
}
function go(i){tab=i;model=i===5;render();if(innerWidth<=940)nav.scrollIntoView()}
titles.forEach((v,i)=>button(nav,v,!i,()=>go(i)));
$('qty').value=query.get('n')||50;
function price(){
 const n=Number($('qty').value),v=costs[state[3]];
 const estimate=Number.isInteger(n)&&n>=1&&n<=1e6?n+' × '+v+' ₽ = '+(n*v).toLocaleString('ru')+' ₽':'Укажите целый тираж от 1 до 1 000 000';
 $('price').textContent=estimate;
 $('estimate').textContent='Только ручки · '+estimate+'. Ориентир на 16.12.2026 без нанесения и доставки. Перед заказом уточните цену и наличие.';
 document.querySelector('output').textContent='';
}
$('qty').oninput=price;
function render(){
 $('light').setAttribute('aria-pressed',light);$('dark').setAttribute('aria-pressed',!light);
 document.querySelector('.summary small').textContent='Альфа-М · 2027 · '+(light?'Светлый':'Классический');
 [...nav.children].forEach((b,i)=>b.setAttribute('aria-pressed',i===tab));
 const [m,d,b,p,c,s,f]=state,w=[30,34,34][b],y=[73,94,76][b];
 const dim=val(2)+' · '+(b===2?'Ø 34 мм, знак 21,5 мм':'ширина '+w+' мм')+'. Центр в 39 мм слева и '+y+' мм сверху.';
 $('number').textContent='0'+(tab+1)+'   /   06';
 $('name').textContent=['Упаковка','Еженедельник','Ручка','С Новым годом!','К праздничному столу','Вместе'][tab];
 $('options').replaceChildren();
 for(const i of groups[tab]){
 const field=document.createElement('fieldset'),l=document.createElement('legend');l.textContent=labels[i];field.append(l);
 values[i].forEach((v,j)=>button(field,light&&alt[i]?alt[i][j]:v,state[i]===j,()=>{state[i]=j;render();field.isConnected||$('options').querySelectorAll('fieldset')[groups[tab].indexOf(i)].querySelectorAll('button')[j].focus({preventScroll:true})}));
 $('options').append(field)
 }
 $('spec').textContent=['360 × 410 × 154 мм. '+['Бумага с матовой ламинацией','Крафтовая бумага',light?'Ткань цвета шалфея':'Ткань глубокого зелёного цвета'][m]+', усиленное дно и парные ручки.','Moleskine Pocket 2027 · 90 × 140 мм. '+dim,['3331.40 · металл, поворотный механизм, 0,7 мм. Цена по акции.','18324.30 · чёрный soft touch, нажимная, 1 мм.','16710.30 · чёрный лак, золотистая отделка, поворотная, 0,7 мм.','3331.60 · белая, металл, 0,7 мм.','18324.60 · белая с золотистой отделкой, нажимная.','3331.90 · зелёная, металл, 0,7 мм.'][p]+' Синие чернила, сменный стержень.','105 × 148 мм. Зимний пейзаж Урала в тонких линиях. '+val(5)+'.','Футляр 198 × 339 × 101 мм. '+val(6)+' в закрытой заводской упаковке. Внешнее оформление едино для всех вариантов.','Вращайте набор мышью или пальцем. Для увеличения используйте колесо или два пальца. Состав и схема нанесения доступны ниже.'][tab];
 $('cost').hidden=tab!==2;$('catalog').href=p<3?'https://gifts.ru/id/'+codes[p]:'https://gifts.ru/catalog/mod/ruchka-sharikovaya-'+(p===4?'lobby-soft-touch-gold':'dagger-soft-touch');price();
 $('next').textContent=tab===5?'К составу набора ↓':'Далее · '+titles[tab+1]+' →';
 $('list').replaceChildren();
 groups.slice(0,5).forEach((g,i)=>{const a=button($('list'),'',null,()=>{go(i);nav.scrollIntoView()});const t=document.createElement('b');t.textContent=titles[i];const u=document.createElement('span');u.textContent=g.map(val).join(' · ')+' ↗';a.append(t,u)});
 $('dim').textContent=dim;
 const cover=$('cover').querySelector('div');
 cover.style.cssText='top:'+y+'mm;width:'+w+'mm;'+(b===2?'height:34mm;border:1px solid;border-radius:50%':'');
 cover.firstChild.style.width=(b===2?21.5:w)+'mm';
 view();
}
$('next').onclick=()=>tab===5?$('list').scrollIntoView():go(tab+1);
$('print').onclick=()=>{document.querySelector('details').open=true;window.print()};
$('share').onclick=async()=>{
 const url=new URL(location.href);url.search='';url.hash='';if(light)url.searchParams.set('tone','light');url.searchParams.set('set',state.join(''));url.searchParams.set('n',$('qty').value);
 const out=document.querySelector('output');
 try{await navigator.clipboard.writeText(url.href);out.textContent='Ссылка скопирована'}catch{out.textContent=url.href}
};
function enlarge(on){
 document.querySelector('.stage').classList.toggle('large',on);
 $('zoom').textContent=on?'Закрыть ×':'Увеличить ↗';
 view()
}
$('zoom').onclick=()=>enlarge(!document.querySelector('.large'));
document.addEventListener('keydown',e=>{if(e.key==='Escape')enlarge(false)});
$('mode').onclick=()=>{model=!model;view()};
$('reset').onclick=()=>view();
const gold='#ecc98c',navy='#142d4a',wine='#822537',green='#18453b',cream='#fff0d6';
const logo=document.querySelector('header img');
function art(i){
 const a=document.createElement('canvas'),x=a.getContext('2d'),[m,d,b,p,c,s]=state;
 const W=a.width=840,H=a.height=Math.round(W*[410/360,140/90,.12,148/105,339/198][i]);
 const base=[(light?[paper,'#e8d1ad','#d5e0d1']:[navy,'#c59865',green])[m],light?paper:'#26262b',barrelColor(),(light?[paper,'#fae4df','#e1e9dd']:[navy,wine,green])[c],light?'#dcc49d':wine][i];
 x.fillStyle=base;x.fillRect(0,0,W,H);
 const ink=light?navy:i===0&&m===1?navy:gold;
 function text(str,y,size,color=ink,font='Georgia'){x.fillStyle=color;x.textAlign='center';x.font=size+'px '+font;x.fillText(str,420,y,765)}
 function sign(cx,cy,w,color){
 if(!logo.naturalWidth)return;
 const l=document.createElement('canvas');l.width=w;l.height=w*.9535;
 const ctx=l.getContext('2d');ctx.drawImage(logo,0,0,w,l.height);
 if(color){ctx.globalCompositeOperation='source-in';ctx.fillStyle=color;ctx.fillRect(0,0,w,w)}
 x.drawImage(l,cx-w/2,cy-l.height/2)
 }
 function line(points,color=ink,width=2){x.strokeStyle=color;x.lineWidth=width;x.beginPath();for(const [u,v] of points)x.lineTo(u,v);x.stroke()}
 function star(u,v,r){for(let j=0;j<4;j++){let t=j*Math.PI/4,h=j%2?r*.42:r;line([[u-Math.cos(t)*h,v-Math.sin(t)*h],[u+Math.cos(t)*h,v+Math.sin(t)*h]])}}
 if(i===0){
 if(d===1){x.fillStyle=m===1?navy:wine;x.fillRect(110,0,110,H);for(let y=42;y<H;y+=80)star(164,y,15)}
 if(d===2){for(let j=0;j<14;j++)line(Array.from({length:211},(_,k)=>[k*4,655+j*7+41*Math.sin(k*.054+j*.08)]));for(let j=1;j<12;j++)star(65+j*61,184+(j*179)%425,9+j)}
 if(!d){star(420,232,34);line([[76,835],[308,835]]);line([[532,835],[764,835]])}
 sign(d===1?500:420,d===2?383:477,d===2?185:240,ink);text('2 0 2 7',d===1?705:850,42)
 }else if(i===1){
 text('2 0 2 7',150,48,'#545357');x.fillStyle='#141417';x.fillRect(719,0,45,H);
 if(b===2){x.fillStyle=cream;x.beginPath();x.arc(364,709,159,0,Math.PI*2);x.fill()}
 if(b===1)sign(366,880,317,'#555459');
 sign(364,[681,877,709][b],[280,317,201][b],[light?'#996829':gold,light?'#b4a893':'#0e0e10',null][b])
 }else if(i===2){text('АЛЬФА-М',72,57,p===3||p===4?navy:p===2?gold:cream,'Arial')}
 else if(i===3){
 x.strokeStyle=ink;x.lineWidth=2;x.strokeRect(32,32,776,H-64);sign(420,149,140,ink);
 text('С Новым годом!',355,83,light?wine:cream);text('2 0 2 7',455,54);star(420,580,52);
 for(let j=0;j<24;j++)star(78+(j*137)%680,505+(j*59)%203,4+j%7);
 for(let j=0;j<10;j++)line(Array.from({length:190},(_,k)=>[42+k*4,800+j*9+43*Math.sin(k*.037+j*.03)+13*Math.cos(k*.071)]),ink,1.4);
 for(let j=0;j<9;j++){let u=[90,139,203,255,577,637,690,732,762][j],h=105+(j*73)%213;line([[u,889-h],[u,895]]);for(let k=1;k<24;k++){let y=889-h+h*k/25,r=h*k/126;line([[u-r,y+19],[u,y],[u+r,y+19]],ink,1.6)}}
 text(val(5),1030,37,light?wine:cream);text('А Л Ь Ф А - М',1110,23,ink,'Arial')
 }else{x.fillStyle=cream;x.fillRect(192,0,456,H);sign(420,345,210);star(420,590,44);text('К праздничному',752,49,navy);text('столу',826,49,navy);text('2 0 2 7',1270,48,wine)}
 return a
}
let renderer,controls,world,cam;
function build(T,i){
 const g=new T.Group(),[m,d,b,,c]=state,p=penType();
 const mat=(color,metalness=0)=>new T.MeshStandardMaterial({color,metalness,roughness:.43});
 const face=()=>{const map=new T.CanvasTexture(art(i));map.encoding=T.sRGBEncoding;map.anisotropy=4;return new T.MeshBasicMaterial({map})};
 function add(geo,material,x=0,y=0,z=0){const mesh=new T.Mesh(geo,material);mesh.position.set(x,y,z);g.add(mesh);return mesh}
 function box(w,h,l,col,x=0,y=0,z=0){return add(new T.BoxGeometry(w,h,l),mat(col),x,y,z)}
 function front(w,h,z){return add(new T.PlaneGeometry(w,h),face(),0,0,z)}
 if(i===0){
 const col=(light?[paper,'#e8d1ad','#d5e0d1']:[navy,'#be905c',green])[m];
 for(const j of [-1,1]){
 box(360,410,2,col,0,0,j*76);box(2,410,151,col,j*179);
 const curve=new T.CatmullRomCurve3([[-78,175,82],[-70,261,40],[0,295,32],[70,261,40],[78,175,82]].map(([x,y,z])=>new T.Vector3(x,y,j*z)));
 add(new T.TubeGeometry(curve,64,5,12,false),mat(col));
 for(const k of [-1,1])add(new T.TorusGeometry(7,1.3,10,32),mat(gold,.45),78*k,175,j*78)
 }
 box(360,2,154,col,0,-204);front(360,410,77.15)
 }else if(i===1){
 box(87,137,9,'#f1e7d6');box(90,140,1,light?paper:'#24242a',0,0,-5);box(90,140,1,light?paper:'#24242a',0,0,5);box(3,140,11,'#23232a',-44);front(90,140,5.55);
 box(4.8,140.5,11.6,'#151519',34.45);box(3,20,1,'#22222a',-36,-78)
 }else if(i===2){
 const r=[4.5,5,6.5][p],metal=p?gold:'#c3cfda',barrel=barrelColor();
 function part(x1,x2,a,b,col){const obj=add(new T.CylinderGeometry(a,b,x2-x1,64),mat(col,col===metal?.55:.12),(x1+x2)/2);obj.rotation.z=Math.PI/2}
 part(-70,-67,.35,.8,'#393938');part(-67,-54,1,r*.84,metal);
 part(-54,4,r*.84,r,p?barrel:metal);part(4,6,r,r,metal);part(6,p===1?58:64,r,r,barrel);part(p===1?58:64,69,r,p===1?3.5:2,metal);
 box(46,1.7,2.5,metal,38,r+1,0);box(4,3,2,metal,59,r,0);
 add(new T.PlaneGeometry(29,3.5),face(),p===1?-17:32,0,r+.12);g.rotation.z=.31
 }else if(i===3){box(105,148,.65,cream);front(105,148,.36)}
 else{box(198,339,68,navy,0,0,-16.5);box(200,341,33,light?paper:wine,0,0,34);front(200,341,50.6)}
 return g
}
function show3D(){
 const T=window.THREE;
 if(!renderer){
 renderer=new T.WebGLRenderer({canvas:$('scene'),antialias:true});renderer.outputEncoding=T.sRGBEncoding;
 renderer.setPixelRatio(Math.min(2,devicePixelRatio));
 }
 controls?.dispose();
 world?.traverse(o=>{o.geometry?.dispose();o.material?.map?.dispose();o.material?.dispose()});
 world=new T.Scene();world.background=new T.Color('#dedad2');
 world.add(new T.HemisphereLight(0xfffaf2,0xaabbd3,.95));
 const sun=new T.DirectionalLight(0xfff4e3,1.05);sun.position.set(-2,4,5);world.add(sun);
 if(tab===5){
 [[0,-120,0,-80],[4,184,-32,-20],[1,-161,-125,158],[2,-64,-134,186],[3,124,-123,197]].forEach(([i,x,y,z])=>{
 const item=build(T,i);item.position.set(x,y,z);if(i===2)item.rotation.z=1.38;
 if(i===1||i===3)item.rotation.y=-.19;world.add(item)
 })
 }else world.add(build(T,tab));
 const bounds=new T.Box3().setFromObject(world),center=bounds.getCenter(new T.Vector3()),size=bounds.getSize(new T.Vector3());
 const w=$('view').clientWidth,h=$('view').clientHeight;
 renderer.setSize(w,h,false);cam=new T.PerspectiveCamera(32,w/h,.5,10000);
 const dist=Math.max(size.y*1.35,size.x*1.26*h/w)*1.78+size.z*.65;
 cam.position.copy(center).add(new T.Vector3(tab===3?0:.26,tab===3?0:.18,1).multiplyScalar(dist));
 controls=new T.OrbitControls(cam,$('scene'));controls.target.copy(center);controls.enablePan=false;controls.minDistance=dist*.3;controls.maxDistance=dist*2;
 controls.addEventListener('change',()=>renderer.render(world,cam));controls.update();renderer.render(world,cam)
}
function view(){
 $('scene').setAttribute('aria-label',titles[tab]+' · вращение мышью или касанием');
 const [m,d,b,pen]=state,p=penType();
 const photo=light?null:['bag'+m+d,b?null:'book0',pen?null:'pen0',null,'box',null][tab];
 const live=model||!photo;
 $('photo').hidden=live;$('scene').hidden=!live;$('flat').hidden=true;
 $('mode').hidden=!photo;$('mode').textContent=live?'Студийный вид':'Смотреть в 3D';$('reset').hidden=!live;
 if(!live){$('photo').src=photo+'.jpg';$('photo').alt=titles[tab]+' · '+groups[tab].map(val).join(', ');return}
 try{show3D()}catch(err){
 $('scene').hidden=true;$('reset').hidden=true;$('mode').hidden=true;
 if(photo){$('photo').src=photo+'.jpg';$('photo').hidden=false}
 else{
 const a=$('flat');a.hidden=false;a.width=1200;a.height=900;const x=a.getContext('2d');
 function draw(i,cx,cy,w){
 const im=art(i),h=w*im.height/im.width;
 if(i!==2){x.drawImage(im,cx-w/2,cy-h/2,w,h);return}
 x.save();x.translate(cx,cy);x.scale(w/840,w/840);
 x.fillStyle=p?gold:'#adb4be';x.beginPath();x.moveTo(-420,0);x.lineTo(-320,-30);x.lineTo(396,-30);x.lineTo(396,30);x.lineTo(-320,30);x.fill();
 x.fillStyle=barrelColor();x.fillRect(p?-320:0,-30,p?661:370,60);
 x.drawImage(im,p===1?-192:46,-14,230,28);x.restore()
 }
 if(tab===5){draw(0,320,392,510);draw(4,760,343,326);draw(1,602,590,205);draw(3,982,567,255);draw(2,617,788,364)}
 else draw(tab,600,415,tab===2?835:480)
 }
 $('spec').textContent=($('spec').textContent.split(' WebGL')[0]).replace('Вращайте набор мышью или пальцем. Для увеличения используйте колесо или два пальца. ','')+' WebGL недоступен. Показана плоская схема.'
 }
}
window.addEventListener('resize',()=>{if(!$('scene').hidden)view()});
logo.addEventListener('load',view);
render();
