"""Turn lossless render outputs into the authoring archive and measured art manifest."""
import re,json,sys,hashlib,subprocess,zipfile
from pathlib import Path
root=Path(__file__).resolve().parents[1]
src=Path(sys.argv[1])
out=Path(sys.argv[2])
data=[]
with zipfile.ZipFile(out,'w',compression=zipfile.ZIP_DEFLATED,compresslevel=6) as archive:
 for i in map(int,re.findall(r'id="pose-(\d+)"',(root/'index.html').read_text())):
  key='kit%02d'%i
  row=json.loads((src/(key+'.json')).read_text())
  web=(root/'assets'/(key+'.webp')).read_bytes()
  tga=subprocess.check_output(['convert',str(src/(key+'.png')),'-type','TrueColorAlpha','-depth','8','-compress','none','tga:-'])
  assert len(tga)==2688*1008*4+18
  archive.writestr(key+'.tga',tga)
  data.append(dict(id=i,**row,file='assets/'+key+'.webp',bytes=len(web),sourceBytes=len(tga),sha256=hashlib.sha256(web).hexdigest(),masterSHA256=hashlib.sha256(tga).hexdigest()))
 assert len({x['sha256'] for x in data})==len(data)
 archive.writestr('README.txt','Yardline HD / MW4\nOriginal in-engine art using project-supplied rigs and materials.\nSix 896 x 504 tiles per sheet. Left to right: hip, aim, inspect, reload, sprint, profile.\nUsage rights follow the game sources. See NOTICES.txt in the repository.\n')
manifest=dict(source='Yardline project rigs and materials with MW4 wardrobe profiles, rendered by tools/render-kits.cjs',licence='Subject to the rights in the supplied project. No separate redistribution licence granted.',dimensions=[2688,1008],tiles=['hip','aim','inspect','reload','sprint','profile'],optimisation='WebP, on-demand loading and bounded pose cache',faces='Triangles in the equipment preview, excluding gloves and animated arms',sourceBytes=sum(d['sourceBytes'] for d in data),archiveBytes=out.stat().st_size,compressedWebBytes=sum(d['bytes'] for d in data),items=data)
(root/'kits.json').write_text(json.dumps(manifest,indent=2)+'\n')
print({k:v for k,v in manifest.items() if 'Bytes' in k})
