// Offline art export. Serve a local build at the specified URL, then run with a
// Chromium executable and Playwright available. Nothing is injected into the release.
const {chromium}=require('playwright'),fs=require('fs'),path=require('path')
const root=path.resolve(__dirname,'..')
const out=path.resolve(process.argv[3]||'art-src')
fs.mkdirSync(out,{recursive:true})
const bake=()=>{
 if(Cn)throw Error('WebGL 2 required for art export')
 by({...Ie,rule:0,map:0,size:1});zn=0
 const W=896,H=504,p=rt[0],canvas=Kn(W*3,H*2),ctx=canvas.getContext('2d')
 Pt.setSize(W,H,false);Pt.setScissorTest(false);Pt.setClearColor(0,0)
 Pt.setViewport(0,0,W,H);za.aspect=16/9
 window.renderSheet=id=>{
  ctx.clearRect(0,0,canvas.width,canvas.height)
  Object.assign(p,{kit:id,load:baseClass(0),slot:0,yaw:.32,swayX:0,swayY:0,slide:0})
  const gun=catalog[id],rig=$a[gun.rig],small=[4,5].includes(gun.type)
  let faces=0,materials=new Set()
  for(let j=0;j<6;j++){
   p.zoom=+(j===1);p.inspect=j===2?.74:0;p.reload=j===3?gun.refill*.59:0;p.sprint=j===4?1:0
   uy(p,1.7)
   za.fov=58-(gun.rig===2?21:5)*p.zoom
   rig.left.visible=j!==5
   if(rig.cover.glove)rig.cover.glove.visible=j!==5
   if(j===5){
    const k=rig.root
    k.rotation.set(.015,1.45,.019,'YXZ')
    const bounds=[Infinity,-Infinity,Infinity,-Infinity]
    k.position.set(0,0,0);k.updateMatrixWorld(true)
    k.traverseVisible(o=>{
     if(!o.isMesh)return
     faces+=(o.geometry.index?.count||o.geometry.attributes.position.count)/3
     materials.add(o.material.name)
     o.geometry.computeBoundingBox()
     const b=o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld)
     bounds[0]=Math.min(bounds[0],b.min.x);bounds[1]=Math.max(bounds[1],b.max.x)
     bounds[2]=Math.min(bounds[2],b.min.y);bounds[3]=Math.max(bounds[3],b.max.y)
    })
    const [x,X,y,Y]=bounds
    za.fov=12
    k.position.set(-(X+x)/2,-(Y+y)/2,-Math.max((X-x)*.5625,Y-y)*5.4)
    lc.position.set(-1,2,2)
   }
   za.updateProjectionMatrix()
   Pt.clear();Pt.render(Ui,za)
   ctx.drawImage(gt,(j%3)*W,Math.floor(j/3)*H)
   clearPaint()
  }
  return {name:gun.name,faces,materials:materials.size,png:canvas.toDataURL(),webp:canvas.toDataURL('image/webp',.94)}
 }
}
;(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM,args:['--no-sandbox','--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-dev-shm-usage']})
 try{
  const p=await b.newPage({viewport:{width:896,height:504}})
  p.on('pageerror',e=>console.error(e))
  p.on('console',m=>{if(m.type()==='error')console.error(m.text().slice(0,300))})
  await p.addInitScript(()=>{const request=window.requestAnimationFrame.bind(window);window.requestAnimationFrame=fn=>document.querySelector('#home')?.hidden===false&&fn.length===1?0:request(fn)})
  await p.route(/\/game\.js(?:\?.*)?$/,r=>r.fulfill({contentType:'text/javascript',body:fs.readFileSync(path.join(root,'game.js'),'utf8')
   .replace('powerPreference: "high-performance", alpha: false','powerPreference: "high-performance", alpha: true')
   .replace('return {catalog,defaults,has,pro,part,capacity,modeIs',()=> 'window.prepareArt='+(process.env.GLOVE?require('./glove.cjs'):bake).toString()+';return {catalog,defaults,has,pro,part,capacity,modeIs')}))
  await p.goto(process.argv[2],{timeout:120000})
  await p.waitForSelector('#home',{timeout:120000})
  if(process.env.GLOVE){
   const webp=await p.evaluate(()=>window.prepareArt())
   fs.writeFileSync(path.join(root,'assets','cast.webp'),Buffer.from(webp.split(',')[1],'base64'))
   return
  }
  await p.evaluate(()=>window.prepareArt())
  const ids=await p.evaluate(()=>[...document.querySelectorAll('[id^=pose-]')].map(s=>Number(s.id.slice(5))))
  for(const id of ids){
   if(process.env.IDS&&!process.env.IDS.split(",").includes(String(id)))continue
   const n='kit'+String(id).padStart(2,'0')
   if(process.env.SKIP&&fs.existsSync(path.join(out,n+'.json')))continue
   const {webp,png,...stats}=await p.evaluate(k=>window.renderSheet(k),id)
   fs.writeFileSync(path.join(root,'assets',n+'.webp'),Buffer.from(webp.split(',')[1],'base64'))
   fs.writeFileSync(path.join(out,n+'.png'),Buffer.from(png.split(',')[1],'base64'))
   fs.writeFileSync(path.join(out,n+'.json'),JSON.stringify(stats))
   console.log(n,stats.name,stats.faces,new Date().toISOString())
  }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
