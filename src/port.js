// MW4 visual layer. Render-only randomness is independent of the simulation.
const Port=(()=>{
 let set,assets,sites=[],seed=9
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const cargo=new wa({vertexColors:true,roughness:.67,metalness:.24})
 async function bytes(key,path){
  const embedded=J('port-'+key)?.textContent
  if(embedded)return Uint8Array.from(atob(embedded),c=>c.charCodeAt(0)).buffer
  const source=await fetch('./assets/'+path,{signal:AbortSignal.timeout(5000)})
  if(!source.ok)throw Error('Missing '+key)
  return source.arrayBuffer()
 }
 async function preload(){
  if(Cn||typeof DecompressionStream==='undefined')return
  try{
   let file=await bytes('freight','freight.glb.gz')
   if(new Uint8Array(file)[0]===31)file=await new Response(new Blob([file]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
   const head=new DataView(file),length=head.getUint32(12,true)
   if(head.getUint32(0,true)!==0x46546c67||file.byteLength!==head.getUint32(8,true))throw Error('invalid cargo')
   const doc=JSON.parse(new TextDecoder().decode(new Uint8Array(file,20,length)))
   function attr(index){
    const a=doc.accessors[index],view=doc.bufferViews[a.bufferView],n=a.type==='VEC3'?3:1
    const ArrayType={5121:Uint8Array,5123:Uint16Array,5126:Float32Array}[a.componentType]
    return new Gt(new ArrayType(file,28+length+view.byteOffset,n*a.count),n,!!a.normalized)
   }
   assets=Object.fromEntries(doc.meshes.map(m=>{
    const p=m.primitives[0],g=new hn()
    for(const [key,id] of Object.entries({position:'POSITION',normal:'NORMAL',color:'COLOR_0'}))g.setAttribute(key,attr(p.attributes[id]))
    g.setIndex(attr(p.indices));g.computeBoundingSphere()
    return [m.name,g]
   }))
  }catch(e){console.warn('Loading bays remain closed',e.message)}
 }
 function park(name,x,y,z,yaw){
  const mesh=new $t(assets[name+'0'],cargo)
  mesh.position.set(x,y,z);mesh.rotation.y=yaw
  mesh.receiveShadow=true;mesh.castShadow=true;set.add(mesh)
  sites.push({name,mesh})
 }
 function reset(){
  seed=4802+District.mapId()*79
  shadowSetup()
  weather()
  probe()
  exposure()
  set?.traverse(o=>{
   if(o.userData.batch)o.dispatchEvent({type:'dispose'})
   if(o.userData.batch||o.userData.temporary)o.geometry.dispose()
   if(o.userData.temporary)o.material.dispose()
  })
  set?.removeFromParent()
  sites=[];set=xt(_n)
 }
 function bay(group,width,height){
  if(!assets||Cn)return false
  // Recess the display behind the original collision plane and keep the gate closed.
  const w=4.96,x=12.15
  const span=(m,y,z,h,d)=>{
   for(const [start,end] of [[-width/2,x-w/2],[x+w/2,width/2]])F(group,m,(start+end)/2,y,z,end-start,h,d)
  }
  span(ze('wall',0xece6d7),height/2,-.46,height,.9)
  span(ze('brick',0xb2ad99),.58,.012,1.16,.055)
  F(group,ze('wall'),x,(height+4.2)/2,-.46,w,height-4.2,.9)
  for(const side of [-1,1]){
   F(group,ze('brick',0x625e51),x+side*2.56,2.12,-4.2,.16,4.26,8.45)
   F(group,ze('stripe'),x+side*2.51,1,.09,.18,2,.22)
  }
  F(group,Re(0x22282b),x,2,-8,w,4.4,.3)
  F(group,Re(0x494943),x,.016,-4,w,.03,8)
  F(group,Re(0x282c2c),x,4.19,-4.15,w,.13,8.3)
  for(const y of [.27,.81])F(group,Re(0xc99847),x,y,.125,w,.07,.08)
  Hs(group,ze('chain',0x8d897d),x,.61,.13,w,1.16)
  F(group,ze('shutter',0x657575),x,3.86,.105,w,.75,.16)
  F(group,ze('_glow'),x,3.79,-1.5,2.6,.07,.18)
  const p=Lt(x,0,-3.64).applyQuaternion(group.quaternion).add(group.position)
  park('transport',p.x,0,p.z,group.rotation.y)
  return true
 }
 function scenery(){
  if(!Cn){repeat();beams();groundPrint();furnishings();createMotes()}
  const id=District.mapId()
  if(Cn)return
  for(const s of [-1,1]){
   if(assets&&![2,3,7,16].includes(id)){
    park('cooler',-s*6.2,9.19,s*25,s>0?Math.PI:0)
    if(!id)park('cooler',s*10,6.77,s*7,s>0?0:Math.PI)
   }
   const g=xt(et,s*17.56,0,0,-s*Math.PI/2)
   for(const z of [-12.5,6.3,18.7]){
    for(const [dx,r] of [[0,.107],[.26,.052]]){
     Ce(g,Re(dx?0x70543a:0x7b8580),z+dx,4.26,.04,r,8.48,'y',10)
     for(const y of [.38,1.21,3.67,5.15,7.42,8.39])Ce(g,Re(0x3c413d),z+dx,y,.04,r+.023,.073,'y',8)
    }
    F(g,Re(0x575c54),z+.79,2.06,.038,.75,1.13,.19,.02)
    for(let i=0;i<5;i++)F(g,Re(0x303532),z+.79,1.62+i*.07,.14,.55,.034,.033)
    ou(g,0x282e29,[z,5.1,.2],[z+.78,2.5,.16],.48,.022,7)
   }
  }
 }
 function view(camera,p){
  day.value=Vt
  trail.value.set(0,0)
  for(const {name,mesh} of sites){
   mesh.geometry=assets[name+Number(mesh.position.distanceToSquared(camera.position)<484)]
  }
 }
 // Keep colour and data separate. Finish plates contain cavity, roughness, metal.
 function surfaces(){
  const finish={
   floor:[.94,0,0xb7b4a9],wall:[.91,0,0xc6c3ba],brick:[.92,0,0xcabab0],
   shutter:[.63,.23,0xc5bab1],rib:[.72,.29,0xd0c9bd],steel:[.61,.58,0xd4d1c9],
   rubber:[.85,0],grain:[.81,0],boards:[.91,0,0xb7aa98],coat:[.65,.08],
   fabric:[.94,0],glass:[.27,.31,0x91a4af],stripe:[.69,.13],base:[.82,.04],
   _rub:[.84,0],_cloth:[.97,0],_plate:[.52,.22],_metal:[.41,.74],
   _edge:[.34,.69],_body:[.92,0],_wood:[.65,0],_visor:[.15,.58]
  }
  for(const [name,[roughness,metalness,color]] of Object.entries(finish)){
   const mat=mu[name]
   mat.roughness=roughness;mat.metalness=metalness
   if(color)mat.color.set(color)
  }
  for(const m of [mu._body,mu._cloth]){
   m.normalMap=It.fabricN||null
   m.normalScale.set(.49,.49)
  }
  mu._plate.normalMap=It.steelN||null;mu._plate.normalScale.set(.16,.16)
  mu._metal.roughnessMap=It['finish-steel']||null
  mu.glass.emissive.set(0x192532)
  mu._glow.emissive.set(0xf7e9c7)
  mu._glow.emissiveIntensity=2.9
  mu._visor.envMapIntensity=1.45
 }
 function patch(mat,id,compile){
  const next=mat.onBeforeCompile.bind(mat),key=mat.customProgramCacheKey()
  mat.customProgramCacheKey=()=>key+'|'+id
  mat.onBeforeCompile=(shader,r)=>{next(shader,r);compile(shader)}
 }
 // The bundled Three renderer has the instanced draw path but no helper constructor.
 function stream(a,n){return Object.assign(new Gt(a,n),{isInstancedBufferAttribute:true,meshPerAttribute:1})}
 function batch(name,build,points){
  if(!points.length)return
  const root=xt(null);build(root);yu(root)
  const transforms=new Float32Array(16*points.length),colors=new Float32Array(3*points.length)
  const node=xt(null),center=Lt()
  points.forEach(([x,y,z,angle=0,size=1,tone=1],i)=>{
   node.rotation.y=angle;node.position.set(x,y,z);node.scale.setScalar(size);node.updateMatrix()
   node.matrix.toArray(transforms,i*16);colors.set([tone,tone*.988,tone*.949],i*3)
   center.add(node.position)
  })
  center.multiplyScalar(1/points.length)
  for(const part of [...root.children]){
   part.geometry.computeBoundingSphere()
   const bound=part.geometry.boundingSphere.clone(),r=bound.radius+bound.center.length()
   bound.center.copy(center)
   bound.radius=Math.max(...points.map(([x,y,z,a,size=1])=>Math.hypot(x-center.x,y-center.y,z-center.z)+r*size))
   Object.assign(part,{name,isInstancedMesh:true,count:points.length,morphTexture:null,boundingSphere:bound,
    instanceMatrix:stream(transforms,16),instanceColor:stream(colors,3),receiveShadow:true})
   part.userData.batch=true
   set.add(part)
  }
 }
 function repeat(){
  const windows=[],fences=[],lamps=[],bags=[],stone=[],weeds=[],crates=[],blocks=[]
  const inside=[2,3,7,16].includes(District.mapId())
  for(const s of [-1,1]){
   for(let k=-3;k<=3;k++){
    windows.push([17.74*s,7.04,6.08*k+.58*s,-s*Math.PI/2,1,.74+random()*.43])
    if(k%2===0)lamps.push([17.45*s,4.38,6.08*k+.32,-s*Math.PI/2])
    if(!inside){
     fences.push([s*17.89,8.54,k*6.075,-s*Math.PI/2])
     blocks.push([s*(39+random()*4),2,k*9,-s*Math.PI/2,.82+random()*.45,.61+random()*.36])
    }
   }
   for(const q of kn)if(q.w>1.3&&q.w<2.5&&q.d>1.2&&q.d<2.6){
    crates.push([q.x,q.h-.16,q.z+s*(q.d/2+.061),s<0?Math.PI:0,.9+random()*.2,.7+random()*.3])
   }
   for(let k=0;k<8;k++)bags.push([s*17.54,.09+.163*(k>>2),s*(13.61+(k%4)*.59)+.18*(k>>2),1.56+.04*random(),.94+random()*.06,.68+random()*.24])
   for(let j=0;j<70;j++){
    const x=s*(17.58-random()**3*3.2),z=random()*46-23
    stone.push([x,.013,z,random()*6,.25+random()*.9,.5+random()*.72])
    if(!inside&&j%5===0)weeds.push([x,.01,z,random()*6,.55+random(),.65+random()*.4])
   }
  }
  batch('Window transoms',g=>{
   for(let k=-4;k<=4;k++)F(g,0x444a4c,k*.58,0,0,.026,1.82,.044)
   F(g,0x4b5050,0,-.87,0,5.5,.043,.15)
  },windows)
  batch('Roof rail',g=>{
   for(let k=0;k<3;k++)F(g,0x515555,0,.24+k*.38,0,6.1,.044,.044)
   for(let k=-2;k<=2;k++)F(g,0x4a4340,k*1.22,.53,0,.05,1.16,.05)
  },fences)
  batch('Service light',g=>{
   F(g,0x363b3d,0,0,0,1.22,.18,.42,.014)
   F(g,0xfff4c8,0,-.093,.038,1.09,.062,.36)
  },lamps)
  batch('Shipping clasps',g=>{
   for(const s of [-1,1]){
    F(g,0x5c5146,.49*s,0,0,.17,.21,.021)
    F(g,0xb8af92,.49*s,.02,.022,.105,.064,.026)
   }
  },crates)
  batch('Ballast',g=>Ce(g,0x767367,0,0,0,.055,.043,'y',5,.018),stone)
  batch('Verge grass',g=>{
   for(let k=0;k<6;k++){
    const a=k*2.4
    Qs(g,k%2?0x646136:0x938659,[0,0,0],[Math.sin(a)*.137,.125+random()*.155,Math.cos(a)*.137],.008,3)
   }
  },weeds)
  batch('Flood bags',g=>{
   F(g,0x9e9475,0,0,0,.31,.189,.602,.084)
   F(g,0x736e51,0,0,0,.32,.016,.612,.006)
  },bags)
  batch('Distant workshops',g=>{
   F(g,0x747779,0,9,0,8.76,18,9)
   for(let k=0;k<4;k++)F(g,0x343d40,0,17-k*2.44,4.53,8.4,1.14,.13)
   F(g,0x535653,1.6,18.8,0,2,1.64,2)
  },blocks)
 }
 let relief
 async function plate(){
  if(Cn||!Pt.extensions.has('WEBGL_compressed_texture_s3tc'))return
  try{
   const file=await bytes('patina','patina.ktx2'),v=new DataView(file),u=i=>v.getUint32(i,true)
   if(u(0)!==0x58544bab||u(12)!==131||u(20)!==512||u(24)!==512||u(40)!==10)throw Error('unsupported KTX2')
   const mipmaps=[]
   for(let j=0;j<10;j++)mipmaps.push({width:u(20)>>j,height:u(24)>>j,data:new Uint8Array(file,u(80+j*24),u(88+j*24))})
   const t=Object.assign(new en(),{format:Pa,isCompressedTexture:true,flipY:false,mipmaps,generateMipmaps:false,
    anisotropy:Math.min(4,Pt.capabilities.getMaxAnisotropy()),wrapS:Es,wrapT:Es})
   t.image={width:512,height:512};t.needsUpdate=true;relief=t
  }catch(e){console.warn('Using standard wear texture',e.message)}
 }
 function depth(){
  for(const name of ['floor','wall','brick','steel','boards','shutter','rib','_metal','_plate','_cloth','_wood']){
   const iron=['steel','_metal','_plate','shutter','rib'].includes(name),tiny=name.startsWith('_')
   patch(mu[name],'relief-'+name,s=>{
    s.uniforms.portHeight={value:relief||It.wear}
    s.fragmentShader='uniform sampler2D portHeight;\n'+s.fragmentShader.replace('#include <map_fragment>',`
     float microFade=1.-smoothstep(4.,18.,length(vViewPosition));
     vec2 uvPlate=vMapUv*2.22;
     ${name==='floor'&&!Yd?`
      vec3 sight=normalize((vec4(vViewPosition,0.)*viewMatrix).xyz);
      uvPlate+=sight.xz*(texture2D(portHeight,uvPlate).r-.5)*.0032*microFade/max(.31,sight.y);`:''}
     vec3 patina=texture2D(portHeight,uvPlate).rgb;
     float ridge=patina.${iron?'g':'r'};
     #include <map_fragment>
     diffuseColor.rgb*=mix(1.,clamp(.57+.8*ridge,.52,1.22),microFade);`).replace('#include <normal_fragment_maps>',`
     #include <normal_fragment_maps>
     vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition);
     vec3 rX=cross(py,normal),rY=cross(normal,px);
     float areaP=dot(px,rX);
     vec3 slopeP=dFdx(ridge)*rX+dFdy(ridge)*rY;
     normal=normalize(normal-sign(areaP)*slopeP*microFade*${tiny?'.00038':'.0102'}/max(abs(areaP),.000000001));`)
   })
  }
  puddles()
  floorLights()
  shutter()
  grade()
 }

 const tint={value:Wd(0)},zenith={value:Wd(0)},key={value:Wd(0)},cover={value:0},sunDir={value:Lt()},day={value:0},wet={value:0}
 let indoor,night,storm,winter,skyRgb
 function weather(){
  const id=District.mapId()
  indoor=[2,3,7,16].includes(id);night=[14,18].includes(id);storm=[1,11,15].includes(id);winter=[5,17].includes(id)
  const sunset=[8,12].includes(id)
  const [low,high,sun,strength,fill,bounce,haze,cloud,damp]=
   !id?[0xe6d1ae,0x526e83,0xffd59b,3.22,1.03,0x918371,.0105,.43,.41]:
   indoor?[0xb7ad9d,0x697a87,0xffcf98,1.54,1.73,0xb9a999,.013,.46,.21]:
   night?[0x52657e,0x172233,0xbad5ff,1.18,1.15,0x938575,.016,.37,.69]:
   storm?[0xb7c2c6,0x465b66,0xf2f4ff,1.24,1.52,0x78756c,.021,.97,.98]:
   winter?[0xe0eaf4,0x7c98ad,0xf7f9ff,2.07,1.79,0xccd9e2,.017,.65,.33]:
   sunset?[0xf4b98c,0x726c7c,0xffae69,3.63,1.16,0xbe8864,.015,.44,.32]:
   id===6?[0xf1d199,0x8aa1a4,0xffe3ab,3.62,1.28,0xd3b38d,.022,.12,0]:
   [0xcfd4d3,0x4e697a,0xffebca,2.85,1.32,0xa19681,.013,.4+id%5*.08,.29]
  skyRgb=[low,high].map(hex=>[16,8,0].map(s=>hex>>s&255))
  tint.value.set(low);zenith.value.set(high);key.value.set(sun);cover.value=cloud;wet.value=damp
  const hemi=_n.children.find(o=>o.isHemisphereLight)
  hemi.color.set(indoor?0xefdfd0:night?0x9db7df:0xd8e4f1);hemi.groundColor.set(bounce);hemi.intensity=fill
  const direction=id?1.26+id*2.4:2.54
  Xt.position.set(26*Math.cos(direction),!id?19:sunset?12:23+id%6,26*Math.sin(direction))
  sunDir.value.copy(Xt.position).normalize()
  Xt.color.set(sun);Xt.intensity=strength;Xt.shadow.needsUpdate=true
  _n.fog.color.set(low);_n.fog.density=haze;_n.background.copy(tint.value)
  _n.environmentIntensity=indoor?.46:night?.42:.58;Ui.environmentIntensity=night?.67:.89;lc.color.copy(key.value)
  const sky=pu.material
  if(sky.uniforms.horizon)return
  Object.assign(sky.uniforms,{horizon:tint,zenith,key,cover,light:sunDir,day})
  sky.fragmentShader=`
   varying vec3 vSite;uniform sampler2D cloud;uniform vec3 horizon,zenith,key,light;uniform float day,cover;
   void main(){
    vec3 ray=normalize(vSite);
    float height=max(ray.y,0.),c=clamp(dot(light,ray),0.,1.);
    float mie=.021/pow(max(.028,1.81-1.8*c),1.46);
    vec3 sky=mix(horizon,zenith,1.-exp(-3.35*height))+zenith*(.11+.09*c*c)+key*(mie+.17*pow(c,9.));
    vec2 pos=ray.xz/(height+.064)*.106+day*.00064;
    float mist=texture2D(cloud,pos).r*.61+texture2D(cloud,pos*.39+.341).r*.39;
    float shade=smoothstep(.59-cover*.57,.89-cover*.49,mist)*smoothstep(.01,.18,height);
    sky=mix(sky,horizon*(.59+mist*.61)+key*(.09*pow(c,38.)),shade*.96);
    gl_FragColor=vec4(sky,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`
  sky.needsUpdate=true
 }
 function skyRow(h){return skyRgb[0].map((a,i)=>qt(a,skyRgb[1][i],Le(h*1.88)))}

 function shadowSetup(){
  Xt.shadow.bias=-.00023;Xt.shadow.normalBias=.016;Xt.shadow.radius=1.55
  lc.castShadow=!Cn&&!Yd&&yc>=2
  if(lc.castShadow){
   Object.assign(lc.shadow.camera,{left:-.82,right:.82,top:.82,bottom:-.82,near:.2,far:5.2})
   lc.shadow.camera.updateProjectionMatrix()
   lc.shadow.mapSize.set(512,512);lc.shadow.normalBias=.0024;lc.shadow.bias=-.00022
  }
 }
 function castHands(rig){
  if(!lc.castShadow||rig.shadowKey===rig.cover&&rig.shadowTool===rig.tool)return
  rig.root.traverse(o=>{
   if(o.isMesh&&!o.material.transparent){o.receiveShadow=true;o.castShadow=true}
  })
  rig.shadowKey=rig.cover;rig.shadowTool=rig.tool
 }
 function shadowPose(p,m){
  const d=sunDir.value,az=Math.atan2(d.x,d.z)
  // The contact stencil runs from the foot towards the upper-left of the texture.
  m.cast.rotation.z=az+p.yaw+.7854
  m.cast.scale.multiplyScalar(Le(.69/d.y,.76,1.43))
  np.opacity=storm||indoor?.16:night?.21:.38
 }
 function imprint(t,q){
  const d=sunDir.value,size=Math.min(1.14,q.h*.24)/Math.max(.45,d.y)
  const density=storm||indoor?.014:.029
  for(let i=1;i<=9;i++){
   const f=i/9,r=.012+.122*f
   t.fillStyle='rgba(27,26,25,'+density*(1-.59*f)+')'
   t.beginPath();t.roundRect(q.l-d.x*f*size-r,q.t-d.z*f*size-r,q.w+r*2,q.d+r*2,r);t.fill()
  }
 }

 // A single HDR scene target keeps bloom out of the overlay and the sights legible.
 let frame,glare,reduce,combine,screen,cap
 function release(){
  frame?.dispose();glare?.dispose();frame=glare=null
 }
 function startFrame(w,h){
  if(rt.length!==1||Yd||yc===0||Hr<.86||!Pt.extensions.has('EXT_color_buffer_float')){
   if(frame)release()
   return false
  }
  if(!reduce){
   screen=new Jt()
   const gl=Pt.getContext()
   cap=Math.max(0,...Array.from(gl.getInternalformatParameter(gl.RENDERBUFFER,gl.RGBA16F,gl.SAMPLES)||[]).filter(n=>n<=4))
   const plane=new es(2,2)
   function pass(frag){
    const mesh=new $t(plane,new Tn({depthWrite:false,depthTest:false,
     uniforms:{picture:{value:null},halo:{value:null},delta:{value:new Ne()}},
     vertexShader:'varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}',
     fragmentShader:'varying vec2 st;uniform sampler2D picture,halo;uniform vec2 delta;\n'+frag}))
    mesh.frustumCulled=false
    return mesh
   }
   reduce=pass(`
    vec3 extractLight(vec2 dir){
     vec3 c=texture2D(picture,st+dir*delta).rgb;
     return min(c,vec3(8.))*smoothstep(1.35,3.55,dot(c,vec3(.23,.66,.11)));
    }
    void main(){
     gl_FragColor=vec4(.25*(extractLight(vec2(-1.,1.))+extractLight(vec2(1.,1.))+extractLight(vec2(-1.,-1.))+extractLight(vec2(1.,-1.))),1.);
    }`)
   combine=pass(`
    void main(){
     vec3 lit=texture2D(picture,st).rgb;
     vec3 glow=texture2D(halo,st).rgb*.19;
     for(int j=0;j<8;j++){
      float a=float(j)*.785398;
      vec2 dir=vec2(cos(a),sin(a))*delta;
      glow+=.072*texture2D(halo,st+dir*1.25).rgb+.029*texture2D(halo,st+dir*2.84).rgb;
     }
     gl_FragColor=vec4(lit+.093*glow,1.);
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
    }`)
  }
  if(frame&&(frame.width!==w||frame.height!==h))release()
  if(!frame){
   frame=new ei(w,h,{type:Pr,samples:w*h>4200000?0:cap})
   glare=new ei(Math.ceil(w/4),Math.ceil(h/4),{type:Pr,depthBuffer:false})
   for(const pass of [reduce,combine])pass.material.uniforms.picture.value=frame.texture
   reduce.material.uniforms.delta.value.set(1/w,1/h)
   combine.material.uniforms.delta.value.set(1/glare.width,1/glare.height)
   combine.material.uniforms.halo.value=glare.texture
  }
  Pt.setRenderTarget(frame);Pt.clear()
  return true
 }
 function present(){
  Pt.setRenderTarget(glare);Pt.render(reduce,screen)
  Pt.setRenderTarget(null);Pt.render(combine,screen)
 }

 function probe(){
  if(Cn)return
  // The local reflection is convolved once by the renderer, then shared by both cameras.
  const sheet=Kn(512,256),ctx=sheet.getContext('2d'),grad=ctx.createLinearGradient(0,0,0,256)
  for(const [u,col] of [[0,indoor?'#494845':zenith.value.getStyle()],[.405,tint.value.getStyle()],
   [.49,night?'#6b7277':'#c5ba9f'],[.53,'#393b3d'],[.76,night?'#383635':'#827c71'],[1,'#524b43']])grad.addColorStop(u,col)
  ctx.fillStyle=grad;ctx.fillRect(0,0,512,256)
  for(let j=0;j<16;j++){
   const h=12+random()*32
   ctx.fillStyle=j%3?'#545961':'#656057';ctx.fillRect(j*32,132-h,32,h)
   for(let n=0;n<5;n++){
    ctx.fillStyle=random()<.42?(night?'#ffda98':'#ced2cf'):'#292f32'
    ctx.fillRect(2+j*32+n*6,135-h,4,6)
   }
   if(indoor&&j%2){ctx.fillStyle='#ffeece';ctx.fillRect(32*j,44,24,7)}
  }
  const v=sunDir.value,x=256+Math.atan2(v.z,v.x)*256/Math.PI,y=128-256*Math.asin(v.y)/Math.PI
  if(!indoor){
   const halo=ctx.createRadialGradient(x,y,1,x,y,32)
   halo.addColorStop(0,'#fff8e9');halo.addColorStop(1,'#ffefcb00')
   ctx.fillStyle=halo;ctx.fillRect(x-32,y-32,64,64)
  }
  const env=new Zn(sheet)
  env.mapping=Rr;env.colorSpace=zt
  _n.environment?.dispose();_n.environment=Ui.environment=env
 }
 function puddles(){
  patch(mu.floor,'drainage',s=>{
   s.uniforms.damp=wet
   s.fragmentShader='uniform float damp;\n'+s.fragmentShader.replace('#include <normal_fragment_maps>',`
    #include <normal_fragment_maps>
    float basin=texture2D(portHeight,site.xz*.045+vec2(.136,.21)).b;
    float film=smoothstep(.42,.58,basin*.49+patina.b*.16+damp*.423)*smoothstep(.04,.36,damp);
    diffuseColor.rgb*=mix(1.,.68,film);
    normal=normalize(mix(normal,normalize(mat3(viewMatrix)*vec3(0.,1.,0.)),film*.82));`)
    .replace('#include <lights_physical_fragment>',`
     roughnessFactor=mix(roughnessFactor,.136,film);
     metalnessFactor=mix(metalnessFactor,.135,film);
     #include <lights_physical_fragment>`)
  })
 }

 const shafts={value:0}
 function beams(){
  shafts.value=indoor?.94:night?.74:storm?.1:0
  if(storm||Yd)return
  const pos=[],uv=[],idx=[]
  for(const s of [-1,1])for(let i=-3;i<=3;i+=2){
   const z=i*6.08+s*.58,n=pos.length/3
   for(const [y,w,off] of [[7.38,1.51,0],[.1,2.45,1]]){
    for(const a of [-1,1]){
     pos.push(s*(17.46-off*6.35),y,z+w*a+off*.74)
     uv.push(a,off)
    }
   }
   idx.push(n,n+2,n+1,n+1,n+2,n+3)
  }
  const geo=new hn()
  geo.setAttribute('position',new Gt(new Float32Array(pos),3));geo.setAttribute('uv',new Gt(new Float32Array(uv),2));geo.setIndex(idx)
  const mat=new Tn({transparent:true,blending:Us,depthWrite:false,side:En,
   uniforms:{vapour:{value:It.clouds},sun:key,clock:day,density:{value:indoor?.132:night?.056:.049}},
   vertexShader:`varying vec2 strip;varying float dist;
    void main(){strip=uv;vec4 p=modelViewMatrix*vec4(position,1.);dist=-p.z;gl_Position=projectionMatrix*p;}`,
   fragmentShader:`varying vec2 strip;varying float dist;uniform sampler2D vapour;uniform float density,clock;uniform vec3 sun;
    void main(){
     float w=(1.-smoothstep(.48,1.,abs(strip.x)))*smoothstep(0.,.11,strip.y)*(1.-smoothstep(.15,1.,strip.y));
     float f=texture2D(vapour,vec2(strip.x*.53+clock*.005,strip.y*.11)).r;
     gl_FragColor=vec4(sun,density*w*(.29+.71*f)*smoothstep(1.,7.,dist));
     #include <colorspace_fragment>
    }`})
  const mesh=new $t(geo,mat);mesh.userData.temporary=true;set.add(mesh)
 }
 function floorLights(){
  patch(mu.floor,'ceiling-spill',s=>{
   s.uniforms.apron=shafts
   s.fragmentShader='uniform float apron;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
    vec2 lamp=vec2(mod(site.x+5.,10.)-5.,mod(site.z,6.)-3.);
    float spread=exp(-dot(lamp*vec2(.37,.54),lamp*vec2(.37,.54)));
    outgoingLight+=apron*spread*(.024+.33*diffuseColor.rgb)*vec3(1.,.91,.73);
    #include <opaque_fragment>`)
  })
 }

 // Short shutter only on moving view-model materials. Camera, HUD and ADS remain sharp.
 const trail={value:new Ne()},history=new WeakMap()
 function shutter(){
  if(Yd)return
  for(const name of ['_metal','_plate','_wood','_cloth','_rub']){
   patch(mu[name],'shutter',s=>{
    s.uniforms.portTrail=trail
    s.fragmentShader='uniform vec2 portTrail;\n'+s.fragmentShader.replace('#include <map_fragment>',`
     vec2 sweep=dFdx(vMapUv)*portTrail.x+dFdy(vMapUv)*portTrail.y;
     vec4 centreTex=texture2D(map,vMapUv);
     if(dot(portTrail,portTrail)>.032){
      centreTex=.56*centreTex+.22*(texture2D(map,vMapUv+sweep)+texture2D(map,vMapUv-sweep));
     }
     diffuseColor*=centreTex;`)
   })
  }
 }
 function motion(p,rig){
  if(Cn||Yd)return
  const a=rig.root.position,b=rig.support.wrist.position,v=trail.value
  const x=a.x+b.x*.36+rig.root.rotation.y*.093,y=a.y+b.y*.29+rig.root.rotation.z*.072
  const prev=history.get(p)||{},dt=Vt-prev.time
  v.set(0,0)
  if(dt>0&&dt<.12&&p.zoom<.25&&p.flash<=0&&(p.sprint||p.swap||p.reload||p.slide||p.castEnd>Vt)){
   const speed=Math.min(1,Ge.motion/100)*.98/dt
   v.set(Le((x-prev.x)*speed,-1.16,1.16),Le((y-prev.y)*speed,-1.16,1.16))
  }
  prev.x=x;prev.y=y;prev.time=Vt;history.set(p,prev)
 }


 const balance={value:Lt(1,1,1)},sat={value:.9}
 function exposure(){
  if(Cn)return
  Pt.toneMapping=Pf;Pt.toneMappingExposure=indoor?1.21:night?1.27:storm?1.14:1.055
  sat.value=night?.76:storm?.81:.885
  if(winter||storm)balance.value.set(.957,.99,1.041)
  else if(indoor)balance.value.set(1.06,1.015,.966)
  else balance.value.set(1.024,1.01,.986)
 }
 function grade(){
  for(const mat of [cargo,...Object.values(mu)])if(mat?.isMeshStandardMaterial){
   patch(mat,'filmic',s=>{
    s.uniforms.wb=balance;s.uniforms.saturation=sat
    s.fragmentShader='uniform vec3 wb;uniform float saturation;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
     float lumaY=dot(vec3(.2126,.7152,.0722),outgoingLight);
     outgoingLight=mix(vec3(lumaY),outgoingLight,saturation)*wb;
     outgoingLight+=vec3(.0045,.0054,.0068)*(1.-smoothstep(.0,.16,lumaY));
     #include <opaque_fragment>`)
   })
  }
 }

 const pavement=new ji({transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1})
 function groundPrint(){
  const tile=Kn(1024,1536),c=tile.getContext('2d')
  c.translate(512,768);c.scale(1024/36,1536/50)
  c.lineCap='round'
  function stain(x,z,size){
   const g=c.createRadialGradient(x,z,0,x,z,size)
   g.addColorStop(0,'#231f1a85');g.addColorStop(.48,'#32291e3b');g.addColorStop(1,'#53443100')
   c.fillStyle=g;c.fillRect(x-size,z-size,size*2,size*2)
  }
  for(const q of kn)if(!q.min){
   for(let i=0;i<6;i++)stain(q.l+random()*q.w,i%2?q.t:q.b,.31+random()*.93)
  }
  function fissure(x,z,a,n,width){
   for(let i=0;i<n;i++){
    a+=random()*.97-.489
    const l=.12+random()*.23,X=x+Math.sin(a)*l,Z=z+Math.cos(a)*l
    c.lineWidth=width*(1-i/n*.77);c.strokeStyle='#29231da8'
    c.beginPath();c.moveTo(x,z);c.lineTo(X,Z);c.stroke()
    if(width>.032&&random()<.17)fissure(x,z,a+1.3,5,.026)
    x=X;z=Z
   }
  }
  for(let i=0;i<120;i++)fissure(random()*36-18,random()*50-25,random()*6.28,6+random()*14,.029+random()*.037)
  for(const s of [1,-1]){
   c.save()
   if(s<0)c.rotate(Math.PI)
   c.fillStyle='#ead499b8';c.font='bold .55px Cond';c.textAlign='center'
   c.fillText('KEEP   CLEAR',0,15.57,3.3)
   for(let k=0;k<11;k++)c.fillRect(-1.582+k*.3,15.93,.151,.167)
   c.fillRect(-1.64,14.79,3.28,.058)
   for(let row=0;row<3;row++){
    c.fillStyle=row===1?'#1e211c48':'#211c192e'
    for(let k=0;k<132;k++){
     const z=8+k*.121
     c.fillRect(1.16+row*.093-.052*(z-12)+.29*Math.cos(z*.69),z,.086,.068+random()*.036)
    }
   }
   for(let k=0;k<24;k++){
    c.save();c.translate(-3.58+k*.24,18.86-.37*k+(k%2)*.165);c.rotate(.48)
    c.fillStyle=winter?'#5a524571':'#382f2250'
    c.fillRect(-.048,.072,.096,.083)
    for(let j=0;j<4;j++)c.fillRect(-.056,-.126+j*.043,.113,.031)
    c.restore()
   }
   for(const x of [-13.67,13.67]){
    stain(x,5.1,1.37)
    const g=xt(et,x,.009,5.1)
    F(g,Re(0x403e35),0,0,0,.5,.015,1.39)
    for(let i=-8;i<=8;i++)F(g,Re(0x797873),0,.009,i*.078,.362,.014,.032)
   }
   c.restore()
  }
  c.globalCompositeOperation='destination-out'
  for(let i=0;i<9200;i++)c.fillRect(random()*36-18,random()*50-25,random()*.122,.016+random()*.073)
  c.globalCompositeOperation='source-over'
  const ink=new Zn(tile)
  ink.colorSpace=zt;ink.anisotropy=Math.min(4,Pt.capabilities.getMaxAnisotropy())
  pavement.map?.dispose();pavement.map=ink
  const mesh=new $t(au,pavement);mesh.scale.set(36,50,1);mesh.rotation.x=-Math.PI/2;mesh.position.y=.004;set.add(mesh)
 }
 function furnishings(){
  for(const s of [-1,1]){
   const g=xt(et,s*17.51,0,s*8.6,-s*Math.PI/2)
   for(let j=0;j<3;j++)ou(g,0x363636,[-6.15,5.12+j*.044,.16],[6.1,5.12+j*.044,.16],.62+j*.127,.021,12)
   F(g,Re(0x354139),.27,1.35,.065,1.23,.75,.114,.023)
   for(let j=0;j<3;j++){
    const a=j*.39-.127
    F(g,Re(0x777f70),a,1.35,.126,.37,.72,.04)
    F(g,Re(0xe7bc6e),a,1.52,.155,.139,.062,.018)
    Ce(g,Re(0x403e39),a,2.73,.071,.024,2.04,'y',7)
   }
   // Splintered pallet with a torn strap leaning against the electrical boxes.
   for(let k=0;k<7;k++)F(g,ze('boards',0x977655),1.04+k*.156,k===4?.31:.49,.12,.127,k===4?.59:.94,.041,0,.018,-.24,k===3?.09:0)
   for(const y of [.19,.52,.86])F(g,ze('boards',0x9d896a),1.51,y,.206-y*.21,1.16,.089,.08)
  }
 }
 function impactMark(obj,p){
  const axis=Lt(0,1,0)
  let dist=Math.abs(p.y),metal=false
  for(const q of kn){
   if(p.y>q.h+.06||p.y<q.min-.06||p.x<q.l-.1||p.x>q.r+.1||p.z<q.t-.1||p.z>q.b+.1)continue
   for(const [d,x,y,z] of [[p.x-q.l,-1,0,0],[p.x-q.r,1,0,0],[p.z-q.t,0,0,-1],[p.z-q.b,0,0,1],[p.y-q.h,0,1,0]]){
    if(Math.abs(d)>=dist)continue
    dist=Math.abs(d);axis.set(x,y,z);metal=q.w<1||q.d<1||Math.max(q.d,q.w)>=5&&q.h<4
   }
  }
  obj.visible=dist<.14
  obj.position.copy(p).addScaledVector(axis,.018)
  obj.quaternion.setFromUnitVectors(Lt(0,0,1),axis)
  return metal
 }

 // One streaming instance buffer for weather, airborne matter, smoke and short-lived fragments.
 const count=448,limit=154,pool=Array.from({length:limit},()=>({end:-1})),seen=new WeakSet()
 let cursor=0,motes,centres,colors,shape,weatherSeeds
 function clearFX(){for(const q of pool)q.end=-1;cursor=0}
 function plume(p,metal,blast=0){
  if(Cn)return
  for(let i=0;i<(blast?22:6);i++){
   const q=pool[cursor++%limit],a=random()*6.283
   const smoke=i%4===0,speed=(.55+random()*1.9)*(blast?1.85:1)
   q.x=p.x;q.y=p.y??.26;q.z=p.z;q.at=Vt
   q.life=smoke?.41+random()*.58:.13+random()*.28
   q.end=Vt+q.life;q.dx=Math.sin(a)*speed;q.dz=Math.cos(a)*speed
   q.dy=smoke?.56:random()*speed+.08;q.spark=!smoke&&(metal||blast)&&i%3!==2
   q.smoke=smoke;q.size=smoke?(blast?.73:.24):.016+.023*random()
  }
 }
 function createMotes(){
  if(!motes){
   const g=new es(1,1)
   g.isInstancedBufferGeometry=true;g.instanceCount=0
   const attr=name=>{
    const a=stream(new Float32Array(count*4),4).setUsage($l)
    g.setAttribute(name,a);return a
   }
   centres=attr('centre');colors=attr('shade');shape=attr('stretch')
   const mat=new Tn({transparent:true,depthWrite:false,
    uniforms:{clock:day,light:key,fumes:{value:It.clouds}},
    vertexShader:`
     attribute vec4 centre,shade,stretch;
     varying vec4 tone;varying vec2 loc;varying float kind;
     void main(){
      vec4 q=viewMatrix*vec4(centre.xyz,1.);
      tone=shade;tone.a*=smoothstep(.15,1.6,-q.z)*(1.-smoothstep(24.,58.,-q.z));
      loc=uv;kind=stretch.w;
      vec2 wh=position.xy*stretch.xy;
      float a=centre.w;
      q.xy+=mat2(cos(a),sin(a),-sin(a),cos(a))*wh;
      gl_Position=projectionMatrix*q;
     }`,
    fragmentShader:`
     varying vec4 tone;varying vec2 loc;varying float kind;
     uniform sampler2D fumes;uniform float clock;uniform vec3 light;
     void main(){
      vec2 p=loc*2.-1.;
      float w=1.-smoothstep(.07,1.,dot(p,p));
      vec4 c=tone;
      if(kind>1.5){
       vec2 f=vec2(p.x*.52,p.y*.38-clock*.18);
       float drift=texture2D(fumes,f).r;
       if(kind>2.5){
        p.x+=.51*(drift-.52)*loc.y;
        w=1.-smoothstep(0.,.94,dot(p,p));
        c.rgb*=mix(vec3(1.,.91,.46),vec3(1.,.25,.045),loc.y);
       }
       w*=smoothstep(.14,.76,drift);
      }
      if(kind<2.5)c.rgb*=mix(vec3(1.),light,.34);
      gl_FragColor=vec4(c.rgb,c.a*w);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
     }`})
   motes=new $t(g,mat);motes.frustumCulled=false;motes.renderOrder=5
  }
  weatherSeeds=Array.from({length:storm?238:94},()=>[random()*35-17.5,random()*8,random()*49-24.5,random()])
  clearFX();set.add(motes)
 }
 let live=0
 function mote(x,y,z,w,h,a,r,g,b,alpha,k=0){
  if(live>=count||alpha<=0)return
  centres.setXYZW(live,x,y,z,a);colors.setXYZW(live,r,g,b,alpha);shape.setXYZW(live,w,h,0,k);live++
 }
 function effects(match){
  if(!motes||!match)return
  live=0
  for(const q of match.fx)if(!seen.has(q)){
   seen.add(q);if(!q.blade&&Vt-q.time<.4)plume(q,true,q.r)
  }
  for(const q of pool)if(q.end>Vt&&Vt>=q.at){
   const t=Vt-q.at,f=t/q.life,s=q.size*(q.smoke?.6+f*1.54:1),h=q.y+t*(q.dy-(q.smoke?0:4.9)*t)
   if(h<.012)continue
   const x=q.x+t*q.dx,z=q.z+t*q.dz
   if(q.spark)mote(x,h,z,s*.64,s*(4-f*2),Math.atan2(-q.dx,q.dy-9.8*t),5,1.63,.21,1-f)
   else if(q.smoke)mote(x,h,z,s,s,q.dz+t,.55,.46,.36,.49*(1-f),2)
   else mote(x,h,z,s,s*1.47,t*27,.23,.16,.109,.93*(1-f))
  }
  for(const a of match.areas){
   if(a.until<Vt||a.start>Vt||!['smoke','heat','gas'].includes(a.kind))continue
   const hot=a.kind==='heat',fade=Le((a.until-Vt)*2.5)*Le((Vt-a.start)*4)
   for(let j=0;j<14;j++){
    const angle=j*2.4,k=(j*.153+Vt*(hot?1.69:.29))%1,d=a.r*(j%5)*.19
    const x=a.x+Math.cos(angle)*d+.29*k,z=a.z+Math.sin(angle)*d,y=.18+k*(hot?.79:2.25)
    if(hot)mote(x,y,z,.48,.79+k,-.11,5,1.63,.17,fade*(1-k),3)
    else mote(x,y,z,2.36,2.44,angle,.36,.365,a.kind==='gas'?.19:.34,.39*fade*Math.sin(k*3.14),2)
   }
  }
  for(const [x,h,z,u] of weatherSeeds){
   const y=8-(h+Vt*(storm?10.3:winter?.97:.31))%8
   if(storm)mote(x,y,z,.022,.39,.097,.77,.83,.92,.28)
   else if(winter)mote(x+.23*Math.sin(Vt+z),y,z,.044,.055,u,.91,.94,1,.68)
   else if(u<.081&&!indoor)mote(x+.48*Math.sin(Vt+x),y,z,.064,.107,Vt*3+u,.51,.29,.08,.81)
   else mote(x+.41*Math.sin(Vt+z),8-y,z,.024,.019,u,.92,.83,.68,.34)
  }
  motes.geometry.instanceCount=live
  for(const a of [centres,colors,shape])a.needsUpdate=true
 }

 // Cluster vertices only for distant views. Geometry is cached by original mesh, never by class.
 const reduced=new WeakMap()
 function clustered(source,spacing){
  if(reduced.has(source))return reduced.get(source)
  const mesh=new hn(),lookup=new Map(),pos=[],uv=[],col=[],indices=[],point=Lt()
  function append(part,transform){
   const a=part.attributes,idx=part.index?.array,local=new Uint32Array(a.position.count)
   for(let i=0;i<local.length;i++){
    point.fromBufferAttribute(a.position,i)
    if(transform)point.applyMatrix4(transform)
    const key=Math.round(point.x/spacing)+1024*(Math.round(point.y/spacing)+1024*Math.round(point.z/spacing))
    let v=lookup.get(key)
    if(v===undefined){
     v=pos.length/3;lookup.set(key,v);pos.push(point.x,point.y,point.z)
     uv.push(a.uv.getX(i),a.uv.getY(i))
     col.push(Math.round(255*a.color.getX(i)),Math.round(255*a.color.getY(i)),Math.round(255*a.color.getZ(i)))
    }
    local[i]=v
   }
   const size=idx?idx.length:local.length
   for(let i=0;i<size;i+=3){
    const a=local[idx?idx[i]:i],b=local[idx?idx[i+1]:i+1],c=local[idx?idx[i+2]:i+2]
    if(a!==b&&a!==c&&b!==c)indices.push(a,b,c)
   }
  }
  if(source.isBufferGeometry)append(source)
  else{
   source.updateWorldMatrix(true,true)
   source.traverse(o=>{if(o.isMesh)append(o.geometry,o.matrixWorld)})
  }
  mesh.setIndex(indices)
  mesh.setAttribute('position',new Gt(new Float32Array(pos),3))
  mesh.setAttribute('uv',new Gt(new Float32Array(uv),2))
  mesh.setAttribute('color',new Gt(new Uint8Array(col),3,true))
  mesh.computeVertexNormals();mesh.computeBoundingSphere()
  reduced.set(source,mesh)
  return mesh
 }
 // Cull only when one opaque slab covers the entire expanded silhouette.
 function covered(p,c){
  const span=1.26
  function across(near,far,x,z,dx,dz,lo,hi,q){
   if(Math.abs(dx)<span||x>near&&x<far)return false
   const d=((dx>0?near:far)-x)*Math.sign(dx)
   if(d<.02||d>Math.abs(dx)-span)return false
   const start=d/(Math.abs(dx)+span),end=d/(Math.abs(dx)-span)
   for(const u of [start,end]){
    if(z+(dz-span)*u<lo+.06||z+(dz+span)*u>hi-.06)return false
    if(q.min>0&&c.y+(p.y-c.y)*u<q.min+.06||c.y+(p.y+2.14-c.y)*u>q.h-.1)return false
   }
   return true
  }
  const dx=p.x-c.x,dz=p.z-c.z
  for(const q of kn){
   if(q.h<2.21||q.min>.2||Math.max(q.w,q.d)<2.5)continue
   if(across(q.l,q.r,c.x,c.z,dx,dz,q.t,q.b,q)||across(q.t,q.b,c.z,c.x,dz,dx,q.l,q.r,q))return true
  }
  return false
 }
 function actor(p,c,source){
  const m=p.model
  if(!m.base.visible||!source)return
  const dist=c.distanceTo(m.base.position),screenDistance=dist*Math.tan(Et.fov*Math.PI/360)
  if(dist>6&&covered(p,c)){m.base.visible=false;return}
  const far=screenDistance>(m.far?6.85:8.45)
  if(far!==m.far){
   m.far=far
   m.hip.traverse(o=>{
    if(!o.isMesh||o.material!==mu._body)return
    o.userData.closeMesh??=o.geometry
    o.geometry=far?clustered(o.userData.closeMesh,.021):o.userData.closeMesh
   })
  }
  if(m.farSource!==source){
   m.proxy?.removeFromParent();m.proxy=null;m.farSource=source
  }
  if(far&&!m.proxy){
   m.proxy=new $t(clustered(source,.009),mu._plate)
   m.proxy.position.copy(m.weapon.position)
   m.arms.add(m.proxy)
  }
  const held=!p.meleeOnly&&!p.prop
  if(m.proxy)m.proxy.visible=held&&far
  m.weapon.visible=held&&!far
 }

 return {reset,actor,plume,effects,clearFX,impactMark,motion,startFrame,present,release,castHands,shadowPose,imprint,skyRow,plate,depth,surfaces,preload,bay,scenery,view}
})()
