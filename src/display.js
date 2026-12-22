// A replay contains poses only. Temporarily present the recorded world without advancing its simulation.
const poseKeys='x y z yaw pitch kick kicker lean ground crouch move bob flash sprint zoom reload kit slot swap inspect land flinch hp respawn swayX swayY'.split(' ')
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
 if(!replay||rt[0].hp>0||Vt-replay.time>2||zn||!Ke[replay.id])return draw(dt)
 const saved=Ke.map(pose),me=rt[0],frames=replay.frames
 const r=Le((Vt-replay.time)/1.94)* (frames.length-1),i=Math.floor(r),w=r-i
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
function look(p,rig){
 dress(p,rig)
 const type=catalog[p.kit].type
 const trim=[16,17,18,19].find(i=>part(p,i))
 const id=p.load.camo[p.slot]||(trim?[24,26,5,25][trim-16]:0)
 vc.value=texture(id);qd.value=id?1:0
 mu._cloth.color.set(p.load.skin?palette[p.load.skin]:0xffffff)
 const length=[1,1,1.085,1,1,1,.94,1.04][type]
 const item=catalog[p.kit],shape=item.form
 const ext=[0,-.065,.04,-.06,.085,0,.033,-.085,.062,-.1][shape]
 rig.root.scale.set(1,1,length+ext)
 const offset=(1-p.zoom)*(shape-4)*.004
 rig.root.position.x+=offset
 rig.root.position.z+=offset+([.0,.02,-.027,-.032,.036,.025,-.02,-.05][type])*(1-p.zoom)
 rig.root.rotation.z+=offset*1.6
 if(p.reload)rig.root.rotation.y+=Math.sin($e*p.reload/item.refill)*([.04,.12,-.13,.08,.25,.21,-.03,-.15][type]+offset*2)
 const cast=throwMotion(p)
 rig.root.position.y-=p.slide*.088+cast*.14
 rig.root.rotation.x-=cast*.22
 rig.root.rotation.z+=cast*.24
 rig.left.position.y-=cast*.26
}
function overlay(p,w,h){
 const m=match,c=w/2,b=h/2
 if(replaying){
  mt(0,0,w,56,'#10181deb');mt(0,h-46,w,46,'#10181deb')
  vt('KILLCAM',24,28,26,'#ffb758','left',Vr)
  vt(p.name+'   /   '+catalog[p.kit].name,c,28,16,'white','center',An)
  vt('REPLAY',w-24,29,14,'#ffc66b','right',An)
  mt(0,h-46,w*Le((Vt-replay.time)/2),3,'#ffc66b')
  vt('RECORDED VIEW',c,h-21,13,'white','center',An);return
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
   const name=a.gear!=null?items[+(a.gear>=10)][a.gear%10]:({heat:'Fire',remote:'C4',supply:'Field Supply',delayed:'Cluster'}[a.kind]||a.kind)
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
 if(p.zoom>.6&&(part(p,1)||part(p,2)||part(p,4)||part(p,15))){
  _c(c,b,part(p,2)?3:2,'#ff6242')
  if(part(p,4)||part(p,15)){fe.strokeStyle='#fff9';fe.lineWidth=1.5;fe.beginPath();fe.arc(c,b,part(p,4)?10:17,0,ps);fe.stroke()}
 }
}
