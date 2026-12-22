// Fixed ticks, real browser key/mouse events. Only the local test script is instrumented.
const {chromium,firefox}=require('playwright'),assert=require('node:assert/strict')
const fs=require('node:fs'),path=require('node:path'),http=require('node:http')
const root=path.resolve(__dirname,'..'),kind=process.argv[2]||'safe'
async function main(){
 const site=http.createServer((req,res)=>{
  const u=new URL(req.url,'http://localhost'),file=path.resolve(root,'.'+(u.pathname==='/'?'/index.html':u.pathname))
  if(!file.startsWith(root+path.sep)||!fs.existsSync(file)){res.writeHead(404);return res.end()}
  res.setHeader('Content-Type',({'.png':'image/png','.html':'text/html','.jpeg':'image/jpeg','.js':'text/javascript','.css':'text/css','.webp':'image/webp'})[path.extname(file)]||'application/octet-stream')
  if(u.pathname==='/game.js'){
   const entry='return {catalog,defaults,has,pro,part,capacity,modeIs'
   return res.end(fs.readFileSync(file,'utf8').replaceAll('requestAnimationFrame(Ip)','0')
    .replace(entry,'window.runTest=code=>eval(code);'+entry))
  }
  fs.createReadStream(file).pipe(res)
 })
 await new Promise(r=>site.listen(0,'127.0.0.1',r))
 let b
 try{
  b=kind==='firefox'?await firefox.launch():await chromium.launch({executablePath:process.env.CHROMIUM||undefined,args:['--disable-dev-shm-usage','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--use-angle=swiftshader']})
  const page=await b.newPage({viewport:{width:1280,height:720}}),errors=[]
  page.on('pageerror',e=>{console.log(e);errors.push(e)})
  const run=code=>page.evaluate(s=>window.runTest(s),code)
  const key=async k=>{await page.keyboard.press(k);await run('Cy(1/120)')}
  const shot=async name=>{
   const lines=await run(`(()=>{const list=[],draw=fe.fillText;fe.fillText=function(t,...rest){list.push(t);draw.call(this,t,...rest)};try{Kr(0)}finally{fe.fillText=draw}return list.join(" ")})()`)
   if(process.env.CAPTURES)await page.screenshot({path:path.join(process.env.CAPTURES,kind+'-'+name+'.png')})
   return lines
  }
  await page.goto('http://127.0.0.1:'+site.address().port+'/'+(kind==='webgl'?'':'?safe=1'))
  await page.waitForSelector('#home',{timeout:90000})
  assert.equal(await run('Cn'),kind!=='webgl')
  await page.click('#play');await page.click('#queueStart')
  if(await page.isVisible('#altcapture'))await page.click('#altcapture')
  await run(`zn=0;Vt=4
    window.me=rt[0];window.foe=Ke[1];window.ally=Ke[2]
    for(const q of Ke){q.safe=0;q.brain.look=100}
    Object.assign(me,{x:0,z:20,yaw:0,pitch:0})
    window.aimTest=a=>{me.yaw=Math.atan2(a.x-me.x,me.z-a.z);me.pitch=Math.atan2((a.y||.85)-Jn(me),Dt(me,a));me.kicker=0;me.spread=0}
    window.callTest=(q,id)=>{q.tokens=[id];q.botCall=0;action(q,{})}
    window.resetTest=()=>{match.fx=[];match.calls=[];match.areas=[];match.drops=[];me.tokens=[];me.hack=0;me.hp=100}
    null`)
  assert.deepEqual(await run('[weaponIds.length,Object.keys(perks).length,rewardIds.length,tiers.flat().length]'),[21,6,7,6])
  const migration=await run(`cleanSave({active:3,classes:[null,null,null,{name:'Legacy',primary:20,secondary:51,perks:[7,13,17],streaks:[0,3,9],gear:[4,7]}],totals:{Matches:9}})`)
  assert.equal(migration.active,3);assert.equal(migration.totals.Matches,9)
  assert.deepEqual(migration.classes[3],{name:'Legacy',primary:20,secondary:40,gear:[4,7],perks:[3,25,20],streaks:[0,3,7],camo:[0,0],parts:[0,0,0],skin:3})
  console.log(kind,'catalogue and legacy save migration passed')
  const beta=await run(`(()=>{
   const check=(ok,name)=>{if(!ok)throw Error(name)}
   const p=me,q=foe
   check(weaponIds.every(id=>ratings(catalog[id],p.load,0).every(n=>Number.isFinite(n)&&n>0&&n<=100)),'rating range')
   const speed=(id,perks)=>{p.kit=id;p.load.perks=perks;return moving(p,{},1/120,7)}
   check(speed(74,[])<.8*speed(0,[]),'heavy mobility')
   check(speed(0,[25])>speed(0,[]),'Lightweight')
   const sprint=perks=>{p.load.perks=perks;p.sprint=0;up(p,{sprint:true,x:0,z:1},1/120);return p.sprint}
   check(sprint([3])>sprint([]),'Marathon')
   p.load.perks=[9];check(requirement(p,7)===600,'Hardline')
   equip(p,{...baseClass(0),parts:[7,5,0],perks:[5,9,20]})
   check(part(p,7)&&capacity(p)===39,'Bling')
   const old=coords(q);Object.assign(q,{x:p.x+4,z:p.z,move:1,lastFire:-99})
   check(radar(p,q),'Awareness');p.load.perks=[];check(!radar(p,q),'moving radar regression')
   q.load.perks=[22];q.hp=100;damage(p,q,100,false,'area');check(q.hp===35,'Resilience')
   land(p,{...coords(q),power:11});check(Math.abs(q.slow-Vt-1.75)<.001,'stun resistance')
   q.load.perks=[];q.hp=100;q.slow=0
   p.kit=74
   const loc=Lt(q.x-2,1,q.z)
   impact(p,ki(p),loc.clone().sub(ki(p)).normalize(),loc,null,false)
   check(q.hp>0&&q.hp<100,'splash radius')
   Object.assign(q,old,{hp:100});p.sprint=0
   const shots=(id,hold)=>{
    p.kit=id;p.ammo[id]=catalog[id].mag;p.cool=p.swap=p.reload=p.burst=0;p.fireLatch=false
    const before=p.shots
    for(let k=0;k<85;k++){Vt+=1/120;Ey(p,{kit:-1,x:0,z:0,yaw:0,pitch:1,fire:hold||k===0},1/120)}
    return p.shots-before
   }
   const counts=[shots(0,true),shots(5,false),shots(5,true),shots(42,true)]
   check(counts[0]>4&&counts[1]===3&&counts[2]===3&&counts[3]===1,'cadence '+counts)
   equip(p,baseClass(0));p.cool=p.kicker=p.spread=p.pendingFire=0;p.fireLatch=false;p.pitch=0
   p.streak=0;p.earned=[];resetTest()
   return counts
  })()`)
  console.log(kind,'all six perk effects, splash, movement and fire cycles',beta)
  // Earn three charges, keep them after respawn, check failed calls retain the charge.
  await run(`for(let k=0;k<7;k++){foe.safe=0;foe.hp=100;damage(me,foe,145)};damage(foe,me,200);cp(me,false);me.hack=Vt+1;null`)
  await key('3');assert.deepEqual(await run('me.tokens'),[0,3,7])
  await run('me.hack=0;me.x=0;me.z=20;me.safe=0;me.yaw=me.pitch=0;qs=[];foe.hp=100;match.drops=[];null')
  await key('3');assert.ok(await run('activeSupport(me,0)'))
  await key('4');assert.ok(await run('nearest(me).crate'))
  await key('e')
  const bonus=await run('me.tokens.at(-1)')
  await key([0,3,7].includes(bonus)?String([0,3,7].indexOf(bonus)+3):'t')
  assert.deepEqual(await run('me.tokens'),[7])
  await key('5');assert.ok(await run('activeSupport(me,7)'))
  console.log(kind,'earned calls, respawn, disruption, crate claim and bonus passed')
  await run(`resetTest();me.load=baseClass(0);me.kit=0;me.ammo[0]=30
   callTest(ally,0);callTest(foe,2)
   window.vehicle=match.areas.at(-1);vehicle.phase=-1.35;fly(vehicle);aimTest(vehicle)
   null`)
  assert.ok(await run('blockedRadar(me)&&activeSupport(me,0)'))
  const feed=await shot('support')
  for(const label of ['FRIENDLY','ENEMY','COUNTER-UAV','SHOOT DOWN','OFFLINE'])assert.ok(feed.includes(label),label+' missing in '+feed)
  await page.mouse.move(640,360);await page.mouse.down()
  await run('for(let i=0;i<105&&vehicle.hp>0;i++){aimTest(vehicle);Cy(1/120)};null')
  await page.mouse.up()
  assert.ok(await run('vehicle.hp===0&&!blockedRadar(me)&&activeSupport(me,0)'))
  assert.match(await shot('restored'),/COUNTER-UAV DOWN/)
  console.log(kind,'friendly / enemy messages, mouse shootdown and radar recovery passed')
  await run(`resetTest();callTest(foe,7);vehicle=match.areas[0];vehicle.phase=-.45;fly(vehicle);aimTest(vehicle);null`)
  assert.match(await shot('chopper'),/ENEMY ATTACK HELICOPTER/)
  assert.equal(await run('Cn||supportPool.get("helicopter")[0].visible'),true)
  const mechanics=await run(`(()=>{
   const result=[]
   for(const id of [0,2,5,7,12]){
    resetTest();callTest(foe,id)
    const a=match.areas[0]
    if(a.kind==='guard')Object.assign(a,{x:0,z:17})
    else{a.phase=.9;fly(a)}
    for(const q of Ke)q.safe=q===me?0:5
    const before=me.hp;a.next=Vt;processEffects(.01)
    if(a.power&&!(me.hp<before))throw Error('no effect '+id)
    aimTest(a);me.ammo[0]=30
    for(let k=0;k<20&&a.hp;k++){aimTest(a);Ay(me)}
    if(a.hp||!match.calls[0].down)throw Error('shootdown '+id)
    const after=me.hp;processEffects(.01)
    if(match.areas.length||me.hp!==after)throw Error('lingering support '+id)
    result.push(id)
   }
   resetTest();callTest(ally,0);const a=match.areas[0];a.phase=.9;fly(a);aimTest(a);Ay(me)
   if(a.hp!==a.maxHp)throw Error('friendly fire')
   Vt=a.until+.1;processEffects(.01)
   if(activeSupport(me,0))throw Error('UAV did not expire')
   return result
  })()`)
  assert.deepEqual(mechanics,[0,2,5,7,12])
  console.log(kind,'all five destructible rewards, damage, friendly fire and expiry passed')
  await run('resetTest();me.pitch=me.yaw=0;me.gear=[1,1];me.toolDelay=me.reload=me.swap=0;null')
  await key('g');await run('Vt+=.44;processEffects(.01);null')
  assert.match(await shot('throw'),/Frag  \/  THROWN/)
  await run('Vt+=.75;processEffects(.01);null')
  await key('x');await run('Vt+=.36;processEffects(.01);null')
  assert.match(await shot('flash'),/Flashbang  \/  THROWN/)
  assert.equal(await run('Cn'),kind!=='webgl')
  assert.deepEqual(errors,[])
  console.log(kind,'both utility slots visible in flight')
 }finally{await b?.close();site.closeAllConnections();site.close()}
}
main().catch(e=>{console.error(e);process.exitCode=1})
