const mapCode=["1111111000100011000010011001101111111","1000001001010010010011110111101000001","1011101001001111110000001010101011101","1011101001101101101100110011001011101","1011101001000010110000110011101011101","1000001010011010111100001111101000001","1111111010101010101010101010101111111","0000000000001011100111111000000000000","1001011010001100010101100101010100000","1111000011001101010111100010001100101","1011001100100000101010000100011010111","0010010110001001000001000110111000000","0100101111000100010101001100111100011","0110000001011100010100001000001100111","0010111001000100011010110110001110101","0001000110101001111011001100110010000","0001001011010110001001010011101001100","1011100101111101111111110100011111011","1111111110001111101001101000011001111","1010010100000100011001001011001110110","1100111000010001101001101100101011010","0100010110000100101001000100101101011","1111111011001110010111100110100000011","0000000000110001110011001100100000000","1111101001101100000011111110001001011","0001000100111001100010000100111100111","1000111101100010010101010110001110101","0100110111010101011011101101001010010","1111001010111010011001101000111110100","0000000010100010101000011011100011011","1111111001111100101000100001101011011","1000001011110000011001101000100011101","1011101000011000111101100100111111011","1011101011100011111101100111110111110","1011101001110001001100100011100111011","1000001001100010101101000100111100000","1111111010110011111011001100100000011"];
const styles=[
 ['Jahoda','berry','#ffc1d6','#fff0e3','#bb355e'],
 ['Mango','mango','#ffd37b','#fff5dc','#9f4b00'],
 ['Matcha','classic','#a4dfcf','#e4f7ca','#216840']
]
const plans=['Dáme si matchu a fotku pri neóne?','Čo tak matcha a odveta v pexese?','Skúsime spolu dve nové príchute?','Dáme si niečo sladké a pokecáme?','Mám chuť ťa vidieť. Prídeš?']
const cachePic={}
function picture(file){
 if(!cachePic[file]){
 const pic=new Image()
 pic.src=file+'.webp'
 cachePic[file]=pic.decode().then(()=>pic).catch(()=>null)
 }
 return cachePic[file]
}
async function paint(card,index,person,plan,date){
 const [,flavor,top,base,accent]=styles[index]
 const [drink,toy]=await Promise.all([picture(flavor),picture('mochi'),document.fonts.load('800 90px fraunces','Ľúbim ťa'),document.fonts.load('600 64px caveat','Šťastie'),document.fonts.load('700 45px dm-sans','Poď')])
 const c=card.getContext('2d'),green='#113f2d',paper='#fffdf2'
 const tint=c.createLinearGradient(0,0,180,1100);tint.addColorStop(0,top);tint.addColorStop(1,base)
 c.fillStyle=tint;c.fillRect(0,0,1080,1350)
 function label(str,x,y,size,face='dm-sans',color=green,width=970,weight=700,align='center'){
 c.fillStyle=color;c.textAlign=align;c.textBaseline='middle'
 c.font=weight+' '+size+'px '+face
 while(c.measureText(str).width>width&&size>26)c.font=weight+' '+(--size)+'px '+face
 c.fillText(str,x,y,width)
 }
 function round(x,y,w,h,r,color){
 c.fillStyle=color;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()
 }
 function circles(x,y,r,color){c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=color;c.fill()}
 function shine(x,y,r){
 c.beginPath();c.moveTo(x,y-r);c.quadraticCurveTo(x,y,x+r*.7,y);c.quadraticCurveTo(x,y,x,y+r);c.quadraticCurveTo(x,y,x-r*.7,y);c.quadraticCurveTo(x,y,x,y-r);c.fillStyle=paper;c.fill()
 }
 round(344,43,392,76,45,paper)
 label('matcha cloud',540,80,46,'fraunces',green,360,850)
 label(person?person+',':'Len pre teba ♡',540,187,78,'caveat',accent,925,600)
 label('Poď na matchu!',540,309,121,'fraunces',green,986,850)
 ;[[103,160,40],[165,108,18],[956,169,48],[890,105,19],[91,595,40],[987,725,52],[946,774,23],[347,462,28],[875,393,25]].forEach(args=>shine(...args))
 ;[[0,800,123],[130,810,96],[268,860,121],[980,831,101],[1080,798,116]].forEach(([x,y,r])=>circles(x,y,r,'#ffffff8c'))
 c.save();c.shadowColor='#50221d26';c.shadowBlur=23;c.shadowOffsetY=17
 if(drink)c.drawImage(drink,350,380,548,548)
 if(toy)c.drawImage(toy,108,550,386,386)
 c.restore()
 round(37,884,1006,430,45,paper)
 label(plan,540,965,49,'dm-sans',green,922)
 label(date||'Čas si dohodneme spolu',540,1041,58,'caveat',accent,918,600)
 c.strokeStyle='#c8caba';c.lineWidth=3;c.setLineDash([12,10]);c.beginPath();c.moveTo(58,1100);c.lineTo(1022,1100);c.stroke();c.setLineDash([])
 circles(37,1100,21,base);circles(1043,1100,21,base)
 label('Matcha Cloud',95,1177,54,'fraunces',green,635,800,'left')
 label('Steinov dvor 1, Bratislava',95,1243,37,'dm-sans',green,630,600,'left')
 label('Trasa →',755,1205,31,'dm-sans',green,142,700)
 c.fillStyle=green
 mapCode.forEach((row,y)=>[...row].forEach((v,x)=>{if(v==='1')c.fillRect(854+x*4,1132+y*4,4,4)}))
}
let poster=$('.postFan canvas')
paint(poster,0,'',plans[0],'')
function invite(){
 modal(`<div class="studio"><div class="showCard"><img alt="Náhľad pozvánky na matchu" hidden><span>Pripravujem obrázok…</span></div><div class="edit"><small>Matcha Cloud · Pozvánka</small><h3>Poď na matchu!</h3><div class="variants">${styles.map(([name,,color],i)=>'<button data-theme="'+i+'" aria-pressed="'+(i===0)+'"><i style="background:'+color+'"></i>'+name+'</button>').join('')}</div>
 <label>Pre koho?<input maxlength="32" placeholder="Meno alebo prezývka" autocomplete="off"></label>
 <label>Čo podnikneme?<select>${plans.map(s=>'<option>'+s+'</option>').join('')}</select></label>
 <label>Kedy?<input maxlength="48" placeholder="Napríklad v sobotu o 14:00" autocomplete="off"></label>
 <div class="exports"><button id="copyPic" class="btn" disabled>Kopírovať obrázok</button><button id="sendPic" class="btn" hidden>Zdieľať</button></div>
 <button id="savePic" disabled>Stiahnuť PNG ↓</button><span class="size">1080 × 1350</span>
 <div role="status" id="picNote"></div></div></div>`)
 article.onchange=null
 const studio=$('.studio'),[who,when]=all('.studio input'),choice=$('.studio select'),img=$('.showCard img'),note=$('#picNote'),copy=$('#copyPic'),send=$('#sendPic'),save=$('#savePic'),loading=$('.showCard span')
 let revision=0,theme=0,file,url
 function cleanup(){if(url)URL.revokeObjectURL(url)}
 dialog.addEventListener('close',()=>{revision++;cleanup()},{once:true})
 async function refresh(){
 const n=++revision
 copy.disabled=send.disabled=save.disabled=true
 note.textContent=''
 const canvas=document.createElement('canvas');canvas.width=1080;canvas.height=1350
 try{
 await paint(canvas,theme,who.value.trim(),choice.value,when.value.trim())
 if(n!==revision)return
 const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'))
 if(n!==revision)return
 if(!blob)throw Error()
 file=new File([blob],'pozvanka-matcha-cloud.png',{type:'image/png'})
 cleanup();url=URL.createObjectURL(file)
 img.src=url;img.hidden=false;loading.hidden=true
 img.alt='Pozvánka '+who.value+' · '+choice.value+' '+when.value+' · Matcha Cloud, Steinov dvor 1, Bratislava'
 copy.disabled=save.disabled=send.disabled=false
 send.hidden=!(navigator.share&&navigator.canShare?.({files:[file]}))
 }catch{if(n===revision)note.textContent='Obrázok sa nepodarilo vytvoriť. Skús zmeniť príchuť.'}
 }
 studio.oninput=refresh
 all('.variants button').forEach((b,i)=>b.onclick=()=>{
 theme=i;all('.variants button').forEach(a=>a.setAttribute('aria-pressed',a===b));refresh()
 })
 copy.onclick=async()=>{
 try{
 await navigator.clipboard.write([new ClipboardItem({'image/png':file})])
 note.textContent='Obrázok je v schránke. Vlož ho do správy.'
 sprinkle($('.showCard'),img.clientWidth/2,img.clientHeight/2)
 }catch{note.textContent='Prehliadač nepovolil kopírovanie. Stiahni PNG alebo podrž prst na obrázku.'}
 }
 send.onclick=async()=>{
 try{await navigator.share({files:[file]})}
 catch(e){if(e.name!=='AbortError')note.textContent='Stiahni PNG a prilož ho k správe.'}
 }
 save.onclick=()=>{
 const link=document.createElement('a');link.download=file.name;link.href=url;studio.append(link);link.click();link.remove()
 note.textContent='Ak sa otvorí náhľad, podrž obrázok a vyber uloženie.'
 }
 refresh()
}
$('#invite').onclick=$('.postFan').onclick=invite
