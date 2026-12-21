// Run after building. Uses only a loopback static server and an isolated test browser.
// Tests inject probes into the intercepted script in memory. The distribution has no test globals.
const {chromium}=require('playwright'),assert=require('node:assert/strict')
const fs=require('node:fs'),path=require('node:path'),http=require('node:http')
const root=path.resolve(__dirname,'..')
async function run(){
 const site=http.createServer((req,res)=>{
  const url=req.url.split('?')[0]
  const file=path.resolve(root,'.'+(url==='/'?'/index.html':url))
  if(!file.startsWith(root+path.sep)||!fs.existsSync(file)){res.writeHead(404);return res.end()}
  res.setHeader('Content-Type',({'.html':'text/html','.css':'text/css','.js':'text/javascript'})[path.extname(file)]||'application/octet-stream')
  fs.createReadStream(file).pipe(res)
 })
 await new Promise(r=>site.listen(0,'127.0.0.1',r))
 let b
 try{
  b=await chromium.launch({executablePath:process.env.CHROMIUM||undefined,args:['--disable-webgl','--disable-dev-shm-usage']})
  const p=await b.newPage({viewport:{width:860,height:500}})
  const errors=[]
  p.on('pageerror',err=>{errors.push(err);console.error(err)})
  await p.route(/\/game\.js(?:\?.*)?$/,async r=>{
   const body=fs.readFileSync(path.join(root,'game.js'),'utf8').replace('return {catalog,defaults,has,pro,part,capacity,modeIs',`window.probe={run:(code)=>eval(code)};return {catalog,defaults,has,pro,part,capacity,modeIs`)
   await r.fulfill({contentType:'text/javascript',body})
  })
  await p.goto('http://127.0.0.1:'+site.address().port)
  const run=code=>p.evaluate(src=>window.probe.run(src),code)
  await p.waitForSelector('#home')
  await p.click('[data-view=class]')
  await p.selectOption('[data-field=primary]','13')
  await p.click('[data-view=perks]')
  await p.click('[data-perk="13"]')
  await p.click('#desknav [data-view=class]')
  await p.selectOption('[data-field=secondary]','33')
  await p.click('#close')
  await p.reload();await p.waitForSelector('#home')
  assert.deepEqual(await run('[current().primary,current().secondary]'),[13,33])
  const results=[]
  for(let i=0;i<20;i++){
   const values=await run(`(()=>{
    book.mode=${i};book.map=${i};launch();zn=0
    for(let j=0;j<480 && Je==="play";j++)Cy(1/120)
    Kr(0)
    const report=[match.mode,match.map,Ke.length,Ke.every(p=>[p.x,p.z,p.hp,p.kit].every(Number.isFinite)),kn.length,Ke[0].slots,match.zones.length]
    Tu(false);return report
   })()`)
   assert.equal(values[0],i);assert.equal(values[1],i);assert.equal(values[3],true);assert.ok(values[4]>5)
   results.push(values);console.log(i,values.join(' / '))
  }
  const probed=await run(`(()=>{
   book.map=0;book.mode=0;launch();zn=0
   const a=Ke[0],b=Ke[1];b.safe=0
   for(let j=0;j<240;j++)Cy(1/120)
   a.safe=0;damage(b,a,1000,true);Kr(0);const cam=!!replay
   for(let j=0;j<300;j++)Cy(1/120)
   for(const [idx,item] of streaks.entries()){
     match.nuke=null;a.tokens=[idx];a.hack=0;match.emp[a.team]=0;activate(a,idx)
     if(a.tokens.length)throw Error('streak '+idx)
   }
   const victory=match.nuke?.team===a.team
   match.nuke=null
   for(let k=0;k<20;k++){a.load.gear=[k%10,k%10];a.gear=[1,1];a.toolDelay=0;throwItem(a,k<10?0:1)}
   for(let j=0;j<185;j++){Vt+=1/120;processEffects(1/120)}
   for(let k=0;k<80;k++){a.kit=k;Kr(0)}
   a.kit=a.slots[0];yp();const saved=rn.rounds
   Tu(false);return [cam,victory,saved]
  })()`)
  assert.deepEqual(probed,[true,true,1])
  const snd=await run(`(()=>{
   book.mode=2;launch();zn=0;const p=Ke[0]
   Object.assign(p,coords(match.zones[0]));p.use=true
   for(let i=0;i<260;i++){Vt+=1/120;objectiveStep(1/120)}
   const armed=!!match.bomb;Vt+=26;objectiveStep(1/120)
   const score=an[0];resetRound();const round=match.round
   Tu(false);return [armed,score,round]
  })()`)
  assert.deepEqual(snd,[true,1,2])
  const features=await run(`(()=>{
   const results=[]
   function test(condition,label){if(!condition)throw Error(label);results.push(label)}
   function matchFor(mode){
    if(Ke.length)Tu(false)
    book.mode=mode;book.map=0;setup.size=1;book.classes[0]=baseClass(0);book.active=0;launch();zn=0
    for(const q of Ke)q.safe=0
    return [Ke[0],Ke[1]]
   }
   let [p,q]=matchFor(0)
   const input={x:0,z:0,yaw:0,pitch:0,kit:72}
   Ey(p,input,1/120)
   test(p.kit===0,'unowned slot rejected')
   Ey(p,{...input,kit:40},1/120)
   test(p.kit===40&&p.slot===1,'secondary swap')
   const d={kit:61,ammo:4,...coords(p),expire:Vt+1}
   equipDrop(p,d)
   test(p.slots.length===2&&p.kit===61&&d.kit===40,'pickup exchanges weapon')
   p.sprint=1;Vt=2;up(p,{...input,z:1,crouch:true},1/120)
   test(p.slide>0,'slide')
   p.ground=true;p.jumpLatch=true
   up(p,{...input,jump:true,hop:true},1/120)
   test(!p.ground&&p.vy>0,'auto hop')
   for(let i=0;i<25;i++){
    q.safe=0;damage(p,q,500,true);cp(q,true);q.safe=0
   }
   test(p.tokens.join(',')==='0,3,24','three streaks earned')
   activate(p,24);Vt+=5.1;step(.01)
   test(Je==='end'&&Oi===p.team,'nuke victory')
   ;[p,q]=matchFor(6)
   Object.assign(p,coords(match.flags[1]));objectiveStep(.01)
   Object.assign(p,coords(match.zones[0]));objectiveStep(.01)
   test(an[0]===1,'flag capture')
   ;[p,q]=matchFor(3)
   Object.assign(p,coords(match.zones[1]));Vt=3;objectiveStep(3)
   test(match.zones[1].owner===0&&an[0]===1,'zone capture')
   ;[p,q]=matchFor(2)
   Object.assign(p,coords(match.zones[0]));p.use=true;objectiveStep(2.1)
   Object.assign(q,coords(match.zones[0]));q.use=true;objectiveStep(3.1)
   test(an[1]===1&&!match.bomb,'disarm')
   ;[p,q]=matchFor(9)
   damage(p,q,500,true);Object.assign(p,coords(q));processEffects(.01)
   test(an[0]===1,'tag confirmed')
   ;[p,q]=matchFor(12)
   damage(q,p,200,false,'knife');objectiveStep(.1)
   test(match.force===1,'infection conversion')
   ;[p,q]=matchFor(19)
   for(const z of match.zones){Object.assign(p,coords(z));objectiveStep(.1)}
   test(match.force===0&&match.gate===10,'trial completion')
   Tu(false);return results
  })()`)
  console.log(features.join(', '))
  assert.deepEqual(errors,[])
  console.log('All '+results.length+' map/mode pairs, class persistence, killcam, streaks, equipment, score, restart and S&D passed.')
 }finally{if(b)await b.close();site.closeAllConnections();site.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1})
