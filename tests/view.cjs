// Verify the actual rendered world at the reported viewport. The hooks below
// are injected into the local test tab only and never ship in the game.
const {chromium,firefox}=require('playwright')
const assert=require('node:assert/strict')
const path=require('node:path'), fs=require('node:fs'), http=require('node:http')
const base=path.resolve(__dirname,'..')
const root=process.env.CAPTURES
const site=http.createServer((req,res)=>{
 const u=new URL(req.url,'http://localhost')
 const file=path.resolve(base,'.'+(u.pathname==='/'?'/index.html':u.pathname))
 if(!file.startsWith(base+path.sep)||!fs.existsSync(file)){res.writeHead(404);return res.end()}
 res.setHeader('Content-Type',({'.png':'image/png','.html':'text/html','.jpeg':'image/jpeg','.js':'text/javascript','.css':'text/css','.webp':'image/webp'})[path.extname(file)]||'application/octet-stream')
 if(u.pathname==='/game.js'){
  const entry='return {catalog,defaults,has,pro,part,capacity,modeIs'
  return res.end(fs.readFileSync(file,'utf8').replaceAll('requestAnimationFrame(Ip)','0')
   .replace(entry,'window.runTest=code=>eval(code);'+entry))
 }
 fs.createReadStream(file).pipe(res)
})
const cases=process.argv.slice(2)
async function exercise(kind){
 const ff=kind==='firefox',compat=ff||kind==='safe'||kind==='images'||kind==='network'
 const b=ff?await firefox.launch():await chromium.launch({executablePath:process.env.CHROMIUM||undefined,args:['--no-sandbox','--disable-dev-shm-usage','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--use-angle=swiftshader']})
 try{
  const p=await b.newPage({viewport:{width:1366,height:605}})
  p.setDefaultTimeout(90000)
  const run=code=>p.evaluate(c=>window.runTest(c),code)
  const errors=[]
  p.on('pageerror',e=>{errors.push(e.message);console.error(e)})
  const shot=async id=>{
   if(root)await p.screenshot({path:path.join(root,kind+'-'+id+'.png')})
  }
  // The general WebP outage includes both the 3D pose sheets and fallback hands.
  if(kind==='images')await p.route('**/*.webp',r=>r.abort())
  if(kind==='network'){
   await p.route('**/art-floor.jpeg',r=>r.abort())
   await p.route('**/*.ttf',r=>r.abort())
  }
  if(ff)await p.route(/kit[0-9]+\.webp/,r=>r.abort())
  await p.goto('http://127.0.0.1:'+site.address().port+'/'+(compat&&!ff?'?safe=1':''))
  await p.waitForSelector('#home')
  assert.equal(await run('Cn'),compat)
  const click=s=>p.locator(s).first().click({force:true})
  await click('#home [data-view=class]')
  await click('[data-class="3"]')
  await p.waitForFunction(()=>document.querySelectorAll('.kit-profile img').length===2&&[...document.querySelectorAll('.kit-profile img')].every(i=>i.complete&&i.naturalWidth>0))
  const view=await p.evaluate(()=>[...document.querySelectorAll('.kit-profile img')].map(img=>{
   const id=+img.parentNode.nextElementSibling.dataset.sheet
   const rect=img.parentNode.getBoundingClientRect(),src=img.getBoundingClientRect()
   const canvas=document.createElement('canvas');canvas.width=64;canvas.height=36
   const ctx=canvas.getContext('2d')
   ctx.drawImage(img,Math.round((rect.x-src.x)/rect.width)*320,Math.round((rect.y-src.y)/rect.height)*180,320,180,0,0,64,36)
   return [id,rect.height>95,ctx.getImageData(0,0,64,36).data.some((n,i)=>i%4===3&&n>128)]
  }))
  assert.deepEqual(view,[[20,true,true],[49,true,true]])
  await shot('loadouts')
  await click('#desk [data-back]');await click('#play');await click('#queueStart')
  if(await p.isVisible('#altcapture'))await click('#altcapture')
  await run('zn=0;Vt=1;for(const q of Ke)q.brain.look=100;for(let j=0;j<30;j++)Cy(1/120);null')
  const frame=async name=>{
   const stats=await run(`(()=>{
    Kr(0)
    const box=Kn(32,16).getContext('2d')
    box.drawImage(Cn?Ct:gt,0,0,32,16)
    const pixels=box.getImageData(4,4,24,8).data
    const tones=new Set()
    let filled=0
    for(let i=0;i<pixels.length;i+=4)if(pixels[i+3]>245){filled++;tones.add(pixels[i]>>2)}
    return [rt[0].hp,rt[0].kit,rt[0].respawn,Cn,tones.size,filled]
   })()`)
   console.log(kind,name,stats)
   assert.ok(stats[4]>6&&stats[5]>180,'missing scene: '+name)
   await shot(name)
   return stats
  }
  await frame('spawn')
  if(!compat&&kind!=='webgl'){
   const state=await run('[Vt,rt[0].kit,rt[0].hp,rt[0].deaths,er]')
   if(kind==='blank'){
    await run("const render=Pt.render;Pt.render=()=>{};beginViewCheck();for(let j=0;j<3;j++)Kr(0);Pt.render=render;null")
   }else if(kind==='lost'){
    await run('Pt.forceContextLoss()')
   }else if(kind==='manual'){
    await p.keyboard.press('Escape');await p.waitForSelector('#paused')
    await click('#repairView')
   }else throw Error('Unknown test '+kind)
   await p.waitForFunction(()=>window.runTest('Cn&&!repairingView'),null,{polling:80})
   assert.deepEqual(await run('[Vt,rt[0].kit,rt[0].hp,rt[0].deaths,er]'),state)
   if(kind==='manual')await click('#resume')
   if(await p.isVisible('#altcapture'))await click('#altcapture')
   await frame('recovered')
  }
  await run('rt[0].safe=0;damage(Ke[1],rt[0],120,false);null')
  assert.ok(await run('!!replay'))
  await frame('replay')
  await run('for(let i=0;i<330&&rt[0].respawn>.105;i++)Cy(1/120)')
  const dead=await frame('eliminated')
  assert.ok(dead[0]<=0&&dead[2]>.05&&dead[2]<.15)
  await run('for(let i=0;i<28;i++)Cy(1/120)')
  const live=await frame('respawn')
  assert.equal(live[0],100);assert.equal(live[1],20)
  await p.keyboard.press('2')
  await run('for(let i=0;i<60;i++)Cy(1/120)')
  assert.equal((await frame('secondary'))[1],49)
  assert.deepEqual(errors,[])
 }finally{await b.close()}
}
;(async()=>{
 await new Promise(r=>site.listen(0,'127.0.0.1',r))
 try {for(const kind of cases.length?cases:['safe','webgl','blank','lost','manual'])await exercise(kind)}
 finally {site.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
