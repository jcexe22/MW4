// Pretranscode the opaque Basis data once for the browser's BC1 upload path.
import {createRequire} from 'node:module'
import fs from 'node:fs'
import path from 'node:path'
import {BasisUniversal} from '@h00w/basis-universal-transcoder'
import {read,write,createDefaultContainer,VK_FORMAT_BC1_RGB_UNORM_BLOCK} from 'ktx-parse'
globalThis.require=createRequire(import.meta.url)
globalThis.__dirname=path.dirname(new URL(import.meta.resolve('@h00w/basis-universal-transcoder')).pathname)
const src=fs.readFileSync('patina.ktx2')
const wasm=fs.readFileSync(path.join(globalThis.__dirname,'basis_capi_transcoder.wasm'))
const lib=await BasisUniversal.getInstance(imports=>WebAssembly.instantiate(wasm,imports))
const tx=lib.createKTX2Transcoder()
if(!tx.init(src)||!tx.startTranscoding())throw Error('Invalid Basis')
const orig=read(src),k=createDefaultContainer()
k.vkFormat=VK_FORMAT_BC1_RGB_UNORM_BLOCK
k.pixelHeight=orig.pixelHeight;k.pixelWidth=orig.pixelWidth;k.levelCount=orig.levelCount
Object.assign(k.dataFormatDescriptor[0],{transferFunction:1,colorModel:128,texelBlockDimension:[3,3,0,0],bytesPlane:[8,0,0,0,0,0,0,0],samples:[{bitOffset:0,bitLength:63,channelType:0,samplePosition:[0,0,0,0],sampleLower:0,sampleUpper:4294967295}]})
for(let level=0;level<orig.levelCount;level++){
 const out=tx.transcodeImageLevel({level,format:2})
 const bytes=new Uint8Array(out.data)
 k.levels.push({levelData:bytes,uncompressedByteLength:bytes.byteLength})
}
tx.dispose()
const packed=write(k)
fs.writeFileSync('assets/patina.ktx2',packed)
console.log(read(packed).levels.map(m=>m.levelData.length))
