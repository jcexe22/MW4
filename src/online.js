// Same-origin multiplayer. Static hosting and the standalone build use local saves and bot matches.
let account='',partner='',remoteKit=baseClass(1),looking=false
let service=false,statusInfo={},stream,roomId='',syncTimeout,offlineProfile,posted=Promise.resolve(),sequence=0,lastPacket=-1
let available=false,hasLoggedOut=false
let queuedInput=null
const edges=['inspect','knife','pickup','lethal','tactical','call0','call1','call2','bonus']
function clearEdges(cmd){for(const k of edges)cmd[k]=false}
async function api(action,body){
 const res=await fetch('./api/'+action,body?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),credentials:'same-origin'}:{cache:'no-store',credentials:'same-origin'})
 if(!res.headers.get('content-type')?.includes('application/json'))throw Error('Online server unavailable')
 const data=await res.json()
 if(!res.ok)throw Error(data.error||'Connection failed')
 return data
}
function persist(){
 if(!account)return
 return api('save',{book,profile:rn}).catch(()=>us('Online save failed. Session progress is still open.'))
}
function scheduleSync(){
 if(!account)return
 clearTimeout(syncTimeout);syncTimeout=setTimeout(persist,700)
 if(_i)shareClass()
}
function shareClass(){send({type:'loadout',cl:current(),card:myCard()})}
function send(msg){
 if(!roomId)return
 if(msg.type==='u'){
  if(queuedInput?.id===roomId&&queuedInput.matchId===msg.id){
   const old=queuedInput.input||{},next=msg.u
   for(const k of [...edges,'reload','jump','fire'])if(old[k])next[k]=true
   if(next.kit<0&&old.kit>=0)next.kit=old.kit
   queuedInput.input={...next}
   return
  }
  const pending=queuedInput={id:roomId,matchId:msg.id,input:{...msg.u}}
  // Only one input request may be in flight. Fold motion into the next
  // request without letting a newer position erase a pending button tap.
  const drain=async()=>{
   try{
    while(queuedInput===pending&&pending.input&&roomId===pending.id){
     const u=pending.input;pending.input=null
     const response=await fetch('./api/relay',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id:pending.id,msg:{type:'u',id:pending.matchId,u,seq:++sequence}})})
     if(!response.ok)break
    }
   }finally{if(queuedInput===pending)queuedInput=null}
  }
  drain().catch(()=>{});return
 }
 if(msg.type==='leave'){api('leave',{}).catch(()=>{});return}
 const id=roomId
 // One ordered stream per direction. Keep action edges even if a later movement packet is sent.
 msg.seq=++sequence
 const payload=JSON.stringify({id,msg})
 const deliver=async()=>{
  if(id!==roomId)return
  const response=await fetch('./api/relay',{method:'POST',headers:{'Content-Type':'application/json'},body:payload})
  if(!response.ok&&id===roomId)throw Error('Connection interrupted')
 }
 if(msg.type==='s'&&!msg.done)deliver().catch(()=>{})
 else posted=posted.then(deliver).catch(()=>us('Party message could not be delivered.'))
}
function world(){
 return {time:Vt,state:match,broken:breakables.map(b=>b.broken),kits:Ke.filter(p=>p.human).map(p=>[p.id,p.load])}
}
function applyWorld(snapshot){
 const before=match.round,previous=match.finale?.start
 match=snapshot.state;Vt=snapshot.time
 if(before!==match.round){clearProps();addProps();replay=null;historyFrames=[]}
 for(const [id,cl] of snapshot.kits)if(Ke[id]?.human)Ke[id].load=cleanClass(cl)
 for(let j=0;j<breakables.length;j++)if(snapshot.broken[j])removeProp(breakables[j])
 if(match.finale){
  if(match.finale.start!==previous)startWinningView(match.finale)
 }else recordFrame()
}
function validSnapshot(data){
 const obj=data.world?.state
 if(!obj||obj.mode!==match?.mode||obj.map!==match?.map||!Number.isFinite(data.world.time)||!Array.isArray(data.world.broken)||!Array.isArray(data.world.kits))return false
 if(!['zones','areas','drops','flags','fx','calls','double'].every(k=>Array.isArray(obj[k])&&obj[k].length<=160))return false
 if(!Array.isArray(data.aa)||data.aa.length!==Ke.length||!data.aa.every(a=>a.length===Va.length&&catalog[a[Va.indexOf('kit')]]&&a[Va.indexOf('slots')]?.every(id=>catalog[id])&&a[Va.indexOf('tokens')]?.every(id=>streaks[id])&&a.every(v=>typeof v==='string'?v.length<96:true)&&[0,1].includes(a[Va.indexOf('team')])&&[0,1].includes(a[Va.indexOf('slot')])&&Array.isArray(a[Va.indexOf('ammo')])&&a[Va.indexOf('ammo')].length===80))return false
 if(obj.finale&&(!Ke[obj.finale.id]||!Ke[obj.finale.victim]||!Number.isFinite(obj.finale.start)))return false
 if(obj.calls.some(c=>!c||!Ke[c.by]||!streaks[c.id])||obj.areas.some(a=>!a||!Ke[a.by]||a.robot&&!streaks[a.id]))return false
 if(obj.drops.some(d=>!d||(d.crate?(!Ke[d.by]||!streaks[d.reward]):!d.tag&&!catalog[d.kit])))return false
 if(!data.e.every(e=>Array.isArray(e)&&e.length===7&&e.slice(0,4).every(Number.isFinite)))return false
 return ['zones','areas','drops','flags','fx'].every(k=>obj[k].every(z=>z&&Number.isFinite(z.x)&&Number.isFinite(z.z)))
}
function receive(data){
 if(data.status){updateStatus(data.status);return}
 const msg=data.msg
 if(!roomId||data.id!==roomId||!msg)return
 if(msg.type==='loadout'){
  remoteKit=cleanClass(msg.cl);remoteCard=cleanCard(msg.card,partner)
  return
 }
 if(['chat','room','cancel','vote'].includes(msg.type)){lobbyMessage(msg);return}
 if(msg.type==='start'){closeQueue();lastPacket=-1;queuedInput=null}
 if(msg.type==='s'&&!validSnapshot(msg))return
 if(msg.type==='u'||msg.type==='s'){
  if(msg.seq<=lastPacket&&!msg.done)return
  lastPacket=Math.max(lastPacket,msg.seq)
 }
 Uy(msg)
}
function disconnect(){
 if(queueState){closeQueue();J('home').hidden=false}
 remoteCard=null
 queuedInput=null;roomId='';partner='';looking=false;_i='';Ie.mode='solo';sequence=0;lastPacket=-1
 remoteKit=baseClass(1)
}
function updateStatus(info){
 const oldRoom=roomId
 const pendingBefore=(statusInfo.pending?.length||0)+(statusInfo.invites?.length||0)
 statusInfo=info;looking=info.queued
 if(!info.room&&oldRoom){
  disconnect()
  if(Je!=='menu'&&Je!=='loading')Tu(false)
  us('Party closed')
 }
 if(info.room&&info.room.id!==oldRoom){
  if(queueState){closeQueue();J('home').hidden=false}
  if(Je!=='menu'&&Je!=='loading')Tu(false)
  partner=info.room.partner;roomId=info.room.id;_i=info.room.role;Ie.mode='lan'
  sequence=0;lastPacket=-1;looking=false
  shareClass();us('Party formed with '+partner)
  if(di==='desk'&&page==='social')ac()
 }else if(info.pending.length+info.invites.length>pendingBefore)us('New request in Friends')
 refresh()
 if(di==='desk'&&page==='social')social()
}
function enterAccount(data){
 if(!account)offlineProfile={book:structuredClone(book),profile:structuredClone(rn)}
 account=data.status.name
 book=cleanSave(data.save?.book||{})
 rn=JSON.parse(my)
 const stats=data.save?.profile||{}
 for(const k of Object.keys(rn))if(k!=='history')rn[k]=integer(stats[k],0,1e10)
 if(Array.isArray(stats.history))rn.history=stats.history.slice(0,12).map(h=>Object.fromEntries(['day','result','score','kills','deaths','xp'].map(k=>[k,escaped(h[k]??'').slice(0,30)])))
 updateStatus(data.status)
 stream?.close();stream=new EventSource('./api/events')
 hasLoggedOut=false;stream.onopen=()=>{available=true}
 stream.onmessage=e=>{try{receive(JSON.parse(e.data))}catch{us('Skipping invalid party update')}}
 stream.onerror=()=>{if(hasLoggedOut)return;available=false;if(roomId){disconnect();if(Je!=='menu')Tu(false)}us('Reconnecting to Yardline…')}
}
async function connect(){
 if(!document.querySelector('meta[name=yardline-server]'))return
 try{
  const data=await api('status')
  if(data.service!=='yardline')return
  service=true
  if(data.status&&['loading','menu'].includes(Je))enterAccount(data)
  if(page==='social'&&di==='desk')social()
 }catch{}
}
const netButton=(action,label,user='',gold=false)=>'<button data-online="'+action+'" data-user="'+escaped(user)+'" class="'+(gold?'gold':'')+'">'+label+'</button>'
function social(){
 J('desk').dataset.screen='social'
 page='social'
 const s=statusInfo,old=J('friendName')?.value||'',typing=document.activeElement===J('friendName')
 let html='<div class="tag"><b></b> YARDLINE   /   PARTY</div><h2>Friends</h2>'
 if(!service)html+='<p>This copy supports local matches against bots. Open the game on a running Yardline server to sign in, add friends by username and join a queue.</p><button class="gold" data-back>Back to lobby</button>'
 else if(!account)html+='<p>Use a game name with 3–16 letters, numbers or underscores. No email required. Choose a unique password of at least 10 characters. Accounts and guest saves are separate.</p><form id="loginForm"><div class="fields"><label>Game name<input id="loginName" autocomplete="username" maxlength="16" spellcheck="false"></label><label>Password<input id="loginPassword" type="password" autocomplete="current-password" maxlength="100"></label></div><div class="inline">'+netButton('login','Sign in','',true)+netButton('register','Create account')+'</div></form>'
 else{
  html+='<div class="inline">'+card()+netButton('logout','Sign out')+'</div><p>'+(partner?'Party with '+escaped(partner):looking?'Searching for '+modes[book.mode]+'…':'Queue for '+modes[book.mode]+' or invite a friend. Your host can select teams in Match setup.')+'</p>'
  html+=partner||looking?netButton('leave',partner?'Leave party':'Cancel queue'):netButton('queue','Find match','',true)
  html+='<h3>Add by username</h3><div class="inline"><input id="friendName" maxlength="16" aria-label="Username" value="'+escaped(old)+'" placeholder="Exact game name">'+netButton('request','Send request')+'</div>'
  const row=(v,actions)=>'<div class="inline"><b>'+escaped(v)+'</b>'+actions.map(([k,label])=>netButton(k,label,v)).join('')+'</div>'
  for(const v of s.invites)html+=row(v,[['join','Join party'],['decline','Decline']])
  for(const v of s.pending)html+=row(v,[['accept','Accept'],['remove','Decline'],['block','Block']])
  for(const v of s.outgoing)html+=row(v,[['remove','Cancel request']])
  html+='<h3>Friends   /   '+s.friends.length+'</h3>'
  for(const f of s.friends)html+=row(f.name,[...(f.online?[['invite','Invite']]:[]),['remove','Remove'],['block','Block'],['report','Report and block']])
  if(partner)html+=row(partner,[['block','Block'],['report','Report and block']])
  if(s.blocked.length)html+='<h3>Blocked</h3>'
  for(const v of s.blocked)html+=row(v,[['unblock','Unblock']])
 }
 J('pages').innerHTML=html;xi('desk')
 if(typing)J('friendName')?.focus()
 if(J('loginForm'))J('loginForm').onsubmit=e=>e.preventDefault()
}
async function onlineAction(action,user){
 try{
  if(action==='register'||action==='login'){
   const data=await api(action,{user:J('loginName').value.trim(),password:J('loginPassword').value})
   enterAccount(data);social();return
  }
  if(action==='logout'){
   clearTimeout(syncTimeout);await persist();hasLoggedOut=true;stream?.close();await api(action,{})
   account='';available=false;disconnect();statusInfo={}
   if(offlineProfile){book=offlineProfile.book;rn=offlineProfile.profile;offlineProfile=null}
   refresh();social();return
  }
  if(action==='request')user=J('friendName').value.trim()
  if(action==='queue'&&!available)throw Error('Connecting. Try again in a moment.')
  if(action==='queue'&&book.mode===19)throw Error('Parkour Trials is a solo event. Select a multiplayer mode.')
  const data=await api(action,{user,mode:book.mode})
  if(action==='request'&&J('friendName'))J('friendName').value=''
  if(data.status)updateStatus(data.status)
  if(action==='invite')us('Invitation sent')
  if(action==='report')us('Report recorded. Player blocked.')
 }catch(e){us(e.message)}
}
