function commands(p,i){
 const edge=(code,touch)=>{const v=Ba(code)||ls[touch];if(v)ls[touch]=false;return !!v}
 i.use=!!(kt('KeyE')||ls.use);i.pickup=edge('KeyE','pick');i.knife=edge('KeyV','knife')
 i.lethal=edge('KeyG','lethal');i.tactical=edge('KeyX','tactical');i.rotate=Ba('KeyB')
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
 return p.down?1:Vt<p.slow?speed*.52:speed
}
const spreadScale=p=>(has(p,19)&&!p.zoom?.76:1)*(part(p,7)?.88:1)*(part(p,10)?.94:1)
const zoomFov=p=>catalog[p.kit].fov*(part(p,3)?.65:part(p,11)?.78:part(p,2)?.93:1)
function radar(p,q){
 if(match.emp[p.team]>Vt||match.jam[p.team]>Vt||p.hack>Vt||q.safe>0)return false
 return match.black[p.team]>Vt||(!has(q,11)&&(q.tagged>Vt||!has(q,2)&&match.scans[p.team]>Vt))||(!part(q,9)&&Vt-q.lastFire<=1.02)
}
function drop(obj){
 match.drops.push({uid:++match.serial,born:Vt,turn:((match.serial*2.39)%ps),y:0,...obj,expire:Vt+23})
 if(match.drops.length>60)match.drops.shift()
}
function equipDrop(p,d){
 if(d.crate){
  if(d.team!==p.team&&!has(p,21))return
  p.tokens.push(d.reward);tell(p,streaks[d.reward][1]+'   READY');d.expire=0
 }else{
  if(!catalog[d.kit]||modeIs(12,13,14,18,19))return
  if(p.slots.includes(d.kit)){
   p.ammo[d.kit]=capacity(p,d.kit)
   if(p.kit===d.kit)p.reload=0
   tell(p,catalog[d.kit].name+'   AMMO FULL');d.expire=0
  }else{
   const old={kit:p.kit,ammo:p.ammo[p.kit]}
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
  if(d.crate?d.team!==p.team&&!has(p,21):!catalog[d.kit]||modeIs(12,13,14,18,19))continue
  const angle=Math.abs(mi(Math.atan2(d.x-p.x,p.z-d.z)-p.yaw))
  const k=Dt(p,d)+angle*.46+(p.slots.includes(d.kit)?1:0)-(d.crate?.8:0)
  if(k<score&&clearPath(p,d)){best=d;score=k}
 }
 return best
}
const requirement=(p,id)=>Math.max(1,streaks[id][0]-(has(p,9)?1:0))
function damage(p,q,amount,head=false,by='hit'){
 if(!q||!p||!enemy(p,q)||q.hp<=0||q.safe>0||match.roundEnd)return
 if(by==='area')amount*=(has(q,4)?.55:1)*(has(p,12)?1.15:1)
 q.hp=Math.max(0,q.hp-amount)
 q.hurt=.38;q.flinch=has(q,15)?.35:1;q.hurtAngle=Math.atan2(p.x-q.x,q.z-p.z);q.lastHit=Vt
 q.brain.alert=p;q.brain.seen=Vt;q.brain.look=0;q.contributors[p.id]=Vt
 p.hit=.166;p.hitType=head?2:1
 if(by==='hit')p.hits++
 if(q.hp>0)return
 if(has(q,24)&&!q.stood&&by==='hit'&&!head&&!modeIs(12,13,14,18)){
  q.stood=true;q.hp=20;q.down=Vt+4;q.downBy=p.id;q.slot=1;q.kit=q.slots[1];q.reload=0;tell(q,'LAST STAND',4);return
 }
 const prev=q.streak
 q.respawn=_y;q.streak=0;q.deaths++;q.killer=p.name;q.flash=0
 if(!modeIs(12,13,14,18,19))drop({...coords(q),y:wy(q),kit:q.kit,ammo:q.ammo[q.kit]})
 if(modeIs(9,11))drop({...coords(q),tag:true,team:q.team})
 if(modeIs(0,16,17))an[p.team]++
 p.kills++;p.hitType=3;p.headshots+=head?1:0
 if(p.hp>0&&by!=='support'){
  p.streak++;p.best=Math.max(p.streak,p.best)
  if(!modeIs(12,13,14,18,19))for(const id of p.load.streaks){
   if(p.streak>=requirement(p,id)&&!p.earned.includes(id)){p.earned.push(id);p.tokens.push(id);if(own(p))announce(streaks[id][1]+' ready')}
  }
 }
 if(own(p)){
  note('gun'+p.kit)
  if(by==='knife')note('Knife')
 }
 for(const id of Object.keys(q.contributors))if(+id!==p.id&&Vt-q.contributors[id]<6){
  const a=Ke[id];a.assists++;tell(a,'ASSIST   +40')
 }
 if(head)mark(p,'Headshot')
 else if(Vt-p.lastKill<2.4)mark(p,'Double kill')
 else if(by==='knife')mark(p,'Close call')
 else if(prev>=5)mark(p,'Shutdown')
 else if(p.streak&&p.streak%5===0)mark(p,'On a roll')
 else if(!qs.length)mark(p,'First blood')
 else tell(p,(p.streak>=3?p.streak+' IN A ROW  /  ':'')+'ELIMINATION   +100')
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
 for(const t of Ke)if(enemy(p,t)&&t.hp>0&&Dt(q,t)<r)damage(p,t,strength*(1-.52*Dt(q,t)/r),false,by)
}
function impact(p,origin,dir,hit,target,head){
 const prop=breakables.find(b=>!b.broken&&Math.abs(hit.x-b.x)<=b.wall.w/2+.01&&Math.abs(hit.z-b.z)<=b.wall.d/2+.01&&hit.y<=b.wall.h+.01)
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
 const gun=catalog[p.kit]
 if(gun.type===7){burst(p,hit,3.3,gun.dmg);if(target)p.hits++;return}
 if(target)damage(p,target,(modeIs(14)?175:gun.dmg)*(head?1.93:1)*(has(p,8)?1.09:1)*(gun.type===6?Le(1.35-Dt(p,target)/32,.48,1.35):1),head)
}
function aimAt(p,length=14){
 const eye=ki(p),dir=Xd(p.yaw,Math.min(p.pitch,.4))
 const pos=eye.addScaledVector(dir,Math.max(0,lp(eye,dir,length)-.3))
 return spot(Le(pos.x,-16.9,16.9),Le(pos.z,-23.9,23.9))
}
function area(p,q,kind,duration,radius,strength=0,extra={}){
 match.areas.push({...coords(q),kind,by:p.id,start:Vt,until:Vt+duration,r:radius,power:strength,next:Vt,...extra})
}
function throwItem(p,slot){
 const id=p.load.gear[slot]+slot*10
 const detonate=match.areas.find(a=>a.kind==='remote'&&a.by===p.id)
 if(id===4&&detonate&&detonate.until>Vt){burst(p,detonate,4.2,125);detonate.until=0;tell(p,'REMOTE ACTIVATED');return}
 if(modeIs(12,13,14,18,19)||p.meleeOnly){tell(p,'EQUIPMENT DISABLED IN THIS MODE');return}
 if(p.down||p.toolDelay>Vt){tell(p,'EQUIPMENT RECOVERING',.6);return}
 if(!p.gear[slot]){tell(p,items[slot][id%10].toUpperCase()+'   EMPTY',.8);return}
 const quick=has(p,16),delay=quick?.126:.185
 p.gear[slot]--;p.toolDelay=Vt+(quick?.31:.46)
 p.castAt=Vt;p.castEnd=Vt+delay*2.48;p.castId=id
 p.inspect=0;p.swap=Math.max(p.swap,quick?.16:.24)
 if(own(p))note('Equipment')
 xn('swap',p,.65)
 const q=aimAt(p,[5,8,17,18].includes(id)?1.5:id===2?23:12)
 const flight=[.94,.62,.25,.28,.4,.3,.43,.32,.4,.64,.52,.43,.42,.27,.42,.38,.28,.23,.20,.36][id]
 area(p,q,'throw',delay+flight,1,id,{start:Vt+delay,from:{...coords(p),y:Jn(p)},launch:p.yaw})
}
function land(p,a){
 const id=a.power
 if(id===17){p.beacon=coords(a);tell(p,'NEXT SPAWN SET');return}
 if(id===4)tell(p,keyName('G')+'   DETONATE')
 if([0,1,2,3,9].includes(id)){
  burst(p,a,[4.6,3.7,1.35,3][id]||3.3,[125,144,170,97][id]||92)
  if(id===9)for(const s of [-1,1])area(p,{x:a.x+s*2,z:a.z},'delayed',.38,2.6,84)
 }else if(id===4)area(p,a,'remote',32,4,125)
 else if(id===5||id===8)area(p,a,'mine',24,id===5?1.9:2.5,id===5?125:102)
 else if(id===6||id===7)area(p,a,'heat',id===6?6:4,id===6?3.6:2.1,id===6?19:32)
 else if(id===12)area(p,a,'smoke',7,4)
 else if(id===13)area(p,a,'decoy',8,7)
 else if(id===15)area(p,a,'gas',6,3.8,11)
 else if(id===18)area(p,a,'supply',18,2.25)
 else if(id===19||id===16)area(p,a,'sensor',id===19?10:5,id===19?6:10)
 else{
  visual(a,5)
  for(const t of living())if(enemy(p,t)&&Dt(t,a)<6.5){
   const power=has(t,22)?.2:1
   if(id===10)t.blind=Vt+power*1.6
   if(id===11)t.slow=Vt+power*3.5
   if(id===14)t.hack=Vt+power*7
  }
 }
}
function supplies(p,count){
 for(let n=0;n<count;n++){
  const angle=p.yaw+[0,1.3,-1.3,2.9][n],pos=spot(p.x+Math.sin(angle)*2,p.z-Math.cos(angle)*2)
  if(!clearPath(p,pos)||Dt(pos,p)>2.6)Object.assign(pos,coords(p),{y:wy(p)})
  drop({...pos,crate:true,team:p.team,reward:pick([0,2,4,5,6,8,9,12,14,18],Math.floor(Math.random()*10))})
 }
}
// Streaks are game effects. Player-directed passes follow the reticle. AI patrols choose targets.
const patrols={
 1:[6,1,112,3,'scout'],5:[21,.8,29,12,'guard'],7:[12,2,32,20,'patrol'],9:[11,.7,42,2,'pack'],
 12:[18,1.4,44,25,'patrol'],17:[12,1.5,100,4.5,'direct'],18:[12,.42,42,3,'direct'],
 19:[15,.9,52,16,'patrol'],22:[12,1,32,19,'patrol']
}
function activate(p,id){
 if(!streaks[id]){tell(p,'NO BONUS CALL');return}
 if(modeIs(12,13,14,18,19)){tell(p,'STREAKS DISABLED IN THIS MODE');return}
 if(p.hack>Vt||match.emp[p.team]>Vt||match.nuke){tell(p,'SUPPORT OFFLINE');return}
 const ix=p.tokens.indexOf(id)
 if(ix<0){tell(p,streaks[id][1].toUpperCase()+'    '+(p.earned.includes(id)?'USED':p.streak+' / '+requirement(p,id)),1);return}
 xn('ready',p,.84)
 p.tokens.splice(ix,1);if(own(p))note('Streaks')
 const side=p.team,other=1-side,q=aimAt(p,22)
 announce(p.name+'  /  '+streaks[id][1])
 if([0,2,10,13,14,16].includes(id)){
  const q=Xd(p.yaw,0)
  area(p,{x:p.x+q.x*16,z:p.z+q.z*16},'flyover',5,0,0,{heading:p.yaw})
 }
 if(id===0)match.scans[side]=Vt+30
 if(id===2)match.jam[other]=Vt+30
 if(id===3||id===11||id===22)supplies(p,id===3?1:4)
 if(id===4||id===7)area(p,q,'delayed',.78,5.6,150,{support:true})
 if(id===6)area(p,q,'heat',9,5,27,{support:true})
 if(id===8||id===15)area(p,q,'guided',id===8?2.7:6.5,3.4,133,{count:id===8?2:5,next:Vt+.5,title:streaks[id][1]})
 if(id===10)match.black[side]=Vt+28
 if([13,14,16].includes(id)){
  const count=id===14?5:9
  for(let k=0;k<count;k++)area(p,{x:q.x+(id===16?(k%3-1)*2:0),z:q.z+(k-(count-1)/2)*(id===14?5:3.6)},'delayed',.7+k*(id===13?.09:.31),id===16?5.2:3.75,id===14?92:130,{support:true,stealth:id===13})
 }
 if(patrols[id]){
  const [time,period,power,r,kind]=patrols[id]
  for(let j=0;j<(id===9?3:1);j++)area(p,id===5?aimAt(p,2):id===9||id===1?p:q,kind,time,r,power,{period,robot:true,j,title:streaks[id][1]})
 }
 if(id===20||id===23){
  match.emp[other]=Vt+60;match.black[other]=match.scans[other]=match.jam[side]=0
  match.areas=match.areas.filter(a=>Ke[a.by].team===side||!(a.robot||a.kind==='sensor'))
 }
 if(id===21){p.hp=p.maxHp=265;p.slots[0]=p.kit=25;p.slot=0;p.ammo[25]=capacity(p);p.reload=0}
 if(id===23){for(const t of living())if(enemy(p,t)){t.safe=0;damage(p,t,1000,false,'support')}match.double[side]=true}
 if(id===24)match.nuke={team:side,by:p.id,time:Vt+5}
}
function action(p,input){
 p.use=input.use
 if(p.down){input.crouch=true;input.jump=false;if(Vt>p.down){damage(Ke[p.downBy],p,999,false,'down');return}}
 if(p.prop||modeIs(19)){input.fire=false;return}
 if(p.meleeOnly){input.knife=input.fire||(!p.human&&Ke.some(q=>enemy(p,q)&&q.hp>0&&Dt(p,q)<1.8));input.fire=false}
 if(!p.human&&modeIs(14)&&p.ammo[p.kit]===0)input.knife=true
 if(input.knife&&p.cool<=0&&!p.down){
  p.cool=.49;p.swap=.18;p.kick=1
  const target=Ke.filter(q=>q.hp>0&&enemy(p,q)&&Dt(p,q)<(has(p,18)?2.65:1.82)&&Math.abs(mi(Math.atan2(q.x-p.x,p.z-q.z)-p.yaw))<.98&&qr(ki(p),ki(q))).sort((a,b)=>Dt(p,a)-Dt(p,b))[0]
  if(target)damage(p,target,139,false,'knife')
 }
 if(!p.human)return
 if(input.pickup&&!p.action&&!modeIs(13,14,18,19)){const d=nearest(p);if(d)equipDrop(p,d);else tell(p,'NO PICKUP IN REACH',.65)}
 if(input.lethal)throwItem(p,0)
 if(input.tactical)throwItem(p,1)
 if(input.rotate&&!has(p,6))tell(p,'ONE MAN ARMY REQUIRED')
 if(input.rotate&&p.changed)tell(p,'CLASS CHANGE USED')
 if(input.rotate&&has(p,6)&&!p.changed&&!modeIs(13,14)){
  const c=own(p)?book.classes[(p.classIndex+1)%slots()]:otherClass
  if(c){equip(p,c);p.changed=true;p.hp=Math.min(p.hp,p.maxHp);tell(p,c.name)}
 }
 for(let k=0;k<3;k++)if(input['call'+k])activate(p,p.load.streaks[k])
 if(input.bonus)activate(p,p.tokens.find(id=>!p.load.streaks.includes(id)))
}
function processEffects(dt){
 const m=match
 m.fx=m.fx.filter(f=>Vt-f.time<.48)
 for(const d of m.drops)for(const p of Ke)if(p.hp&&d.expire>Vt&&Dt(p,d)<1.35){
  if(d.tag){if(p.team!==d.team)scores(p);tell(p,p.team===d.team?'DENIED':'CONFIRMED');d.expire=0}
  else if(!d.crate&&has(p,1)&&!d.taken&&clearPath(p,d)){p.ammo[p.kit]=capacity(p);p.gear[0]=1;d.taken=true;tell(p,'RESUPPLIED')}
 }
 m.drops=m.drops.filter(d=>d.expire>Vt)
 for(const a of m.areas){
  const p=Ke[a.by]
  if(a.until<=Vt){
   if(a.kind==='throw'){land(p,a);xn('impact',a,.35)}
   if(a.kind==='delayed')burst(p,a,a.r,a.power,a.support?'support':'area')
   continue
  }
  const kind=a.kind
  if(kind==='throw'||kind==='delayed'||kind==='remote'||kind==='flyover')continue
  if(kind==='pack'||kind==='scout'){
   const q=living().filter(t=>enemy(p,t)&&!has(t,7)).sort((x,y)=>Dt(a,x)-Dt(a,y))[a.j%2]||goal(p)
   if(q){const move=Math.min(1,dt*7/Math.max(.01,Dt(a,q)));a.x=qt(a.x,q.x,move);a.z=qt(a.z,q.z,move)}
  }
  if(Vt<a.next)continue
  a.next=Vt+(a.period||.36)
  if(kind==='guided'||kind==='direct'){
   if(!p.hp){a.until=0;continue}
   Object.assign(a,aimAt(p,22));burst(p,a,a.r,a.power,'support')
   if(kind==='guided'){a.next=Vt+1.21;if(--a.count===0)a.until=0}
   continue
  }
  if(kind==='supply'){for(const t of living())if(!enemy(t,p)&&Dt(a,t)<a.r){t.ammo[t.kit]=capacity(t);t.gear=[1,1]}continue}
  const targets=living().filter(t=>enemy(p,t)&&Dt(t,a)<a.r&&(!a.robot||!has(t,7))).sort((x,y)=>Dt(x,a)-Dt(y,a))
  for(const t of targets){
   if(kind==='mine'){burst(p,a,3.5,a.power);a.until=0;break}
   if(kind==='scout'){burst(p,a,3.8,a.power,'support');a.until=0;break}
   if(kind==='sensor')t.tagged=Vt+.85
   if(kind==='decoy'&&!t.human){t.brain.route=My(t,a);t.brain.plan=.55}
   if(kind==='gas'&&!has(t,22))t.slow=Vt+.5
   if(kind==='gas'&&has(t,22))continue
   if(kind==='guard'&&!qr(Lt(a.x,1,a.z),ki(t)))continue
   if(a.power){
    damage(p,t,a.power,false,a.robot||a.support?'support':'area')
    if(a.robot){a.trace={...coords(t),time:Vt};visual(t,1.1);break}
   }
  }
 }
 m.areas=m.areas.filter(a=>a.until>Vt)
}
