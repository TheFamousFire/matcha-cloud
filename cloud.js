const reduce=matchMedia('(prefers-reduced-motion: reduce)')
let sound=!!loadGame("audio"),audioCtx
function chime(n){
 if(!sound)return
 try{
 audioCtx??=new AudioContext()
 if(audioCtx.state==='suspended')audioCtx.resume()
 const note=audioCtx.createOscillator(),gain=audioCtx.createGain(),now=audioCtx.currentTime
 note.frequency.value=[523,659,784,880,1046][n%5]
 note.frequency.exponentialRampToValueAtTime(note.frequency.value*1.14,now+.12)
 gain.gain.setValueAtTime(.055,now);gain.gain.exponentialRampToValueAtTime(.0001,now+.26)
 note.connect(gain);gain.connect(audioCtx.destination);note.start();note.stop(now+.27)
 }catch{}
}
function sprinkle(box,x,y){
 if(reduce.matches)return
 for(let i=0;i<10;i++){
 const dot=document.createElement('i'),a=i*Math.PI/5,r=35+Math.random()*48
 dot.setAttribute("aria-hidden","true");dot.className="pop";dot.textContent=i%3?'✦':'♥'
 dot.style.cssText='left:'+x+'px;top:'+y+'px;--dx:'+Math.sin(a)*r+'px;--dy:'+Math.cos(a)*r+'px;color:'+['#ff5991','#fffdf2','#ffbc28'][i%3]
 box.append(dot);setTimeout(()=>dot.remove(),700)
 }
}
function readLocal(k){try{return +localStorage.getItem('mc-'+k)||0}catch{return 0}}
function saveLocal(k,v){try{localStorage.setItem('mc-'+k,v)}catch{}}
let record=readLocal('record')
function savedCloud(){
 const round=loadGame('catch')
 if(!round||!Number.isInteger(round.points)||round.points<1||!Number.isFinite(round.end))return null
 if(round.end>Date.now())return round
 archiveRound(round.points)
 return null
}
function archiveRound(points){
 storeGame('last',points);storeGame('catch',null)
 record=Math.max(points,record,readLocal('record'));saveLocal('record',record)
 earn(3)
}
function play(){
 const running=savedCloud()
 activeRound('catch')
 clearInterval(timer)
 modal('<div class="machine"><small>Cloud Arcade</small><h3>Chyť obláčik</h3><div class="hud"><span>Skóre <b id="hits">0</b></span><span id="seconds">15 s</span><span>Rekord <b id="best">'+record+'</b></span></div><div class="track"><div></div></div><div class="field"><button id="target" aria-label="Chytiť Môčika"><img src="mochi.webp" draggable="false" alt=""></button></div><div class="instructions"><span id="help">Ťukni na Môčika. Prvým dotykom spustíš čas.</span><button id="sound" aria-pressed="'+sound+'"></button></div></div>')
 const field=$('.field'),target=$('#target'),speaker=$('#sound'),help=$('#help')
 let points=0,until=0,prevX=.5,prevY=.5,done=false
 function label(){speaker.textContent=sound?'Zvuk zap.':'Zvuk vyp.';speaker.setAttribute('aria-pressed',sound)}
 label()
 speaker.onclick=()=>{sound=!sound;storeGame('audio',sound);label();chime(1)}
 function finish(){
 if(done)return
 done=true;clearInterval(timer)
 const won=points>record
 archiveRound(points);$('#best').textContent=record
 field.innerHTML='<div class="result"><img src="mochi.webp" alt=""><h3>'+(won?'Nový rekord!':'Čas vypršal!')+'</h3><p>Počet chytení · '+points+'</p><button class="btn">Hrať znova ↻</button></div>'
 help.textContent='Nálepka Môčika je v tvojom albume.'
 $('.result button').onclick=play
 $('.result button').focus({preventScroll:true})
 earn(3);chime(4);sprinkle(field,field.clientWidth/2,field.clientHeight*.35)
 }
 function clock(){
 const left=Math.max(0,until-performance.now())
 $('#seconds').textContent=Math.ceil(left/1000)+' s'
 $('.track div').style.transform='scaleX('+left/15000+')'
 if(left<=3000)$('#seconds').classList.add('last')
 if(left<=0)finish()
 }
 if(running){
 points=running.points;$('#hits').textContent=points
 until=performance.now()+Math.max(0,running.end-Date.now())
 prevX=running.x;prevY=running.y
 target.style.setProperty('--x',prevX);target.style.setProperty('--y',prevY)
 help.textContent='Pokračuješ v rozohratom kole.'
 timer=setInterval(clock,50);clock()
 }else if(loadGame('last'))help.textContent='Minulé skóre: '+loadGame('last')+' · Ťuknutím spustíš nové kolo.'
 target.onkeydown=e=>{if(e.repeat)e.preventDefault()}
 target.onclick=e=>{
 const now=performance.now()
 if(done)return
 if(until&&now>=until){clock();return}
 if(!points){
 until=now+15000;timer=setInterval(clock,50)
 help.textContent='Chytaj obláčik, kým nevyprší čas!'
 }
 
 $('#hits').textContent=++points
 const r=target.getBoundingClientRect(),box=field.getBoundingClientRect()
 sprinkle(field,r.left-box.left+r.width/2,r.top-box.top+r.height/2)
 chime(points-1)
 let x,y
 for(let i=0;i<24;i++){x=Math.random();y=Math.random();if(Math.hypot(x-prevX,y-prevY)>.39)break}
 prevX=x;prevY=y;storeGame('catch',{points,x,y,end:Date.now()+until-performance.now()})
 target.style.setProperty('--x',x)
 target.style.setProperty('--y',y)
 }
}
$('#play').onclick=$('.bigtoy').onclick=$('.mascot').onclick=play
const badges=[
 ['Na návšteve','Prezri si všetky štyri srdiečka v kaviarni.','vnútri','cloud.svg'],
 ['Srdcovka','Ulož si obľúbenú položku v menu.','menu','berry.webp'],
 ['Ochutnávač','Dokonči matcha kvíz.','kviz','mango.webp'],
 ['Môčik','Dohraj jedno kolo hry Chyť obláčik.','hry','mochi.webp'],
 ['Dobrá pamäť','Nájdi všetky páry v pexese.','hry','classic.webp']
]
let earned=readLocal('badges'),visited=readLocal('tour')|1
function badgeStatus(){
 const count=badges.filter((b,i)=>earned&(1<<i)).length
 $('#amount').textContent=count+' / 5'
 $('.mini').innerHTML=badges.map((b,i)=>'<img src="'+b[3]+'" class="'+(earned&(1<<i)?'yes':'')+'" alt="">').join('')
 $('#badges i').textContent=count||''
 $('#album strong').textContent=count===5?'Album je kompletný!':'Zbieraj nálepky'
}
function earn(i){
 if(earned&(1<<i))return
 earned|=1<<i;saveLocal('badges',earned);badgeStatus()
 const toast=document.createElement('div')
 toast.className='reward';toast.setAttribute('role','status')
 toast.innerHTML='<img src="'+badges[i][3]+'" alt=""> Nová nálepka · '+badges[i][0]
 ;(dialog.open?dialog:document.body).append(toast)
 setTimeout(()=>toast.remove(),2200)
}
if(fav.length){earned|=2;saveLocal('badges',earned)}
badgeStatus()
$('.tour').addEventListener('click',e=>{
 if(!e.target.closest('[data-spot],#nextSpot,#backSpot'))return
 visited|=1<<spotIndex;saveLocal('tour',visited);if(visited===15)earn(0)
})
$('#badges').onclick=$('#album').onclick=()=>{
 const running=savedCloud(),solo=loadGame('solo'),duo=loadGame('duo')
 modal('<div class="albumView"><small>Matcha Cloud • '+$('#amount').textContent+'</small><h3>Môj album</h3><p>'+(storageWorks?'Tvoj postup sa ukladá v tomto prehliadači.':'Prehliadač blokuje ukladanie postupu.')+'</p><div class="myStats"><button id="myCloud">Chyť obláčik <b>Rekord '+record+'</b><span>'+(running?'Pokračovať · '+running.points:'Posledné skóre · '+(+loadGame('last')||0))+'</span></button><button id="mySolo">Sólo pexeso <b>'+(loadGame('bestSolo')?'Najmenej ťahov · '+(+loadGame('bestSolo')):'Páry · '+((+solo?.points?.[0])||0)+'/6')+'</b><span>Ťahy · '+(+solo?.moves||0)+'</span></button><button id="myDuo">Pexeso pre dvoch <b>'+(+duo?.points?.[0]||0)+' : '+(+duo?.points?.[1]||0)+'</b><span>Ťahy · '+(+duo?.moves||0)+'</span></button></div>'+badges.map(([name,task,id,pic],i)=>'<a href="#'+id+'" class="'+(earned&(1<<i)?'complete':'')+'"><img src="'+pic+'" alt=""><span><b>'+name+'</b>'+task+'</span><strong>'+(earned&(1<<i)?'✓':'→')+'</strong></a>').join('')+'</div>')
 $('#myCloud').onclick=play;$('#mySolo').onclick=()=>memory(false);$('#myDuo').onclick=()=>memory(true)
 all('.albumView a').forEach(a=>a.onclick=()=>dialog.close())
}
$('.dust').innerHTML=Array.from({length:15},(_,i)=>'<span style="left:'+(i*37%99)+'%;top:'+(12+i*29%80)+'%;animation-delay:-'+i*.67+'s">✦</span>').join('')

const quizState=loadGame('quiz')
if(quizState&&Number.isInteger(quizState.step)&&Number.isInteger(quizState.key)&&quizState.key>=0&&quizState.key<[1,2,6,12][quizState.step]){
 step=quizState.step;key=quizState.key
}
quiz()
const currentCloud=savedCloud()
let resume
try{if(performance.getEntriesByType('navigation')[0]?.type==='reload')resume=sessionStorage.getItem('mc-active')}catch{}
activeRound(null)
if(resume==='solo'||resume==='duo')memory(resume==='duo')
else if(resume==='catch'&&currentCloud)play()
