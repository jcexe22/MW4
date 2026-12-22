// Keep scene history local. Party snapshots carry just the decisive event and
// deadline, so the two clients can play their own recorded views.
function finishReplay(team,endOfMatch){
 const last=match.lastElimination
 if(!last||last.team!==team||Vt-last.time>.16||!Ke[last.id]||historyFrames.length<2)return false
 if(individual()&&last.id!==match.champ)return false
 const final=match.finale={...last,start:Vt,end:Vt+2.62,endOfMatch}
 startWinningView(final)
 return true
}
function startWinningView(final){
 if(!Ke[final.id]||!Ke[final.victim]||historyFrames.length<1)return
 const frames=[...historyFrames,{time:Vt,poses:Ke.map(pose)}]
 replay={id:final.id,time:final.start,frames,win:true,victim:final.victim,weapon:final.weapon}
}
function advanceFinale(){
 if(!match.finale)return false
 if(Vt>=match.finale.end){
  const end=match.finale.endOfMatch
  match.finale=null;replay=null
  if(end)yp()
  else resetRound()
 }
 return true
}
// A replay contains poses only. Temporarily present the recorded world without advancing its simulation.
const poseKeys='x y z yaw pitch kick kicker lean ground crouch move bob flash sprint zoom reload kit slot swap inspect land flinch slide castAt castEnd castId slashAt lastFire hp respawn swayX swayY'.split(' ')
const pose=p=>Object.fromEntries(poseKeys.map(k=>[k,p[k]]))
function recordFrame(){
 if(historyFrames.length&&Vt-historyFrames.at(-1).time<.046)return
 historyFrames.push({time:Vt,poses:Ke.map(pose)})
 if(historyFrames.length>42)historyFrames.shift()
}
function beginReplay(p){
 if(historyFrames.length<3||!p)return
 replay={id:p.id,time:Vt,frames:[...historyFrames,{time:Vt,poses:Ke.map(pose)}]}
}
function render(dt,draw){
 if(rt[0])floorItems(rt[0])
 if(!replay||!replay.win&&(rt[0].hp>0||Vt-replay.time>2)||zn||!Ke[replay.id])return draw(dt)
 const saved=Ke.map(pose),me=rt[0],frames=replay.frames
 const u=Le((Vt-replay.time)/(replay.win?2.25:1.94))
 const pos=replay.win?u*(1.44-.44*u):u
 const r=pos*(frames.length-1),i=Math.floor(r),w=r-i
 try{
  replaying=true
  Ke.forEach((p,j)=>{
   const a=frames[i].poses[j],b=frames[Math.min(i+1,frames.length-1)].poses[j]
   Object.assign(p,a)
   for(const key of ['x','y','z','pitch','bob','move','zoom','crouch','kick','sprint'])p[key]=qt(a[key],b[key],w)
   p.yaw=a.yaw+mi(b.yaw-a.yaw)*w
  })
  rt[0]=Ke[replay.id];draw(dt)
 }finally{
  rt[0]=me;replaying=false
  Ke.forEach((p,j)=>Object.assign(p,saved[j]))
 }
}
const paintColours=words('263035|586747|bda779|66717b|e0e3da|687350|c8a878|9b865d|b69875|bda883|383f42|466244|ae9370|70808c|50624a|a93225|356080|485734|6e795f|776658|5a6b48|ddab4b|bcc4ca|be8045|828f98|222a30|936d49|6c5244|c88f33|544877|e5cc81')
const paintCache=new Map()
function texture(id){
 if(!id)return It.coat
 if(paintCache.has(id))return paintCache.get(id)
 const canvas=Kn(256),ctx=canvas.getContext('2d')
 let seed=id*919+1
 const roll=()=>((seed=seed*16807%2147483647)/2147483647)
 ctx.fillStyle='#'+paintColours[id];ctx.fillRect(0,0,256,256)
 for(let i=0;i<(id>=21?140:210);i++){
  ctx.fillStyle=pick(['#10191888','#f4e5bd53','#080a0e69','#4c422856'],i)
  const x=roll()*256,y=roll()*256
  for(const dx of [-256,0,256])for(const dy of [-256,0,256]){
   if(id>=21){ctx.fillRect(x+dx,y+dy,roll()*35,.42);continue}
   if(id>=11&&id<=13)ctx.fillRect(Math.round(x/9)*9+dx,Math.round(y/9)*9+dy,18,9*(1+Math.floor(roll()*3)))
   else{ctx.beginPath();ctx.ellipse(x+dx,y+dy,7+roll()*31,id>=14&&id<=16?3:5+roll()*10,id>=14&&id<=16?-.68:roll()*2,0,ps);ctx.fill()}
  }
 }
 const tex=new Zn(canvas);tex.colorSpace=zt;tex.wrapS=tex.wrapT=Es;tex.needsUpdate=true
 paintCache.set(id,tex);return tex
}
// All pose progress comes from the existing game clock, including in the killcam.
function ease(a,b,t){
 const u=Le((t-a)/(b-a))
 return u*u*(3-2*u)
}
function pulse(t,a,b,c,d){return ease(a,b,t)*(1-ease(c,d,t))}
function look(p,rig){
 dress(p,rig)
 const id=p.kit,g=catalog[id],type=g.type,model=rig.cover
 const trim=[16,17,18,19].find(i=>part(p,i))
 const tint=p.load.camo[p.slot]||(trim?[24,26,5,25][trim-16]:0)
 rig.tint=tint
 if(!Cn){
  vc.value=texture(tint);qd.value=tint?1:0
  mu._cloth.color.set(p.load.skin?palette[p.load.skin]:0xffffff)
 }
 const small=type===4,bull=id===13,heavy=type===7,long=type===3
 const z=p.zoom,h=1-z,motion=Ge.motion/100,walk=p.move*h*motion,step=Math.sin(p.bob)*walk
 const run=p.sprint,slide=p.slide||0,kick=p.kick,cast=throwMotion(p)
 const t=p.reload?1-p.reload/g.refill:0,tilt=pulse(t,0,.23,.71,1),take=pulse(t,.16,.4,.52,.73),reach=pulse(t,.025,.21,.692,.953)
 const look=p.inspect?1-p.inspect/1.48:0,expose=pulse(look,0,.31,.64,1),roll=Math.sin(ps*look)*expose
 const slash=p.slashAt>=0&&Vt-p.slashAt<.42
 const swap=p.castEnd>Vt||slash?0:Math.sin(Le(p.swap/(part(p,12)?.24:.38))*$e)
 model.visible=!p.meleeOnly
 const breath=Math.sin(Vt*1.73+p.id)*.0021*h
 const recoil=g.pitch*2.52*kick,cycle=Le((Vt-(p.lastFire??-100))/g.rate)
 const chamber=pulse(cycle,.09,.31,.41,.89),pump=id===60?chamber*.086:0
 const baseDepth=small?.363:bull?.477:heavy?.684:id===20?.591:long?.536:.476
 const inspectDepth=small?.391:bull?.52:heavy?.86:long?.83:.687
 const pivot=small?.068:bull?.026:heavy?.154:long?.22:id===60?.252:.138
 const rx=.05*h+recoil-.235*run+(bull?.053:.186)*tilt-.51*swap-.19*cast-.063*slide+.012*walk*Math.cos(p.bob*2)+.015*p.swayY*h
 const ry=(small?.215:bull?.242:heavy?.126:.168)*h+.02*step+.43*run+(bull?.409:.182)*tilt+.019*p.swayX*h
 const rz=-.04*h-.034*step-.22*run-.04*p.swayX+(bull?.33:-.38)*tilt+.28*cast+.135*slide+kick*g.twist
 const x=(small?.148:heavy?.224:.171)*h+step*.013+.013*p.swayX*h+(bull?-.041:.019)*tilt+.03*run
 const y=qt(small?-.168:heavy?-.254:bull?-.229:-.197,-model.sight,z)+Math.cos(p.bob*2)*walk*.008+breath
 const depth=qt(baseDepth,small?.317:long?.469:baseDepth-.023,z)
 rig.root.position.set(qt(x,pivot+.021*roll,expose),
  qt(y,small?-.035:-.051,expose)-p.land*.018+.008*p.swayY*h-swap*.292+tilt*(bull?.087:.038)-.059*run-slide*.065-cast*.21-.008*kick,
  -qt(depth,inspectDepth,expose)+recoil*.65-tilt*(bull?.123:.049)+Math.sin(p.bob*2)*walk*.006-.013*roll)
 rig.root.rotation.set(qt(rx,.089+.116*roll,expose),qt(ry,1.297+.21*roll,expose),qt(rz,-.11+.24*roll,expose),'YXZ')
 const tubeLoad=id===60||id===64,top=bull||id===74
 const travel=tubeLoad?Math.sin(t*ps*3)*.026:take*(top?.147:small?-.174:-.223)
 const side=(bull?-.116:-.069)*take
 model.feed.position.set(side,travel,take*(top?-.047:.062))
 model.feed.rotation.set(take*(top?.23:-.18),take*.127,-take*.136)
 model.action.position.z=pump+(small?.05:.024)*kick+.038*pulse(t,.707,.794,.806,.915)
 model.action.rotation.x=id===71?-.466*tilt:0
 if(!rig.support){
  rig.support=gloveRig(rig.left,1)
  rig.main=gloveRig(rig.left,-1)
 }
 const dest=small?-.026:bull?.134:id===20?.182:heavy?-.269:-.126
 const graspY=bull?.111:top?.129:tubeLoad?-.043:heavy?.026:-.106
 for(const [hand,left] of [[rig.main,false],[rig.support,true]]){
  const {wrist,thumb,fingers,arm}=hand
  if(left){
   wrist.position.set(-.006+side-(bull?.016:.054)*reach*(1-take)-.092*cast,qt(model.palm+.047,graspY,reach)+travel,qt(-model.hand+pump,dest,reach)+.036*take)
   wrist.rotation.set(-.155+reach*.31,reach*-.47+.11*expose,-.07-reach*(bull?.28:top?1.37:.46))
  }else{
   wrist.position.set(.001,-.049,.019);wrist.rotation.set(1.23,-.11,-.06)
  }
  const loosen=left?Math.sin(reach*$e)+cast*.61:0
  thumb.rotation.x=-.35*loosen-.073*roll
  fingers.forEach((finger,i)=>finger.rotation.z=-loosen*(.41+i*.071)-.041*roll)
  if(left)presentCast(p,rig,hand)
  else wrist.visible=!p.meleeOnly
  const elbow=Lt(left?-.35-reach*.288:.43,-.36,left?.29-reach*.21:.29)
  elbow.applyQuaternion(rig.root.quaternion.clone().invert()).sub(wrist.position)
  elbow.applyQuaternion(wrist.quaternion.clone().invert());elbow.x*=wrist.scale.x
  arm.position.set(-.052,-.062,.05)
  arm.quaternion.setFromUnitVectors(Lt(0,0,-1),elbow.normalize())
 }
 const flash=rig.flash
 flash.position.set(0,model.axis,-model.tip-.022);flash.visible=p.flash>0
 flash.material.rotation=Vt*633;flash.scale.setScalar((.25+Math.sin(Vt*40)*.036)*(1-z*.55))
 Tc.intensity=flash.visible?.164:0
 Tc.position.copy(flash.position).applyQuaternion(rig.root.quaternion).add(rig.root.position)
 lc.position.set(-1.3*Math.cos(p.yaw)+Math.sin(p.yaw),2.2,1.1*Math.cos(p.yaw)+Math.sin(p.yaw))
}
function overlay(p,w,h){
 const m=match,c=w/2,b=h/2
 if(replaying){
  mt(0,0,w,56,'#10181deb');mt(0,h-46,w,46,'#10181deb')
  vt(replay.win?'ROUND WINNING KILLCAM':'KILLCAM',24,28,replay.win?21:26,'#ffb758','left',Vr)
  vt(p.name+'   /   '+catalog[p.kit].name,c,28,16,'white','center',An)
  vt('REPLAY',w-24,29,14,'#ffc66b','right',An)
  mt(0,h-46,w*Le((Vt-replay.time)/(replay.win?2.62:2)),3,'#ffc66b')
  if(replay.win){
   drawBanner(p,22,h-119,274,58,'ROUND WINNER')
   vt('ELIMINATED   '+Ke[replay.victim].name,c,h-21,15,'#ffda89','center',An)
  }else vt('RECORDED VIEW',c,h-21,13,'white','center',An)
  return
 }
 if(zn>0)return
 actionArt(p,w,h)
 const dot=(q,label,color='#ffcc60',height=1.6,edge=false)=>{
  const v=Lt(q.x,height,q.z).project(Et)
  if(!Number.isFinite(v.x)||v.z<0||v.z>=1||!edge&&Math.abs(v.x)>.98)return
  const x=Le((v.x+1)*c,53,w-53),y=Le((1-v.y)*b,122,h-112)
  const width=label.length*7.6+18
  mt(x-width/2,y-11,width,22,'#10171dd9',3);vt(label,x,y,12,color,'center',An)
 }
 for(const effect of m.fx){
  const v=Lt(effect.x,effect.y||.8,effect.z).project(Et)
  if(v.z<0||v.z>=1)continue
  const progress=Le((Vt-effect.time)/.48),r=Le(effect.r*h*(.08+progress*.5)/Math.max(2,Dt(effect,p)),4,255)
  const x=c*(1+v.x),y=b*(1-v.y)
  if(effect.blade){
   for(let j=0;j<7;j++)oc(x+Math.cos(j*3)*r,y+Math.sin(j*3)*r,x+Math.cos(j*3)*r*1.62,y+Math.sin(j*3)*r*1.62,'#f6db9e',1.8)
   continue
  }
  const flash=fe.createRadialGradient(x,y,0,x,y,r)
  flash.addColorStop(0,'#fff1a8cc');flash.addColorStop(.44,'#ef8839aa');flash.addColorStop(1,'#67351800')
  fe.globalAlpha=1-progress;mt(x-r,y-r,2*r,2*r,flash);fe.globalAlpha=1
 }
 for(const a of m.areas){
  const ally=!enemy(p,Ke[a.by]),dist=Dt(p,a),color=ally?'#a8e6fa':'#ff977a'
  if(a.robot||a.until<=Vt)continue
  if(a.kind==='throw'){
   flightArt(a,w,h)
  }else if(a.kind==='smoke'){
   const v=Lt(a.x,1.4,a.z).project(Et)
   if(dist<3.8)mt(0,0,w,h,'#acaeacf5')
   else if(v.z>0&&v.z<1){
    const x=(1+v.x)*c,y=(1-v.y)*b,r=h*a.r/dist,gr=fe.createRadialGradient(x,y,0,x,y,r)
    gr.addColorStop(0,'#afb2afff');gr.addColorStop(.55,'#a8adadf8');gr.addColorStop(1,'#969b9c00');mt(x-r,y-r,2*r,2*r,gr)
   }
  }else if(ally||has(p,20)&&dist<12||dist<7&&clearPath(p,a)){
   if(a.kind==='blade'){
    const v=Lt(a.x,Math.max(.23,a.y),a.z).project(Et)
    if(v.z>0&&v.z<1)gearArt(2,c*(1+v.x),b*(1-v.y),.41,1.16)
   }
   const name=a.kind==='blade'?'RECOVER KNIFE':a.gear!=null?items[+(a.gear>=10)][a.gear%10]:({heat:'Fire',remote:'C4',supply:'Field Supply',delayed:'Cluster'}[a.kind]||a.kind)
   dot(a,name.toUpperCase()+(ally?'  '+Math.ceil(a.until-Vt)+'s':''),color,.68)
  }
 }
 for(const [i,site] of m.zones.entries()){
  if(site.dead||modeIs(19)&&i!==m.gate)continue
  const left=m.bomb?.zone===i?' '+Math.ceil(m.bomb.time-Vt)+'s':site.fill>0&&site.fill<1?' '+Math.ceil(site.fill*100)+'%':''
  dot(site,site.label+left,fi[site.owner]||'#ffce71',2.15,true)
 }
 for(const flag of m.flags)if(flag.carrier!==p.id)dot(flag,'FLAG',fi[flag.team],1.12,true)
 if(modeIs(8)&&!m.bomb&&m.caseId!==p.id)dot(Ke[m.caseId]||m.casePos,'CASE','#ffd477',1.1,true)
 if(p.blind>Vt)mt(0,0,w,h,'rgba(245,242,215,'+Le((p.blind-Vt)*1.25)+')')
 for(const d of m.drops){
  if(d.tag||d.crate){
   if(clearPath(p,d)){if(d.crate&&Cn)drawSupply(d,w,h);dot(d,d.tag?'TAG':'SUPPLY',fi[d.team],d.tag?.67:.94)}
  }else if(Dt(d,p)<12&&clearPath(p,d))drawDrop(p,d,w,h)
 }
 if(p.beacon)dot(p.beacon,'NEXT SPAWN','#a9e9ab',.92)
 const status=m.nuke?'TACTICAL NUKE   '+Math.ceil(m.nuke.time-Vt):m.until>Vt&&book.subtitles?m.text:modeIs(2)?'ROUND '+m.round+'    /    '+(m.attack===p.team?'ATTACK':'DEFEND'):modeIs(12)?p.meleeOnly?'INFECTED  /  KNIFE':'SURVIVE':modeIs(18)?p.prop?'PROP  /  HIDE':'HUNT THE CRATES':modeIs(19)?'GATE '+Math.min(10,m.gate+1)+' / 10':modeIs(14)?Math.max(0,3-p.deaths)+' LIVES':individual()?'YOU       /       RIVAL':''
 if(status){mt(c-153,82,306,24,'#10171de6',3);vt(status,c,94,14,'#ffdd93','center',An)}
 callFeed(p,w)
 if(p.hp<=0)return
 const d=nearest(p)
 if(Cn&&d&&!d.crate&&!sheets.has(d.kit))sheet(d.kit)
 if(p.action||d){
  const key=keyName('E'),text=p.action?'HOLD '+key+'   /   '+p.action:key+'   /   '+(d.crate?'CLAIM DROP':p.slots.includes(d.kit)?'REFILL '+catalog[d.kit].name:(slotFor(d.kit)?'SECONDARY':'PRIMARY')+'   →   '+catalog[d.kit].name)
  mt(c-148,b+114,296,33,'#0b1116ea',3);vt(text,c,b+131,16,'#ffe4a1','center',An)
  if(p.action)mt(c-148,b+147,296*Le(p.holding),3,'#ffbe46')
 }
 equipmentHUD(p,w,h)
 streakHUD(p,w,h)
 if(p.zoom>.6&&(part(p,1)||part(p,2)||part(p,4)||part(p,15))){
  _c(c,b,part(p,2)?3:2,'#ff6242')
  if(part(p,4)||part(p,15)){fe.strokeStyle='#fff9';fe.lineWidth=1.5;fe.beginPath();fe.arc(c,b,part(p,4)?10:17,0,ps);fe.stroke()}
 }
}
