function drawCrate(pixels,depth,w,h,d,x,y,width,height,atlas){
 const side=height*.62,top=y+height-side,left=x+(width-side)/2
 for(let i=Math.max(0,left|0);i<Math.min(w,left+side);i++)for(let j=Math.max(0,top|0);j<Math.min(h,top+side);j++){
  const index=j*w+i
  if(depth[index]<d)continue
  pixels[index]=atlas[Le(Math.floor(512*(i-left)/side),0,511)+512*Le(Math.floor(512*(j-top)/side),0,511)]
  depth[index]=d
 }
}
function obscured(p,q){
 for(const a of match.areas)if(a.kind==='smoke'){
  const x=q.x-p.x,z=q.z-p.z,t=Le(((a.x-p.x)*x+(a.z-p.z)*z)/(x*x+z*z||1))
  if(Math.hypot(p.x+t*x-a.x,p.z+t*z-a.z)<a.r)return true
 }
 return false
}
return {catalog,defaults,has,pro,part,capacity,modeIs,role,individual,enemy,blockedRadar,decoyBlips,trigger,goal,award,ready,spawn,leave,start,moving,action,commands,damage,radar,scanned,scatter,shotReticle,impact,spreadScale,zoomFov,
 atmosphere:()=>Port.effects(match),actorDetail:(p,c)=>Port.actor(p,c,thirdModels.get(p.model.displayId)),mapId:()=>built,sign:()=>maps[built].toUpperCase(),environment,finished,winner,step,canRespawn,displayScore,limit,stat:(p,key)=>{if(own(p))note(key)},drawCrate,obscured,
 inReplay:()=>replaying,overlay,render,look,actorPose,clearPaint,yardShade,drawHand,mapName:()=>maps[match.map].toUpperCase(),modeName:()=>modes[match.mode].toUpperCase(),
 refresh,level,launch,enterQueue,returnToRoom,mount,career,summary,binding,reset:()=>{book=cleanSave();save();refresh()},
 connected:()=>!!partner,send,world,applyWorld,beginReplay,clearEdges,disconnect,social,online:()=>!!account,scheduleSync}
