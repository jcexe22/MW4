// Match rules run at the original fixed tick. Keep participant ids stable for replays and network snapshots.
let match, replaying=false, historyFrames=[], replay=null
const modeIs=(...ids)=>ids.includes(match?.mode)
const individual=()=>modeIs(1,13,14)
const enemy=(p,q)=>p!==q&&(individual()||p.team!==q.team)
const own=p=>p===rt[0]
const living=()=>Ke.filter(p=>p.hp>0)
const coords=p=>({x:p.x,z:p.z})
function tell(p,text,time=1.6){p.badge=text;p.badgeTime=time}
function announce(text){
 match.text=text;match.until=Vt+2.5
 if(book.announce&&window.speechSynthesis){const voice=new SpeechSynthesisUtterance(text);speechSynthesis.cancel();speechSynthesis.speak(voice)}
}
function mark(p,name){
 if(own(p)){note('Medals');book.medals[name]=(book.medals[name]||0)+1}
 tell(p,name.toUpperCase())
}
function start(){
 clearFloor();clearProps()
 const map=integer(Ie.map,0,19,book.map),mode=integer(Ie.rule,0,19,book.mode)
 changeMap(map);addProps()
 match={map,mode,round:1,attack:0,roundEnd:0,double:[false,false],drops:[],areas:[],fx:[],zones:[],flags:[],bomb:null,caseId:-1,
  serial:0,calls:[],next:1,until:0,text:'',end:integer(Ie.minutes,1,10,5)*60,force:null,champ:null,
  nuke:null,gate:0,rotation:0,nextRotate:30,gunOrder:[0,15,25,42,13,60,33,5,49,30]}
 if(modeIs(2)){match.end=90;Ie.target=3}
 if(modeIs(7))match.attack=0
 if(modeIs(6))Ie.target=3
 if(modeIs(8))Ie.target=1
 if(modeIs(7))Ie.target=2
 if(modeIs(13))Ie.target=10
 if(modeIs(10))Ie.size=6
 if(modeIs(11))Ie.size=Math.min(3,Ie.size)
 if(modeIs(16,19))Ie.size=1
 if(modeIs(17))Ie.size=2
 if(individual()||modeIs(16,19))Ie.together=false
 if(modeIs(19)){match.end=90;Ie.target=10}
 if(modeIs(18))match.end=100
 er=match.end;replay=null;historyFrames=[]
 J('stageName').textContent=maps[map]+'  /  '+modes[mode]
}
function makeZone(x,z,label){return {...spot(x,z),label,owner:-1,team:-1,fill:0,dead:false}}
function ready(){
 if(modeIs(19))while(Ke.length>1){const q=Ke.pop();_n.remove(q.model.base);q.model.flash.material.dispose()}
 if(modeIs(12))for(const p of Ke){p.team=+(p.id===1);role(p)}
 if(modeIs(18))for(const p of Ke)role(p)
 if(modeIs(2,7))match.zones=[makeZone(-10,-6,'A'),makeZone(10,-7,'B')]
 if(modeIs(3,10))match.zones=[makeZone(-8,13,'A'),makeZone(0,0,'B'),makeZone(8,-13,'C')]
 if(modeIs(4,5,15))match.zones=[makeZone(0,0,modeIs(4)?'HQ':'HILL')]
 if(modeIs(6,8))match.zones=[makeZone(0,19,'TIDE'),makeZone(0,-19,'EMBER')]
 if(modeIs(6))match.flags=match.zones.map((z,i)=>({...coords(z),carrier:-1,team:i}))
 if(modeIs(8))match.casePos=spot(0,0)
 if(modeIs(19))match.zones=[[9,14],[-9,8],[-14,0],[6,-6],[13,-16],[0,-21],[-13,-12],[0,0],[9,10],[0,19]].map(([x,z],i)=>makeZone(x,z,String(i+1)))
}
function role(p){
 p.meleeOnly=modeIs(12)&&p.team===1
 if(modeIs(12)&&p.team!==p.modelTeam){
  _n.remove(p.model.base);p.model.flash.material.dispose()
  p.model=ip(p.team);p.modelTeam=p.team
 }
 p.prop=modeIs(18)&&p.team===1
 if(p.prop&&!p.box){
  const box=p.box=xt(p.model.base)
  F(box,ze('boards'),0,.63,0,1.17,1.26,1.17)
  for(const h of [.1,1.14])F(box,ze('grain'),0,h,0,1.23,.15,1.23)
  for(const d of [-1,1])for(const f of [-1,1])F(box,ze('grain'),.53*d,.62,.53*f,.16,1.25,.16)
  yu(box);p.model.hip.visible=false
 }
}
function capacity(p,id=p.kit){
 if(modeIs(14))return 1
 const extended=(id===p.slots[1]?p.load.parts[2]===5:p.load.parts.slice(0,2).includes(5))
 return catalog[id].mag+(extended?Math.ceil(catalog[id].mag*.3):0)
}
function equip(p,cl){
 p.load=cleanClass(cl)
 p.slots=[p.load.primary,p.load.secondary];p.slot=0
 if(modeIs(13))p.slots=[match.gunOrder[Math.min(9,p.kills)]]
 if(modeIs(14))p.slots=[40]
 p.kit=p.slots[0];p.gear=modeIs(12,13,14,18,19)?[0,0]:[1,1]
 for(const id of p.slots)p.ammo[id]=modeIs(14)?1:capacity(p,id)
 if(own(p))for(const id of p.slots)sheet(id)
 p.maxHp=100;p.reload=0;p.swap=0
}
function spawn(p,initial){
 const home=yy(p.x,p.z,.325)?coords(p):spot(p.x,p.z)
 Object.assign(p,home)
 if(p.beacon&&!initial){Object.assign(p,p.beacon);p.beacon=null}
 const bot=baseClass(p.id%10)
 bot.primary=[0,15,30,8,13,5,15,31,0,21,0,11][p.id]
 bot.perks=[3,p.id%3?9:25,p.id%2?22:20]
 bot.streaks=p.id%4<2?[0,5,7]:[0,2,12]
 bot.gear=[p.id%2,p.id%3===0?2:1]
 const remote=p.human&&!own(p)
 p.identity=playerIdentity(p)
 p.name=p.identity.name
 p.score??=0;p.runScore=0;p.scoreLabel='';p.scoreUntil=0;p.victimUntil=0;p.victimId=-1
 p.chain=0;p.lastChain=-10;p.tags=new Set()
 p.botCall=Vt+1.2;p.botThrow=Vt+5+p.id%5
 equip(p,p.human?(remote?remoteKit:current()):bot)
 p.mastered=own(p)?book.pro.map((v,i)=>v>=50?i:-1):[]
 p.points??=0;p.assists??=0;p.travel??=0;p.lastKill??=-10;p.tokens??=[]
 Object.assign(p,{hp:p.maxHp,earned:[],slide:0,slideAfter:0,blind:0,slow:0,tagged:0,hack:0,holding:0,action:"",use:false,down:0,fireLatch:false,pendingFire:0,nextKit:-1,utilityUntil:0,utilityText:"",resisted:0,contributors:{},toolDelay:0,queuedTool:null,slashAt:-1,castAt:-1,castEnd:-1,castId:0,meleeOnly:false,prop:false})
 if(modeIs(12,18))role(p)
 if(own(p))replay=null
}
function leave(){
 closeQueue()
 clearFloor();clearProps();changeMap(0);historyFrames=[];replay=null;match=null
 if(window.speechSynthesis)speechSynthesis.cancel()
 if(!Cn){vc.value=It.coat;qd.value=0;mu._cloth.color.set(0xffffff)}
}
function goal(p){
 const m=match,z=m.zones
 if(modeIs(2,7)){
  if(m.bomb)return z[m.bomb.zone]
  const open=z.filter(t=>!t.dead)
  return open[p.id%open.length]
 }
 if(modeIs(3,10))return z.filter(t=>t.owner!==p.team).sort((a,b)=>Dt(p,a)-Dt(p,b))[p.id%2]||z[p.id%3]
 if(modeIs(4,5,15))return z[0]
 if(modeIs(6)){
  const ours=m.flags[p.team],theirs=m.flags[1-p.team]
  return theirs.carrier===p.id?z[p.team]:ours.carrier>=0&&p.id%3?Ke[ours.carrier]:Ke[theirs.carrier]||theirs
 }
 if(modeIs(8))return m.bomb?z[m.bomb.zone]:m.caseId===p.id?z[1-p.team]:Ke[m.caseId]||m.casePos
 if(modeIs(9,11))return m.drops.filter(t=>t.tag).sort((a,b)=>Dt(p,a)-Dt(p,b))[0]
 if(p.prop)return spot(Math.sin(p.id+Math.floor(Vt/6))*14,Math.cos(p.id+Math.floor(Vt/6))*18)
}
const canRespawn=p=>!modeIs(2,18)&&(!modeIs(14)||p.deaths<3)
function scores(p,amount=1){an[p.team]+=amount;p.points+=amount}
function roundWin(team,decisive=false){
 if(match.roundEnd)return
 an[team]++
 if(an[team]>=3)match.force=team
 if(decisive&&finishReplay(team,an[team]>=3))return
 if(match.force!==null)return
 match.roundEnd=Vt+2.25
 announce(ja[team]+' takes round '+match.round)
}
function resetRound(){
 const m=match
 m.round++;m.attack=1-m.attack;m.roundEnd=0;m.end=Vt+90;m.bomb=null;m.areas=[];m.drops=[];m.fx=[];m.nuke=null
 m.calls=[];m.lastElimination=null;replay=null
 for(const p of Ke){p.streak=0;p.tokens=[];p.beacon=null;cp(p,true)}
 clearProps();addProps();zn=2.4;er=90;historyFrames=[];qs=[]
}
function objectiveStep(dt){
 const m=match,alive=living(),z=m.zones,tick=Vt>=m.next
 if(m.nuke){if(Vt>=m.nuke.time){m.force=m.nuke.team;m.champ=m.nuke.by}return}
 if(tick)m.next=Vt+1
 if(modeIs(3,4,5,10,15)){
  if(modeIs(4,5)&&Vt>=m.nextRotate){
   const places=[[0,0],[-10,9],[10,-8],[-10,-11],[11,11]]
   const go=places[++m.rotation%5]
   m.zones=[makeZone(...go,z[0].label)];m.nextRotate+=30;announce('Objective moved');return
  }
  for(const site of z){
   const near=alive.filter(p=>Dt(site,p)<3.2)
   if(!near.length){if(modeIs(5,15))site.owner=-1}
   else if(near.every(p=>p.team===near[0].team)){
    const team=near[0].team
    if(site.team!==team){site.team=team;site.fill=0}
    site.fill=Math.min(1,site.fill+dt*(modeIs(5,15)?3:.44)*Math.sqrt(near.length))
    if(site.fill===1&&site.owner!==team){
     site.owner=team
     for(const p of near){p.points++;credit(p,125,'CAPTURE');if(own(p))note('Captures')}
     announce(ja[team]+' captured '+site.label)
    }
    if(tick&&site.owner===team)for(const p of near){
     p.points++;if((p.holdBonusAt||0)<=Vt){credit(p,15,'HOLD');p.holdBonusAt=Vt+2.95}
    }
   }else continue
   if(tick&&site.owner>=0)an[site.owner]++
  }
 }
 if(modeIs(6))for(const flag of m.flags){
  const carrier=Ke[flag.carrier]
  if(carrier){
   Object.assign(flag,coords(carrier))
   if(!carrier.hp)flag.carrier=-1
   else if(Dt(carrier,z[carrier.team])<2.4&&Dt(m.flags[carrier.team],z[carrier.team])<1){
    scores(carrier);credit(carrier,150,'FLAG CAPTURE');if(own(carrier))note('Captures');flag.carrier=-1;Object.assign(flag,coords(z[flag.team]));announce(carrier.name+' scored')
   }
  }else for(const p of alive)if(Dt(p,flag)<1.7){
   if(p.team===flag.team){
    if(Dt(flag,z[flag.team])>.25)credit(p,50,'FLAG RETURN')
    Object.assign(flag,coords(z[flag.team]))
   }
   else{flag.carrier=p.id;announce(p.name+' took the flag');break}
  }
 }
 if(modeIs(8)&&!m.bomb){
  let p=Ke[m.caseId]
  if(p&&!p.hp){m.casePos=coords(p);m.caseId=-1}
  if(m.caseId<0)m.caseId=alive.find(q=>Dt(q,m.casePos)<1.7)?.id??-1
 }
 if(modeIs(2,7,8)){
  for(const p of alive){
   const index=z.findIndex((site,i)=>!site.dead&&Dt(site,p)<2.65&&(m.bomb?m.bomb.team!==p.team&&m.bomb.zone===i:modeIs(8)?m.caseId===p.id&&i!==p.team:p.team===m.attack))
   p.action=index<0?'':m.bomb?'DISARM':'PLANT'
   if(index<0||p.human&&!p.use){p.holding=0;continue}
   p.holding+=dt/(m.bomb?3:2)
   if(p.holding>=1){
    p.points+=2;p.holding=0
    credit(p,m.bomb?150:100,m.bomb?'DISARM':'PLANT')
    if(m.bomb){
     m.bomb=null;announce('Site disarmed')
     if(modeIs(2))return roundWin(p.team)
     if(modeIs(8)){m.caseId=-1;m.casePos=spot(0,0)}
    }else{
     m.bomb={zone:index,team:p.team,time:Vt+25,by:p.id}
     announce('Site '+z[index].label+' armed')
    }
    for(const q of Ke)q.holding=0
    break
   }
  }
  if(m.bomb&&Vt>=m.bomb.time){
   const b=m.bomb;m.bomb=null
   z[b.zone].dead=true;visual(z[b.zone],5)
   credit(Ke[b.by],100,'SITE SECURED')
   if(modeIs(2))return roundWin(b.team)
   scores(Ke[b.by]);announce('Site secured')
  }
  if(modeIs(2)){
   const a=m.attack
   if(!alive.some(p=>p.team===1-a))return roundWin(a,true)
   if(!m.bomb&&(!alive.some(p=>p.team===a)||er<=0))return roundWin(1-a,!alive.some(p=>p.team===a))
  }
  if(!m.bomb&&er<=0&&modeIs(7))m.force=an[0]===2?0:1
 }
 if(modeIs(12,18)){
  const hunted=modeIs(12)?0:1
  if(!Ke.some(q=>q.team===hunted&&(q.hp>0||modeIs(12))))m.force=1-hunted
  else if(er<=0)m.force=hunted
  an[0]=Ke.filter(q=>q.team===0&&(q.hp>0||modeIs(12))).length;an[1]=Ke.filter(q=>q.team===1&&(q.hp>0||modeIs(12))).length
 }
 if(modeIs(19)){
  if(Dt(Ke[0],m.zones[m.gate])<2){
   m.gate++;scores(Ke[0]);xn('score',Ke[0])
   if(m.gate===z.length)m.force=0
  }else if(er<=0)m.force=1
 }
}
function step(dt){
 const m=match; if(advanceFinale())return true
 er=Math.max(0,m.end-Vt)
 if(m.roundEnd){
  if(Vt>=m.roundEnd)resetRound()
  return true
 }
 recordFrame();processEffects(dt);objectiveStep(dt)
 if(m.finale)return true
 if(m.nuke&&Vt>=m.nuke.time){m.force=m.nuke.team;m.champ=m.nuke.by}
 if(m.force!==null){
  if(modeIs(12,18)&&finishReplay(m.force,true))return true
  yp();return true
 }
 return !!m.roundEnd
}
function finished(){
 const m=match
 if(m.finale||m.nuke||m.roundEnd)return false
 if(individual()){
  const rank=Ke.slice().sort((a,b)=>b.kills-a.kills||a.deaths-b.deaths)
  const left=modeIs(14)?Ke.filter(q=>q.deaths<3):[]
  if(modeIs(14)&&left.length<=1||!modeIs(14)&&rank[0].kills>=Ie.target||er<=0){
   m.champ=left.length===1?left[0].id:rank[0].kills===rank[1].kills&&rank[0].deaths===rank[1].deaths?-1:rank[0].id
   return !(m.champ>=0&&er>0&&finishReplay(Ke[m.champ].team,true))
  }
  return false
 }
 if(modeIs(2,12,18,19))return false
 if(modeIs(0,16,17)&&an.some(score=>score>=Ie.target)&&finishReplay(winner(),true))return false
 return (!m.bomb&&er<=0)||an.some(score=>score>=Ie.target)
}
function winner(){
 if(individual())return match.champ<0?-1:match.champ===rt[0].id?rt[0].team:1-rt[0].team
 return match.force??(an[0]===an[1]?-1:an[0]>an[1]?0:1)
}
function displayScore(p,v){
 return individual()?(v===0?p.kills:Math.max(0,...Ke.filter(q=>q!==p).map(q=>q.kills))):an[v]
}
function limit(){
 if(modeIs(12,18))return 'SURVIVAL'
 if(modeIs(19))return match.gate+' / 10'
 if(modeIs(14))return '3 LIVES'
 return 'FIRST TO '+Ie.target
}
