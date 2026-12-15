/* Photograph coordinates in the 412px reference square. Values represent
   relative inverse depth, not measured distances. Each polygon has its own
   plane with optional horizontal and vertical slopes. */
function roomDepth(id){
  const N=206, field=new Float32Array(N*N)
  function plane(base,points,dx=0,dy=0){
    const x0=points[0],y0=points[1]
    for(let y=0;y<N;y++){
      let hits=[],v=2*y+1
      for(let i=0,j=points.length-2;i<points.length;j=i,i+=2){
        let a=points[i+1],b=points[j+1]
        if((a>v)!==(b>v))hits.push(points[i]+(v-a)*(points[j]-points[i])/(b-a))
      }
      hits.sort((a,b)=>a-b)
      for(let k=0;k<hits.length;k+=2)for(let x=Math.max(0,Math.round(hits[k]/2));x<Math.min(N,Math.round(hits[k+1]/2));x++)
        field[y*N+x]=Math.max(0,Math.min(1,base+dx*(2*x+1-x0)+dy*(v-y0)))
    }
  }
  const rect=(d,x,y,w,h,dx,dy)=>plane(d,[x,y,x+w,y,x+w,y+h,x,y+h],dx,dy)
  function oval(d,x,y,w,h){
    const points=[]
    for(let j=0;j<32;j++){let a=j*Math.PI/16;points.push(x+w*Math.cos(a),y+h*Math.sin(a))}
    plane(d,points)
  }
  function lamp(x,y,s,d){
    rect(d,x-s*.2,y,s*.4,2*s)
    oval(d,x,y,s,s*.68)
  }
  function coffee(x,y,r){
    oval(.87,x,y+r*.36,r*.6,r*.3)
    rect(.87,x-r*.6,y,r*1.2,r*.36)
    oval(.93,x,y+r*.12,r,r*.25)
    oval(.94,x,y,r,r*.25)
    oval(.96,x-14,y-23,17,20)
    oval(.95,x-16,y-48,33,22)
  }
  const horizon=[265,250,320,310,323,315,252,240,302][id]
  rect(.16,0,horizon,412,412-horizon,0,.84/(412-horizon))
  switch(id){
    case 0: // headboard, tables, lamps and bed
      rect(.55,0,0,222,310,-.002)
      rect(.14,220,0,70,267)
      oval(.23,263,181,35,40)
      lamp(225,198,18,.34)
      rect(.57,46,181,157,109,-.0015)
      plane(.57,[81,217,197,202,230,243,412,254,412,327,364,399,85,352],-.0007,.0026)
      plane(.63,[105,260,221,241,405,256,352,314,92,286],-.001,.002)
      rect(.94,0,280,91,84,-.001)
      lamp(20,205,32,.93)
      oval(.98,54,254,21,25)
      break
    case 1:
      rect(.49,0,0,195,262,-.002)
      rect(.26,338,0,74,277)
      rect(.18,222,202,119,52)
      lamp(247,91,47,.42)
      rect(.42,245,0,3,91)
      plane(.82,[0,219,210,205,251,218,254,271,71,346,0,339],-.002,.0006)
      rect(.91,0,246,74,94)
      oval(.54,400,261,49,45)
      coffee(257,303,86)
      oval(.97,35,98,65,93)
      rect(.99,0,277,17,100)
      break
    case 2:
      rect(.32,0,0,412,350,-.00024)
      rect(.43,48,0,87,245,-.0008)
      rect(.36,332,0,80,352,.0007)
      rect(.44,217,178,23,44)
      plane(.87,[0,233,175,229,301,244,301,412,0,412],-.00055)
      rect(.97,0,292,100,120)
      rect(1,81,304,103,108)
      oval(.94,83,219,22,26)
      oval(.92,81,152,55,48)
      oval(.96,147,234,31,11)
      break
    case 3:
      rect(.14,0,0,110,311)
      rect(.13,337,0,75,263,.005)
      rect(.29,174,257,83,73)
      lamp(214,207,25,.32)
      for(let x of [0,250]){
        rect(.22,x+18,182,127,95)
        rect(.4,x+33,208,101,50)
        plane(.4,[x+18,255,x+141,255,x+169,390,x+154,404,x,404,x,302],0,.004)
        oval(.49,x+101,240,18,23)
      }
      oval(1,28,374,46,53)
      break
    case 4:
      rect(.78,0,0,201,351,-.0032)
      rect(.15,199,0,55,335,-.0017)
      rect(.07,351,0,61,335,.003)
      rect(.2,231,81,12,172)
      rect(.19,233,82,62,12)
      rect(.34,317,12,4,347)
      plane(.89,[62,271,217,239,217,259,256,258,256,315,62,404],-.0027)
      oval(.87,95,225,20,54)
      oval(.85,95,181,37,21)
      rect(.52,180,207,14,35)
      break
    case 5:
      rect(.18,0,0,279,330)
      rect(.22,278,0,134,332,.003)
      plane(.83,[12,272,271,252,318,258,316,347,242,350,159,377,159,412,27,412,27,281],-.0016)
      lamp(91,209,31,.75)
      oval(.49,250,238,32,26)
      plane(.92,[195,320,278,304,309,267,361,254,354,412,200,412])
      break
    case 6:
      rect(.59,0,0,98,295,-.0041)
      rect(.12,344,0,68,283,.005)
      for(let j=0;j<10;j++)rect(.43,94+j*8.5,10,4,259)
      rect(.39,303,213,109,11)
      rect(.38,343,219,18,81)
      rect(.51,285,214,32,73)
      rect(.53,371,221,41,85)
      plane(.67,[0,196,93,188,146,263,273,259,359,412,0,412],-.0013,.0024)
      lamp(119,198,26,.63)
      oval(.85,60,274,58,50)
      oval(.98,28,380,53,32)
      oval(.99,18,336,18,30)
      break
    case 7:
      rect(.06,121,0,149,245,.0014)
      rect(.21,265,0,147,247,.0023)
      rect(.12,0,202,105,64)
      oval(.25,55,143,30,18)
      plane(.54,[15,247,42,225,194,216,412,221,412,313,239,278,136,305,99,337,21,333],0,.0024)
      oval(.8,74,302,60,31)
      coffee(280,309,103)
      break
    case 8:
      rect(.51,0,0,81,309,-.004)
      rect(.14,280,60,132,118)
      rect(.28,240,217,172,76,.0007)
      oval(.32,283,203,21,19)
      oval(.47,174,236,35,41)
      rect(.46,163,80,14,122)
      oval(.45,156,81,80,78)
      plane(.66,[5,202,136,192,157,243,222,253,223,341,99,381,14,336],.0001,.0012)
      oval(.85,101,258,40,31)
      rect(.99,0,309,75,103)
      break
  }
  // Soften the joins so nearby samples share a continuous surface.
  const tmp=field.slice()
  for(let pass=0;pass<4;pass++){
    for(let i=0;i<field.length;i++)tmp[i]=(field[i]*2+(i%N?field[i-1]:field[i])+(i%N<N-1?field[i+1]:field[i]))/4
    for(let i=0;i<field.length;i++)field[i]=(tmp[i]*2+(tmp[i-N]??tmp[i])+(tmp[i+N]??tmp[i]))/4
  }
  return field
}

// Back-project the photograph onto a perspective mesh. The camera starts
// exactly at the source viewpoint. Only a narrow baseline is supported.
function roomView(stage,tools,id){
  const T=THREE,N=206, depth=roomDepth(id),img=stage.querySelector('img')
  const canvas=document.createElement('canvas')
  canvas.setAttribute('aria-label',img.alt+' · 3D')
  stage.append(canvas)
  let x=0,y=0,zoom=1,start=null,dead=false,frame=0,render,cleanup=()=>{}
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v))
  function build(){
    if(dead||render)return
    const gl=canvas.getContext('webgl2',{antialias:true})||canvas.getContext('webgl')
    if(gl){
      const renderer=new T.WebGLRenderer({canvas,context:gl})
      const scene=new T.Scene(),camera=new T.PerspectiveCamera(53.130102354,1,.1,10)
      const geo=new T.PlaneGeometry(1,1,N-1,N-1),p=geo.attributes.position
      for(let i=0;i<p.count;i++){
        const d=1/(.65+.7*depth[i])
        p.setXYZ(i,p.getX(i)*d,p.getY(i)*d,-d)
      }
      const texture=new T.Texture(img)
      texture.colorSpace=T.SRGBColorSpace
      texture.needsUpdate=true
      const material=new T.MeshBasicMaterial({map:texture,side:T.DoubleSide})
      scene.add(new T.Mesh(geo,material))
      render=(w,h,s)=>{
        if(canvas.width!==w||canvas.height!==h)renderer.setSize(w,h,false)
        camera.aspect=w/h
        camera.zoom=s
        camera.position.set(x,y,0)
        camera.updateProjectionMatrix()
        // Off-axis frustum keeps the mid-distance objects centered.
        camera.projectionMatrix.elements[8]=-2*x*s/camera.aspect
        camera.projectionMatrix.elements[9]=-2*y*s
        renderer.render(scene,camera)
      }
      cleanup=()=>{texture.dispose();geo.dispose();material.dispose();renderer.dispose();renderer.forceContextLoss()}
    }else{
      // Inverse projection for devices without WebGL.
      const ctx=canvas.getContext('2d'),side=img.naturalWidth
      canvas.width=canvas.height=side
      ctx.drawImage(img,0,0)
      const pixels=new Uint32Array(ctx.getImageData(0,0,side,side).data.buffer)
      render=(w,h,s)=>{
        const scale=Math.min(1,720/Math.max(w,h))
        canvas.width=w=Math.round(w*scale);canvas.height=h=Math.round(h*scale)
        const out=ctx.createImageData(w,h),dst=new Uint32Array(out.data.buffer)
        for(let j=0,k=0;j<h;j++)for(let i=0;i<w;i++,k++){
          const u=.5+(i+.5-w/2)/(h*s),v=.5+(j+.5-h/2)/(h*s)
          let a=u,b=v
          for(let m=0;m<3;m++){
            const offset=.7*(depth[clamp(Math.floor(a*N),0,N-1)+N*clamp(Math.floor(b*N),0,N-1)]-.5)
            a=u+x*offset;b=v-y*offset
          }
          dst[k]=pixels[clamp(Math.floor(a*side),0,side-1)+side*clamp(Math.floor(b*side),0,side-1)]
        }
        ctx.putImageData(out,0,0)
      }
    }
    draw()
  }
  function draw(){
    frame=0
    const w=stage.clientWidth,h=stage.clientHeight
    if(!w||!h||!render||dead)return
    const ratio=Math.min(2,window.devicePixelRatio||1)
    render(Math.round(w*ratio),Math.round(h*ratio),Math.max(1,w/h)*zoom/(1-.75*Math.max(Math.abs(x),Math.abs(y))))
    canvas.style.opacity=x||y||zoom!==1?'1':'0'
  }
  function move(a,b,z=zoom){
    x=clamp(a,-.062,.062);y=clamp(b,-.042,.042);zoom=clamp(z,1,1.9)
    if(!frame)frame=requestAnimationFrame(draw)
  }
  canvas.onpointerdown=e=>{start=[e.clientX,e.clientY,x,y];canvas.setPointerCapture(e.pointerId)}
  canvas.onpointermove=e=>{if(start)move(start[2]-(e.clientX-start[0])*.22/canvas.clientWidth,start[3]+(e.clientY-start[1])*.18/canvas.clientHeight)}
  canvas.onpointercancel=canvas.onpointerup=()=>start=null
  for(const btn of tools.querySelectorAll('[data-room]'))btn.onclick=()=>{
    const action=btn.dataset.room
    if(action==='reset')move(0,0,1)
    else if(action==='left'||action==='right')move(x+(action==='left'?-.031:.031),y)
    else move(x,y,zoom+(action==='plus'?.15:-.15))
  }
  const observer=new ResizeObserver(draw)
  observer.observe(stage)
  if(img.complete&&img.naturalWidth)build()
  else img.onload=build
  return ()=>{dead=true;observer.disconnect();cancelAnimationFrame(frame);img.onload=null;cleanup()}
}
