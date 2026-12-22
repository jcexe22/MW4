// Optional same-origin service for the Yardline browser client. Node 24+, no dependencies.
import http from 'node:http'
import {DatabaseSync} from 'node:sqlite'
import {randomBytes,createHash,scrypt,timingSafeEqual} from 'node:crypto'
import {promisify} from 'node:util'
import fs from 'node:fs'
import path from 'node:path'
import {fileURLToPath} from 'node:url'
const root=fileURLToPath(new URL('.',import.meta.url)),derive=promisify(scrypt)
const secure=process.env.HTTPS==='1',port=Number(process.env.PORT??8080)
const db=new DatabaseSync(process.env.YARD_DB||path.join(root,'yardline.sqlite'))
db.exec(`PRAGMA journal_mode=WAL;
CREATE TABLE IF NOT EXISTS players(name TEXT PRIMARY KEY, salt TEXT NOT NULL, pass BLOB NOT NULL, save TEXT);
CREATE TABLE IF NOT EXISTS sessions(token TEXT PRIMARY KEY, name TEXT, expiry INTEGER);
CREATE TABLE IF NOT EXISTS contacts(src TEXT,dst TEXT,kind TEXT, PRIMARY KEY(src,dst));
CREATE TABLE IF NOT EXISTS reports(src TEXT,dst TEXT,stamp INTEGER, PRIMARY KEY(src,dst));
`)
const get=(sql,...params)=>db.prepare(sql).get(...params)
const run=(sql,...params)=>db.prepare(sql).run(...params)
const all=(sql,...params)=>db.prepare(sql).all(...params)
const hex=()=>randomBytes(32).toString('hex')
const digest=t=>createHash('sha256').update(t).digest('hex')
const ttl=86400*14,streams=new Map(),rooms=new Map(),queue=new Map(),invites=new Map(),limits=new Map()
const blocked=(a,b)=>get("select 1 from contacts where ((src=? and dst=?) or (src=? and dst=?)) and kind='block'",a,b,b,a)
const online=n=>streams.has(n)
function emit(n,data){
 const stream=streams.get(n)
 if(!stream||stream.res.destroyed)return
 if(stream.res.writableLength>262144){stream.res.destroy();return}
 stream.res.write('data: '+JSON.stringify(data)+'\n\n')
}
function status(name){
 const room=rooms.get(name)
 const rel=all('select src,dst,kind from contacts where src=? or dst=?',name,name)
 return {name,queued:queue.has(name),room:room?{partner:room.partner,role:room.role,id:room.id}:null,
  friends:rel.filter(r=>r.src===name&&r.kind==='friend').map(r=>({name:r.dst,online:online(r.dst)})),
  blocked:rel.filter(r=>r.src===name&&r.kind==='block').map(r=>r.dst),
  pending:rel.filter(r=>r.dst===name&&r.kind==='request').map(r=>r.src),
  outgoing:rel.filter(r=>r.src===name&&r.kind==='request').map(r=>r.dst),
  invites:[...invites.values()].filter(v=>v.to===name&&v.exp>Date.now()&&online(v.from)).map(v=>v.from)}
}
function notify(n){if(online(n))emit(n,{status:status(n)})}
function announce(n){for(const f of all("select dst from contacts where src=? and kind='friend'",n))notify(f.dst)}
// Frames already in transit can arrive just after the other player leaves.
const departed=new Map()
function leave(name){
 queue.delete(name)
 const affected=[]
 for(const [id,v]of invites)if(v.to===name||v.from===name){invites.delete(id);affected.push(v.to)}
 const room=rooms.get(name)
 if(room){
  for(const user of [name,room.partner])departed.set(user,{id:room.id,role:rooms.get(user)?.role,until:Date.now()+2500})
  rooms.delete(name);rooms.delete(room.partner);affected.push(room.partner)}
 for(const n of new Set(affected))if(n!==name)notify(n)
}
function pair(a,b){
 if(a===b||!online(a)||!online(b)||rooms.has(a)||rooms.has(b)||blocked(a,b))return false
 leave(a);leave(b)
 const id=hex()
 rooms.set(a,{partner:b,role:'host',id});rooms.set(b,{partner:a,role:'join',id})
 notify(a);notify(b);return true
}
function rate(key,max,period){
 const t=Date.now()
 let count=limits.get(key)
 if(!count||count.end<t){count={end:t+period,n:0};limits.set(key,count)}
 return ++count.n<=max
}
setInterval(()=>{
 const now=Date.now()
 for(const [k,v]of departed)if(v.until<now)departed.delete(k)
 for(const [k,v]of limits)if(v.end<now)limits.delete(k)
 for(const [k,v]of invites)if(v.exp<now){invites.delete(k);notify(v.to)}
 for(const [n,c]of streams)if(now>c.expiry)c.res.end();else c.res.write(': keepalive\n\n')
 run('delete from sessions where expiry<?',now)
},15000).unref()
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css','.ttf':'font/ttf','.jpeg':'image/jpeg','.webp':'image/webp','.png':'image/png','.txt':'text/plain'}
const nameOf=x=>typeof x==='string'&&/^[a-zA-Z0-9_]{3,16}$/.test(x)?x.toLowerCase():null
function transportValid(data,role){
 if(!data||typeof data!=='object')return false
 if(data.type==='loadout')return data.cl&&typeof data.cl==='object'
 if(data.type==='chat')return Number.isSafeInteger(data.id)&&typeof data.text==='string'&&data.text.length<=120
 if(data.type==='vote')return role==='join'&&Number.isSafeInteger(data.id)&&[0,1,2].includes(data.value)
 if(data.type==='cancel')return role==='host'&&Number.isSafeInteger(data.id)
 if(data.type==='room')return role==='host'&&Number.isSafeInteger(data.id)&&Array.isArray(data.roster)&&data.roster.length<=12&&Array.isArray(data.maps)&&data.maps.length===3
 if(role==='join')return data.type==='u'&&!!data.u&&[data.u.x,data.u.z,data.u.yaw,data.u.pitch].every(Number.isFinite)
 if(data.type==='start')return data.opts&&Number.isInteger(data.opts.rule)&&data.opts.rule>=0&&data.opts.rule<19&&Number.isInteger(data.opts.map)&&data.opts.map>=0&&data.opts.map<20
 if(data.type!=='s')return false
 return Array.isArray(data.aa)&&data.aa.length<=12&&data.aa.every(a=>Array.isArray(a)&&a.length<=84)&&Array.isArray(data.score)&&data.score.length===2&&data.score.every(Number.isFinite)&&Array.isArray(data.f)&&Array.isArray(data.e)&&!!data.world
}
const server=http.createServer(async(req,res)=>{
 const url=(req.url||'').split('?')[0]
 res.setHeader('X-Content-Type-Options','nosniff')
 res.setHeader('Referrer-Policy','no-referrer')
 res.setHeader('X-Frame-Options','DENY')
 res.setHeader('Cross-Origin-Resource-Policy','same-origin')
 const reply=(code,obj)=>{res.writeHead(code,{'Content-Type':'application/json','Cache-Control':'no-store'});res.end(JSON.stringify(obj))}
 const fail=(error,code=400)=>reply(code,{error})
 try{
  if(!url.startsWith('/api/')){
   const name=url==='/'?'index.html':url.slice(1)
   if(req.method!=='GET'||(!['index.html','front.css','game.js','NOTICES.txt'].includes(name)&&!/^assets\/[\w-]+\.(jpeg|png|ttf|webp)$/.test(name)))return fail('Missing',404)
   const file=path.join(root,name)
   if(!fs.existsSync(file))return fail('Missing',404)
   res.writeHead(200,{'Content-Type':mime[path.extname(name)],'Cache-Control':name.startsWith('assets/')?'public, max-age=3600':'no-cache'})
   if(name==='index.html')return res.end(fs.readFileSync(file,'utf8').replace('<head>','<head><meta name="yardline-server" content="1">'))
   fs.createReadStream(file).pipe(res);return
  }
  if(req.headers.origin&&req.headers.origin!==(process.env.PUBLIC_ORIGIN||((secure?'https':'http')+'://'+req.headers.host)))return fail('Origin mismatch',403)
  if(req.headers['sec-fetch-site']==='cross-site')return fail('Origin mismatch',403)
  const action=url.slice(5),cookie=req.headers.cookie?.match(/(?:^|;\s*)yl=([a-f0-9]{64})(?:;|$)/)?.[1]
  const session=cookie&&get('select name,expiry from sessions where token=? and expiry>?',digest(cookie),Date.now())
  let me=session?.name
  if(action==='status'&&req.method==='GET'){
   if(!me)return reply(200,{service:'yardline'})
   const save=get('select save from players where name=?',me).save
   return reply(200,{service:'yardline',status:status(me),save:save&&JSON.parse(save)})
  }
  if(action==='events'&&req.method==='GET'&&me){
   const previous=streams.get(me)
   res.writeHead(200,{'Content-Type':'text/event-stream','Cache-Control':'no-store','X-Accel-Buffering':'no'})
   streams.set(me,{res,expiry:session.expiry})
   previous?.res.end()
   res.on('close',()=>{if(streams.get(me)?.res===res){streams.delete(me);leave(me);announce(me)}})
   notify(me);announce(me);return
  }
  if(req.method!=='POST'||req.headers['content-type']!=='application/json')return fail('JSON required',415)
  if(!me&&!['login','register'].includes(action))return fail('Please sign in again',401)
  const auth=['login','register'].includes(action)
  if(!rate(auth?'auth:'+req.socket.remoteAddress:(action==='relay'?'live:':'api:')+me,auth?24:action==='relay'?160:70,auth?60000:action==='relay'?1000:10000))return fail('Please try again shortly',429)
  let size=0;const chunks=[]
  for await(const chunk of req){
   size+=chunk.length
   if(size>(action==='save'?98304:action==='relay'?65536:2048))return fail('Request too large',413)
   chunks.push(chunk)
  }
  let data
  try{data=JSON.parse(Buffer.concat(chunks).toString('utf8'))}catch{return fail('Invalid JSON')}
  if(!data||typeof data!=='object')return fail('Invalid request')
  const user=nameOf(data.user)
  if(auth){
   if(me)return fail('Sign out first')
   if(!user||typeof data.password!=='string'||data.password.length<10||data.password.length>100)return fail('Use 3–16 letters, numbers or underscores and a password of 10–100 characters.')
   const row=get('select * from players where name=?',user),salt=row?.salt||hex()
   const pass=await derive(data.password,salt,64)
   if(action==='register'){
    if(row||!run('insert or ignore into players(name,salt,pass) values(?,?,?)',user,salt,pass).changes)return fail('Name unavailable')
   }else if(!row||!timingSafeEqual(row.pass,pass))return fail('Check your name and password',401)
   const token=hex()
   run('insert into sessions values(?,?,?)',digest(token),user,Date.now()+ttl*1000)
   res.setHeader('Set-Cookie','yl='+token+'; HttpOnly; SameSite=Strict; Path=/; Max-Age='+ttl+(secure?'; Secure':''))
   return reply(200,{status:status(user),save:row?.save&&JSON.parse(row.save)})
  }
  if(action==='logout'){
   run('delete from sessions where token=?',digest(cookie))
   leave(me);streams.get(me)?.res.end()
   res.setHeader('Set-Cookie','yl=; Path=/; HttpOnly; SameSite=Strict; Max-Age=0')
   return reply(200,{ok:true})
  }
  if(action==='save'){
   if(!data.book||!data.profile)return fail('Missing profile')
   run('update players set save=? where name=?',JSON.stringify({book:data.book,profile:data.profile}),me)
   return reply(200,{ok:true})
  }
  if(action==='relay'){
   const room=rooms.get(me)
   const last=departed.get(me)
   if(last&&last.id===data.id&&last.until>Date.now()&&['s','u'].includes(data.msg?.type)&&transportValid(data.msg,last.role)){
    return reply(200,{discarded:true})
   }
   if(!room||room.id!==data.id||!transportValid(data.msg,room.role))return fail('Invalid party message',409)
   emit(room.partner,{id:room.id,msg:data.msg});return reply(200,{ok:true})
  }
  if(action==='leave'){leave(me);notify(me);return reply(200,{status:status(me)})}
  if(action==='queue'){
   if(!online(me)||rooms.has(me))return fail('Connect first or leave your party')
   const mode=Number(data.mode)
   if(!Number.isInteger(mode)||mode<0||mode>18)return fail('Choose a multiplayer mode')
   queue.set(me,mode)
   for(const [other,rule] of queue)if(other!==me&&rule===mode&&pair(other,me))break
   notify(me);return reply(200,{status:status(me)})
  }
  if(!user||user===me||!get('select 1 from players where name=?',user))return fail('Player unavailable')
  const from=(a,b)=>get('select kind from contacts where src=? and dst=?',a,b)?.kind
  const put=(a,b,k)=>run('insert or replace into contacts values(?,?,?)',a,b,k)
  const clear=()=>run('delete from contacts where (src=? and dst=?) or (src=? and dst=?)',me,user,user,me)
  if(action==='unblock')run("delete from contacts where src=? and dst=? and kind='block'",me,user)
  else if(action==='block'||action==='report'){
   run("delete from contacts where ((src=? and dst=?) or (src=? and dst=?)) and kind!='block'",me,user,user,me)
   put(me,user,'block')
   if(action==='report')run('insert or replace into reports values(?,?,?)',me,user,Date.now())
   if(rooms.get(me)?.partner===user)leave(me)
   invites.delete(me+':'+user);invites.delete(user+':'+me)
  }else if(blocked(me,user))return fail('Player unavailable')
  else if(action==='request'){
   if(from(me,user)||from(user,me))return fail('Already friends or a request is pending')
   put(me,user,'request')
  }else if(action==='accept'&&from(user,me)==='request'){put(me,user,'friend');put(user,me,'friend')}
  else if(action==='remove'){clear();invites.delete(me+':'+user);invites.delete(user+':'+me)}
  else if(action==='invite'&&from(me,user)==='friend'&&online(user)&&online(me)&&!rooms.has(user)&&!rooms.has(me)){
   invites.set(me+':'+user,{from:me,to:user,exp:Date.now()+60000})
  }else if(action==='join'&&invites.get(user+':'+me)?.exp>Date.now()&&pair(user,me)){}
  else if(action==='decline')invites.delete(user+':'+me)
  else return fail('That player or invite is no longer available')
  notify(user);notify(me);reply(200,{status:status(me)})
 }catch(err){if(!res.headersSent)fail('Service error',500);else res.end();console.error(err.name)}
})
server.listen(port,process.env.HOST||'127.0.0.1',()=>console.log('Yardline listening on '+server.address().port))
