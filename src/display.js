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
 rig.root.scale.set(1,1,length+(p.kit%10)*.002)
 rig.root.position.y-=p.slide*.088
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
  if(a.kind==='throw'){
   const f=Le((Vt-a.start)/(a.until-a.start))
   dot({x:qt(a.from.x,a.x,f),z:qt(a.from.z,a.z,f)},'•',color,1.3+Math.sin(f*$e)*1.6)
  }else if(a.kind==='smoke'){
   const v=Lt(a.x,1.4,a.z).project(Et)
   if(dist<3.8)mt(0,0,w,h,'#acaeacf5')
   else if(v.z>0&&v.z<1){
    const x=(1+v.x)*c,y=(1-v.y)*b,r=h*a.r/dist,gr=fe.createRadialGradient(x,y,0,x,y,r)
    gr.addColorStop(0,'#afb2afff');gr.addColorStop(.55,'#a8adadf8');gr.addColorStop(1,'#969b9c00');mt(x-r,y-r,2*r,2*r,gr)
   }
  }else if((ally||has(p,20)||dist<7||a.robot)&&!a.stealth)dot(a,a.kind.toUpperCase(),color,.62)
 }
 for(const [i,site] of m.zones.entries()){
  if(site.dead||modeIs(19)&&i!==m.gate)continue
  const left=m.bomb?.zone===i?' '+Math.ceil(m.bomb.time-Vt)+'s':site.fill>0&&site.fill<1?' '+Math.ceil(site.fill*100)+'%':''
  dot(site,site.label+left,fi[site.owner]||'#ffce71',2.15,true)
 }
 for(const flag of m.flags)if(flag.carrier!==p.id)dot(flag,'FLAG',fi[flag.team],1.12,true)
 if(modeIs(8)&&!m.bomb&&m.caseId!==p.id)dot(Ke[m.caseId]||m.casePos,'CASE','#ffd477',1.1,true)
 if(p.blind>Vt)mt(0,0,w,h,'rgba(245,242,215,'+Le((p.blind-Vt)*1.25)+')')
 for(const d of m.drops)if(d.tag||d.crate||Dt(d,p)<5){
  if(!d.tag&&!d.crate&&Dt(d,p)<2.25)continue
  if(qr(ki(p),Lt(d.x,.35,d.z)))dot(d,d.tag?'TAG':d.crate?'SUPPLY':catalog[d.kit].name,d.tag||d.crate?fi[d.team]:'#ffffff',.4)
 }
 const status=m.nuke?'TACTICAL NUKE   '+Math.ceil(m.nuke.time-Vt):m.until>Vt&&book.subtitles?m.text:modeIs(2)?'ROUND '+m.round+'    /    '+(m.attack===p.team?'ATTACK':'DEFEND'):modeIs(12)?p.meleeOnly?'INFECTED  /  KNIFE':'SURVIVE':modeIs(18)?p.prop?'PROP  /  HIDE':'HUNT THE CRATES':modeIs(19)?'GATE '+Math.min(10,m.gate+1)+' / 10':modeIs(14)?Math.max(0,3-p.deaths)+' LIVES':individual()?'YOU       /       RIVAL':''
 if(status){mt(c-153,82,306,24,'#10171de6',3);vt(status,c,94,14,'#ffdd93','center',An)}
 if(p.hp<=0)return
 if(p.action||nearest(p)){
  const d=nearest(p)
  const key=p.action?'HOLD E   /   '+p.action:'E   /   '+(d.crate?'CLAIM DROP':catalog[d.kit].name)
  mt(c-115,b+119,230,29,'#121c20df',3);vt(key,c,b+133,14,'#fff','center',An)
  if(p.action)mt(c-115,b+148,230*Le(p.holding),3,'#ffbe46')
 }
 if(modeIs(19,12,18,13,14))return
 const disabled=m.emp[p.team]>Vt||p.hack>Vt
 for(let j=0;j<3;j++){
  const id=p.load.streaks[j],on=p.tokens.includes(id),y=h-163+j*26
  mt(24,y,202,23,on?'#fdc755':'#0c171dcf',2)
  vt((j+3)+'   '+streaks[id][1].toUpperCase(),34,y+12,12,on?'#141d23':'#efefef','left',An)
  vt(disabled?'EMP':on?'READY':Math.min(p.streak,requirement(p,id))+'/'+requirement(p,id),216,y+12,12,on?'#141d23':'#ffc561','right',An)
 }
 const bonus=p.tokens.find(id=>!p.load.streaks.includes(id))
 if(bonus!=null){mt(24,h-191,202,25,'#ffca62');vt('T   '+streaks[bonus][1],33,h-178,14,'#111')}
 if(!pi){
  const line=[0,1].map(j=>(j?'X':'G')+' '+items[j][p.load.gear[j]].toUpperCase()+' '+p.gear[j]).join('    ')
  mt(w-335,h-117,311,24,'#0c171dcf',2);vt(line,w-35,h-105,12,'#eee','right',An)
 }
 if(p.zoom>.6&&(part(p,1)||part(p,2)||part(p,4)||part(p,15))){
  _c(c,b,part(p,2)?3:2,'#ff6242')
  if(part(p,4)||part(p,15)){fe.strokeStyle='#fff9';fe.lineWidth=1.5;fe.beginPath();fe.arc(c,b,part(p,4)?10:17,0,ps);fe.stroke()}
 }
}
