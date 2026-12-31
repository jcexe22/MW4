// Original exterior art. Sections run from rear to front in local view space.
// Each station is [distance, bottom, top, half width]. Split the normals at the end caps.
function contour(group,paint,sections,power=.52,segments=20) {
 const pos=[],uv=[],tri=[],pow=v=>Math.sign(v)*Math.abs(v)**power
 for(let k=0;k<sections.length;k++){
  const [d,lo,hi,w]=sections[k]
  for(let j=0;j<segments;j++){
   const a=ps*j/segments
   pos.push(w*pow(Math.cos(a)),(hi+lo+(hi-lo)*pow(Math.sin(a)))*.5,-d)
   uv.push(d*2.4,j/segments)
   if(k){
    const l=(k-1)*segments+j,r=(k-1)*segments+(j+1)%segments
    tri.push(l,l+segments,r+segments,l,r+segments,r)
   }
  }
 }
 for(const end of [0,sections.length-1]){
  const base=pos.length/3
  for(let j=0;j<segments;j++){
   const i=(end*segments+j)*3
   pos.push(pos[i],pos[i+1],pos[i+2]);uv.push(pos[i]*4,pos[i+1]*4)
   if(j>=2)tri.push(base,base+j-(end?0:1),base+j-(end?1:0))
  }
 }
 const geo=new hn()
 geo.setAttribute('position',new Gt(new Float32Array(pos),3))
 geo.setAttribute('uv',new Gt(new Float32Array(uv),2))
 geo.setIndex(tri);geo.computeVertexNormals()
 return Vi(group,geo,paint,0,0,0)
}
const wardrobe=new Map()
function shell(p){
 const g=xt(null),body=xt(g),feed=xt(g),action=xt(g),id=p.kit,gun=catalog[id],type=gun.type
 const casing=Wa(gun.coat),steel=_u(0x445058),blue=_u(0x303942),lip=xu(0x8c928d),dark=ru(0x1d2429),poly=Wa(0x393e3d)
 const wood=ze('_wood',0xa2562b),walnut=ze('_wood',0x753d21),sand=tu(0x78694c),olive=Wa(0x616548)
 const sides=[-1,1],b=(m,rows,e)=>contour(body,m,rows,e)
 let tip=.55,axis=.023,hand=.25,palm=-.066,sight=.117,rear=-.044,front=.43,optic=0,ring=false
 const pin=(d,y,w,r=.004)=>{for(const side of sides)dc(body,w*side,y,-d,r)}
 const tube=(m,a,z,r,y=axis)=>On(body,m,0,y,-(a+z)*.5,r,z-a)
 const rib=(m,a,z,n,w,h,y,depth=.006,parent=body)=>{
  for(let i=0;i<n;i++)F(parent,m,0,y,-qt(a,z,i/(n-1)),w,h,depth,.0015)
 }
 const strap=(m,d0,y0,d1,y1,w=.035,h=.014)=>Qs(body,m,[0,y0,-d0],[0,y1,-d1],w,8,h)
 const rail=(a,z,y,w=.045)=>{
  F(body,blue,0,y,-(a+z)/2,w*.81,.012,z-a,.002)
  rib(steel,a,z,Math.max(2,Math.floor((z-a)/.014)),w,.007,y+.007,.008)
 }
 function butt(m,start,end,mid=.048){
  b(m,[[start,-.096,.038,.023],[start+.018,-.103,mid,.034],[start+.055,-.091,mid+.003,.035],[end-.086,-.004,mid,.029],[end-.025,-.012,.038,.024],[end,-.015,.037,.023]])
  F(body,dark,0,-.025,-start,.068,.154,.022,.009,0,-.05)
  rib(m,start+.06,end-.083,3,.06,.018,mid-.02)
 }
 function frame(m,start,end){
  tube(blue,start,end,.023,.026)
  strap(m,start,.019,start+.01,-.097,.055,.031)
  strap(m,start+.01,-.09,end-.055,.018,.029,.021)
  F(body,dark,0,-.034,-start+.013,.052,.156,.015,.006)
 }
 function grip(m=poly,d=0){
  const h=xt(body,0,-.005,-d)
  contour(h,m,[[0,-.04,.04,.029],[.037,-.046,.032,.027],[.106,-.06,.015,.026],[.15,-.08,.006,.03],[.161,-.079,.006,.029]],.65).rotation.x=-$e/2
  for(let k=0;k<5;k++)F(h,dark,0,-.058-k*.017,.048+k*.006,.038,.005,.008,.001)
  if(type!==7){
   strap(blue,d,-.057,d+.073,-.058,.018,.009)
   strap(blue,d+.073,-.058,d+.093,-.006,.018,.009)
   Qs(body,dark,[0,-.012,-d-.034],[0,-.043,-d-.045],.005)
  }
 }
 function curve(d,len,delta,width=.042,paint=steel,bulge=.02){
  const f=xt(feed,0,0,-d),h=len+(part(p,5)?.05:0)
  const rows=[]
  for(let j=0;j<=8;j++){
   const t=j/8,x=delta*t*t-bulge*Math.sin(t*$e)
   rows.push([t*h,x-width,x+width,.025])
  }
  contour(f,paint,rows,.27).rotation.x=-$e/2
  for(const side of sides)for(let j=-1;j<=1;j++)for(let k=1;k<8;k++){
   const a=rows[k],c=rows[k+1],offset=width*(1+j*.49)
   Qs(f,dark,[side*.025,-a[0],-a[1]-offset],[side*.025,-c[0],-c[1]-offset],.0019,5)
  }
  F(f,dark,0,-h,-delta,.054,.012,width*2.09,.003,0,-Math.atan(delta/h))
 }
 function drum(d,size,m){
  On(feed,m,0,-size-.033,-d,size,.113)
  for(const s of sides){
   Dd(feed,0,-size-.033,-d+.056*s,size*.89,.006,dark)
   On(feed,steel,0,-size-.033,-d+.058*s,size*.39,.012)
  }
  F(feed,blue,0,-.047,-d,.066,.104,.084,.01)
 }
 function casingPins(a,z,y,w){
  for(const d of [a,a+.039,z-.027,z])pin(d,y,w)
  F(action,steel,-w-.002,y+.018,-(a+z)/2,.008,.015,(z-a)*.67,.002)
  Ce(action,lip,-w-.018,y+.019,-a-.055,.008,.032,'x')
 }
 function vent(d0,d1,num,y,w,len=.019,m=dark){
  for(let i=0;i<num;i++)for(const s of sides)F(body,m,w*s,y,-qt(d0,d1,i/(num-1)),.004,.014,len,.002)
 }
 switch(id){
 case 0:{
  // Separate silhouette, receiver faces, rail, sight bridge and open stock.
  tip=.611;hand=.286;front=.431;rear=-.07;sight=.156;axis=.029
  const graphite=Wa(0x30363a),park=_u(0x474c4f),panel=ru(0x232a2e)
  tube(park,-.274,-.062,.022,.031)
  for(const d of [-.117,-.103,-.091])tube(blue,d,d+.009,.026,.031)
  b(graphite,[[-.316,-.102,.053,.027],[-.304,-.113,.06,.033],[-.283,-.11,.061,.035],[-.25,-.055,.06,.032],[-.213,-.018,.058,.033],[-.154,.002,.058,.032],[-.126,.004,.048,.028]],.41)
  F(body,dark,0,-.028,.316,.068,.178,.021,.009,0,-.068)
  for(const sign of sides){
   Qs(body,poly,[.021*sign,-.09,.292],[.021*sign,-.015,.159],.009,8,.015)
   F(body,blue,.031*sign,.009,.219,.009,.014,.132,.003)
   F(body,steel,.034*sign,-.018,.227,.008,.014,.046,.003,0,-.23)
  }
  b(graphite,[[-.084,-.004,.061,.028],[-.062,-.018,.068,.034],[.059,-.028,.068,.036],[.075,-.061,.068,.039],[.087,-.068,.068,.039],[.164,-.053,.067,.04],[.174,-.014,.067,.033],[.194,-.009,.056,.03]],.22)
  b(park,[[-.091,.018,.064,.025],[-.071,.013,.071,.033],[.148,.012,.071,.036],[.191,.014,.068,.03]],.56)
  F(body,blue,0,-.061,-.12,.087,.014,.099,.004,0,.164)
  F(body,steel,0,.058,.079,.092,.017,.024,.005)
  F(action,blue,-.035,.038,-.084,.009,.026,.12,.004)
  F(action,park,-.039,.027,-.083,.007,.008,.103,.003)
  F(body,steel,-.042,-.016,-.106,.006,.071,.012,.002,0,-.04)
  Ce(body,blue,-.044,.013,.017,.013,.011,'x')
  F(body,park,-.052,.008,.031,.009,.009,.041,.003,0,-.46)
  for(const d of [-.058,.011,.071,.153])pin(d,.004,.039,.0048)
  tube(blue,.175,.611,.014)
  for(let j=0;j<6;j++)tube(j%2?dark:park,.184+.006*j,.19+.006*j,.039+.001*j)
  b(panel,[[.218,-.011,.064,.035],[.229,-.013,.069,.04],[.382,-.01,.067,.039],[.409,-.006,.06,.034]],.79)
  rail(-.082,.397,.073,.053)
  for(const s of sides){
   const pad=xt(body,.041*s,.025,0)
   F(pad,blue,0,0,-.314,.008,.044,.176,.003)
   rib(park,.232,.397,13,.014,.048,0,.007,pad)
   for(let k=0;k<6;k++)Ce(pad,panel,.006*s,0,-.245-k*.026,.006,.006,'x',8)
  }
  rib(blue,.23,.395,13,.043,.015,-.016,.007)
  for(const d of [.407,.448,.492,.537])tube(park,d,d+.011,.019)
  for(const s of sides){
   Qs(body,blue,[s*.01,.025,-.392],[s*.007,.132,-.431],.009)
   Qs(body,blue,[s*.01,.025,-.457],[s*.007,.132,-.431],.007)
   Qs(body,park,[s*.021,.067,.036],[s*.021,.107,.048],.009)
   Qs(body,blue,[s*.021,.106,.05],[s*.021,.108,-.104],.009)
   Qs(body,blue,[s*.021,.108,-.102],[s*.021,.073,-.144],.009)
  }
  Ce(body,park,-.039,.111,.049,.016,.023,'x')
  grip(panel)
  curve(.123,.204,.027,.041,_u(0x646b69),.003)
  break
 }
 case 5:{
  tip=.686;hand=.303;front=.524;sight=.151
  butt(poly,-.328,-.079)
  b(casing,[[-.094,-.007,.042,.025],[-.071,-.021,.061,.036],[.06,-.028,.061,.036],[.093,-.065,.06,.034],[.18,-.051,.06,.035],[.188,-.017,.055,.032]],.28)
  tube(blue,.17,tip,.0145);tube(dark,.181,.213,.047)
  b(poly,[[.205,-.021,.061,.041],[.231,-.024,.065,.044],[front-.016,-.011,.056,.033],[front,.001,.051,.029]],.76)
   strap(blue,-.067,.063,-.044,.109);strap(blue,-.044,.109,.115,.109,.042,.017)
   strap(blue,.115,.109,.154,.063); rear=-.045
   for(let j=0;j<14;j++){const k=j/13;F(body,blue,0,.021,-qt(.22,.503,k),.087-.019*k,.068-.019*k,.006,.002)}
  strap(steel,front-.047,.023,front,.09,.018,.015)
  grip();curve(.126,.213,-.013,.042,steel,.009)
  casingPins(-.065,.147,.015,.036);break
 }
 case 8:
  tip=.616;front=.563;hand=.29;sight=.105;rear=.129
  butt(wood,-.326,-.088);grip(walnut)
  b(blue,[[-.114,-.018,.04,.029],[-.081,-.027,.067,.035],[.152,-.034,.067,.034],[.208,-.025,.053,.031]],.28)
  b(steel,[[-.093,.03,.053,.028],[-.056,.034,.076,.032],[.151,.034,.076,.032],[.186,.032,.06,.028]],.86)
  for(const d of [-.052,-.027,.11])tube(blue,d,d+.006,.028,.05)
  tube(blue,.17,.616,.015);tube(steel,.201,.443,.016,.06)
  b(wood,[[.206,-.01,.035,.035],[.238,-.021,.034,.041],[.307,-.009,.036,.039],[.379,-.018,.036,.04],[.401,-.007,.036,.032]],.7)
  b(wood,[[.219,.041,.073,.027],[.243,.039,.082,.034],[.338,.039,.081,.034],[.375,.043,.071,.029]],.85)
  for(const d of [.211,.385])F(body,blue,0,.03,-d,.072,.087,.012,.005)
  strap(steel,.439,.06,.472,.022,.022,.025)
  curve(.119,.249,.089,.046,blue,.011);casingPins(-.078,.162,-.003,.034);break
 case 11:
  tip=.423;front=.341;hand=.26;rear=-.076;sight=.122;ring=true
  frame(poly,-.31,-.087);grip()
  b(casing,[[-.105,-.009,.046,.026],[-.076,-.022,.07,.034],[.074,-.041,.07,.035],[.138,-.071,.069,.037],[.18,-.038,.067,.033],[.33,-.018,.061,.034],[.361,.003,.051,.028]],.26)
  tube(steel,.33,tip,.022);rail(-.056,.212,.074)
  vent(.2,.314,4,.031,.033);curve(.124,.262,-.035,.031,dark,0)
  casingPins(-.084,.158,.011,.036);break
 case 13:{
  // Two open arches, continuous rounded heel and a low smoked-amber dorsal band.
  tip=.338;front=.213;rear=.039;axis=.036;hand=.163;palm=-.066;sight=.161;optic=.036
  const shell=Wa(0x373f3b),rim=ru(0x262d29),honey=ze('_visor',0x795436)
  b(shell,[[-.288,-.104,.046,.029],[-.273,-.124,.052,.044],[-.224,-.125,.054,.046],[-.171,-.112,.054,.046],[-.153,-.082,.054,.044],[-.142,-.036,.054,.043],[-.117,-.011,.054,.043],[-.071,-.002,.054,.044],[.008,-.02,.054,.044],[.061,-.012,.055,.042],[.139,-.003,.056,.042],[.218,-.018,.055,.043],[.252,-.012,.05,.034],[.27,.008,.044,.029]],.59)
  b(rim,[[-.305,-.105,.033,.031],[-.297,-.12,.048,.042],[-.279,-.119,.048,.043]],.58)
  b(shell,[[-.188,-.111,-.056,.039],[-.152,-.125,-.092,.04],[-.097,-.136,-.109,.032],[-.053,-.14,-.096,.035],[-.009,-.138,-.093,.034],[.052,-.135,-.104,.029],[.115,-.128,-.094,.031],[.156,-.113,-.067,.037],[.169,-.092,-.031,.04]],.7)
  b(shell,[[-.066,-.128,-.079,.026],[-.051,-.131,-.024,.033],[-.021,-.111,.013,.037],[.01,-.087,.011,.036],[.03,-.034,.013,.026]],.73)
  b(shell,[[.106,-.04,.006,.026],[.125,-.078,.018,.036],[.144,-.107,.027,.039],[.173,-.099,.032,.039],[.205,-.052,.028,.037],[.24,-.043,.021,.032],[.258,-.077,.021,.025],[.276,-.066,.017,.021]],.84)
  strap(rim,.044,-.013,.029,-.05,.02,.012)
  contour(feed,honey,[[-.236,.049,.073,.03],[-.212,.046,.084,.04],[.166,.047,.083,.039],[.202,.052,.078,.034],[.209,.056,.073,.029]],.48)
  for(let j=0;j<31;j++){
   const d=qt(-.203,.158,j/30)
   Ce(feed,_u(0xae8854),0,.078,-d,.0062,.066,'x',10)
   Ce(feed,steel,-.034,.078,-d,.0056,.003,'x',10)
  }
  F(feed,ze('_visor',0x755334),0,.083,.025,.078,.002,.391,.001)
  for(const s of sides){
   Qs(body,rim,[s*.044,.018,.274],[s*.044,.018,.057],.002)
   Qs(body,rim,[s*.044,.018,.275],[s*.044,-.085,.27],.002)
   Qs(body,rim,[s*.044,-.085,.27],[s*.044,-.097,.189],.002)
   Qs(body,poly,[s*.045,-.025,.175],[s*.045,-.094,.19],.002)
   F(body,rim,s*.045,-.055,.228,.004,.026,.055,.002)
   for(let j=0;j<4;j++)F(body,steel,s*.047,-.048-j*.005,.227,.002,.002,.038)
   for(let j=0;j<10;j++)F(body,rim,s*.041,.008,-.022-j*.009,.006,.002,.005)
  }
  for(const s of sides){
   F(feed,ze('_visor',0x654d33),s*.038,.062,.018,.005,.019,.385,.002)
   F(feed,lip,s*.038,.077,.009,.003,.002,.369)
   const u=xt(body,s*.04,0,0)
   Qs(u,blue,[0,.033,-.011],[0,.112,-.059],.015,8,.024)
   Qs(u,blue,[0,.036,-.231],[0,.112,-.181],.015,8,.027)
   F(u,steel,0,.111,-.121,.015,.017,.159,.004)
  }
  F(body,blue,0,.115,-.126,.095,.019,.175,.005)
  F(feed,rim,0,.065,.233,.086,.041,.031,.009)
  tube(blue,.246,tip,.019);pin(-.196,-.041,.045,.012);pin(-.049,.02,.043,.006);pin(.13,.014,.041,.006)
  F(action,steel,-.05,.039,-.157,.022,.012,.057,.005);break
 }
 case 15:
  tip=.425;hand=.264;front=.35;sight=.113;rear=-.039;ring=true
  grip(dark);tube(blue,-.096,.36,.032,.035)
  for(const s of sides)F(body,steel,.031*s,.019,.156,.011,.016,.303,.003)
  F(body,dark,0,-.019,.302,.051,.146,.032,.009,0,-.048)
  b(poly,[[-.088,-.013,.016,.028],[-.046,-.027,.028,.031],[.077,-.025,.019,.033],[.093,-.069,.026,.032],[.165,-.058,.027,.03],[.183,-.017,.02,.028]],.42)
  b(dark,[[.172,-.015,.054,.037],[.188,-.026,.058,.041],[.331,-.005,.051,.03],[.352,.002,.047,.028]],.68)
  tube(steel,.15,.347,.012,.065);tube(blue,.345,tip,.014);tube(steel,.372,.395,.019)
  curve(.122,.227,.043,.026,blue,.011)
  Ce(body,steel,0,.075,.04,.022,.019);Ce(body,dark,0,.088,.04,.018,.012)
  F(action,steel,-.03,.07,-.224,.052,.013,.019,.003);pin(-.068,.003,.031);pin(.147,-.009,.031);break
 case 20:
  tip=.663;hand=.218;front=.328;rear=-.079;sight=.145;optic=.038
  b(steel,[[-.415,-.081,.051,.032],[-.388,-.087,.063,.04],[-.295,-.069,.066,.041],[-.152,-.067,.063,.037],[-.126,-.023,.063,.034],[.132,-.021,.061,.035]],.23)
  F(body,dark,0,-.012,.408,.086,.17,.025,.008)
  b(olive,[[-.386,.016,.072,.044],[-.323,.008,.083,.045],[-.178,.013,.083,.044],[-.139,.021,.064,.033]])
  curve(-.185,.219,.029,.044,steel);grip(olive)
  tube(blue,.121,tip,.018);tube(steel,.332,.437,.029)
  b(casing,[[.119,-.023,.054,.039],[.135,-.035,.059,.043],[.291,-.032,.059,.045],[.33,-.015,.05,.036]],.48)
  vent(.15,.285,5,.025,.044)
  for(const s of sides)Qs(body,steel,[.018*s,.02,-.464],[.057*s,-.042,-.213],.009)
  rail(-.132,.113,.075);casingPins(-.124,.106,.007,.037);break
 case 21:
  tip=.763;hand=.351;front=.677;sight=.114;rear=.041
  butt(walnut,-.332,-.086);grip(wood)
  b(blue,[[-.114,-.021,.048,.032],[-.076,-.046,.064,.043],[.196,-.037,.067,.044],[.265,-.011,.05,.031]],.31)
  b(steel,[[-.09,.046,.067,.042],[-.042,.048,.084,.044],[.183,.041,.082,.044],[.243,.044,.065,.037]],.63)
  drum(.144,.108,olive);tube(steel,.241,tip,.016,.037);tube(blue,.264,.594,.018,-.005)
  b(wood,[[.266,-.023,.06,.04],[.297,-.047,.064,.047],[.347,-.022,.066,.042],[.424,-.028,.063,.045],[.457,-.005,.05,.032]],.66)
  vent(.302,.411,4,.028,.043,.017,walnut)
  for(const s of sides)Qs(body,blue,[s*.016,.021,-.647],[s*.058,-.061,-.421],.009)
  casingPins(-.052,.218,.012,.043);break
 case 25:
  tip=.666;hand=.308;front=.57;sight=.148;rear=-.054
  frame(poly,-.341,-.101);grip(dark)
  b(steel,[[-.118,-.028,.039,.035],[-.086,-.054,.069,.049],[.214,-.047,.071,.051],[.286,-.021,.064,.038]],.26)
  b(casing,[[-.085,.058,.074,.047],[-.048,.058,.096,.05],[.147,.063,.101,.05],[.218,.066,.078,.04]])
  F(feed,olive,0,-.138,-.142,.151,.191,.176,.016)
  for(const d of [.076,.212])F(feed,sand,0,-.142,-d,.158,.19,.022,.005)
  for(let k=0;k<10;k++)On(feed,_u(0xb89150),-.052-.038*Math.sin(k*.31),.063-k*.016,-.109,.007,.074)
  tube(blue,.263,tip,.018,.042);tube(steel,.253,.527,.022,-.004)
  b(poly,[[.251,-.028,.072,.042],[.278,-.039,.076,.049],[.422,-.023,.068,.048],[.451,-.009,.067,.039]])
  vent(.283,.405,5,.032,.049);rail(-.066,.18,.104)
  for(const s of sides)Qs(body,blue,[.02*s,.01,-.485],[.061*s,-.065,-.273],.009)
  casingPins(-.073,.21,.017,.052);break
 case 30:case 31:case 33:{
  const heavy=id===31,classic=id===33
  hand=classic?.295:.324;tip=heavy?.926:classic?.726:.859;front=.363;rear=-.127
  sight=heavy?.17:classic?.146:.159;optic=heavy?.057:classic?.044:.053
  if(classic){
   butt(olive,-.341,-.024)
   b(casing,[[-.06,-.012,.054,.028],[.031,-.021,.059,.035],[.155,-.045,.055,.039],[.284,-.027,.05,.037],[.494,-.005,.047,.03]],.61)
   b(steel,[[-.087,.021,.061,.029],[.012,.031,.079,.035],[.246,.027,.077,.03],[.448,.025,.06,.028]],.81)
   rail(.206,.443,.071);vent(.263,.409,6,.014,.036);grip(olive)
  }else if(heavy){
   b(casing,[[-.372,-.073,.05,.03],[-.353,-.082,.07,.042],[-.099,-.026,.072,.043],[.147,-.057,.072,.047],[.273,-.029,.072,.043],[.57,.004,.068,.039]],.24)
   F(body,dark,0,-.009,.371,.084,.169,.028,.009)
   vent(.285,.533,8,.032,.043,.021);rail(-.105,.441,.082);grip()
   for(const d of [.818,.865,.914])F(body,steel,0,.028,-d,.102,.078,.022,.004,0,-.15)
   tube(blue,.792,.918,.026)
  }else{
   frame(casing,-.376,-.097)
   b(casing,[[-.358,.019,.054,.028],[-.333,.022,.076,.036],[-.175,.041,.076,.038],[-.145,.037,.057,.031]])
   b(casing,[[-.118,-.012,.044,.028],[-.075,-.027,.073,.038],[.176,-.054,.076,.043],[.233,-.031,.05,.035],[.446,-.002,.047,.029]],.35)
   tube(blue,-.116,.231,.029,.051);rail(-.069,.247,.081);grip(dark)
   Qs(action,steel,[.019,.051,.022],[.08,-.008,.041],.012)
   Mn(action,blue,.084,-.011,.044,.024,.024,.025)
   rib(blue,.281,.418,7,.069,.05,.015)
  }
  curve(.134,classic?.176:heavy?.194:.145,0,heavy?.066:.05,blue,0)
  tube(steel,.241,tip,heavy?.023:.018);tube(blue,.468,.546,.027)
  if(!classic)for(const s of sides)Qs(body,blue,[s*.034,.01,-.404],[s*.059,-.062,-.636],.012)
  casingPins(-.054,.224,.011,heavy?.047:.038);break
 }
 case 40:case 42:case 49:{
  const open=id===42,light=id===49
  hand=.039;palm=-.09;tip=open?.217:light?.177:.197;front=tip-.026;rear=-.041;sight=open?.081:light?.095:.091;axis=.046
  grip(open?poly:dark,.001)
  b(casing,[[-.074,-.011,.023,.024],[-.041,-.034,.032,.028],[.049,-.019,.031,.027],[.098,-.024,.029,.024],[tip-.028,.004,.028,.022]],.41)
  const top=light?_u(0x929898):open?steel:blue
  contour(action,top,[[-.063,.024,.053,.021],[-.05,.023,sight-.018,.028],[open?.037:tip-.032,.024,sight-.018,.027],[tip-.009,.023,open?.039:sight-.023,.024]],open?.68:light?.56:.21)
  tube(open?lip:steel,.028,tip,.016,.047)
  if(light){
   b(poly,[[.018,-.008,.026,.019],[.057,-.027,.024,.025],[.123,-.014,.026,.024],[.156,.002,.022,.019]])
   for(const s of sides){
    F(body,blue,.029*s,.004,-.019,.007,.009,.068,.002)
    Ce(body,steel,.03*s,-.057,.019,.013,.013,'x')
   }
   Dd(body,0,.051,.067,.011,.004,steel)
  }else if(!open){
   F(body,poly,0,-.002,-.117,.054,.025,.116,.003)
   rib(steel,.092,.163,5,.054,.012,-.014,.007)
   for(const s of sides)F(body,poly,s*.026,.029,-.149,.009,.037,.076,.003)
  }
  if(open){
   for(const s of sides)F(action,steel,s*.021,.048,-.134,.009,.019,.136,.003)
   On(action,steel,0,.048,-.192,.026,.021);Dd(body,0,.042,.071,.012,.004,blue)
  }
  for(const s of sides){
   F(body,open?walnut:poly,s*.028,-.089,.026,.009,.118,.061,.004,0,-.29)
   for(let j=0;j<8;j++)F(action,dark,s*.027,.044,.043-j*.006,.003,.032,.003,0,0,light?-.28:.12)
   for(let j=0;j<7;j++)F(body,dark,.033*s,-.057-j*.011,.018+j*.003,.002,.004,.048)
  }
  F(feed,dark,0,-.166,.041,.063,.019,.083,.006)
  pin(.056,.005,.029);pin(-.012,-.043,.033);break
 }
 case 60:case 61:case 64:{
  const auto=id===61,fold=id===60
  axis=.041;hand=.318;tip=auto?.532:fold?.712:.658;front=tip-.07;sight=auto?.149:fold?.121:.115;rear=-.087;ring=!auto
  if(fold){
   F(body,blue,0,.062,.112,.079,.064,.039,.007)
   for(const s of sides){
    const t=xt(body,s*.04,0,0)
    Qs(t,steel,[0,.071,.114],[0,.104,-.365],.014,8,.029)
    for(let j=0;j<9;j++)Ce(t,dark,s*.008,.077+j*.003,-j*.047+.065,.009,.003,'x',10)
   }
   F(body,blue,0,.101,-.374,.094,.026,.14,.007)
   Qs(body,steel,[0,.11,-.437],[0,.052,-.542],.012)
  }else if(auto)butt(olive,-.337,-.014)
  else{frame(blue,-.311,-.136);F(body,poly,0,.022,.235,.071,.061,.153,.015)}
  grip(dark)
  b(auto?olive:steel,[[-.144,-.017,.043,.029],[-.112,-.029,auto?.098:.068,.041],[.118,auto?-.059:-.028,auto?.098:.071,.039],[.209,-.017,auto?.094:.066,.04]],auto?.29:.55)
  tube(blue,.167,tip,.022)
  if(auto){
   drum(.117,.104,dark);b(casing,[[.189,-.018,.094,.041],[.221,-.028,.091,.044],[.392,-.009,.079,.038],[.441,.003,.065,.032]],.42)
   vent(.245,.38,5,.051,.041);rail(-.089,.128,.106)
  }else{
   tube(steel,.182,tip-.036,.022,-.006)
   if(fold){
    b(blue,[[.164,.012,.064,.036],[.193,.01,.079,.041],[.513,.017,.078,.041],[.547,.023,.063,.032]],.69)
    vent(.209,.509,10,.052,.04,.021);vent(.196,.497,10,.029,.04,.022)
    contour(action,dark,[[.196,-.044,.02,.042],[.217,-.051,.025,.048],[.416,-.047,.024,.046],[.448,-.041,.013,.04]])
    rib(poly,.222,.417,12,.098,.068,-.013,.007,action)
   }else{
    rail(-.056,.124,.072)
    b(poly,[[.186,-.032,.051,.039],[.218,-.039,.049,.044],[.458,-.033,.049,.042],[.484,-.019,.039,.035]])
    vent(.244,.425,11,.007,.043,.009)
   }
   for(const d of [tip-.124,tip-.058])F(body,blue,0,.015,-d,.05,.093,.017,.007)
  }
  casingPins(-.109,.116,.009,.04);break
 }
 case 70:case 71:case 74:{
  const stub=id===71,bulb=id===74
  tip=bulb?.809:stub?.519:.632;hand=stub?.279:.196;sight=stub?.163:.178;axis=.042;rear=-.023;front=stub?.38:.323
  if(stub){
   butt(wood,-.31,.008);grip(walnut);tube(blue,-.083,.179,.051)
   contour(action,wood,[[.133,-.025,.012,.06],[.159,-.059,.016,.063],[.348,-.042,.015,.057],[.363,-.016,.01,.055]],.7)
   On(action,steel,0,.043,-.314,.064,.411)
   for(let j=0;j<6;j++)On(action,blue,0,.043,-.44-j*.013,.067,.008)
   for(const s of sides)F(body,blue,s*.031,.132,-.191,.009,.129,.015,.003)
   for(let j=0;j<4;j++)F(body,steel,0,.109+j*.019,-.191,.056,.004,.009)
  }else if(bulb){
   tube(blue,-.502,.38,.04);tube(wood,-.43,-.046,.054)
   Ce(body,steel,0,.042,.514,.046,.124,'z',24,.089)
   for(const d of [-.422,-.296,-.147,-.067,.332])tube(blue,d,d+.023,.059)
   contour(feed,olive,[[.336,.004,.079,.039],[.407,-.012,.096,.054],[.558,-.061,.144,.103],[.604,-.058,.14,.1],[.774,.022,.061,.02],[.809,.035,.049,.007]],1,28)
   On(feed,steel,0,.042,-.578,.104,.026);grip(wood);grip(poly,.177)
  }else{
   tube(olive,-.509,.607,.072)
   for(const d of [-.551,.555])tube(dark,d,d+.083,.096)
   for(const d of [-.392,-.34,.236,.485])tube(steel,d,d+.018,.078)
   tube(sand,-.253,-.124,.076);tube(_u(0xd0a949),.369,.414,.074)
   grip(dark);F(body,blue,0,-.029,-.003,.087,.052,.112,.007)
   ou(body,sand,[.058,.004,.384],[.06,.003,-.459],.156,.009,12)
  }
  break
 }
 default:throw Error('Missing art for '+id)
 }
 if(type!==4&&type!==7){
  tube(blue,tip-.046,tip,.021)
  for(const d of [tip-.041,tip-.028,tip-.006])tube(steel,d,d+.004,.023)
 }
 if(part(p,9)){tube(dark,tip-.012,tip+.14,.029);tip+=.14}
 tube(dark,tip-.001,tip+.001,.012)
 if(part(p,7)&&type!==4)grip(dark,hand)
 if(part(p,8)||part(p,14))F(body,poly,0,-.017,.316,.073,.152,.023,.007)
 if(part(p,10)||part(p,18))for(let j=0;j<4;j++)F(body,sand,0,0,-hand+j*.016,.091,.087,.016,.008,0,.084)
 if(part(p,12))ou(body,sand,[.028,0,.21],[.036,0,-hand],.17,.008,14)
 if(part(p,13))F(body,poly,0,.052,.213,.072,.036,.139,.011)
 const dot=part(p,1)||part(p,2)
 if(dot||part(p,3)||part(p,11)||part(p,15)){
  optic=dot?.034:.048;sight=Math.max(sight,type===4?.122:.148);rear=-.057;front=type===4?.057:.153
 }
 if(optic){
  sightTube(body,blue,sight,rear,front,optic,type===3)
  if(id===13){
   for(const s of sides){
    F(body,blue,s*.034,sight-.018,-.126,.015,.052,.17,.006)
    F(body,steel,s*.042,sight-.018,-.094,.003,.022,.08,.001)
    Ce(body,lip,s*.044,sight-.017,-.071,.004,.004,'x')
   }
   F(body,blue,0,.184,-.126,.063,.022,.168,.006)
  }
  // Polished lens bevel with a stepped, knurled outer collar. The central sight stays clear.
  Dd(body,0,sight,-rear+.0011,optic*(type===3?.738:.878),.00175,ze('_visor',0x6997a6))
  const teeth=type===3?28:16
  for(let i=0;i<teeth;i++){
   const a=i*ps/teeth,r=optic+(type===3?.004:.003)
   F(body,i%4?blue:steel,r*Math.cos(a),sight+r*Math.sin(a),-rear-(type===3?.032:.013),.002,.003,type===3?.027:.011,0,0,0,a)
  }
  const n=type===3?8:3
  for(let j=0;j<n;j++){
   const r=optic*(type===3&&j>2&&j<6?.79:1),z=-qt(rear,front,j/(n-1))
   Dd(body,0,sight,z,r,.006,j===0?dark:steel)
   if(j===0||j===n-1)Dd(body,0,sight,z+.002,r-.005,.0018,lip)
  }
  for(const s of sides){
   const d=qt(rear,front,s===1?.19:.79)
   F(body,blue,0,sight-optic-.017,-d,.048,.061,.029,.005)
   if(type===3)Dd(body,0,sight,-d,optic+.002,.007,dark)
  }
  if(type===3){
   Ce(body,blue,0,sight+.049,-.101,.022,.046)
   Ce(body,steel,-.051,sight,-.101,.02,.039,'x')
   for(const s of sides)F(body,blue,0,sight+s*optic*.31,-front,.0012,optic*.55,.001)
   F(body,blue,0,sight,-front,optic*1.35,.0012,.001)
  }
  Mn(body,ze('_glow'),0,sight,-front,.0019,.0019,.0019)
 }else{
  const small=type===4,r=small?.012:id===8?.017:.022
  if(!small)F(body,blue,0,(sight-r+axis)/2,-rear,.037,sight-r-axis+.007,.032,.004)
  if(ring||part(p,4)||id===0||id===5)Dd(body,0,sight,-rear,r,.0047,blue)
  else for(const s of sides){
   F(body,steel,s*r,sight-.009,-rear,.013,.023,.024,.003)
   Mn(body,ze('_glow'),s*r,sight-.004,-rear+.012,.002,.002,.001)
  }
  const low=small?sight-.021:axis
  F(body,blue,0,(sight+low)/2-.005,-front,small?.007:.011,sight-low,.013,.002)
  Mn(body,ze('_glow'),0,sight-.003,-front+.006,.0023,.003,.002)
  if(!small)F(body,blue,0,(sight+axis)/2-.011,-front,.021,sight-axis-.013,.021,.004)
  if(ring||part(p,4)||id===0||id===5){
   for(const s of sides){
    const z=-rear+.002,x=s*(r+.009)
    F(body,blue,x,sight-.012,z,.007,.037,.022,.003,0,.11)
    Ce(body,steel,x,sight-.006,z,.008,.012,'x',14)
    Ce(body,dark,x+s*.006,sight-.006,z,.004,.002,'x',6)
   }
  }
  if(ring||id===8)Dd(body,0,sight,-front,.027,.004,steel)
  else if(!small)for(const s of sides)Qs(body,steel,[s*.007,sight-.031,-front],[s*.025,sight+.013,-front],.004)
 }
 for(const piece of [body,feed,action])yu(piece)
 Object.assign(g,{feed,action,tip,hand,palm,sight,axis,optic})
 return g
}
function dress(p,rig){
 const tag=[p.kit,...(p.slot?[p.load.parts[2]]:p.load.parts.slice(0,2))].join('-')
 if(rig.outfit===tag)return
 if(rig.cover)rig.cover.removeFromParent()
 if(!wardrobe.has(tag)){
  if(wardrobe.size>=7){
   const key=wardrobe.keys().next().value,old=wardrobe.get(key)
   old.removeFromParent();old.traverse(c=>c.geometry?.dispose());wardrobe.delete(key)
   for(const other of $a)if(other.cover===old)other.outfit=null
  }
  wardrobe.set(tag,shell(p))
 }
 rig.outfit=tag;rig.cover=wardrobe.get(tag);rig.root.add(rig.cover)
}
function clearPaint(){
 if(!Cn){vc.value=It.coat;qd.value=0;mu._cloth.color.set(0xffffff)}
}

// The forearm pivots at the wrist, independently of finger curl and thumb roll.
function gloveRig(parent,side){
 const wrist=xt(parent),palm=xt(wrist),fingers=[],thumb=xt(wrist),arm=xt(wrist),upper=xt(parent),tips=[]
 const fabric=tu(0x676448),pad=ru(0x3c413b),black=ru(0x292e29),seam=tu(0xaa9d79)
 Mn(palm,fabric,-.046,-.044,.014,.035,.054,.072,.64,-.17,.23)
 // Reinforcement connects the thumb web and wrist cuff even during the open pose.
 Mn(palm,fabric,-.045,-.036,.043,.034,.044,.047,.39,.22,.17)
 Mn(palm,pad,-.067,-.043,.021,.013,.04,.059,.46,-.23,.24)
 for(let k=0;k<4;k++){
  const z=.04-k*.024,knuckle=xt(wrist,-.031,-.057,z)
  ai(knuckle,fabric,[-.015,.002,0],[.047,-.011,-.006],.014,.012)
  ai(knuckle,pad,[.047,-.011,-.006],[.076,.008,-.009],.012,.011)
  Qs(knuckle,seam,[-.014,.013,.007],[.028,.004,.003],.00145,5)
  Mn(knuckle,pad,.048,-.01,-.006,.014,.014,.013)
  const tip=xt(null,.076,.008,-.009)
  Mn(tip,black,0,.013,-.002,.012,.023,.011,.06,0,.04)
  yu(tip);tips.push(tip)
  Mn(palm,black,-.072,-.054,z,.014,.02,.013,.34,-.21,.16)
  F(palm,seam,-.083,-.049,z,.003,.013,.009,.001,0,0,.16)
  ai(palm,pad,[-.064,-.05,z],[-.035,-.057,z],.015,.013)
  yu(knuckle);knuckle.add(tip);fingers.push(knuckle)
 }
 ai(thumb,fabric,[-.057,-.043,.05],[-.054,.008,.006],.024,.02)
 Mn(thumb,pad,-.053,.012,-.019,.019,.02,.043,-.08,.14,.03)
 Mn(thumb,black,-.048,.012,-.053,.018,.018,.019)
 Qs(thumb,seam,[-.07,.018,.004],[-.066,.022,-.051],.0015)
 // Sleeves have uneven gathered sections, double cuffs and textile seams.
 contour(arm,tu(0x535a47),[[0,-.044,.044,.045],[.057,-.054,.055,.055],[.091,-.057,.06,.061],[.104,-.074,.073,.067],[.126,-.068,.064,.069],[.179,-.074,.082,.076],[.196,-.085,.067,.083],[.229,-.077,.081,.075],[.35,-.092,.082,.094],[.54,-.106,.102,.11]],.96)
 for(const [d,r,len,m] of [[.021,.053,.028,fabric],[.051,.056,.032,pad],[.068,.057,.006,seam],[.082,.06,.022,black],[.114,.069,.015,fabric]])On(arm,m,0,0,-d,r,len)
 F(arm,pad,-.05,.024,-.055,.021,.044,.052,.006,0,0,-.49)
 for(let k=0;k<3;k++)F(arm,seam,-.061,.021+k*.006,-.055,.004,.002,.026)
 for(let j=0;j<8;j++){
  const a=j*.021
  Qs(arm,seam,[-.058-a*.11,.04,-.125-a],[-.059-a*.11,.04,-.137-a],.0011,5)
 }
 for(const z of [.035,.011,-.013,-.037])Qs(palm,seam,[-.083,-.047,z],[-.073,-.025,z-.012],.0013,5)
 for(let j=0;j<14;j++){
  const a=j*.19+.28
  Qs(arm,seam,[Math.cos(a)*.057,Math.sin(a)*.057,-.061],[Math.cos(a+.118)*.057,Math.sin(a+.118)*.057,-.061],.00135,4)
 }
 for(const piece of [palm,thumb,arm])yu(piece)
 wrist.scale.x=side
 contour(upper,tu(0x4c5546),[[-.028,-.073,.074,.078],[.016,-.102,.093,.086],[.079,-.089,.089,.091],[.124,-.106,.112,.105],[.193,-.092,.09,.098],[.338,-.106,.135,.118]],.94,14)
 yu(upper)
 return {wrist,thumb,arm,fingers,upper,tips}
}
const thirdModels=new Map()
function actorPose(p){
 const m=p.model,id=m.showcase?(p.id?30:Ie.kit):p.kit
 if(!catalog[id])return
 if(m.displayId!==id){
  if(m.weapon)m.weapon.removeFromParent()
  if(!thirdModels.has(id)){
   const obj=shell({kit:id,slot:0,load:baseClass(0)})
   obj.traverse(o=>{if(o.isMesh)o.castShadow=false})
   thirdModels.set(id,obj)
  }
  m.displayId=id;m.weapon=thirdModels.get(id).clone()
  m.arms.add(m.weapon)
  m.weapon.position.set(.096,.014,-.315)
  m.flash.position.z=-.315-thirdModels.get(id).tip
 }
 const slide=p.slide||0,cast=throwMotion(p),run=p.sprint||0
 const reload=p.reload?Math.sin($e*p.reload/catalog[id].refill):0
 m.weapon.visible=!p.meleeOnly&&!p.prop
 m.hip.position.y-=.118*slide+(p.land||0)*.044
 m.upper.rotation.x-=.21*run-.28*slide
 m.upper.rotation.z+=.09*Math.sin(p.bob)*run
 m.arms.rotation.y=.23*reload+.33*run+.21*cast
 m.arms.rotation.z=-.38*reload-.22*run+.12*slide
 m.arms.rotation.x+=.27*reload-.28*run+.59*cast
 for(const [thigh,shin,s] of m.legs){
  thigh.rotation.x=qt(thigh.rotation.x,1.44-s*.27,slide)
  shin.rotation.x=qt(shin.rotation.x-.32*run*Math.max(0,s*Math.cos(p.bob)),s>0?-.27:-1.12,slide)
 }
}

// A hollow, stepped sight housing with inner walls and a clear centre.
function sightTube(body,paint,y,from,to,r,large){
 const a=from,b=to,L=b-a,inner=r*(large?.71:.84)
 const section=large?[[a,r],[a+.016,r+.004],[a+.048,r+.004],[a+.061,r],[a+L*.27,r],[a+L*.33,r*.81],[a+L*.64,r*.81],[a+L*.74,r*1.12],[b-.018,r*1.12],[b,r],[b,inner],[a,inner],[a,r]]
  :[[a,r],[a+.01,r+.003],[b-.01,r+.003],[b,r],[b,inner],[a,inner],[a,r]]
 const pos=[],uv=[],tri=[],n=32
 for(let j=0;j<section.length;j++)for(let k=0;k<n;k++){
  const [d,w]=section[j],angle=ps*k/n
  pos.push(Math.cos(angle)*w,y+Math.sin(angle)*w,-d);uv.push(k/n,d*3)
  if(j){
   const u=(j-1)*n+k,v=(j-1)*n+(k+1)%n
   tri.push(u,u+n,v+n,u,v+n,v)
  }
 }
 const geo=new hn()
 geo.setAttribute('position',new Gt(new Float32Array(pos),3));geo.setAttribute('uv',new Gt(new Float32Array(uv),2))
 geo.setIndex(tri);geo.computeVertexNormals();Vi(body,geo,paint,0,0,0)
}

// Local hand props share the action's equipment ID. The world flight takes over
// exactly at release. Only one prop is retained on each view rig.
function heldItem(id){
 const g=xt(null),metal=_u(0x565e62),black=ru(0x262b29),olive=Wa(0x60684c)
 const stripe=Wa(parseInt(band[id].slice(1),16)),bright=xu(0xafb7b4)
 if(id===2){
  contour(g,metal,[[.018,-.018,.018,.005],[.071,-.021,.017,.005],[.135,-.016,.012,.004],[.194,.002,.003,.001]],.24)
  for(const s of [-1,1]){
   Qs(g,bright,[.004*s,-.017,-.03],[.003*s,-.014,-.136],.002,5)
   Qs(g,bright,[.003*s,-.014,-.136],[0,.002,-.194],.0016,5)
  }
  F(g,metal,0,0,-.016,.026,.065,.013,.004)
  contour(g,black,[[-.116,-.021,.02,.017],[-.101,-.017,.017,.014],[.011,-.017,.017,.015]])
  for(let j=0;j<10;j++)On(g,metal,0,0,.013+j*.009,.018,.003)
  Dd(g,0,0,.114,.009,.002,bright)
  g.rotation.set(.93,.36,-.63)
 }else if([4,5,8,17,18].includes(id)){
  F(g,olive,0,0,0,.124,.079,.068,.012)
  for(const s of [-1,1])F(g,black,.039*s,0,0,.019,.083,.071,.003)
  F(g,metal,0,.009,.034,.052,.043,.008,.003)
  F(g,stripe,0,.01,.04,.039,.011,.004)
  for(let j=0;j<3;j++)Ce(g,black,.02*j-.022,.043,0,.008,.018)
 }else if(id<10&&id!==6&&id!==7){
  Mn(g,olive,0,0,0,.046,.059,.046)
  for(let k=-2;k<=2;k++)Ce(g,k===1?stripe:black,0,k*.018,0,.047-.003*k*k,.005,'y',20)
  for(let j=0;j<8;j++){
   const x=.045*Math.sin(j*ps/8),z=.045*Math.cos(j*ps/8)
   Qs(g,black,[x*.81,-.035,z*.81],[x,0,z],.0022)
   Qs(g,black,[x,0,z],[x*.81,.035,z*.81],.0022)
  }
 }else{
  Ce(g,id===6?ze('_visor',0x537040):metal,0,0,0,.038,.128,'y',24)
  Ce(g,stripe,0,.028,0,.039,.014)
  for(const k of [-.064,.061])Ce(g,black,0,k,0,.04,.007)
  for(let k=0;k<6;k++)F(g,black,0,.011-.007*k,.038,.037-.003*k,.003,.002)
 }
 if(![2,4,5,8,17,18].includes(id)){
  Ce(g,black,0,.067,0,.022,.021)
  F(g,metal,.012,.079,0,.064,.011,.025,.003)
  Qs(g,bright,[.038,.079,0],[.051,.001,0],.007,8,.019)
  Dd(g,-.027,.063,0,.018,.0025,bright)
 }
 const wrapper=xt(null);wrapper.add(g);return yu(wrapper)
}
function presentCast(p,rig,hand){
 const slash=p.slashAt>=0&&Vt>=p.slashAt&&Vt<p.slashAt+.42
 const tossing=Vt<p.castEnd&&Vt>=p.castAt
 const idle=p.meleeOnly&&!slash
 if(!slash&&!tossing&&!idle){if(rig.tool)rig.tool.visible=false;return}
 const id=tossing?p.castId:2
 if(rig.toolId!==id){
  if(rig.tool){rig.tool.removeFromParent();rig.tool.traverse(q=>q.geometry?.dispose())}
  rig.tool=heldItem(id);rig.toolId=id;rig.left.add(rig.tool)
 }
 const t=tossing?Le((Vt-p.castAt)/(p.castEnd-p.castAt)):slash?Le((Vt-p.slashAt)/.42):0
 const degree=idle?1:pulse(t,0,.196,.658,1),reach=ease(.19,.59,t)
 const pose=tossing?Lt(-.183+.145*reach,-.135+.117*reach,-.347-.256*reach):
  Lt(-.133+.4*reach,-.142+Math.sin(t*$e)*.122,-.395-.151*Math.sin(t*$e))
 const inv=rig.root.quaternion.clone().invert()
 pose.sub(rig.root.position).applyQuaternion(inv)
 hand.wrist.position.lerp(pose,degree)
 const spin=hand.spin||(hand.spin=xt(null))
 spin.rotation.set(.16+reach*.78,-.31+reach*.74,-.12+reach*.51)
 spin.quaternion.premultiply(inv)
 hand.wrist.quaternion.slerp(spin.quaternion,degree)
 const open=tossing?pulse(t,.312,.48,.68,.87):0
 hand.fingers.forEach((finger,i)=>finger.rotation.z=-open*(.92-i*.083))
 hand.thumb.rotation.x=-open*.46
 rig.tool.visible=idle||t>.038&&t<(tossing?1/2.48:.936)
 rig.tool.position.copy(hand.wrist.position)
 rig.tool.quaternion.copy(hand.wrist.quaternion)
 rig.tool.rotation.z+=tossing&&id===2?-.47:0
 if(tossing&&t>=1/2.48){
  const a=match.areas.find(e=>e.kind==='throw'&&e.by===p.id&&e.power===id&&Math.abs(e.start-p.castAt-.185)<.01)
  if(!a)return
  const flight=Le((Vt-a.start)/(a.until-a.start))
  if(flight>=handover(a))return
  const u=flight/handover(a),v=flightPoint(a,flight,true)
  if(!v)return
  const d=.487+u*(id===2?.97:1.52),tan=Math.tan((58-5*p.zoom)*$e/360)
  const world=Lt(v.x*d*tan*Et.aspect,v.y*d*tan,-d)
  rig.tool.position.copy(world.sub(rig.root.position).applyQuaternion(inv))
  rig.tool.rotation.x+=u*3.3;rig.tool.rotation.z+=u*1.7
  rig.tool.visible=true
 }
}
