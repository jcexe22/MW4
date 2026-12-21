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
  // Extend the glove towards the body of the short prop.
  Mn(g,black,0,-.085,.045,.063,.07,.1,.08,.27)
  for(let j=0;j<4;j++)Mn(g,tu(0x565342),.021,-.042-j*.022,.005,.048,.016,.059,.12,0,-.12)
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
   old.removeFromParent();old.children.forEach(c=>c.geometry.dispose());wardrobe.delete(key)
   for(const other of $a)if(other.cover===old)other.outfit=null
  }
  wardrobe.set(id,shell(p))
 }
 rig.cover=wardrobe.get(id);rig.root.add(rig.cover)
 const short=type===4||type===5
 rig.root.children[0].visible=!short
 rig.mag.visible=!short&&type!==6&&type!==7
 rig.bolt.visible=!short
 rig.flash.position.z=short?-.26:gun.tip-.025
 rig.left.scale.z=short?.61:1
}
function clearPaint(){
 if(!Cn){vc.value=It.coat;qd.value=0;mu._cloth.color.set(0xffffff)}
}
