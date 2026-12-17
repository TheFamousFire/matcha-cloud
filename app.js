const $=q=>document.querySelector(q), all=q=>[...document.querySelectorAll(q)], money=p=>(p/100).toFixed(2).replace('.',',')+' €',wolt='https://wolt.com/sk/svk/bratislava/restaurant/matcha-cloud', ig='https://www.instagram.com/matchacloud.ba/',coords=[48.1560861,17.1228685],route='https://www.google.com/maps/dir/?api=1&destination='+coords
for(const [q,href] of Object.entries({'.ig':ig,'.directions':route,'.wolt':wolt}))all(q).forEach(a=>Object.assign(a,{href,target:'_blank',rel:'noopener'}))
function toggleNav(on){$('nav').classList.toggle('open',on);$('#burger').setAttribute('aria-expanded',on);$('#burger').textContent=on?'×':'☰'}
$('#burger').onclick=()=>toggleNav(!$('nav').classList.contains('open'))
$('nav').onclick=()=>toggleNav(false)
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggleNav(false)})
const picks=[24,39,12],pics=['berry','mango','classic'],names=['Jahodová matcha','Mangová matcha','Matcha Classic'],stage=$('.stage'),prod=$('.product')
let slide=0,start
function change(d){
 slide=(slide+d+3)%3;$(".hero").dataset.sky=slide
 $('.hero').style.setProperty('--tint',['#ffffff10','#ffde8640','#cef69545'][slide])
 prod.innerHTML='<img src="'+pics[slide]+'.webp" alt="'+names[slide]+'">'
 prod.style.animation='none';void prod.offsetWidth;prod.style.animation=''
 $('.flavor').innerHTML=names[slide]+'<span>'+money(drinks[picks[slide]].p)+'</span>'+pics.map((_,i)=>'<i class="'+(i===slide?'active':'')+'"></i>').join('')
}
change(0)
$('.next').onclick=()=>change(1);$('.prev').onclick=()=>change(-1)
$('.flavor').onclick=prod.onclick=()=>detail(picks[slide])
stage.ontouchstart=e=>start=e.touches[0].clientX
stage.ontouchend=e=>{let dx=e.changedTouches[0].clientX-start;if(Math.abs(dx)>55){e.preventDefault();change(dx<0?1:-1)}}
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
 stage.onpointermove=e=>{if(e.pointerType==='mouse'){const b=stage.getBoundingClientRect();prod.style.transform='rotateY('+((e.clientX-b.left)/b.width-.5)*24+'deg) rotateX('+(.5-(e.clientY-b.top)/b.height)*19+'deg)'}}
 stage.onpointerleave=()=>prod.style.transform=''
}
const cats=['Horúca matcha','Ľadová matcha','Proteínové','Koláče','Špeciály','Limonády','Káva'],order=[24,39,8,12,7,41,36,35,...drinks.map((_,i)=>i).filter(i=>![24,39,8,12,7,41,36,35].includes(i))],search=$('input'),norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
let storageWorks=true
function loadGame(k){try{return JSON.parse(localStorage.getItem('mc-'+k))}catch{return null}}
function storeGame(k,v){try{if(v===null)localStorage.removeItem('mc-'+k);else localStorage.setItem('mc-'+k,JSON.stringify(v))}catch{storageWorks=false}}
function activeRound(name){try{if(name)sessionStorage.setItem('mc-active',name);else sessionStorage.removeItem('mc-active')}catch{}}
let fav=[],cat=-1,limit=8
try{const f=JSON.parse(localStorage.mcFav||'[]');if(Array.isArray(f))fav=f.filter(i=>Number.isInteger(i)&&drinks[i])}catch{}
function render(){
 $('#saved b').textContent=fav.length||''
 $('.filters').innerHTML=[-1,1,0,2,4,5,6,3,-2].map(c=>'<button data-c="'+c+'" class="'+(cat===c?'on':'')+'" aria-pressed="'+(cat===c)+'">'+(cats[c]||(c===-1?'Všetko':'♡ Obľúbené'))+'</button>').join('')
 const result=order.filter(i=>{let x=drinks[i];return (cat===-1||x.c===cat||cat===-2&&fav.includes(i))&&norm([x.n,cats[x.c],x.d].join(' ')).includes(norm(search.value.trim()))})
 $('.cards').innerHTML=result.slice(0,limit).map(i=>{
 const x=drinks[i],like=fav.includes(i)
 return '<div class="card"><button class="detail" data-i="'+i+'"><span class="pic"><img loading="lazy" src="'+i+'.webp" alt=""></span><small>'+cats[x.c]+'</small><span class="row">'+x.n+'<b>'+money(x.p)+'</b></span></button><button class="like '+(like?'liked':'')+'" data-like="'+i+'" aria-label="Obľúbené · '+x.n+'" aria-pressed="'+like+'"><svg><use href="#heart"/></svg></button></div>'
 }).join('')||'<p>'+(cat===-2&&!fav.length?'Ťukni na srdiečko pri nápoji a nájdeš ho tu.':'Nič sme nenašli. Skús inú príchuť.')+' <button class="reset">Celá ponuka</button></p>'
 $('.more').style.display=result.length>limit?'flex':'none'
 $('.more').textContent='Zobraziť viac ('+Math.max(0,result.length-limit)+')'
}
function filter(c){cat=c;limit=8;search.value='';render()}
$('.filters').onclick=e=>{if(e.target.dataset.c)filter(+e.target.dataset.c)}
$('.cards').onclick=e=>{
 let b=e.target.closest('button');if(!b)return
 if(b.dataset.i)return detail(+b.dataset.i)
 if(!b.dataset.like)return filter(-1)
 let i=+b.dataset.like
 fav=fav.includes(i)?fav.filter(n=>n!==i):[...fav,i]
 try{localStorage.mcFav=JSON.stringify(fav)}catch{}
 if(fav.includes(i))earn(1);if(cat===-2)render()
 else{b.classList.toggle('liked');b.setAttribute('aria-pressed',fav.includes(i));$('#saved b').textContent=fav.length||''}
}
search.oninput=()=>{limit=8;render()}
$('#saved').onclick=()=>{filter(-2);$('#menu').scrollIntoView()}
$('.more').onclick=()=>{limit+=8;render()}
render()
const dialog=$('dialog'),article=$('article')
function modal(html){article.innerHTML=html;dialog.showModal();dialog.scrollTop=0;document.body.style.overflow='hidden'}
$('.close').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog&&e.target.closest('article')===null){let r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}}
dialog.onclose=()=>{activeRound(null);document.body.style.overflow='';clearInterval(timer)}
function detail(i){
 let x=drinks[i]
 modal('<div class="detailgrid"><div class="detailpic"><img src="'+i+'.webp" alt="'+x.n+'"></div><div><small>'+cats[x.c]+'</small><h3>'+x.n+'</h3><p>'+x.d.replace(/\n/g,'<br>')+'</p>'+x.o.map(k=>'<label>'+['Mlieko','Veľkosť','Obal','Príchuť navyše','Extra shot'][k]+'<select>'+extras[k].map(([n,p])=>'<option value="'+p+'">'+(k===1?n.split(',')[0]:k===0&&!p?'klasické mlieko':n)+(p?' (+'+money(p)+')':'')+'</option>').join('')+'</select></label>').join('')+'<a class="btn" target="_blank" rel="noopener" href="'+wolt+'">Menu na Wolte ↗ <b id="total"></b></a><p class="note">Orientačná cena bez dopravy a servisných poplatkov. Produkt a úpravy vyber znova na Wolte. Pred objednaním si over alergény.</p></div></div>')
 article.onchange=()=>$('#total').textContent=money(all('article select').reduce((p,s)=>p+Number(s.value),x.p));article.onchange()
}
const question=$('#question'),questions=[['Na čo máš chuť?','Niečo ľadové','Niečo teplé'],['Ktorá chuť ťa láka?','Ovocná','Krémová','Čistá matcha'],['A čo ešte?','Klasiku','Prekvapenie']],answers=[24,39,8,41,12,19,20,13,0,7,14,1]
let step=0,key=0
function quiz(){
 storeGame('quiz',{step,key})
 const done=step===3,i=answers[key],x=drinks[i];if(done)earn(2)
 question.innerHTML='<small>'+(done?'Tvoja matcha':'Matcha kvíz • 0'+(step+1)+' / 03')+'</small><h2>'+(done?x.n:questions[step][0])+'</h2>'+(done?'<p>'+cats[x.c]+' · '+money(x.p)+'</p><button class="btn">Pozrieť detail →</button>':questions[step].slice(1).map((a,j)=>'<button class="choice" data-v="'+j+'">'+a+'</button>').join(''))+(step?'<br><button class="reset">Skúsiť znova</button>':'')
 $('.art').innerHTML=done?'<div class="detailpic"><img src="'+i+'.webp" alt="'+x.n+'"></div>':'<img loading="lazy" src="'+pics[[2,0,1][step]]+'.webp" alt="">'
 question.onclick=e=>{const b=e.target;if(b.classList.contains('reset')){step=key=0}else if(b.classList.contains('choice')){key=key*(questions[step].length-1)+Number(b.dataset.v);step++}else if(b.matches('.btn'))return detail(i);else return;quiz()}
}
function hours(){
 let now=new Date(),day=new Intl.DateTimeFormat('en',{weekday:'short',timeZone:'Europe/Bratislava'}).format(now),h=+new Intl.DateTimeFormat('sk',{hour:'numeric',hourCycle:'h23',timeZone:'Europe/Bratislava'}).format(now).match(/\d+/)[0],from=['Sat','Sun'].includes(day)?10:9
 $('#status').textContent=h>=from&&h<18?'● Otvorené do 18:00':h<from?'Otvoríme o '+from+':00':'Dnes už zatvorené'
}
hours();setInterval(hours,30000)
let timer
$('#info').onclick=()=>modal('<h3>O návrhu</h3><p>Neoficiálna ukážka pre Matcha Cloud Bratislava. Úvodné vizualizácie sú ilustračné a vytvorené pomocou AI. Logo je návrh.</p><p><a href="'+wolt+'" target="_blank">Wolt</a> · ponuka, ceny, fotografie produktov, kontakt a poloha. Údaje z 17. 12. 2026. Dostupnosť a sviatočné hodiny sa môžu líšiť.</p><p><a href="https://www.startitup.sk/v-bratislave-vznikol-novy-matcha-podnik-nosili-sme-si-vlastne-sirupy-v-taske-dnes-mame-svoje-menu/" target="_blank">Startitup</a> · príbeh a fotografie z kaviarne. <a href="'+ig+'" target="_blank">Instagram podniku</a></p>')
if(window.L){
 let map=L.map('map',{scrollWheelZoom:false}).setView(coords,17)
 L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© <a href="https://openstreetmap.org/copyright">OpenStreetMap</a>'}).addTo(map)
 L.marker(coords,{icon:L.icon({iconUrl:'cloud.svg',iconSize:[68,49],iconAnchor:[34,44],popupAnchor:[0,-41]})}).addTo(map).bindPopup('<b>Matcha Cloud</b><br>Steinov dvor 1<br><a target="_blank" href="'+route+'">Navigovať ↗</a>').openPopup()
}
