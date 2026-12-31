// Keep the match and the input canvas alive if the browser loses its drawing surface.
const forceCompatibility = new URLSearchParams(location.search).get('safe') === '1'
let repairingView = false, probeView = false, emptyViews = 0, probeCanvas
let previousLife
function beginViewCheck() {
  probeView = true
  emptyViews = 0
}
function useSoftwareView() {
  Cn = true
  xc = Kn(1).getContext('2d', {alpha:false})
  J('repairView').hidden = true
  document.documentElement.dataset.renderer = 'compatibility'
}
function openView() {
  if (!forceCompatibility) {
    try {
      const options = { antialias: true, powerPreference: "high-performance", alpha: false }
      const context = gt.getContext('webgl2', options)
      if (context && !context.isContextLost()) {
        Pt = new nc({...options, canvas:gt, context})
        Pt.autoClear = false
        Pt.shadowMap.enabled = true
        Pt.shadowMap.type = ol
        J('repairView').hidden = false
        J('repairView').onclick = () => recoverView()
        document.documentElement.dataset.renderer = 'webgl'
        return
      }
    } catch (error) { console.warn('WebGL startup failed', error) }
  }
  useSoftwareView()
}
function checkView() {
  // Sample only at a transition. Avoid a frame-buffer readback in steady play.
  if (!probeView || document.hidden || !gt.width || !gt.height) return
  if (Pt.getContext().isContextLost()) return void recoverView()
  const style = getComputedStyle(gt)
  if (!gt.clientWidth || !gt.clientHeight || style.visibility === 'hidden' || +style.opacity === 0)
    return void recoverView()
  try {
    probeCanvas ||= Kn(16,9).getContext('2d',{willReadFrequently:true})
    probeCanvas.clearRect(0,0,16,9)
    probeCanvas.drawImage(gt,0,0,16,9)
    const data = probeCanvas.getImageData(0,0,16,9).data
    let min=765, max=0
    for (let i=0;i<data.length;i+=4) {
      const luma=data[i]+data[i+1]+data[i+2]
      min=Math.min(min,luma)
      max=Math.max(max,luma)
    }
    if (max - min > 9) probeView = false
    else if (++emptyViews >= 3) void recoverView()
  } catch {
    // Some browsers restrict canvas readback even when rendering is working.
    probeView = false
  }
}
function loadingProblem(error) {
  console.error(error)
  J('loading').hidden = false
  J('loadMsg').textContent = 'The match view could not load. Your saved classes are still on this device.'
  const retry = document.createElement('button')
  retry.className = 'gold'
  retry.textContent = 'Retry in compatibility mode'
  retry.onclick = () => {
    if (forceCompatibility) return location.reload()
    const url = new URL(location.href)
    url.searchParams.set('safe','1')
    location.replace(url)
  }
  J('loading').append(retry)
}
async function recoverView(error) {
  if (Cn || repairingView) return
  repairingView = true
  if (error) console.warn('Switching match display', error)
  J('loadMsg').textContent = 'Restoring the match view…'
  J('loading').hidden = false
  try {
    await qy()
    Jy()
    if (District.mapId()) Rp = []
    useSoftwareView()
    ++uc
    ++Rd
    try { Port.release(); Pt.dispose() } catch {}
    js()
    Rc = performance.now()
    repairingView = false
    if (Ke.length && (Je==='play'||Je==='pause')) Kr(0)
    J('loading').hidden = true
    us('Compatibility mode enabled')
  } catch (cause) {
    repairingView = true
    loadingProblem(cause)
  }
}
