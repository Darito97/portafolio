const $=s=>document.querySelector(s)
const en=document.documentElement.lang==='en',t=(a,b)=>en?b:a
let prefs={},filter=0
try{localStorage.setItem('portfolio','1');prefs=localStorage}catch{}
const form=$('#contact form')
function theme(light){
 document.body.classList.toggle('light',light)
 const symbol=light
  ? '<path d="M20.8 13.7A9 9 0 0 1 10.3 3.2 9 9 0 1 0 20.8 13.7Z"/>'
  : '<circle cx="12" cy="12" r="4.4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>'
 $('#theme').innerHTML='<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+symbol+'</svg>'
 $('#theme').ariaLabel=light?t('Modo oscuro','Dark mode'):t('Modo claro','Light mode')
}
theme(prefs.theme==='light')
$('#theme').onclick=()=>{let light=!document.body.classList.contains('light');theme(light);prefs.theme=light?'light':'dark'}
$('#menu').ariaLabel=t('Menú','Menu')
$('#lang').onclick=()=>{
 prefs.lang=en?'es':'en'
 try{sessionStorage.draft=JSON.stringify(Object.fromEntries(new FormData(form)))}catch{}
}
try{
 const values=JSON.parse(sessionStorage.draft||'{}')
 for(const key of ['n','e','m'])form.elements[key].value=values[key]||''
 sessionStorage.removeItem('draft')
}catch{}
if(location.pathname==='/'&&prefs.lang==='en')location.replace('en.html'+location.hash)
document.querySelectorAll('[data-i]').forEach(btn=>btn.onclick=()=>$('#d'+btn.dataset.i).showModal())
$('#copy').onclick=async()=>{
 const address=$('#address')
 try{await navigator.clipboard.writeText(address.textContent);$('#copy span').textContent=t('Copiado','Copied')}
 catch{window.getSelection().selectAllChildren(address);$('#copy span').textContent=t('Copiar manualmente','Copy manually')}
 setTimeout(()=>$('#copy span').textContent=t('Copiar','Copy'),2000)
}
form.onsubmit=e=>{
 e.preventDefault()
 const draft=Object.fromEntries(new FormData(form))
 location.href='mailto:'+$('#address').textContent+'?subject='+encodeURIComponent('Portfolio · '+draft.n)+'&body='+encodeURIComponent(draft.m+'\n\n'+draft.e)
}
$('#menu').onclick=()=>$('#menu').ariaExpanded=String($('nav').classList.toggle('open'))
$('nav').onclick=()=>{$('nav').classList.remove('open');$('#menu').ariaExpanded='false'}
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const cards=[...document.querySelectorAll('article')]
const filters=[...document.querySelectorAll('[data-cat]')]
function selectCategory(id,animate=true){
 filter=id
 filters.forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.cat)===id))
 let n=0
 for(const card of cards){
  card.hidden=!!id && Number(card.dataset.type)!==id
  if(!card.hidden&&animate&&!reduced.matches){
   card.getAnimations().forEach(a=>a.cancel())
   card.animate([{opacity:0,transform:'translateY(15px) scale(.98)'},{opacity:1,transform:'none'}],{duration:310,delay:n++*38,easing:'ease-out',fill:'backwards'})
  }
 }
}
filters.forEach(b=>b.onclick=()=>selectCategory(+b.dataset.cat))
selectCategory(0,false)

const softStart=catalog.length
for(const [es,english,items] of softGroups){
 catalog.push([es,english,items.map(([a,b,c,d])=>[t(a,b),c,d,t(b,a)])])
}
const lookup=$('#lookup'),query=$('#query'),list=catalog.flatMap(g=>g[2])
const normalize=s=>s.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[ ./-]/g,'')
function results(){
 $('#results').scrollTop=0
 const q=normalize(query.value)
 const exact=list.find(item=>normalize(item[0])===q||q&&item[3]&&normalize(item[3])===q)
 const hits=exact?[exact]:list.filter(([name,,,alias])=>!q||normalize(name).includes(q)||(alias&&normalize(alias).includes(q)))
 const title=!q?t('Explora mis habilidades','Explore my skills'):hits.length?t('Habilidades encontradas','Matching skills'):t('No aparece en mi lista. Lo puedo aprender rápido sin problema.','It’s not on my list yet. I can learn it quickly, no problem.')
 $('#results').innerHTML='<p>'+title+'</p>'+hits.map(item=>'<div><strong>'+item[0]+'</strong><p>'+item[en?2:1]+'</p></div>').join('')
}
function search(value=''){
 query.value=value
 results()
 lookup.showModal()
 query.select()
}
query.oninput=results
$('#search').onclick=()=>search()
const rails=[]
catalog.forEach((g,i)=>{
 if(i===softStart){
  const heading=document.createElement('h3')
  heading.className='softTitle'
  heading.textContent=t('Habilidades blandas','Soft skills')
  $('#lanes').append(heading)
 }
 const name=g[+en], lane=document.createElement('div')
 lane.className='lane'
 const items=g[2].map(item=>'<button>'+item[0]+'</button>').join('')
 lane.innerHTML='<div class="railLabel"><strong>'+name+'</strong></div><div class="clip"><div class="track"><div>'+items.repeat(3)+'</div><div>'+items.repeat(3)+'</div></div></div>'
 $('#lanes').append(lane)
 const clip=lane.querySelector('.clip'),track=clip.firstChild
 let width=0,x=0,resumeAt=0,direction=i%2?1:-1,drag=null,blockClick=false,hover=false,keyFocus=false
 function draw(){
  if(!width)return
  x=((x%width)-width)%width
  track.style.transform='translate3d('+x+'px,0,0)'
 }
 new ResizeObserver(()=>{width=track.firstChild.getBoundingClientRect().width;draw()}).observe(track.firstChild)
 track.querySelectorAll('button').forEach((b,k)=>{
  if(k>=g[2].length){b.tabIndex=-1;b.setAttribute('aria-hidden','true')}
  b.onclick=e=>{if(!blockClick||!e.detail)search(b.textContent)}
  b.onfocus=()=>{
   if(!b.matches(':focus-visible'))return
   keyFocus=true
   clip.scrollLeft=0
   x=clip.clientWidth/2-b.offsetLeft-b.offsetWidth/2
   draw()
  }
  b.onblur=()=>{keyFocus=false}
 })
 clip.onpointerenter=e=>{hover=e.pointerType==='mouse'}
 clip.onpointerleave=()=>{if(hover)resumeAt=performance.now()+3000;hover=false}
 clip.onpointerdown=e=>{
  if(e.button!==0||drag)return
  resumeAt=Infinity
  e.target.setPointerCapture(e.pointerId)
  blockClick=false
  drag={start:e.timeStamp,id:e.pointerId,x:e.clientX,y:e.clientY}
 }
 clip.onpointermove=e=>{
  if(!drag||drag.id!==e.pointerId)return
  const dx=e.clientX-drag.x
  if(!blockClick){
   if(Math.abs(dx)<6||Math.abs(dx)<Math.abs(e.clientY-drag.y))return
   blockClick=true
   clip.classList.add('dragging')
  }
  if(dx)direction=Math.sign(dx)
  x+=dx
  drag.x=e.clientX
  draw()
 }
 function end(e){
  if(!drag||drag.id!==e.pointerId)return
  if(e.timeStamp-drag.start>=350||e.type!=='pointerup')blockClick=true
  resumeAt=performance.now()+3000
  drag=null
  clip.classList.remove('dragging')
 }
 clip.onpointerup=clip.onpointercancel=clip.onlostpointercapture=end
 rails.push({step(dt){
  if(performance.now()<resumeAt||drag||reduced.matches||hover||keyFocus||lookup.open||!width)return

  x+=direction*width/(44000+i*3000)*dt
  draw()
 }})
})

let previous=0,frame=0
function advance(now){
 const dt=Math.min(40,now-previous)
 previous=now
 rails.forEach(rail=>rail.step(dt))
 frame=requestAnimationFrame(advance)
}
new IntersectionObserver(([entry])=>{
 cancelAnimationFrame(frame)
 if(entry.isIntersecting)frame=requestAnimationFrame(advance)
}).observe($('#lanes'))
const views=[
 [['Finanzas','Finances','Balance','Nómina','Despensa'],['Tareas','Tasks','Dashboard','API','QA'],['Actividad','Activity','React Native','UI','Backend']],
 [['Mesas','Tables','01','02','03'],['Comanda','Order','2 × Tacos','1 × Café','1 × Agua'],['Cuenta','Bill','Subtotal','IVA','Total']],
 [['Cotizaciones','Quotes','Web','Android','API'],['Importar','Import','Excel','CSV','JSON'],['Reporte','Report','Q1','Q2','Q3']],
 [['Directorio','Directory','Café','Pizza','Tacos'],['Menú','Menu','Cappuccino','Espresso','Latte'],['Contacto','Contact','Telchac','WhatsApp','09:00 – 18:00']],
 [['Tablero','Board','Backlog','Sprint','QA'],['Temporizador','Timer','01:24:36','UI','API'],['Registro','Log','09:00','12:00','15:00']],
 [['Catálogo','Catalog','Telchac','Mérida','Conkal'],['Filtros','Filters','2+','90 m²','MXN'],['Ficha','Listing','Telchac','160 m²','WhatsApp']]
]
const urls=['https://meeew-landing.vercel.app/',null,'https://nebula-cotizador-demo.vercel.app/','https://sabores-de-telchac.vercel.app/']
function graphic(id,v){
 const data=views[id][v],title=data[+en]
 const labels=data.slice(2).map(x=>en?({'Nómina':'Payroll','Despensa':'Groceries','1 × Agua':'1 × Water','IVA':'Tax'}[x]||x):x)
 const accent='#ff985c'
 let chart=v===0?Array.from({length:7},(_,i)=>'<rect x="'+(46+25*i)+'" y="'+(197-[36,72,51,98,64,118,93][(i+id)%7])+'" width="16" height="'+[36,72,51,98,64,118,93][(i+id)%7]+'" rx="5" fill="'+accent+'" opacity="'+(.38+i*.1)+'"/>').join(''):v===1?'<circle cx="126" cy="138" r="60" stroke="#37383c" fill="none" stroke-width="15"/><circle cx="126" cy="138" r="60" stroke="'+accent+'" fill="none" stroke-width="15" stroke-dasharray="264 400" transform="rotate(-90 126 138)"/><text x="126" y="146" font-size="21" text-anchor="middle">'+(id===4?'01:24':'70%')+'</text>':'<path d="M41 193L74 154 99 161 137 99 169 118 209 81" stroke="'+accent+'" stroke-width="6" fill="none" stroke-linejoin="round"/>'
 const grid=(cols,n,active)=>Array.from({length:n},(_,k)=>{
  const x=39+k%cols*(177/cols),y=74+Math.floor(k/cols)*42
  return `<rect x="${x}" y="${y}" width="${177/cols-6}" height="34" rx="7" fill="${active.includes(k)?'#a53f13':'#424349'}"/><text x="${x+9}" y="${y+22}" font-size="13">${String(k+1).padStart(2,'0')}</text>`
 }).join('')
 const lines=[0,1,2].map(k=>`<circle cx="54" cy="${99+40*k}" r="9" fill="none" stroke="#ff985c" stroke-width="2"/><path d="M78 ${99+40*k}h${111-18*k}" stroke="#bababe" stroke-width="7" stroke-linecap="round"/>`).join('')
 const home='<g stroke="#ffa16c" stroke-width="5" stroke-linejoin="round" fill="none"><path d="M47 132l79-49 79 49M63 122v68h126v-68M106 190v-51h40v51"/></g>'
 const receipt='<path d="M71 78H181V199L166 190 152 199 138 190 124 199 110 190 96 199 82 190 71 199Z" fill="#eee"/><path d="M88 100H162M88 122H148M88 144H155M88 166H128" stroke="#ae431b" stroke-width="7"/>'
 const food='<circle cx="127" cy="140" r="61" stroke="#ffa16c" fill="none" stroke-width="4"/><circle cx="127" cy="140" r="44" fill="#55382c"/><path d="M43 82v116m-8-116v38h16V82m153 116V82q-23 22-10 66h10" stroke="#ffa16c" stroke-width="5" fill="none"/>'
 const pin='<path d="M126 202Q35 80 126 80Q217 80 126 202Z" fill="#ff995e"/><circle cx="126" cy="119" r="19" fill="#232427"/>'
 const sliders=[0,1,2].map(k=>`<path d="M52 ${98+k*42}h147" stroke="#9f9fa5" stroke-width="4"/><circle cx="${[82,156,115][k]}" cy="${98+k*42}" r="11" fill="#ff995e"/>`).join('')
 chart=[[chart,lines,chart],[grid(4,12,[1,3,6,7,10]),lines,receipt],[receipt,grid(3,9,[0,1,2]),chart],[pin,food,lines],[grid(3,9,[0,3,4,7]),chart,lines],[home,sliders,pin]][id][v]
 return `<svg viewBox="0 0 480 250" role="img" aria-label="${title}" fill="#fafafa" font-family="system-ui"><rect width="480" height="250" rx="18" fill="#161719"/><text x="28" y="41" font-size="21" font-weight="600">${title}</text><text x="410" y="40" fill="${accent}">0${v+1}</text><rect x="25" y="58" width="205" height="164" rx="13" fill="#232427"/>${chart}${labels.map((s,i)=>`<rect x="246" y="${58+i*57}" width="208" height="49" rx="10" fill="#27282a"/><circle cx="267" cy="${83+i*57}" r="4" fill="${accent}"/><text x="282" y="${89+i*57}" font-size="17">${s}</text>`).join('')}</svg>`
}
views.forEach((set,id)=>{
 const dlg=$('#d'+id),gallery=document.createElement('div')
 gallery.className='gallery'
 gallery.innerHTML='<div class="slides">'+set.map((_,v)=>graphic(id,v)).join('')+'</div><div class="controls"><button aria-label="'+t('Anterior','Previous')+'">‹</button><span aria-live="polite"></span><button aria-label="'+t('Siguiente','Next')+'">›</button></div>'
 dlg.querySelector('h3').after(gallery)
 const thumbs=document.createElement('div')
 thumbs.className='thumbs'
 thumbs.innerHTML=set.map((item,v)=>'<button aria-label="'+item[+en]+'">'+graphic(id,v)+'</button>').join('')
 gallery.append(thumbs)
 Array.from(thumbs.children).forEach((button,v)=>button.onclick=()=>show(v))
 const slides=gallery.querySelector('.slides'),buttons=gallery.querySelectorAll('button')
 let current=0,start=null
 function show(n){
  current=(n+3)%3
  Array.from(thumbs.children).forEach((button,v)=>button.setAttribute("aria-pressed",current===v))
  slides.style.setProperty('--offset',-current*100+'%')
  gallery.querySelector('span').textContent=t('Ilustración ','Illustration ')+(current+1)+' / 3'
 }
 buttons[0].onclick=()=>show(current-1)
 buttons[1].onclick=()=>show(current+1)
 dlg.onkeydown=e=>{if(e.key==='ArrowRight')show(current+1);if(e.key==='ArrowLeft')show(current-1)}
 slides.onpointerdown=e=>{start=e.clientX;slides.setPointerCapture(e.pointerId)}
 slides.onpointerup=e=>{if(start!==null&&Math.abs(start-e.clientX)>25)show(current+Math.sign(start-e.clientX));start=null}
 slides.onpointercancel=()=>start=null
 show(0)
 const link=document.createElement('a')
 link.className='btn primary visit'
 link.href=urls[id]||'#preview-'+id
 link.textContent=urls[id]?t('Visitar proyecto','Visit project'):t('Ver galería ampliada','View full gallery')
 if(urls[id]){link.target='_blank';link.rel='noopener'}
 else link.onclick=e=>{e.preventDefault();dlg.classList.toggle('wide');link.textContent=dlg.classList.contains('wide')?t('Reducir galería','Reduce gallery'):t('Ver galería ampliada','View full gallery')}
 dlg.append(link)
})

document.querySelectorAll('.milestone button').forEach(button=>{
 const dialog=document.getElementById(button.getAttribute('aria-controls'))
 button.onclick=()=>{dialog.showModal();dialog.scrollTop=0}
 dialog.onclick=event=>{
  if(event.target!==dialog)return
  const box=dialog.getBoundingClientRect()
  if(event.clientX<box.left||event.clientX>box.right||event.clientY<box.top||event.clientY>box.bottom)dismissDialog(dialog)
 }
})

function dismissDialog(dialog){
 if(!dialog.open || dialog.classList.contains('closing'))return
 if(reduced.matches){dialog.close();return}
 dialog.classList.add('closing')
 const finish=()=>{
  dialog.classList.remove('closing')
  if(dialog.open)dialog.close()
 }
 const exit=dialog.getAnimations().find(a=>a.animationName==='dialogOut')
 if(exit)exit.finished.then(finish,finish)
 else finish()
}
document.querySelectorAll('dialog').forEach(dialog=>{
 const dismiss=e=>{e.preventDefault();dismissDialog(dialog)}
 dialog.addEventListener('cancel',dismiss)
 dialog.querySelector('form[method="dialog"]').addEventListener('submit',dismiss)
})
