// Cosmetic shells sit on the supplied animated rigs. All units are scene coordinates.
// Cache only a few active combinations so visiting every loadout cannot retain a full arsenal of geometry.
const wardrobe=new Map()
function shell(p){
 const gun=catalog[p.kit],type=gun.type,i=p.kit%10
 const g=xt(null),v=palette[(p.kit*3+1)%20],trim=Wa(v),dark=_u(0x323c3e),edge=xu(0xa3a8a2)
 const wood=ze('_wood',0x965733),canvas=tu(0x83734d),black=ru(0x202527)
 const length=[.57,.43,.67,.79,.29,.36,.74,.68][type]+(i%4)*.017
 const small=type===4||type===5
 if(small){
  const height=gun.sight
  const finish=[dark,edge,Wa(0x4a4944),_u(0x81817b),_u(0x403f39)][i%5]
  F(g,black,0,-.045,.001,.08,.137,.095,.015,0,-.19)
  F(g,finish,0,.011,.006,.086,.048,.16,.012)
  F(g,finish,0,.053,.038-length*.5,.067,.062,length,.009)
  for(const dir of [-1,1]){
   F(g,dark,.029*dir,.081,.025,.017,.034,.035,.005)
   Mn(g,ze('_glow'),.023*dir,.093,.044,.003,.003,.002)
   for(let j=0;j<7+i%4;j++)F(g,black,.034*dir,.056,-j*.009,.003,.035,.003,.001,0,.15)
   F(g,trim,.039*dir,-.033,.001,.007,.09,.071,.003,0,-.18)
   for(let j=0;j<4;j++)F(g,black,.043*dir,-.01-j*.012,.002,.004,.004,.051,.001)
  }
  F(g,dark,0,.092,.06-length,.009,.024,.018,.002)
  Mn(g,cu,0,height-.005,.073-length,.003,.003,.002)
  F(g,dark,0,.024,.014-length*.58,.061,.013,length*.55,.004)
  if(type===5){
   F(g,black,0,-.027,-.154,.083,.127,.071,.012)
   for(let j=0;j<9;j++)F(g,dark,0,-.065+j*.01,-.154,.086,.005,.077,.002)
   for(const dir of [-1,1])F(g,dark,dir*.035,.026,-.145,.014,.056,.153,.003)
  }
  if([1,3,7].includes(i)&&type===4)On(g,edge,0,.029,-.085,.053,.084)
  const glove=xt(null)
  // Extend the glove towards the body of the short prop.
  Mn(glove,black,0,-.085,.045,.063,.07,.1,.08,.27)
  for(let j=0;j<4;j++)Mn(glove,tu(0x565342),.021,-.042-j*.022,.005,.048,.016,.059,.12,0,-.12)
  yu(glove);g.glove=glove
 }
 if(type===2){
  F(g,Wa(0x5c6150),-.036,-.118,-.089,.172,.154,.174,.019)
  for(const z of [-.138,-.05])F(g,canvas,-.038,-.116,z,.179,.159,.017,.006)
  for(let j=0;j<9;j++)F(g,edge,-.056-j*.006,.013-j*.009,-.084,.011,.011,.071,.003)
  for(const dir of [-1,1])Qs(g,dark,[dir*.03,.004,-.36],[dir*.046,-.029,-.64],.012,12)
  F(g,trim,0,.047,.017,.098,.026,.11,.008)
 }
 if(type===6){
  On(g,dark,0,-.035,-.43,.023,.38)
  On(g,wood,0,-.019,-.283,.06,.175)
  for(let j=0;j<8+i%3;j++)Dd(g,0,-.019,-.21-j*.014,.059,.0035,black)
  F(g,wood,0,.005,.107,.091,.086,.122,.021)
  if(i===3||i===5)On(g,dark,.044,.008,-.381,.022,.461)
 }
 if(type===7){
  On(g,Wa(0x545d40),0,-.021,-.161,.09,.74)
  for(let j=0;j<5;j++)Dd(g,0,-.021,.192-j*.173,.091,.008,black)
  for(const d of [-1,1])F(g,dark,d*.087,-.01,-.123,.018,.041,.324,.006)
  On(g,black,0,-.021,.18,.091,.093)
  Dd(g,0,-.021,.23,.083,.012,dark)
  F(g,trim,0,.071,-.125,.049,.01,.068,.004)
 }
 if([0,1,3].includes(type)&&![0,15,30].includes(p.kit)){
  const finish=[trim,dark,wood,black,canvas][i%5]
  for(const d of [-1,1]){
   F(g,finish,d*.044,.004,-.021,.009,.056,.112+i*.005,.004)
   for(let j=0;j<4+i%5;j++)F(g,dark,d*.049,.01,-.07+j*.014,.003,.025,.006,.001,0,.21)
  }
  if(i%2===0)for(let j=0;j<5;j++)Dd(g,0,0,gun.tip+.012+j*.009,.0315,.003,edge)
  if(i===3&&type===1){
   F(g,Wa(0x4c5144),0,.046,-.092,.122,.035,.305,.011)
   for(let j=0;j<14;j++)F(g,black,0,.054,.04-j*.019,.124,.011,.004,.002)
  }
  if(type===3&&i%3)for(let j=0;j<6;j++)Dd(g,0,gun.sight,-.121+j*.015,.052,.004,finish)
 }
 // A different upper contour, side panels, furniture and finish for each design.
 const face=gun.form,colour=gun.coat,paint=Wa(colour),shine=_u(colour)
 const walnut=ze('_wood',colour),tint=face===8?walnut:paint
 if(!small){
  const tall=type===3,heavy=type===7,wide=type===2,compact=type===1
  const reach=gun.tip,top=gun.sight
  const back=[.15,.095,.184,.197,.123,.134,.173,.216,.117,.09][face]
  const rear=heavy?.094:wide?.063:face===3||face===7?.059:.049
  const end=heavy?-.46:reach*[.59,.64,.72,.79,.52,.58,.73,.76,.55,.62][face]
  const span=back-end
  for(const d of [-1,1]){
   F(g,tint,rear*d,.001,(back+end)/2,.017,heavy?.109:.079,span,.008)
   F(g,black,(rear+.007)*d,-.023,back*.48,.006,.012,back*.82,.002)
   F(g,edge,(rear+.009)*d,.025,back*.45,.003,.002,back*.85,.001)
   for(let j=0;j<3;j++)dc(g,d*(rear+.01),.014,back-.022-j*.048,.005)
   const teeth=[6,9,5,8,3,11,7,4,5,6][face]
   for(let j=0;j<teeth;j++){
    const z=end+.02+j*(-end-.09)/teeth
    F(g,face===8?walnut:black,d*(rear+.009),.006,z,.006,.032,(-end-.09)*.55/teeth,.002,0,(face%3-1)*.32)
   }
  }
  if(!heavy){
   if([0,4,8].includes(face)){
    On(g,face===8?walnut:shine,0,.022,-.006,.044,.33)
    for(let j=0;j<(face===4?13:4);j++)Dd(g,0,.022,.142-j*.018,.044,.002,black)
   }else{
    const rounded=face===3||face===7
    F(g,tint,0,.016,(back+end)/2,rear*2,.099,span,rounded?.035:.014)
    F(g,black,0,.055,(end+back)*.5,.051,.021,span-.051,.007)
    for(let j=0;j<11+face;j++)F(g,shine,0,.065,back-.03-j*(span-.075)/(10+face),.052,.009,.009,.002)
    F(g,black,0,.019,back,.067,.051,.018,.009)
    F(g,shine,0,.017,back+.011,.055,.023,.012,.005)
   }
  }
  if(tall){
   const radius=.054+.002*(face%4),z=.092+(face%3)*.013
   for(let j=0;j<2+face%5;j++)Dd(g,0,top,z-j*.011,radius,.006,j===1?edge:tint)
   for(const d of [-1,1])for(let j=0;j<9;j++){
    const a=(j/9+.5)*$e
    F(g,black,d*(radius+.006)*Math.sin(a),top+(radius+.006)*Math.cos(a),z-.021,.005,.007,.055,.002,0,0,-a*d)
   }
   Ce(g,shine,-.068,top,-.024,.021,.031,'x',24)
   if(face%2)Ce(g,tint,0,top+.069,-.012,.029,.029,'y',20)
  }else if([1,5,9].includes(face)){
   const len=compact?.167:face===1?.315:.227
   for(const d of [-1,1]){
    F(g,tint,d*.033,top-.012,.061-len/2,.013,.039,len,.006)
    for(const z of [.068,.058-len])F(g,shine,d*.032,top-.018,z,.016,.083,.035,.006,0,z<0?.33:-.29)
   }
   if(face!==5)F(g,shine,0,top+.034,.05-len/2,.074,.012,len,.005)
  }else if([2,3,6,7].includes(face)||heavy||wide){
   const r=face===7?.051:.041+(face%3)*.003,z=.068+(face%3)*.019
   if(face===2||face===6){
    for(const d of [-1,1]){
     F(g,tint,d*r,top-.002,z,.011,.086,.054,.005,0,0,d*.14)
     F(g,edge,d*r,top,z+.027,.004,.073,.004,.001,0,0,d*.14)
    }
    F(g,shine,0,top+.041,z,r*2,.012,.052,.005)
   }else for(let j=0;j<3+face%4;j++)Dd(g,0,top,z-j*.012,r,.007,j===0?black:tint)
  }
  if(heavy||wide){
   for(let j=0;j<3;j++)Dd(g,0,heavy?-.021:.004,.167-j*.023,heavy?.098:.074,.008,j===0?black:tint)
   F(g,tint,-rear-.022,.018,.055,.059,.092,.137,.014)
   for(let j=0;j<4;j++)F(g,black,-rear-.023,.019+j*.012,.124,.033,.005,.004,.002)
  }
  if(type===6&&[2,3,7].includes(face))Ce(g,shine,0,-.118,-.103,.087,.135,'x',32)
  if(type===6&&face===4)for(const d of [-1,1])On(g,shine,d*.034,.021,-.402,.036,.45)
  if(face===8||face===4)F(g,walnut,0,-.016,.206,.09,.088,.135,.024,0,-.15)
  else if(face===3||face===7)F(g,paint,0,-.049,.169,.104,.139,.165,.027)
  if([0,6,9].includes(face))for(let j=0;j<3+face%4;j++)Dd(g,0,0,reach+.021+j*.012,.031,.004,shine)
 }else{
  const half=.035+(face%3)*.004,back=.042+(face%4)*.008
  if(type===4&&[1,7].includes(i)){
   On(g,shine,0,.021,-.075,.065,.113)
   for(let j=0;j<7;j++)On(g,dark,.044*Math.cos(j*ps/7),.021+.044*Math.sin(j*ps/7),-.078,.016,.117)
   F(g,walnut,0,-.041,.038,.082,.143,.093,.021,0,-.29)
  }
  F(g,shine,0,.051,back-length/2,half*2,.061,length,.009)
  F(g,black,0,.052,back,.044,.037,.007,.005)
  for(const d of [-1,1]){
   for(let j=0;j<4+face%6;j++)F(g,black,d*half,.049,back-.015-j*.01,.004,.035,.004,.001,0,(face%3-1)*.23)
   F(g,paint,d*(half-.008),.086,back,.016,.034,.033,.004)
   Mn(g,ze('_glow'),d*(half-.013),.093,back+.017,.003,.003,.002)
  }
  if(type===5){
   F(g,tint,0,.018,-.127,.1,.114,.261,.013)
   if(face%2)for(const d of [-1,1])F(g,paint,d*.04,.087,-.012,.012,.079,.043,.005)
   else Dd(g,0,gun.sight,-.048,.034,.005,shine)
  }
 }
 if(part(p,9)){
  On(g,black,0,0,gun.tip-.066,.032,.173)
  for(let j=0;j<6;j++)Dd(g,0,0,gun.tip-.115+j*.019,.032,.002,dark)
 }
 if(part(p,5)&&!small)F(g,dark,0,-.232,-.106,.076,.056,.11,.007)
 if(part(p,1)||part(p,2)||part(p,15)||part(p,4)){
  const t=gun.sight,r=part(p,4)?.032:.045
  for(const z of [-.072,-.095])Dd(g,0,t,z,r,.004,dark)
  for(const d of [-1,1])F(g,dark,d*r,t-.017,-.083,.009,.055,.025,.003)
 }
 if(part(p,3)&&type!==3)for(let j=0;j<8;j++)Dd(g,0,gun.sight,.025-j*.021,.046,.008,dark)
 yu(g)
 if(g.glove)g.add(g.glove)
 return g
}
function dress(p,rig){
 const gun=catalog[p.kit],type=gun.type
 const id=[p.kit,...(p.slot?[p.load.parts[2]]:p.load.parts.slice(0,2))].join('-')
 if(rig.outfit===id)return
 rig.outfit=id
 if(rig.cover)rig.root.remove(rig.cover)
 if(!wardrobe.has(id)){
  if(wardrobe.size>=8){
   const key=wardrobe.keys().next().value,old=wardrobe.get(key)
   old.removeFromParent();old.traverse(c=>c.geometry?.dispose());wardrobe.delete(key)
   for(const other of $a)if(other.cover===old)other.outfit=null
  }
  wardrobe.set(id,shell(p))
 }
 rig.cover=wardrobe.get(id);rig.root.add(rig.cover)
 const short=type===4||type===5
 rig.root.children[0].visible=!short
 rig.mag.visible=!short&&![2,6,7].includes(type)
 rig.bolt.visible=!short
 rig.flash.position.z=short?-.26:gun.tip-.025
 rig.left.scale.z=short?.61:1
}
function clearPaint(){
 if(!Cn){vc.value=It.coat;qd.value=0;mu._cloth.color.set(0xffffff)}
}
