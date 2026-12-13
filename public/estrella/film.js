'use strict';
const $=s=>document.querySelector(s), all=s=>document.querySelectorAll(s)
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
const clamp=(n,lo,hi)=>Math.max(lo,Math.min(n,hi))
const media='/estrella/', film=$('#cinema'), player=$('#cinema video'), sharing=$('#sharing')
const box=$('#ytbox'),slot=$('#mount'),aspect=$('#aspect')
let portrait=false
function play(t,vertical){
 portrait=vertical
 $('#switch').textContent=vertical?'Ver horizontal':'Ver vertical'
 player.poster=media+(portrait?'arbol':'plaza')+'.webp'
 const light=navigator.connection?.saveData||['slow-2g','2g','3g'].includes(navigator.connection?.effectiveType)
 const standard=media+(portrait?'vertical':'pelicula')+'.mp4'
 const high=media+(portrait?'cine06':'cine01')+'.mp4'
 player.onerror=()=>{
  if(player.getAttribute('src')===high&&film.open){
   player.src=standard
   player.currentTime=t
   player.play().catch(()=>{})
  }
 }
 player.src=light?standard:high
 if(!film.open){player.muted=true;film.showModal();syncLoops()}
 preview.pause()
 player.currentTime=t
 player.play().catch(()=>{})
}
all('[data-film]').forEach(a=>a.onclick=e=>{
 e.preventDefault()
 play(Number(a.dataset.at)||0,matchMedia('(orientation:portrait)').matches)
})
$('#switch').onclick=()=>play(player.currentTime,!portrait)
$('#close').onclick=()=>film.close()
film.onclose=()=>{player.pause();player.removeAttribute('src');player.load();syncPreview();syncLoops()}
const url=$('link[rel=canonical]').href
all('.share').forEach(el=>el.onclick=async()=>{
 player.pause()
 if(navigator.share){
  try{await navigator.share({title:'La primera estrella',text:'Feliz Navidad desde Salamanca. Que nada apague tu luz. ✨',url});return}
  catch(e){if(e.name==='AbortError')return}
 }
 $('#copy').textContent='Copiar enlace'
 sharing.showModal()
})
$('.exit').onclick=()=>sharing.close()
$('#copy').onclick=async()=>{
 try{await navigator.clipboard.writeText(url);$('#copy').textContent='Enlace copiado ✓'}
 catch{$('#copy').textContent=url;$('#copy').style.overflowWrap='anywhere'}
}
$('.compare input').oninput=e=>{
 const value=+e.target.value
 $('.compare').style.setProperty('--pct',value+'%')
 $('.compare b').style.opacity=value<25?0:1
 $('.compare b+b').style.opacity=value>75?0:1
}
if(!reduced){
 const appear=new IntersectionObserver(items=>items.forEach(item=>{
  if(item.isIntersecting){item.target.classList.remove('waiting');appear.unobserve(item.target)}
 }),{rootMargin:'0px 0px -3% 0px'})
 all('.reveal').forEach(el=>{el.classList.add('waiting');appear.observe(el)})
}
const shots=[[0,'El Tormes'],[5,'Tras el arco'],[12,'Catedral Nueva'],[16,'La torre'],[21,'Patio de Escuelas'],[26,'Universidad'],[34,'Casa de las Conchas'],[41,'La Clerecía'],[48,'Sobre las torres'],[54,'Rúa Mayor'],[59,'Las guirnaldas'],[64,'El Corrillo'],[69,'Plaza Mayor'],[73,'El encendido'],[80,'Ayuntamiento'],[85,'Sobre los tejados'],[95,'La dedicatoria']]
let flight=[],current=-1,manual=false,raf=0
const layout=matchMedia('(max-aspect-ratio:4/5)')
const chart=$('#seek'), section=$('#journey'), frame=$('#frame')
// Five exact samples per second from the 50 fps masters. Only one seek in flight.
let wanted=0,source='',nearby=false
function seekFrame(){
 if(!frame.readyState||frame.seeking||Math.abs(frame.currentTime-wanted)<.01)return
 frame.currentTime=wanted
}
function prepareFlight(){
 const side=layout.matches?'v':'h'
 if(side===source)return
 source=side
 frame.poster=media+'viaje-'+side+'.jpg'
 frame.preload='auto'
 frame.src=media+'viaje-'+side+'.mp4'
 frame.load()
}
frame.addEventListener('loadedmetadata',seekFrame)
frame.addEventListener('loadeddata',seekFrame)
frame.addEventListener('seeked',seekFrame)
frame.addEventListener('error',()=>{
 if(frame.getAttribute('src')===media+'viaje-'+source+'.mp4'){
  frame.src=media+(source==='v'?'vertical':'pelicula')+'.mp4'
 }
})
function scrub(time){
 time=clamp(time,0,95)
 let i=0
 while(i<shots.length-1 && time>=(shots[i][0]+shots[i+1][0])/2)i++
 if(i!==current){
  current=i
  const [,place]=shots[i]

  frame.setAttribute('aria-label',place+' en el vuelo de La primera estrella')
  $('#place').textContent=place
 }
 wanted=Math.floor(time*5+.0001)/5+.04
 if(nearby||manual){prepareFlight();seekFrame()}
 const stamp=Math.floor(time)
 $('#tc').textContent='0'+Math.floor(stamp/60)+':'+String(stamp%60).padStart(2,'0')
 $('#jump').dataset.at=String(time)
 chart.value=String(time)
 chart.setAttribute('aria-valuetext',$('#tc').textContent+' '+shots[i][1])
 const k=Math.round(time*5)
 if(flight.length){
  $('#height').textContent=flight[k][2].toFixed(1).replace('.',',')+' m'
  $('#cursor').setAttribute('d','M'+(k*2)+' 0v86')
  $('#trace').style.strokeDasharray=(time/95)+' 1'
 }
}
fetch(media+'camara.json').then(r=>r.json()).then(data=>{
 flight=data
 fetch(media+'luz.json').then(r=>r.json()).then(star=>drawPlans(data,star))
 const d=data.slice(0,476).map((a,i)=>(i?'L':'M')+i*2+' '+(85-a[2]*2.1)).join('')
 $('#graph').setAttribute('d',d);$('#trace').setAttribute('d',d);scrub(+chart.value)
})
layout.addEventListener('change',()=>{scrub(+chart.value);schedule()})
chart.oninput=()=>{manual=true;scrub(+chart.value)}
function update(){
 raf=0
 $('#progress').style.transform='scaleX('+scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)+')'
 const rect=section.getBoundingClientRect()
 if(!reduced && !manual && rect.top<innerHeight && rect.bottom>0){
  const sticky=$('.sticky')
  scrub(95*(parseFloat(getComputedStyle(sticky).top)-rect.top)/Math.max(1,rect.height-sticky.offsetHeight))
 }
 if(!reduced&&scrollY<innerHeight*1.5)$('#scene').style.transform='translateY('+scrollY*.23+'px)'
}
function schedule(){if(!raf)raf=requestAnimationFrame(update)}
addEventListener('scroll',()=>{manual=false;schedule()},{passive:true})
addEventListener('resize',schedule);update()
// Load only the relevant orientation, shortly before it comes into view.
const warm=new IntersectionObserver(([entry])=>{
 nearby=entry.isIntersecting
 if(nearby){prepareFlight();seekFrame();schedule()}
},{rootMargin:navigator.connection?.saveData?'0px':'1200px 0px'})
warm.observe(section)
// Perspective projection of samples taken from the production meshes.
function model(id,jewel){
 const canvas=$('#'+id),ctx=canvas.getContext('2d')
 let data,view,selected=0,angle=0,tilt=0,down=null,pending=0
 function paint(){
  pending=0
  if(!data)return
  const w=canvas.width,h=canvas.height,scale=Math.min(w*.44,h*(jewel?.44:.7))
  ctx.clearRect(0,0,w,h)
  const c=Math.cos(angle),s=Math.sin(angle),ct=Math.cos(tilt),st=Math.sin(tilt)
  const stride=jewel?6:3
  ctx.globalCompositeOperation=jewel?'lighter':'source-over'
  ctx.fillStyle='#ffdfaa'
  for(let i=0;i<data.length;i+=stride){
   const x=data[i],y=data[i+1]*(jewel?-1:1),z=data[i+2]*(jewel?-1:1)
   const xx=c*x+s*z,zz=c*z-s*x,yy=y*ct-zz*st,depth=y*st+zz*ct
   let f,px,py
   if(jewel){
    f=scale*4/(4+depth)
    px=w/2+xx*f;py=h/2+yy*f
   }else{
    const [cx,cy,cz,span]=view
    if(cz+depth<1)continue
    f=scale/span
    px=w/2+((xx+cx)/(cz+depth)-cx/cz)*f
    py=h/2+((yy+cy)/(cz+depth)-cy/cz)*f
   }
   if(jewel){
    const r=Math.max(.85,data[i+4]*f*.29)
    ctx.fillStyle=data[i+3]===9?'#bce3ff':data[i+3]===10?'#ffdeac':'#ffaf44'
    for(const n of [4,1.9,1]){
     ctx.globalAlpha=Math.min(1,(data[i+5]+.34)/(n*n))
     ctx.beginPath();ctx.arc(px,py,n*r,0,Math.PI*2);ctx.fill()
    }
   }else{
    ctx.globalAlpha=clamp(.64-depth*.000025,.22,.97)
    const r=Math.max(.72,w/605)
    ctx.fillRect(px,py,r,r)
   }
  }
  ctx.globalAlpha=1
 }
 function queue(){if(!pending)pending=requestAnimationFrame(paint)}
 const resize=new ResizeObserver(()=>{
  const ratio=Math.min(2,devicePixelRatio)
  canvas.width=Math.round(canvas.clientWidth*ratio)
  canvas.height=Math.round(canvas.clientHeight*ratio)
  queue()
 })
 const observer=new IntersectionObserver(entries=>{
  if(!entries.some(i=>i.isIntersecting))return
  observer.disconnect()
  resize.observe(canvas)
  if(jewel){
   fetch(media+'boton.bin').then(r=>r.arrayBuffer()).then(buf=>{data=new Float32Array(buf);queue()})
   return
  }
  const cameras=fetch(media+'camaras.json').then(r=>r.json())
  const files=['ayuntamiento','catedral','torres','puente'], cache=[]
  const tabs=all('[data-model]')
  async function choose(index){
   selected=index
   const name=tabs[index].textContent
   tabs.forEach((tab,k)=>tab.setAttribute('aria-pressed',String(index===k)))
   $('#modelname').textContent=name
   canvas.setAttribute('aria-label','Modelo de '+name+'. Gira con el dedo o las flechas.')
   canvas.style.background='center / contain no-repeat url('+media+['malla','catedral','torres','arco'][index]+'.webp)'
   data=null;ctx.clearRect(0,0,canvas.width,canvas.height)
   cache[index]??=fetch(media+files[index]+'.bin').then(r=>r.arrayBuffer())
   const [poses,buf]=await Promise.all([cameras,cache[index]])
   if(selected!==index)return
   view=poses[index];data=new Int16Array(buf);angle=tilt=0
   canvas.style.background='none'
   queue()
  }
  tabs.forEach((tab,k)=>tab.onclick=()=>choose(k))
  choose(0)
 },{rootMargin:'500px'})
 observer.observe(canvas)
 canvas.onpointerdown=e=>{down=[e.clientX,e.clientY,angle,tilt];canvas.setPointerCapture(e.pointerId)}
 canvas.onpointermove=e=>{
  if(!down)return
  angle=down[2]+(e.clientX-down[0])*4/canvas.clientWidth
  tilt=clamp(down[3]+(e.clientY-down[1])*.004,-.55,.55);queue()
 }
 canvas.onlostpointercapture=()=>down=null
 canvas.onkeydown=e=>{
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();angle+=e.key==='ArrowRight'?.12:-.12;queue()}
 }
 $('[data-reset="'+id+'"]').onclick=()=>{angle=tilt=0;queue()}
}
model('wall',false);model('button3d',true)
function drawPlans(cam,star){
 const grid=$('#map')
 for(const [a,b,label] of [[0,15,'El puente'],[29,48,'La Clerecía'],[63,83,'El árbol']]){
  const lines=[cam,star].map(arr=>arr.slice(a*5,b*5+1))
  const points=lines.flat(),xs=points.map(p=>p[0]),ys=points.map(p=>p[1])
  const mx=(Math.max(...xs)+Math.min(...xs))/2,my=(Math.max(...ys)+Math.min(...ys))/2
  const f=Math.min(235/(Math.max(...xs)-Math.min(...xs)),150/(Math.max(...ys)-Math.min(...ys)))
  const button=document.createElement('button')
  let svg='<svg viewBox="0 0 260 184" aria-hidden="true">'
  for(const [index,line] of lines.entries()){
   const coords=line.map(p=>[130+(p[0]-mx)*f,92-(p[1]-my)*f])
   const [x,y]=coords[0],[u,v]=coords.at(-1),color=index?'#ffda99':'#94ceff'
   svg+='<g stroke="'+color+'" stroke-width="2.2" fill="none"><path class="draw" pathLength="1" d="M'+coords.map(a=>a.map(v=>v.toFixed(2)).join(' ')).join(' L')+'"/><circle fill="'+color+'" cx="'+x+'" cy="'+y+'" r="3"/><circle cx="'+u+'" cy="'+v+'" r="5"/></g>'
  }
  const mark=String(Math.floor(a/60)).padStart(2,'0')+':'+String(a%60).padStart(2,'0')
  button.innerHTML=svg+'</svg><span>'+label+'<small>▶ '+mark+'</small></span>'
  button.setAttribute('aria-label','Reproducir '+label+' desde '+mark)
  button.onclick=()=>play(a,matchMedia('(orientation:portrait)').matches)
  grid.append(button)
 }
 const watcher=new IntersectionObserver(([entry])=>{if(entry.isIntersecting){grid.classList.add('visible');watcher.disconnect()}})
 watcher.observe(grid)
}

const preview=$('#scene video'),ratio=layout,toggle=$('#motion')
let paused=reduced||navigator.connection?.saveData,active='plaza',visible=true
function motionLabel(){
 toggle.setAttribute('aria-label',paused?'Animar fondo':'Pausar fondo')
 toggle.querySelector('use').setAttribute('href',paused?'#play':'#pause')
}
function syncPreview(){
 if(paused||!visible||document.hidden||film.open||box.open){preview.pause();return}
 if(!preview.hasAttribute('src'))preview.src=media+active+(ratio.matches?'-v':'-h')+'.mp4'
 preview.muted=true
 preview.play().catch(e=>{if(e.name!=='AbortError'){paused=true;motionLabel()}})
}
function loadShot(){
 preview.pause()
 preview.classList.remove('ready')
 preview.removeAttribute('src')
 preview.load()
 $('#scene source').srcset=media+active+'-v.jpg'
 $('#scene img').src=media+active+'-h.jpg'
 syncPreview()
}
preview.onplaying=()=>preview.classList.add('ready')
toggle.onclick=()=>{paused=!paused;motionLabel();syncPreview()}
all('[data-shot]').forEach(button=>button.onclick=()=>{
 if(button.dataset.shot===active)return
 active=button.dataset.shot
 all('[data-shot]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)))
 $('#caption').textContent=button.getAttribute('aria-label')
 loadShot()
})
ratio.addEventListener('change',loadShot)
document.addEventListener('visibilitychange',syncPreview)
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;syncPreview()}).observe($('.hero'))
motionLabel()


// A scheduled upload is private until release. Use the local cut during that window.
const premiereTime=Date.parse('2026-12-13T20:00:00+01:00')
if(Date.now()<premiereTime){
 const label=$('#premiere'),old=Array.from(label.childNodes)
 const link=document.createElement('a')
 link.href=$('#ytmain').href
 link.setAttribute('aria-label','Activar recordatorio en YouTube para el estreno del 13 de diciembre a las 20:00, hora de Madrid')
 const timer=document.createElement('time')
 link.append('Estreno en YouTube · ',timer,' ↗')
 label.replaceChildren(link)
 $('#ytmain').textContent='Activar recordatorio en YouTube ↗'
 function countdown(){
  const seconds=Math.ceil((premiereTime-Date.now())/1000)
  if(seconds<=0){
   label.replaceChildren(...old)
   $('#ytmain').textContent='Película en YouTube ↗'
   return
  }
  timer.textContent=[Math.floor(seconds/3600),Math.floor(seconds/60)%60,seconds%60].map(x=>String(x).padStart(2,'0')).join(':')
  setTimeout(countdown,1000)
 }
 countdown()
}
function updateLinks(){
 const now=Date.now()-120000

 all('.movie[data-live]').forEach(a=>{
  if(now>=Date.parse(a.dataset.live))a.href='https://youtu.be/'+a.dataset.wide
 })
}
updateLinks()
document.addEventListener('visibilitychange',updateLinks)
function showPiece(link,tall){
 const target=tall?link.dataset.tall:link.dataset.wide
 const id=link.dataset.live&&Date.now()<Date.parse(link.dataset.live)+120000&&target===link.dataset.wide?link.dataset.local:target
 const native=id.endsWith('.mp4')
 const external=tall?link.dataset.shorts:link.dataset.youtube
 const scheduled=external==='Xp8o5cAE5dA' && Date.now()<Date.parse('2026-12-15T19:32:00+01:00')
 $('#openyt').hidden=native&&(!external||scheduled)
 if(native&&external&&!scheduled)$('#openyt').href='https://youtu.be/'+external
 else if(native)$('#openyt').removeAttribute('href')
 if(native){
  const v=document.createElement('video')
  v.src=media+id
  v.controls=v.loop=v.muted=v.playsInline=true
  v.setAttribute('aria-label',link.querySelector('strong').textContent)
  slot.replaceChildren(v)
  v.play().catch(()=>{})
 }else{
  const iframe=document.createElement('iframe')
  iframe.title=link.querySelector('strong').textContent
  iframe.src='https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1&mute=1&loop=1&playlist='+id+'&playsinline=1&rel=0'
  iframe.referrerPolicy='strict-origin-when-cross-origin'
  iframe.allow='autoplay; encrypted-media; picture-in-picture; fullscreen'
  iframe.allowFullscreen=true
  slot.replaceChildren(iframe)
  $('#openyt').href='https://youtu.be/'+id
 }
 box.classList.toggle('tall',tall)
 aspect.hidden=link.dataset.tall===link.dataset.wide
 aspect.textContent=tall?'Ver horizontal':'Ver vertical'
 aspect.onclick=()=>showPiece(link,!tall)
 if(!box.open){box.showModal();syncLoops();syncPreview()}
}
$('.making').onclick=e=>{
 if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return
 e.preventDefault()
 showPiece($('#como-se-hizo .movie'),matchMedia('(orientation:portrait)').matches)
}
all('.movie').forEach(link=>link.onclick=e=>{
 if(e.ctrlKey||e.metaKey||e.shiftKey)return
 e.preventDefault()
 showPiece(link,link.dataset.tall===link.dataset.wide||matchMedia('(orientation:portrait)').matches)
})
$('#dismiss').onclick=()=>box.close()
box.onclose=()=>{slot.replaceChildren();syncLoops();syncPreview()}

// Previews stay on our origin. YouTube loads only after an explicit click.
const loops=[]
const watchLoops=new IntersectionObserver(entries=>{
 for(const entry of entries){
  const item=loops.find(q=>q.link===entry.target)
  item.visible=entry.isIntersecting&&entry.intersectionRatio>=.18
  syncLoop(item)
 }
},{threshold:[0,.18]})
function syncLoop(item){
 const {video,stop,link}=item
 const run=item.visible&&!item.paused&&!document.hidden&&!film.open&&!box.open
 stop.setAttribute('aria-label',(item.paused?'Reanudar ':'Pausar ')+link.querySelector('strong').textContent)
 stop.querySelector('use').setAttribute('href',item.paused?'#play':'#pause')
 if(!run){video.pause();return}
 if(!video.hasAttribute('src')){
  const large=link.clientWidth*devicePixelRatio>960&&!navigator.connection?.saveData&&['02','03'].includes(item.id)
  video.src=media+(large?'cine':'b')+item.id+'.mp4?v=17'
 }
 video.muted=true
 video.play().catch(e=>{if(e.name!=='AbortError'&&!item.paused){item.paused=true;syncLoop(item)}})
}
function syncLoops(){loops.forEach(syncLoop)}
all('.movie').forEach((link,n)=>{
 const panel=document.createElement('div')
 panel.className='loop'
 link.before(panel);panel.append(link)
 const video=document.createElement('video')
 video.loop=video.playsInline=video.defaultMuted=video.muted=true
 video.preload='none'
 video.setAttribute('aria-hidden','true')
 video.onplaying=()=>video.classList.add('playing')
 link.prepend(video)
 const stop=document.createElement('button')
 stop.className='round quiet'
 stop.innerHTML='<svg><use href="#pause"/></svg>'
 panel.append(stop)
 const item={link,video,stop,id:['02','03','10','09','11','12'][n],visible:false,paused:reduced||!!navigator.connection?.saveData}
 stop.onclick=()=>{item.paused=!item.paused;syncLoop(item)}
 loops.push(item);syncLoop(item);watchLoops.observe(link)
})
document.addEventListener('visibilitychange',syncLoops)
