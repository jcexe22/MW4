const glyphs=[
'M1 19H11L16 16H42V13H53V16H62V12H66V16H95V19H116V17H120V23H95V26H69L66 31L69 41L58 43L54 29H41L36 40L28 38L31 28H22L15 31L1 34Z',
'M4 18H25V14H49V10H55V16H74V13H81V18H90V21H106V24H90V28H74L77 43H68L64 28H47L42 41L34 39L37 28H23L5 34Z',
'M0 18H23L28 14H38V8H65V15H86V18H112V15H118V23H97L105 38H102L90 24H68V38H48V28H40L35 40H27L30 28H18L1 33Z',
'M0 20H25L31 15H43V11H34V6H65L71 4V13L65 11H56V15H78V20H110V17H119V24H79L95 40H90L70 25H55V34H45V26H36L30 39L24 35L25 27H15L0 33Z',
'M33 11H76V8H80V11H89V22H77L70 26H58L55 41H37L42 22H33Z',
'M24 10H79V14H87V20H81V25H66V36H58V25H50L47 42H32L37 23H24Z',
'M0 19H28L36 15H110V13H115V20H89V25H76V28H41L37 32L32 28H20L1 37Z',
'M0 10H9V13H36V10H58V6H71V14H104V11H118V29H101V26H77L72 37H66L63 26H40L35 38H29V26H10V29H0Z']
const silhouette=id=>'<svg class="gun" viewBox="0 0 120 46" aria-hidden="true"><path d="'+glyphs[catalog[id].type]+'"/></svg>'
const symbols=words('M6 5L15 10H25L34 5L30 25L20 35L10 25ZM12 16L17 23L12 21ZM28 16L23 23L28 21Z|M1 8L16 15L22 10L32 12L27 16L38 17L24 24L15 34L17 23L7 18Z|M20 3L36 14L31 30L20 37L9 30L4 14ZM12 12L14 25L20 31L26 25L28 12L20 17Z|M20 2L24 16L37 20L24 24L20 38L16 24L3 20L16 16Z|M17 4H23V13H30V17H23V29L30 24L27 21H37L34 32L32 29L20 37L8 29L6 32L3 21H13L10 24L17 29V17H10V13H17Z|M2 32L16 7L24 20L29 13L39 32ZM10 27L16 17L22 27Z|M4 9L14 18L20 5L26 18L36 9L31 29H9ZM9 31H31V35H9Z|M4 7L20 3L36 7L34 25L20 37L6 25ZM13 12L15 22L20 28L25 22L27 12Z|M20 1L25 14L39 15L28 24L32 38L20 30L8 38L12 24L1 15L15 14Z|M20 3H32L22 16H33L11 38L17 23H7Z')
function crest(i){
 const color=['#ffda8e','#cee7f4','#ffd1b2','#e7f2ce'][i%4]
 return '<svg viewBox="0 0 50 50" class="crest" aria-hidden="true"><path stroke="'+color+'" fill="#0b1b22" d="'+['M25 1L46 9V32L25 49L4 32V9Z','M25 1L49 25L25 49L1 25Z','M25 2A23 23 0 1 1 24.9 2Z'][Math.floor(i/10)]+'"/><path transform="translate(5,5) scale(.88) translate(3,3)" fill-rule="evenodd" stroke="none" fill="'+color+'" d="'+symbols[i%10]+'"/></svg>'
}
function card(idx=book.banner,name=account||'Guest',title=titles[book.title],rank=level(),emblem=book.emblem){
 const sky='#'+palette[idx+1].toString(16).padStart(6,'0')
 let art=''
 for(let i=0;i<20;i++){
  const h=10+Math.abs(Math.sin((idx+1)*i*7))*33
  art+='<path fill="#16272d" d="M'+(i*16)+' 79v-'+h+'h17v'+h+'"/><path stroke="#ffd179" stroke-width="2" d="M'+(i*16+6)+' '+(84-h)+'h4"/>'
 }
 if(idx%3===1)art='<path fill="#354855" d="M0 64L50 30L79 52L147 5L219 67L274 21L320 62V90H0Z"/><path fill="#1c292e" d="M0 42L46 51L89 39L156 65L238 29L320 65V90H0Z"/>'
 return '<span class="callsign"><svg class="scene" viewBox="0 0 300 78" preserveAspectRatio="none"><rect width="300" height="78" fill="'+sky+'"/><circle cx="'+(142+idx*7)+'" cy="'+(20+idx%5*6)+'" r="23" fill="#ffe3a9"/>'+art+'</svg>'+crest(emblem)+'<span><b>'+escaped(name)+'</b><small>'+escaped(title)+'</small></span><span class="lvl">'+su(rank)+'</span></span>'
}
function plan(id){
 const shapes=layouts[id].length?layouts[id]:['c-6,8','c6,8','p1,14','w11,1','h-13,12','p-10,2']
 let result='<svg class="plan" viewBox="-28 -20 56 40"><g transform="rotate(90)"><rect x="-18" y="-25" width="36" height="50" stroke="#a0c5d1" fill="#243943" stroke-width=".38"/><path d="M-18 0H18 M0 -25V25" stroke="#9cb5c0" stroke-dasharray="1 1" stroke-width=".23"/>'
 for(let sign of [-1,1])for(const shape of shapes){
  const [x,z]=shape.slice(1).split(',').map(a=>+a*sign)
  const [w,d]=({h:[6,5],w:[5,1],l:[7,3],c:[3,7],g:[5,1],t:[4,4]})[shape[0]]||[2,2]
  result+='<rect x="'+(x-w/2)+'" y="'+(z-d/2)+'" width="'+w+'" height="'+d+'" rx=".45" fill="'+(sign===1?'#ffcc7c':'#c6e2ec')+'"/>'
 }
 return result+'</g></svg>'
}
let page='',editKey='',viewClass=0
let setup={size:integer(Ie.size,1,6,4),level:integer(Ie.level,0,2,1),target:[10,20,30,50,75].includes(Ie.target)?Ie.target:30,together:false}
function refresh(){
 book.active=Math.min(book.active,slots()-1)
 const cl=current()
 if(Je==='menu'||Je==='loading'){Ie={...setup,mode:_i?'lan':'solo',kit:cl.primary}}
 const id=book.mode,size=({10:6,11:Math.min(3,setup.size),16:1,17:2,19:1})[id]||setup.size
 J('identity').innerHTML=card()
 J('networkName').textContent='Friends'
 J('modeChoice').textContent=modes[id];J('mapChoice').textContent=maps[book.map]
 if(Cn&&Je==='menu')for(const id of [cl.primary,cl.secondary])sheet(id)
 J('roomTag').innerHTML='<b></b> '+(_i?'PARTY   /   '+escaped(partner):looking?'FINDING A MATCH':'LOCAL   /   VS BOTS')
 J('play').disabled=!!(_i==='join'||looking)
 J('play').firstElementChild.textContent=_i==='join'?'Waiting for host':looking?'In queue':'Play'
 J('matchInfo').textContent=id===19?'Solo   ·   90 seconds':(size+'v'+size+'   ·   '+['Rookie','Regular','Veteran'][setup.level]+'   ·   '+(id===2?'Best of 5':id===18?'100 sec':book.minutes+' min'))
 for(const k of ['size','level','target'])J(k).value=setup[k]
 J('size').disabled=[10,16,17,19].includes(id)
 J('minutes').value=book.minutes;J('minutes').disabled=[2,18,19].includes(id)
 J('target').disabled=[2,6,7,8,12,13,14,18,19].includes(id)
 J('sideField').hidden=_i!=='host';J('side').value=+setup.together
 J('modeRules').textContent=briefs[id]
 for(const b of pc('#setup [data-view=map],#setup [data-view=mode],#setup [data-view=rules]'))b.disabled=_i==='join'||looking
}
function launch(chosen=book.map){
 if(_i==='join'||looking)return
 if(_i&&book.mode===19)return us('Leave the party to run solo trials.')
 refresh()
 closeQueue();fu({...Ie,map:chosen,rule:book.mode,minutes:book.minutes})
}
const select=(label,key,options,value,from=0)=>'<label>'+label+'<select data-field="'+key+'">'+options.map((name,i)=>'<option value="'+(i+from)+'"'+(i+from===value?' selected':'')+'>'+escaped(name)+'</option>').join('')+'</select></label>'
const viewButton=(view,text,active=false)=>'<button data-view="'+view+'" class="'+(active?'active':'')+'">'+text+'</button>'
const headings={mode:'Game mode',map:'Select map',class:'Loadouts',perks:'Perks',streaks:'Scorestreaks',card:'Callsign',tasks:'Challenges',social:'Friends',bind:'Controls',stats:'Service record'}
const shortcut=(key,label)=>'<button data-view="'+key+'">'+label+'</button>'
function weaponField(c,k){
 const key=k?'secondary':'primary',id=c[key]
 let options=''
 for(const t of (k?[4,6,7]:[0,1,2,3])){
  options+='<optgroup label="'+groups[t]+'">'
  for(const i of weaponIds)if(catalog[i].type===t)options+='<option value="'+i+'"'+(id===i?' selected':'')+'>'+names[i]+'</option>'
  options+='</optgroup>'
 }
 const gun=catalog[id],extra=c.parts[k*2]===5||!k&&c.parts[1]===5
 const stats=ratings(gun,c,k)
 const detail=gun.cycle+'  ·  '+(gun.mag+(extra?Math.ceil(gun.mag*.3):0))+' rounds  ·  '+(gun.refill/(c.parts[k*2]===6||!k&&c.parts[1]===6?1.5:1)).toFixed(2)+'s reload'
 const finish=c.camo[k]
 return `<article class="weapon">
  <div class="wpheading"><span><b>${k+1}</b> ${k?'Secondary':'Primary'}</span><small>${groups[gun.type]}</small></div>
  <select aria-label="${k?'Secondary':'Primary'} weapon" data-field="${key}">${options}</select>
  <div class="studio" role="img" aria-label="${names[id]}">
   <div class="kit-profile"><img src="${J('kit-profiles').src}" alt="" style="left:-${(id%8)*100}%;top:-${Math.floor(id/8)*100}%"></div>
   <canvas width="896" height="504" data-sheet="${id}" data-finish="${finish}" aria-hidden="true"></canvas>
  </div>
  <div class="handling">${detail}</div>
  <div class="specs" aria-label="Arcade ratings out of 100">${stats.map((stat,j)=>'<span>'+statLabels[j]+'<b>'+stat+'</b><i style="width:'+stat+'%"></i></span>').join('')}</div>
  <div class="fields">${select('Attachment','parts.'+(k*2),attachments,c.parts[k*2])}${select('Camo','camo.'+k,camos,finish)}</div>
  ${!k&&c.perks[0]===5?select('Bling slot','parts.1',attachments,c.parts[1]):''}
 </article>`
}
function classEditor(c){
 let tabs=''
 for(let i=0;i<slots();i++)tabs+='<button data-class="'+i+'" aria-pressed="'+(i===book.active)+'" class="'+(i===book.active?'active':'')+'">'+escaped(book.classes[i].name)+'</button>'
 return `<div class="classbar">${tabs}</div>
 <div class="locker">
  <div class="arsenal">${weaponField(c,0)}${weaponField(c,1)}</div>
  <aside class="kitsetup">
   <div class="fields"><label>Class name<input maxlength="16" id="rename" value="${escaped(c.name)}"></label>${select('Operator','skin',skins,c.skin)}</div>
   <div class="fields">${select('Lethal   /   '+keyName('G'),'gear.0',items[0],c.gear[0])}${select('Tactical   /   '+keyName('X'),'gear.1',items[1],c.gear[1])}</div>
   <div class="knife"><span>Melee</span><strong>${keyName('V')} &nbsp; Knife</strong></div>
   <button class="kitlist" data-view="perks"><b>Perks <span>›</span></b>${c.perks.map((id,j)=>'<span><i class="tone'+j+'">'+(j+1)+'</i>'+perks[id][0]+(book.pro[id]>=50?' ★':'')+'</span>').join('')}</button>
   <button class="kitlist" data-view="streaks"><b>Scorestreaks <span>›</span></b>${c.streaks.map((id,j)=>'<span><i>'+(j+3)+'</i>'+streaks[id][1]+'<small>'+(streaks[id][0]-(c.perks.includes(9)?100:0))+' pts</small></span>').join('')}</button>
  </aside>
 </div>
 <p class="lockernote">${Je==='pause'?'Changes apply on respawn. ':'Changes save automatically. '}Ratings are out of 100. Bling adds a second primary attachment.</p>`
}
function choices(c,streak){
 let html=streak?'<p>Choose three rewards. Earn points in one life from eliminations, assists, enemy tags and objectives. Press 3, 4 or 5 when ready. Earned calls survive respawn.</p>':'<p>Choose one perk in each tier. Equipped perks are automatic. Earn a star at 50 eliminations or objective points.</p>'
 const list=streak?streaks:perks
 let selected=c.streaks
 if(streak)html+='<div class="classbar">'+selected.map((v,k)=>'<button data-replace="'+k+'" class="'+(k===viewClass?'active':'')+'">'+(k+3)+'   /   '+streaks[v][1]+'</button>').join('')+'</div>'
 for(const [j,ids] of (streak?[rewardIds]:tiers).entries()){
  html+=(streak?'':'<h3>'+['01   /   Fieldcraft','02   /   Support','03   /   Survival'][j]+'</h3>')+'<div class="pagegrid">'
  for(const i of ids){
   const active=(streak?selected:c.perks).includes(i)
   html+='<button class="'+(active?'active':'')+'" data-'+(streak?'reward':'perk')+'="'+i+'"><b>'+(streak?(list[i][0]-(c.perks[1]===9?100:0))+' PTS  /  '+list[i][1]:list[i][0]+(book.pro[i]>=50?'   ★':''))+'</b><small>'+(streak?list[i][2]:list[i][1]+'  ·  '+Math.min(50,book.pro[i])+'/50')+'</small></button>'
  }
  html+='</div>'
 }
 return html
}
function career(){
 J('records').insertAdjacentHTML('afterbegin','<div class="inline">'+card()+viewButton('card','Edit callsign')+'</div><div class="two">'+shortcut('tasks','Challenges')+shortcut('stats','Service record')+'</div><p>Prestige '+book.prestige+' / 10   ·   '+ranks[book.prestige]+'   ·   '+slots()+' class slots</p>')
 if(level()===70&&book.prestige<10)J('records').insertAdjacentHTML('beforeend','<button id="prestige">Prestige and restart at level 1</button>')
}
function summary(){
 endTimer()
 const p=rt[0]
 J('summary').insertAdjacentHTML('afterbegin','<p>'+maps[match.map]+'   /   '+modes[match.mode]+'   ·   '+p.score+' score   ·   '+p.assists+' assists   ·   '+p.points+' objective points</p>')
 if(individual()||modeIs(19)){
  const top=J('summary').querySelector('.flex')
  top.firstElementChild.textContent=modeIs(19)?match.gate+' gates':p.kills+' eliminations'
  top.lastElementChild.textContent=modeIs(19)?Math.floor(Vt)+'s':'Best run '+p.best
 }
}
const keyList={KeyW:'Forward',KeyS:'Back',KeyA:'Left',KeyD:'Right',KeyR:'Reload',KeyF:'Inspect',KeyQ:'Switch',KeyC:'Crouch / slide',KeyE:'Interact',KeyV:'Knife',KeyG:'Lethal',KeyX:'Tactical',KeyT:'Bonus call'}
const binding=code=>Object.keys(keyList).find(k=>(book.bind[k]||k)===code)||code
function panel(name,stay=false){
 const c=current(),target=J('pages'),scroll=stay?J('desk').scrollTop:0
 page=name;J('desk').dataset.screen=name
 if(name==='rules'){refresh();xi('setupOptions');return}
 if(name==='social'){social();return}
 let html=''
 if(name==='mode')html='<div class="pagegrid">'+modes.map((v,i)=>'<button data-rule="'+i+'" class="'+(i===book.mode?'active':'')+'"><b>'+v+'</b><small>'+briefs[i]+'</small></button>').join('')+'</div>'
 if(name==='map')html='<div class="atlas">'+maps.map((v,i)=>'<button data-arena="'+i+'" class="'+(i===book.map?'active':'')+'"><small>'+su(i+1)+'</small>'+plan(i)+'<span>'+v+'</span></button>').join('')+'</div>'
 if(name==='class')html=classEditor(c)
 if(name==='streaks'||name==='perks')html=choices(c,name==='streaks')
 if(name==='card')html='<div class="inline">'+card()+'</div>'+select('Title','title',titles,book.title)+'<h3>Emblems</h3><div class="calls">'+emblems.map((v,i)=>'<button data-emblem="'+i+'" class="'+(i===book.emblem?'active':'')+'">'+crest(i)+v+'</button>').join('')+'</div><h3>Calling cards</h3><div class="cards">'+banners.map((v,i)=>'<button data-banner="'+i+'" class="'+(i===book.banner?'active':'')+'">'+card(i,v,'Series '+su(i+1))+'</button>').join('')+'</div>'
 if(name==='tasks'){
  const rows=challenges()
  for(const [title,group]of [['Rotating',rows.slice(100)],['Career',rows.slice(0,100)]]){
   html+='<h3>'+title+'</h3><div class="grid3">'+group.map(q=>'<div class="stat">'+q.name+'<div class="bar"><div style="width:'+Math.min(100,100*q.value/q.goal)+'%"></div></div><small>'+Math.min(q.goal,q.value)+' / '+q.goal+'   ·   '+(book.counts[q.id]?'Complete':'+'+q.xp+' XP')+'</small></div>').join('')+'</div>'
  }
 }
 if(name==='stats')for(const [key,list] of [['Medals',Object.entries(book.medals)],['Modes',modes.map((v,i)=>[v,book.totals['mode'+i]])],['Maps',maps.map((v,i)=>[v,book.totals['map'+i]])],['Equipment',[...weaponIds.map(i=>[names[i],book.totals['gun'+i]]),['Knife',book.totals.Knife]]]]){
  html+='<h3>'+key+'</h3><div class="grid3">'+(list.length?list.map(([k,v])=>'<div class="stat">'+escaped(k)+'<b>'+(v||0)+'</b></div>').join(''):'<p>No medals yet.</p>')+'</div>'
 }
 if(name==='bind')html='<p>Choose an action, then press a letter. Existing keys swap places.</p><div class="pagegrid">'+Object.entries(keyList).map(([k,v])=>'<button data-bind="'+k+'"><b>'+v+'   /   '+(editKey===k?'Press a letter':(book.bind[k]||k).slice(3))+'</b></button>').join('')+'</div>'
 target.innerHTML='<div class="tag"><b></b> YARDLINE   /   '+(name==='class'||name==='perks'||name==='streaks'?escaped(c.name):'MULTIPLAYER')+'</div><h2>'+headings[name]+'</h2>'+html+'<div id="desknav">'+(['perks','streaks'].includes(name)?shortcut('class','Back to class'):'')+'<button class="gold" data-back>Done</button></div>'
 if(['class','perks','streaks'].includes(name)){
  const links=[['class','Loadouts'],['perks','Perks'],['streaks','Scorestreaks']]
  target.querySelector('h2').outerHTML='<nav class="kitnav" aria-label="Customisation">'+links.map(([id,title])=>viewButton(id,title,id===name)).join('')+'</nav>'
 }
 if(name==='class')displayKits()
 xi('desk');J('desk').scrollTop=scroll
}
function updated(reopen=true){
 book.classes[book.active]=cleanClass(current(),book.active)
 save();refresh()
 if(reopen)panel(page,true)
 if(Je==='menu')ds()
}
function mount(){
 mountLobby()

 J('controlList').innerHTML=bu([['Action','Keyboard','Controller'],['Move / look','WASD / mouse','Sticks'],['Fire / aim','Left / right click','RT / LT'],['Run / slide','Shift / C','LS / B'],['Jump','Space','A'],['Reload','R','X'],['Switch','1, 2 or Q','Y'],['Inspect','F','D-pad up'],['Knife','V','RS'],['Lethal / tactical','G / X','RB / LB'],['Interact / pickup','E','D-pad down'],['Scorestreaks','3, 4, 5','D-pad L, R, View'],['Bonus call','T','Keyboard'],['Scoreboard','Tab','View'],['Pause','Esc','Start']])
 J('extraOptions').innerHTML=[['autoHop','Bunny hopping'],['announce','Spoken callouts'],['subtitles','Match announcements']].map(([k,v])=>'<label class="set">'+v+'<input type="checkbox" data-pref="'+k+'" '+(book[k]?'checked':'')+'></label>').join('')
 document.addEventListener('keydown',e=>{
  if(!di&&Je==='menu'&&e.code==='Enter'&&!e.repeat&&document.activeElement===document.body){e.preventDefault();J('play').click();return}
  if(!editKey||di!=='desk'||page!=='bind')return
  if(/^Key[A-Z]$/.test(e.code)){
   const prev=binding(e.code)
   if(keyList[prev])book.bind[prev]=book.bind[editKey]||editKey
   book.bind[editKey]=e.code;editKey='';updated()
  }else editKey=''
 },true)
 document.addEventListener('change',e=>{
  const el=e.target,c=current(),data=el.dataset
  if(['size','target','level'].includes(el.id)){setup[el.id]=+el.value;refresh();eo();return}
  if(el.id==='minutes'){book.minutes=+el.value;save();refresh();return}
  if(el.id==='side'){setup.together=!!+el.value;return}
  if(el.id==='rename'){c.name=el.value;updated(false);el.value=current().name;const tab=document.querySelector('.classbar button.active');if(tab)tab.textContent=el.value;return}
  if(data.pref){book[data.pref]=el.checked;save();return}
  if(data.field){
   const [key,index]=data.field.split('.')
   if(key==='title')book.title=+el.value
   else if(index!=null)c[key][+index]=+el.value
   else c[key]=+el.value
   updated()
  }
 })
 document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return
  const d=b.dataset,c=current()
  if(d.view){viewClass=0;editKey='';panel(d.view);return}
  if('back'in d){ac();refresh();return}
  if('class'in d){book.active=+d.class;updated();return}
  if('rule'in d||'arena'in d){
   if('rule'in d)book.mode=+d.rule;else book.map=+d.arena
   updated(false);ac();return
  }
  if('bind'in d){editKey=d.bind;panel(page,true);return}
  if('emblem'in d){book.emblem=+d.emblem;updated();return}
  if('banner'in d){book.banner=+d.banner;updated();return}
  if('perk'in d){const n=+d.perk;c.perks[tiers.findIndex(ids=>ids.includes(n))]=n
   if(n===5&&!c.parts[1])c.parts[1]=c.parts[0]===5?7:5
   if(n===3)c.parts[1]=0
   updated();return}
  if('replace'in d){viewClass=+d.replace;panel(page,true);return}
  if('reward'in d){
   const id=+d.reward
   if(c.streaks.includes(id))viewClass=c.streaks.indexOf(id)
   else{c.streaks[viewClass]=id;c.streaks.sort(orderRewards);viewClass=(c.streaks.indexOf(id)+1)%3}
   updated();return
  }
  if(b.id==='prestige'&&level()===70&&book.prestige<10){
   if(!b.dataset.yes){b.dataset.yes='1';b.textContent='Confirm new prestige';return}
   book.prestige++;book.offset=rn.xp;updated(false);_p()
  }
  if(d.online){e.preventDefault();onlineAction(d.online,d.user)}
 })
 connect()
}
