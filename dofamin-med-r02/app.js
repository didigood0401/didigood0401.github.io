'use strict';
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const names=['От входа','Прямой вид','Вид сбоку','Проход в зал','Вывеска'];
const alts=['Общий вид от двери, арка за стойкой, зеркало и кушетка справа','Стойка с двумя моноблоками и зоной для подписи документов','Ракурс у кушетки на пониженную часть стойки','Консоль для бахил, дозатор и окантовка прохода в зал','Знак на кремовой стене над четырьмя волнами'];
const positions={
 A:['А · По центру','Стойка по оси зала. Справа открывается секция шириной 450 мм, через которую сотрудники проходят к двум рабочим местам.','Для входа за стойку нужно поднять столешницу и открыть фасад. Расстояние от неподвижной части до стены составит 885 мм. Механизм требует проверки с мебельщиком.'],
 B:['Б · Слева','Стойка сдвинута к левой стене. Справа остаётся постоянный проход для сотрудников. Открывать секцию не нужно.','От края стойки до правой стены 810 мм по эскизу. На столешнице справа можно подписать документы и оплатить приём.']
};
const dialog=$('dialog'),slides=all('[data-slide]'),split=$('#split'),range=$('#range');
let detail=0;
const tour=all('[data-photo]');
let current=0,vari='A',layer='Plan',extra=false;
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
function active(nodes,flag){nodes.forEach(n=>n.setAttribute('aria-pressed',String(flag(n))))}
function display(img,url,alt){
 if(img.getAttribute('src')!==url){img.src=url;
 if(!reduce.matches && !img.closest('#split')) img.animate([{transform:'scale(1.012)',opacity:.80},{transform:'scale(1)',opacity:1}],{duration:280,easing:'ease-out'});}
 img.alt=alt;
}
function show(index){
 current=(index+slides.length)%slides.length;
 active(slides,n=>Number(n.dataset.slide)===current);
 const url=vari+(current+1)+'.jpg',alt=positions[vari][0]+'. '+alts[current];
 display($('#scene'),url,alt);
 if(dialog.open && !extra)display($('#big'),url,alt);
 if(!split.hidden){
 display($('#lhs'),'A'+(current+1)+'.jpg','А. '+alts[current]);
 display($('#rhs'),'B'+(current+1)+'.jpg','Б. '+alts[current]);}
 all('.count').forEach(n=>n.textContent='0'+(current+1)+' / 05');
 all('.caption').forEach(n=>n.textContent=(n.closest('dialog')?positions[vari][0]+' · ':'')+names[current]);
}
function comparing(on){
 $('#compare').setAttribute('aria-pressed',String(on));
 $('#compare').textContent=on?'Закрыть':'Сравнить';
 $('#zoom').hidden=on;split.hidden=!on;
 if(on){range.value=50;slide();show(current);range.focus({preventScroll:true})}
}
function slide(){split.style.setProperty('--pos',range.value+'%');range.setAttribute('aria-valuetext','А '+range.value+'%, Б '+(100-range.value)+'%')}
range.oninput=slide;
$('#compare').onclick=()=>comparing(split.hidden);
function map(){
 active(all('[data-layer]'),n=>n.dataset.layer===layer);
 const key=layer+'-'+vari;all('[data-plan]').forEach(n=>n.hidden=n.dataset.plan!==key);
 $('#sheet').href=key+'.svg';$('#flowList').hidden=layer!=='Plan';$('#powerList').hidden=layer!=='Power';
}
function variant(v){vari=v;comparing(false);$('#inroom').src=v+'5.jpg';active(all('[data-v]'),n=>n.dataset.v===vari);
 $('#choice').textContent=positions[v][1];$('#staff').textContent=positions[v][2];
 slides.forEach((s,i)=>s.firstElementChild.src=v+(i+1)+'.jpg');show(current);map()}
slides.forEach((b,i)=>b.onclick=()=>show(i));
all('[data-step]').forEach(b=>b.onclick=()=>step(Number(b.dataset.step)));
all('[data-v]').forEach(b=>b.onclick=()=>variant(b.dataset.v));
all('[data-layer]').forEach(b=>b.onclick=()=>{layer=b.dataset.layer;map()});
$('#zoom').onclick=()=>{extra=false;dialog.showModal();show(current)};

function showDetail(at){
 detail=(at+tour.length)%tour.length;
 const b=tour[detail];
 display($('#big'),b.dataset.photo,b.firstElementChild.alt);
 $('dialog .caption').textContent=b.closest('figure').querySelector('figcaption').textContent;
 $('dialog .count').textContent='0'+(detail+1)+' / 04';
}
function step(n){extra?showDetail(detail+n):show(current+n)}
tour.forEach((b,i)=>b.onclick=()=>{extra=true;dialog.showModal();showDetail(i)});
dialog.onclose=()=>{extra=false};
all('[data-mark]').forEach(b=>b.onclick=()=>{
 const graph=b.dataset.mark==='sign';
 active(all('[data-mark]'),n=>n===b);
 $('#sign').hidden=!graph;$('#wall').hidden=graph;
 if(!reduce.matches)$(graph?'#sign':'#wall').animate([{opacity:.55,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:280,easing:'ease-out'});
});

$('#close').onclick=()=>dialog.close();
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!dialog.open&&!split.hidden){comparing(false);$('#compare').focus({preventScroll:true});return}
 if(e.target===range||(!dialog.open&&!e.target.closest('#views')))return;
 if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();step(e.key==='ArrowRight'?1:-1)}
});
for(const n of [$('#big'),$('#zoom')]){
 let x,y;
 n.addEventListener('touchstart',e=>{x=e.touches[0].clientX;y=e.touches[0].clientY},{passive:true});
 n.addEventListener('touchend',e=>{const d=x-e.changedTouches[0].clientX;if(Math.abs(d)>55&&Math.abs(d)>Math.abs(y-e.changedTouches[0].clientY)*1.5)step(d>0?1:-1)},{passive:true})
}
variant('A');