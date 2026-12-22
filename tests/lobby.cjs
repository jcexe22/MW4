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
  const shot=async name=>{if(process.env.CAPTURES)await page.screenshot({path:path.join(process.env.CAPTURES,name+'.png')})}
  await page.click('#play')
  await page.waitForSelector('#matchQueue')
  assert.equal(await page.locator('#ballot button').count(),3)
  assert.doesNotMatch(await page.innerText('#lineup'),/undefined/i)
  await page.click('#v1')
  await page.fill('#roomText','Blackwater next?')
  await page.click('#roomSend button')
  await page.waitForFunction(()=>document.querySelector('#roomLog').textContent.includes('Vote in'))
  await shot('ballot')
  await page.waitForFunction(()=>window.inspectTest('Je==="play"'),null,{timeout:16000})
  if(await page.isVisible('#altcapture'))await page.click('#altcapture')
  assert.equal(await run('match.map'),1)
  console.log('Seven-second lobby, chat, vote and automatic start passed')
  await run(`window.sceneFor=(mode,count=1)=>{
    Tu(false);book.mode=mode;book.map=0;setup.size=count;launch();zn=0;Vt=3
    window.me=rt[0];window.foe=Ke[1]
    Ty=q=>({kit:-1,x:0,z:0,yaw:q.yaw,pitch:q.pitch})
    Object.assign(me,{x:0,z:20,pitch:0,yaw:0,safe:0})
    Object.assign(foe,{x:0,z:15,pitch:0,yaw:Math.PI,safe:0})
    for(let i=0;i<125;i++)Cy(1/120)
   };sceneFor(0,4)`)
  assert.deepEqual(await run(`[1,3,5,7].map((id,i)=>{
   const q=Ke[id];q.safe=0
   if(i)q.hp=50
   damage(me,q,200,!i);return [me.runScore,me.scoreLabel]
  })`),[[175,'HEADSHOT  +  ONE SHOT ONE KILL   +175'],[325,'DOUBLE KILL   +150'],[500,'TRIPLE KILL   +175'],[700,'QUAD KILL   +200']])
  assert.deepEqual(await run('me.tokens'),[0,3,7])
  await run('Kr(.015)')
  await shot('banner')
  assert.deepEqual(await run(`cp(foe,true);foe.safe=0;scoreEvent(me,foe,'TAG');scoreEvent(me,foe,'TAG');damage(me,foe,15);damage(Ke[2],foe,200);[me.assists,me.score,me.victimId]`),[1,765,7])
  assert.deepEqual(await run('cp(foe,true);damage(foe,me,200);[me.score,me.runScore,me.tokens.length]'),[765,0,3])
  console.log('Stacked bonuses, double/triple/quad, tags, assists and death reset passed')
  assert.deepEqual(await run(`sceneFor(3);foe.hp=0
   for(const zone of match.zones){Object.assign(me,coords(zone));objectiveStep(3)}
   ;[me.kills,me.runScore>=375,me.tokens.includes(0)]`),[0,true,true])
  console.log('Objective-only UAV unlock passed')
  for(const mode of [2,0]){
   await run('sceneFor('+mode+');if(match.mode===0)Ie.target=1;damage(me,foe,160);Cy(1/120);Kr(0)')
   assert.deepEqual(await run('[Je,replay?.win,match.finale?.id,match.finale?.victim,match.finale?.endOfMatch]'),['play',true,0,1,mode===0])
   await shot('winning-'+mode)
   await run("for(let i=0;i<325&&Je==='play';i++)Cy(1/120)")
   if(mode===2)assert.deepEqual(await run('[match.round,match.finale,me.hp,foe.hp]'),[2,null,100,100])
   else assert.equal(await run('Je'),'end')
  }
  console.log('Round and match killcams advanced to the next round and results')
  await page.waitForSelector('#matchQueue',{timeout:10000})
  await page.waitForFunction(()=>document.getElementById('roomLog').innerText.includes('joined.'),null,{timeout:5000})
  await shot('return')
  assert.equal(await run('queueState.again'),true)
  await page.click('#queueBack')
  assert.equal(await page.isVisible('#home'),true)
  assert.deepEqual(errors,[])
  console.log('Automatic return, roster replacement and exit passed')
 }finally{await b.close();site.close()}
}
main().catch(e=>{console.error(e);process.exitCode=1})
