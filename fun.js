const spots=[
 ['Pri okne','Daj si pauzu s výhľadom na Steinov dvor. Pri vysokom stolíku máš denné svetlo aj na fotku všetkých troch vrstiev jahodovej matche.','Skús jahodovú',24],
 ['More matcha, less drama','Na ružovej stene svieti náš neón. Podrž pred ním pohár a ťukni na pohár na displeji, aby sa na fotke nestratila ani zelená pena.','Pozrieť fotku','photo'],
 ['Dve zrkadlá','Všimni si nápis na zrkadle pred vchodom. Vnútri skús veľké oblúkové zrkadlo. Zmestí sa doň celá partia aj s pohármi.','Pozvať partiu','invite'],
 ['Stôl pre dvoch','Dve rôzne príchute a jeden telefón medzi vami. Sadnite si oproti sebe a striedajte sa v našom online pexese.','Spustiť pexeso','duo']
]
let spotIndex=0
function tour(n){
 spotIndex=(n+spots.length)%spots.length
 const [title,desc,cta,action]=spots[spotIndex]
 all('[data-spot]').forEach((b,i)=>b.setAttribute('aria-pressed',i===spotIndex))
 $('#spot').innerHTML='<small>V kaviarni • 0'+(spotIndex+1)+'</small><h3>'+title+'</h3><p>'+desc+'</p><button class="btn">'+cta+' ↗</button>'
 $('#counter').textContent='0'+(spotIndex+1)+' / 04'
 $('#spot button').onclick=()=>action==='photo'?modal('<img class="zoom" src="place2.webp" alt="Matcha pred ružovým neónom">'):action==='invite'?invite():action==='duo'?memory(true):detail(action)
}
all('[data-spot]').forEach(b=>b.onclick=()=>tour(+b.dataset.spot))
$('#backSpot').onclick=()=>tour(spotIndex-1);$('#nextSpot').onclick=()=>tour(spotIndex+1);tour(0)
function memory(duo,fresh=false){
 const mode=duo?'duo':'solo',state=fresh?null:loadGame(mode)
 activeRound(mode)
 const ids=[24,39,7,35,41,33],deck=[...ids,...ids]
 for(let i=11;i>0;i--){let j=Math.floor(Math.random()*(i+1));[deck[i],deck[j]]=[deck[j],deck[i]]}
 let opened=[],points=[0,0],turn=0,moves=0,lock=false
 modal('<div class="board"><small>Cloud Arcade</small><h3>Matcha pexeso</h3><div id="points" aria-live="polite"></div><div class="tiles">'+deck.map((id,i)=>'<button aria-label="Otočiť kartu '+(i+1)+'"><img alt="" src="'+id+'.webp"></button>').join('')+'</div><p id="rules">'+(duo?'Pri zhode hráš znova, inak si vymeňte telefón.':'Nájdi všetkých šesť párov na čo najmenej pokusov.')+'</p><button class="choice" id="again">Rozdať znova</button></div>')
 const board=$('.board'),score=$('#points'),tiles=all('.tiles button')
 const matched=[]
 function saveBoard(single=null){
 storeGame(mode,{deck,points,turn,moves,matched,single})
 }
 if(state&&Array.isArray(state.deck)&&state.deck.length===12&&ids.every(id=>state.deck.filter(v=>v===id).length===2)&&Array.isArray(state.matched)&&Array.isArray(state.points)&&state.points.length===2&&state.points.every(Number.isInteger)&&Number.isInteger(state.moves)&&[0,1].includes(state.turn)){
 deck.splice(0,12,...state.deck);points=state.points;turn=state.turn;moves=state.moves
 matched.push(...state.matched.filter(i=>Number.isInteger(i)&&i>=0&&i<12))
 tiles.forEach((b,i)=>{
 b.querySelector('img').src=deck[i]+'.webp'
 if(matched.includes(i)||state.single===i){
 b.classList.add('face');b.setAttribute('aria-label',drinks[deck[i]].n)
 if(matched.includes(i))b.disabled=true;else opened.push([b,i])
 }
 })
 }
 saveBoard(opened[0]?.[1]??null)
 function refresh(){
 let over=points[0]+points[1]===6
 score.textContent=duo?'Hráč 1  ·  '+points[0]+' : '+points[1]+'  ·  Hráč 2'+(over?'':'  |  Hrá '+(turn+1)+'. hráč'):'Páry '+points[0]+'/6  ·  Pokusy '+moves
 if(over){
 $('#rules').textContent=duo?(points[0]===points[1]?'Remíza! ♡':'Vyhráva hráč '+(points[0]>points[1]?1:2)+'! ♡'):'Krásna práca, všetky páry sú tvoje! ♡'
 board.classList.add('finished');earn(4)
 if(!duo){const best=loadGame('bestSolo');storeGame('bestSolo',best?Math.min(moves,best):moves)}
 $('#again').textContent='Hrať znova ↻'
 }
 }
 refresh()
 $('#again').onclick=()=>memory(duo,true)
 all('.tiles button').forEach((b,i)=>b.onclick=()=>{
 if(lock||b.classList.contains('face'))return
 b.classList.add('face');b.setAttribute('aria-label',drinks[deck[i]].n);opened.push([b,i])
 if(opened.length<2){saveBoard(i);return}
 moves++;lock=true
 const same=deck[opened[0][1]]===deck[i]
 if(same){points[turn]++;matched.push(...opened.map(pair=>pair[1]))}
 else if(duo)turn=1-turn
 saveBoard()
 setTimeout(()=>{
 if(!board.isConnected||!dialog.open)return
 if(same){opened.forEach(([el])=>{el.disabled=true})}
 else{opened.forEach(([el,n])=>{el.classList.remove('face');el.setAttribute('aria-label','Otočiť kartu '+(n+1))})}
 opened=[];lock=false;refresh()
 },same?350:1050)
 })
}
$('#duo').onclick=$('.bigtoy').onclick=()=>memory(true)
$('#solo').onclick=()=>memory(false)

