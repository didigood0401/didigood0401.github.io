const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const names=['Стойка регистрации','Вид от входной двери','Гардероб и кушетка','Бахилы и проход в зал','Образец бахил'];
const alts=[$('#scene').alt,'Прямой вид на стойку от двери, слева проход, справа кушетка','Закрытый шкаф рядом с дверью, зеркало над кушеткой','Секция с бахилами, дозатором и урной у бокового проёма','Бахилы цвета аквамарина на полке над выдачей'];
let current=0;
const dialog=$('dialog'),slides=all('[data-slide]');
function active(nodes,node){nodes.forEach(n=>n.setAttribute('aria-pressed',String(n===node)))}
function show(index){
 if(dialog.classList.contains("sampleview"))return;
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
all('[data-mark]').forEach(b=>b.onclick=()=>{active(all('[data-mark]'),b);$('#mark').src=b.dataset.mark+'.svg';$('.sign').classList.toggle('day',b.dataset.mark==='Deep')});
$('#glow').onclick=()=>{const off=$('.sign').classList.toggle('off');$('#glow').setAttribute('aria-pressed',String(!off))};

const tones={
 view5:['Аквамарин · #24BCBA. Поддерживает бирюзовый лист знака и выделяет выдачу на тёмном фасаде.','Аквамариновые'],
 blue:['Голубой · #6EAFE1. Более холодный вариант в тон синей части фирменного знака.','Голубые'],
 lilac:['Сирень · #C4AAE6. Вариант с мягким фиолетовым акцентом рядом с нейтральной обивкой.','Сиреневые']
};
all('[data-tone]').forEach(b=>b.onclick=()=>{
 const id=b.dataset.tone;
 active(all('[data-tone]'),b);
 $('#sample').src=id+'.jpg';
 $('#sample').alt=tones[id][1]+' бахилы у окна выдачи';
 $('.sampletext').textContent=tones[id][0];
});
$('#enlarge').onclick=()=>{
 dialog.classList.add('sampleview');
 $('#big').src=$('#sample').src;
 $('#big').alt=$('#sample').alt;
 $('dialog .caption').textContent=$('#sample').alt;
 dialog.showModal();
};
dialog.addEventListener('close',()=>dialog.classList.remove('sampleview'));
