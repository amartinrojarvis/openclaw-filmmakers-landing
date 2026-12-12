'use strict';
const $=s=>document.querySelector(s), all=s=>document.querySelectorAll(s)
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
const clamp=(n,lo,hi)=>Math.max(lo,Math.min(n,hi))
const media='/estrella/', film=$('#cinema'), player=$('video'), sharing=$('#sharing')
let portrait=false
function play(t,vertical){
 portrait=vertical
 $('#switch').textContent=vertical?'Ver horizontal':'Ver vertical'
 player.poster=media+(portrait?'arbol':'plaza')+'.webp'
 player.src=media+(portrait?'vertical':'pelicula')+'.mp4'
 if(!film.open)film.showModal()
 player.currentTime=t
 player.play().catch(()=>{})
}
all('[data-film]').forEach(a=>a.onclick=e=>{
 e.preventDefault()
 play(Number(a.dataset.at)||0,matchMedia('(orientation:portrait)').matches)
})
$('#switch').onclick=()=>play(player.currentTime,!portrait)
$('#close').onclick=()=>film.close()
film.onclose=()=>{player.pause();player.removeAttribute('src');player.load()}
const url=$('link[rel=canonical]').href
all('.share').forEach(el=>el.onclick=async()=>{
 player.pause()
 if(navigator.share){
  try{await navigator.share({title:'La primera estrella',text:'Que nada apague tu luz. Un vuelo por Salamanca ✨',url});return}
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
$('.compare input').oninput=e=>$('.compare').style.setProperty('--pct',e.target.value+'%')
if(!reduced){
 const appear=new IntersectionObserver(items=>items.forEach(item=>{
  if(item.isIntersecting){item.target.classList.remove('waiting');appear.unobserve(item.target)}
 }),{rootMargin:'0px 0px -3% 0px'})
 all('.reveal').forEach(el=>{el.classList.add('waiting');appear.observe(el)})
 for(let i=0;i<78;i++){
  const point=document.createElement('i')
  point.style.cssText='left:'+Math.random()*100+'%;top:'+Math.random()*100+'%;animation-delay:-'+Math.random()*18+'s;animation-duration:'+(3+Math.random()*7)+'s'
  $('#dust').append(point)
 }
}
const shots=[[0,'El Tormes'],[5,'Tras el arco'],[12,'Catedral Nueva'],[16,'La torre'],[21,'Patio de Escuelas'],[26,'Universidad'],[34,'Casa de las Conchas'],[41,'La Clerecía'],[48,'Sobre las torres'],[54,'Rúa Mayor'],[59,'Las guirnaldas'],[64,'El Corrillo'],[69,'Plaza Mayor'],[73,'El encendido'],[80,'Ayuntamiento'],[85,'Sobre los tejados'],[95,'La dedicatoria']]
let flight=[],current=-1,manual=false,raf=0
const chart=$('#seek'), section=$('#journey'), frame=$('#frame')
function scrub(time){
 time=clamp(time,0,95)
 let i=0
 while(i<shots.length-1 && time>=(shots[i][0]+shots[i+1][0])/2)i++
 if(i!==current){
  current=i
  const [,place]=shots[i]

  frame.alt=place+' en el vuelo de La primera estrella'
  $('#place').textContent=place
 }
 const index=Math.round(time*2)
 const next=media+'roll'+Math.floor(index/16)+'.webp'
 if(frame.getAttribute('src')!==next)frame.src=next
 frame.style.transform='translate('+(-25*(index%4))+'%,'+(-25*(Math.floor(index/4)%4))+'%)'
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
chart.oninput=()=>{manual=true;scrub(+chart.value)}
function update(){
 raf=0
 $('#progress').style.transform='scaleX('+scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)+')'
 const rect=section.getBoundingClientRect()
 if(!reduced && !manual && rect.top<innerHeight && rect.bottom>0){
  scrub(-95*rect.top/(rect.height-$('.sticky').offsetHeight))
 }
 if(!reduced&&scrollY<innerHeight*1.5)$('#scene').style.transform='translateY('+scrollY*.23+'px)'
}
function schedule(){if(!raf)raf=requestAnimationFrame(update)}
addEventListener('scroll',()=>{manual=false;schedule()},{passive:true})
addEventListener('resize',schedule);update()
const warm=new IntersectionObserver(entries=>{
 if(!entries.some(i=>i.isIntersecting))return
 warm.disconnect()
 for(let i=0;i<12;i++){const im=new Image();im.src=media+'roll'+i+'.webp'}
},{rootMargin:'450px'})
warm.observe(section)
// Perspective projection of samples taken from the production meshes.
function model(id,jewel){
 const canvas=$('#'+id),ctx=canvas.getContext('2d')
 let data,angle=0,tilt=0,down=null,pending=0
 function paint(){
  pending=0
  if(!data)return
  const w=canvas.width,h=canvas.height,scale=Math.min(w*.44,h*(jewel?.44:.7))
  ctx.clearRect(0,0,w,h)
  const c=Math.cos(angle),s=Math.sin(angle),ct=Math.cos(tilt),st=Math.sin(tilt)
  const stride=jewel?6:3,unit=jewel?1:1/15000
  ctx.globalCompositeOperation=jewel?'lighter':'source-over'
  ctx.fillStyle='#ffdfaa'
  for(let i=0;i<data.length;i+=stride){
   const x=data[i]*unit,y=data[i+1]*unit*(jewel?-1:1),z=data[i+2]*unit*(jewel?-1:1)
   const xx=c*x+s*z,zz=c*z-s*x,yy=y*ct-zz*st,depth=y*st+zz*ct
   const f=scale*4/(4+depth),px=w/2+xx*f,py=h/2+yy*f
   if(jewel){
    const r=Math.max(1,data[i+4]*f*.35)
    ctx.fillStyle=data[i+3]===9?'#bce3ff':data[i+3]===10?'#ffdeac':'#ffaf44'
    for(const n of [4,1.9,1]){
     ctx.globalAlpha=Math.min(1,(data[i+5]+.34)/(n*n))
     ctx.beginPath();ctx.arc(px,py,n*r,0,Math.PI*2);ctx.fill()
    }
   }else{
    ctx.globalAlpha=clamp(.65-depth*1.2,.22,.98)
    const r=Math.max(1,w/670)
    ctx.fillRect(px,py,r,r)
   }
  }
  ctx.globalAlpha=1
 }
 function queue(){if(!pending)pending=requestAnimationFrame(paint)}
 const observer=new IntersectionObserver(entries=>{
  if(!entries.some(i=>i.isIntersecting))return
  observer.disconnect()
  fetch(media+(jewel?'boton':'relieve')+'.bin').then(r=>r.arrayBuffer()).then(buf=>{
   data=jewel?new Float32Array(buf):new Int16Array(buf)
   canvas.style.background='none'
   const resize=new ResizeObserver(()=>{
    const ratio=Math.min(2,devicePixelRatio)
    canvas.width=Math.round(canvas.clientWidth*ratio);canvas.height=Math.round(canvas.clientHeight*ratio);queue()
   });resize.observe(canvas)
  })
 },{rootMargin:'300px'})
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
 const svg=$('#map')
 function layout(){
 const small=innerWidth<620,w=small?320:960,h=small?894:304
 svg.setAttribute('viewBox','0 0 '+w+' '+h)
 let html=''
 ;[[0,15,'01    El paso del puente'],[29,48,'02    El giro en la Clerecía'],[63,83,'03    La vuelta al árbol']].forEach(([a,b,label],i)=>{
  const x=small?0:i*320,y=small?i*298:0
  const lines=[cam,star].map(arr=>arr.slice(a*5,b*5+1))
  const points=lines.flat(),xs=points.map(p=>p[0]),ys=points.map(p=>p[1])
  const mx=(Math.max(...xs)+Math.min(...xs))/2,my=(Math.max(...ys)+Math.min(...ys))/2
  const f=Math.min(244/(Math.max(...xs)-Math.min(...xs)),187/(Math.max(...ys)-Math.min(...ys)))
  function point(p){return [160+(p[0]-mx)*f,134-(p[1]-my)*f]}
  html+='<g transform="translate('+x+' '+y+')"><rect x="6" y="12" width="308" height="240" fill="none" stroke="#847156" stroke-opacity=".45"/>'
  lines.forEach((line,j)=>{
   const coords=line.map(point),color=j?'#b34c1b':'#163757'
   const first=coords[0],last=coords.at(-1)
   html+='<g stroke="'+color+'" stroke-width="2" fill="none"><path class="draw" pathLength="1" d="M'+coords.map(a=>a.map(v=>v.toFixed(2)).join(' ')).join(' L')+'"/><circle fill="'+color+'" cx="'+first[0]+'" cy="'+first[1]+'" r="3"/><circle cx="'+last[0]+'" cy="'+last[1]+'" r="5"/></g>'
  })
  html+='<text x="15" y="280" font-family="News,Georgia" font-size="19" fill="#192c40">'+label+'</text></g>'
 })
 svg.innerHTML=html
 }
 layout()
 let small=innerWidth<620
 addEventListener('resize',()=>{if(small!==(innerWidth<620)){small=!small;layout()}})
 const watcher=new IntersectionObserver(([entry])=>{if(entry.isIntersecting){svg.classList.add('visible');watcher.disconnect()}})
 watcher.observe(svg)
}
