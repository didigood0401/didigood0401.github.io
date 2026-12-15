const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const names=['Стойка регистрации','Вид от входной двери','Гардероб и кушетка','Бахилы и проход в зал','Световой знак'];
const alts=[$('#scene').alt,'Прямой вид на стойку от двери, слева проход, справа кушетка','Закрытый шкаф рядом с дверью, зеркало над кушеткой','Секция с бахилами, дозатором и урной у бокового проёма','Объёмные буквы с подсветкой на торцевой стене'];
let current=0;
const dialog=$('dialog'),slides=all('[data-slide]');
function active(nodes,node){nodes.forEach(n=>n.setAttribute('aria-pressed',String(n===node)))}
function show(index){
 current=(index+slides.length)%slides.length;
 const pick=slides[current];
 active(slides,pick);
 for(const img of [$('#scene'),$('#big')]){
  img.src=pick.querySelector('img').src;
  img.alt=alts[current];
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)img.animate([{transform:'scale(1.022)',opacity:.75},{transform:'scale(1)',opacity:1}],{duration:420,easing:'ease-out'});
 }
 all('.count').forEach(n=>n.textContent='0'+(current+1)+' / 05');
 all('.caption').forEach(n=>n.textContent=names[current]);
}
slides.forEach((b,i)=>b.onclick=()=>show(i));
all('[data-step]').forEach(b=>b.onclick=()=>show(current+Number(b.dataset.step)));
$('#zoom').onclick=()=>{show(current);dialog.showModal()};
$('#close').onclick=()=>dialog.close();
document.addEventListener('keydown',e=>{
 if(!dialog.open&&!e.target.closest('#views'))return;
 if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();show(current+(e.key==='ArrowRight'?1:-1))}
});
for(const n of [$('#big'),$('#zoom')]){
 let x,y;
 n.addEventListener('touchstart',e=>{x=e.touches[0].clientX;y=e.touches[0].clientY},{passive:true});
 n.addEventListener('touchend',e=>{const d=x-e.changedTouches[0].clientX;if(Math.abs(d)>55&&Math.abs(d)>Math.abs(y-e.changedTouches[0].clientY)*1.5)show(current+(d>0?1:-1))},{passive:true})
}
all('[data-layer]').forEach(b=>b.onclick=()=>{
 active(all('[data-layer]'),b);
 for(const key of ['flow','power']){
  const on=b.dataset.layer===key;
  $('#'+key).style.display=on?'inline':'none';
  $('#'+key+'List').hidden=!on;
 }
});
all('[data-mark]').forEach(b=>b.onclick=()=>{active(all('[data-mark]'),b);$('#mark').src=b.dataset.mark+'.svg'});
$('#glow').onclick=()=>{const off=$('.sign').classList.toggle('off');$('#glow').setAttribute('aria-pressed',String(!off))};
