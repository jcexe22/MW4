// Build directly from the original game and extension sources. No package download required.
import fs from 'node:fs'
import {fileURLToPath} from 'node:url'
import path from 'node:path'
const root=fileURLToPath(new URL('../', import.meta.url))
const read=f=>fs.readFileSync(path.join(root,f),'utf8')
const body=['profiles','catalog','arenas','scoring','lobby','match','effects','wardrobe','software','sheets','hud','display','interface','online','bridge'].map(key=>read('src/'+key+'.js')).join('\n')
const js=[read('src/engine.inc'),read('src/yardline.js'),read('src/renderer.js'),read('src/port.js'),'  const District=(()=>{',body,'  })();','  jt=District.catalog; jy();','})();',''].join('\n')
new Function(js)
if(process.argv[2]==='--check'){
 if(read('game.js')!==js)throw Error('Rebuild game.js with node tools/build.mjs')
}else{
 fs.writeFileSync(path.join(root,'game.js'),js)
 if(process.argv[2]){
  const bytes=name=>fs.readFileSync(path.join(root,name)).toString('base64')
  const html=read('index.html')
   .replace('src="./assets/profiles.png?v=point3"',()=> 'src="data:image/png;base64,'+bytes('assets/profiles.png')+'"')
   .replace('src="./assets/quay.webp"',()=> 'src="data:image/webp;base64,'+bytes('assets/quay.webp')+'"')
   .replace(/url\(\.\/(assets\/[^)]+\.ttf)\)/g,(_,name)=>'url(data:font/ttf;base64,'+bytes(name)+')')
   .replace('<link rel="stylesheet" href="./front.css?v=point3">',()=>'<style>'+read('front.css').replace('url(./assets/quay.webp)','url(data:image/webp;base64,'+bytes('assets/quay.webp')+')')+'</style>')
   .replace('<script src="./game.js?v=harbour5"></script>',()=>'<script type="text/plain" id="licences">'+read('NOTICES.txt')+'</script><script>'+js.replace(/<\/script/gi,'<\\/script')+'</script>')
   .replace(/ data-file="\.\/(assets\/[^"]+)"><\/script>/g,(_,name)=>'>'+bytes(name)+'</script>')
  if(html.includes('data-file="./assets/'))throw Error('Unpacked asset')
  fs.writeFileSync(process.argv[2],html)
 }
}
