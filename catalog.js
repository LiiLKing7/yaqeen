(()=>{
const box=document.querySelector('#catalogue'),q=s=>box.querySelector(s)
const homes=[
['Golden Stone','Andijon',3,78,8,620,[7,0,2,3,4],'Keng mehmonxona va ikkita alohida yotoqxona.'],
['Tepa bozor','Asaka',2,53,4,338,[1,0,2,4,8],'Yashil divanli mehmonxona va alohida yotoqxona.'],
['Dalvarzin','Andijon',1,32,2,198,[6,2,4],'Oshxona va uxlash joyi bitta ochiq studiyada.'],
['San’at ko‘chasi','Andijon',3,72,6,496,[3,1,0,2,4],'Bolalar xonasida ikkita alohida karavot bor.'],
['Eski shahar','Andijon',2,58,5,394,[0,8,2,4],'Yotoqxona va oilaviy dam olish uchun mehmonxona.'],
['Tepa bozor','Asaka',3,68,3,428,[5,1,0,2,4],'Alohida ish xonasi va deraza yonida yozuv stoli.'],
['Golden Stone','Andijon',1,41,7,314,[2,6,4],'Bar stolli oshxona va ixcham yashash maydoni.'],
['Yangi mashina bozori','Andijon',2,54,3,359,[8,0,2,4],'Televizor uchun tumba, charm kreslo va alohida yotoqxona.'],
['Tepa bozor','Asaka',1,36,2,225,[6,4,2],'Yog‘och to‘siq bilan ajratilgan yotoq joyi.']]
const rooms=['Yotoqxona · karavot va tumba','Mehmonxona · divan va stol','Oshxona · pech va bar stoli','Bolalar xonasi · ikkita karavot','Hammom · dush va ko‘zgu','Ish xonasi · stol va javon','Studiya · karavot va oshxona','Mehmonxona · burchakli divan','Dam olish joyi · kreslo va televizor']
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
q('.stage').classList.toggle('roomshot',view!=='plan');if(view==='plan'){q('.stage').innerHTML='<canvas aria-label="Xonadonning aylantiriladigan 3D modeli"></canvas>';q('#tools').innerHTML='<div class="controls"><button data-view="left">↶</button><button data-view="right">↷</button><button data-view="plus">+</button><button data-view="minus">−</button><button data-view="top">Yuqoridan</button><button data-view="reset">Tiklash</button></div><p>Modelni aylantirish uchun barmoq yoki sichqoncha bilan suring.</p>';dispose=modelView(q('canvas'),n,m,i);return}
q('.stage').innerHTML='<img alt="'+rooms[imgs[current]]+'" src="'+photo(imgs[current])+'">'
q('#tools').innerHTML='<div class="controls">'+imgs.map((j,k)=>'<button class="thumb '+(k===current?'chosen':'')+'" data-pic="'+k+'"><img src="'+photo(j)+'" alt="'+rooms[j]+'"></button>').join('')+'</div><p>'+rooms[imgs[current]]+' · '+(current+1)+' / '+imgs.length+'</p>'
if(view==='model'){
  q('#tools').insertAdjacentHTML('afterbegin','<div class="controls rotation"><button aria-label="Chapga" data-room="left">←</button><button aria-label="O‘ngga" data-room="right">→</button><button aria-label="Yaqinlashtirish" data-room="plus">+</button><button aria-label="Uzoqlashtirish" data-room="minus">−</button><button data-room="reset">Tiklash</button></div><p>Rasmni surib, xonani turli burchaklardan ko‘ring. Bitta surat asosidagi 3D effekt, ko‘rish burchagi cheklangan.</p>')
  dispose=roomView(q('.stage'),q('#tools'),imgs[current])
}
box.querySelectorAll('[data-pic]').forEach(b=>b.onclick=()=>{current=+b.dataset.pic;mode(view)})
}
box.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>mode(b.dataset.mode));mode('image')
}
box.addEventListener('click',e=>{e.stopPropagation();const b=e.target.closest('button');if(!b)return;const d=b.dataset;if('exit'in d)box.close();if('back'in d)list();if('reset'in d){filters=['','','',''];lastY=0;list()}if('house'in d)detail(+d.house)})
box.onclose=()=>{dispose();dispose=()=>{}}
window.openHomes=()=>{lastY=0;box.showModal();list()}
function modelView(canvas,n,area,id){
const T=THREE,scene=new T.Scene(),cam=new T.OrthographicCamera(-6,6,6,-6,.01,100)
let angle=.58,tilt=.88,zoom=1,drag=null
const w=Math.sqrt(area*1.26),d=area/w,l=-w/2,r=w/2,z=-d/2,t=d/2,oak=0x996744,white=0xfffaf0,ink=0x253041,blue=id===0?0xe4d0b9:0x59644c
let renderer
try{renderer=new T.WebGLRenderer({canvas,antialias:true});renderer.setPixelRatio(Math.min(2,devicePixelRatio));renderer.setClearColor(0xe3e9f1);renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap}catch{}
const light=new T.DirectionalLight(0xfff1d7,2.5);light.position.set(-5,12,6);light.castShadow=true;Object.assign(light.shadow.camera,{left:-9,right:9,top:9,bottom:-9});light.shadow.mapSize.set(1024,1024);light.shadow.bias=-.0003
scene.add(light,new T.HemisphereLight(0xffffff,0xd0d5ef,1.9))
const group=new T.Group();scene.add(group)
function cube(x,y,a,b,h,c,color){
let o=new T.Mesh(new T.BoxGeometry(b,h,c),new T.MeshStandardMaterial({color,roughness:.8}));o.position.set(x,y+h/2,a);o.castShadow=o.receiveShadow=true;group.add(o);return o
}
function floor(x,a,b,c,k){cube(x,k===0xd7c4ae ? .006:0,a,b,.035,c,k)}
cube(0,-.3,0,w+.24,.3,d+.24,0x596376)
for(let j=0;j<30;j++)floor(0,z+(j+.5)*d/30,w,d/30,[0xe6c7a3,0xeed3af,0xe9cba8][j%3])
function wall(x,a,b,c,h=1.15){cube(x,.03,a,b,h,c,0xfaf7f2)}
wall(0,z,w,.14,1.5);wall(l,0,.14,d);wall(r,0,.14,d);const door=n===3?l+2.42:r-3.1;wall((l+door)/2,t,door-l,.14,.37);wall((r+door+.9)/2,t,r-door-.9,.14,.37)
const split=n===1?r:l+w*.55,unit=n===1?w:w*.55
for(const x of [l+1.4,r-1.4]){cube(x,.55,z+.08,1.65,.88,.04,0x8eb8d0);cube(x,.55,z+.11,.055,.88,.05,white);cube(x,.5,z+.13,1.8,.06,.2,oak)}
// Kitchen units, appliances and dining table
for(let j=0;j<4;j++){let x=l+.49+j*.72;cube(x,.04,z+.47,.705,.8,.7,j===3?ink:0xbdb09b);cube(x,.7,z+.83,.31,.04,.04,white)}
cube(l+1.57,.85,z+.47,2.93,.08,.76,white)
cube(l+.86,.93,z+.46,.83,.03,.49,0x7893a4);cube(l+2.62,.93,z+.46,.54,.03,.51,ink)
for(let i=0;i<4;i++)cube(l+2.49+i%2*.25,.96,z+.33+Math.floor(i/2)*.25,.15,.01,.15,0x66758b)
const dx=l+Math.min(2.05,unit*.5),dy=z+d*.33
function table(x,a,b,c,h){cube(x,h,a,b,.09,c,oak);for(let u of [-1,1])for(let v of [-1,1])cube(x+u*(b/2-.1),.04,a+v*(c/2-.1),.07,h,.07,ink)}

table(dx,dy,1.92,.69,.92)
for(let j of [-1,1]){
  const x=dx+j*.47
  cube(x,.64,dy+.57,.42,.1,.42,0xdcb988)
  for(let u of [-1,1])for(let v of [-1,1])cube(x+u*.16,.04,dy+.57+v*.16,.045,.6,.045,oak)
}
const sx=l+1.29,sz=t-1.26
function rug(x,a){
  cube(x,.04,a,2.29,.012,2.06,0x934a38)
  cube(x,.052,a,2.16,.008,1.94,0xdbc79c)
  cube(x,.06,a,2,.006,1.78,0x49556a)
  for(let j=-2;j<=2;j++)for(let k=-2;k<=2;k++)
    cube(x+j*.39,.066,a+k*.34,.18,.006,.18,(k+j)%2?0xb96747:0xe3ca9c).rotation.y=.785
}
function disc(x,y,a,r,h,col){
  for(let j=0;j<8;j++)cube(x,y,a,r*1.96,h,r*.39,col).rotation.y=j*Math.PI/8
}
rug(sx,sz)
if([0,1,3,5].includes(id)){
  cube(sx,.08,sz+.54,2,.36,.76,blue);cube(sx,.38,sz+.87,2,.49,.14,blue)
  for(let j of [-1,1]){
    cube(sx+j*.93,.38,sz+.54,.16,.29,.76,blue)
    cube(sx+j*.54,.45,sz+.64,.43,.27,.24,white)
    cube(sx+j*.36,.45,sz+.51,.33,.31,.16,0x384457)
  }
  if(id===0){
    cube(sx-.63,.08,sz-.29,.74,.36,.92,blue)
    cube(sx-.93,.38,sz-.29,.14,.49,.92,blue)
  }
  disc(sx+.19,.08,sz-.37,.25,.3,0xc9a783)
  disc(sx+.19,.38,sz-.37,.46,.1,0xead5b6)
}
if([1,4,7].includes(id)){
  const cx=id===1?split-.74:sx,cz=sz+.05,leather=0xad602b
  cube(cx,.14,cz,.79,.34,.82,leather)
  cube(cx,.48,cz+.32,.79,.54,.22,leather)
  for(let j of [-1,1])cube(cx+j*.36,.32,cz,.14,.36,.79,leather)
  cube(cx,.48,cz+.12,.36,.32,.15,0xe1c8aa)
  cube(split-.24,.04,t-2.31,.42,.46,1.63,oak)
  cube(split-.15,.53,t-2.31,.07,.83,1.44,0x171619)
}
function bed(x,a,b){cube(x,.04,a,b,.36,1.95,oak);cube(x,.4,a,b,.19,1.95,white);cube(x,.58,a+.24,b,.12,1.4,b<1?0x849297:n===1?0x909071:0xdcc9b2);cube(x,.59,a-.66,b*.83,.17,.38,white);cube(x,.04,a-1,b,.86,.11,b<1?0x77878c:0xc9b498);if(b>1){cube(x+b/2+.31,.04,a-.72,.46,.46,.45,oak);disc(x+b/2+.31,.5,a-.72,.05,.27,0xc49d63);disc(x+b/2+.31,.77,a-.72,.16,.13,0xffe4b2);cube(x,.71,a+.28,.54,.025,1.36,0x414555)}}
if(n>1){wall(split,z+d*.21,.13,d*.42);wall(split,t-.86,.13,1.72);bed(r-1.77,z+1.45,1.68);if(n===3){wall(split+(r-split)/2,0,r-split,.12);wall(split,.22,.13,.44);if(id===5){table(r-1.47,.56,1.98,.72,.74);cube(r-1.47,.04,1.38,.52,.49,.51,0xe2ceb6);cube(r-1.47,.53,1.58,.52,.44,.1,0xe2ceb6);cube(r-1.47,.84,.58,.55,.04,.36,ink);cube(r-1.47,.91,.08,1.76,1.02,.04,0x96c6de);for(let h=0;h<5;h++)cube(r-.29,.06+h*.4,.91,.39,.06,1.6,oak)}else{bed(split+.78,t-1.41,.91);bed(r-.78,t-1.41,.91);cube((split+r)/2,.04,t-2.1,.57,.53,.46,0x80909a);disc((split+r)/2,.58,t-2.1,.05,.31,oak);disc((split+r)/2,.89,t-2.1,.19,.15,0xffdfaa)}}else cube(r-.45,.04,.49,.62,1.4,1.73,oak)}
else {
  bed(r-1.64,z+1.39,1.39)
  for(let j=0;j<11;j++)cube(r-2.66,.04,z+.14+j*.14,.07,1.73,.055,oak)
  disc(sx,.04,sz,.12,.72,oak);disc(sx,.76,sz,.61,.08,0xd3a875)
  for(let j of [-1,1]){cube(sx+j*.83,.08,sz,.39,.43,.46,oak);cube(sx+j*1,.51,sz,.06,.39,.46,oak)}
}
const bx=n===3?split-1.85:r-1.9
floor(bx+.94,t-.94,1.85,1.85,0xd7c4ae);wall(bx+(n===3?1.36:.94),t-1.9,n===3?1.04:1.88,.11,.87);wall(bx,t-.53,.11,1.06,.87);if(n===3)wall(bx,t-.95,.11,1.9,.87)
cube(bx+.61,.05,t-1.29,.97,.18,.86,white);cube(bx+.61,.23,t-1.29,.8,.04,.7,0xc3d6dd);cube(bx+1.45,.05,t-.74,.54,.67,.68,white)
cube(bx+1.78,.75,t-.74,.045,.73,.64,0x94aab0)
cube(bx+.45,.23,t-1.78,.035,1.1,.035,ink)
disc(bx+.45,1.32,t-1.64,.14,.04,ink)
for(let j=0;j<5;j++){let leaf=cube(l+.39,.3,dy+.1,.14,.75,.15,0x5d8954);leaf.rotation.z=(j-2)*.45;leaf.rotation.x=j*.33}
cube(l+.39,.04,dy+.1,.4,.4,.4,white)
let ctx=renderer?null:canvas.getContext('2d')
function draw(){
let W=canvas.clientWidth,H=canvas.clientHeight;if(!W||!H)return
let span=Math.hypot(w,d)*.56/zoom
cam.left=-span*W/H;cam.right=-cam.left;cam.top=span;cam.bottom=-span
cam.position.set(24*Math.cos(tilt)*Math.sin(angle),24*Math.sin(tilt),24*Math.cos(tilt)*Math.cos(angle));cam.lookAt(0,.26,0);cam.updateProjectionMatrix();cam.updateMatrixWorld()
if(renderer){if(canvas.width!==Math.floor(W*renderer.getPixelRatio())||canvas.height!==Math.floor(H*renderer.getPixelRatio()))renderer.setSize(W,H,false);renderer.render(scene,cam);return}
canvas.width=W*2;canvas.height=H*2;group.updateMatrixWorld()
let faces=[]
for(let o of group.children){let g=o.geometry,pts=g.attributes.position;for(let k=0;k<24;k+=4){let vs=[0,1,3,2].map(j=>new T.Vector3().fromBufferAttribute(pts,k+j).applyMatrix4(o.matrixWorld).project(cam));let [a,b,c]=vs;if((b.x-a.x)*(c.y-a.y)-(c.x-a.x)*(b.y-a.y)>0)continue
faces.push([vs.reduce((s,p)=>s+p.z,0),vs,o.material.color.clone().multiplyScalar([.81,.61,1,.6,.75,.73][k/4]).getStyle()])}}
for(let [,vs,col] of faces.sort((a,b)=>b[0]-a[0])){ctx.beginPath();vs.forEach(p=>ctx.lineTo(W*(1+p.x),H*(1-p.y)));ctx.closePath();ctx.fillStyle=col;ctx.fill()}
}
canvas.onpointerdown=e=>{drag=[e.clientX,e.clientY];canvas.setPointerCapture(e.pointerId)}
canvas.onpointermove=e=>{if(!drag)return;angle-=(e.clientX-drag[0])*.012;tilt=Math.max(.28,Math.min(1.565,tilt+(e.clientY-drag[1])*.009));drag=[e.clientX,e.clientY];draw()}
canvas.onpointerup=canvas.onpointercancel=()=>drag=null
box.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>{switch(b.dataset.view){case 'left':angle-=.45;break;case 'right':angle+=.45;break;case 'top':angle=0;tilt=1.565;break;case 'reset':angle=.58;tilt=.88;zoom=1;break;case 'plus':zoom=Math.min(2.4,zoom*1.2);break;case 'minus':zoom=Math.max(.65,zoom/1.2)}draw()})
const obs=new ResizeObserver(draw);obs.observe(canvas);draw()
return ()=>{obs.disconnect();for(let o of group.children){o.geometry.dispose();o.material.dispose()}renderer?.dispose();renderer?.forceContextLoss();dispose=()=>{}}
}
})()

if(location.hash==='#katalog') window.openHomes()
