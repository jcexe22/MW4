// CPU path for browsers without WebGL. Project the same posed, batched meshes and
// rasterise into the colour + depth buffers already used by the yard renderer.
const softBuffers=new WeakMap(),clothPixels=new Map()
function surfaceMap(material,tint){
 const painted=tint&&(material.name==='_metal'||material.name==='_plate'||material.name==='_wood')
 const key=painted?'finish'+tint:material.name
 if(!painted&&!material.map?.image)return null
 if(clothPixels.has(key))return clothPixels.get(key)
 const canvas=Kn(256),ctx=canvas.getContext('2d',{willReadFrequently:true})
 ctx.drawImage(painted?texture(tint).image:material.map.image,0,0,256,256)
 const pixels=new Uint32Array(ctx.getImageData(0,0,256,256).data.buffer)
 if(clothPixels.size>=14)clothPixels.delete(clothPixels.keys().next().value)
 clothPixels.set(key,pixels)
 return pixels
}
function drawHand(p,w,h,pixels,depth){
 uy(p)
 const rig=$a.find(v=>v.root.visible)||$a[catalog[p.kit].rig],root=rig.root
 const fov=(w/h<1?71:58)-(catalog[p.kit].rig===2?21:5)*p.zoom
 const scale=.5*h/Math.tan(fov*$e/360)
 const lightX=-.59*Math.cos(p.yaw)+.31*Math.sin(p.yaw),lightZ=.44*Math.cos(p.yaw)+.35*Math.sin(p.yaw)
 depth.fill(0)
 root.updateMatrixWorld(true)
 root.traverseVisible(o=>{
  if(!o.isMesh)return
  const geo=o.geometry,A=geo.attributes,P=A.position.array,N=A.normal.array,C=A.color.array,T=A.uv.array,I=geo.index.array
  const M=o.matrixWorld.elements,material=o.material
  const tex=surfaceMap(material,rig.tint),tinted=rig.tint&&['_plate','_wood','_metal'].includes(material.name)
  const reflection=material.metalness||0,glow=material.name==='_glow'
  let data=softBuffers.get(geo)
  if(!data){
   const rgb=new Float32Array(C.length)
   for(let i=0;i<C.length;i++)rgb[i]=Math.sqrt(C[i]*255)
   data={rgb,projected:new Float32Array(A.position.count*8)}
   softBuffers.set(geo,data)
  }
  const V=data.projected,colour=data.rgb
  for(let j=0,d=0,u=0;j<P.length;j+=3,d+=8,u+=2){
   const x=P[j],y=P[j+1],z=P[j+2],D=-(M[2]*x+M[6]*y+M[10]*z+M[14])
   if(D<.012){V[d+2]=0;continue}
   const inv=1/D
   V[d]=w*.5+scale*(M[0]*x+M[4]*y+M[8]*z+M[12])*inv
   V[d+1]=h*.5-scale*(M[1]*x+M[5]*y+M[9]*z+M[13])*inv
   V[d+2]=inv
   const a=N[j],b=N[j+1],c=N[j+2],nx=M[0]*a+M[4]*b+M[8]*c,ny=M[1]*a+M[5]*b+M[9]*c,nz=M[2]*a+M[6]*b+M[10]*c
   const light=Math.max(0,nx*lightX+ny*.71+nz*lightZ)
   const lum=.54+.19*ny+.53*light
   const edge=1-Math.min(1,Math.abs(nz)),edge2=edge*edge
   const shine=Math.max(0,light*.65+nz*.49),cube=shine*shine*shine,sixth=cube*cube
   let spec=(.36+reflection)*(.39*edge2*edge2*(ny+1)*29+sixth*sixth*47)
   if(glow)spec=210
   V[d+3]=colour[j]*lum+spec
   V[d+4]=colour[j+1]*lum+spec*1.04
   V[d+5]=colour[j+2]*(lum+.037)+spec*1.12
   if(tex){V[d+6]=T[u]*256*inv;V[d+7]=T[u+1]*256*inv}
  }
  const facing=M[0]*(M[5]*M[10]-M[9]*M[6])-M[4]*(M[1]*M[10]-M[9]*M[2])+M[8]*(M[1]*M[6]-M[5]*M[2])
  for(let j=0;j<I.length;j+=3){
   const a=I[j]*8,b=I[j+1]*8,c=I[j+2]*8
   const A=V[a+2],B=V[b+2],C=V[c+2]
   if(!A||!B||!C)continue
   const x=V[a],y=V[a+1],bx=V[b],by=V[b+1],cx=V[c],cy=V[c+1]
   const area=(bx-x)*(cy-y)-(by-y)*(cx-x)
   if(area*facing>=-.02)continue
   const x0=Math.max(0,Math.ceil(Math.min(x,bx,cx)-.5)),x1=Math.min(w-1,Math.floor(Math.max(x,bx,cx)-.5))
   const y0=Math.max(0,Math.ceil(Math.min(y,by,cy)-.5)),y1=Math.min(h-1,Math.floor(Math.max(y,by,cy)-.5))
   if(x0>x1||y0>y1)continue
   const dx=(cy-y)/area,dy=(x-cx)/area,ex=(y-by)/area,ey=(bx-x)/area
   // For wide triangles, clip each row to the three edge half-planes
   // before interpolating. Thin diagonals can cover very few pixels of their bounds.
   const span=x1-x0>=12,lx=-dx-ex
   const ru=span&&dx?1/dx:0,rv=span&&ex?1/ex:0,rl=span&&lx?1/lx:0
   for(let iy=y0;iy<=y1;iy++){
    let u=(x0+.5-x)*dx+(iy+.5-y)*dy,v=(x0+.5-x)*ex+(iy+.5-y)*ey
    let left=x0,right=x1
    if(span){
     const uEdge=-(u+.00001)*ru,vEdge=-(v+.00001)*rv,lEdge=-(1.00001-u-v)*rl
     const start=Math.ceil(Math.max(0,dx>0?uEdge:0,ex>0?vEdge:0,lx>0?lEdge:0))
     left+=start
     right=Math.floor(Math.min(x1,dx<0?x0+uEdge:x1,ex<0?x0+vEdge:x1,lx<0?x0+lEdge:x1))
     // Preserve the original sequence of additions at UV seams.
     for(let skip=0;skip<start;skip++){u+=dx;v+=ex}
    }
    for(let ix=left,idx=iy*w+left;ix<=right;ix++,idx++,u+=dx,v+=ex){
     const l=1-u-v
     if(l<-.00001||u<-.00001||v<-.00001)continue
     const z=A*l+B*u+C*v
     if(z<=depth[idx])continue
     depth[idx]=z
     let r=V[a+3]*l+V[b+3]*u+V[c+3]*v,g=V[a+4]*l+V[b+4]*u+V[c+4]*v,bl=V[a+5]*l+V[b+5]*u+V[c+5]*v
     if(tex){
      const tx=(V[a+6]*l+V[b+6]*u+V[c+6]*v)/z,ty=(V[a+7]*l+V[b+7]*u+V[c+7]*v)/z
      const pix=tex[(((-ty)|0)&255)*256+((tx|0)&255)]
      if(tinted){
       const amount=(.26+g*.005)
       r=r*.39+(pix&255)*amount;g=g*.39+((pix>>8)&255)*amount;bl=bl*.39+((pix>>16)&255)*amount
      }else{
       r*=.51+(pix&255)*.0021;g*=.51+((pix>>8)&255)*.0021;bl*=.51+((pix>>16)&255)*.0021
      }
     }
     pixels[idx]=0xff000000|(Math.min(255,bl)<<16)|(Math.min(255,g)<<8)|Math.min(255,r)
    }
   }
  }
 })
 if(!rig.flash.visible)return null
 const m=rig.flash.matrixWorld.elements
 return [w*.5-scale*m[12]/m[14],h*.5+scale*m[13]/m[14]]
}

// Bake soft contact shading for the flat yard floor once per layout.
let lastYard=null,lastCount=-1,occlusion
function yardShade(){
 if(lastYard===kn&&lastCount===kn.length&&occlusion?.map===built)return occlusion
 lastYard=kn;lastCount=kn.length
 const map=occlusion=new Uint8Array(512*512)
 map.map=built
 for(const q of kn){
  const left=(q.l+32)*8,top=(q.t+32)*8,right=left+q.w*8,bottom=top+q.d*8
  for(let y=Math.max(0,Math.floor(top)-9);y<Math.min(512,bottom+9);y++)
   for(let x=Math.max(0,Math.floor(left)-9);x<Math.min(512,right+9);x++){
    const k=512*y+x,dist=Math.hypot(Math.max(left-x,0,x-right),Math.max(top-y,0,y-bottom))
    const darkness=94*Math.max(0,1-dist/9)**2
    map[k]=Math.max(map[k],darkness)
   }
 }
 return map
}
