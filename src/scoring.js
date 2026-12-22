// Team victory, career XP, objective totals and per-life score have different lifetimes.
const lockedClass=()=>modeIs(12,13,14,18,19)
const requirement=(p,id)=>streaks[id][0]-(has(p,9)?100:0)
function credit(p,amount,label,eligible=true){
 if(!p||!amount)return
 p.score+=amount
 p.scoreLabel=label+'   +'+amount
 p.scoreUntil=Vt+1.75
 if(!eligible||!p.hp||lockedClass())return
 p.runScore+=amount
 for(const id of p.load.streaks){
  if(p.earned.includes(id)||p.runScore<requirement(p,id))continue
  p.earned.push(id);p.tokens.push(id)
  useInfo(p,streaks[id][1]+' READY    ['+(p.load.streaks.indexOf(id)+3)+']',2.6)
  if(own(p))xn('ready',p,.7)
 }
}
function elimination(p,q,by,head,oneShot){
 const earned=by!=='support'
 if(p.hp>0&&earned){
  p.streak++;p.best=Math.max(p.streak,p.best)
  p.chain=Vt-p.lastChain<=3?p.chain+1:1;p.lastChain=Vt
 }
 const bonus=earned&&p.hp?Math.min(p.chain,4):1
 const combo=['','','DOUBLE KILL','TRIPLE KILL','QUAD KILL'][bonus]
 const labels=[combo,head?'HEADSHOT':'',oneShot?'ONE SHOT ONE KILL':''].filter(Boolean)
 credit(p,100+(head?25:0)+(oneShot?50:0)+[0,0,50,75,100][bonus],labels.join('  +  ')||(earned?'ELIMINATION':'SUPPORT KILL'),earned)
 p.victimId=q.id;p.victimUntil=Vt+2.25
 match.lastElimination={id:p.id,victim:q.id,time:Vt,team:p.team,weapon:p.kit}
 if(own(p)){
  for(const title of labels){
   const name=title.toLowerCase().replace(/^./,c=>c.toUpperCase())
   book.medals[name]=(book.medals[name]||0)+1;note('Medals')
  }
 }
}
function scoreEvent(p,q,kind){
 if(!q||!enemy(p,q)||!q.hp||q.safe>0)return
 const key=q.id+'-'+q.deaths
 if(p.tags.has(key))return
 p.tags.add(key)
 credit(p,25,kind)
}
function streakHUD(p,w,h){
 if(p.scoreUntil>Vt){
  const txt=p.scoreLabel
  const size=txt.length>40?14:17
  fe.save();fe.globalAlpha=Le((p.scoreUntil-Vt)*4)
  fe.font='bold '+size+'px Cond'
  const width=Math.min(w*.62,Math.max(144,fe.measureText(txt).width+28))
  mt((w-width)/2,h/2-102,width,27,panelInk,3)
  vt(txt,w/2,h/2-88,size,'#ffd381','center')
  fe.restore()
 }
 if(p.victimUntil>Vt&&Ke[p.victimId]){
  const q=Ke[p.victimId],x=w/2
  const y=h-78+Math.max(0,p.victimUntil-Vt-2.04)*61
  fe.save();fe.globalAlpha=Le((p.victimUntil-Vt)*5)
  drawBanner(q,x-146,y,292,59,'ELIMINATED')
  fe.restore()
 }
}
