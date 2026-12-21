// The browser export tool runs this function in the render context.
// Bent knuckle chains and an opening thumb animate over an angled sleeve.
module.exports=function exportGlove(){
 const W=352,H=416,count=24,out=Kn(W*6,H*4),ctx=out.getContext('2d')
 Pt.setSize(W,H,false);Pt.setScissorTest(false);Pt.setClearColor(0,0)
 Pt.setViewport(0,0,W,H);za.aspect=W/H;za.fov=37;za.updateProjectionMatrix()
 for(const a of $a)a.root.visible=false
 lc.position.set(-1,1,2)
 for(let k=0;k<count;k++){
  const time=k/(count-1),f=Le((time-.23)/.34),open=f*f*(3-2*f)
  const canvas=tu(0x7a7251),sleeve=tu(0x45504e),knuckle=ru(0x333735),leather=ru(0x514f40),thread=tu(0xb4a17b)
  const arm=xt(Ui,0,-.042,-.54)
  const glove=xt(arm,0,0,0)
  const follow=Math.sin(time*$e)
  glove.rotation.set(-.13-follow*.18-open*.39,.22-open*.54,.24-.44*follow)
  const wrist=[-.004,-.033,-.002],elbow=[-.19,-.45,.194]
  const pos=u=>wrist.map((v,i)=>qt(v,elbow[i],u))
  ai(arm,sleeve,wrist,elbow,.049,.105)
  for(let j=0;j<8;j++){
   const u=.17+.088*j,r=.059+.055*u
   ai(arm,sleeve,pos(u-.048),pos(u),r,r+.007)
   ai(arm,sleeve,pos(u),pos(u+.048),r+.007,r)
  }
  for(const [a,b,r,mat]of [[0,.18,.047,canvas],[.01,.106,.051,knuckle],[.075,.114,.054,leather],[.143,.16,.059,knuckle]])ai(arm,mat,pos(a),pos(b),r,r+.003)
  const strap=xt(arm,-.019,-.069,.061)
  strap.rotation.z=-.41
  F(strap,knuckle,0,0,0,.074,.027,.009,.004)
  for(let j=-2;j<3;j++)F(strap,leather,j*.011,0,.005,.006,.019,.004,.001)
  Mn(glove,canvas,0,.011,0,.054,.075,.034)
  Mn(glove,canvas,-.003,.048,.001,.061,.044,.026)
  Mn(glove,leather,.005,.012,.014,.046,.052,.024)
  F(glove,knuckle,0,.003,.035,.042,.028,.005,.002)
  for(let j=-1;j<2;j++)F(glove,canvas,j*.008,.003,.038,.004,.014,.002,.0008)
  function segment(parent,len,r,angle,material,tip){
   const joint=xt(parent)
   joint.rotation.x=-angle
   ai(joint,material,[0,0,0],[0,len,0],r,r*.86)
   Mn(joint,material,0,len,0,r*.87,r*.92,r*.88)
   Mn(joint,tip?leather:knuckle,0,len*.43,r*.73,r*.82,len*.62,r*.39)
   if(!tip)for(let j=0;j<3;j++)F(joint,canvas,0,len*(.19+j*.215),r*1.1,r*1.04,.0015,.001,.0003)
   return xt(joint,0,len,0)
  }
  for(let i=0;i<4;i++){
   const len=[.071,.088,.095,.088][i],r=[.013,.014,.015,.014][i]
   const root=xt(glove,(i-1.5)*.027,.059+(i===0?-.014:i===1?-.004:0),.002)
   root.rotation.z=(1.5-i)*(.031+open*.116)
   Mn(root,knuckle,0,0,.012,r*.96,.023,.017)
   Mn(root,leather,0,.006,.023,r*.74,.016,.008)
   for(const x of [-1,1])for(let j=0;j<7;j++)Mn(root,thread,x*r*.88,j*.005-.034,.021,.0008,.0015,.001)
   const ph=1-open
   let q=segment(root,len*.44,r,.11+ph*(.91+i*.045),canvas)
   q=segment(q,len*.32,r*.92,.12+ph*1.18,leather)
   segment(q,len*.24,r*.85,.1+ph*.95,canvas,true)
  }
  const thumb=xt(glove,.037,0,-.005)
  thumb.rotation.z=-.76-.34*open
  Mn(thumb,canvas,0,.009,-.002,.023,.035,.028)
  const base=segment(thumb,.041,.02,.32+.48*(1-open),canvas)
  base.rotation.z=.54
  segment(base,.036,.017,.2+.64*(1-open),leather,true)
  yu(arm);Pt.clear();Pt.render(Ui,za)
  ctx.drawImage(gt,(k%6)*W,Math.floor(k/6)*H)
  arm.removeFromParent();arm.children.forEach(c=>c.geometry.dispose())
 }
 return out.toDataURL('image/webp',.95)
}
