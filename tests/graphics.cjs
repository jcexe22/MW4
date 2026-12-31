// Browser-only graphics regression. All control hooks stay on the local test server.
// CAPTURES selects a destination. The default is a fresh temporary directory.
const {chromium}=require('playwright')
const fs=require('node:fs'),http=require('node:http'),path=require('node:path')
const root=path.resolve(__dirname,'..'),tag='graphics',mode='compare'
const out=process.env.CAPTURES||fs.mkdtempSync(path.join(require('node:os').tmpdir(),'mw4-'))
console.log('Saving captures in',out)
fs.mkdirSync(out,{recursive:true})
const w=Number(process.env.WIDTH||960),h=Math.round(w*.5625)
const stats={tag,mode,w,h,errors:[],warnings:[],frames:[],views:[],missing:[]},save=()=>fs.writeFileSync(out+'/metrics.json',JSON.stringify(stats,null,2))
// This in-memory version stops the RAF loop so every frame can be compared at a known tick.
const server=http.createServer((req,res)=>{
 const u=new URL(req.url,'http://localhost')
 const file=path.resolve(root,'.'+(u.pathname==='/'?'/index.html':u.pathname))
 if(!/^\/(?:assets\/[\w.-]+|game\.js|front\.css|index\.html)?$/.test(u.pathname)||!file.startsWith(root+path.sep)||!fs.existsSync(file)){if(u.pathname!=='/favicon.ico')stats.missing.push(u.pathname);res.writeHead(404);return res.end()}
 res.setHeader('Content-Type',({'.html':'text/html','.js':'text/javascript','.css':'text/css','.webp':'image/webp','.jpeg':'image/jpeg','.png':'image/png','.ttf':'font/ttf'})[path.extname(file)]||'application/octet-stream')
 if(u.pathname==='/game.js'){
  const entry='return {catalog,defaults,has,pro,part,capacity,modeIs'
  return res.end(fs.readFileSync(file,'utf8').replaceAll('requestAnimationFrame(Ip)','0').replace(entry,'window.qaRun=src=>eval(src);'+entry))
 }
 fs.createReadStream(file).pipe(res)
})
async function verify(){
 const b=await chromium.launch({executablePath:process.env.CHROMIUM||undefined,args:['--no-sandbox','--disable-dev-shm-usage','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--use-angle=swiftshader','--disable-gpu-compositing','--disable-gpu-rasterization','--disable-accelerated-2d-canvas','--disable-renderer-backgrounding','--disable-background-timer-throttling']})
 try{
 const p=await b.newPage({viewport:{width:w,height:h}})
 const run=src=>p.evaluate(c=>window.qaRun(c),src)
 p.setDefaultTimeout(190000)
 p.on('pageerror',e=>{console.error(e);stats.errors.push(e.message)})
 p.on('console',m=>{let s=m.text();if(m.type()==='error'&&!s.includes('favicon')){console.log(s.slice(-490));stats.errors.push(s.slice(-900))}else if(m.type()==='warning'&&!/readpixels/i.test(s))stats.warnings.push(s.slice(0,256))})

 // Keep the automatic quality selector consistent across machines.
 await p.addInitScript(()=>{for(const n of ['deviceMemory','hardwareConcurrency'])Object.defineProperty(navigator,n,{get:()=>8})})
 await p.goto('http://127.0.0.1:'+server.address().port+'/')
 await p.waitForFunction(()=>window.qaRun&&!document.querySelector('#home').hidden)
 stats.boot=await run('({time:performance.now(),Cn,yc,quality:Ge.quality,renderer:Cn?"2d":Pt.getContext().getParameter(Pt.getContext().getExtension("WEBGL_debug_renderer_info").UNMASKED_RENDERER_WEBGL),size:Cn?[xc.canvas.width,xc.canvas.height]:[gt.width,gt.height]})')
 console.log(tag,stats.boot);save()
 if(stats.boot.Cn)throw Error('Renderer mismatch')
 await run(`book.map=0;book.mode=0;launch();zn=0;Vt=8;window.me=rt[0]
 Ty=q=>({kit:-1,x:0,z:0,yaw:q.yaw,pitch:q.pitch})
 if(!Cn)Pt.info.autoReset=false
 window.poseAt=(id=0,x=0,z=20,yaw=0,pitch=0)=>{
  if(built!==id){Tu(false);book.mode=0;book.map=id;launch();window.me=rt[0]}
  zn=0;Vt=8;Object.assign(me,{x,z,y:0,yaw,pitch,ground:true,crouch:0,move:0,bob:0,lean:0,safe:0,sprint:0,slide:0,flinch:0,swap:0,kicker:0,zoom:0,inspect:0,reload:0,kick:0,land:0,flash:0,swayX:0,swayY:0})
 }
 window.qaFrame=(snap=false,dt=1/60)=>{
  if(!Cn)Pt.info.reset()
  const before=performance.now()
  Kr(dt)
  let err=0
  if(!Cn){const gl=Pt.getContext();gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(4));err=gl.getError()}
  const ms=performance.now()-before
  const info={ms,err,cn:Cn,map:built,kit:me.kit,pose:[me.x,me.z,me.yaw,me.pitch],reload:me.reload,zoom:me.zoom,slide:me.slide,time:Vt,...(Cn?{}:{...Pt.info.render,...Pt.info.memory,programs:Pt.info.programs.length})}
  if(!snap)return info
  const c=Kn(Ct.width,Ct.height),d=c.getContext('2d',{willReadFrequently:true})
  d.drawImage(Cn?Ct:gt,0,0,c.width,c.height)
  const pixels=d.getImageData(0,0,c.width,c.height).data
  let sum=0,sq=0,n=0;for(let i=0;i<pixels.length;i+=4*53){const m=(pixels[i]+pixels[i+1]+pixels[i+2])/3;sum+=m;sq+=m*m;n++}
  info.luma=sum/n;info.contrast=Math.sqrt(sq/n-(sum/n)**2)
  if(!Cn)d.drawImage(Ct,0,0,c.width,c.height)
  return {info,src:c.toDataURL('image/jpeg',.95)}
 }
 poseAt();null`)
 const check=i=>{if(i.err||i.cn||i.contrast<5||i.luma<7)throw Error('Bad frame '+JSON.stringify(i))}
 function store(name,{info,src}){check(info);stats.views.push({...info,name});fs.writeFileSync(out+'/'+name+'.jpg',Buffer.from(src.split(',')[1],'base64'));console.log(name,Math.round(info.ms),info.calls,info.triangles,Math.round(info.luma));save()}
 const shot=async(name,cmd='')=>store(name,await run(cmd+';qaFrame(true)'))
 {
  await shot('pier')
  const count=12
  for(let i=0;i<count;i+=3){
   const frames=await run('Array.from({length:'+Math.min(3,count-i)+'},(_,j)=>{Vt+=1/60;me.yaw=.11*Math.sin(('+i+'+j)*.32);return qaFrame()})')
   for(const f of frames){check(f);stats.frames.push(f)}
   save()
  }
  const arr=stats.frames.map(i=>i.ms).sort((a,b)=>a-b),mean=arr.reduce((a,b)=>a+b,0)/arr.length
  stats.summary={ms:mean,rate:1000/mean,median:arr[Math.floor(count/2)],p95:arr[Math.ceil(count*.95)-1]}
  console.log(stats.summary);save()
  await shot('reload','poseAt();me.reload=jt[me.kit].refill*.55')
  {
   await shot('inspect','poseAt();me.inspect=.74')
   await shot('aim','poseAt();me.zoom=1')
   await shot('bay','poseAt(0,12.15,-18,0,.046)')
   await shot('operator','poseAt();Object.assign(Ke.find(q=>q!==me),{x:-.55,z:16.7,yaw:2.8,hp:100})')
   {
    for(const [id,name] of [[3,'foundry'],[6,'dustbowl'],[14,'crossroads'],[1,'blackwater'],[5,'coldfront'],[0,'return']])await shot(name,'poseAt('+id+')')
   }
  }
 }
 {
  stats.graphics=await run(`(()=>{
   const assets=[],batches=[]
   _n.traverse(o=>{
    if(o.isInstancedMesh)batches.push([o.name,o.count])
    if(o.isMesh&&o.material.isMeshStandardMaterial&&o.material.vertexColors&&!o.material.name)assets.push(o.geometry.index.count/3)
   })
   const result={batches,assets,compressed:Pt.extensions.has('WEBGL_compressed_texture_s3tc'),attach:lc.castShadow,environment:_n.environment.mapping,filmic:Pt.toneMapping===Pf,poses:[],gaps:0}
   for(const id of weaponIds){
    Object.assign(me,{kit:id,slot:id>=40?1:0,swap:0,sprint:0,slide:0,zoom:0,crouch:0,inspect:0})
    const rig=$a[catalog[id].rig]
    const signature=[],duration=jt[id].refill
    let verts=0
    for(let k=0;k<=24;k++){
     me.reload=duration*(1-k/24)
     const t=me.reload
     uy(me)
     if(!rig.root.visible||!rig.cover.visible||me.reload!==t)throw Error('Pose state '+id)
     rig.root.updateMatrixWorld(true)
     rig.root.traverseVisible(o=>{
      if(o.matrixWorld.elements.some(v=>!Number.isFinite(v)))throw Error('Pose matrix '+id)
      if(k===0&&o.isMesh)verts+=o.geometry.attributes.position.count
     })
     signature.push(+rig.support.wrist.position.y.toFixed(4))
    }
    me.reload=0
    result.poses.push({id,verts,signature,model:catalog[id].name})
   }
   for(const id of [11,49,0,40,8,15,49,20,5,61,71,30,31]){
    me.kit=id;me.slot=id>=40?1:0
    for(let i=0;i<=12;i++){
     me.swap=.38*(1-i/12);uy(me)
     if($a.filter(x=>x.root.visible&&x.cover?.visible).length!==1)result.gaps++
    }
   }
   result.wardrobe=wardrobe.size
   result.signatureCount=new Set(result.poses.map(q=>q.signature.join())).size
   return result
  })()`)
  console.log('poses',stats.graphics.poses.length,'distinct motion samples',stats.graphics.signatureCount,'switch gaps',stats.graphics.gaps)
  save()
  if(stats.graphics.gaps||stats.graphics.signatureCount!==21||stats.graphics.poses.length!==21||stats.graphics.wardrobe>7||!stats.graphics.filmic||!stats.graphics.assets.includes(1224))throw Error('Graphics checks did not pass')
  save()
 }
 stats.assets=await run('Object.fromEntries(Object.entries(It).map(([k,v])=>[k,[v.image?.width,v.image?.height]]))')
 if(stats.errors.length||stats.missing.length)throw Error('Asset or shader failure')
 }finally{await b.close()}
}
server.listen(0,'127.0.0.1',()=>verify().catch(e=>{console.error(e);stats.errors.push(String(e));process.exitCode=1}).finally(()=>{save();server.close()}))
