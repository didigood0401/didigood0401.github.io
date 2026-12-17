(() => {
  'use strict';
  document.documentElement.classList.add('js');
  const live = location.origin === 'https://tr555.ru' && location.pathname.startsWith('/landing/ai/');
  const params = new URLSearchParams(location.search);
  const tags = [...params].filter(([k,v])=>/^(utm_(source|medium|campaign|content|term|id)|yclid)$/i.test(k)&&v.length<512);
  const variant = params.get('v');
  const entries = {story:['Где факт,','а где версия','боевого ИИ?'],author:['Кто ответит','за ошибку','боевого ИИ?']};
  if (variant==='story') {
    const [a,b,c]=entries.story;
    const accent=document.createElement('span');accent.textContent=c;
    document.querySelector('h1').replaceChildren(a+' ',document.createElement('br'),b+' ',document.createElement('br'),accent);
  } else if(variant==='author'){
    document.querySelector('.lead').textContent='Кто из людей отвечает за решение, принятое по рекомендации ИИ? Выберите аргумент автора и напишите свой ответ.';
  }
  const context = {landing:'ai', variant:Object.hasOwn(entries,variant)?variant:'main'};
  // The host initializes its existing counter exactly once. Offline previews never load it.
  if (live && !window.ym && !document.querySelector('script[src="/metrika.js"]')) {
    const script = document.createElement('script');
    script.src='/metrika.js';
    document.head.append(script);
  }
  function track(name,slot) {
    if (!live || typeof window.ym !== 'function') return;
    try { window.ym(111803113,'reachGoal',name,{...context, slot:slot || 'body'}); } catch {}
  }

  const fired=new Set();
  function once(event,slot){if(!fired.has(event)){track(event,slot);fired.add(event)}}
  const outLinks=[...document.querySelectorAll('a[href^="https://tr555.ru/"]')];
  function withTags(raw){const url=new URL(raw);for(const [k,v] of tags)url.searchParams.set(k,v);return url.href}
  for (const a of outLinks)a.href=withTags(a.href);
  function leave(a,e){
    const name=a.dataset.event,slot=a.dataset.slot||'body';
    if(!name||!live)return;
    try{sessionStorage.setItem('tr555.ai.entry',JSON.stringify({...context,time:Date.now(),slot}))}catch{}
    if(typeof window.ym!=='function')return;
    if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button!==0||a.target==="_blank"){track(name,slot);return}
    e.preventDefault();let sent=false;
    const url=a.href;
    const go=()=>{if(!sent){sent=true;location.assign(url)}};
    const fallback=setTimeout(go,350);
    try{window.ym(111803113,'reachGoal',name,{...context,slot},()=>{clearTimeout(fallback);go()})}catch{go()}
  }

  const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  const narrow=matchMedia('(max-width:760px)');
  const jump=el=>el.scrollIntoView({block:'start',behavior:motion.matches?'instant':'smooth'});
  function reveal(el){
    if(!motion.matches&&el.animate)el.animate([{opacity:.46,transform:'translateY(7px)'},{opacity:1,transform:'translateY(0)'}],{duration:280,easing:'cubic-bezier(.22,.82,.22,1)'});
  }
  for(const a of outLinks)a.addEventListener('click',e=>leave(a,e));
  const burger=$('.burger'),nav=$('#nav');
  function menu(on){burger.setAttribute('aria-expanded',String(on));nav.classList.toggle('open',on)}
  burger.onclick=()=>menu(!nav.classList.contains('open'));
  document.addEventListener('click',e=>{if(!burger.contains(e.target))menu(false)});
  document.addEventListener('focusin',e=>{if(!e.target.closest('header'))menu(false)});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){menu(false);burger.focus()}});
  narrow.addEventListener('change',()=>menu(false));
  const navLinks=$$('#nav a');
  function activeSection(){
    const span=document.documentElement.scrollHeight-innerHeight;
    $('.progress').style.transform='scaleX('+Math.min(1,Math.max(0,scrollY/(span||1)))+')';
    const pos=navLinks.filter(a=>$(a.hash).getBoundingClientRect().top<=innerHeight*.32).pop();
    const active=innerHeight+scrollY>=document.documentElement.scrollHeight-4?navLinks.at(-1):pos;
    for(const a of navLinks){
      if(a===active){if(!a.hasAttribute('aria-current'))a.setAttribute('aria-current','location')}
      else a.removeAttribute('aria-current');
    }
  }
  document.addEventListener('scroll',activeSection,{passive:true});activeSection();
  if(window.ResizeObserver)new ResizeObserver(activeSection).observe(document.body);

  const tabs=$$('.article-tab'),panels=$$('.reader article'),list=$('.articles');
  list.setAttribute('role','tablist');list.setAttribute('aria-orientation','vertical');
  const phrases=[
    ['В отчёте обнаружена ошибка.','В отчёте, <mark>вероятно</mark>, обнаружена ошибка.','Вернуть оговорку','Убрать оговорку'],
    ['Решение принято по рекомендации ИИ.','<mark>Руководитель утвердил</mark> решение по рекомендации ИИ.','Назвать ответственного','Скрыть ответственного']
  ];
  let tabIndex=0;
  const edited=[false,false];
  const meanings=[
    ['Отчёт звучит как подтверждение ошибки.','Слово «вероятно» оставляет место для проверки.'],
    ['Из фразы неясно, кто принял решение.','Теперь видно, кто дал совет и кто утвердил решение.']
  ];
  const sample=$('.sample');
  function placeSample(){
    if(narrow.matches) panels[tabIndex].querySelector('.prompt').before(sample);
    else if(sample.parentElement!==$('.reading')) $('.reading').append(sample);
  }
  narrow.addEventListener('change',placeSample);
  function example(){
    const variant=Number(edited[tabIndex]);
    $('#phrase').innerHTML=phrases[tabIndex][variant];
    $('#reword span').textContent=phrases[tabIndex][2+variant];
    $('#meaning').textContent=meanings[tabIndex][variant];
    sample.hidden=false;
  }
  $('#reword').onclick=()=>{
    edited[tabIndex]=!edited[tabIndex];example();reveal($('#phrase'));track('ai_example',panels[tabIndex].id)
  };
  function selectArticle(idx,scroll=false){
    tabIndex=idx;placeSample();example();
    tabs.forEach((tab,i)=>{
      const active=i===idx;
      tab.setAttribute('aria-selected',String(active));tab.tabIndex=active?0:-1;
      panels[i].hidden=!active;
    });
    if(scroll){
      try{history.replaceState(null,'','#'+panels[idx].id)}catch{}
      reveal(panels[idx]);track('ai_read',panels[idx].id);
      if(narrow.matches||list.getBoundingClientRect().top<60){
        jump(narrow.matches?$('.reader'):$('.reading'));
        panels[idx].focus({preventScroll:true});
      }
    }
  }
  tabs.forEach((tab,i)=>{
    const panel=panels[i];
    tab.setAttribute('role','tab');tab.setAttribute('aria-controls',panel.id);
    panel.tabIndex=0;panel.setAttribute('role','tabpanel');panel.setAttribute('aria-labelledby',tab.id);
    tab.addEventListener('click',e=>{e.preventDefault();selectArticle(i,true)});
    tab.addEventListener('keydown',e=>{
      const key=e.key;
      if(!['ArrowDown','ArrowUp','ArrowLeft','ArrowRight','Home','End'].includes(key))return;
      e.preventDefault();
      const current=key==='Home'?0:key==='End'?1:1-i;
      selectArticle(current);tabs[current].focus();reveal(panels[current]);
      try{history.replaceState(null,'','#'+panels[current].id)}catch{}
    });
  });
  const fromHash=()=>{const i=panels.findIndex(p=>location.hash==='#'+p.id);if(i!==-1)selectArticle(i)};
  selectArticle(location.hash==='#choice'?1:0);window.addEventListener('hashchange',fromHash);
  $('#trust .nextArticle').onclick=e=>{e.preventDefault();selectArticle(1,true);panels[1].focus({preventScroll:true})};
  $('#nav a[href="#materials"]').addEventListener('click',()=>selectArticle(tabIndex));
  for (const q of [$('.reader'),$('.reading'),...panels])q.style.scrollMarginTop='16px';

  const prompts=[["Достоверность","В какой момент предположение начинают принимать за факт?","Какая деталь в тексте заставила вас усомниться в исходной версии? Объясните, что здесь можно проверить."],["Ответственность","Кто отвечает за выбор, сделанный с опорой на совет ИИ?","Назовите того, кто, по вашему мнению, должен отвечать за решение. Какие у него были полномочия?"],["Доверие","Почему уверенная формулировка кажется нам убедительной?","Вспомните случай, когда тон сообщения убедил вас сильнее, чем приведённые доводы."],["Прошлый опыт","Достаточно ли прошлых успехов, чтобы довериться новому выводу?","Опишите, что изменилось между двумя случаями. Почему это различие важно?"],["Язык","Что меняется, когда мы говорим, что машина «решила»?","Перепишите фразу так, чтобы стало видно, кто из людей совершил действие. Сравните смысл двух версий."],["Несогласие","Как оставить место для сомнения в итоговом заключении?","Представьте двух несогласных экспертов. Что из их спора должен увидеть читатель итогового текста?"]];
  prompts.push(['Своя тема','О чём вы хотите написать?','Сформулируйте вопрос в заголовке. Расскажите, что заставило вас изменить мнение или в чём вы до сих пор сомневаетесь.']);
  const sel=$('#topicSelect'),title=$('#subject'),body=$('#bodyText'),result=$('#result');
  const storageKey='tr555:opinion:r4';
  const empty=()=>({title:'',body:''});
  const data=prompts.map(empty),undo=new Map();
  let active=0,local=true;
  const nonempty=d=>d.title.trim()||d.body.trim();
  try{
    const cache=JSON.parse(sessionStorage.getItem(storageKey)||'{}');
    if(Number.isInteger(cache.active)&&data[cache.active])active=cache.active;
    if(Array.isArray(cache.drafts))data.forEach((_,i)=>{
      const d=cache.drafts[i];
      if(d&&typeof d.title==='string'&&typeof d.body==='string')data[i]={title:d.title.slice(0,160),body:d.body};
    });
  }catch{local=false}
  const plurals=new Intl.PluralRules('ru');
  const recent=$('#recent');
  let signature='';
  function renderRecent(){
    const filled=data.map((draft,i)=>nonempty(draft)?i:-1).filter(i=>i>=0);
    const key=active+'-'+filled.join(',');
    if(signature===key)return;
    signature=key;
    recent.hidden=!filled.length;
    recent.replaceChildren('Начатые тексты');
    for(const i of filled){
      const button=document.createElement('button');
      button.type='button';
      button.textContent=prompts[i][0];
      button.setAttribute('aria-pressed',String(i===active));
      button.onclick=()=>openDraft(i);
      recent.append(button);
    }
  }
  function reflect(){
    renderRecent();
    const n=[...body.value].length;
    $('#amount').textContent=n.toLocaleString('ru')+' '+({one:'знак',few:'знака',many:'знаков'}[plurals.select(n)]||'знаков');
    $('#clear').hidden=!nonempty(data[active]);$('#restore').hidden=!undo.has(active);
    Array.from(sel.options).forEach((opt,i)=>{
      const label=(i===6?'Свой вопрос':'0'+(i+1)+' · '+prompts[i][0])+(nonempty(data[i])?'  •':'');
      if(opt.textContent!==label)opt.textContent=label;
    });
    $('#saveState').textContent=local?(nonempty(data[active])?'Сохранено во вкладке':'В этой вкладке'):'До обновления';
    $('#hint').textContent=local?'Текст остаётся в этой вкладке. Сохраните копию перед выходом. На TR555 статью нужно перенести вручную.':'Браузер не сохранил черновик. Скачайте текст или скопируйте его до обновления страницы.';
  }
  function save(){
    try{sessionStorage.setItem(storageKey,JSON.stringify({active,drafts:data}));local=true}catch{local=false}
    reflect();
  }
  function say(message='',warn=false){result.textContent=message;result.classList.toggle('warn',warn)}
  function showTopic(i,animate=true){
    active=i;sel.value=String(i);
    const [heading,question,tips]=prompts[i];
    $('#topicNum').textContent=i===6?'Своя тема':'Вопрос 0'+(i+1)+' / 06';
    $('#topicname').textContent=heading;$('#question').textContent=question;$('#thought').textContent=tips;
    title.value=data[i].title;body.value=data[i].body;body.scrollTop=0;say();save();
    if(animate){track('ai_topic',String(i+1));reveal($('#topicText'))}
  }
  showTopic(active,false);
  sel.onchange=()=>showTopic(Number(sel.value));
  for(const el of $$('[data-step]'))el.onclick=()=>{
    const d=Number(el.dataset.step);
    showTopic(active===6?(d>0?0:5):(active+d+6)%6)
  };
  function openDraft(i){
    showTopic(i);
    const desk=$('.desk');
    desk.focus({preventScroll:true});
    jump(desk);
  }
  for(const el of $$('[data-respond]'))el.onclick=e=>{
    e.preventDefault();
    try{history.pushState(null,'','#draft')}catch{}
    openDraft(Number(el.dataset.respond));track('ai_sheet',el.dataset.respond);
  };
  for(const input of [body,title])input.addEventListener('input',()=>{
    data[active]={title:title.value,body:body.value};undo.delete(active);say();save();
    if(nonempty(data[active]))once('ai_draft_started','editor');
  });
  $('#clear').onclick=()=>{
    undo.set(active,data[active]);data[active]=empty();showTopic(active,false);say('Черновик очищен. Вы можете вернуть текст до следующего ввода.');$('#restore').focus({preventScroll:true})
  };
  $('#restore').onclick=()=>{
    if(!undo.has(active))return;
    data[active]=undo.get(active);undo.delete(active);showTopic(active,false);say('Текст восстановлен.');body.focus({preventScroll:true})
  };
  $('#preview').onclick=()=>{
    if(!exportText())return;
    $('#proofTitle').textContent=title.value.trim()||'Без заголовка';
    $('#proofBody').textContent=body.value.trim();
    $('#proof').showModal();
    $('#proof').scrollTop=0;
  };
  $('#proof').onclose=()=>{
    $('#proofTitle').textContent='';
    $('#proofBody').textContent='';
  };
  function exportText(){
    if(!body.value.trim()){say('Сначала добавьте текст статьи.',true);body.focus();return ''}
    return [title.value.trim(),body.value.trim()].filter(Boolean).join('\n\n');
  }
  $('#copy').onclick=async()=>{
    const content=exportText();if(!content)return;
    try{await navigator.clipboard.writeText(content);say('Текст скопирован. Его можно вставить в редактор TR555.');track('ai_copy','draft')}
    catch{
      $('#transfer').value=content;$('#manual').showModal();$('#transfer').focus();$('#transfer').select();
    }
  };
  $('#manual').onclose=()=>{$('#transfer').value=''};
  $('#download').onclick=()=>{
    const content=exportText();if(!content)return;
    const file=new Blob(['\ufeff',content],{type:'text/plain;charset=utf-8'});
    const url=URL.createObjectURL(file),link=document.createElement('a');
    link.href=url;link.download='TR555-'+(active===6?'article':'article-0'+(active+1))+'.txt';
    document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),20000);
    say('Файл подготовлен. Проверьте загрузки браузера.');track('ai_download','draft');
  };
})();
