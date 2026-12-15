(()=>{
const box=document.querySelector('#catalogue'),q=s=>box.querySelector(s)
const homes=[
['Golden Stone','Andijon',3,78,8,620,[7,0,2,3,4],'Keng mehmonxona va ikkita alohida yotoqxona.'],
['Tepa bozor','Asaka',2,53,4,338,[1,0,2,4],'Yashil divanli mehmonxona va alohida yotoqxona.'],
['Dalvarzin','Andijon',1,32,2,198,[6,2,4],'Oshxona va uxlash joyi bitta ochiq studiyada.'],
['San’at ko‘chasi','Andijon',3,72,6,496,[3,1,0,2,4],'Bolalar xonasida ikkita alohida karavot bor.'],
['Eski shahar','Andijon',2,58,5,394,[0,8,2,4],'Yotoqxona va oilaviy dam olish uchun mehmonxona.'],
['Tepa bozor','Asaka',3,68,3,428,[5,1,0,2,4],'Alohida ish xonasi va javon yonida yozuv stoli.'],
['Golden Stone','Andijon',1,41,7,314,[2,6,4],'Bar stolli oshxona va ixcham yashash maydoni.'],
['Yangi mashina bozori','Andijon',2,54,3,359,[8,0,2,4],'Televizor uchun tumba, charm kreslo va alohida yotoqxona.'],
['Tepa bozor','Asaka',1,36,2,225,[6,4,2],'Yog‘och to‘siq bilan ajratilgan yotoq joyi.']]
const rooms=['Yotoqxona · karavot va tumba','Mehmonxona · divan va stol','Oshxona · plita va bar stoli','Bolalar xonasi · ikkita karavot','Hammom · dush va ko‘zgu','Ish xonasi · stol va javon','Studiya · karavot va yog‘och to‘siq','Mehmonxona · burchakli divan','Dam olish joyi · kreslo va televizor']
const photo=n=>'images/room'+n+'.jpg'
let filters=['','','',''],lastY=0,dispose=()=>{}
const head=back=>'<header>'+(back?'<button data-back>← Katalog</button>':'<b>YAQEEN</b>')+'<button data-exit>Yopish　×</button></header>'
function list(){
dispose();box.innerHTML=head(false)+'<div class="wrap"><h2>Xonadonlar katalogi</h2><p>Andijon va Asaka · Jihozlangan uylar va interaktiv 3D rejalar</p><p class="notice">Demo katalog. Narxlar, raqamlar va xonadon tavsiflari to‘qima. Rasmlar va 3D rejalar namunaviy.</p><div class="filters">'+[['Barcha shaharlar','Andijon','Asaka'],['Xonalar soni','1 xonali','2 xonali','3 xonali'],['Barcha narxlar','300 mln gacha','400 mln gacha','500 mln gacha'],['Saralash','Avval arzonlari','Avval qimmatlari','Avval kattalari']].map((opts,i)=>'<select aria-label="'+opts[0]+'">'+opts.map((s,j)=>'<option value="'+(j||'')+'" '+(+filters[i]===j?'selected':'')+'>'+s+'</option>').join('')+'</select>').join('')+'<button data-reset>Tozalash</button></div><p id="found"></p><div class="grid"></div></div>'
box.querySelectorAll('select').forEach((s,i)=>s.onchange=()=>{filters[i]=s.value;results()});results();box.scrollTop=lastY
}
function results(){
const [city,num,max,order]=filters.map(Number),items=homes.map((_,i)=>i).filter(i=>{const h=homes[i];return (!city||h[1]===['','Andijon','Asaka'][city])&&(!num||h[2]===num)&&(!max||h[5]<=200+max*100)})
if(order)items.sort((i,j)=>order===3?homes[j][3]-homes[i][3]:(homes[i][5]-homes[j][5])*(order===1?1:-1))
q('#found').textContent=items.length?items.length+' ta xonadon':'Bu shartlarga mos uy topilmadi. Filtrlarni o‘zgartirib ko‘ring.'
q('.grid').innerHTML=items.map(i=>{const [name,c,n,m,f,p,imgs]=homes[i];return '<button class="house" data-house="'+i+'"><span class="frame"><img src="'+photo(imgs[0])+'" alt=""></span><span class="badge">3D xona　↗</span><span class="copy"><b>'+name+' · '+m+' m²</b><span>'+c+'　/　'+n+' xona　/　'+f+'-qavat</span><em>'+p+' mln so‘m</em></span></button>'}).join('')
}
function detail(i){
lastY=box.scrollTop
const [name,c,n,m,f,p,imgs,description]=homes[i]
box.innerHTML=head(true)+'<div class="wrap inside"><div><div class="stage"></div><div class="controls"><button data-mode="image">Rasmlar</button><button data-mode="model">◈ 3D xona</button><button data-mode="plan">Uy rejasi</button></div><div id="tools"></div></div><div class="panel"><p>'+c+'　/　Demo № '+(101+i)+'</p><h2>'+name+'</h2><p>'+description+'</p><div class="price">'+p+' mln so‘m</div>'+[['Xonalar',n],['Maydon',m+' m²'],['Qavat',f],['1 m² narxi',(p/m).toFixed(2)+' mln so‘m']].map(([k,v])=>'<div class="fact">'+k+'<b>'+v+'</b></div>').join('')+'<h3>Jihozlar</h3>'+imgs.map(j=>rooms[j].split(' · ')[1]).join(', ')+'<p class="notice">Demo raqam　+998 00 000 00 0'+(i+1)+'<br>Bu uy, narx va telefon raqami namuna uchun berilgan. 3D reja taxminiy.</p></div></div>'
box.scrollTop=0
let current=0
function mode(view){
dispose();dispose=()=>{}
box.querySelectorAll('[data-mode]').forEach(b=>b.classList.toggle('chosen',b.dataset.mode===view))

const plan=view==='plan',j=imgs[current]
q('.stage').classList.toggle('roomshot',!plan)
const strip='<div class="controls">'+imgs.map((r,k)=>'<button class="thumb '+(k===current?'chosen':'')+'" data-pic="'+k+'"><img src="'+photo(r)+'" alt="'+rooms[r]+'"></button>').join('')+'</div><p>'+rooms[j]+' · '+(current+1)+' / '+imgs.length+'</p>'
if(view==='image'){
 q('.stage').innerHTML='<img alt="'+rooms[j]+'" src="'+photo(j)+'">'
 q('#tools').innerHTML=strip
}else{
 q('.stage').innerHTML='<canvas aria-label="'+(plan?'3D uy rejasi':rooms[j])+'"></canvas>'
 q('#tools').innerHTML='<div class="controls rotation"><button aria-label="Chapga" data-view="left">↶</button><button aria-label="O‘ngga" data-view="right">↷</button><button aria-label="Yaqinlashtirish" data-view="plus">+</button><button aria-label="Uzoqlashtirish" data-view="minus">−</button>'+(plan?'<button data-view="top">Yuqoridan</button>':'')+'<button data-view="reset">Tiklash</button></div><p>'+(plan?'Rejani aylantirish uchun suring.':'Atrofga qarash uchun suring. Pastdan xonani tanlang.')+'</p>'+(plan?'':strip)
 dispose=modelView(q('canvas'),n,m,i,plan?null:j)
}
box.querySelectorAll('[data-pic]').forEach(b=>b.onclick=()=>{current=+b.dataset.pic;mode(view)})
}
box.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>mode(b.dataset.mode));mode('image')
}
box.addEventListener('click',e=>{e.stopPropagation();const b=e.target.closest('button');if(!b)return;const d=b.dataset;if('exit'in d)box.close();if('back'in d)list();if('reset'in d){filters=['','','',''];lastY=0;list()}if('house'in d)detail(+d.house)})
box.onclose=()=>{dispose();dispose=()=>{}}
window.openHomes=()=>{lastY=0;box.showModal();list()}
function modelView(canvas,n,area,id,room=null){
 const T=THREE,plan=room===null,scene=new T.Scene()
 const controls=q('#tools')
 const fallback=()=>{
   const img=new Image()
   img.src=plan?['images/apt0-plan.jpg','images/apt1-plan.jpg','images/apt2-plan.jpg','images/apt3-plan.jpg','images/apt4-plan.jpg','images/apt5-plan.jpg','images/apt6-plan.jpg','images/apt7-plan.jpg','images/apt8-plan.jpg'][id]:photo(room)
   img.alt=plan?'Uy rejasining renderi':rooms[room]
   img.style.objectFit='contain'
   canvas.replaceWith(img)
   controls.querySelector('.rotation').remove()
   controls.querySelector('p').textContent='WebGL ishlamayapti. Statik ko‘rinish ochildi.'
   return ()=>{}
 }
 let renderer
 try{renderer=new T.WebGLRenderer({canvas,antialias:true})}catch{return fallback()}
 renderer.setClearColor(0xeeeae3)
 renderer.setPixelRatio(Math.min(1.7,devicePixelRatio))
 renderer.shadowMap.enabled=true
 renderer.shadowMap.type=T.PCFSoftShadowMap
 renderer.shadowMap.autoUpdate=false
 let dead=false,frame=0,drag=null,angle=0,tilt=0,zoom=1
 const manager=new T.LoadingManager()
 const loader=new T.TextureLoader(manager)
 canvas.style.opacity='0'
 canvas.style.transition='opacity .22s'
 const pending=document.createElement('span')
 pending.textContent='3D model yuklanmoqda…'
 pending.style.cssText='position:absolute;inset:0;display:grid;place-items:center;color:#665849;pointer-events:none'
 canvas.parentNode.append(pending)
 manager.onLoad=()=>{if(dead)return;pending.remove();invalidate();canvas.style.opacity='1'}
 const maps=['images/mat0.jpg','images/mat1.jpg','images/mat2.jpg','images/mat3.jpg','images/mat4.jpg'].map(url=>{
   const tex=loader.load(url)
   tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());return tex
 })
 const {group,views,w,d}=buildHome(id,n,area,plan,maps)
 scene.add(group)
 const sun=new T.DirectionalLight(0xffe1b6,plan?2.13:1.86)
 sun.position.set(-4,10,5)
 sun.castShadow=true
 Object.assign(sun.shadow.camera,{left:-8,right:8,top:8,bottom:-8,near:.1,far:30})
 sun.shadow.camera.updateProjectionMatrix()
 sun.shadow.mapSize.set(2048,2048)
 sun.shadow.bias=-.00018;sun.shadow.normalBias=.012
 scene.add(sun,new T.HemisphereLight(0xfff5e7,0xe4c8b0,plan?1.87:2.17))
 const camera=plan?new T.OrthographicCamera(-7,7,7,-7,.01,80):new T.PerspectiveCamera(55,1,.035,40)
 let yaw=0,pitch=0
 if(!plan){
   const [x,y,z,a,h,b,fov]=views[room]
   camera.position.set(x,y,z);camera.fov=fov
   yaw=Math.atan2(x-a,z-b);pitch=Math.atan2(h-y,Math.hypot(a-x,b-z))
   const light=new T.PointLight(0xffe6c8,5.5,6)
   light.position.set((x+a)/2,2.45,(z+b)/2);scene.add(light)
   for(const obj of group.children){
     if(obj.position.y>2.75||obj.material.userData.tex===4)obj.castShadow=false
     if(obj.material.userData.tex===4){obj.material.emissiveMap=maps[4];obj.material.emissive.set(0xbebebe)}
   }
 }
 // Soft floor contact shadows under furniture supplement directional light.
 const pad=document.createElement('canvas');pad.width=pad.height=96
 const ctx=pad.getContext('2d'),gradient=ctx.createRadialGradient(48,48,0,48,48,48)
 gradient.addColorStop(0,'rgba(38,18,6,.46)');gradient.addColorStop(.57,'rgba(38,18,6,.25)');gradient.addColorStop(1,'rgba(38,18,6,0)')
 ctx.fillStyle=gradient;ctx.fillRect(0,0,96,96)
 const shadowTex=new T.CanvasTexture(pad),shadowMat=new T.MeshBasicMaterial({map:shadowTex,transparent:true,depthWrite:false})
 for(const obj of [...group.children]){
   const bounds=new T.Box3().setFromObject(obj),size=bounds.getSize(new T.Vector3())
   if(bounds.min.y<.005||bounds.min.y>.34||size.x*size.z<.12||size.y<.09)continue
   const shade=new T.Mesh(new T.PlaneGeometry(size.x*1.48+.16,size.z*1.48+.16),shadowMat)
   shade.rotation.x=-Math.PI/2;shade.position.set(obj.position.x,.024,obj.position.z);group.add(shade)
 }
 renderer.shadowMap.needsUpdate=true
 function draw(){
   frame=0
   const W=canvas.clientWidth,H=canvas.clientHeight
   if(!W||!H||dead)return
   if(canvas.width!==Math.floor(W*renderer.getPixelRatio())||canvas.height!==Math.floor(H*renderer.getPixelRatio()))renderer.setSize(W,H,false)
   if(plan){
     const span=Math.hypot(w,d)*.54*Math.max(1,H/W)/zoom,az=.54+angle,el=Math.max(.3,Math.min(1.5707,1.01+tilt))
     camera.left=-span*W/H;camera.right=-camera.left;camera.top=span;camera.bottom=-span
     camera.position.set(22*Math.cos(el)*Math.sin(az),22*Math.sin(el),22*Math.cos(el)*Math.cos(az))
     camera.lookAt(0,.3,0)
   }else{
     camera.aspect=W/H;camera.zoom=zoom
     camera.rotation.set(Math.max(-1.42,Math.min(1.42,pitch+tilt)),yaw+angle,0,'YXZ')
   }
   camera.updateProjectionMatrix();renderer.render(scene,camera)
 }
 function invalidate(){if(!dead&&!frame)frame=requestAnimationFrame(draw)}
 canvas.onpointerdown=e=>{drag=[e.clientX,e.clientY];canvas.setPointerCapture(e.pointerId)}
 canvas.onpointermove=e=>{
   if(!drag)return
   angle+=(e.clientX-drag[0])*(plan?-.009:.005)
   tilt=Math.min(plan?.561:1.45,Math.max(plan?-.71:-1.4,tilt+(e.clientY-drag[1])*.006))
   drag=[e.clientX,e.clientY];invalidate()
 }
 canvas.onpointerup=canvas.onpointercancel=()=>drag=null
 controls.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>{
   switch(b.dataset.view){
     case 'left':angle+=plan?-.4:.27;break
     case 'right':angle+=plan?.4:-.27;break
     case 'top':angle=-.54;tilt=.56;break
     case 'reset':angle=tilt=0;zoom=1;break
     case 'plus':zoom=Math.min(2.4,zoom*1.2);break
     case 'minus':zoom=Math.max(.7,zoom/1.2)
   }
   invalidate()
 })
 const obs=new ResizeObserver(invalidate);obs.observe(canvas);invalidate()
 return ()=>{
   dead=true;cancelAnimationFrame(frame);obs.disconnect()
   const materials=new Set()
   for(const o of group.children){o.geometry.dispose();materials.add(o.material)}
   for(const mat of materials)mat.dispose()
   for(const tex of [...maps,shadowTex])tex.dispose()
   sun.shadow.dispose();renderer.dispose();renderer.forceContextLoss()
 }
}
})()
if(location.hash==='#katalog')window.openHomes()
