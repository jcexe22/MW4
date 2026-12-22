// Host owns the vote, the starting line-up and the deadline. Local matches use
// the same flow with explicitly labelled bot slots. Messages stay in this room.
let queueState=null,queueClock=0,returnClock=0,matchRoster=[],remoteCard=null,rotation=0
const extraBots=['Piper','Juno','Otter','Nash','Vale','Ash','Reed','Drift','Sol','Wren','Sky','Finch']
const cleanCard=(v,name,bot=false)=>({
 name,bot,level:integer(v?.level,1,70,1),banner:integer(v?.banner,0,banners.length-1,0),
 title:integer(v?.title,0,titles.length-1,0),emblem:integer(v?.emblem,0,29,0)
})
const myCard=()=>cleanCard({...book,level:level()},account||'Player')
function botCard(id){
 const n=(id+rotation*3)%24
 return cleanCard({level:2+n*13%64,banner:(n*7+3)%banners.length,title:n*4%titles.length,emblem:n*5%29},[...gy,...extraBots][n],true)
}
function playerIdentity(p){
 if(p.human)return own(p)?myCard():cleanCard(remoteCard,partner||'Guest')
 return matchRoster[p.id]?.bot?matchRoster[p.id]:botCard(p.id)
}
function drawBanner(q,x,y,w,h,heading){
 const c=q.identity||playerIdentity(q),idx=c.banner
 const sky='#'+palette[idx+1].toString(16).padStart(6,'0')
 fe.save()
 fe.beginPath();fe.rect(x,y,w,h);fe.clip()
 mt(x,y,w,h,sky);_c(x+w*(.49+idx*.015),y+h*(.25+idx%5*.07),h*.32,'#ffe3a9')
 if(idx%3===1){
  fe.fillStyle='#263946';fe.beginPath();fe.moveTo(x,y+h)
  for(const [u,v] of [[0,.74],[.16,.4],[.26,.64],[.47,.09],[.65,.82],[.88,.29],[1,.79],[1,1]])fe.lineTo(x+w*u,y+h*v)
  fe.fill()
 }else for(let k=0;k<20;k++){
  const z=(10+Math.abs(Math.sin((idx+1)*k*7))*33)*h/78
  mt(x+k*w/19,y+h-z,w/19+1,z,'#16272d')
  mt(x+(k+.4)*w/19,y+h-z+5,3,2,'#ffd179')
 }
 const g=fe.createLinearGradient(x,0,x+w,0)
 g.addColorStop(0,'#06141ff7');g.addColorStop(.62,'#09192396');g.addColorStop(1,'#050d13bb')
 mt(x,y,w,h,g);mt(x,y,4,h,'#ffbd56')
 vt(heading,x+14,y+14,11,'#ffd58e','left',An)
 vt(c.name,x+14,y+39,24,'white')
 vt('LVL',x+w-34,y+15,10,'#e0ebec','center',An);vt(String(c.level),x+w-34,y+39,25,'#ffd58e','center',Vr)
 fe.restore()
}
function roomStatus(text,name=''){
 const log=J('roomLog'),entry=document.createElement('div')
 if(name){const b=document.createElement('b');b.textContent=name+'  ';entry.append(b)}
 else entry.className='roomEvent'
 entry.append(document.createTextNode(text));log.append(entry)
 while(log.childElementCount>32)log.firstElementChild.remove()
 log.scrollTop=log.scrollHeight
}
function closeQueue(){
 clearInterval(queueClock);clearTimeout(returnClock);queueState=null
 J('matchQueue').hidden=true;J('roomText').value=''
}
function queueLineup(mode,together){
 const size=({10:6,11:Math.min(3,setup.size),16:1,17:2,19:1})[mode]||setup.size
 const same=roomId&&together&&![1,13,14,16,19].includes(mode)
 const count=mode===19?1:2*Math.max(size,same?2:1)
 const cards=Array.from({length:count},(_,i)=>botCard(i))
 cards[0]=myCard()
 if(roomId)cards[same?2:1]=cleanCard(remoteCard,partner)
 return cards
}
function queueTally(){
 const q=queueState
 const votes=q.maps.map(()=>0)
 for(const vote of q.votes)if([0,1,2].includes(vote))votes[vote]++
 return votes
}
function renderRoster(){
 const q=queueState
 J('lineup').innerHTML=q.roster.map((v,j)=>v?'<div class="queueCard">'+card(v.banner,v.name,(v.bot?'BOT':v.name===(account||'Player')?'YOU':'PARTY')+'   /   '+titles[v.title],v.level,v.emblem)+'</div>':'<div class="queueVacant">Finding replacement…</div>').join('')
 J('inRoom').textContent=q.roster.filter(Boolean).length+' / '+q.roster.length
}
function renderVotes(){
 const q=queueState,tally=queueTally()
 for(let i=0;i<3;i++){
  const el=J('v'+i)
  el.setAttribute('aria-pressed',String(q.votes[_i==='join'?1:0]===i))
  el.querySelector('strong').textContent=tally[i]
 }
}
function queueStateMessage(){
 const q=queueState
 if(!q||_i!=='host')return
 send({type:'room',id:q.id,mode:q.mode,maps:q.maps,roster:q.roster,votes:q.votes,left:Math.max(0,q.deadline-performance.now()),again:q.again})
}
function showQueue(q){
 clearInterval(queueClock);clearTimeout(returnClock)
 queueState=q;xi('');Uc();J('home').hidden=true;J('matchQueue').hidden=false
 J('queueMode').textContent=modes[q.mode]
 J('queueLabel').textContent=(roomId?'PARTY':'LOCAL WITH BOTS')+(q.again?'   /   NEXT MATCH':'   /   MATCH LOBBY')
 J('queueStart').hidden=_i==='join'
 J('roomLog').replaceChildren()
 J('ballot').innerHTML=q.maps.map((id,i)=>'<button id="v'+i+'" data-vote="'+i+'">'+plan(id)+'<span>'+maps[id]+'</span><strong>0</strong></button>').join('')
 renderRoster();renderVotes()
 roomStatus(roomId?'Party chat with '+partner+'. Messages stay in this lobby.':'Local chat with bots. Vote or type a map name.')
 if(q.again&&q.left)roomStatus(q.left+' left the lobby.')
 queueClock=setInterval(queueTick,100);queueTick()
}
function queueTick(){
 const q=queueState
 if(!q)return
 const remaining=Math.max(0,q.deadline-performance.now())
 J('startsIn').textContent=remaining?Math.ceil(remaining/1000)+'s':_i==='join'?'Host…':'0s'
 J('queueProgress').style.width=Le(remaining/q.duration)*100+'%'
 if(_i==='join')return
 const elapsed=q.duration-remaining
 if(q.replacement&&elapsed>1500){
  q.roster[q.replacement.slot]=q.replacement.person
  roomStatus(q.replacement.person.name+' joined.','BOT');q.replacement=null
  renderRoster();queueStateMessage()
 }
 const players=q.roster.filter(c=>c?.bot)
 // Bot ballots are balanced. A real player's vote always breaks their tie.
 if(players.length>=3&&q.nextBot<3&&elapsed>1000+q.nextBot*1100){
  q.votes[2+q.nextBot]=q.nextBot;q.nextBot++
  renderVotes();queueStateMessage()
 }
 if(!remaining)startVoted()
}
function enterQueue(again=false){
 if(_i==='join'||looking||queueState)return
 if(_i&&book.mode===19)return us('Leave the party to run solo trials.')
 if(Je==='end')Tu(false)
 if(Je!=='menu')return
 refresh();const selected=book.map,duration=again?12000:7000
 const previous=matchRoster
 const roster=queueLineup(book.mode,setup.together)
 let replacement=null,left=''
 if(again){
  const slot=roster.findLastIndex(c=>c?.bot)
  if(slot>0){
   rotation++
   for(let j=1;j<roster.length;j++)if(previous.length===roster.length&&roster[j].bot&&previous[j]?.bot)roster[j]=previous[j]
   let person=botCard(slot)
   for(let j=0;j<24&&roster.some(c=>c.name===person.name);j++)person=botCard(slot+j+1)
   left=roster[slot].name;replacement={slot,person};roster[slot]=null
  }
 }
 const shift=1+rotation%8
 const options=[selected,(selected+shift)%20,(selected+shift+9)%20]
 const q={id:Date.now(),roster,mode:book.mode,maps:options,votes:[-1,-1],duration,deadline:performance.now()+duration,again,nextBot:0,left,replacement}
 showQueue(q);queueStateMessage()
}
function vote(i){
 if(!queueState||![0,1,2].includes(i))return
 queueState.votes[_i==='join'?1:0]=i;renderVotes()
 if(_i==='join')send({type:'vote',id:queueState.id,value:i})
 else queueStateMessage()
}
function startVoted(){
 const q=queueState
 if(!q||_i==='join')return
 if(q.replacement)q.roster[q.replacement.slot]=q.replacement.person
 const tally=queueTally(),chosen=q.maps[tally.indexOf(Math.max(...tally))]
 matchRoster=q.roster;queueStateMessage();closeQueue();launch(chosen)
}
function backToMenu(){
 if(!queueState)return
 if(_i==='host')send({type:'cancel',id:queueState.id})
 if(_i==='join'){send({type:'leave'});disconnect()}
 closeQueue();J('home').hidden=false;refresh()
}
function returnToRoom(){
 if(Je!=='end')return
 clearTimeout(returnClock)
 if(_i==='join'){Tu(false);return}
 enterQueue(true)
}
function endTimer(){
 clearTimeout(returnClock)
 if(_i!=='join')returnClock=setTimeout(returnToRoom,5200)
}
function lobbyMessage(m){
 if(m.type==='room'&&_i==='join'){
  if(!Number.isSafeInteger(m.id)||!Array.isArray(m.roster)||m.roster.length>12||m.roster.length<2||
    !Array.isArray(m.maps)||m.maps.length!==3||!m.maps.every(i=>Number.isInteger(i)&&i>=0&&i<20)||
    !Array.isArray(m.votes)||m.votes.length>5||!Number.isInteger(m.mode)||m.mode<0||m.mode>=19||!Number.isFinite(m.left))return
  const roster=m.roster.map((c,i)=>c?cleanCard(c,c.bot?String(c.name).replace(/[^a-z0-9]/gi,'').slice(0,16):i===0?partner:account,!!c.bot):null)
  const votes=m.votes.map(n=>integer(n,-1,2,-1))
  if(queueState?.id!==m.id){
   if(Je==='end')Tu(false)
   if(Je!=='menu')return
   showQueue({id:m.id,mode:m.mode,maps:m.maps,roster,votes,duration:m.again?12000:7000,deadline:performance.now()+Le(m.left,0,12000),again:m.again})
  }else{
   queueState.votes=votes;queueState.roster=roster;renderVotes();renderRoster()
  }
  matchRoster=roster
  return
 }
 if(!queueState||queueState.id!==m.id)return
 if(m.type==='chat'&&typeof m.text==='string')roomStatus(m.text.slice(0,120),partner)
 if(m.type==='cancel'&&_i==='join'){closeQueue();J('home').hidden=false;refresh()}
 if(m.type==='vote'&&_i==='host'&&[0,1,2].includes(m.value)){
  queueState.votes[1]=m.value;renderVotes();queueStateMessage()
 }
}
function mountLobby(){
 J('queueStart').onclick=startVoted;J('queueBack').onclick=backToMenu
 J('ballot').onclick=e=>{const b=e.target.closest('[data-vote]');if(b)vote(+b.dataset.vote)}
 J('roomSend').onsubmit=e=>{
  e.preventDefault()
  const text=J('roomText').value.trim().slice(0,120),q=queueState
  if(!text||!q)return
  J('roomText').value='';roomStatus(text,account||'Player')
  if(roomId){send({type:'chat',id:q.id,text});return}
  const pick=q.maps.findIndex(i=>text.toLowerCase().includes(maps[i].toLowerCase()))
  if(pick>=0)vote(pick)
  const bot=q.roster.find(c=>c?.bot)
  if(bot)setTimeout(()=>{
   if(queueState!==q)return
   roomStatus(pick>=0?'Vote in for '+maps[q.maps[pick]]+'.':/^(gg|wp)\b/i.test(text)?'Good game.':'Ready for '+modes[q.mode]+'.','BOT · '+bot.name)
  },500)
 }
 document.addEventListener('keydown',e=>{
  if(!queueState)return
  if(e.key==='Escape'){e.preventDefault();backToMenu()}
  e.stopImmediatePropagation()
 },true)
}
