const keyName=letter=>(book.bind['Key'+letter]||'Key'+letter).slice(3)
const keyFill='#ffc767',panelInk='rgba(10,18,23,.88)'
function keyCap(label,x,y,active=false){
 mt(x,y,22,21,active?'#172027':'#f1f2ec',3)
 vt(label,x+11,y+11,15,active?'white':'#0e1418','center')
}
const perkMarks=words('↻|+|◒|»|⬟|◇|⇄|◉|✦|−|»|◒|✧|Ⅱ|+|⬟|⇄|◌|†|◎|◈|⚙|⬡|»|✚')
function equipmentHUD(p,w,h){
 const m=match,disabled=m.emp[p.team]>Vt||p.hack>Vt
 const locked=modeIs(19,12,18,13,14),thin=w<825,base=thin?190:231
 const bottom=h-(pi?73:92),left=w-24-base
 if(!locked){
  let i=0
  for(const id of p.load.perks){
   const col=['#88daff','#ff9885','#f4da84'][i]
   const y=(thin?143:176)+i*27
   const active=id===0&&p.reload||id===1&&p.badge==='RESUPPLIED'&&p.badgeTime>0||id===3&&p.sprint>.4||id===10&&p.zoom>.4||id===15&&p.flinch>.01||id===16&&(p.swap||p.castEnd>Vt)||id===17&&p.move>.1||id===24&&p.down
   const label=perks[id][0]+(pro(p,id)?'  ★':'')+(id===6?'  ['+keyName('B')+']':'')
   mt(24,y,thin?148:167,24,active?col:panelInk,3)
   mt(24,y,3,24,col)
   vt(perkMarks[id],42,y+12,15,active?'#101b22':col,'center','bold FONTpx sans-serif')
   vt(label,58,y+13,15,active?'#101b22':'#f4f6f6')
   i++
  }
  const alerts=[]
  for(const [until,label]of [[m.scans[p.team],'UAV'],[m.black[p.team],'BLACKBIRD'],[m.jam[p.team],'RADAR JAMMED'],[m.emp[p.team],'EMP'],[p.hack,'DISRUPTED'],[p.slow,'SLOWED']]){
   if(until>Vt)alerts.push(label+'  '+Math.ceil(until-Vt)+'s')
  }
  for(const a of m.areas)if(a.by===p.id&&(a.robot||a.kind==='guided')&&!a.j)alerts.push((a.title||a.kind).toUpperCase()+'  '+Math.ceil(a.until-Vt)+'s')
  if(alerts.length){
   const y=(thin?143:176)+86
   for(let n=0;n<Math.min(3,alerts.length);n++){
    mt(24,y+n*24,168,22,'#122531e8',2);vt(alerts[n],35,y+n*24+11,14,'#9be6ff')
   }
  }
  if(!disabled&&(m.scans[p.team]>Vt||m.black[p.team]>Vt)){
   const r=w<740?53:69
   fe.save();fe.translate(23+r,23+r);fe.rotate((Vt%2)*$e)
   fe.beginPath();fe.moveTo(0,0);fe.arc(0,0,r,-1.24,0);fe.fillStyle='#7ee4fa30';fe.fill()
   oc(0,0,r,0,'#80efffbd',1.8);fe.restore()
  }
  for(let j=0;j<3;j++){
   const id=p.load.streaks[j],amount=p.tokens.filter(t=>t===id).length,need=requirement(p,id)
   const on=!!amount&&!disabled,spent=!on&&p.earned?.includes(id),y=bottom-102+j*34
   const ink=on?'#10181c':'#fbf9f2',fill=on?keyFill:panelInk
   mt(24,y,base,30,fill,3);keyCap(String(j+3),30,y+4,on)
   vt(streaks[id][1].toUpperCase(),60,y+16,thin?13:15,ink)
   vt(disabled?'EMP':on?amount>1?'×'+amount:'READY':spent?'USED':p.streak+'/'+need,base+15,y+16,14,on?'#151f22':keyFill,'right')
   mt(24,y+29,base*Le(p.streak/need),2,on?'white':keyFill)
  }
  const bonus=p.tokens.find(id=>!p.load.streaks.includes(id))
  if(bonus!=null){mt(24,bottom-139,base,30,keyFill,3);keyCap(keyName('T'),30,bottom-135,true);vt(streaks[bonus][1],60,bottom-123,15,'#13191c')}
  for(let j=0;j<2;j++){
   const enabled=p.gear[j]>0,remote=!j&&m.areas.some(a=>a.by===p.id&&a.kind==='remote')
   const y=bottom-128+31*j
   mt(left,y,base,28,panelInk,3);keyCap(keyName(j?'X':'G'),left+5,y+3)
   vt(remote?'Detonate':items[j][p.load.gear[j]],left+35,y+15,16,enabled||remote?'white':'#b5b8bc')
   vt(remote?'ARMED':enabled?'× '+p.gear[j]:'EMPTY',w-33,y+15,14,enabled||remote?keyFill:'#c8c8c8','right')
  }
 }else if(!modeIs(19)){
  mt(24,bottom-32,base,28,panelInk,3);vt('STREAKS OFF   /   '+modes[m.mode].toUpperCase(),32,bottom-17,13,keyFill)
 }
 if(p.slots.length===2&&!p.meleeOnly&&!p.prop){
  for(const j of [0,1]){
   const id=p.slots[j],active=p.slot===j,y=bottom-63+31*j
   mt(left,y,base,29,active?'#28353df7':panelInk,2)
   mt(left,y,3,29,active?keyFill:'#697982')
   vt((j+1)+'   '+(j?'SECONDARY':'PRIMARY'),left+10,y+15,13,active?keyFill:'#c8d0d4')
   vt(names[id],w-33,y+15,thin?14:16,active?'white':'#c8d0d4','right')
  }
 }
}
const floorIcons=new Map()
function drawDrop(p,d,w,h){
 const v=Lt(d.x,(d.y||0)+.16,d.z).project(Et)
 if(v.z<0||v.z>=1||Math.abs(v.x)>1||v.y < -1.12||v.y>1)return
 const x=w*(1+v.x)/2,y=h*(1-v.y)/2,r=Le(260/(Dt(d,p)+.53),25,142)
 const active=Dt(d,p)<2.8,id=d.kit
 fe.save();fe.translate(x,y);fe.rotate(-.12)
 fe.beginPath();fe.ellipse(0,6,r*.57,r*.1,0,0,ps);fe.fillStyle='#0c111891';fe.fill()
 if(Cn){
  const img=sheets.get(id)?.image
  if(img)tile(fe,img,5,-r*.6,-r*.35,r*1.2,r*.68)
  else{
   const t=catalog[id].type
   if(!floorIcons.has(t))floorIcons.set(t,new Path2D(glyphs[t]))
   fe.save();fe.scale(r/120,r/129);fe.translate(-60,-23)
   fe.lineWidth=3;fe.strokeStyle='#fae7c9';fe.stroke(floorIcons.get(t))
   fe.fillStyle='#21282c';fe.fill(floorIcons.get(t));fe.restore()
  }
 }
 const tint=active?keyFill:'#f6f3e6'
 oc(-r*.39,r*.16,r*.39,r*.16,tint,1.6)
 fe.restore()
 if(active||Dt(d,p)<7.5){
  const cy=y-26-r*.12
  mt(x-58,cy-11,116,22,panelInk,2)
  vt(names[id],x,cy+1,15,tint,'center')
 }
}
const band=['#e4aa40','#e86132','#dadfe5','#f48952','#e5c466','#b1b78a','#eb762c','#e1642c','#d48637','#f3b456','#d5ecfa','#6cbfd9','#eae7de','#c5bba8','#8dceee','#94b461','#e67659','#a7c6d6','#9bd4a3','#71bcea']
function gearArt(id,x,y,scale,spin){
 fe.save();fe.translate(x,y);fe.rotate(spin);fe.scale(scale,scale)
 const tint=band[id],round=[0,1,3,8,9].includes(id)
 if(id===2){
  fe.fillStyle='#cfd6d4';fe.fill(new Path2D('M-5 -9 L0 -50 Q9 -33 6 -9 Z'));mt(-5,-9,10,34,'#373d3c',3);mt(-10,-11,20,4,'#9b9c8f',2)
 }else{
  const radius=round?20:id===4||id===5?24:15
  const g=fe.createLinearGradient(-radius,0,radius,0)
  g.addColorStop(0,'#24292a');g.addColorStop(.27,round?'#90926d':'#a4a9a5');g.addColorStop(.7,round?'#505549':'#525c5d');g.addColorStop(1,'#1f2425')
  mt(-10,-30,20,16,'#333938',4);mt(-9,-31,17,4,'#b5b4a8',1)
  mt(-radius,-20,radius*2,46,g,round?17:6)
  mt(-radius,-9,radius*2,5,tint,1)
  if(round){
   for(const d of [-1,0,1])oc(8*d,-14,8*d,20,'#22292399',2)
   for(let i=-1;i<3;i++)oc(-17,i*9,17,i*9,'#191b1b80',2)
  }else for(let j=0;j<4;j++)mt(-9,j*3+3,15-j*2,1,'#dfded4b5')
  fe.strokeStyle='#dadbd5';fe.lineWidth=2;fe.beginPath();fe.arc(-12,-28,7,0,ps);fe.stroke()
  oc(0,-31,16,-26,'#c7c2b6',4);oc(15,-25,radius+3,3,'#737874',5)
 }
 fe.restore()
}
// Match the hand opening to the simulation release time, independently of frame rate.
let castAtlas=null
function castArt(p,w,h){
 if(p.castEnd<=Vt||!p.hp)return
 const t=Le((Vt-p.castAt)/(p.castEnd-p.castAt)),u=Le((t-.28)*4),ease=u*u*(3-2*u)
 const v=Math.sin(t*$e),x=w*(.245+.083*v+.055*ease),y=h*(1.17-v*.413)
 const size=h*(.72-.078*ease)
 if(t<.403)gearArt(p.castId,x+h*.026,y-h*(.042+.045*ease),h/474,-.47+ease*.33)
 if(castAtlas){
  const frame=Math.round(t*23)
  fe.drawImage(castAtlas,(frame%6)*352,Math.floor(frame/6)*416,352,416,x-size*176/416,y-size*.5,size*352/416,size)
 }
}
function flightArt(a,w,h){
 if(Vt<a.start)return
 const t=Le((Vt-a.start)/(a.until-a.start)),travel=1-(1-t)**1.55
 const arc=[0,10,11,12].includes(a.power),f=arc?Math.min(1,t*1.32):t
 const rise=arc?Math.max(0,Math.sin((t-.75)*$e*4))*.39:0
 const y=qt(a.from.y,.18,f)+Math.sin(f*$e)*(arc?1.02:.51)+rise
 const v=Lt(qt(a.from.x,a.x,travel),y,qt(a.from.z,a.z,travel)).project(Et)
 if(v.z>=1||v.z<=0||!Number.isFinite(v.x))return
 const ownCast=Ke[a.by]===rt[0],b=ownCast?Le(t*3.4):1
 const x=qt(w*.366,(1+v.x)*w/2,b),sy=qt(h*.71,(1-v.y)*h/2,b)
 if(sy>h+32||sy< -32||x< -32||x>w+32)return
 const size=Le(.11+1.25/(1+Dt(rt[0],a)*travel*1.5),.17,1.26)
 gearArt(a.power,x,sy,size,t*9.4)
 if(t>.26){fe.beginPath();fe.arc(x,sy,9,0,ps*(1-t));fe.strokeStyle=ownCast?'#f4d89a':'#f79773';fe.lineWidth=1.7;fe.stroke()}
}
function actionArt(p,w,h){
 castArt(p,w,h)
 for(const a of match.areas){
  if(a.trace&&Vt-a.trace.time<.17){
   const u=Lt(a.x,a.kind==='patrol'?8:1.2,a.z).project(Et),v=Lt(a.trace.x,.94,a.trace.z).project(Et)
   if(v.z>0&&v.z<1&&u.z>0&&u.z<1)oc(w*(1+u.x)/2,h*(1-u.y)/2,w*(1+v.x)/2,h*(1-v.y)/2,'#ffe79b',2)
  }
  if(!['gas','heat','mine','sensor','supply','guard','remote','decoy','smoke'].includes(a.kind))continue
  const dist=Dt(p,a)
  if(dist>30||enemy(p,Ke[a.by])&&!has(p,20)&&!clearPath(p,a))continue
  const v=Lt(a.x,.28,a.z).project(Et)
  if(v.z<=0||v.z>=1)continue
  const x=w*(1+v.x)/2,y=h*(1-v.y)/2,sz=Le(h/(dist+1),11,185)
  if(a.kind==='gas'||a.kind==='heat'||a.kind==='smoke'){
   for(let i=0;i<9;i++){
    const phase=(Vt*.83+i*.17)%1,xx=x+Math.sin(i*47+phase)*sz*a.r*.6,yy=y-phase*sz*1.72
    const heat=a.kind==='heat',r=sz*(heat?.35:.88)*(.66+phase)
    const g=fe.createRadialGradient(xx,yy,0,xx,yy,r)
    g.addColorStop(0,heat?'#ffbb49cc':a.kind==='smoke'?'#c6c7c5be':'#acbf74ae');g.addColorStop(1,heat?'#e0531100':'#b5b7a400')
    fe.globalAlpha=Math.sin(phase*$e);mt(xx-r,yy-r,r*2,r*2,g);fe.globalAlpha=1
   }
  }else if(a.kind==='guard'){
   if(Cn)drawSupply(a,w,h,true)
  }else gearArt(a.kind==='mine'?8:a.kind==='sensor'?19:4,x,y,Le(sz*.004,.16,.9),.22)
 }
}

function drawSupply(d,w,h,guard=false){
 const lift=guard?0:Math.pow(1-Le((Vt-d.born)/.62),2)*5
 const v=Lt(d.x,(d.y||0)+lift,d.z).project(Et)
 if(v.z<=0||v.z>=1)return
 const s=Le(h/(1+Dt(rt[0],d))*.007,.24,2.4)
 fe.save();fe.translate((1+v.x)*w*.5,(1-v.y)*h*.5);fe.scale(s,s)
 if(guard){
  for(const k of [-1,0,1])oc(0,-43,k*31,0,'#303935',6)
  mt(-23,-64,46,27,'#474f40',4);mt(-18,-75,36,14,'#222e31',3)
  _c(0,-67,3,'#ff8351')
 }else{
  mt(-34,-42,68,41,'#3a4638',4);mt(-35,-45,70,13,'#67715a',2)
  for(const d of [-1,1])mt(d*21-3,-45,6,44,'#c59750',1)
  mt(-3,-29,6,21,'#eee3c7');mt(-10,-22,20,6,'#eee3c7')
 }
 fe.restore()
}
