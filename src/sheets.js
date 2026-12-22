// Request the equipped pair only. Atlas tiles are drawn from the same rigs as WebGL.
const sheets=new Map(),masked=new Map()
function sheet(id){
 if(!catalog[id])return null
 let row=sheets.get(id)
 if(!row||row.retryAt&&performance.now()>=row.retryAt){
  row={image:null}
  row.ready=Mc('pose-'+id).then(image=>{image.kitId=id;return row.image=image}).catch(()=>{
   row.retryAt=performance.now()+15000
   return null
  })
 }else sheets.delete(id)
 sheets.set(id,row)
 if(sheets.size>6)sheets.delete(sheets.keys().next().value)
 return row
}
function tile(ctx,img,j,x,y,w,h,camo=0){
 if(!img)return
 const u=(j%3)*896,v=Math.floor(j/3)*504
 if(!camo){ctx.drawImage(img,u,v,896,504,x,y,w,h);return}
 const key=img.kitId+'-'+j+'-'+camo
 let pc=masked.get(key)
 if(!pc){
  pc=Kn(896,504)
  const c=pc.getContext('2d')
  c.drawImage(img,u,v,896,504,0,0,896,504)
  c.globalCompositeOperation='source-atop'
  c.fillStyle='#'+paintColours[camo];c.globalAlpha=.27;c.fillRect(0,0,896,504)
  c.fillStyle=c.createPattern(texture(camo).image,'repeat')
  c.globalAlpha=.34;c.fillRect(0,0,896,504)
  if(masked.size>=8)masked.delete(masked.keys().next().value)
  masked.set(key,pc)
 }
 ctx.drawImage(pc,x,y,w,h)
}
function displayKits(){
 for(const canvas of pc('canvas[data-sheet]')){
  const id=+canvas.dataset.sheet
  sheet(id).ready.then(img=>{
   if(!img||!canvas.isConnected)return
   const c=canvas.getContext('2d')
   tile(c,img,5,0,0,896,504,+canvas.dataset.finish)
  })
 }
}
function drawHand(ctx,p,j,x,y,w,h,fallback){
 const img=sheet(p.kit)?.image
 const a=throwMotion(p)
 y+=h*(a*.27+p.slide*.16)
 if(!img){ctx.drawImage(fallback,x,y,w,h);return}
 const pose=p.sprint>.64&&!j?4:j
 const reload=p.reload?1-p.reload/catalog[p.kit].refill:0,inspect=Math.sin($e*Le(p.inspect/1.48))
 const sway=Math.sin(reload*$e)
 if(pose===4)y-=h*.085*p.sprint
 if(pose===0)y+=Math.sin(cc*1.68)*h*.002
 if(pose===2){x+=w*.054*(1-inspect);y+=h*(1-inspect)*.15}
 if(pose===3){x+=w*Math.sin(ps*reload)*.031;y+=h*(.065-sway*.074)}
 if(p.zoom>0&&p.zoom<1&&pose<2){
  x-=w*.11*(p.zoom-pose)
  y-=h*.125*(p.zoom-pose)
 }
 ctx.save()
 const roll=(sway*.11-inspect*.072+Math.sin(p.bob)*p.sprint*.028-p.swayX*.03+a*.12)
 ctx.translate(x+w*.72,y+h);ctx.rotate(roll)
 const camo=p.load.camo[p.slot]||0
 tile(ctx,img,pose,-w*.72,-h,w,h,camo)
 ctx.restore()
}
const floorModels=new Map()
function clearFloor(){
 for(const pool of supportPool.values())for(const obj of pool)obj.visible=false
 for(const obj of floorModels.values()){
  obj.removeFromParent()
  obj.paint?.traverse(q=>q.geometry?.dispose())
 }
 floorModels.clear()
}
function floorItems(p){
 if(Cn||!match)return
 supportItems()
 const keep=new Set()
 for(const d of match.drops){
  if(d.tag||d.crate||!catalog[d.kit]||Dt(d,p)>14||keep.size>=12)continue
  keep.add(d.uid)
  let obj=floorModels.get(d.uid)
  if(!obj||obj.kit!==d.kit){
   if(obj){obj.removeFromParent();obj.paint.traverse(q=>q.geometry?.dispose())}
   obj=xt(_n);obj.kit=d.kit
   const gun=catalog[d.kit],rig=$a[gun.rig],short=gun.type===4||gun.type===5
   const model=xt(obj);model.rotation.z=$e/2
   if(!short){
    const body=rig.root.children[0].clone();body.visible=true;model.add(body)
    if(![2,6,7].includes(gun.type)){
     const mag=rig.mag.clone();mag.position.set(0,0,0);mag.rotation.set(0,0,0);mag.visible=true;model.add(mag)
    }
   }
   obj.paint=shell({kit:d.kit,slot:0,load:baseClass(0)})
   if(obj.paint.glove)obj.paint.glove.visible=false
   model.add(obj.paint)
   obj.scale.setScalar(short?1.55:1.27)
   floorModels.set(d.uid,obj)
  }
  obj.position.set(d.x,(d.y||0)+.105,d.z);obj.rotation.y=d.turn||0
 }
 for(const [key,obj]of floorModels)if(!keep.has(key)){
  obj.removeFromParent();obj.paint.traverse(q=>q.geometry?.dispose());floorModels.delete(key)
 }
}
function throwMotion(p){
 if(!(p.castEnd>Vt))return 0
 const t=Le((Vt-p.castAt)/(p.castEnd-p.castAt))
 return Math.sin(t*$e)**1.45
}

// Keep a small reusable set of world models. Draw calls scale with active support.
const supportPool=new Map()
function supportProp(kind){
 const obj=xt(_n),casework=Wa(0x667052),dark=_u(0x303c40),rubber=ru(0x20282c),tape=tu(0xc9a365)
 if(kind==='crate'){
  F(obj,casework,0,.293,0,.98,.522,.65,.032)
  F(obj,dark,0,.515,0,1.01,.047,.665,.012)
  F(obj,casework,0,.59,0,1.02,.11,.68,.018)
  for(const side of [-1,1]){
   const k=.32*side
   F(obj,tape,k,.34,0,.067,.643,.698,.008)
   for(const e of [-1,1]){
    F(obj,dark,k,.41,e*.351,.086,.091,.019,.007)
    F(obj,rubber,.46*side,.3,e*.316,.063,.591,.068,.011)
    for(let j=0;j<4;j++)F(obj,casework,(.05+j*.056)*side,.302,e*.33,.024,.3,.021,.006)
   }
  }
  F(obj,tape,0,.647,0,.081,.011,.297,.004)
  F(obj,tape,0,.648,0,.277,.011,.078,.004)
 }else if(kind==='guard'){
  for(let j=0;j<3;j++){
   const x=.43*Math.cos(j*ps/3),z=.43*Math.sin(j*ps/3)
   Qs(obj,dark,[0,.62,0],[x,.05,z],.044,10);Ce(obj,rubber,x,.04,z,.085,.08)
  }
  Ce(obj,casework,0,.6,0,.167,.29)
  F(obj,dark,0,.86,0,.53,.31,.5,.052)
  for(const d of [-1,1]){
   F(obj,casework,d*.274,.87,0,.146,.35,.45,.022)
   F(obj,tape,d*.29,.904,0,.137,.041,.46,.008)
  }
  On(obj,rubber,0,.87,-.334,.096,.411)
  Dd(obj,0,.87,-.539,.089,.019,dark)
  F(obj,casework,0,1.066,-.067,.237,.135,.21,.017)
  Mn(obj,cu,0,1.075,-.178,.044,.032,.016)
 }else if(kind==='helicopter'){
  const glass=ze('_visor',0x5c777c)
  Mn(obj,casework,0,0,0,.91,.87,1.97)
  Mn(obj,glass,0,.1,-1.13,.84,.72,1.19)
  Mn(obj,dark,0,-.42,-.95,.79,.45,1.36)
  Mn(obj,casework,0,.72,.12,.62,.4,1.15)
  Qs(obj,dark,[0,.75,0],[0,1.31,0],.085,12)
  Qs(obj,casework,[0,.11,1],[0,.52,4.7],.24,12)
  F(obj,dark,0,.9,4.62,.15,1.51,.59,.06,0,-.28)
  F(obj,casework,0,.47,4.27,2,.12,.44,.035)
  F(obj,tape,0,.46,4,.5,.47,.14,.02)
  for(const k of [-1,1]){
   F(obj,dark,k*.89,.03,.14,.08,.71,1.23,.03)
   F(obj,glass,k*.932,.18,.13,.03,.28,.79,.01)
   F(obj,casework,k*.94,-.16,.14,.044,.31,1.17,.018)
   Mn(obj,casework,k*.78,-.39,.83,.31,.26,.96)
   Mn(obj,dark,k*.47,.74,-.07,.28,.29,.92)
   for(const j of [-1,1])Qs(obj,dark,[k*.65,-.46,j*.7],[k*.94,-1.02,j*.7],.055)
   Qs(obj,dark,[k*.94,-1.02,1.52],[k*.94,-1.02,-1.47],.071)
   Qs(obj,dark,[k*.94,-1.02,-1.47],[k*.94,-.88,-1.78],.071)
   Mn(obj,k>0?cu:Qd,k*.98,.01,.59,.066,.056,.054)
  }
 }else{
  Mn(obj,casework,0,0,0,.74,.71,2.41)
  Mn(obj,ze('_visor',0x42525a),0,.22,-1.31,.69,.55,1.04)
  F(obj,dark,0,-.15,.524,1.22,1,2.63,.14)
  for(const side of [-1,1]){
   F(obj,casework,1.69*side,-.025,.36,2.91,.16,.85,.052,side*.21,0,side*.035)
   Mn(obj,casework,side*1.68,-.194,.183,.32,.32,1.13)
   F(obj,casework,side*.74,.2,2.39,1.65,.12,.57,.04)
   Mn(obj,side===1?cu:Qd,side*3.08,0,.64,.045,.053,.051)
  }
  F(obj,casework,0,.64,2.35,.123,1.24,.67,.038,0,-.33)
 }
 yu(obj)
 if(kind==='helicopter'){
  obj.rotor=xt(obj,0,1.31,0);obj.tail=xt(obj,.21,1,4.63)
  for(let k=0;k<2;k++){
   F(obj.rotor,dark,0,0,0,7.8,.044,.15,.015,k*$e/2)
   F(obj.tail,dark,0,0,0,.064,1.44,.1,.012,0,k*$e/2)
  }
 }
 return obj
}
function supportItems(){
 if(Cn)return
 const used=new Map()
 function get(kind){
  if(!supportPool.has(kind))supportPool.set(kind,[])
  const pool=supportPool.get(kind),n=used.get(kind)||0
  if(n>=24)return
  const model=pool[n]||(pool[n]=supportProp(kind))
  used.set(kind,n+1);model.visible=true;return model
 }
 for(const d of match.drops)if(d.crate){
  const obj=get('crate')
  if(!obj)continue
  obj.position.set(d.x,(d.y||0)+Math.pow(1-Le((Vt-d.born)/.62),2)*5,d.z)
  obj.rotation.y=d.turn
 }
 for(const a of match.areas){
  if(!a.robot||a.hp<=0||a.until<=Vt)continue
  if(a.kind==='guard'){
   const obj=get('guard')
   if(!obj)continue
   obj.position.set(a.x,0,a.z)
   obj.rotation.y=a.trace?Math.atan2(a.x-a.trace.x,a.z-a.trace.z):Math.sin(Vt*1.6)*1.4
  }else if(a.kind==='air'){
   const heli=a.id===7||a.id===12
   const obj=get(heli?'helicopter':'flyover')
   if(!obj)continue
   obj.position.set(a.x,a.y,a.z)
   obj.rotation.set(0,-a.heading,heli?.06:.16)
   obj.scale.setScalar(a.id===12?1.13:heli?.93:.86)
   if(heli){obj.rotor.rotation.y=Vt*37;obj.tail.rotation.x=Vt*45}
  }
 }
 for(const [kind,pool]of supportPool)for(let j=used.get(kind)||0;j<pool.length;j++)pool[j].visible=false
}
