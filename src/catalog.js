// Shared game data. All balance numbers are abstract Yardline arcade units.
const words=s=>s.split('|')
const groups=words("Assault Rifles|Submachine Guns|Light Machine Guns|Sniper Rifles|Handguns|Machine Pistols|Shotguns|Launchers")
const names=[
 "M4A1|FAMAS|SCAR-H|TAR-21|FAL|M16A4|ACR|F2000|AK-47|G36C",
 "MP5K|UMP45|Vector|P90|Mini-Uzi|MP5|AK-74u|Skorpion|PP-90M1|MP7",
 "L86 LSW|RPD|MG4|AUG HBAR|M240|M249 SAW|M60E4|PKP Pecheneg|MK46|RPK",
 "Intervention|Barrett .50cal|WA2000|M21 EBR|Dragunov|M40A3|R700|L118A|MSR|RSASS",
 "USP .45|.44 Magnum|M9|Desert Eagle|M1911|P99|Five-seveN|MP412|Glock 17|Sig P226",
 "PP2000|G18|M93 Raffica|TMP|FMG9|MP9|Skorpion Vz. 61|MAC-10|Beretta 92FS Auto|Micro-Uzi",
 "SPAS-12|AA-12|Striker|Ranger|M1014|Model 1887|W1200|USAS-12|KSG-12|Remington 870",
 "AT4-HS|Thumper|Stinger|Javelin|RPG-7|SMAW|XM25|M320 GLM|Carl Gustaf|M202 FLASH"
].flatMap(words)
const defaults=jt.slice()
const catalog=names.map((name,id)=>{
 const type=Math.floor(id/10),rig=[0,1,0,2,1,1,0,0][type],d=defaults[rig]
 const k=id%10, delta=[0,-1,2,1,-2,0,1,-1,2,-2][k]
 return {...d,id,name,rig,type,kind:['AR','SMG','LMG','Sniper','Pistol','Auto','Shotgun','Heavy'][type],
  rate:[d.rate,d.rate,.118,d.rate,.2,.076,.49,.86][type]*(1+delta*.04),
  mag:Math.max(1,[d.mag,d.mag,60,d.mag,12,18,7,2][type]+(type<6?delta:0)),
  dmg:[d.dmg,d.dmg,31,d.dmg,34,17,67,74][type]+delta,
  refill:[d.refill,d.refill,2.6,d.refill,1.12,1.34,1.95,2.22][type],
  spread:type===6?.041:d.spread*(1+delta*.04)}
})
const maps=words('Pier 09|Blackwater|Terminal 04|Foundry|Overpass|Coldfront|Dustbowl|Metro|Skyline|Dry Dock|Old Town|Depot|Refinery|Substation|Crossroads|Harbor|Ironworks|Summit|Downtown|Junction')
const modes=words('Team Deathmatch|Free-for-All|Search & Destroy|Domination|Headquarters|Hardpoint|Capture the Flag|Demolition|Sabotage|Kill Confirmed|Ground War|Team Tactical|Infected|Gun Game|One in the Chamber|King of the Hill|1v1 Arena|2v2 Arena|Prop Hunt|Parkour Trials')
const briefs=words('First team to the score limit wins.|Everyone competes individually. Highest elimination count wins.|Attackers hold E at A or B. Defenders hold E to disarm. One life per round, first to three.|Stand in A, B or C to capture. Owned zones score every few seconds.|Secure the active HQ and hold it until it relocates.|Own the moving hill. Only an uncontested team scores.|Touch the other flag and bring it back to your base.|Attackers hold E at both sites. Defenders hold E to disarm. Respawns enabled.|Take the centre case and hold E at the opposing base. Guard the timer.|Collect orange tags to score and blue tags to deny.|Six per side compete over three control points.|Small squads race to confirm tags.|Runners survive until time runs out. Tagged players join the infected.|Advance through ten weapons with eliminations. Everyone competes individually.|One round. Eliminations return one round. Three lives, last player wins.|Stay inside the central hill to score.|One opponent. No backup.|Two players per side. Work together.|Hunters track moving crates. Surviving props win when time runs out.|Sprint through the numbered gates in order. Finish before time runs out.')
const perks=[
 ['Sleight of Hand','Reload faster. Pro improves the aim transition.'],['Scavenger','Collect supply from dropped kits.'],['Ghost','Hide from radar scans.'],['Marathon','Build sprint speed sooner.'],['Flak Jacket','Take less area damage.'],['Bling','Choose a second primary attachment.'],['One Man Army','Press B once per life to rotate your class.'],['Blind Eye','Automated support ignores you.'],
 ['Stopping Power','Adds a small hit bonus.'],['Hardline','Earn each selected streak one point earlier.'],['Quickdraw','Aim faster.'],['Assassin','Hide from scans and electronic marking.'],['Danger Close','Increases arcade area effects.'],['Overkill','Equip two different primaries.'],['Juggernaut','Higher maximum health.'],['Toughness','Less camera flinch.'],['Fast Hands','Swap slots and use equipment faster.'],
 ['Ninja','Quiet footsteps.'],['Commando','Longer knife reach.'],['Steady Aim','Reduce unaimed spread.'],['SitRep','See nearby enemy devices.'],['Engineer','Convert enemy supplies on pickup.'],['Tactical Mask','Shorter disorientation.'],['Dexterity','Recover from sprint sooner.'],['Last Stand','One short sidearm chance on defeat.']
]
const tiers=[[0,8],[8,17],[17,25]]
const streaks=[
 [3,'UAV','Radar sweeps'],[3,'RC-XD','Remote scout burst'],[4,'Counter-UAV','Blocks opposing radar'],[4,'Care Package','One supply drop'],[5,'Predator Missile','Target marker burst'],[5,'Sentry Gun','Automated guard'],[5,'Napalm Strike','Temporary hazard zone'],[7,'Harrier Strike','Strike and patrol'],[7,'Valkyrie Rockets','Two marker bursts'],[7,'Attack Dogs','Pursuit wave'],[8,'Blackbird','Advanced team scan'],[8,'Emergency Airdrop','Four supply drops'],[9,'Pave Low','Heavy patrol'],[9,'Stealth Bomber','Delayed strip strike'],[9,'Strafe Run','Five passes'],[9,'Reaper','Five timed bursts'],[10,'Rolling Thunder','Wide travelling wave'],[11,'AC-130','Heavy support'],[11,'Chopper Gunner','Rapid support'],[11,'Gunship','Aerial patrol'],[15,'EMP','60 seconds of disruption'],[15,'Juggernaut','Armour and a heavy kit'],[17,'Osprey Gunner','Resupply and patrol'],[25,'M.O.A.B.','Team clear and double XP'],[25,'Tactical Nuke','Countdown to victory']
]
const items=[words('Frag|Semtex|Throwing Knife|Impact Grenade|C4|Claymore|Molotov|Thermite|Proximity Mine|Cluster Grenade'),words('Flashbang|Stun Grenade|Smoke Grenade|Decoy|EMP Grenade|Gas Grenade|Signal Flare|Tactical Insertion|Field Supply|Sensor Grenade')]
const attachments=words('Factory|Red Dot|Reflex|Scope|Aperture|Extended Mag|Fast Mag|Grip|Stock|Suppressor|Tape|Long Sight|Sling|Cheek Pad|Rubber Pad|Sight Hood|Steel Trim|Wood Trim|Canvas Wrap|Black Trim')
const camos=words('Factory|Woodland|Desert|Urban|Arctic|Olive Drab|Sandstone|Three Colour Desert|Chocolate Chip|Khaki|Charcoal|Digital Woodland|Digital Desert|Digital Urban|Tiger Stripe|Red Tiger|Blue Tiger|Flecktarn|Brushstroke|Splinter|DPM|Gold|Silver|Bronze|Polished Steel|Black Steel|Classic Heritage|Veteran|Prestige|Royal|Mastery')
const skins=words('Dockworker|Engineer|Foreman|Mechanic|Technician|Nomad|Runner|Navigator|Courier|Scout|Alpine|Tundra|Outback|Frontier|Coastline|Monarch|Legacy|Eclipse|Vanguard|Veteran')
const emblems=words('Iron Wolf|Black Raven|Red Lion|Compass|Anchor|Mountain|Crown|Shield|Star|Lightning|Golden Eagle|Silver Falcon|Arctic Fox|Thunderbolt|Phoenix|Dragon|Viper|Night Owl|Polar Bear|Black Panther|Royal Crown|Diamond Crest|Platinum Star|Eternal Flame|Obsidian Wolf|Golden Laurel|Imperial Crest|Infinity|Champion|Legend')
const banners=words('Midnight City|Northern Lights|Industrial Dawn|Golden Horizon|Frozen Frontier|Blackwater Sunset|Crimson Skyline|Ocean Storm|Desert Mirage|Iron District|Rainfall|Silent Mountains|Steel Horizon|Royal Heritage|Endless Road')
const titles=words('The Veteran|The Specialist|The Collector|The Champion|The Pioneer|The Original|The Legend|The Underdog|The Marathoner|The Perfectionist|The Master|The Rival|The Elite|The Unstoppable|The Prestige')
const ranks=words('Recruit|Iron|Bronze|Silver|Gold|Platinum|Diamond|Obsidian|Royal|Legendary|Master Prestige')
const integer=(v,lo,hi,def=lo)=>Number.isInteger(+v)&&+v>=lo&&+v<=hi?+v:def
const baseClass=i=>({name:'Custom '+String(i+1).padStart(2,'0'),primary:[0,15,30,20,8,4,17,25,39,6][i],secondary:40+i*3,gear:[0,0],perks:[7,15,17],streaks:[0,3,24],camo:[0,0],parts:[0,0,0],skin:i})
function cleanClass(raw,i=0){
 const d=baseClass(i),a=raw||{},pair=(key,k,max)=>integer(a[key]?.[k],0,max)
 d.name=String(a.name||d.name).replace(/[^a-z0-9 ._-]/gi,'').slice(0,16)||d.name
 d.primary=integer(a.primary,0,39,d.primary)
 d.perks=tiers.map(([lo,hi],n)=>integer(a.perks?.[n],lo,hi-1,d.perks[n]))
 d.secondary=integer(a.secondary,d.perks[1]===13?0:40,79,d.secondary)
 if(d.secondary===d.primary)d.secondary=40
 d.parts=[pair('parts',0,19),d.perks[0]===5?pair('parts',1,19):0,pair('parts',2,19)]
 if(d.parts[1]===d.parts[0])d.parts[1]=0
 d.gear=[0,1].map(j=>pair('gear',j,9))
 d.camo=[0,1].map(j=>pair('camo',j,30))
 d.streaks=Array.from(new Set([...(Array.isArray(a.streaks)?a.streaks.filter(x=>Number.isInteger(x)&&streaks[x]):[]),0,3,24])).slice(0,3).sort((x,y)=>x-y)
 d.skin=integer(a.skin,0,19,i)
 return d
}
const saveKey='yardline.hd.mw4.v1'
const readJSON=key=>{try{return JSON.parse(localStorage.getItem(key))||{}}catch{return {}}}
function cleanSave(x={}){
 const z={classes:Array.from({length:10},(_,i)=>cleanClass(x.classes?.[i],i)),active:integer(x.active,0,9),map:integer(x.map,0,19),mode:integer(x.mode,0,19),
   title:integer(x.title,0,14),banner:integer(x.banner,0,14,2),emblem:integer(x.emblem,0,29,4),prestige:integer(x.prestige,0,10),offset:integer(x.offset,0,1e9),
   medals:{},pro:Array.from({length:25},(_,i)=>integer(x.pro?.[i],0,1e7)),minutes:[3,5,8,10].includes(x.minutes)?x.minutes:5,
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
const has=(p,id)=>!!p?.load?.perks.includes(id)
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
 for(const id of p.load.perks)book.pro[id]+=p.kills+(p.points||0)
 note('map'+match.map);note('mode'+match.mode)
 for(const row of challenges())if(row.value>=row.goal&&!book.counts[row.id]){book.counts[row.id]=1;xp+=row.xp}
 for(const key in book.days)if(key.slice(0,10)<new Date(Date.now()-8*86400000).toISOString().slice(0,10))delete book.days[key]
 save()
 return xp+50*(p.points||0)+40*(p.assists||0)+(match.double[p.team]?p.kills*100:0)
}
