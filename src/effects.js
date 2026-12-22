function commands(p,i){
 const edge=(code,touch)=>{const v=Ba(code)||ls[touch];if(v)ls[touch]=false;return !!v}
 i.use=!!(kt('KeyE')||ls.use);i.pickup=edge('KeyE','pick');i.knife=edge('KeyV','knife')
 i.lethal=edge('KeyG','lethal');i.tactical=edge('KeyX','tactical')
 i.call0=edge('Digit3','call0');i.call1=edge('Digit4','call1');i.call2=edge('Digit5','call2')
 i.bonus=edge('KeyT','bonus');i.hop=book.autoHop
}
function moving(p,input,dt,speed){
 if(p.ground&&input.crouch&&p.sprint>.62&&Vt>p.slideAfter){
  p.slide=.54;p.slideAfter=Vt+1.2
  if(own(p))note('Slides')
 }
 if(input.jump&&p.ground&&input.hop)p.jumpLatch=false
 if(input.jump&&p.ground&&!p.jumpLatch){p.slide=0;if(own(p))note('Jumps')}
 if(p.slide>0){
  input.z=Math.max(.7,input.z)
  speed=3.5+p.slide*11
  p.slide=Math.max(0,p.slide-dt)
 }
 if(part(p,8)&&input.aim)speed*=1.13
 if(p.meleeOnly)speed*=1.22
 else if(!p.prop&&!modeIs(19))speed*=catalog[p.kit].mobility*(has(p,25)?1.045:1)
 return p.down?1:Vt<p.slow?speed*.52:speed
}
const spreadScale=p=>(part(p,7)?.88:1)*(part(p,10)?.94:1)
const zoomFov=p=>catalog[p.kit].fov*(part(p,3)?.65:part(p,11)?.78:part(p,2)?.93:1)
// A short input buffer keeps a click made while coming out of sprint.
// The original automatic cycle still runs on the fixed simulation tick.
function trigger(p,input){
 const gun=catalog[p.kit],fresh=input.fire&&!p.fireLatch
 p.fireLatch=!!input.fire
 if(p.swap||p.reload||p.ammo[p.kit]<=0||p.meleeOnly||p.prop||modeIs(19)){
  p.burst=0;p.pendingFire=0;return false
 }
 if(fresh)p.pendingFire=Vt+.12
 if(p.cool>0||p.sprint>=.65)return false
 const sustained=gun.cycle==='Auto'||!p.human
 if(!p.burst&&!(sustained&&input.fire)&&!(p.pendingFire>Vt))return false
 if(gun.pause&&!p.burst)p.burst=Math.min(3,p.ammo[p.kit])
 if(p.burst)p.burst--
 p.pendingFire=0
 return true
}
const activeSupport=(p,id,hostile=false)=>match.areas.some(a=>a.robot&&a.id===id&&a.hp>0&&a.until>Vt&&enemy(p,Ke[a.by])===hostile)
const blockedRadar=p=>p.hack>Vt||activeSupport(p,2,true)
const aware=(p,q)=>has(p,20)&&q.move>.15&&Dt(p,q)<10
const scanned=(p,q)=>activeSupport(p,0)||q.tagged>Vt||aware(p,q)
function radar(p,q){
 if(blockedRadar(p)||q.safe>0)return false
 return scanned(p,q)||(!part(q,9)&&Vt-q.lastFire<=1.02)
}
function decoyBlips(p,scale){
 for(const a of match.areas)if(a.kind==='decoy'&&enemy(p,Ke[a.by])&&a.until>Vt&&(Vt-a.start)%1.12<.84){
  _c((a.x-p.x)*scale,(a.z-p.z)*scale,4.31,'#ff463e')
 }
}
function useInfo(p,text,time=1.65){
 p.utilityUntil=Vt+time;p.utilityText=text
}
function radio(p,id,down=false){
 match.calls.unshift({by:p.id,id,down,time:Vt})
 match.calls.length=Math.min(4,match.calls.length)
 if(book.announce&&window.speechSynthesis){
  const side=own(p)?'Your':enemy(rt[0],p)?'Enemy':'Friendly'
  speechSynthesis.speak(new SpeechSynthesisUtterance(side+' '+streaks[id][1]+(down?' destroyed':' called in')))
 }
}
function drop(obj){
 match.drops.push({uid:++match.serial,born:Vt,turn:((match.serial*2.39)%ps),y:0,...obj,expire:Vt+23})
 if(match.drops.length>60)match.drops.shift()
}
function equipDrop(p,d){
 if(d.crate){
  if(enemy(p,Ke[d.by])||!streaks[d.reward])return
  p.tokens.push(d.reward)
  const slot=p.load.streaks.indexOf(d.reward)
  useInfo(p,streaks[d.reward][1]+' READY   ['+(slot<0?keyName('T'):slot+3)+']',3)
  tell(p,'CARE PACKAGE CLAIMED');d.expire=0
 }else{
  if(!catalog[d.kit]||modeIs(12,13,14,18,19))return
  if(p.slots.includes(d.kit)){
   p.ammo[d.kit]=capacity(p,d.kit)
   if(p.kit===d.kit)p.reload=0
   tell(p,catalog[d.kit].name+'   AMMO FULL');d.expire=0
  }else{
   const slot=slotFor(d.kit),old={kit:p.slots[slot],ammo:p.ammo[p.slots[slot]]}
   p.slot=slot;p.burst=p.pendingFire=0
   p.slots[p.slot]=p.kit=d.kit
   p.ammo[p.kit]=Le(d.ammo??capacity(p),0,capacity(p))
   p.reload=0;p.inspect=0;p.swap=.32
   if(own(p))sheet(p.kit)
   Object.assign(d,old,{turn:(d.turn||0)+.45,expire:Vt+23})
   tell(p,catalog[p.kit].name+'   EQUIPPED')
  }
 }
 xn('swap',p)
 if(own(p))note('Pickups')
}
function clearPath(p,d){
 return Math.abs(p.y-(d.y||0))<1.9&&qr(ki(p),Lt(d.x,(d.y||0)+.26,d.z))
}
function nearest(p){
 let best,score=Infinity
 for(const d of match.drops){
  if(d.tag||d.expire<=Vt||Dt(p,d)>2.8)continue
  if(d.crate?enemy(p,Ke[d.by]):!catalog[d.kit]||modeIs(12,13,14,18,19))continue
  const angle=Math.abs(mi(Math.atan2(d.x-p.x,p.z-d.z)-p.yaw))
  const k=Dt(p,d)+angle*.46+(p.slots.includes(d.kit)?1:0)-(d.crate?.8:0)
  if(k<score&&clearPath(p,d)){best=d;score=k}
 }
 return best
}
function damage(p,q,amount,head=false,by='hit'){
 if(!q||!p||!enemy(p,q)||q.hp<=0||q.safe>0||match.roundEnd)return
 if((by==='area'||by==='launcher')&&has(q,22)){amount*=.65;q.resisted=Vt+1.25}
 const oneShot=q.hp>=q.maxHp&&(by==='hit'||by==='launcher')&&amount>=q.hp
 q.hp=Math.max(0,q.hp-amount)
 q.hurt=.38;q.flinch=1;q.hurtAngle=Math.atan2(p.x-q.x,q.z-p.z);q.lastHit=Vt
 q.brain.alert=p;q.brain.seen=Vt;q.brain.look=0;q.contributors[p.id]=Vt
 p.hit=.166;p.hitType=head?2:1
 if(by==='hit')p.hits++
 if(q.hp>0)return
 const prev=q.streak
 q.respawn=_y;q.streak=0;q.runScore=0;q.chain=0;q.deaths++;q.killer=p.name;q.flash=0
 if(!modeIs(12,13,14,18,19))drop({...coords(q),y:wy(q),kit:q.kit,ammo:q.ammo[q.kit]})
 if(modeIs(9,11))drop({...coords(q),tag:true,team:q.team})
 if(modeIs(0,16,17))an[p.team]++
 p.kills++;p.hitType=3;p.headshots+=head?1:0
 elimination(p,q,by,head,oneShot)
 if(own(p)){
  if(by==='hit'||by==='launcher')note('gun'+p.kit)
  if(by==='knife')note('Knife')
 }
 for(const id of Object.keys(q.contributors))if(+id!==p.id&&Vt-q.contributors[id]<6){
  const a=Ke[id];a.assists++;credit(a,40,'ASSIST')
 }
 if(by==='knife')mark(p,'Close call')
 else if(prev>=5)mark(p,'Shutdown')
 else if(p.streak&&p.streak%5===0)mark(p,'On a roll')
 else if(!qs.length)mark(p,'First blood')
 p.lastKill=Vt
 qs.unshift({a:p.id,b:q.id,k:p.kit,h:head,t:Vt,by});qs.length=Math.min(qs.length,4)
 if(own(q))beginReplay(p)
 if(modeIs(12)&&q.team===0){q.team=1;role(q)}
 if(modeIs(13)){p.slots[0]=p.kit=match.gunOrder[Math.min(9,p.kills)];p.ammo[p.kit]=catalog[p.kit].mag;p.reload=0;p.swap=.28}
 if(modeIs(14))p.ammo[p.kit]=1
}
function visual(q,r=3){match.fx.push({...coords(q),y:q.y??.75,r,time:Vt});if(rt[0]&&Dt(rt[0],q)<12)xn('impact',rt[0],.85)}
function burst(p,q,r,strength,by='area'){
 visual(q,r)
 for(const t of Ke)if(enemy(p,t)&&t.hp>0){
  const dy=Le(q.y||0,t.y,Jn(t))-(q.y||0),dist=Math.hypot(Dt(q,t),dy)
  if(dist<r)damage(p,t,strength*(1-.64*dist/r),false,by)
 }
}
function impact(p,origin,dir,hit,target,head){
 const gun=catalog[p.kit]
 const unit=intercept(p,origin,dir,hit)
 if(unit){
  hit.copy(unit.point)
  hurtSupport(p,unit.obj,gun.dmg*(gun.splash?1.8:1))
  if(gun.splash)burst(p,hit,gun.splash,gun.dmg,'launcher')
  return true
 }
 const prop=breakables.find(b=>!b.broken&&Math.abs(hit.x-b.x)<=b.wall.w/2+.01&&Math.abs(hit.z-b.z)<=b.wall.d/2+.01&&hit.y<=b.wall.h+.01)
 if(gun.splash){
  if(prop)removeProp(prop)
  if(target)p.hits++
  burst(p,hit,gun.splash,gun.dmg*rangeScale(gun,origin.distanceTo(hit)),'launcher')
  return
 }
 if(!target&&prop){
  removeProp(prop);visual(hit,1.2)
  if(prop.glass){
   const cap=lp(origin,dir,78)
   let best=cap
   for(const t of Ke)if(t.hp>0&&enemy(p,t)){
    const d=Fd(origin,dir,t.x,t.y,t.z,.3,1.73,.29)
    if(d<best){target=t;best=d}
   }
   if(target)damage(p,target,catalog[p.kit].dmg*.55)
  }else burst(p,prop,5,132)
  return
 }
 if(target)damage(p,target,(modeIs(14)?175:gun.dmg*rangeScale(gun,Dt(p,target)))*(head?1.93:1),head)
}
function rangeScale(gun,dist){
 const factor=Math.max(0,dist-gun.range)/gun.range
 return gun.type===6?Le(1.18-.92*factor,.26,1.18):Le(1-.47*factor,.53,1)
}
function aimAt(p,length=14){
 const eye=ki(p),dir=Xd(p.yaw,Math.min(p.pitch,.4))
 const pos=eye.addScaledVector(dir,Math.max(0,lp(eye,dir,length)-.3))
 const q=spot(Le(pos.x,-16.9,16.9),Le(pos.z,-23.9,23.9))
 if(qr(ki(p),Lt(q.x,.22,q.z))&&Dt(q,p)<=length+.1)return q
 // A short throw near cover must stay on the near side of the wall.
 for(let d=Math.min(length,Dt(p,pos));d>.4;d-=.35){
  const x=p.x+Math.sin(p.yaw)*d,z=p.z-Math.cos(p.yaw)*d
  if(yy(x,z,.12)&&qr(ki(p),Lt(x,.22,z)))return {x,z}
 }
 return coords(p)
}
function area(p,q,kind,duration,radius,strength=0,extra={}){
 match.areas.push({...coords(q),kind,by:p.id,start:Vt,until:Vt+duration,r:radius,power:strength,next:Vt,...extra})
}
function throwItem(p,slot){
 const id=p.load.gear[slot]+slot*10
 const detonate=match.areas.find(a=>a.kind==='remote'&&a.by===p.id)
 if(id===4&&detonate&&detonate.until>Vt){burst(p,detonate,4.2,125);detonate.until=0;useInfo(p,'C4  /  DETONATED');return}
 if(modeIs(12,13,14,18,19)||p.meleeOnly){tell(p,'EQUIPMENT DISABLED IN THIS MODE');return}
 if(p.toolDelay>Vt){
  if(p.gear[slot]){p.queuedTool=slot;useInfo(p,items[slot][id%10]+'  /  QUEUED',.55)}
  else tell(p,'EQUIPMENT RECOVERING',.6)
  return
 }
 if(!p.gear[slot]){tell(p,items[slot][id%10].toUpperCase()+'   EMPTY',.8);return}
 const delay=.185
 p.gear[slot]--;p.toolDelay=Vt+.46
 p.castAt=Vt;p.castEnd=Vt+delay*2.48;p.castId=id
 p.inspect=0;p.swap=Math.max(p.swap,.24)
 useInfo(p,items[slot][id%10]+'  /  THROWN')
 if(own(p))note('Equipment')
 xn('swap',p,.65)
 if(id===2){
  const from=ki(p),dir=Xd(p.yaw,p.pitch),dist=Math.max(.001,lp(from,dir,23)-.02)
  const end=from.clone().addScaledVector(dir,dist)
  area(p,end,'throw',delay+.135+.325*dist/23,0,2,{start:Vt+delay,y:end.y,from:{...coords(from),y:from.y},launch:p.yaw})
  return
 }
 const q=landPoint(p,id)
 const flight=[.94,.62,.25,.28,.4,.3,.43,.32,.4,.64,.52,.43,.42,.27,.42,.38,.28,.23,.20,.36][id]
 area(p,q,'throw',delay+flight,1,id,{start:Vt+delay,from:{...coords(p),y:Jn(p)},launch:p.yaw})
}
function land(p,a){
 const id=a.power
 if(id===2)return
 const label=items[+(id>=10)][id%10]
 useInfo(p,label+'  /  '+([4,5,8].includes(id)?'ARMED':[0,1,2,3,9,10,11,14].includes(id)?'IMPACT':'ACTIVE'))
 if(id===17){p.beacon=coords(a);tell(p,'NEXT SPAWN SET');return}
 if(id===4)tell(p,keyName('G')+'   DETONATE')
 if([0,1,3,9].includes(id)){
  burst(p,a,[4.6,3.7,0,3][id]||3.3,[125,144,0,97][id]||92)
  if(id===9)for(const s of [-1,1])area(p,{x:a.x+s*2,z:a.z},'delayed',.38,2.6,84)
 }else if(id===4)area(p,a,'remote',32,4,125)
 else if(id===5||id===8)area(p,a,'mine',24,id===5?1.9:2.5,id===5?125:102,{gear:id})
 else if(id===6||id===7)area(p,a,'heat',id===6?6:4,id===6?3.6:2.1,id===6?19:32)
 else if(id===12)area(p,a,'smoke',7,4)
 else if(id===13)area(p,a,'decoy',8,7)
 else if(id===15)area(p,a,'gas',6,3.8,11)
 else if(id===18)area(p,a,'supply',18,2.25)
 else if(id===19||id===16)area(p,a,'sensor',id===19?10:5,id===19?6:10,0,{gear:id})
 else{
  visual(a,5)
  for(const t of living())if(enemy(p,t)&&Dt(t,a)<6.5){
   const power=has(t,22)?.5:1
   if(has(t,22))t.resisted=Vt+1.25
   useInfo(p,label+'  /  AFFECTED '+t.name)
   if(id===10)t.blind=Vt+power*1.6
   if(id===11)t.slow=Vt+power*3.5
   if(id===14)t.hack=Vt+power*7
  }
 }
}
// A single entity owns the timer, model, health and radar or attack effect.
// Removing the last UAV immediately stops its scan, including in free-for-all.
const supportTypes={
 0:{seconds:30,hp:100,alt:10.5,speed:.22,radius:11},
 2:{seconds:24,hp:130,alt:11.5,speed:.19,radius:13},
 5:{seconds:24,hp:140,alt:0,period:.8,power:27,reach:13},
 7:{seconds:20,hp:210,alt:8.6,speed:.25,radius:10,period:1.2,power:26,reach:20},
 12:{seconds:26,hp:320,alt:9.5,speed:.17,radius:12,period:.95,power:31,reach:23}
}
function fly(a){
 const cfg=supportTypes[a.id],angle=a.phase+(Vt-a.start)*cfg.speed
 a.x=cfg.radius*Math.cos(angle);a.z=cfg.radius*1.32*Math.sin(angle)
 a.y=cfg.alt+.35*Math.sin(Vt+a.phase)
 a.heading=Math.atan2(-Math.sin(angle),-1.32*Math.cos(angle))
}
function deploySupport(p,id){
 const cfg=supportTypes[id],air=cfg.alt>0
 const pos=air?coords(p):aimAt(p,2)
 const a={...pos,y:0,kind:air?'air':'guard',by:p.id,id,robot:true,phase:p.id*1.22+(++match.serial)*2.4,
  start:Vt,until:Vt+cfg.seconds,next:Vt+1.2,hp:cfg.hp,maxHp:cfg.hp,title:streaks[id][1],
  r:cfg.reach||0,period:cfg.period,power:cfg.power||0}
 if(air)fly(a)
 match.areas.push(a)
}
// Use the same world-space position as the drawn model. The nearest wall
// or player limits this ray, and allied support cannot absorb a shot.
function intercept(p,origin,dir,hit){
 let best=origin.distanceTo(hit),obj=null
 for(const a of match.areas){
  if(!a.robot||a.hp<=0||a.until<=Vt||!enemy(p,Ke[a.by]))continue
  const ground=a.kind==='guard',rotor=a.id===7||a.id===12
  const radius=ground?.46:rotor?1.86:1.45,half=ground?.64:rotor?1.02:.72
  const v=Lt(a.x,a.y+(ground?.61:0),a.z).sub(origin)
  const d=v.dot(dir)
  if(d<=0||d>best+radius)continue
  const near=v.addScaledVector(dir,-d)
  if((near.x**2+near.z**2)/radius**2+near.y**2/half**2>1)continue
  if(d>=best||!qr(origin,Lt(a.x,a.y+(ground?.61:0),a.z)))continue
  best=d;obj=a
 }
 return obj?{obj,point:origin.clone().addScaledVector(dir,best)}:null
}
function hurtSupport(p,a,amount){
 a.hp=Math.max(0,a.hp-Math.ceil(amount));a.hurt=Vt+.21
 p.hit=.17;p.hitType=a.hp?1:3;p.hits++
 if(!a.hp){
  a.until=0;visual({...a,y:a.y||.8},3.5);radio(Ke[a.by],a.id,true)
  p.utilityUntil=0; tell(p,a.title.toUpperCase()+' DESTROYED');xn('score',p,.8)
 }else{xn('hit',p,.7);useInfo(p,a.title+'  /  '+a.hp+' HP',.8)}
}
function activate(p,id){
 if(!streaks[id]){tell(p,'NO BONUS CALL');return}
 if(modeIs(12,13,14,18,19)){tell(p,'STREAKS DISABLED IN THIS MODE');return}
 if(p.hack>Vt||match.nuke){tell(p,'SUPPORT OFFLINE');return}
 const ix=p.tokens.indexOf(id)
 if(ix<0){tell(p,streaks[id][1].toUpperCase()+'    '+(p.earned.includes(id)?'USED':p.runScore+' / '+requirement(p,id)+' PTS'),1);return}
 xn('ready',p,.84);p.tokens.splice(ix,1)
 if(own(p))note('Streaks')
 radio(p,id)
 useInfo(p,streaks[id][1]+'  /  CALLED IN')
 if(id===3){
  const pos=aimAt(p,2)
  drop({...pos,by:p.id,crate:true,team:p.team,reward:Cd([0,2,5,7,12])})
  useInfo(p,'CARE PACKAGE    ['+keyName('E')+'] CLAIM',3)
 }else if(id===24)match.nuke={team:p.team,by:p.id,time:Vt+5}
 else deploySupport(p,id)
}
function botAction(p,input){
 if(modeIs(12,13,14,18,19)||match.nuke)return
 if(p.tokens.length&&Vt>=p.botCall&&p.hack<=Vt){
  const id=p.tokens.find(k=>!activeSupport(p,k))
  if(id!=null)activate(p,id)
  p.botCall=Vt+2.5
 }
 // Bots use their own stock, with a delay between throws.
 if(input.fire&&p.brain.foe&&Vt>p.botThrow&&Dt(p,p.brain.foe)<12&&p.gear.some(Boolean)){
  p.botThrow=Vt+10
  throwItem(p,p.gear[p.id%2]?p.id%2:1-p.id%2)
 }
}
function action(p,input){
 p.use=input.use
 if(p.prop||modeIs(19)){input.fire=false;return}
 if(p.meleeOnly){input.knife=input.fire||(!p.human&&Ke.some(q=>enemy(p,q)&&q.hp>0&&Dt(p,q)<1.8));input.fire=false}
 if(!p.human&&modeIs(14)&&p.ammo[p.kit]===0)input.knife=true
 if(input.knife&&p.cool<=0&&!p.down){
  p.cool=.49;p.swap=.18;p.kick=1;p.slashAt=Vt
  const target=Ke.filter(q=>q.hp>0&&enemy(p,q)&&Dt(p,q)<1.82&&Math.abs(mi(Math.atan2(q.x-p.x,p.z-q.z)-p.yaw))<.98&&qr(ki(p),ki(q))).sort((a,b)=>Dt(p,a)-Dt(p,b))[0]
  if(target)damage(p,target,139,false,'knife')
 }
 if(!p.human)return botAction(p,input)
 if(input.pickup&&!p.action&&!modeIs(13,14,18,19)){const d=nearest(p);if(d)equipDrop(p,d);else tell(p,'NO PICKUP IN REACH',.65)}
 if(p.queuedTool!=null&&p.toolDelay<=Vt){
  const slot=p.queuedTool;p.queuedTool=null;throwItem(p,slot)
 }
 if(input.lethal)throwItem(p,0)
 if(input.tactical)throwItem(p,1)
 for(let k=0;k<3;k++)if(input['call'+k])activate(p,p.load.streaks[k])
 if(input.bonus)activate(p,p.tokens.find(id=>!p.load.streaks.includes(id)))
}
function processEffects(dt){
 const m=match
 m.calls=m.calls.filter(c=>Vt-c.time<5)
 m.fx=m.fx.filter(f=>Vt-f.time<.48)
 for(const d of m.drops)if(d.tag)for(const p of Ke)if(p.hp&&d.expire>Vt&&Dt(p,d)<1.35){
  if(p.team!==d.team){scores(p);credit(p,75,'TAG CONFIRMED')}
  else credit(p,25,'TAG DENIED')
  tell(p,p.team===d.team?'DENIED':'CONFIRMED');d.expire=0
 }
 m.drops=m.drops.filter(d=>d.expire>Vt)
 for(const a of m.areas){
  const p=Ke[a.by]
  if(a.kind==='throw'&&a.power===2){flyBlade(p,a);continue}
  if(a.until<=Vt){
   if(a.kind==='throw'){
    const before=Ke.reduce((n,q)=>n+q.hp,0)
    land(p,a);xn('impact',a,.35)
    const delta=Math.round(before-Ke.reduce((n,q)=>n+q.hp,0))
    if(delta>0)useInfo(p,items[0][a.power]+'  /  '+delta+' DAMAGE',1.7)
   }
   if(a.kind==='delayed')burst(p,a,a.r,a.power,a.support?'support':'area')
   continue
  }
  const kind=a.kind
  if(kind==='throw'||kind==='delayed'||kind==='remote'||kind==='smoke')continue
  if(kind==='blade'){
   if(p.hp>0&&p.gear[0]===0&&p.load.gear[0]===2&&Dt(p,a)<a.r&&qr(ki(p),Lt(a.x,Math.max(.18,a.y),a.z))){
    p.gear[0]=1;a.until=0;useInfo(p,'Throwing Knife  /  RECOVERED')
   }
   continue
  }
  if(kind==='air'){
   fly(a)
   if(!a.power)continue
  }
  if(Vt<a.next)continue
  a.next=Vt+(a.period||.36)
  if(kind==='supply'){
   for(const t of living())if(!enemy(t,p)&&Dt(a,t)<a.r){
    if(!t.gear[0]||!t.gear[1]||t.ammo[t.kit]<capacity(t))useInfo(t,'FIELD SUPPLY  /  REFILLED')
    t.ammo[t.kit]=capacity(t);t.gear=[1,1]
   }
   continue
  }
  const targets=living().filter(t=>enemy(p,t)&&Dt(t,a)<a.r&&(!a.robot||!t.safe)).sort((x,y)=>Dt(x,a)-Dt(y,a))
  for(const t of targets){
   if(kind==='mine'){burst(p,a,3.5,a.power);a.until=0;break}
   if(kind==='sensor'){
    scoreEvent(p,t,'ENEMY TAGGED')
    if(!(t.tagged>Vt))useInfo(p,'CONTACT  /  '+t.name+' ON RADAR',1.25)
    t.tagged=Vt+.85
   }
   if(kind==='decoy'&&!t.human){t.brain.route=My(t,a);t.brain.plan=.55}
   if(kind==='gas')t.slow=Vt+(has(t,22)?.25:.5)
   if(a.robot&&(!qr(Lt(a.x,a.y||1,a.z),ki(t))||obscured(a,t)))continue
   if(a.power){
    damage(p,t,a.power,false,a.robot||a.support?'support':'area')
    if(a.robot){a.trace={...coords(t),time:Vt};visual(t,1.1);break}
   }
  }
 }
 m.areas=m.areas.filter(a=>a.until>Vt)
}

// A shotgun performs one trigger action. Resolve each sample against cover before
// accumulating damage. Accuracy and sound are still accounted once per trigger.
function scatterRadius(p){
 const gun=catalog[p.kit]
 return (gun.radius*(1-.39*p.zoom)+p.move*.014+p.spread*.71+(p.ground?0:.034))*(1-.22*p.crouch)*spreadScale(p)
}
function scatter(p,eye,center,limit){
 const gun=catalog[p.kit],targets=new Map(),supports=new Map()
 const side=Lt(Math.cos(p.yaw),0,Math.sin(p.yaw)),upAxis=side.clone().cross(center).normalize()
 const radius=scatterRadius(p),hits=p.hits,id=p.kit
 let primary=null,first=limit,central=eye.clone().addScaledVector(center,limit)
 const phase=p.shots*2.39996
 for(let i=0;i<gun.samples;i++){
  const angle=phase+i*2.39996,k=radius*Math.sqrt(i/(gun.samples-1))
  const dir=center.clone().addScaledVector(side,k*Math.cos(angle)).addScaledVector(upAxis,k*Math.sin(angle)).normalize()
  let dist=lp(eye,dir,78),target=null
  for(const q of Ke){
   if(!enemy(p,q)||q.hp<=0||q.safe>0)continue
   const d=Fd(eye,dir,q.x,q.y,q.z,.296,Jn(q)-q.y+.113,.259)
   if(d<dist){target=q;dist=d}
  }
  const point=eye.clone().addScaledVector(dir,dist),unit=intercept(p,eye,dir,point)
  if(unit){
   supports.set(unit.obj,(supports.get(unit.obj)||0)+1)
   if(!i)central=unit.point
  }else if(target){
   targets.set(target,(targets.get(target)||0)+1)
   if(dist<first){first=dist;primary=target;central=point}
  }else if(!i)impact(p,eye,dir,point,null,false)
 }
 for(const [unit,n] of supports)hurtSupport(p,unit,gun.dmg*n/gun.samples)
 for(const [q,n] of targets){
  const power=gun.dmg*rangeScale(gun,Dt(p,q))*n/gun.samples
  damage(p,q,power)
 }
 p.hits=Math.min(p.hits,hits+1)
 const event=[p.id,central.x,central.y,central.z,false,primary?.id??-1,primary?.hp===0]
 wp(event);if(jr())to.push(event)
}
function shotReticle(p,x,y,col,h){
 const r=Le(scatterRadius(p)*h*.5/Math.tan(Et.fov*$e/360),14,72)
 fe.save()
 fe.lineCap='round'
 for(let j=0;j<4;j++){
  const a=j*$e/2
  fe.beginPath();fe.arc(x,y,r,a+.132,a+$e/2-.132)
  fe.lineWidth=4;fe.strokeStyle='#071521cc';fe.stroke()
  fe.lineWidth=1.9;fe.strokeStyle=col;fe.stroke()
 }
 _c(x,y,2.65,'#101619');_c(x,y,1.48,col)
 fe.restore()
}
// Compute against the same origin, direction and progress used by the renderer.
// Sweeping between ticks prevents tunnelling at low render rates.
function bladePosition(a,t){
 return Lt(a.from.x,a.from.y,a.from.z).lerp(Lt(a.x,a.y,a.z),Le(t))
}
function flyBlade(p,a){
 if(Vt<a.start)return
 const t=Le((Vt-a.start)/(a.until-a.start)),eye=bladePosition(a,a.progress||0)
 const dir=bladePosition(a,t).sub(eye),length=dir.length()
 dir.normalize()
 let hit=null,closest=length+.001
 for(const q of Ke){
  if(!enemy(p,q)||q.hp<=0||q.safe>0)continue
  const d=Fd(eye,dir,q.x,q.y-.015,q.z,.323,Jn(q)-q.y+.183,.298)
  if(d<closest){hit=q;closest=d}
 }
 a.progress=t
 if(hit){
  const v=eye.addScaledVector(dir,closest)
  damage(p,hit,140,false,'knife')
  useInfo(p,'Throwing Knife  /  HIT '+hit.name,2)
  match.fx.push({...coords(v),y:v.y,r:.61,time:Vt,blade:true})
  a.until=0
 }else if(t>=1){
  useInfo(p,'Knife missed  /  Recover it',2.4)
  area(p,a,'blade',16,1.6,0,{gear:2,y:a.y})
 }
}
function landPoint(p,id){
 if([5,8,17,18].includes(id))return aimAt(p,1.5)
 // A visible actor under the marker is a natural landing spot for a toss.
 const start=ki(p),dir=Xd(p.yaw,p.pitch)
 let best=lp(start,dir,12),result=null
 for(const q of Ke){
  if(!enemy(p,q)||q.hp<=0)continue
  const d=Fd(start,dir,q.x,q.y-.03,q.z,.39,Jn(q)-q.y+.23,.39)
  if(d<best&&qr(start,Lt(q.x,q.y+.27,q.z))){best=d;result=coords(q)}
 }
 return result||aimAt(p,12)
}
