const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const paths=['M4 20V10l8-7 8 7v10H4Zm6 0v-6h4v6','M2 19Q4 5 21 4 20 20 7 19M3 22 16 9','M3 19 17 5l3 3L6 22H3ZM13 9l3 3M4 5h5M4 9h2','M2 20h20M6 20Q6 10 2 8M10 20Q8 7 15 3M14 20q0-8 8-10M18 20q0-3 4-4','M3 20 18 5M15 3l6 6M4 15l5 5M2 22h20','M4 19 15 8m-6 2 6 6M4 13 2 19l4 3 6-4ZM14 5l3-3 4 4-3 3Z','M3 19h18M4 15 9 9l4 4 4-6 4 8M3 4h18','M2 5h20v14H2ZM2 12h20M9 5v7m6 0v7','M4 21V3h9a6 6 0 0 1 0 12H4M8 11V7h5a2 2 0 0 1 0 4Z','M3 4h8v10h10v6H3ZM6 7v4M7 17h10','M12 2Q-3 20 12 22 27 20 12 2ZM8 14q0 4 4 4','M9 17h6m-6 4h6M8 14C-3-1 27-1 16 14ZM12 10v4','M3 19h18M12 19v-7M3 11q9-16 18 0M6 12q6-10 12 0','M12 22V11m-4 4 4 3 4-3M6 15a5 5 0 0 1 0-9Q12-3 18 6a5 5 0 0 1 0 9','M12 20Q0 17 3 9q7 0 9 11Zm0 0Q24 17 21 9q-7 0-9 11ZM8 10l4-7 4 7']
const icon=d=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="'+d+'"/></svg>'
const arrow=icon('M4 12h16m-6-6 6 6-6 6'),pin=icon('M12 22S4 14 4 10a8 8 0 1 1 16 0q0 4-8 12ZM9 10a3 3 0 1 0 6 0 3 3 0 0 0-6 0')
const works=['Благоустройство участка','Ландшафтный дизайн','Ландшафтные дизайнеры','Газон','Демонтаж и снос','Расчистка участка','Выравнивание участка','Мощение и дорожки','Парковка на участке','Отмостка','Дренаж','Освещение','Автополив','Посадка деревьев','Цветники']
const groups=['Ландшафт и дизайн','Подготовка участка','Покрытия','Инженерия','Озеленение'],indexes=[[0,1,2],[4,5,6],[7,8,9],[10,11,12],[3,13,14]]
const cities=['Москва и область','Истра','Красногорск','Одинцово','Химки','Москва'],names=['Агава-М','Зелёная линия','Сады Истры','Терра Сад','Ландшафт Плюс','Северный парк','Мастер участка','ЭкоГрунт','Новая аллея','Дачный двор','Дом и клён','Лесной берег','Подмосковная мастерская ландшафтного проектирования и благоустройства участков','Ровный газон','Линии сада','Тихая роща']
const prices=[1400,2500,3800,320,950,170,250,1800,2600,1700,2200,1900,350,1600,850],units=['м²','сотка','час','м²','м²','м²','м²','м²','м²','м','м','точка','м²','шт.','м²']
const orgs=Array.from({length:32},(_,i)=>({i,name:names[i]||'Подрядчик '+(i+1),inn:'50000000'+String(i+1).padStart(2,'0'),city:1+i%5,score:i===31?null:(498-i*4-Math.max(0,i-15)*4)/100,count:i===31?0:[126,84,106,52,75,39,58,20][i%8]+Math.floor(i/8)}))
const demo='<small class="pill note">Демо-данные</small>',link=(url,t)=>'<a class="link" href="#'+url+'">'+t+arrow+'</a>',section=(t,s)=>'<section><h2>'+t+'</h2>'+s+'</section>',go=(url,t)=>'<a class="btn" href="#'+url+'">'+t+arrow+'</a>'
const format=x=>x===null?'–':x.toFixed(2).replace('.',','),reviews=n=>n+' '+(n%100>10&&n%100<15?'отзывов':n%10===1?'отзыв':n%10>=2&&n%10<=4?'отзыва':'отзывов'),price=i=>prices[i].toLocaleString('ru-RU')+' ₽'
let region=0,q='',sort=0,page=1,work=-1,full=false,size=5
function groupGrid(){return '<div class="grid">'+groups.map((g,j)=>'<div class="tile"><h3>'+g+'</h3>'+indexes[j].map(i=>'<a href="#work/'+i+'">'+icon(paths[i])+works[i]+'</a>').join('')+'</div>').join('')+'<div class="tile"><h3>Планируете бюджет?</h3><p>Сравните цены на работы по участку в одной таблице.</p>'+link('prices','Посмотреть цены')+'</div></div>'}
function scope(i,w){return w<0||i===0||i%4!==w%4}
function place(i,w){return orgs[i].score?orgs.slice(0,i+1).filter(x=>scope(x.i,w)).length:'–'}
function row(o){return '<a class="rank" href="#'+(document.body.classList.contains("alt")?"studio-company":"company")+'/'+o.i+'" style="--d:'+Math.min(150,o.i*22)+'ms"><i>'+place(o.i,work)+'</i><span class="identity"><span class="seal">'+o.name[0]+'</span>'+o.name+'</span><span class="muted">'+cities[o.city]+'</span><span>'+reviews(o.count)+'</span><strong class="rate '+(o.score<4?'low':'')+'">'+(o.score?'★ ':'')+format(o.score)+'</strong>'+arrow+'</a>'}
function rows(){
 let ids=orgs.filter(o=>(!region||o.city===region)&&scope(o.i,work)&&(o.name.toLowerCase().includes(q.trim().toLowerCase())||o.inn.includes(q.trim())))
 if(sort===1)ids.sort((a,b)=>b.count-a.count)
 if(sort===2)ids.sort((a,b)=>a.name.localeCompare(b.name,'ru'))
 let max=Math.ceil(ids.length/size)
 $('#rows').innerHTML=ids.length?'<div class="rank labels"><span>Место</span><span>Компания</span><span>Город</span><span>Отзывы</span><span>Оценка</span><span></span></div>'+ids.slice((page-1)*size,page*size).map(row).join(''):'<div class="empty"><h3>Нет подходящих компаний</h3><p>Измените запрос или выберите весь регион.</p><button data-reset>Сбросить фильтры</button></div>'
 $('#pager').innerHTML=full&&max>1?Array.from({length:max},(_,i)=>'<button data-page="'+(i+1)+'" '+(i+1===page?'aria-current="page"':'')+'>'+(i+1)+'</button>').join(''):!full?link('all','Все компании'):''
}
function search(){return '<form class="field" role="search">'+icon('M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0Zm-2 6 6 6')+'<input type="search" placeholder="Компания или ИНН" aria-label="Название компании или ИНН"><button class="btn">Найти '+arrow+'</button></form>'}
function rating(title='Рейтинг компаний',filter=false){return '<section id="rating"><div class="spread"><div class="lead"><h2>'+title+'</h2>'+demo+'</div><div class="controls">'+(filter?'<select id="city" aria-label="Город">'+cities.map((c,i)=>'<option value="'+i+'" '+(region===i?'selected':'')+'>'+c+'</option>').join('')+'</select>':'')+'<select id="sort" aria-label="Сортировка"><option>По рейтингу</option><option>По отзывам</option><option>По названию</option></select></div></div><div class="panel" id="rows"></div><div class="pagination" id="pager"></div></section>'}
function table(id=-1){return '<div class="prices"><div class="priceRow"><b>Вид работ</b><b>Единица</b><b>Цена от</b></div>'+works.map((w,i)=>id>=0&&!scope(id,i)?'':'<a class="priceRow" href="#work/'+i+'"><span>'+w+'<small>за '+units[i]+'</small></span><span>'+units[i]+'</span><b>'+price(i)+'</b></a>').join('')+'</div>'}
const texts=['Уложили рулонный газон и показали, как ухаживать за ним в первые недели.','Смету составили до начала работ. После дождей на дорожках больше нет луж.','Помогли подобрать деревья для теневой стороны участка. Привезли и посадили за день.']
function cards(id){return '<div class="reviews">'+texts.map((t,i)=>'<article class="review"><div class="spread"><strong>'+['Анна','Сергей','Ольга'][i]+'</strong><span class="stars">'+(i===1?'★★★★☆':'★★★★★')+'</span></div><p>'+t+'</p><small>Пример отзыва</small>'+link('company/'+(id??i),orgs[id??i].name)+'</article>').join('')+'</div>'}
const qa=(a,b)=>'<details><summary>'+a+'</summary><p>'+b+'</p></details>'
function detail(o){return '<div class="paper soft"><div class="spread"><span class="pill">Благоустройство · '+cities[o.city]+'</span>'+demo+'</div><h1>'+o.name+'</h1><div class="spread"><div class="flex"><strong class="rate">★ '+format(o.score)+'</strong><span>'+reviews(o.count)+'</span><span>'+(o.score?'№ '+(o.i+1)+' в регионе':'Без места')+'</span></div>'+go('review/'+o.i,'Написать отзыв')+'</div></div><section class="split"><div class="paper"><h3>Места в рейтингах</h3>'+works.map((w,i)=>scope(o.i,i)?'<a class="spread" href="#work/'+i+'" style="padding:8px 0"><span>'+w+'</span><b>'+place(o.i,i)+'</b></a>':'').filter(Boolean).slice(0,6).join('')+'</div><div class="paper"><h3>География работ</h3><p>'+cities[o.city]+', Московский регион</p>'+link('city/'+o.city,'Рейтинги города')+qa('Реквизиты','ООО «'+o.name+'» · ИНН '+o.inn+' (пример)')+(o.i===0?qa('Аффилированность ⓘ','Аффилирована с ООО «Агава-Сад» (по данным юридических лиц). Условный пример отображения связи.'):'')+'</div></section>'+section('Цены на услуги',table(o.i))+section('Отзывы заказчиков',o.count?cards(o.i):'<p>Пока нет отзывов.</p>')}
function form(review,o){return '<h1>'+(review?'Отзыв о компании «'+o.name+'»':'Для компаний')+'</h1><form class="paper form" novalidate><p>Демонстрационная форма. Не вводите реальные данные. Отправка на сервер отключена.</p>'+(review?['Качество работ','Соблюдение сроков','Соблюдение сметы','Общение'].map((x,i)=>'<div class="spread"><b>'+x+'</b><div class="stars" role="group" aria-label="'+x+'">'+[1,2,3,4,5].map(n=>'<button type="button" aria-label="'+n+' из 5" aria-pressed="false" data-star="'+n+'">☆</button>').join('')+'</div></div>').join(''):'<label>Название компании<input required></label>')+'<label>Ваше имя<input required></label><label>Электронная почта<input type="email" required></label><label>'+(review?'Ваш отзыв':'Обращение')+'<textarea required minlength="10" placeholder="Минимум 10 символов"></textarea></label><div class="error" role="alert"></div><button class="btn">Отправить '+arrow+'</button></form>'}
function regionLabel(){$('#region').innerHTML=pin+(region?cities[region]:'Москва<span>и область</span>')+' ⌄'}
function render(){
 let [p,raw]=location.hash.slice(1).split('/'),i=Number(raw||0);p=p||'home'
 if(p==='city'&&cities[i])region=i
 document.body.classList.toggle('alt',p==='studio'||p==='studio-company')
 if(p==='studio')p='home'
 if(p==='studio-company')p='company'
 let h=t=>'<h1>'+t+'</h1>',s='<div class="crumb"><a href="#home">Главная</a><a href="#ratings">'+cities[region]+'</a><span>'+({all:'Компании',work:'Рейтинг',company:'Компания',ratings:'Все рейтинги',prices:'Цены',review:'Отзыв',city:'Город',about:'О рейтинге',business:'Для компаний',design:'Дизайн-система',long:'Список'}[p]||'404')+'</span></div>'
 page=1;work=-1;sort=0;full=false;size=5;q=''
 if(p==='home')s='<div class="hero"><div class="copy"><div class="tag">Независимый рейтинг · 2026</div><h1>Благоустройство<br><em>вашего участка</em></h1><p>Сравните подрядчиков Москвы и Подмосковья по оценкам, отзывам и ценам на работы.</p>'+search()+'</div></div>'+rating()+section('Рейтинги по видам работ',groupGrid())+'<div class="paper dark"><h2>Как устроен рейтинг</h2><p>Сравниваем открытые данные о компаниях и отзывы заказчиков. Место в рейтинге нельзя купить.</p>'+link('about','Подробнее о методике')+'</div>'+section('Новые отзывы',cards())
 else if(p==='company'&&orgs[i])s+=detail(orgs[i])
 else if(p==='prices')s+=h('Цены на благоустройство')+'<div class="spread"><p>Минимальные цены за единицу работы. Стоимость материалов уточняйте у подрядчика.</p>'+demo+'</div>'+table()
 else if(p==='work'&&works[i]){work=i;full=true;size=8;s+=h(works[i])+'<div class="paper soft"><h3>Коротко</h3><p>В регионе стоимость начинается от '+price(i)+' за '+units[i]+'. Уточните у подрядчика объём подготовки, расходы на материалы и условия гарантии.</p>'+link('prices','Сравнить цены')+'</div>'+rating('Подрядчики',true)+section('Вопросы и ответы',qa('Как выбрать компанию?','Сравните выполненные проекты, сроки и письменные гарантии. Запросите сметы с одинаковым составом работ.')+qa('Что входит в оценку?','Проверка редакции и отзывы заказчиков. Чем их больше, тем заметнее они влияют на балл.'))}
 else if(p==='city'&&cities[i])s+=h(cities[i]+' · благоустройство')+groupGrid()+rating('Компании города')
 else if(p==='ratings')s+=h('Все рейтинги')+groupGrid()
 else if(p==='all'||p==='long'){full=true;size=p==='long'?32:8;s+=h('Каталог компаний')+search()+rating('Компании',true)}
 else if(p==='business'||p==='review'&&orgs[i])s+=form(p==='review',orgs[i])
 else if(p==='about')s+='<article class="prose">'+h('О рейтинге')+'<p>БлагоРейтинг помогает владельцам участков в Москве и Московской области выбрать компанию для конкретного вида работ.</p><h2>Из чего складывается балл</h2><p>Оценка от 0 до 5 учитывает проверку редакции и отзывы заказчиков, подтвердивших адрес электронной почты. По мере накопления отзывов их вклад растёт.</p><h2>Что проверяет редакция</h2><p>Учитываются возраст домена, описание услуг на сайте, опубликованные цены за единицу работы, наличие договора и гарантий.</p><p>Реклама не влияет на позицию подрядчика. Порядок компаний может отличаться в разных направлениях.</p>'+link('ratings','Выбрать вид работ')+'</article>'
 else if(p==='design')s+=h('Дизайн-система')+'<section class="split"><div class="paper soft"><h3>01 · Садовая гравюра</h3>'+link('home','Главная')+link('company/0','Карточка компании')+'</div><div class="paper dark"><h3>02 · Архитектурное бюро</h3>'+link('studio','Главная')+link('studio-company/0','Карточка компании')+'</div></section>'+'<div class="flex">'+go('home','Главная')+go('long','32 строки')+go('company/12','Длинное имя')+go('company/31','Без отзывов')+go('404','404')+go('review/0','Форма')+'</div><section class="paper"><h2>БлагоРейтинг</h2><a class="link" href="branding.zip" download>Скачать графику и шрифты ↓</a><p>Заголовки · Lora 500<br>Интерфейс · Golos Text 400–700</p><div class="grid">'+['#132f27','#194e39','#e5efd9','#f6efdc','#f9cd72','#fafaf5'].map(c=>'<div class="tile" style="background:'+c+';color:'+(c[1]==='1'?'white':'#132f27')+'">'+c+'</div>').join('')+'</div><p>Сетка · 1200 px на компьютере, поля 16 px на телефоне.</p><button disabled>Недоступно</button></section>'+groupGrid()
 else s+=h('404 · Страница не найдена')+go('home','Вернуться на главную')
 $('main').innerHTML='<div class="wrap in">'+s+'</div>'
 regionLabel();$('nav').classList.remove('open');$('#menu').setAttribute('aria-expanded',false)
 all('nav a').forEach(a=>a.toggleAttribute('aria-current',a.hash==='#'+p))
 if($('#rows'))rows()
 if($('#sort'))$('#sort').onchange=e=>{sort=e.target.selectedIndex;page=1;rows()}
 if($('#city'))$('#city').onchange=e=>{region=+e.target.value;page=1;regionLabel();$('.crumb a:nth-child(2)').textContent=cities[region];rows()}
 if($('.field')){$('.field input').oninput=e=>{q=e.target.value;page=1;rows()};$('.field').onsubmit=e=>{e.preventDefault();$('#rating').scrollIntoView()}}
 if($('.form'))$('.form').onsubmit=e=>{
 e.preventDefault();const f=e.target
 let bad=all('.form input,.form textarea').filter(x=>!x.checkValidity()||!x.value.trim())
 all('.form input,.form textarea').forEach(x=>x.setAttribute('aria-invalid',String(bad.includes(x))))
 let missing=all('.form .stars').some(x=>!x.querySelector('.on'))
 if(bad.length||missing){$('.error').textContent=missing?'Поставьте все четыре оценки.':'Заполните выделенные поля, проверьте адрес почты и длину сообщения.';return}
 f.innerHTML='<h2>Спасибо!</h2><p>Демонстрация завершена. Данные не отправлены.</p>'+link('home','На главную')
 }
 document.title=($('h1')?.innerText||'Главная').replaceAll('\n',' ')+' · БлагоРейтинг'
 window.scrollTo(0,0)
}
$('#cities').innerHTML=cities.map((c,i)=>'<button data-city="'+i+'">'+c+'</button>').join('')
$('#region').onclick=()=>$('dialog').showModal()
$('.close').onclick=()=>$('dialog').close()
$('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',$('nav').classList.toggle('open'))
document.onclick=e=>{
 const b=e.target.closest('button');if(!b)return
 const d=b.dataset
 if(d.city){region=+d.city;$('dialog').close();let hash=region?'#city/'+region:'#home';if(location.hash===hash)render();else location.hash=hash}
 if(d.star)Array.from(b.parentElement.children).forEach((a,i)=>{const on=i<+d.star;a.classList.toggle('on',on);a.setAttribute('aria-pressed',on);a.textContent=on?'★':'☆'})
 if(d.page){page=+d.page;rows();$('#rating').scrollIntoView()}
 if('reset'in d){q='';region=0;page=1;if($('.crumb a:nth-child(2)'))$('.crumb a:nth-child(2)').textContent=cities[0];if($('.field input'))$('.field input').value='';if($('#city'))$('#city').value=0;regionLabel();rows()}
}
window.onhashchange=render;render()
