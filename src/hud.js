const keyName=letter=>(book.bind['Key'+letter]||'Key'+letter).slice(3)
const keyFill='#ffc767',panelInk='rgba(10,18,23,.88)'
function keyCap(label,x,y,active=false){
 mt(x,y,22,21,active?'#172027':'#f1f2ec',3)
 vt(label,x+11,y+11,15,active?'white':'#0e1418','center')
}
// The radio and health bars are drawn from the same entities the simulation uses.
function callFeed(p,w){
 const x=w/2
 let row=0
 for(const call of match.calls){
  const who=Ke[call.by],bad=enemy(p,who),side=who===p?'YOU':bad?'ENEMY':'FRIENDLY'
  const color=bad?'#ff9279':who===p?keyFill:'#83d6ff',y=110+row*29
  const label=streaks[call.id][1].toUpperCase()+(call.down?' DOWN':'')
  const text=side+(who===p?'':'  '+who.name)+'    /    '+label
  fe.save();fe.font='bold 17px Cond'
  const width=Math.ceil(fe.measureText(text).width)+40
  fe.globalAlpha=Le((5-Vt+call.time)*2)
  mt(x-width/2,y,width,26,panelInk,3);mt(x-width/2,y,4,26,color)
  vt(text,x,y+14,17,color,'center')
  fe.restore()
  if(++row===2)break
 }
}
function equipmentHUD(p,w,h){
 const m=match,disabled=p.hack>Vt
 const locked=modeIs(19,12,18,13,14),thin=w<825,base=thin?196:244
 const bottom=h-(pi?73:92),left=w-24-base
 if(!locked){
  const top=thin?192:205
  for(const [i,id] of p.load.perks.entries()){
   const col=['#88daff','#ff9885','#f4da84'][i],y=top+i*29
   const boosted=id===3&&p.sprint>.1||id===25&&p.move>.1||id===22&&p.resisted>Vt||id===20&&!blockedRadar(p)&&Ke.some(q=>enemy(p,q)&&q.hp&&q.safe<=0&&aware(p,q))
   const status=id===9?'−100':id===5?p.load.parts[1]?'×2':'1/2':boosted?id===22?'BLOCK':id===20?'SCAN':id===25?'+4.5%':'ON':''
   mt(24,y,169,26,boosted?col:panelInk,3);mt(24,y,3,26,col)
   vt(i+1,41,y+14,16,boosted?'#101b22':col,'center')
   vt(perks[id][0]+(pro(p,id)?' ★':''),56,y+14,17,boosted?'#101b22':'#f4f6f6')
   vt(status,184,y+14,14,boosted?'#101b22':col,'right')
  }
  const alerts=[]
  if(disabled)alerts.push(['DISRUPTED',p.hack,true])
  if(p.slow>Vt)alerts.push(['SLOWED',p.slow,true])
  for(const a of m.areas){
   if(!a.robot||!a.hp||a.until<=Vt)continue
   const hostile=enemy(p,Ke[a.by])
   if(!alerts.some(r=>r[0]===a.title&&r[2]===hostile))alerts.push([a.title,a.until,hostile,a])
  }
  alerts.sort((a,b)=>Number(b[2])-Number(a[2])||b[1]-a[1])
  const bonus=p.tokens.find(id=>!p.load.streaks.includes(id))
  const start=bottom-117
  const available=Math.floor((start-(bonus!=null?38:0)-(top+96))/26)
  for(let k=0;k<Math.min(4,available,alerts.length);k++){
   const [label,until,bad,a]=alerts[k],y=top+95+k*26
   const col=bad?'#ff997b':'#8ddaef'
   const angle=a?mi(Math.atan2(a.x-p.x,p.z-a.z)-p.yaw):0
   const dir=!a?'!':angle<-.32?'◀':angle>.32?'▶':a.kind==='air'?'▲':'◆'
   mt(24,y,thin?185:209,24,panelInk,3)
   vt(dir,40,y+13,12,col,'center','bold FONTpx sans-serif')
   vt(label,54,y+13,16,col)
   vt(Math.ceil(until-Vt)+'s',thin?201:225,y+13,15,col,'right')
  }
  if(!blockedRadar(p)&&activeSupport(p,0)){
   const r=w<740?53:69
   fe.save();fe.translate(23+r,23+r);fe.rotate((Vt%2)*$e)
   fe.beginPath();fe.moveTo(0,0);fe.arc(0,0,r,-1.24,0);fe.fillStyle='#7ee4fa30';fe.fill()
   oc(0,0,r,0,'#80efffbd',1.8);fe.restore()
  }
  for(let j=0;j<3;j++){
   const id=p.load.streaks[j],amount=p.tokens.filter(t=>t===id).length,need=requirement(p,id)
   const on=!!amount&&!disabled,spent=!on&&p.earned?.includes(id),y=start+j*39
   const ink=on?'#10181c':'#fbf9f2',fill=on?keyFill:panelInk
   mt(24,y,base,34,fill,3);keyCap(String(j+3),30,y+6,on)
   vt(streaks[id][1].toUpperCase(),60,y+18,thin?13:16,ink)
   vt(disabled?'EMP':on?amount>1?'×'+amount:'READY':spent?'USED':p.runScore+'/'+need,base+15,y+18,thin?14:16,on?'#151f22':keyFill,'right')
   mt(24,y+32,base*Le(p.runScore/need),2,on?'white':keyFill)
  }
  if(bonus!=null){mt(24,start-37,base,32,keyFill,3);keyCap(keyName('T'),30,start-32,true);vt(streaks[bonus][1],60,start-20,16,'#13191c')}
  if(p.utilityUntil>Vt){
   mt(left,bottom-178,base,30,panelInk,3)
   vt(p.utilityText,left+base/2,bottom-162,thin?13:15,keyFill,'center')
  }
  for(let j=0;j<2;j++){
   const enabled=p.gear[j]>0,remote=!j&&m.areas.some(a=>a.by===p.id&&a.kind==='remote'&&a.until>Vt)
   const y=bottom-144+40*j
   mt(left,y,base,36,panelInk,3);keyCap(keyName(j?'X':'G'),left+6,y+7)
   gearArt(p.load.gear[j]+10*j,left+46,y+19,.42,-.2)
   vt(remote?'Detonate':items[j][p.load.gear[j]],left+65,y+19,thin?14:17,enabled||remote?'white':'#b5b8bc')
   vt(remote?'ARMED':enabled?'× '+p.gear[j]:'EMPTY',w-33,y+19,thin?12:15,enabled||remote?keyFill:'#c8c8c8','right')
  }
 }else if(!modeIs(19)){
  mt(24,bottom-32,base,28,panelInk,3);vt('FIXED KIT   /   '+modes[m.mode].toUpperCase(),32,bottom-17,13,keyFill)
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
  const edge=fe.createLinearGradient(-7,0,7,0)
  edge.addColorStop(0,'#283336');edge.addColorStop(.48,'#7c8687');edge.addColorStop(.54,'#faf5de');edge.addColorStop(1,'#9cadb5')
  fe.fillStyle=edge;fe.fill(new Path2D('M-6 -9 L-6 -37 L1 -56 Q9 -34 6 -9 Z'))
  mt(-5,-9,10,38,'#232b2b',3);mt(-10,-11,20,4,'#9b9c8f',2)
  for(let j=0;j<6;j++)oc(-4,-3+j*5,4,-5+j*5,'#777b71',2)
  mt(-5,24,10,4,'#aa995f',2)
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
// The mesh and small distant sprite follow one continuous screen trajectory.
function handover(a){return Math.min(.29,.138/(a.until-a.start))}
function flightPoint(a,t,firstPerson){
 let v
 if(a.power===2)v=bladePosition(a,t)
 else{
  const travel=1-(1-t)**1.55
  const arc=[0,10,11,12].includes(a.power),f=arc?Math.min(1,t*1.32):t
  const rise=arc?Math.max(0,Math.sin((t-.75)*$e*4))*.39:0
  const y=qt(a.from.y,.18,f)+Math.sin(f*$e)*(arc?1.02:.51)+rise
  v=Lt(qt(a.from.x,a.x,travel),y,qt(a.from.z,a.z,travel))
 }
 v.project(Et)
 if(firstPerson){
  const blend=ease(0,handover(a)*1.42,t)
  if(v.z>=1||v.z<=0||!Number.isFinite(v.x))v.set(0,0,.1)
  v.x=qt(-.206,v.x,blend);v.y=qt(-.262,v.y,blend)
 }else if(v.z>=1||v.z<=0||!Number.isFinite(v.x))return null
 return v
}
function flightArt(a,w,h){
 if(Vt<a.start)return
 const t=Le((Vt-a.start)/(a.until-a.start)),ownCast=Ke[a.by]===rt[0]
 if(ownCast&&t<handover(a)&&rt[0].castEnd>Vt&&rt[0].castId===a.power)return
 const v=flightPoint(a,t,ownCast)
 if(!v)return
 const x=(1+v.x)*w/2,sy=(1-v.y)*h/2
 if(sy>h+32||sy< -32||x< -32||x>w+32)return
 if(a.power===2){
  gearArt(2,x,sy,Le(.28+1.08*(1-t)**3,.26,1.3),t*ps*1.5+.2)
  return
 }
 const size=Le(.12+1.1/(1+Dt(rt[0],a)*t),.19,1.26)
 gearArt(a.power,x,sy,size,t*9.4)
 if(t>.15){
  const col=ownCast?keyFill:enemy(rt[0],Ke[a.by])?'#ff8a6b':'#93defb'
  fe.beginPath();fe.arc(x,sy,14,-$e/2,ps*(1-t)-$e/2);fe.strokeStyle=col;fe.lineWidth=2.5;fe.stroke()
  if(ownCast||Dt(rt[0],a)<6){
   const name=items[+(a.power>=10)][a.power%10]
   mt(x-64,sy-45,128,23,panelInk,3);vt(name,x,sy-33,15,col,'center')
  }
 }
}
function actionArt(p,w,h){

 for(const a of match.areas){
  if(a.robot&&(!a.hp||a.until<=Vt))continue
  if(a.kind==='air'||a.kind==='guard')supportArt(p,a,w,h)
  if(a.trace&&Vt-a.trace.time<.17){
   const u=Lt(a.x,a.y||1.2,a.z).project(Et),v=Lt(a.trace.x,.94,a.trace.z).project(Et)
   if(v.z>0&&v.z<1&&u.z>0&&u.z<1)oc(w*(1+u.x)/2,h*(1-u.y)/2,w*(1+v.x)/2,h*(1-v.y)/2,'#ffe79b',2)
  }
  if(!['gas','heat','mine','sensor','supply','guard','remote','decoy','smoke'].includes(a.kind))continue
  const dist=Dt(p,a)
  if(dist>30||enemy(p,Ke[a.by])&&!(has(p,20)&&dist<12)&&!clearPath(p,a))continue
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
   if(Cn&&clearPath(p,a))drawSupply(a,w,h,true)
  }else gearArt(a.gear??({supply:18,decoy:13,remote:4}[a.kind]??4),x,y,Le(sz*.004,.16,.9),.22)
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
// Compatibility renderer projects the same target that WebGL renders in 3D.
function airSilhouette(a,x,y,size,ink){
 const rotor=a.id===7||a.id===12
 fe.save();fe.translate(x,y);fe.scale(size/100,size/100)
 if(Math.cos(a.heading-rt[0].yaw)<0)fe.scale(-1,1)
 const path=(shape,color)=>{fe.fillStyle=color;fe.fill(new Path2D(shape))}
 if(rotor){
  path('M-35 -9 L-25 -19 L5 -17 L18 -9 L64 1 L84 -31 L95 -30 L88 4 L99 10 L53 10 L18 8 L2 23 L-44 23 Q-74 22 -61 5 L-49 -6Z','#1a2426')
  path('M-59 5 L-47 -5 L-23 -6 L-28 6Z','#85a1ac')
  path('M-18 -4 L4 -4 L2 14 L-19 14Z M12 -4 L29 1 L20 10 L11 10Z','#455450')
  oc(-35,20,-26,31,'#18262e',4);oc(1,15,10,31,'#18262e',4);oc(-48,31,14,31,'#18262e',4)
  oc(-11,-15,-11,-27,'#20282a',5)
  const spin=Math.cos(Vt*41)
  oc(-11-90*spin,-31,-11+90*spin,-23,'#151d20',3)
  oc(-11-90*Math.sin(Vt*41),-24,-11+90*Math.sin(Vt*41),-31,'#303734c9',3)
  _c(86,-20,6,ink)
 }else{
  path('M-101 -6 L-12 -16 L-6 -47 L8 -47 L19 -13 L94 -6 L106 5 L22 9 L11 23 L-11 23 L-28 10 L-106 5Z','#1e2c33')
  path('M-12 -14 L0 -33 L13 -14 L10 14 L0 21 L-10 12Z','#536462')
  path('M-9 0 Q0 -12 9 0 L6 11 L-6 11Z','#91aaba')
  for(const side of [-1,1])_c(side*97,1,3.8,ink)
 }
 fe.restore()
}
function supportArt(p,a,w,h){
 const hostile=enemy(p,Ke[a.by]),col=hostile?'#ff896b':'#84dfff'
 const air=a.kind==='air',pos=Lt(a.x,air?a.y:.82,a.z)
 if(!qr(ki(p),pos))return
 const d=pos.distanceTo(ki(p)),v=pos.project(Et)
 if(v.z<=0||v.z>=1||Math.abs(v.x)>1.02||Math.abs(v.y)>1.02){
  if(air&&a.until>Vt){
   const bearing=mi(Math.atan2(a.x-p.x,p.z-a.z)-p.yaw)
   const x=w/2+Le(bearing/1.4,-1,1)*w*.28,y=77
   fe.save();fe.translate(x,y);fe.rotate(bearing)
   fe.beginPath();fe.moveTo(0,-10);fe.lineTo(-7,6);fe.lineTo(0,3);fe.lineTo(7,6);fe.closePath()
   fe.fillStyle=col;fe.strokeStyle=panelInk;fe.lineWidth=2;fe.stroke();fe.fill();fe.restore()
  }
  return
 }
 const x=w*(1+v.x)/2,y=h*(1-v.y)/2
 const size=Le(h/(2*d*Math.tan(Et.fov*$e/360))*(a.id===12?3.4:2.8),16,218)
 if(air&&Cn)airSilhouette(a,x,y,size,col)
 const label=hostile?'ENEMY ':'ALLY '
 const cy=y-size*(air?.52:.45)-22,bar=a.id===7?193:152
 mt(x-bar/2,cy-12,bar,25,panelInk,3)
 vt(label+a.title.toUpperCase(),x,cy+1,15,a.hurt>Vt?'white':col,'center')
 mt(x-bar/2,cy+12,bar,4,'#293233');mt(x-bar/2,cy+12,bar*a.hp/a.maxHp,4,a.hurt>Vt?'white':col)
 if(hostile&&air&&Math.abs(v.x)<.25&&Math.abs(v.y)<.32){
  mt(x-63,y+size*.45+9,126,20,panelInk,2);vt('SHOOT DOWN',x,y+size*.45+20,13,col,'center')
 }
}
