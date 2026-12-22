// Stable test scene, live DOM controls. No probes are part of the shipped build.
const fs=require('node:fs'),path=require('node:path'),http=require('node:http')
const {chromium}=require('playwright'),assert=require('node:assert/strict')
const root=path.resolve(__dirname,'..')
async function main(){
 const site=http.createServer((req,res)=>{
  const url=req.url.split('?')[0]
  const file=path.resolve(root,'.'+(url==='/'?'/index.html':url))
  if(!file.startsWith(root+path.sep)||!fs.existsSync(file)){res.writeHead(404);return res.end()}
  const type={'.html':'text/html','.css':'text/css','.js':'text/javascript','.jpeg':'image/jpeg','.webp':'image/webp'}
  res.setHeader('Content-Type',type[path.extname(file)]||'application/octet-stream')
  if(url==='/game.js'){
   const hook='return {catalog,defaults,has,pro,part,capacity,modeIs'
   return res.end(fs.readFileSync(file,'utf8').replaceAll('requestAnimationFrame(Ip)','0')
    .replace(hook,'window.inspectTest=src=>eval(src);'+hook))
  }
  fs.createReadStream(file).pipe(res)
 })
 await new Promise(r=>site.listen(0,'127.0.0.1',r))
 const b=await chromium.launch({executablePath:process.env.CHROMIUM||undefined,args:['--disable-webgl','--disable-dev-shm-usage']})
 try{
  const page=await b.newPage({viewport:{width:1120,height:630}})
  const errors=[]
  page.on('pageerror',err=>errors.push(String(err)))
  await page.goto('http://127.0.0.1:'+site.address().port)
  const run=src=>page.evaluate(s=>window.inspectTest(s),src)
  const key=async k=>{await page.keyboard.press(k);await run('Cy(1/120)')}
  await page.click('#home [data-view=class]')
  await page.selectOption('[data-field=primary]','13')
  await page.selectOption('[data-field=secondary]','42')
  await page.click('#desk .kitnav [data-view=perks]')
  for(const id of [3,9,22])await page.click('[data-perk="'+id+'"]')
  await page.click('#desk .kitnav [data-view=class]')
  assert.equal(await page.locator('[data-sheet]').count(),2)
  await page.click('#close')
  await page.click('#play');await page.click('#queueStart')
  if(await page.isVisible('#altcapture'))await page.click('#altcapture')
  await run('zn=0;Vt=1;for(const q of Ke)q.brain.look=100;null')
  const hud=()=>run(`(()=>{const draw=fe.fillText,lines=[];fe.fillText=t=>lines.push(t);try{Kr(0)}finally{fe.fillText=draw}return lines.join(' ')})()`)
  const labels=await hud()
  for(const name of ['P90','M9','Marathon','Hardline','Resilience','UAV','CARE PACKAGE','ATTACK HELICOPTER','0/200'])assert.ok(labels.includes(name),name)
  await key('2');assert.equal(await run('rt[0].kit'),42)
  await run('rt[0].swap=0');await key('1')
  assert.equal(await run('rt[0].kit'),13)
  await run('const u=rt[0];u.swap=0;u.ammo[13]=2;drop({...coords(u),kit:13,ammo:5})')
  assert.match(await hud(),/REFILL P90/)
  await key('e');assert.equal(await run('rt[0].ammo[13]'),50)
  await run('drop({...coords(rt[0]),kit:8,ammo:22})')
  await key('e');assert.deepEqual(await run('[rt[0].kit,rt[0].slots,rt[0].ammo[8]]'),[8,[8,42],22])
  console.log('HUD names, slots, Hardline threshold, E refill and E exchange passed')
  for(let i=0;i<20;i++){
   const slot=+(i>=10)
   await run(`match.areas=[];match.fx=[];rt[0].gear=[1,1];rt[0].load.gear=[${i%10},${i%10}];rt[0].toolDelay=0;null`)
   await key(slot?'x':'g')
   assert.equal(await run('match.areas.find(a=>a.kind==="throw")?.power'),i)
   assert.equal(await run('rt[0].gear['+slot+']'),0)
   const result=await run(`(()=>{const a=match.areas[0],q=Ke[1];Object.assign(q,coords(a),{hp:100,safe:0});Vt=a.until+.001;processEffects(.01);return {fx:match.fx.length,kinds:match.areas.map(a=>a.kind),next:!!rt[0].beacon,blind:q.blind>Vt,stun:q.slow>Vt,hack:q.hack>Vt}})()`)
   assert.ok(result.fx||result.kinds.length||result.next,'land '+i)
   if(i===10)assert.ok(result.blind)
   if(i===11)assert.ok(result.stun)
   if(i===14)assert.ok(result.hack)
   if(i===4){await key('g');assert.ok(await run('match.fx.length>0'))}
  }
  console.log('G and X fired all 20 equipment actions. Blind, stun, EMP and remote activation passed.')
  await run('match.areas=[];match.drops=[];rt[0].streak=0;rt[0].tokens=[];rt[0].earned=[];rt[0].load.streaks=[0,3,5];for(let j=0;j<5;j++){const q=Ke[1];q.hp=100;q.safe=0;damage(rt[0],q,110,true)};null')
  assert.deepEqual(await run('rt[0].tokens'),[0,3,5])
  await key('3');assert.ok(await run('activeSupport(rt[0],0)'))
  await key('4');assert.ok(await run('match.drops.some(d=>d.crate)'))
  await key('5');assert.ok(await run('match.areas.some(a=>a.kind==="guard")'))
  assert.deepEqual(await run('rt[0].tokens'),[])
  await run('match.drops=match.drops.filter(d=>d.crate);null')
  await key('e');assert.equal(await run('rt[0].tokens.length'),1)
  // Check the effects themselves in isolation, including utility that leaves no blast.
  const checked=await run(`(()=>{
    const p=rt[0],q=Ke[1],list=[]
    for(const r of Ke.slice(2))r.hp=0
    for(let id=0;id<20;id++){
      match.areas=[];match.fx=[];match.drops=[]
      Object.assign(p,{x:0,z:20,safe:0,beacon:null,gear:[0,0]})
      Object.assign(q,{x:0,z:18.6,hp:100,safe:0,blind:0,slow:0,hack:0,tagged:0})
      p.load.gear=[id%10,id%10];p.ammo[p.kit]=0
      const aim={...coords(q),power:id}
      if(id===2){
        p.toolDelay=0;p.gear[0]=1;p.yaw=p.pitch=0
        throwItem(p,0)
        const a=match.areas[0]
        Vt=a.start-.015;processEffects(.01)
        if(q.hp!==100)throw Error('Blade hit before release')
        Vt=a.until+.01
      }else land(p,aim)
      processEffects(.01)
      if(id===4)throwItem(p,0)
      let ok
      if(id<10)ok=q.hp<100
      if(id===10)ok=q.blind>Vt
      if(id===11)ok=q.slow>Vt
      if(id===12)ok=obscured(p,q)
      if(id===13)ok=q.brain.plan===.55
      if(id===14)ok=blockedRadar(q)
      if(id===15)ok=q.slow>Vt&&q.hp<100
      if(id===16||id===19)ok=q.tagged>Vt
      if(id===17){cp(p,false);ok=Dt(p,aim)<.01&&!p.beacon}
      if(id===18)ok=p.ammo[p.kit]===capacity(p)&&p.gear.every(Boolean)
      if(!ok)throw Error('No effect for '+id)
      list.push(id)
    }
    return list
  })()`)
  assert.equal(checked.length,20)
  console.log('All 20 individual utility outcomes passed')
  const features=await run(`(()=>{
    const p=rt[0],q=Ke[1],hits=[]
    const check=(value,text)=>{if(!value)throw Error(text)}
    for(const t of Ke)t.hp=0
    Object.assign(p,{hp:100,x:0,z:20,y:0,yaw:0,pitch:0,zoom:0,move:0,ground:true,safe:0,swap:0,reload:0,spread:0,kicker:0})
    match.areas=[];match.drops=[];match.fx=[]
    const unique=new Set()
    for(const id of weaponIds){
      const gun=catalog[id]
      equip(p,{...baseClass(0),primary:id>=40?0:id,secondary:id>=40?id:40})
      p.slot=+(id>=40);p.kit=id;p.kick=p.kicker=p.spread=p.flash=p.land=0
      const name=gun.name
      const shapes=[]
      for(const phase of [0,.25,.5,.75,1]){
        p.zoom=phase
        uy(p)
        const rig=$a[gun.rig]
        rig.root.updateMatrixWorld(true)
        check(rig.cover&&rig.cover.sight>0,'missing '+name)
        let min=Infinity,max=-Infinity,faces=0
        rig.cover.traverseVisible(obj=>{
          if(!obj.isMesh)return
          obj.geometry.computeBoundingBox()
          const b=obj.geometry.boundingBox
          min=Math.min(min,b.min.z);max=Math.max(max,b.max.z)
          faces+=obj.geometry.index.count/3
        })
        check(max-min>.14&&max-min<1.65&&faces>1900,'mesh bounds '+name+' '+[min,max,faces])
        if(phase===0)unique.add([min,max,faces,rig.cover.sight].join('/'))
        if(phase===1)check(Math.abs(rig.root.position.y+rig.cover.sight)<.001,'sight alignment '+name)
        shapes.push(rig.root.position.x)
      }
      check(new Set(shapes).size===5,'discontinuous aim '+name)
      p.zoom=0
      if(gun.samples===1)continue
      const speed=scatterRadius(p);p.move=1;check(scatterRadius(p)>speed,'fixed spread');p.move=0
      const r=p.shots,ammo=p.ammo[id],acc=p.hits
      Object.assign(q,{x:0,z:18.4,y:0,hp:400,safe:0})
      p.kicker=p.spread=0
      Ay(p);const near=400-q.hp
      check(near>0&&p.shots===r+1&&p.ammo[id]===ammo-1&&p.hits===acc+1,'one trigger '+name)
      q.hp=400;q.z=11;p.kicker=p.spread=0
      Ay(p);check(400-q.hp<near,'no range falloff '+name)
      hits.push([name,Math.round(near),Math.round(400-q.hp)])
      q.hp=0
    }
    check(unique.size===weaponIds.length,'shared body signature '+unique.size)
    equip(p,{...baseClass(0),gear:[2,2]});p.yaw=p.pitch=p.kicker=0
    p.toolDelay=0;match.areas=[];p.queuedTool=null
    Object.assign(q,{hp:100,safe:0,x:.91,z:14,y:0})
    throwItem(p,0);const a=match.areas[0]
    Vt=a.until+.003;processEffects(.01)
    const miss=match.areas.find(a=>a.kind==='blade')
    check(q.hp===100&&miss,'knife splash on miss')
    Object.assign(p,coords(miss));processEffects(.01)
    check(p.gear[0]===1&&!match.areas.includes(miss),'miss recovery')
    p.x=0;p.z=20;p.toolDelay=0
    q.x=0;q.z=15;q.safe=0
    throwItem(p,0);throwItem(p,1)
    check(p.queuedTool===1,'buffered second throw')
    for(let j=0;j<64;j++){Vt+=1/120;processEffects(1/120);action(p,{})}
    check(q.hp===0&&p.gear.every(n=>n===0)&&match.areas.some(a=>a.power===12),'direct hit and buffered smoke')
    return {unique:unique.size,damage:hits}
  })()`)
  console.log('Model bounds, sight alignment, pose continuity, shotgun damage near/far, knife hit, miss, pickup and queue',features)
  const live=await run(`(()=>{
    Tu(false);setup.size=4;book.mode=0;book.map=0;setup.target=30;launch();zn=0
    let frames=0,friend=false,enemyCall=false,casts=0
    const called=new Set()
    for(let i=0;i<37000&&Je==='play';i++){
      Cy(1/120)
      if(i%30===0){
       for(const c of match.calls)if(!c.down&&c.by){
        called.add(c.by+'-'+c.time)
        if(Ke[c.by].team===rt[0].team)friend=true
        else enemyCall=true
       }
       if(match.areas.some(a=>a.kind==='throw'))casts++
      }
      if(i%1200===0){Kr(.01);frames++}
    }
    return [Je,an,frames,friend,enemyCall,called.size,casts]
  })()`)
  assert.equal(live[0],'end')
  console.log('Full bot match, score, sampled frames, allied / enemy calls, call count and throw samples',live)
  assert.deepEqual(errors,[])
  console.log('Earned three rewards and used 3, 4, 5 and E through the keyboard')
 }finally{await b.close();site.close()}
}
main().catch(e=>{console.error(e);process.exitCode=1})
