// Each arena has a half-plan. Rotate it for balanced starts. Long edges
// always leave an outer route. X/Z coordinates are shared by both renderers.
const layouts=[
 [],
 ['h-9,5','w2,7','c9,11','p-4,14','b12,2','b-9,13'],
 ['g-11,4','g-6,4','l1,10','l11,10','p-9,15','s7,1'],
 ['t-10,4','t10,4','w0,6','c-8,12','p9,12','b3,15'],
 ['s-11,4','s11,4','s-11,12','s11,12','l3,6','p-5,14','b-5,4'],
 ['h10,5','h-9,12','w-4,3','p3,10','p10,14','b-13,5'],
 ['w-10,3','w2,5','w10,11','l-5,11','p-12,14','p12,3'],
 ['c-9,5','c-9,13','s4,3','s4,12','l10,8','p-2,11'],
 ['g-10,2','g9,7','g4,7','w-6,11','p-1,15','s12,2'],
 ['c-12,2','c-6,7','c9,10','l-7,14','p2,6','t13,2'],
 ['h-11,5','h3,12','w4,3','s-4,6','p11,7','p-11,14'],
 ['c-13,5','c-4,9','c4,4','c12,12','p-11,13','p4,13','b10,3'],
 ['t-5,5','t5,5','t-12,12','t12,12','w0,12','b-12,4','b12,4'],
 ['s-8,4','s-2,6','s7,2','s12,6','g-8,11','c6,11','p-1,14'],
 ['h-10,10','w7,4','l7,13','p-9,3','b13,12','s-2,12'],
 ['l-9,6','l1,13','c9,5','c12,13','p-6,13','b-2,4'],
 ['t-11,6','t-4,12','t8,10','s5,4','s-13,13','p12,4','b-3,3'],
 ['h-10,6','g3,5','s10,9','p-3,13','l-10,14','b12,4'],
 ['h9,9','g-9,6','g-4,6','s-12,12','w0,14','b11,3'],
 ['l-9,4','l3,8','c-11,12','s10,3','s10,11','g-2,15','p-4,9']
]
const palette=[0xb74531,0x33677a,0xa0afad,0x905336,0xd69d4e,0xd5e4e9,0xd1ad71,0x3b6b59,0x607d92,0x934335,0xb59068,0x4a777d,0x985c2e,0x746a3c,0x65784e,0x396d81,0xb76435,0xbcccd2,0x758391,0xe8a342]
let built=0,breakables=[]
function environment(id){
 const colour=palette[id],indoor=[2,3,7,16].includes(id),winter=[5,17].includes(id)
 const steel=Re(colour),trim=Re(0x424b4c)
 for(const side of [-1,1]){
  Pd(0,side*25,side>0?$e:0,37,9.2,colour,true)
  Yr(0,side*25.58,38,1.54,9.2)
  Pd(side*18,0,-side*$e/2,51,8.54,colour,false)
  Yr(side*18.53,0,1.54,51,8.54)
  Bn(et,0,5,side*24.7,7,1.5,maps[id].toUpperCase(),'#203036','#ffefc6',side>0?'NORTH  /  01':'SOUTH  /  02',side>0?$e:0,126)
  for(const shape of layouts[id]){
   const [x,z]=shape.slice(1).split(',').map(q=>side*Number(q))
   const type=shape[0]
   if(type==='p')nn(x,z,2.2,1.38,2)
   if(type==='b'){as(x,z,colour);as(x+.92*side,z,Gr)}
   if(type==='l'||type==='c')iu(x,z,side>0?colour:0x3a5d66,type==='l'?$e/2:0)
   if(type==='s'){
    Yr(x,z,1.18,1.18,7.8)
    F(et,ze('wall'),x,3.9,z,1.18,7.8,1.18)
    for(const y of [.4,1.55,6.9])F(et,y===1.55?ze('stripe'):steel,x,y,z,1.23,.44,1.23)
   }
   if(type==='t'){
    Yr(x,z,3.5,3.5,5.85)
    Ce(et,steel,x,2.9,z,1.8,5.8,'y',28)
    for(let j=0;j<6;j++)Ce(et,j===3?Re(0xe5dab3):trim,x,.2+j*1.08,z,1.85,j===3?.52:.12,'y',28)
    for(let j=0;j<14;j++)Qs(et,trim,[x-.26,j*.39,z+1.85],[x+.26,j*.39,z+1.85],.034)
    for(let off of [-.25,.25])Ce(et,trim,x+off,2.9,z+1.85,.04,5.8)
   }
   if(type==='h'||type==='w'||type==='g'){
    const h=type==='h'?5.9:type==='w'?2.5:1.43,width=type==='h'?6:4.7,depth=type==='h'?5.2:.68
    Yr(x,z,width,depth,h)
    F(et,ze(type==='g'?'coat':type==='w'?'wall':'brick',winter?0xe2e9ef:0xffefda),x,h/2,z,width,h,depth)
    F(et,steel,x,h-.17,z,width+.08,.29,depth+.08)
    if(type==='h'){
     for(let a of [-1,1]){
      const facade=xt(et,x,0,z+depth*.5*a,a===1?0:$e)
      Sc(facade,0,colour,3.7,3.44);F(facade,ze('glass'),0,4.7,.05,5.8,.99,.08)
      for(let col=-2;col<3;col++)F(facade,trim,col,4.7,.1,.08,1,.08)
      bc(facade,0,3.95)
     }
    }
   }
  }
  for(let j=-15;j<=15;j+=3)Hs(et,ze('mark',0xeec768),side*6.2,.012,j,.12,1.3,0,-$e/2)
  if(id===7||id===11||id===19)for(const off of [-.75,.75])F(et,trim,side*6.2+off,.024,0,.10,.05,47)
  if(id===4||id===19)F(et,ze('wall'),0,7.52,side*7,35.6,.89,10.5)
  if(id===9||id===15)iyOnce(side)
  if(id===8||id===18||id===1)for(let j=-2;j<=2;j++){
    const h=12+((id+j*3+51)%9)
    F(et,ze('brick'),j*8,h/2,side*32,7.6,h,6)
    for(let y=8;y<h;y+=2)F(et,ze('glass'),j*8,y,side*28.9,6.7,1.22,.15)
  }
 }
 if(indoor){
  F(et,ze('rib',0x888a84),0,8.8,0,36,.38,51)
  for(let z=-21;z<23;z+=6){
   F(et,steel,0,8.22,z,36,.54,.31)
   for(const x of [-10,0,10]){F(et,trim,x,7.84,z,4,.24,.45);F(et,ze('_glow'),x,7.68,z,3.9,.09,.38)}
  }
 }
 if(winter)for(let j=0;j<150;j++)Hs(et,ze('mark',0xecf4fc),ct(-17,17),.018,ct(-24,24),ct(.4,1.6),ct(.3,2),0,-$e/2,ct(0,6))
 sy()
 function iyOnce(side){if(side>0)iy()}
}
function changeMap(id){
 if(id===built)return
 _n.remove(et)
 for(const m of et.children)m.geometry?.dispose()
 gu.value?.dispose();mu.label?.map?.dispose();mu.label?.dispose()
 kn=[];Id.clear();$d=0;hc.clear();Ws=[];ka=[];built=id;eu=923419+id*109
 ry();vy();if(Cn){Jy();if(id)Rp=[]}
 Xt.shadow.needsUpdate=true
}
const spot=(x,z)=>{
 if(yy(x,z,.64))return {x,z}
 for(let d=.75;d<12;d+=.65)for(let a=0;a<6.28;a+=.39){
  const q=x+Math.sin(a)*d,r=z+Math.cos(a)*d
  if(Math.abs(q)<16.5&&Math.abs(r)<23&&yy(q,r,.66))return{x:q,z:r}
 }
 return{x:0,z:20}
}
function clearProps(){
 for(const b of breakables){_n.remove(b.obj);b.obj?.children.forEach(c=>c.geometry.dispose());const i=kn.indexOf(b.wall);if(i>=0)kn.splice(i,1)}
 breakables=[]
}
function addProps(){
 clearProps()
 for(const dir of [-1,1])for(const glass of [false,true]){
  if(!glass&&[2,7,8,17].includes(built))continue
  const {x,z}=spot((glass?5:12)*dir,(glass?-10:15)*dir),obj=xt(_n)
  if(glass){
   F(obj,ze('glass'),x,1,z,1.55,1.98,.06)
   for(const d of [-.8,.8])F(obj,Re(Yt),x+d,1,z,.061,2,.1)
   for(const y of [.07,1,1.98])F(obj,Re(Yt),x,y,z,1.63,.061,.1)
  }else{
   Ce(obj,Re(0xbe432e),x,.54,z,.4,1.08,'y',24)
   for(const y of [.05,.5,1.04])Ce(obj,Re(y===.5?0xf3d99b:0x383531),x,y,z,.407,y===.5?.2:.041,'y',24)
  }
  yu(obj)
  const wall=Yr(x,z,glass?1.65:.8,glass?.1:.8,glass?2:1.08)
  wall.kind=glass?'wall0':'drum1'
  breakables.push({x,z,obj,wall,glass,broken:false})
 }
}
function removeProp(b){
 if(!b||b.broken)return
 b.broken=true;b.obj.visible=false
 const index=kn.indexOf(b.wall);if(index>=0)kn.splice(index,1)
}
