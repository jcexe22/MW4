// Shared game data. All balance numbers are abstract Yardline arcade units.
const words=s=>s.split('|')
const groups={0:'Assault Rifles',1:'Submachine Guns',2:'Light Machine Guns',3:'Sniper Rifles',4:'Handguns',6:'Shotguns',7:'Launchers'}
const names=Object.fromEntries(weaponIds.map(id=>[id,profiles[id][0]]))
const defaults=jt.slice()
const catalog=Object.create(null)
for(const id of weaponIds){
 const type=Math.floor(id/10),rig=[0,1,0,2,1,1,0,0][type],d=defaults[rig]
 const [name,mag,dmg,ms,refill,punch,bloom,shade,form,range,mobility,cycle,splash=0]=profiles[id]
 const rate=ms/1000,pause=cycle==='3-burst'?.29:0
 const [returnSpeed,raise,settle,bloomStep,twist]=handling[id]
 const [samples=1,radius=0]=patterns[id]||[]
 const aim=type===3?.0007:bloom*.00025
 catalog[id]={...d,id,name,rig,type,kind:['AR','SMG','LMG','Sniper','Pistol','','Shotgun','Heavy'][type],
  rate,mag,dmg,refill,spread:bloom/1000,aim,pitch:punch/1000,coat:parseInt(shade,16),form,
  cycle,pause,range,mobility,splash,returnSpeed,raise,settle,bloomStep,twist,samples,radius,
  tone:[0,15,30,40].includes(id)?1:[.99,1.08,.85,.93,1.11,1.21,.79,.7][type]+(form-4)*.034}
}
// Scores share the same underlying tuning as combat and show equipped modifiers.
function ratings(gun,c,k){
 const parts=k?[c.parts[2]]:c.parts.slice(0,2)
 const spread=gun.spread*(parts.includes(7)?.88:1)*(parts.includes(10)?.94:1)
 const kick=gun.pitch*(parts.includes(14)||parts.includes(13)?.76:1)
 const interval=gun.rate+(gun.pause? (gun.pause-gun.rate)/3:0)
 return [100-1800*spread,gun.dmg/1.2,gun.range*1.9,6.5/interval,gun.mobility*86*(c.perks.includes(25)?1.045:1),100-2000*kick].map(n=>Le(Math.round(n),1,100))
}
const maps=words('Pier 09|Blackwater|Terminal 04|Foundry|Overpass|Coldfront|Dustbowl|Metro|Skyline|Dry Dock|Old Town|Depot|Refinery|Substation|Crossroads|Harbor|Ironworks|Summit|Downtown|Junction')
const modes=words('Team Deathmatch|Free-for-All|Search & Destroy|Domination|Headquarters|Hardpoint|Capture the Flag|Demolition|Sabotage|Kill Confirmed|Ground War|Team Tactical|Infected|Gun Game|One in the Chamber|King of the Hill|1v1 Arena|2v2 Arena|Prop Hunt|Parkour Trials')
const briefs=words('First team to the score limit wins.|Everyone competes individually. Highest elimination count wins.|Attackers hold E at A or B. Defenders hold E to disarm. One life per round, first to three.|Stand in A, B or C to capture. Owned zones score every few seconds.|Secure the active HQ and hold it until it relocates.|Own the moving hill. Only an uncontested team scores.|Touch the other flag and bring it back to your base.|Attackers hold E at both sites. Defenders hold E to disarm. Respawns enabled.|Take the centre case and hold E at the opposing base. Guard the timer.|Collect orange tags to score and blue tags to deny.|Six per side compete over three control points.|Small squads race to confirm tags.|Runners survive until time runs out. Tagged players join the infected.|Advance through ten weapons with eliminations. Everyone competes individually.|One round. Eliminations return one round. Three lives, last player wins.|Stay inside the central hill to score.|One opponent. No backup.|Two players per side. Work together.|Hunters track moving crates. Surviving props win when time runs out.|Sprint through the numbered gates in order. Finish before time runs out.')
// Keep the IDs of surviving rewards to migrate existing class and career records.
const perks={
 3:['Marathon','Reach a full sprint and recover from it faster.'],
 5:['Bling','Equip two different primary attachments.'],
 9:['Hardline','Reduce each scorestreak threshold by 100 points.'],
 25:['Lightweight','Move 4.5% faster while carrying equipment.'],
 20:['Awareness','Reveal moving enemies within 10 on radar and mark nearby devices.'],
 22:['Resilience','Take 35% less area damage. Flash, stun and disruption last half as long.']
}
const tiers=[[3,5],[9,25],[20,22]]
const streaks={
 0:[300,'UAV','Shows opponents on your radar for up to 30s. Can be shot down.'],
 3:[400,'Care Package','Claim the marked crate with E. Use a bonus call with T.'],
 2:[500,'Counter-UAV','Blocks enemy radar for up to 24s. Can be shot down.'],
 5:[600,'Sentry Gun','Places a destructible guard ahead for up to 24s.'],
 7:[700,'Attack Helicopter','A helicopter patrols for up to 20s. Can be shot down.'],
 12:[1000,'Pave Low','Armoured air patrol for up to 26s. Can be shot down.'],
 24:[2500,'Tactical Nuke','Ends the match in your favour after a five-second countdown.']
}
const orderRewards=(a,b)=>streaks[a][0]-streaks[b][0]
const rewardIds=Object.keys(streaks).map(Number).sort(orderRewards)
const items=[words('Frag|Semtex|Throwing Knife|Impact Grenade|C4|Claymore|Molotov|Thermite|Proximity Mine|Cluster Grenade'),words('Flashbang|Stun Grenade|Smoke Grenade|Decoy|EMP Grenade|Gas Grenade|Signal Flare|Tactical Insertion|Field Supply|Sensor Grenade')]
const attachments=words('Factory|Red Dot|Reflex|Scope|Aperture|Extended Mag|Fast Mag|Grip|Stock|Suppressor|Tape|Long Sight|Sling|Cheek Pad|Rubber Pad|Sight Hood|Steel Trim|Wood Trim|Canvas Wrap|Black Trim')
const camos=words('Factory|Woodland|Desert|Urban|Arctic|Olive Drab|Sandstone|Three Colour Desert|Chocolate Chip|Khaki|Charcoal|Digital Woodland|Digital Desert|Digital Urban|Tiger Stripe|Red Tiger|Blue Tiger|Flecktarn|Brushstroke|Splinter|DPM|Gold|Silver|Bronze|Polished Steel|Black Steel|Classic Heritage|Veteran|Prestige|Royal|Mastery')
const skins=words('Dockworker|Engineer|Foreman|Mechanic|Technician|Nomad|Runner|Navigator|Courier|Scout|Alpine|Tundra|Outback|Frontier|Coastline|Monarch|Legacy|Eclipse|Vanguard|Veteran')
const emblems=words('Iron Wolf|Black Raven|Red Lion|Compass|Anchor|Mountain|Crown|Shield|Star|Lightning|Golden Eagle|Silver Falcon|Arctic Fox|Thunderbolt|Phoenix|Dragon|Viper|Night Owl|Polar Bear|Black Panther|Royal Crown|Diamond Crest|Platinum Star|Eternal Flame|Obsidian Wolf|Golden Laurel|Imperial Crest|Infinity|Champion|Legend')
const banners=words('Midnight City|Northern Lights|Industrial Dawn|Golden Horizon|Frozen Frontier|Blackwater Sunset|Crimson Skyline|Ocean Storm|Desert Mirage|Iron District|Rainfall|Silent Mountains|Steel Horizon|Royal Heritage|Endless Road')
const titles=words('The Veteran|The Specialist|The Collector|The Champion|The Pioneer|The Original|The Legend|The Underdog|The Marathoner|The Perfectionist|The Master|The Rival|The Elite|The Unstoppable|The Prestige')
const ranks=words('Recruit|Iron|Bronze|Silver|Gold|Platinum|Diamond|Obsidian|Royal|Legendary|Master Prestige')
const integer=(v,lo,hi,def=lo)=>Number.isInteger(+v)&&+v>=lo&&+v<=hi?+v:def
const baseClass=i=>({name:'Custom '+String(i+1).padStart(2,'0'),primary:[0,15,30,20,8,5,13,25,31,11][i],secondary:[40,42,60,49,74,64,71,61,70,40][i],gear:[0,0],perks:[3,25,20],streaks:[0,3,7],camo:[0,0],parts:[0,0,0],skin:i})
function migrateSlot(raw,slot,fallback){
 if(!Number.isInteger(raw)||raw<0||raw>79||slotFor(raw)!==slot)return fallback
 if(catalog[raw])return raw
 const group=Math.floor(raw/10)
 return weaponIds.find(id=>Math.floor(id/10)===group)??40
}
function cleanClass(raw,i=0){
 const d=baseClass(i),a=raw||{},pair=(key,k,max)=>integer(a[key]?.[k],0,max)
 d.name=String(a.name||d.name).replace(/[^a-z0-9 ._-]/gi,'').slice(0,16)||d.name
 d.primary=migrateSlot(a.primary,0,d.primary)
 d.secondary=migrateSlot(a.secondary,1,d.secondary)
 d.perks=tiers.map((ids,n)=>ids.includes(a.perks?.[n])?a.perks[n]:d.perks[n])
 d.parts=[pair('parts',0,19),d.perks[0]===5?pair('parts',1,19):0,pair('parts',2,19)]
 if(d.parts[1]===d.parts[0])d.parts[1]=0
 d.gear=[0,1].map(j=>pair('gear',j,9))
 d.camo=[0,1].map(j=>pair('camo',j,30))
 d.streaks=Array.from(new Set([...(Array.isArray(a.streaks)?a.streaks.filter(x=>Number.isInteger(x)&&streaks[x]):[]),...d.streaks])).slice(0,3).sort(orderRewards)
 d.skin=integer(a.skin,0,19,i)
 return d
}
const saveKey='yardline.hd.mw4.v1'
const readJSON=key=>{try{return JSON.parse(localStorage.getItem(key))||{}}catch{return {}}}
function cleanSave(x={}){
 const z={classes:Array.from({length:10},(_,i)=>cleanClass(x.classes?.[i],i)),active:integer(x.active,0,9),map:integer(x.map,0,19),mode:integer(x.mode,0,19),
   title:integer(x.title,0,14),banner:integer(x.banner,0,14,2),emblem:integer(x.emblem,0,29,4),prestige:integer(x.prestige,0,10),offset:integer(x.offset,0,1e9),
   medals:{},pro:Array.from({length:26},(_,i)=>integer(x.pro?.[i],0,1e7)),minutes:[3,5,8,10].includes(x.minutes)?x.minutes:5,
   totals:{},counts:{},days:{},bind:{},autoHop:x.autoHop!==false,announce:!!x.announce,subtitles:x.subtitles!==false}
 for(const k of ['totals','counts','days','medals'])for(const [n,v] of Object.entries(x[k]||{}))if(/^[a-z0-9.-]{1,40}$/i.test(n)&&Number.isFinite(v))z[k][n]=v
 for(const [k,v]of Object.entries(x.bind||{}))if(/^(Key[A-Z]|Digit[1-9]|Space|ShiftLeft|ControlLeft)$/.test(k)&&/^Key[A-Z]$/.test(v))z.bind[k]=v
 return z
}
let book=cleanSave(readJSON(saveKey))
const level=()=>Math.min(70,1+Math.floor(Math.max(0,rn.xp-book.offset)/1000))
const slots=()=>Math.min(10,5+Math.floor((level()-1)/10)+book.prestige)
const current=()=>book.classes[Math.min(book.active,slots()-1)]
function save(){if(account){scheduleSync();return}try{localStorage.setItem(saveKey,JSON.stringify(book))}catch{Mu=false}scheduleSync()}
const pick=(set,i)=>set[i%set.length]
const escaped=t=>String(t).replace(/[<>"'&]/g,c=>'&#'+c.charCodeAt(0)+';')
const has=(p,id)=>!!p?.load?.perks.includes(id)&&!modeIs(12,13,14,18,19)
const pro=(p,id)=>has(p,id)&&p.mastered?.includes(id)
const part=(p,id)=>p.slot?p.load?.parts[2]===id:p.load?.parts[0]===id||p.load?.parts[1]===id
const scoreDays=()=>new Date().toISOString().slice(0,10)
function note(k,count=1){book.totals[k]=(book.totals[k]||0)+count;const tag=scoreDays()+'.'+k;book.days[tag]=(book.days[tag]||0)+count}
const objectives=words('Matches|Wins|Eliminations|Headshots|Assists|Objectives|Streaks|Pickups|Slides|Jumps|Knife|Equipment|Distance|Shots|Hits|Reloads|Captures|Inspections|Swaps|Medals')
const goals=[1,1,3,1,1,1,1,1,3,3,1,1,50,25,5,2,1,1,2,2]
function challenges(){
 let rows=[]
 for(let i=0;i<20;i++)for(let j=0;j<5;j++)rows.push({id:'c'+i+'-'+j,key:objectives[i],name:objectives[i]+' '+['I','II','III','IV','V'][j],goal:goals[i]*[1,5,15,40,100][j],xp:100*(j+1),value:book.totals[objectives[i]]||0})
 const now=Math.floor(Date.now()/86400000)
 for(let n of [1,7]){
  const period=Math.floor(now/n)*n
  for(let i=0;i<3;i++){
   const idx=(period+7*i+n)%20,key=objectives[idx];let value=0
   for(let d=period;d<=now;d++)value+=book.days[new Date(d*86400000).toISOString().slice(0,10)+'.'+key]||0
   rows.push({id:'t'+period+'-'+n+'-'+i,key,name:(n===1?'Daily':'Weekly')+' · '+key,goal:goals[idx]*(n===1?2:10),xp:n===1?200:750,value})
  }
 }
 return rows
}
function award(p,won){
 let xp=0
 note('Matches');if(won)note('Wins')
 note('Eliminations',p.kills);note('Headshots',p.headshots);note('Hits',p.hits);note('Shots',p.shots)
 note('Distance',Math.round(p.travel||0));note('Assists',p.assists||0);note('Objectives',p.points||0)
 for(const id of p.load.perks)if(has(p,id))book.pro[id]+=p.kills+(p.points||0)
 note('map'+match.map);note('mode'+match.mode)
 for(const row of challenges())if(row.value>=row.goal&&!book.counts[row.id]){book.counts[row.id]=1;xp+=row.xp}
 for(const key in book.days)if(key.slice(0,10)<new Date(Date.now()-8*86400000).toISOString().slice(0,10))delete book.days[key]
 save()
 return xp+50*(p.points||0)+40*(p.assists||0)+(match.double[p.team]?p.kills*100:0)
}
