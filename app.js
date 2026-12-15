
const assets=["images/golden-stone.jpg","images/hovli.jpg","images/asaka.jpg","images/sanat.jpg","images/eski-shahar.jpg","images/oshxona.jpg","images/mehmonxona.jpg","images/dalvarzin.jpg","images/reja.jpg"]
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],root=$('main'),modal=$('dialog')
const icons={menu:'M4 6h16M8 12h12M4 18h16',map:'M3 5l6-2 6 3 6-2v15l-6 2-6-3-6 2zM9 3v15M15 6v15',heart:'M12 21L3 12C-2 5 7 0 12 7C17 0 26 5 21 12Z',bag:'M4 8h16l1 13H3zM8 10V6a4 4 0 018 0v4',download:'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',phone:'M5 3h4l2 5-3 3q2 4 5 5l3-3 5 2v4q0 3-4 2Q4 18 3 6Q3 3 5 3Z',home:'M3 11l9-8 9 8v10H3zM9 21v-8h6v8',key:'M14 13a5 5 0 1 0-3-3L3 18v3h4v-3h3v-2z',safety:'M12 2l8 4v6q0 6-8 10-8-4-8-10V6z',chart:'M4 20v-6m6 6V5m6 15v-9m5 9V3'}
const svg=k=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+icons[k]+'"/></svg>'

const tg='https://t.me/jakhongir_yaqeen/',ig='https://www.instagram.com/jakhongir_yaqeen/'
const projects=[
['Golden Stone','Andijon','Yangi bozor','12 qavat','1–3 xona','Sobiq konserva zavodi hududi. E’londa yerosti avtoturargohi va bir, ikki, uch xonali uylar ko‘rsatilgan.',42,1],
['Tepa bozor','Asaka','Tepa bozor yonida','Monolit','Ta’mirli','Asaka shahridagi Tepa bozor yonida. E’londa ko‘chib kirishga tayyor xonadonlar taklif etilgan.',2048,2],
['San’at ko‘chasi','Andijon','Omad choyxonasi','9 qavat','46–72 m²','Liftli bino. Ikki xonali uylar 46 va 53 m², uch xonali uylar 72 m². Mo‘ljal — 222-yo‘nalish.',1952,3],
['Eski shahar','Andijon','Sobiq mebel fabrikasi','8 qavat','Ta’mirli','Uztelecom binosi orqasida, sobiq mebel fabrikasi hududida. E’londa liftli, ta’mir bilan topshiriladigan uylar berilgan.',1962,4],
['Yangi mashina bozori','Andijon','Hayvonot bog‘idan o‘tgach','9 qavat','52–68 m²','Ikki xonali uylar 52, 54 yoki 57 m². Uch xonali uylar 62, 65 yoki 68 m². E’londa oshxona jihozlari ham ko‘rsatilgan.',1989,5],
['Dalvarzin','Andijon','Dalvarzin','4 qavat','25–60 m²','Kanalda e’lon qilingan bir, ikki va uch xonali uylar. Maktab va bog‘chaga yaqin hudud.',2039,7]]
const offers=[['Manzil va qatnov','Uydan ish, maktab yoki bog‘chagacha yo‘lni odatda qatnaydigan vaqtingizda sinab ko‘ring.'],['Xonalar va maydon','Xonalar soni bilan birga oshxona, yo‘lak va saqlash joylarining o‘lchamlarini ham qavat rejasidan tekshiring.'],['Ta’mir va jihozlar','Qaysi jihozlar narxga kirishi, pol, eshik va derazalar qanday holatda topshirilishini aniqlang.'],['Uyni ko‘rish','Manzilni tanlab, savdo bo‘limiga qo‘ng‘iroq qiling. Aynan siz tanlagan qavat va xonadonni ko‘rish vaqtini kelishib oling.']]
const faq=[['Qaysi hududlarda uylar bor?','Saytda Andijondagi beshta manzil va Asakadagi Tepa bozor loyihasi keltirilgan. Har bir kartadan kanal e’loniga o‘tish mumkin.'],['Ikki xonali uylarning maydoni qancha?','San’at ko‘chasida 46 va 53 m², Yangi mashina bozori yonida 52, 54 va 57 m² variantlari e’lon qilingan.'],['Ta’mirlangan uylarni qayerdan topsam bo‘ladi?','Asakadagi Tepa bozor va Andijondagi Eski shahar e’lonlarida ta’mirli uylar ko‘rsatilgan. Hozir qaysi uylar bo‘shligini telefon orqali aniqlang.'],['Narx va to‘lov shartlarini qanday bilaman?','Kerakli kartani oching va e’londagi raqam orqali joriy narx, to‘lov jadvali va mavjud xonadonlarni so‘rang.'],['Loyihani qanday saqlayman?','Kartani ochib, Saqlash tugmasini bosing. Tanlov shu brauzerda qoladi. Bosh sahifadagi sumka belgisidan ro‘yxatni oching.'],['Rasmlar haqiqiy obyektlarniki­mi?','Tasvirlar ochiq e’lonlardagi me’moriy uslub asosida sun’iy intellekt yordamida yaratilgan. Uyning hozirgi holatini joyiga borib ko‘ring.']]
const titles=['Fasad','Kechki manzara','Hovli','Ko‘cha tomoni','Sayr yo‘lagi','Oshxona','Mehmonxona','Kam qavatli uy','Xonadon rejasi']
const btn=(n,i)=>'<button data-project="'+i+'">'+n+' ↗</button>'
all('.brand').forEach(el=>el.innerHTML='<svg viewBox="0 0 36 36"><path d="M1 11 18 1l17 10v4L18 6 1 15zM3 16l6-3 9 8 9-8 6 3-12 11v8h-6v-8z"/></svg><span>YAQEEN<small>GROUP</small></span>')
$('.pano figcaption').innerHTML='<span>Andijon　•　Asaka　•　Yaqeen Group　•　</span>'.repeat(4)
$('.ticker').innerHTML='<span>YANGI UY　·　YANGI MANZIL　·　</span>'.repeat(4)
$('#offers').innerHTML=offers.map(([name],i)=>'<button class="service" data-service="'+i+'" style="--i:'+i+'"><img data-img="'+[3,6,5,8][i]+'" alt="">'+name+'<b>↗</b></button>').join('')
$('.benefits').innerHTML=projects.map(([name,city,loc,floor,area,info],i)=>'<div class="reveal watch" style="--i:'+i%4+'">'+svg(['home','key','map','home','bag','chart'][i])+'<h3>'+btn(name,i)+'</h3><p>'+info+'</p></div>').join('')
$('.mosaic').innerHTML=[[2,3],[4,5],[0,8],[6,7],[1]].map((col,i)=>'<div class="col reveal watch" style="--i:'+Math.abs(i-2)+'">'+col.map(j=>'<button class="tile '+([2,8,7].includes(j)?'short':'')+'" data-gallery="'+j+'"><img alt="" data-img="'+j+'"><span><small>0'+(j+1)+'</small>'+titles[j]+'</span></button>').join('')+(i===4?'<p>Uy va hududlarni<br>solishtiring</p><button class="pill" data-act="catalog"><span class="circle" data-icon="home"></span>Katalog</button>':'')+'</div>').join('')
$('.logos').innerHTML=('<div>'+[0,1,3,5].map(i=>btn(projects[i][0],i)).join('')+'</div>').repeat(2)
$('.questions').innerHTML=faq.map(([q,a])=>'<details name="faq"><summary>'+q+'</summary><p>'+a+'</p></details>').join('')
all('[data-img]').forEach(el=>el.src=assets[el.dataset.img])
all('[data-icon]').forEach(el=>el.innerHTML=svg(el.dataset.icon))
all('.lines').forEach(el=>el.innerHTML=el.textContent.split('|').map((line,i)=>'<span class="line"><span style="--i:'+i+'">'+line+'</span></span>').join(''))
const observer=new IntersectionObserver(entries=>entries.forEach(e=>e.target.classList.toggle('in',e.isIntersecting)),{root,threshold:.1})
all('.watch').forEach(el=>observer.observe(el))
function cards(tab){
all('.card').forEach(c=>observer.unobserve(c))
$('.cards').innerHTML=projects.map(([n,c,l,f,a,d,p,k],i)=>tab&&c!==['','Andijon','Asaka'][tab]?'':'<button class="card watch reveal" data-project="'+i+'"><img alt="" src="'+assets[k]+'"><span class="round">↗</span><span class="name">'+n+'</span><span class="spec"><b>⌖ '+l+'</b><span><small>Shahar</small>'+c+'</span><span><small>Bino</small>'+f+'</span><span><small>Xonadon</small>'+a+'</span></span></button>').join('')
all('.card').forEach(el=>observer.observe(el))
all('.tabs button').forEach((b,i)=>{b.classList.toggle('active',i===tab);b.setAttribute('aria-pressed',i===tab)})
}
cards(0);all('.tabs button').forEach((b,i)=>b.onclick=()=>cards(i))
const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches
const clamp=x=>Math.min(1,Math.max(0,x)),smooth=x=>(x=clamp(x),x*x*(3-2*x))
const topOf=el=>el.getBoundingClientRect().top-root.getBoundingClientRect().top+root.scrollTop
const pano=$('.pano'),path=$('#path'),rings=all('.ring'),cta=$('.pin .pill'),smart=$('.smart'),banner=$('.banner'),stats=all('.stats strong'),about=$('#about')
let busy=false, countStart=0,countFrame,auto=false,tourFrame
function count(t){
if(!countStart)countStart=t
const p=reduced?1:1-Math.pow(1-clamp((t-countStart)/2400),2.55)
stats.forEach((el,i)=>el.textContent=Math.round([9,46,72][i]*p)+['','',''][i])
if(p<1)countFrame=requestAnimationFrame(count)
}
new IntersectionObserver(entries=>{for(const e of entries){if(e.isIntersecting&&!countStart){countFrame=requestAnimationFrame(count)}else if(!e.isIntersecting){cancelAnimationFrame(countFrame);countStart=0}}},{root,threshold:.22}).observe($('.stats'))
function render(){
busy=false
let h=root.clientHeight,w=root.clientWidth,y=root.scrollTop
let p=(y-topOf($('#skyline')))/h
pano.style.setProperty('--z',reduced?1:.47+.53*smooth((p+1)/1.01)-.075*smooth((p-.35)/.38))
pano.querySelector('div').style.opacity=1-smooth((p+.48)/.3)
let a=about.offsetTop-y
about.style.transform=reduced||w<=h?'none':'translateY('+(-Math.max(0,Math.min(h,a))*.25)+'px)'
about._offset=Number(about.style.transform.match(/-?[\d.]+/)?.[0]||0)
let u=(y-topOf(path))/h
let enter=smooth((u+.65)/.65),tri=smooth((u-.06)/.57),join=smooth((u-.93)/.53)
rings.forEach((el,i)=>{
let x=(i-1)*(29-6.6*enter-15.5*tri)*(1-join),z=(i===1?-8:4)*tri*(1-join)+(i===1?4:0)*(1-enter)
el.style.transform='translate(-50%,-50%) translate('+x+'cqw,'+z+'cqw) scale('+(1-.2*tri)+')'
el.firstChild.style.opacity=enter*(1-smooth((u-.02)/.24))
})
smart.style.opacity=smooth((u-.63)/.17)
cta.style.clipPath='inset(0 '+(100-100*smooth((u-.83)/.72))+'% 0 0 round 90px)'
let b=topOf($('#end'))-y
banner.style.transform='scale('+(reduced?1:.58+.42*smooth(1-b/h))+')'
}
root.addEventListener('scroll',()=>{if(!busy){busy=true;requestAnimationFrame(render)}})
window.addEventListener('resize',render)
function intro(){
$('#home').classList.remove('in')
requestAnimationFrame(()=>requestAnimationFrame(()=>$('#home').classList.add('in')))
}
intro();render()
function stop(){if(!auto)return;auto=false;cancelAnimationFrame(tourFrame);$('.card')?.classList.remove('demo')}
;['wheel','touchstart','pointerdown','keydown'].forEach(e=>window.addEventListener(e,stop,{passive:true}))
function tour(){
stop();cards(0);root.scrollTop=0;intro();auto=true
let h=root.clientHeight,Y=s=>topOf($(s)),P=Y('#path'),C=Y('.cards'),A=about.offsetTop,end=root.scrollHeight-h
let points=[[0,0],[1.45,0],[2.6,h*.45],[3.86,h],[4.65,h*1.34],[5.85,Y('#portfolio')-.22*h],[6.68,Y('#portfolio')],[7.55,C-.1*h],[8.85,C-.1*h],[10.39,topOf(all('.card')[2])-.05*h],[11.95,topOf(all('.card')[4])-.02*h],[13.15,A-.6*h],[15.18,A],[16.98,Y('#services')],[17.55,Y('#services')],[19.46,P],[21.12,P+.66*h],[21.65,P+.8*h],[22.95,P+1.6*h],[24.32,Y('#advantages')],[25.58,Y('#advantages')+.19*h],[27.45,Y('#types')],[27.85,Y('#types')],[29.42,Y('#partners')-h],[31.32,Y('#partners')-h],[32.45,Y('#partners')-.42*h],[33.67,Y('#partners')],[34.65,Y('#faq')+.36*h],[35.94,Y('#end')],[36.13,Y('#end')],[37.32,end],[38.05,end]]
let start=performance.now()
function play(t){if(!auto)return
let time=Math.max(0,(t-start)/1000),i=points.findIndex(([at])=>at>time)
if(i<1){stop();return}
let [t0,y0]=points[i-1],[t1,y1]=points[i]
root.scrollTop=y0+(y1-y0)*smooth((time-t0)/(t1-t0))
$('.card').classList.toggle('demo',time>7.62&&time<8.82)
tourFrame=requestAnimationFrame(play)}
tourFrame=requestAnimationFrame(play)
}

const show=(title,body)=>{$('#content').innerHTML='<h2>'+title+'</h2>'+body;if(!modal.open)modal.showModal();modal.scrollTop=0}
const contact='<button class="action" data-act="contact">Bog‘lanish ↗</button>'
let saved=new Set()
try{saved=new Set(JSON.parse(localStorage.getItem('yaqeen.saved')||'[]').filter(x=>Number.isInteger(x)&&projects[x]))}catch{}
function update(){let b=$('[data-act="save"]');b.classList.toggle('saved',saved.has(0));b.setAttribute('aria-pressed',saved.has(0));b.title=saved.has(0)?'Saqlanganlardan olib tashlash':'Golden Stone’ni saqlash';try{localStorage.setItem('yaqeen.saved',JSON.stringify([...saved]))}catch{}}
update()
function detail(i){let [name,city,loc,f,a,info,id,pic]=projects[i]
show(name,'<img alt="AI vizualizatsiya" src="'+assets[pic]+'"><small>AI vizualizatsiya</small><p>'+city+' · '+loc+'<br>'+f+' · '+a+'</p><p>'+info+'</p><button data-act="catalog">Xonadonlar katalogi · 3D ↗</button><button data-save="'+i+'">'+(saved.has(i)?'♥ Saqlanganlardan olib tashlash':'♡ Saqlash')+'</button><a href="'+tg+id+'">Telegram e’lonini ochish ↗</a>'+(i===1?'<a href="'+tg+'2014">Qurilish tafsilotlari ↗</a>':'')+(i===0?'<a href="https://t.me/XONOBOD_UY_BOZORI/516">Loyiha rasmlari ↗</a>':'')+(i===5?'':'<a class="action" href="tel:'+(i===1?'+998947673355':i===3?'+998886171010':'+998996483045')+'">Qo‘ng‘iroq qilish</a>'))}
function gallery(i){show(titles[i],'<img style="max-height:52dvh;object-fit:contain" src="'+assets[i]+'" alt="'+titles[i]+'"><p>AI vizualizatsiya · '+(i+1)+' / 9</p><div class="row"><button data-gallery="'+(i+8)%9+'">← Oldingi</button><button style="text-align:right" data-gallery="'+(i+1)%9+'">Keyingi →</button></div>')}
function catalog(){
let s='<!doctype html><html lang="uz"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Yaqeen Group · Katalog</title><style>body{font:16px/1.5 Arial;color:#16264a;margin:5% auto;width:90%;max-width:960px}main{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(330px,100%),1fr));gap:30px}section{break-inside:avoid}img{width:100%;aspect-ratio:1.7;object-fit:cover;border-radius:16px}a{color:#304dba}</style><h1>Yaqeen Group</h1><p>Andijon va Asaka · AI vizualizatsiyalar. Mavjud uylar va narxlarni e’lon muallifidan aniqlang.</p><main>'+projects.map(([n,c,l,f,a,d,id,k])=>'<section><img src="'+assets[k]+'"><h2>'+n+'</h2>'+c+' · '+l+'<br>'+f+' · '+a+'<p>'+d+'</p><a href="'+tg+id+'">E’lonni ko‘rish ↗</a></section>').join('')+'</main></html>'
const link=document.createElement('a');link.href=URL.createObjectURL(new Blob([s],{type:'text/html;charset=utf-8'}));link.download='Yaqeen-katalog.html';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),15000)}
$('.close').onclick=()=>modal.close()
modal.onclick=e=>{if(e.target===modal&&!modal.matches(':hover'))modal.close()}
document.addEventListener('click',e=>{
let b=e.target.closest('button,a');if(!b)return
let {act,project,gallery:g,service,save}=b.dataset
if(b.hash&&$(b.hash)){e.preventDefault();modal.close();root.scrollTo({top:$(b.hash).offsetTop,behavior:reduced?'instant':'smooth'});return}
if(project!=null)detail(+project)
if(g!=null)gallery(+g)
if(service!=null)show(offers[service][0],'<p>'+offers[service][1]+'</p><a href="#portfolio">Manzillarni ko‘rish →</a>'+contact)
if(save!=null||act==='save'){let i=Number(save||0);if(saved.has(i))saved.delete(i);else saved.add(i);update();if(save!=null)detail(i)}
switch(act){
case 'menu':show('Yaqeen Group','<a href="#home">Bosh sahifa</a><button data-act="catalog">Xonadonlar katalogi · 3D ↗</button><a href="#portfolio">Loyihalar</a><a href="#services">Uy tanlash</a><a href="#types">Galereya</a><a href="#faq">Savollar</a><a href="#contacts">Bog‘lanish</a><button data-act="tour" class="action">▶ Sayt bo‘ylab sayr · 38 soniya</button>');break
case 'tour':modal.close();tour();break
case 'catalog':modal.close();openHomes();break
case 'export':catalog();break
case 'list':show('Saqlangan loyihalar',([ ...saved ].map(i=>btn(projects[i][0],i)).join('')||'<p>Yoqtirgan uyingiz kartasini ochib, “Saqlash” tugmasini bosing.</p>')+'<a href="#portfolio">Barcha loyihalar →</a>');break
case 'contact':show('Bog‘lanish','<p>Andijon</p><a href="tel:+998996483045">+998 99 648 30 45 ↗</a><p>Asaka</p><a href="tel:+998947673355">+998 94 767 33 55 ↗</a><a href="tel:+998918881010">+998 91 888 10 10 ↗</a><a href="'+tg+'">Telegram ↗</a><a href="'+ig+'">Instagram ↗</a>');break
}})
if(location.hash==='#tour')window.addEventListener('load',tour)
