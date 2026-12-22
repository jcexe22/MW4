  var J = (n) => document.getElementById(n), $e = Math.PI, ps = $e * 2, Lt = (...n) => new D(...n), Wd = (n) => new ke(n), Le = (n, e = 0, t = 1) => Math.min(t, Math.max(e, n)), qt = (n, e, t) => n + (e - n) * t, ci = (n, e, t, i) => qt(n, e, 1 - Math.exp(-t * i)), mi = (n) => Math.atan2(Math.sin(n), Math.cos(n)), Cd = (n) => n[Math.floor(Math.random() * n.length)], dn = (n = 0, e = 1) => qt(n, e, Math.random()), Qh = (n) => n * n, Dt = (n, e) => Math.hypot(n.x - e.x, n.z - e.z), Xd = (n, e = 0) => Lt(Math.sin(n) * Math.cos(e), Math.sin(e), -Math.cos(n) * Math.cos(e)), eu = 923419;
  function ct(n = 0, e = 1) {
    return eu = Math.imul(eu, 1664525) + 1013904223 >>> 0, qt(n, e, eu / 4294967296);
  }
  var gt = J("gl"), Ct = J("hud"), fe = Ct.getContext("2d"), _n = new Sr(), Ui = new Sr(), Et = new Jt(70, 1, 0.047, 145), za = new Jt(58, 1, 0.012, 5), Pt, et, Xt, lc, pu, cc = 0, hi = 1280, ui = 720, It = {}, mu = {}, gu = { value: null }, Kn = (n, e = n) => {
    let t = document.createElement("canvas");
    return t.width = n, t.height = e, t;
  };
  function xt(n, e = 0, t = 0, i = 0, s = 0) {
    let r = new Ei();
    return r.position.set(e, t, i), r.rotation.y = s, n?.add(r), r;
  }
  function gn(n, e = 0, t = {}, i = false) {
    let s = !n.startsWith("_"), r = { vertexColors: true, ...t }, a = i ? new wa(r) : new Ta(r);
    return a.name = n, a.userData.size = e, mu[n] = a, s && (a.customProgramCacheKey = () => a.name === "floor" ? "yard" : "walls", a.onBeforeCompile = (o) => {
      // The packed plate stores surface cavities, roughness and exposed metal.
      if (a.roughnessMap) o.fragmentShader = o.fragmentShader.replace("#include <roughnessmap_fragment>", `
        vec3 yardSurface = texture2D(roughnessMap, vRoughnessMapUv).rgb;
        float roughnessFactor = clamp(roughness * yardSurface.g, .26, .99);
        diffuseColor.rgb *= mix(.74, 1., yardSurface.r);`);
      o.uniforms.yardDim = gu, o.uniforms.silt = { value: It.dirt }, o.vertexShader = `varying vec3 site;
` + o.vertexShader.replace("#include <begin_vertex>", `#include <begin_vertex>
site=(modelMatrix*vec4(position,1.)).xyz;`), o.fragmentShader = `varying vec3 site;uniform sampler2D yardDim,silt;
` + o.fragmentShader.replace("#include <opaque_fragment>", `
 float oc=texture2D(yardDim,site.xz/64.+.5).r;
 float contact=exp(-max(site.y,0.)*3.);
 outgoingLight*=mix(1.,oc,contact*.91);
 outgoingLight*=1.-.13*exp(-max(site.y,0.)*2.);
 ${n === "floor" ? `vec3 fil=texture2D(silt,site.xz*.041+vec2(.11,.28)).rgb;
 outgoingLight*=mix(vec3(.78)+fil,vec3(.5)+fil*1.38,1.-oc);` : ""}
 #include <opaque_fragment>`);
    }), a;
  }
  function Wx() {
    for (let [n, e] of Object.entries({ floor: 8.2, wall: 6, brick: 4.3, rib: 3.3, shutter: 3.8, steel: 2.1, boards: 1.65, grain: 1.1, coat: 2.1, fabric: 0.8, glass: 3.25, rubber: 1.2, dirt: 4, stripe: 0 })) {
      let t = { map: It[n] }, finish=It["finish-"+n];
      if (finish) {
        t.roughnessMap=finish;
        if (n==="steel" || n==="rib") {t.metalnessMap=finish;t.metalness=n==="steel"?.61:.44;}
      }
      It[n + "N"] && (t.normalMap = It[n + "N"], t.normalScale = new Ne(0.68, 0.68)), n === "glass" && Object.assign(t, { roughness: 0.31, metalness: 0.25, emissive: 2504254 }), gn(n, e, t, n === "glass" || !!finish);
    }
    gn("base"), gn("mark", 0, { alphaMap: It.wear, alphaTest: 0.31, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1, side: En }), gn("chain", 2.7, { alphaMap: It.mesh, alphaTest: 0.42, side: En }), gn("_cloth", 0.66, { map: It.fabric, roughness: 0.84 }, true), gn("_plate", 0.41, { map: It.coat, metalness: 0.39, roughness: 0.45 }, true), gn("_metal", 0.45, { map: It.steel, normalMap: It.steelN || null, normalScale: new Ne(0.32, 0.32), metalness: 0.75, roughness: 0.35 }, true), gn("_rub", 0.32, { map: It.rubber, normalMap: It.rubberN || null, normalScale: new Ne(0.5, 0.5), metalness: 0.09, roughness: 0.72 }, true), gn("_edge", 0, { roughness: 0.28, metalness: 0.84 }, true), gn("_wood", 0.37, { map: It.grain, roughness: 0.34, metalness: 0.06 }, true), gn("_visor", 0, { roughness: 0.17, metalness: 0.64 }, true), gn("_emit", 0, { emissive: 16741654, emissiveIntensity: 2.4 }), gn("_glow", 0, { emissive: 10219509, emissiveIntensity: 1.6 }), gn("_body", 0.46, { map: It.fabric, roughness: 0.71, metalness: 0.1 }, true);
  }
  var ze = (n, e = 16777215) => [n, e], Re = (n) => ze("steel", n), Wa = (n) => ze("_plate", n), _u = (n) => ze("_metal", n), xu = (n) => ze("_edge", n), ru = (n) => ze("_rub", n), tu = (n) => ze("_cloth", n), Xx = new ti(1, 1, 1), au = new es(), Yx = new Ps(1, 16, 12), hc = /* @__PURE__ */ new Map();
  function $r(n, e) {
    return hc.has(n) || hc.set(n, e()), hc.get(n);
  }
  function Vi(n, e, t, i, s, r, a = 0, o = 0, l = 0) {
    let [c, h] = Array.isArray(t) ? t : ["base", t], u = new $t(e, mu[c]);
    return u.position.set(i, s, r), u.rotation.set(a, o, l), u.userData.col = h ?? 16777215, n.add(u), u;
  }
  function F(n, e, t, i, s, r, a, o, l = 0, c = 0, h = 0, u = 0) {
    let f = Vi(n, l ? $r([r, a, o, l].join(), () => new sc(r, a, o, l > 0.018 ? 2 : 1, l)) : Xx, e, t, i, s, h, c, u);
    return l || f.scale.set(r, a, o), f.userData.dims = [r, a, o], f;
  }
  function Hs(n, e, t, i, s, r, a, o = 0, l = 0, c = 0) {
    let h = Vi(n, au, e, t, i, s, l, o, c);
    return h.scale.set(r, a, 1), h.userData.dims = [r, a, 1], h;
  }
  function Mn(n, e, t, i, s, r, a, o, l = 0, c = 0, h = 0) {
    let u = Vi(n, Yx, e, t, i, s, l, c, h);
    return u.scale.set(r, a, o), u;
  }
  function Ce(n, e, t, i, s, r, a, o = "y", l = 16, c = r) {
    let h = Vi(n, $r("c" + [l, c / r].join(), () => new Tr(c / r, 1, 1, l)), e, t, i, s, o === "z" ? $e / 2 : 0, 0, o === "x" ? $e / 2 : 0);
    return h.scale.set(r, a, r), h;
  }
  function Qs(n, e, t, i, s, r = 8, a = 0) {
    let o = Lt(...t), l = Lt(...i), c = o.clone().lerp(l, 0.5), h = l.sub(o), u = h.length(), f = a ? F(n, e, c.x, c.y, c.z, s, u, a) : Ce(n, e, c.x, c.y, c.z, s, u, "y", r);
    return f.quaternion.setFromUnitVectors(Lt(0, 1, 0), h.normalize()), f;
  }
  function ou(n, e, t, i, s, r = 0.018, a = 14) {
    let o = Lt(...t), l = Lt(...i), c = o;
    for (let h = 1; h <= a; h++) {
      let u = h / a, f = o.clone().lerp(l, u);
      f.y -= s * 4 * u * (1 - u), Qs(n, e, c.toArray(), f.toArray(), r, 6), c = f;
    }
  }
  function yu(n, e = false, t = e) {
    n.updateWorldMatrix(true, true);
    let i = n.matrixWorld.clone().invert(), s = /* @__PURE__ */ new Map();
    n.traverse((r) => {
      if (!r.isMesh) return;
      let a = s.get(r.material);
      a || s.set(r.material, a = { objs: [], v: 0, i: 0 }), a.objs.push(r), a.v += r.geometry.attributes.position.count, a.i += r.geometry.index?.count || r.geometry.attributes.position.count;
    });
    for (let [r, a] of s) {
      let o = new hn(), l = new Float32Array(a.v * 3), c = new Float32Array(a.v * 2), h = new Float32Array(a.v * 3), u = new Uint8Array(a.v * 3), f = a.v > 65535 ? new Uint32Array(a.i) : new Uint16Array(a.i), p = 0, g = 0, _ = Lt(), m = new yt(), d = new Oe(), w = Wd(0), v = r.userData.size;
      for (let x of a.objs) {
        m.multiplyMatrices(i, x.matrixWorld), d.getNormalMatrix(m);
        let A = x.geometry.attributes, T = x.geometry.index?.array, C = A.position.count;
        w.set(x.userData.col);
        let I = x.userData.dims, b = 0, M = 0;
        v && I && (b = (m.elements[12] + m.elements[14]) * 0.38, M = m.elements[13] * 0.27);
        for (let R = 0; R < (T?.length || C); R++) f[g++] = p + (T ? T[R] : R);
        for (let R = 0; R < C; R++) {
          _.fromBufferAttribute(A.position, R).applyMatrix4(m).toArray(l, p * 3), _.fromBufferAttribute(A.normal, R);
          let V = 1, L = 1;
          if (v && I) {
            let z = Math.abs(_.x), X = Math.abs(_.y), k = Math.abs(_.z);
            V = (z > X && z > k ? I[2] : I[0]) / v, L = (X > k && X > z ? I[2] : I[1]) / v;
          }
          _.applyMatrix3(d).normalize().toArray(h, p * 3), c[p * 2] = A.uv.getX(R) * V + b, c[p * 2 + 1] = A.uv.getY(R) * L + M, u[3 * p] = Math.round(Le(w.r) * 255), u[3 * p + 1] = Math.round(Le(w.g) * 255), u[3 * p + 2] = Math.round(Le(w.b) * 255), p++;
        }
      }
      o.setIndex(new Gt(f, 1));
      for (let [x, A, T] of [["position", l, 3], ["normal", h, 3], ["color", u, 3], ["uv", c, 2]]) o.setAttribute(x, new Gt(A, T, x === "color"));
      a.mesh = new $t(o, r), a.mesh.castShadow = e && r.name !== "mark" && r.name !== "floor" && r.name !== "chain" && !r.name.startsWith("label"), a.mesh.receiveShadow = t, r.name === "floor" && (a.mesh.renderOrder = 4);
    }
    n.clear();
    for (let r of s.values()) n.add(r.mesh);
    return n;
  }
  function qx() {
    _n.background = Wd(11259874), _n.fog = new va(13688554, 0.0128);
    let n = new Cr(14216703, 16769223, 1.85);
    _n.add(n), Xt = new Ds(16772041, 2.57), Xt.position.set(17, 29, 11), _n.add(Xt), Xt.castShadow = true, Object.assign(Xt.shadow.camera, { left: -32, right: 32, top: 34, bottom: -34, near: 0.1, far: 85 }), Xt.shadow.camera.updateProjectionMatrix();
    let e = Math.min(yc === 0 ? 1024 : yc === 3 ? 4096 : 2048, Pt?.capabilities?.maxTextureSize || 2048);
    Xt.shadow.mapSize.set(e, e), Xt.shadow.bias = -19e-5, Xt.shadow.normalBias = 0.023, Xt.shadow.radius = 2, Xt.shadow.autoUpdate = false, Xt.shadow.needsUpdate = true;
    let t = new $t(new Ps(108, 48, 28), new Tn({ uniforms: { cloud: { value: It.clouds }, light: { value: Xt.position.clone().normalize() } }, side: tn, depthWrite: false, vertexShader: "varying vec3 vSite; void main(){vSite=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}", fragmentShader: `uniform sampler2D cloud;uniform vec3 light;varying vec3 vSite;
 void main(){vec3 p=normalize(vSite);float y=max(p.y,0.);vec3 col=mix(vec3(.84,.903,.94),vec3(.084,.354,.62),smoothstep(.015,.72,pow(y,.72)));
 vec2 uv=p.xz/(y+.09)*.105;float f=texture2D(cloud,uv).r;float g=texture2D(cloud,uv*.29+.41).r;
 float h=smoothstep(.32,.88,f*.76+g*.39)*smoothstep(.03,.22,y);
 col=mix(col,mix(vec3(.65,.743,.83),vec3(1.,.99,.966),f),h*.91);
 float s=clamp(dot(p,light),0.,1.);col+=vec3(1.,.87,.63)*(.24*pow(s,8.)+.42*pow(s,54.)+1.45*pow(s,540.));gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
 }` }));
    t.frustumCulled = false, t.renderOrder = 6, _n.add(t), pu = t;
    let i = Kn(512, 256), s = i.getContext("2d"), r = s.createLinearGradient(0, 0, 0, 256);
    for (let [l, c] of [[0, "#8db8ed"], [0.35, "#c3e0ff"], [0.48, "#ffefd6"], [0.51, "#3f4957"], [0.82, "#c9b696"], [1, "#836b50"]]) r.addColorStop(l, c);
    s.fillStyle = r, s.fillRect(0, 0, 512, 256);
    for (let l = 0; l < 32; l++) s.fillStyle = l % 3 ? "#434450" : "#d4c7ae", s.fillRect(ct(0, 512), ct(78, 126), ct(10, 48), ct(20, 62));
    for (let l = 0; l < 9; l++) s.fillStyle = "#fff", s.fillRect(ct(0, 512), ct(10, 100), ct(20, 66), ct(4, 19));
    let a = new Zn(i);
    a.mapping = Rr, a.colorSpace = zt, _n.environment = Ui.environment = a, _n.environmentIntensity = 0.49, Ui.environmentIntensity = 0.94, Ui.add(new Cr(14741503, 13020305, 1.47)), lc = new Ds(16772558, 2.14), lc.position.set(-1, 3, 1), Ui.add(lc);
    let o = new Ds(13559807, 1.47);
    o.position.set(1, 2, -3), Ui.add(o);
  }
  var Cn = false, xc, yc = 0, Rd = 0, uc = 0;
  var Yd = (navigator.deviceMemory || 8) <= 4 || (navigator.hardwareConcurrency || 8) <= 4, Pc = ["Factory", "Tidepool", "Foundry", "Polar", "Crimson"], vc = { value: null }, qd = { value: 0 }, Mc = async (n, e = 0) => {
    let t = J(n);
    if (!t) throw Error("Missing game surface " + n);
    let i = new Image();
    // A rejected decode() need not mean an image failed to load in Firefox.
    await new Promise((resolve,reject) => {
      const timeout = setTimeout(()=>reject(new Error("Loading timed out for "+n)),18000)
      i.onload = () => {clearTimeout(timeout);resolve()}
      i.onerror = () => {clearTimeout(timeout);reject(new Error("Could not load " + n))}
      i.src = t.dataset.file || ("data:image/" + t.dataset.fmt + ";base64," + t.textContent)
    })
    if (e && i.width > e) {
      let s = e, r = Math.round(i.height * e / i.width), a = Kn(s, r), o = a.getContext("2d", { alpha: true });
      return o.imageSmoothingQuality = "high", o.drawImage(i, 0, 0, s, r), i.removeAttribute("src"), a;
    }
    return i;
  };
  function Zd() {
    return Cn || Ge.quality === "Performance" || Ge.quality === "Auto" && Yd ? 0 : Ge.quality === "Ultra" || (Ge.quality === "Auto" && hi * ui * devicePixelRatio ** 2 >= 6500000) ? 3 : Ge.quality === "High" ? 2 : 1;
  }
  var Zx = Array.from(document.querySelectorAll("script[data-surface]"), (n) => n.dataset.surface);
  function Jx(n, e) {
    let t = e === 0, i = n.endsWith("N"), s = /^(?:steel|coat|fabric|rubber|grain|boards)N?$/.test(n);
    return [(!t && (e === 3 || e === 2 && (!i || s) || e === 1 && s && !i && !Yd) && J("hd-" + n) ? "hd-" : "art-") + n, Math.min(Cn ? 512 : t ? 768 : e === 3 ? 4096 : e === 2 ? 2048 : s ? 1536 : 2048, Pt?.capabilities?.maxTextureSize || 4096)];
  }
  async function Kx(n, e, t) {
    let [i, s] = Jx(n, e), r = i + "-" + s;
    if (It[n]?.userData.asset === r) return;
    let a;
    try {
      a = await Mc(i, s);
    } catch {
      const alternate = (i.startsWith("hd-") ? "art-" : "hd-") + n;
      try { a = await Mc(alternate, Math.min(s,768)); }
      catch { a = await Mc("art-" + n, Math.min(s,768)); }
    }
    if (t !== uc) return;
    let o = It[n] || new en();
    o.image && o.dispose(), o.image = a, o.userData.asset = r, o.wrapS = o.wrapT = Es, o.anisotropy = n.endsWith("N") ? 2 : Math.min(e === 0 ? 2 : 8, Pt?.capabilities?.getMaxAnisotropy() || 1), !n.endsWith("N") && !["wear", "mesh", "clouds"].includes(n) && (o.colorSpace = zt), o.needsUpdate = true, It[n] = o;
  }
  async function surfacePlate(key, quality) {
    const name = "finish-" + key;
    if (It[name]) return;
    try {
      const img = await Mc(name,quality>1?1536:1024), tex = new Zn(img);
      tex.wrapS=tex.wrapT=Es;
      tex.anisotropy=Math.min(Pt.capabilities.getMaxAnisotropy(),4);
      tex.needsUpdate=true;It[name]=tex;
    } catch { /* Standard colour and normal maps remain usable. */ }
  }
  async function Jd(n = true) {
    let e = ++uc, t = Zd(), i = Cn ? ["floor", "wall", "rib", "brick", "glass", "boards", "shutter", "clouds", "grain", "coat", "stripe", "wear", "rubber", "mesh", "steel", "dirt", "fabric"] : Zx, s = 0, r = 0;
    if (!Cn && t>0) i = i.concat(["floor","brick","steel","rib","wall","boards"].map(k=>"finish-"+k));
    async function a() {
      for (; s < i.length && e === uc; ) {
        let o = i[s++];
        if(o.startsWith("finish-")) await surfacePlate(o.slice(7),t);
        else await Kx(o,t,e);
        r++, n ? (J("loadMsg").textContent = o.startsWith("finish-") ? "Preparing surface detail…" : "Loading the yard…", J("meter").style.width = 8 + 70 * r / i.length + "%") : await new Promise((l) => setTimeout(l, 10));
      }
    }
    await Promise.all(Array.from({ length: n ? 3 : 1 }, a)), e === uc && (yc = t, n || (Je === "menu" ? ds() : Je === "pause" && Kr(0), us("Graphics updated")));
  }
  function $x() {
    vc.value = It.coat;
    for (let n of ["_metal", "_plate", "_wood"]) {
      let e = mu[n], t = n === "_metal" ? 0.62 : n === "_wood" ? 0.95 : 0.89;
      e.customProgramCacheKey = () => n + "paint-v2", e.onBeforeCompile = (i) => {
        i.uniforms.wrapImage = vc, i.uniforms.wrapStrength = qd, i.vertexShader = `varying vec3 craftPos;
` + i.vertexShader.replace("#include <begin_vertex>", `#include <begin_vertex>
craftPos=position;`), i.fragmentShader = `varying vec3 craftPos;uniform sampler2D wrapImage;uniform float wrapStrength;
` + i.fragmentShader.replace("#include <color_fragment>", `#include <color_fragment>
    if(wrapStrength>0.01){
      vec2 wp=vec2(craftPos.z+craftPos.y*.26,craftPos.x+craftPos.y*.82-craftPos.z*.12)*2.16+.36;
      vec3 pigment=texture2D(wrapImage,wp).rgb;
      float v=smoothstep(.002,.05,dot(diffuseColor.rgb,vec3(.3,.4,.3)));
      diffuseColor.rgb=mix(diffuseColor.rgb,pigment*(.55+.44*v),wrapStrength*${t.toFixed(2)}*(.16+.84*v));
    }`);
      };
    }
  }
  async function vu(n) {
    if (Cn) return;
    let e = ++Rd, t = vc.value;
    n = Le(n | 0, 0, Pc.length - 1);
    let i = It.coat;
    if (n) {
      let s = await Mc("paint-finish" + (n - 1), yc === 0 ? 768 : 2048);
      if (e !== Rd) return;
      i = new en(s), i.colorSpace = zt, i.wrapS = i.wrapT = Es, i.anisotropy = Math.min(8, Pt.capabilities.getMaxAnisotropy()), i.needsUpdate = true;
    }
    vc.value = i, qd.value = +!!n, t && t !== It.coat && t !== i && t.dispose(), Je === "menu" ? ds() : Je === "pause" && Kr(0);
  }
  function Kd() {
    if (Hr = 1, js(), !Cn) {
      let n = Zd(), e = Math.min(n === 0 ? 1024 : n === 3 ? 4096 : 2048, Pt.capabilities.maxTextureSize);
      Xt.shadow.mapSize.x !== e && (Xt.shadow.map?.dispose(), Xt.shadow.map = null, Xt.shadow.mapSize.set(e, e), Xt.shadow.needsUpdate = true), Jd(false).catch(() => us("Using the available texture resolution."));
    }
    Je === "menu" ? ds() : Je === "pause" && Kr(0);
  }
  var kn = [];
  var Lc = 14639405, Gr = 1533830, jx = 16693303, Yt = 3291198, Qx = 14671825;
  function Yr(n, e, t, i, s, r = 0) {
    let a = { x: n, z: e, w: t, d: i, h: s, min: r, l: n - t / 2, r: n + t / 2, t: e - i / 2, b: e + i / 2 };
    return kn.push(a), a;
  }
  var nu, wt, $d = 0, Id = /* @__PURE__ */ new Map();
  function ey() {
    nu = Kn(2048, 2048), wt = nu.getContext("2d");
    let n = new Zn(nu);
    n.colorSpace = zt, n.anisotropy = 8, gn("label", 0, { map: n, alphaTest: 0.46, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 });
  }
  function Bn(n, e, t, i, s, r, a, o = "", l = "#fff9de", c = "", h = 0, u = 184) {
    let f = [a, o, l, c, u].join("|"), p = Id.get(f);
    if (p === void 0) {
      p = $d++, Id.set(f, p);
      let m = p % 4 * 512, d = Math.floor(p / 4) * 256;
      if (wt.save(), wt.translate(m, d), wt.beginPath(), wt.rect(0, 0, 512, 256), wt.clip(), o) {
        wt.fillStyle = o, wt.fillRect(0, 0, 512, 256), wt.strokeStyle = l, wt.lineWidth = 4, wt.strokeRect(9, 9, 494, 238);
        for (let w of [20, 492]) for (let v of [20, 236]) wt.fillStyle = "#38332f", wt.beginPath(), wt.arc(w, v, 4, 0, ps), wt.fill();
      }
      wt.textAlign = "center", wt.textBaseline = "middle", wt.fillStyle = l, wt.font = "bold " + u + "px Cond", wt.fillText(a, 256, c ? 91 : 120, 474), c && (wt.font = "bold 44px Cond", wt.fillText(c, 256, 209, 458)), wt.globalCompositeOperation = "destination-out", wt.globalAlpha = 0.33;
      for (let w = 0; w < 870; w++) wt.fillRect(ct(0, 512), ct(0, 256), ct(1, 6), ct(1, 5));
      wt.restore();
    }
    let g = $r("lab" + p, () => {
      let m = new es(1, 1), d = m.attributes.uv;
      for (let w = 0; w < 4; w++) d.setXY(w, (p % 4 + 5e-3 + d.getX(w) * 0.99) / 4, 1 - (Math.floor(p / 4) + 1 - 0.01 - 0.98 * d.getY(w)) / 8);
      return m;
    }), _ = Vi(n, g, ze("label"), e, t, i, 0, h);
    return _.scale.set(s, r, 1), _;
  }
  function ty() {
    let e = Kn(1024), t = e.getContext("2d");
    t.fillStyle = "white", t.fillRect(0, 0, 1024, 1024), t.translate(1024 / 2, 1024 / 2), t.scale(1024 / 64, 1024 / 64);
    for (let s of kn) if (!(s.min > 0.2)) for (let r = 22; r > 0; r--) {
      let a = r / 22, o = a * a * Math.min(s.h * 0.7, 2.2);
      t.fillStyle = "rgba(31,26,20," + (0.014 + 0.059 * (1 - a)) + ")", t.beginPath(), t.roundRect(s.l - o, s.t - o, s.w + 2 * o, s.d + 2 * o, o), t.fill();
    }
    let i = new Zn(e);
    i.flipY = false, i.needsUpdate = true, gu.value = i;
  }
  function nn(n, e, t = 1.76, i = 1.7, s = t, r = 0, a = true) {
    a && Yr(n, e, t, s, r + i);
    let o = xt(et, n, r, e), l = ze("grain", 16771533);
    F(o, ze("boards", 16115923), 0, i / 2, 0, t - 0.07, i - 0.055, s - 0.07);
    for (let c of [-1, 1]) {
      for (let h of [-1, 1]) F(o, l, c * (t / 2 - 0.054), i / 2, h * (s / 2 - 0.054), 0.118, i, 0.118);
      for (let h of [0.082, i - 0.08]) {
        F(o, l, 0, h, c * (s / 2 - 0.02), t, 0.144, 0.082), F(o, l, c * (t / 2 - 0.02), h, 0, 0.08, 0.144, s);
        for (let u of [-1, 1]) F(o, Re(7433054), u * (t / 2 - 0.115), h, c * (s / 2 + 0.027), 0.215, 0.127, 0.023), Ce(o, Re(13026225), u * (t / 2 - 0.124), h, c * (s / 2 + 0.045), 0.023, 0.022, "z", 6);
      }
      i > 1.1 && (Qs(o, l, [-t / 2 + 0.14, 0.17, c * (s / 2 - 0.022)], [t / 2 - 0.14, i - 0.17, c * (s / 2 - 0.022)], 0.132, 4, 0.073), F(o, l, c * (t / 2 - 0.021), i * 0.5, 0, 0.08, i - 0.08, 0.144)), Bn(o, 0, i * 0.65, c * (s / 2 + 0.027), 0.6, 0.35, "\u2191 \u2191", "#ddc69b", "#302e25", "KEEP DRY", c < 0 ? $e : 0, 136);
    }
    for (let c of [-1, 1]) F(o, l, c * t * 0.32, i - 0.023, 0, 0.13, 0.07, s);
  }
  function iu(n, e, t, i = 0, s = 0, r = 6) {
    let a = xt(et, n, s, e, i), o = 2.55, l = 2.74, c = o / 2, h = ze("rib", t), u = Re(t), f = r / 2;
    Yr(n, e, i ? r : o, i ? o : r, s + l).colorID = +(t > 8388608), F(a, h, 0, l / 2, 0, o - 0.07, l - 0.12, r - 0.06);
    for (let p of [-1, 1]) {
      for (let g of [-1, 1]) {
        F(a, u, p * (c - 0.05), l / 2, g * (f - 0.057), 0.132, l, 0.152);
        for (let _ of [0.062, l - 0.062]) F(a, Re(5790042), p * (c - 0.072), _, g * (f - 0.067), 0.155, 0.124, 0.168), F(a, 2435113, p * (c - 0.072), _, g * (f + 0.02), 0.062, 0.054, 0.01);
        F(a, ze("coat", t), g * 0.58, l / 2, p * (f - 6e-3), 1.134, l - 0.24, 0.063);
        for (let _ of [0.38, 0.88, 1.43, 1.98, 2.38]) F(a, Re(t), g * 0.575, _, p * (f + 0.04), 1.023, 0.105, 0.05);
        for (let _ of [0.2, 0.908]) {
          Ce(a, Re(14079432), g * _, l / 2, p * (f + 0.1), 0.032, l - 0.31, "y", 10);
          for (let m of [0.31, 1.12, 2.34]) F(a, Re(8882310), g * _, m, p * (f + 0.104), 0.103, 0.103, 0.081);
        }
        F(a, Re(Qx), g * 0.56, 0.91, p * (f + 0.125), 0.628, 0.048, 0.047);
      }
      for (let g of [0.08, l - 0.08]) F(a, u, p * (c - 0.032), g, 0, 0.12, 0.15, r), F(a, u, 0, g, p * f, o, 0.148, 0.127);
      Bn(a, p * (c + 3e-3), l * 0.56, 0, 3.3, 1.14, "MARIS", "", "#ebe9d8", "FREIGHT SERVICES", p * $e / 2), Bn(a, 0.55, 1.72, p * (f + 0.076), 0.53, 0.27, "04 827", "#1f313a", "#fcf9de", "MLU  654", p < 0 ? $e : 0, 112), Bn(a, -0.55, 1.3, p * (f + 0.076), 0.38, 0.22, "2.7 M", "#f1c839", "#262426", "HIGH", p < 0 ? $e : 0, 115);
    }
  }
  function as(n, e, t = Lc, i = 0) {
    let s = xt(et, n, i, e);
    Yr(n, e, 0.77, 0.77, 1.08 + i).colorID = +(t > 8388608), Ce(s, Re(t), 0, 0.54, 0, 0.385, 1.05, "y", 24);
    for (let r of [0.045, 0.337, 0.743, 1.055]) Ce(s, Re(5331035), 0, r, 0, 0.404, 0.037, "y", 24);
    Ce(s, Re(15197917), 0, 0.57, 0, 0.388, 0.192, "y", 24), Ce(s, Re(Yt), 0.23, 1.08, 0, 0.057, 0.035);
  }
  function Sc(n, e, t, i = 4.8, s = 4.06, r = 0) {
    F(n, Re(Yt), e, s / 2, r + 0.04, i + 0.36, s + 0.08, 0.14), F(n, ze("shutter", t), e, s / 2, r + 0.121, i, s, 0.054), F(n, Re(7961462), e, s + 0.135, r + 0.14, i + 0.51, 0.31, 0.44), F(n, Re(3751230), e, 0.115, r + 0.154, i, 0.23, 0.072);
    for (let a of [-1, 1]) F(n, Re(6711658), e + a * (i / 2 + 0.105), s / 2, r + 0.156, 0.158, s, 0.129), F(n, ze("stripe"), e + a * (i / 2 + 0.103), 0.88, r + 0.226, 0.171, 1.66, 0.018).rotation.z = $e, Ce(n, Re(jx), e + a * (i * 0.45), 0.5, r + 0.49, 0.094, 1.01, "y", 10), Ce(n, Re(Yt), e + a * (i * 0.45), 0.786, r + 0.49, 0.096, 0.15, "y", 10);
  }
  function Xa(n, e, t, i = 0) {
    F(n, Re(Yt), e, t, i + 0.12, 1.66, 0.93, 0.29);
    for (let s = -4; s <= 4; s++) F(n, Re(11777714), e, t + s * 0.095, i + 0.29, 1.6, 0.045, 0.098, 0, 0, -0.28);
  }
  function bc(n, e, t, i = 0) {
    F(n, Re(Yt), e, t, i + 0.17, 0.79, 0.14, 0.38), F(n, ze("_glow"), e, t - 0.072, i + 0.229, 0.62, 0.055, 0.216);
  }
  function jd(n, e, t, i = 0.2) {
    for (let s of [0, 0.232]) {
      Ce(n, Re(s ? 10000528 : 11359287), e + s, t / 2, i, s ? 0.068 : 0.087, t);
      for (let r = 0.42; r < t; r += 2.67) Ce(n, Re(Yt), e + s, r, i, 0.105, 0.092);
    }
  }
  function Pd(n, e, t, i, s, r, a) {
    let o = xt(et, n, 0, e, t), l = r === Gr;
    F(o, ze("wall", l ? 15658714 : 16774885), 0, s / 2, -0.46, i, s, 0.9), F(o, ze("brick", 11709593), 0, 0.58, 0.012, i, 1.16, 0.055), F(o, ze("rib", l ? 12701905 : 15196365), 0, s - 1.45, 0.013, i, 2.86, 0.08);
    for (let c of [1.17, s - 2.86, s - 0.1]) F(o, Re(c === 1.17 ? r : 6579813), 0, c, 0.097, i, 0.162, 0.22);
    for (let c = 0; c < i; c += 6.08) {
      let h = Math.min(6.08, i - c), u = -i / 2 + c + h / 2;
      if (F(o, ze("wall", 14671570), u - h / 2, 0.5 * s, 0.11, 0.39, s, 0.42), !(h < 3)) {
        F(o, Re(Yt), u, s - 1.53, 0.091, h - 0.62, 1.945, 0.097), F(o, ze("glass", 13099246), u, s - 1.536, 0.146, h - 0.75, 1.79, 0.05);
        for (let f of [-1, 0, 1]) F(o, Re(5923681), u + f * h * 0.216, s - 1.53, 0.181, 0.055, 1.83, 0.08);
        F(o, Re(6579297), u, s - 1.532, 0.17, h - 0.72, 0.074, 0.095), F(o, Re(9210752), u, s - 2.52, 0.181, h - 0.47, 0.115, 0.29), !a && c % 2 !== 0 && c > 1 && (Xa(o, u, 3.84), bc(o, u, 4.86));
      }
    }
    for (let c = -i / 2 + 1.3; c < i / 2; c += 12.16) jd(o, c, s - 0.34, 0.355);
    if (a) {
      for (let c of [-12.15, 0, 12.15]) Sc(o, c, r, 4.97, 4.21), bc(o, c, 4.81), Bn(o, c, 5.61, 0.16, 3.1, 1.15, l ? "NORTH" : "SOUTH", l ? "#145169" : "#b54922", "#fff5de", "LOADING ONLY", 0, 127);
      for (let c of [-6, 6]) Bn(o, c, 3.72, 0.1, 3.8, 3.27, l ? "01" : "02", "", l ? "#175970" : "#b14326", "", 0, 246), Xa(o, c, 1.7);
    } else {
      for (let c of [-17, 17]) Sc(o, c, 9802887, 4.3, 3.95);
      for (let c of [-9, 9]) Bn(o, c, 3.24, 0.116, 3.48, 1.62, "PIER 09", "#273f47", "#e7e2d3", "MARIS   /   TRANSIT", 0, 132);
      for (let c of [0, 0.24]) Ce(o, Re(c ? 11708569 : 11032116), 0, 5.21 + c, 0.47, 0.105, i, "x", 10);
    }
  }
  function ny(n, e) {
    let t = 9.95 * n, i = e * 4.95, s = 6.5, r = 6.18, a = 6.71, o = e > 0 ? Gr : Lc;
    Yr(t, i, s, r, a);
    let l = xt(et, t, 0, i);
    F(l, ze("brick", 15591897), 0, a / 2, 0, s, a, r), F(l, ze("wall", 11513502), 0, 0.414, 0, s + 0.04, 0.828, r + 0.04), F(l, ze("rib", e > 0 ? 10991807 : 14143168), 0, 5.84, 0, s + 0.1, 1.71, r + 0.1);
    for (let c of [1.26, 4.97, 6.69]) F(l, Re(c === 1.26 ? o : 6713202), 0, c, 0, s + 0.18, 0.14, r + 0.18);
    for (let c of [-1, 1]) {
      let h = xt(l, c * s / 2, 0, 0, c * $e / 2);
      F(h, ze("glass"), 0, 5.81, 0.076, 5.33, 1.19, 0.063);
      for (let f of [-1, 1]) F(h, Re(5988961), 0, 5.81 + f * 0.635, 0.11, 5.56, 0.078, 0.188);
      jd(h, 2.37, 6.6), n === -c ? (Bn(h, -0.29, 3.22, 0.03, 4.54, 2.94, n > 0 ? "B" : "A", "", e > 0 ? "#18536c" : "#a44321", "", 0, 249), Bn(h, -1.42, 1.76, 0.037, 1.83, 0.75, "SECTOR", "#313b3e", "#f7ede1", "", 0, 125), bc(h, 0.04, 4.67)) : (Xa(h, 0, 3), Sc(h, -0.48, 7964554, 2.65, 3.25));
      let u = xt(l, 0, 0, c * r / 2, c === 1 ? 0 : $e);
      c === e ? (Sc(u, 0, o, 4.59, 4.06), Bn(u, 0, 5.77, 0.122, 4.41, 1.43, n === 1 ? "BAY  B" : "BAY  A", "#26373b", "#fff2da", "MARIS   LOGISTICS", 0, 155), bc(u, 0, 4.624)) : (Xa(u, -1.56, 3.39), Bn(u, 1.32, 2.88, 0.032, 2.59, 1.32, "CAUTION", "#f0b12a", "#232322", "MOVING LOADS", 0, 102));
      for (let f of [-1, 1]) F(l, Re(7172978), c * (s / 2 - 0.04), 3.35, f * (r / 2 - 0.04), 0.21, 6.7, 0.21);
    }
    F(l, Re(5330001), 0, a, 0, s + 0.33, 0.165, r + 0.33), F(l, Re(11976635), -1, 7.03, 0.52, 2.32, 0.92, 2.38), Xa(l, -1, 7.05, 1.631);
    for (let c of [-1, 1]) Ce(l, Re(12434352), 2, 7.19, c * 1.45, 0.328, 0.91), Ce(l, Re(Yt), 2, 7.634, c * 1.45, 0.433, 0.146);
  }
  function iy() {
    let n = xt(et, 0, 0, -2.9), e = Re(16757559), t = Re(11827244);
    for (let s of [-1, 1]) {
      F(n, e, 0, 10.1, s * 0.91, 26, 0.79, 0.31);
      for (let r of [9.672, 10.51]) F(n, t, 0, r, s * 0.91, 26, 0.102, 0.42);
      for (let r = -12; r <= 12; r += 2) F(n, e, r, 10.1, s * 0.91, 0.1, 1, 0.53), Ce(n, t, r, 11, s * 0.91, 0.029, 1.07, "y", 6);
      for (let r of [11.02, 11.482]) Ce(n, e, 0, r, s * 0.91, 0.032, 24.3, "x", 8);
      F(n, ze("stripe"), s * 9.91, 10.1, 1.079, 5.45, 0.588, 0.047);
      for (let r of [-1, 1]) F(n, e, s * 11.42, 8.15, r * 0.81, 0.56, 3.15, 0.42), Qs(n, e, [s * 11.41, 7.83, r * 0.81], [s * 9.45, 9.76, r * 0.81], 0.39, 4, 0.27);
    }
    for (let s = -12; s <= 12; s += 3) F(n, t, s, 9.81, 0, 0.23, 0.32, 2.1);
    Bn(n, -2.72, 10.107, 1.12, 3.67, 0.705, "MARIS", "#303e3f", "#fffbe6", "", 0, 167);
    let i = xt(n, 2.75, 0, 0);
    F(i, Re(Yt), 0, 9.523, 0, 2.49, 0.47, 2.28), F(i, e, 0, 9.1, 0, 1.86, 0.41, 1.82), F(i, ze("stripe"), 0, 9.15, 0.924, 1.52, 0.281, 0.059);
    for (let s of [-1, 1]) Ce(i, Yt, s * 0.36, 7.361, 0, 0.023, 3.21), Qs(i, Yt, [s * 0.25, 5.81, 0], [s * 0.68, 9.02, 0], 0.022);
    F(i, e, 0, 5.66, 0, 0.961, 0.45, 0.5), Ce(i, Yt, 0, 5.305, 0, 0.095, 0.369), Vi(i, $r("hook", () => new Er(0.267, 0.065, 8, 21, $e * 1.5)), Re(Yt), 0, 4.923, 0, 0, 0, 1.57), ou(n, Yt, [-11, 9.401, 0], [1.8, 9.2, 0], 1.29, 0.039);
  }
  function sy() {
    for (let n of [-1, 1]) {
      for (let e = -30; e <= 31; e += 8) {
        let t = ct(26, 38) * n, i = ct(10, 19);
        F(et, ze("rib", 11846347), t, i * 0.5, e, 9, i, 8.2);
        for (let s = 0; s < 2; s++) F(et, ze("glass"), t - n * 4.52, i - 1.51 - s * 3, e, 0.1, 1.45, 7.4);
        F(et, Re(7437186), t, i, e, 9.42, 0.35, 8.7);
      }
      for (let e of [-12, 12]) {
        let t = 33 * n;
        for (let i = 0; i < 2; i++) {
          let s = e + i * 5.7, r = ct(11, 16);
          Ce(et, ze("wall", 14212827), s, r / 2, t, 2.66, r, "y", 32);
          for (let a of [r - 0.03, r - 1.34, r - 1.74, r - 5.24]) Ce(et, Re(a === r - 1.34 ? Lc : 6780028), s, a, t, 2.69, a === r - 1.34 ? 0.623 : 0.131, "y", 32);
          Ce(et, Re(13884120), s, r + 0.53, t, 2.67, 1.03, "y", 32, 0.98), Ce(et, Re(9410972), s, r + 1.52, t, 0.53, 1.32);
        }
      }
    }
    for (let [n, e, t] of [[-12, -40, 26], [-7, -42, 22], [38, 7, 31], [11, 38, 26]]) {
      for (let i = 0; i < 6; i++) Ce(et, ze("wall", i % 2 ? 12734516 : 16775395), n, (i + 0.5) * t / 6, e, 1.361 - 0.107 * i, t / 6, "y", 20, 1.26 - 0.107 * i);
      Ce(et, Re(Yt), n, t, e, 0.865, 0.317), Ce(et, Re(5724501), n, t - 3.6, e, 1.46, 0.171);
    }
    for (let n of [-1, 1]) {
      for (let e of [-1, 1]) {
        let t = n * 16.85, i = e * 23.91;
        Ce(et, Re(4541776), t, 6.2, i, 0.134, 12.4, "y", 10), F(et, Re(Yt), t, 12.36, i, 2.83, 1.47, 0.28);
        for (let s = -2; s < 3; s++) for (let r of [-1, 1]) F(et, ze("_glow"), t + s * 0.52, 12.36 + r * 0.332, i - e * 0.16, 0.42, 0.53, 0.05);
        for (let s = 0; s < 3; s++) ou(et, Yt, [t, 10 + s * 0.22, i], [0, 9.48 + s * 0.1, i - 6.32 * e], 1.59 + s * 0.29, 0.026);
      }
      Ce(et, Re(9275001), 0, 8.49, 17.59 * n, 0.109, 2.65);
      for (let e = 0; e < 2; e++) ou(et, Yt, [n * 16.85, 10.6 + e * 0.2, 23.91], [n * 11.42, 11.41, -2.91], 2.232 + e * 0.36, 0.026, 25);
    }
  }
  function ry() {
    et = xt(_n), ey(), Hs(et, ze("floor"), 0, 0, 0, 54, 62, 0, -$e / 2);
    if (District.mapId()) { District.environment(District.mapId()); ty(); yu(et, true); return; }
    for (let n of [-1, 1]) {
      let e = n > 0 ? Gr : Lc;
      Pd(0, n * 25, n > 0 ? $e : 0, 37, 9.2, e, true), Yr(0, n * 25.58, 38, 1.54, 9.2), Pd(n * 18, 0, -n * $e / 2, 51, 8.54, e, false), Yr(n * 18.53, 0, 1.54, 51, 8.54);
      for (let t of [-1, 1]) {
        ny(n, t);
        for (let i of [5.67, 13.93]) Hs(et, ze("mark", 14591296), n * i, 9e-3, t * 14.46, 0.126, 17.441, 0, -$e / 2);
        for (let i of [10.43, 12.1, 21.25]) Hs(et, ze("mark", 16171859), n * 9.8, 0.01, t * i, 8.44, 0.12, 0, -$e / 2);
        for (let i = 0; i < 6; i++) Hs(et, ze("mark", 15721660), n * (6.22 + 1.38 * i), 8e-3, t * 11.26, 0.456, 1.58, 0, -$e / 2, 0.49);
      }
      for (let t = -16; t < 18; t += 2.1) Hs(et, ze("mark", 16052693), t, 8e-3, n * 22.03, 1.02, 0.132, 0, -$e / 2);
      for (let t = -19; t < 22; t += 2.49) Hs(et, ze("mark", 16052700), n * 1.78, 0.011, t, 0.109, 1.12, 0, -$e / 2);
      for (let t of [-13.8, 13.8]) {
        let i = xt(et, n * 4.72, 0.014, t);
        F(i, Re(7040616), 0, 0, 0, 0.562, 0.023, 2.32);
        for (let s = -10; s <= 10; s++) F(i, Yt, 0, 0.014, s * 0.108, 0.45, 0.01, 0.059);
      }
    }
    iy(), iu(-1.8, 0.82, 12801074), nn(1.63, -2.75, 2.08, 1.92), nn(1.63, -2.75, 1.54, 1.32, 1.54, 1.92), nn(3.5, -2.8, 1.51, 1.04), as(2.48, -1.19, Gr), as(3.36, -1.19), nn(-3.97, 2.97, 1.77, 1.04), nn(4.86, 4.9, 1.72, 1.61), as(4.63, 6.25);
    for (let n of [-1, 1]) iu(-n * 8.95, n * 14.58, n > 0 ? 3505301 : 11882545, $e / 2), nn(-n * 6.77, n * 16.74, 1.83, 1.51), nn(-n * 8.55, n * 16.8, 1.62, 1.01), iu(n * 10.3, n * 18.82, n > 0 ? 11882028 : 3636629), nn(n * 7.81, n * 16.84, 1.74, 1.78), nn(n * 7.81, n * 16.84, 1.53, 1.39, 1.53, 1.78), as(n * 7.36, n * 18.24, Gr), as(n * 8.2, n * 18.21), nn(n * 3.26, n * 11.89, 2.41, 1.96, 2.1), nn(n * 1.28, n * 11.58, 1.42, 1.04), nn(-n * 2.86, n * 7.92, 1.95, 1.69), nn(-n * 4.8, n * 7.92, 1.69, 1.08), nn(16.54 * n, 8.78 * n, 2.13, 2.17), nn(-16.44 * n, 14.37 * n, 2.26, 1.16), nn(-14.41 * n, 11.14 * n, 1.47, 1.82), nn(14.57 * n, -2.57 * n, 1.7, 1.54), as(16.93 * n, 0.7 * n), as(16.93 * n, 1.559 * n, Gr), as(16.1 * n, 0.637 * n);
    sy();
    for (let n = 0; n < 383; n++) {
      let e = kn[Math.floor(ct(0, kn.length))], t = ct(e.l - 0.77, e.r + 0.77), i = ct(e.t - 0.7, e.b + 0.78);
      if (Math.abs(t) > 17.56 || Math.abs(i) > 24.55 || e.l < t && t < e.r && e.t < i && i < e.b) continue;
      let s = ct() < 0.6;
      for (let r = 0; r < ct(2, 8); r++) if (s) Hs(et, ze("mark", ct() > 0.5 ? 10257475 : 7632187), t + ct(-0.23, 0.23), 0.021, i + ct(-0.23, 0.23), ct(0.026, 0.082), ct(0.045, 0.13), 0, -$e / 2, ct(0, 6.2));
      else {
        let a = ct(0.06, 0.29);
        Qs(et, ct() > 0.5 ? 7566906 : 11047755, [t, 0, i], [t + ct(-0.085, 0.085), a, i + ct(-0.085, 0.085)], 0.011, 4);
      }
    }
    ty(), yu(et, true), console.info("Static batches", et.children.length, "labels", $d);
  }
  var jt = [{ name: "KESTREL", kind: "Rifle", mag: 30, dmg: 28, rate: 0.105, spread: 8e-3, aim: 2e-3, move: 0.025, refill: 1.88, fov: 49, pitch: 0.014, tip: -0.629, sight: 0.092, accent: "#ffa446" }, { name: "VOLT", kind: "Compact", mag: 36, dmg: 19, rate: 0.069, spread: 0.014, aim: 5e-3, move: 0.017, refill: 1.44, fov: 54, pitch: 9e-3, tip: -0.441, sight: 0.107, accent: "#7de6ec" }, { name: "HALO", kind: "Precision", mag: 12, dmg: 56, rate: 0.345, spread: 9e-3, aim: 42e-5, move: 0.041, refill: 2.13, fov: 31, pitch: 0.027, tip: -0.781, sight: 0.118, accent: "#d1d9b2" }], $a = [], wc, Tc, Mt = _u(4476247), sn = _u(2435889), vn = Wa(4278607), Ni = xu(7501947), ay = xu(12618568), lu = ru(3421752), fc = xu(3488577), oy = _u(6449520), Ld = ze("_wood", 11424040), cu = ze("_emit"), Qd = ze("_glow");
  function dc(n, e, t, i, s = 4e-3, r = "x") {
    Ce(n, Ni, e, t, i, s, 3e-3, r, 12), Ce(n, fc, e + (r === "x" ? -19e-4 : 0), t, i + (r === "z" ? 19e-4 : 0), s * 0.51, 2e-3, r, 6);
  }
  function On(n, e, t, i, s, r, a) {
    return Ce(n, e, t, i, s, r, a, "z", 20);
  }
  function Dd(n, e, t, i, s, r, a) {
    return Vi(n, $r("ring" + s + "-" + r, () => new Er(s, r, 8, 32)), a, e, t, i);
  }
  function ly(n, e) {
    let t = District.defaults[e].sight, i = e === 1 ? Qd : cu;
    if (e === 0) {
      F(n, sn, 0, 0.049, -0.105, 0.058, 0.026, 0.127, 6e-3), F(n, Mt, 0, 0.066, -0.107, 0.039, 0.012, 0.119, 3e-3, 0, 0.076);
      for (let s = 0; s < 9; s++) F(n, Ni, 0, 0.073, -0.063 - s * 9e-3, 0.029, 15e-4, 1e-3);
      for (let s of [-1, 1]) F(n, Mt, 0.017 * s, t - 0.014, -0.059, 0.024, 0.022, 0.013, 3e-3), Mn(n, ze("_glow"), 9e-3 * s, t - 9e-3, -0.051, 16e-4, 15e-4, 1e-3), Qs(n, Mt, [0.019 * s, 0.01, -0.546], [9e-3 * s, 0.067, -0.503], 6e-3, 10);
      F(n, sn, 0, 0.028, -0.532, 0.024, 0.067, 0.02, 3e-3, 0, 0.045), F(n, Mt, 0, 0.064, -0.531, 0.049, 0.018, 0.021, 4e-3), On(n, Mt, 0, 1e-3, -0.533, 0.023, 0.037), Dd(n, 0, t, -0.53, 0.024, 4e-3, Mt), Ce(n, Ni, 0, t - 0.012, -0.53, 28e-4, 0.023), Mn(n, cu, 0, t - 2e-3, -0.528, 28e-4, 28e-4, 2e-3);
    } else {
      let s = e === 1 ? 0.039 : 0.046;
      if (F(n, sn, 0, 0.066, 5e-3, 0.07, 0.026, 0.102, 5e-3), e === 1) {
        for (let r of [-1, 1]) F(n, Mt, r * 0.037, t - 3e-3, 0.017, 9e-3, 0.074, 0.027, 3e-3, 0, 0, 0.045 * r), F(n, Ni, r * 0.037, t - 3e-3, 0.032, 2e-3, 0.058, 3e-3), F(n, vn, r * 0.029, t - 0.032, 0.016, 0.022, 0.02, 0.047, 6e-3), dc(n, r * 0.029, t - 0.033, 0.041, 4e-3, "z");
        F(n, sn, 0, t + 0.029, 0.017, 0.08, 0.01, 0.025, 4e-3), F(n, Mt, 0, t + 0.031, 0.026, 0.066, 6e-3, 0.016, 2e-3);
      } else {
        for (let a of [-0.151, -0.142, -0.134, -0.098, -0.087, 0.027, 0.054, 0.056, 0.061, 0.072, 0.083, 0.087]) Dd(n, 0, t, a, s, 7e-3, a > 0.04 ? lu : Mt);
        let r = Vi(n, new Tr(s, s, 0.204, 40, 1, true), Mt, 0, t, -0.043, $e / 2);
        for (let a of [-1, 1]) Ce(n, vn, 0.053 * a, t, -0.019, 0.021, 0.027, "x", 20), Ce(n, Mt, 0.067 * a, t, -0.019, 0.016, 0.011, "x", 16);
        Ce(n, Mt, 0, t + 0.052, -0.013, 0.023, 0.026, "y", 20), Ce(n, vn, 0, t + 0.067, -0.013, 0.024, 6e-3, "y", 20);
        for (let a = 0; a < 22; a++) {
          let o = a * ps / 22;
          F(n, Mt, 0.053 * Math.cos(o), t + 0.053 * Math.sin(o), 0.065, 3e-3, 9e-3, 0.048, 1e-3, 0, 0, o);
        }
        for (let a = 0; a < 2; a++) F(n, 1381912, 0, t, -0.124, a ? 0.082 : 86e-5, a ? 86e-5 : 0.082, 1e-3);
      }
      Mn(n, i, 0, t, -0.08, 172e-5, 172e-5, 17e-4);
    }
  }
  function ai(n, e, t, i, s, r) {
    let a = Lt(...t), o = Lt(...i), l = a.clone().lerp(o, 0.5), c = o.sub(a), h = Ce(n, e, l.x, l.y, l.z, s, c.length(), "y", 20, r);
    return h.quaternion.setFromUnitVectors(Lt(0, 1, 0), c.normalize()), h;
  }
  function cy(n, e) {
    let t = tu(8943972), i = ru(5065024), s = tu(2369321), r = ru(3618099), a = tu(5463902), l = xt(n, 0, 0, e === 1 ? -0.211 : -0.273), c = Lt(-0.075, -0.109, 0.112), h = Lt(-0.325, -0.286, 0.438), u = h.clone().sub(c), f = (g) => c.clone().addScaledVector(u, g).toArray();
    ai(l, t, f(-0.07), f(0.27), 0.047, 0.053), ai(l, a, f(0.198), f(1), 0.066, 0.102);
    for (let g of [0.22, 0.285, 0.39, 0.51, 0.68, 0.86]) {
      let _ = 0.06 + g * 0.044;
      ai(l, a, f(g - 0.036), f(g), _, _ + 9e-3), ai(l, a, f(g), f(g + 0.047), _ + 9e-3, _ + 1e-3);
    }
    for (let [g, _, m, d] of [[0.03, 0.059, 0.028, s], [0.06, 0.06, 0.08, i], [0.14, 0.061, 0.017, s], [0.161, 0.058, 0.018, t], [0.184, 0.063, 0.036, s]]) ai(l, d, f(g), f(g + m), _, _ + 1e-3);
    let p = xt(l, ...f(0.087));
    p.rotation.z = 0.48, p.rotation.y = -0.73, F(p, r, 0, 0.061, 0, 0.06, 0.011, 0.035, 4e-3);
    for (let g = -1; g < 2; g++) F(p, t, g * 0.012, 0.068, 0, 4e-3, 2e-3, 0.02);
    Mn(l, t, -0.043, -0.06, 0.049, 0.057, 0.054, 0.081, 0.56, -0.25, 0.39), Mn(l, s, -0.022, -0.058, -8e-3, 0.059, 0.03, 0.064, -0.16);
    for (let g = 0; g < 4; g++) {
      let _ = 0.031 - g * 0.0265, m = 3e-3 * Math.sin(g);
      ai(l, t, [-0.039, -0.059, _], [0.041, -0.052, _ - 0.012], 0.015, 0.013), ai(l, i, [0.041, -0.052, _ - 0.012], [0.049, -6e-3 + m, _ - 0.01], 0.013, 0.014), Mn(l, r, 0.047, -8e-3 + m, _ - 0.012, 0.013, 0.015, 0.014);
    }
    Mn(l, i, -0.081, -0.061, 0.041, 0.021, 0.039, 0.058, 0.51, -0.3, 0.19);
    for (let g = 0; g < 3; g++) Mn(l, r, -0.092, -0.056 - g * 0.012, 0.018 + g * 0.018, 0.012, 0.015, 0.021, 0.37, -0.36, 0.1);
    ai(l, t, [-0.067, -0.04, 0.053], [-0.056, 2e-3, 0.01], 0.024, 0.021), Mn(l, t, -0.054, -4e-3, 0.011, 0.024, 0.025, 0.032, 0.18), ai(l, t, [-0.056, 3e-3, 0.011], [-0.043, 0.017, -0.047], 0.021, 0.017), Mn(l, i, -0.046, 0.014, -0.046, 0.018, 0.018, 0.024, 0.4, -0.14), Mn(l, i, -0.063, 0.012, -5e-3, 0.013, 0.015, 0.031, 0.23, -0.26), Mn(n, t, 0.042, -0.092, 0.095, 0.061, 0.065, 0.068, -0.12, 0.2, 0.3), ai(n, a, [0.068, -0.119, 0.138], [0.302, -0.276, 0.359], 0.064, 0.082);
    for (let g = 0; g < 3; g++) Mn(n, r, -0.018, -0.088 - g * 0.022, 0.053, 0.031, 0.015, 0.016);
  }
  function hy(n) {
    let e = xt(Ui), t = xt(e), i = xt(e), s = xt(e), r = xt(e), a = District.defaults[n], o = n !== 0, l = n === 1, c = a.tip, h = o ? Wa(l ? 4350578 : 10656894) : Ld, u = l ? Qd : cu, f = l ? Wa(5684947) : ay;
    if (F(t, o ? h : Mt, 0, -6e-3, 8e-3, 0.084, 0.09, 0.299, 9e-3), F(t, o ? vn : sn, 0, -0.027, 8e-3, 0.085, 0.037, 0.305, 6e-3), F(t, sn, 0, -0.038, 0.132, 0.089, 0.051, 0.062, 8e-3), F(t, h, 0, -0.031, 0.222, 0.071, 0.077, 0.168, 0.012, 0, -0.14), F(t, lu, 0, -0.108, 0.098, 0.058, 0.151, 0.059, 0.01, 0, -0.252), F(t, sn, 0, -0.073, 0.034, 0.028, 0.011, 0.083, 3e-3), o) {
      F(t, h, 0, 0.028, 8e-3, 0.091, 0.05, 0.311, 0.012), F(t, sn, 0, 0.049, -0.062, 0.054, 0.019, 0.434, 2e-3);
      for (let v = 0; v < 27; v++) F(t, Mt, 0, 0.061, 0.131 - v * 0.0156, 0.05, 8e-3, 8e-3, 1e-3);
      for (let v of [-1, 1]) {
        F(t, Mt, 0.045 * v, 0.018, 0.091, 8e-3, 0.044, 0.106, 3e-3);
        for (let x = 0; x < 7; x++) F(t, vn, 0.049 * v, 0.021, 0.054 + x * 0.012, 4e-3, 0.034, 5e-3, 1e-3, 0, 0.26);
      }
      F(t, vn, 0, 0.022, 0.166, 0.072, 0.05, 0.032, 0.01);
      for (let v = -1; v <= 1; v++) F(t, f, v * 0.012, 0.038, 0.183, 7e-3, 6e-3, 3e-3);
    } else {
      On(t, Mt, 0, 0.022, 3e-3, 0.041, 0.296);
      for (let v of [-0.133, -0.073, 0.07, 0.142]) On(t, v === -0.073 ? vn : Mt, 0, 0.021, v, 0.0426, 7e-3);
      F(t, Mt, 0, 0.027, 0.148, 0.078, 0.047, 0.032, 0.012), On(t, sn, 0, 0.023, 0.151, 0.038, 0.016), F(t, vn, 0, 0.034, 0.164, 0.041, 0.025, 0.015, 5e-3), F(t, fc, 0, 0.032, 0.171, 0.024, 0.012, 8e-3, 3e-3);
      for (let v of [-1, 1]) F(t, Mt, 0.034 * v, 0.021, 7e-3, 0.018, 0.03, 0.28, 6e-3), F(t, Ni, 0.04 * v, 0.035, 7e-3, 3e-3, 22e-4, 0.25), F(t, vn, 0.041 * v, -0.018, -0.019, 9e-3, 0.023, 0.154, 4e-3), F(t, sn, 0.045 * v, -0.018, -0.011, 5e-3, 0.014, 0.117, 2e-3), F(t, Ni, 0.046 * v, -0.013, -0.011, 4e-3, 16e-4, 0.11);
    }
    F(t, sn, -0.044, 9e-3, -0.054, 5e-3, 0.015, 0.152, 2e-3), F(r, oy, -0.048, 9e-3, -0.073, 8e-3, 0.01, 0.088, 2e-3), Ce(r, Ni, -0.065, 9e-3, -0.026, 7e-3, 0.037, "x", 12), Ce(r, vn, -0.084, 9e-3, -0.026, 0.011, 0.018, "x", 12), Ce(r, fc, -0.094, 9e-3, -0.026, 7e-3, 2e-3, "x", 8);
    for (let v of [-0.125, -0.105, 0.057, 0.112, 0.137]) dc(t, -0.043, -0.03, v, 48e-4);
    for (let v of [0.092, 0.115]) dc(t, -0.045, 3e-3, v, 54e-4);
    Ce(t, Mt, -0.047, -0.018, 0.084, 9e-3, 9e-3, "x", 14), F(t, Ni, -0.054, -0.021, 0.099, 8e-3, 8e-3, 0.036, 2e-3, 0, 0.19), Mn(t, u, -0.047, -8e-3, 0.075, 2e-3, 2e-3, 2e-3), F(t, fc, -0.044, -0.027, 1e-3, 4e-3, 0.022, 0.076, 2e-3);
    for (let v = 0; v < 21; v++) F(t, v % 4 === 0 ? f : Ni, -0.0464, -0.026, 0.026 - v * 26e-4, 1e-3, v % 3 === 0 ? 0.012 : 8e-3, 7e-4 + v % 2 * 7e-4);
    let p = l ? -0.326 : n === 2 ? -0.472 : -0.376, g = (-0.145 + p) * 0.5, _ = -p - 0.145;
    if (On(t, Mt, 0, 1e-3, (c - 0.18) * 0.5, 0.016, -c - 0.18), F(t, h, 0, -0.019, g, 0.088, 0.069, _, 0.014), o) {
      F(t, h, 0, 0.022, g, 0.082, 0.061, _, 0.014);
      for (let v of [-1, 1]) {
        for (let x = 0; x < (l ? 6 : 10); x++) F(t, sn, 0.043 * v, 0.021, -0.165 - x * 0.03, 6e-3, 0.016, 0.019, 2e-3), F(t, vn, 0.045 * v, -0.022, -0.165 - x * 0.03, 8e-3, 0.052, 0.011, 2e-3, 0, -0.16);
        F(t, f, 0.046 * v, 4e-3, g, 4e-3, 5e-3, _ - 0.028);
      }
    } else {
      On(t, Ld, 0, 0.018, g, 0.041, _ - 0.011);
      for (let v of [-1, 1]) {
        F(t, sn, 0.04 * v, 5e-3, g, 0.014, 0.013, 0.199, 4e-3);
        for (let x = 0; x < 3; x++) F(t, h, 0.041 * v, 5e-3, -0.199 - x * 0.061, 0.013, 0.022, 0.024, 5e-3);
      }
      On(t, sn, 0, 0.021, -0.391, 0.018, 0.069), Qs(t, Mt, [0, 0.022, -0.416], [0, 1e-3, -0.462], 0.017, 16), On(t, Mt, 0, 0, -0.455, 0.022, 0.051);
    }
    for (let v of [-0.145, p]) F(t, Mt, 0, -4e-3, v, 0.091, 0.105, 0.021, 8e-3), dc(t, -0.047, -0.015, v, 52e-4);
    for (let v = 0; v < 3; v++) On(t, sn, 0, 0, p - 0.017 - v * 0.012, 0.02, 5e-3);
    let m = n === 2 ? 0.154 : 0.076;
    On(t, sn, 0, 0, c + m / 2, n === 2 ? 0.034 : 0.026, m);
    for (let v of [0, 9e-3, m - 9e-3]) On(t, Mt, 0, 0, c + v, n === 2 ? 0.035 : 0.027, 5e-3);
    for (let v = 0; v < 6; v++) F(t, vn, 0, 0.026, c + 0.018 + v * 7e-3, 0.026, 4e-3, 3e-3);
    On(t, f, 0, 0, c + m + 4e-3, 0.021, 7e-3);
    let d = o ? -0.091 : -0.31;
    F(i, vn, 0, -0.079, -0.071, 0.061, 0.091, 0.093, 5e-3, 0, 0.106), F(i, o ? lu : Mt, 0, -0.164, -0.09, 0.061, 0.108, 0.094, 6e-3, 0, -d);
    for (let v = 0; v < 4; v++) F(i, vn, -0.031, -0.164, -0.12 + v * 0.02, 5e-3, 0.108, 7e-3, 2e-3, 0, -d);
    F(i, sn, 0, -0.217, -0.09 + 0.051 * d, 0.069, 0.023, 0.099, 4e-3, 0, -d), F(i, f, 0, -0.192, -0.09 + 0.03 * d, 0.063, 9e-3, 0.096, 1e-3, 0, -d), ly(t, n), cy(s, n);
    for (let v of [t, i, s, r]) yu(v);
    let w = new Is(new Qi({ map: wc, blending: Us, transparent: true, depthWrite: false, opacity: 0.94 }));
    return w.position.set(0, 0, c - 0.025), e.add(w), { root: e, mag: i, left: s, bolt: r, flash: w };
  }
  function Ud() {
    let n = Kn(256), e = n.getContext("2d");
    e.translate(128, 128);
    let t = e.createRadialGradient(0, 0, 2, 0, 0, 128);
    t.addColorStop(0, "#fff"), t.addColorStop(0.14, "#ffffcd"), t.addColorStop(0.29, "#ffca4aee"), t.addColorStop(0.5, "#ff781854"), t.addColorStop(1, "#fa681000"), e.fillStyle = t, e.fillRect(-128, -128, 256, 256);
    for (let i = 0; i < 18; i++) e.rotate(ct(0.24, 0.41)), e.beginPath(), e.moveTo(-13, 9), e.lineTo(0, ct(37, 127)), e.lineTo(14, 10), e.fill();
    wc = new Zn(n), wc.colorSpace = zt, $a = District.defaults.map((i, s) => hy(s)), Tc = new Aa(16752958, 0, 0.98), Ui.add(Tc);
  }
  function uy(n, e) {
    let t = jt[n.kit], i = $a[t.rig];
    for (let I of $a) I.root.visible = I === i;
    let { root: s, flash: r, mag: a, left: o, bolt: l } = i, c = n.zoom, h = 1 - c, u = n.move * h, f = n.bob, p = Math.sin(f) * u, g = n.reload ? 1 - n.reload / t.refill : 0, _ = Math.sin(g * $e), m = Math.sin(Le(n.inspect / 1.48) * $e), d = Math.sin(Le(n.swap / 0.38) * $e), w = n.sprint, v = _ * 0.37 + m * 0.49, x = Le(Math.sin(g * $e) * 2 - 0.62), A = n.kick, T = Math.sin(e * 1.68) * 18e-4;
    s.position.set(qt(0.201, 0, c) + p * 0.012 + n.swayX * 0.012 + _ * 0.025 - m * 0.019, qt(-0.183, -t.sight, c) + h * (T + Math.cos(2 * f) * u * 75e-4) - n.land * 0.018 - A * 6e-3 + n.swayY * 8e-3 - d * 0.31 - _ * 0.056 + m * 0.036 - w * 0.045, qt(-0.411, -0.344, c) + A * 0.032 + _ * 0.062 + u * Math.sin(f * 2) * 4e-3 - m * 0.045), s.rotation.set(0.021 * h + A * 0.045 - w * 0.175 + _ * 0.27 - m * 0.04 - d * 0.56, 0.055 * h + p * 0.019 + m * 0.51 + _ * 0.074 + w * 0.47, -0.028 * h - 0.032 * p - n.swayX * 0.039 - v - w * 0.27, "YXZ"), a.position.set(-0.034 * x, -0.294 * x, 0.055 * x), a.rotation.x = -0.19 * x;
    let C = Math.sin($e * Le((g - 0.06) * 1.22));
    o.position.set(C * 0.027, -x * 0.18 - 0.053 * C, C * 0.172), l.position.z = A * 0.059 + 0.063 * Math.sin($e * Le((g - 0.72) * 5)), r.visible = n.flash > 0, r.material.rotation = cc * 633, r.scale.setScalar((0.29 + Math.sin(e * 40) * 0.049) * (1 - c * 0.54)), Tc.intensity = r.visible ? 0.164 : 0, Tc.position.copy(r.position).applyQuaternion(s.quaternion).add(s.position), lc.position.set(-1.3 * Math.cos(n.yaw) + Math.sin(n.yaw), 2.2, 1.1 * Math.cos(n.yaw) + Math.sin(n.yaw));
    District.look(n, i);
  }
  var fi = ["#63d5ff", "#ff8757"], ja = ["TIDE", "EMBER"], ep = [], tp, np;
  function Nd() {
    let n = Kn(128), e = n.getContext("2d"), t = e.createRadialGradient(64, 64, 3, 64, 64, 64);
    t.addColorStop(0, "#14131ad8"), t.addColorStop(0.46, "#12131c89"), t.addColorStop(1, "#12131c00"), e.fillStyle = t, e.fillRect(0, 0, 128, 128), tp = new ji({ map: new Zn(n), transparent: true, opacity: 0.86, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1 });
    let i = Kn(256), s = i.getContext("2d");
    s.translate(128, 128), s.fillStyle = s.strokeStyle = "rgba(18,26,41,.96)", s.lineCap = "round", s.filter = "blur(3px)";
    function r(a, o, l, c, h) {
      s.beginPath(), s.moveTo(a, o), s.lineTo(l, c), s.lineWidth = h, s.stroke();
    }
    r(-9, 6, -42, -26, 15), r(12, -6, -33, -34, 15), r(-36, -24, -65, -39, 38), r(-51, -49, -69, -28, 28), r(-75, -46, -78, -51, 21), np = new ji({ map: new Zn(i), transparent: true, opacity: 0.36, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1 }), ep = [hu(0), hu(1)];
  }
  function hu(n, e = false) {
    let t = xt(), i = xt(t), s = xt(), r = xt(), a = xt(), o = xt(), l = (x) => ze("_body", x), c = l(n ? 13001529 : 3174295), h = l(n ? 16743482 : 5228287), u = l(n ? 10387549 : 5465977), f = l(n ? 5721922 : 3688017), p = l(n ? 8549987 : 5464426), g = l(2501941), _ = l(3487799), m = l(6449516), d = l(11445902);
    function w(x, A, T, C, I, b, M, R, V = 0, L = 0, z = 0) {
      Vi(x, $r(e ? "largeOval" : "oval", () => new Ps(1, e ? 24 : 10, e ? 16 : 7)), A, T, C, I, V, L, z).scale.set(b, M, R);
    }
    function v(x, A, T, C, I, b = 1) {
      let M = Lt(...T), R = Lt(...C), V = M.clone().lerp(R, 0.5), L = R.sub(M), z = Ce(x, A, ...V.toArray(), I, L.length(), "y", 10, b * I);
      return z.quaternion.setFromUnitVectors(Lt(0, 1, 0), L.normalize()), z;
    }
    w(i, u, 0, 0.055, 0, 0.205, 0.157, 0.155), w(i, c, 0, 0.353, -0.02, 0.237, 0.323, 0.156, 0.075), F(i, f, 0, 0.359, -0.024, 0.395, 0.406, 0.321, 0.017), F(i, g, 0, 0.424, -0.179, 0.34, 0.25, 0.052, 0.011), F(i, p, 0, 0.446, -0.203, 0.31, 0.166, 0.03, 8e-3), F(i, h, 0, 0.474, -0.223, 0.17, 0.049, 0.012);
    for (let x = 0; x < 4; x++) {
      let A = (x - 1.5) * 0.087;
      F(i, f, A, 0.303, -0.205, 0.079, 0.178, 0.087, 7e-3), F(i, p, A, 0.363, -0.245, 0.082, 0.067, 0.026, 4e-3), F(i, g, A, 0.335, -0.259, 0.024, 0.044, 0.01);
    }
    F(i, f, 0, 0.376, 0.193, 0.333, 0.414, 0.149, 0.018), F(i, p, 0, 0.397, 0.279, 0.282, 0.205, 0.059, 0.012), F(i, h, 0, 0.427, 0.31, 0.204, 0.065, 0.01);
    for (let x of [-1, 1]) F(i, g, 0.145 * x, 0.502, -0.058, 0.076, 0.201, 0.267, 0.016, 0, 0.023, 0.11 * x), F(i, p, 0.145 * x, 0.555, -0.192, 0.071, 0.077, 0.022), F(i, g, 0.129 * x, 0.32, 0.271, 0.038, 0.321, 0.061), F(i, f, 0.218 * x, 0.129, 0.033, 0.081, 0.139, 0.195, 0.011), F(i, p, 0.23 * x, 0.171, 0.033, 0.073, 0.047, 0.203), F(i, _, x * 0.181, 0.435, 0.17, 0.063, 0.193, 0.077, 6e-3);
    Ce(i, g, 0.168, 0.66, 0.214, 8e-3, 0.362, "y", 6), F(i, g, 0, 0.139, 0, 0.441, 0.082, 0.31, 0.012), F(i, m, 0, 0.124, -0.166, 0.095, 0.069, 0.025), Ce(i, g, 0, 0.592, -0.045, 0.097, 0.134, "y", 12), w(s, g, 0, 0, -0.026, 0.142, 0.178, 0.147), w(s, f, 0, 0.077, -0.025, 0.168, 0.128, 0.178), w(s, p, 0, 0.097, -0.026, 0.161, 0.117, 0.171), F(s, h, 0, 0.103, -0.023, 0.063, 0.026, 0.313, 6e-3), F(s, _, 0, 0.073, -0.18, 0.105, 0.064, 0.061, 7e-3), F(s, g, 0, 0.043, -0.158, 0.298, 0.036, 0.124, 9e-3), F(s, _, 0, -7e-3, -0.158, 0.287, 0.101, 0.099, 0.014), w(s, ze("_visor", n ? 12615740 : 6267327), 0, 2e-3, -0.181, 0.137, 0.046, 0.043), F(s, g, 0, -0.067, -0.154, 0.137, 0.086, 0.089, 0.015);
    for (let x of [-1, 1]) w(s, _, x * 0.14, -6e-3, -0.012, 0.046, 0.079, 0.062), F(s, p, x * 0.17, -3e-3, -0.015, 0.031, 0.092, 0.086, 0.01), v(s, p, [0.104 * x, -0.03, -0.128], [x * 0.064, -0.105, -0.192], 0.017), Ce(s, m, x * 0.073, -0.084, -0.189, 0.033, 0.024, "z", 8), Ce(s, g, x * 0.073, -0.084, -0.205, 0.024, 0.021, "z", 8), F(s, h, 0.155 * x, 0.084, -0.012, 0.014, 0.034, 0.147);
    for (let x of [-1, 1]) {
      let A = [x * 0.237, 1e-3, 0], T = [x === 1 ? 0.312 : -0.235, x === 1 ? -0.208 : -0.235, x === 1 ? -0.094 : -0.244], C = [x === 1 ? 0.114 : 0.052, -0.062, x === 1 ? -0.324 : -0.587];
      v(r, c, A, T, 0.091, 0.82), w(r, c, ...A, 0.099, 0.102, 0.099), v(r, h, A.map((I, b) => qt(I, T[b], 0.21)), A.map((I, b) => qt(I, T[b], 0.44)), 0.098, 0.938), w(r, f, ...T, 0.082, 0.081, 0.086), v(r, u, T, C, 0.073, 0.724), v(r, g, T.map((I, b) => qt(I, C[b], 0.733)), C, 0.061, 0.988), w(r, _, ...C, 0.065, 0.068, 0.089);
    }
    if (e) {
      for (let x of [-1, 1]) {
        for (let T = 0; T < 4; T++) {
          F(i, p, 0.185 * x, 0.215 + T * 0.058, 2e-3, 0.059, 0.027, 0.282, 4e-3);
          for (let C = 0; C < 4; C++) F(i, g, 0.218 * x, 0.215 + T * 0.058, -0.101 + C * 0.066, 6e-3, 0.029, 5e-3);
        }
        F(i, g, x * 0.166, 0.552, -0.19, 0.057, 0.09, 0.023, 4e-3);
        for (let T of [-1, 1]) F(i, m, x * 0.166, 0.552 + T * 0.026, -0.204, 0.049, 8e-3, 9e-3);
        for (let T = 0; T < 5; T++) F(i, d, x * 0.137, 0.326 + T * 0.031, -0.258, 8e-3, 6e-3, 3e-3);
        let A = x * 0.146;
        w(s, f, A, 0.031, -0.073, 0.029, 0.072, 0.093), F(s, g, 0.165 * x, 0.087, -7e-3, 0.028, 0.047, 0.145, 9e-3);
        for (let T = 0; T < 5; T++) F(s, m, 0.18 * x, 0.089, -0.059 + T * 0.025, 4e-3, 0.026, 9e-3, 1e-3, 0, -0.2);
        v(s, g, [0.177 * x, -0.016, 0.033], [0.177 * x, 0.117, 0.044], 0.01);
        for (let T = 0; T < 3; T++) F(s, p, 0.186 * x, -0.034 + T * 0.023, -0.017, 8e-3, 9e-3, 0.042, 2e-3);
        for (let T = 0; T < 3; T++) F(s, m, 0.077 * x, -0.069 - T * 0.014, -0.222, 0.031, 3e-3, 6e-3);
        F(s, Wa(6713720), 0.058 * x, 0.048, -0.206, 0.102, 0.011, 0.016, 3e-3, x * 0.17), F(s, g, 0, 1e-3, -0.206, 0.01, 0.05, 0.014, 2e-3);
        for (let T = 0; T < 3; T++) F(s, m, x * 0.119, 0.023 - T * 0.021, -0.204, 0.012, 6e-3, 4e-3);
      }
      v(s, g, [-0.168, -0.04, -0.037], [-0.146, -0.116, -0.219], 5e-3), w(s, g, -0.137, -0.113, -0.226, 0.023, 0.014, 0.021);
      for (let x = -2; x <= 2; x++) F(s, m, x * 0.016, 0.082, -0.212, 9e-3, 0.021, 6e-3, 1e-3);
      for (let x = 0; x < 3; x++) F(s, p, 0, -0.055 - x * 0.024, -0.205, 0.079, 6e-3, 0.014);
      w(r, f, -0.267, -0.013, -0.021, 0.087, 0.073, 0.102, -0.049), F(r, g, -0.348, -0.025, -0.037, 0.012, 0.079, 0.11, 5e-3, 0, 0.635);
      for (let x = 0; x < 3; x++) F(r, x === 1 ? h : d, -0.356, -0.026 - x * 0.012, -0.056 + x * 0.021, 6e-3, 0.029, 0.012, 1e-3, 0, 0.62);
      for (let x = 0; x < 6; x++) {
        let A = 0.19 + 0.096 * x, T = [-0.235, -0.235, -0.244], C = [0.052, -0.062, -0.587], I = (b) => T.map((M, R) => qt(M, C[R], b));
        v(r, x % 2 ? c : u, I(A), I(A + 0.023), 0.07 - A * 0.021, 1.04);
      }
      v(r, g, [-0.027, -0.105, -0.487], [2e-3, -0.088, -0.524], 0.064, 0.96), v(r, p, [-0.018, -0.098, -0.498], [-0.012, -0.094, -0.504], 0.066), w(r, _, 0.027, -0.067, -0.552, 0.056, 0.053, 0.051);
      for (let x = 0; x < 4; x++) w(r, p, 0.067, -0.058, -0.531 - x * 0.024, 0.041, 0.021, 0.017), w(r, g, 0.12, -0.091 + x * 0.019, -0.319, 0.043, 0.012, 0.032);
      w(r, _, 0.037, -1e-3, -0.542, 0.022, 0.025, 0.061, -0.27, 0.21);
    } else {
      F(r, g, 0.096, 0.025, -0.322, 0.092, 0.108, 0.413, 6e-3), F(r, m, 0.096, 0.091, -0.316, 0.067, 0.052, 0.13, 6e-3), F(r, c, 0.096, 0.014, -0.555, 0.092, 0.109, 0.191, 6e-3), Ce(r, _, 0.096, 0.018, -0.731, 0.021, 0.246, "z", 10), Ce(r, g, 0.096, 0.018, -0.862, 0.032, 0.081, "z", 12), F(r, _, 0.096, -0.116, -0.437, 0.067, 0.188, 0.104, 3e-3, 0, 0.2), F(r, _, 0.096, 0.075, -0.65, 0.033, 0.066, 0.034);
      for (let x = 0; x < 5; x++) F(r, m, 0.096, 0.072, -0.469 - x * 0.025, 0.081, 0.01, 0.011);
      for (let x of [-1, 1]) F(r, _, 0.096 + x * 0.041, 0.015, -0.542, 0.019, 0.036, 0.109);
    }
    v(a, u, [0, 0.019, 0], [0, -0.4, 0], 0.115, 0.756), w(a, u, 0, -0.113, 3e-3, 0.114, 0.191, 0.128), F(a, f, 0, -0.19, -0.095, 0.165, 0.156, 0.075, 9e-3), F(a, p, 0, -0.142, -0.119, 0.168, 0.055, 0.052);
    for (let x of [-0.239, -0.305]) Ce(a, _, 0, x, 0, 0.108, 0.033, "y", 10);
    w(o, f, 0, 0, 0, 0.098, 0.1, 0.108), w(o, p, 0, 0, -0.069, 0.083, 0.105, 0.058), v(o, u, [0, -0.046, 0], [0, -0.353, 0], 0.094, 0.78), Ce(o, f, 0, -0.153, 0, 0.093, 0.042, "y", 10), Ce(o, _, 0, -0.321, 0, 0.09, 0.201, "y", 10), F(o, _, 0, -0.393, -0.059, 0.173, 0.116, 0.286, 0.016), F(o, g, 0, -0.449, -0.061, 0.184, 0.033, 0.287, 5e-3);
    for (let x = 0; x < 4; x++) F(o, p, 0, -0.263 - x * 0.027, -0.086, 0.099, 0.012, 0.017);
    for (let x of [i, s, r, a, o]) yu(x, false, true);
    return { core: i, head: s, arms: r, thigh: a, shin: o };
  }
  function ip(n, e = false) {
    let t = xt(_n), i = xt(t), s = xt(i), r = e ? hu(n, true) : ep[n], a = r.head.clone(), o = r.arms.clone(), l = [];
    s.add(r.core.clone(), a, o), a.position.set(0, 0.74, -0.08), o.position.set(0, 0.53, -0.056);
    for (let p of [-1, 1]) {
      let g = r.thigh.clone(), _ = r.shin.clone();
      i.add(g), g.add(_), g.position.x = 0.119 * p, g.rotation.z = p * 0.114, _.position.y = -0.399, l.push([g, _, p]);
    }
    let c = new Is(new Qi({ map: wc, transparent: true, blending: Us, depthWrite: false }));
    c.position.set(0.096, 0.018, -0.93), c.scale.setScalar(0.428), o.add(c);
    let h = new $t(au, tp);
    h.rotation.x = -$e / 2, h.scale.set(1.38, 1.15, 1), t.add(h);
    let u = new $t(au, np);
    u.rotation.x = -$e / 2, u.scale.set(3.12, 3.12, 1), u.position.y = 0.019, t.add(u);
    let f = [];
    if (e) for (let [p, g] of $a.entries()) {
      let _ = xt(o, 0.096, 0.014, p === 1 ? -0.345 : -0.287);
      for (let m of [0, 1, 3]) _.add(g.root.children[m].clone());
      _.scale.setScalar(1.09), f.push(_);
    }
    return { base: t, upper: s, hip: i, head: a, arms: o, legs: l, shade: h, flash: c, showcaseKits: f, cast: u };
  }
  function sp(n, e) {
    let { base: t, hip: i, upper: s, arms: r, head: a, legs: o, shade: l, flash: c } = n.model, h = n.hp <= 0, u = h ? Le((2.25 - n.respawn) * 2.6) : 0, f = n.crouch, p = n.bob, g = n.move, _ = Math.sin(p) * g;
    t.position.set(n.x, n.y, n.z), t.rotation.y = -n.yaw, i.position.y = 0.874 - 0.47 * f + 0.023 * Math.cos(2 * p) * g + 3e-3 * Math.sin(e * 3 + n.id) - 0.685 * u, i.rotation.x = -u * 1.51, s.rotation.x = n.pitch * 0.31 + 0.07 - 0.11 * f + n.kick * 0.02, s.rotation.z = -0.043 * _ - 0.05 * n.lean, a.rotation.x = n.pitch * 0.36, r.rotation.x = n.pitch * 0.67 + n.kick * 0.092 - 0.63 * Math.sin($e * n.reload / jt[n.kit].refill) - 0.08 * _ - 0.078;
    for (let [d, w, v] of o) {
      let x = n.ground ? 0 : 0.38;
      d.rotation.x = 0.19 + v * (0.11 + _ * 0.67) + f * 0.98 + x * (v === 1 ? 0.77 : 1.92), w.rotation.x = -0.37 - 1.63 * f - 0.6 * Math.max(0, v * Math.cos(p)) * g - x - 0.55 * u;
    }
    c.visible = n.flash > 0 && n.hp > 0, l.position.y = 0.023, l.visible = n.ground;
    let m = n.model.cast;
    m.rotation.z = n.yaw, m.scale.setScalar(3.12 - 0.9 * f - 1.38 * u), m.visible = n.ground && n.y < 0.2, n.model.showcaseKits.length || (n.model.arms.scale.z = jt[n.kit].rig === 2 ? 1.14 : jt[n.kit].rig === 1 ? 0.85 : 1);
  }
  var Tt, Wr, Ya, Qa, Ec = {}, Fr;
  function Dc() {
    if (window.AudioContext) {
      if (Tt) {
        Tt.state === "suspended" && Tt.resume().catch(() => {
        });
        return;
      }
      try {
        let t = function(s, r, a) {
          let o = Tt.createBuffer(1, Math.ceil(r * e), e), l = o.getChannelData(0), c = 0, h = 0, u = 0;
          for (let f = 0; f < l.length; f++) {
            let p = f / e, g = Math.random() * 2 - 1;
            c += (g - c) * 0.06, h += (g - h) * 0.36, u += (g - u) * 0.016, l[f] = Math.tanh(a(p, g, c, h, u)) * Le((r - p) * 50);
          }
          Ec[s] = o;
        };
        Tt = new AudioContext(), Wr = Tt.createGain();
        let n = Tt.createDynamicsCompressor();
        n.threshold.value = -14, n.knee.value = 12, n.ratio.value = 5, n.attack.value = 4e-3, n.release.value = 0.16, Wr.connect(n), n.connect(Tt.destination), Qa = Tt.createGain(), Qa.connect(Tt.destination);
        let e = Tt.sampleRate;
        for (let s of [0, 1, 2]) {
          let r = [104, 145, 72][s], a = [0.93, 0.59, 1.26][s];
          t("fire" + s, a, (o, l, c, h, u) => {
            let f = o / a, p = 1.87 * (l - h) * Math.exp(-o * 137) + h * 1.61 * Math.exp(-f * 47), g = (Math.sin(ps * o * (r + 104 * Math.exp(-o * 66))) * 0.91 + 4.5 * c) * Math.exp(-f * 28), _ = u * 5.2 * Math.exp(-f * 5.2) + c * 1.8 * Math.exp(-f * 7.6);
            return p + g + _ + (h + 0.84 * c) * (Math.exp(-Math.abs(o - 0.096) * 70) * 0.39 + Math.exp(-Math.abs(o - 0.159) * 39) * 0.21);
          });
        }
        t("step", 0.25, (s, r, a, o, l) => (a * 1.3 + 0.123 * o) * Math.exp(-s * 21) + r * 0.08 * Math.exp(-Math.abs(s - 0.078) * 40) + 0.105 * Math.sin(s * 450) * Math.exp(-s * 30)), t("jump", 0.21, (s, r, a, o) => a * Math.sin(s * 18) * 0.69 + o * Math.exp(-s * 30) * 0.17), t("land", 0.36, (s, r, a, o, l) => (0.4 * Math.sin(s * (362 - s * 140)) + 1.33 * a + 0.3 * o) * Math.exp(-s * 18) + a * 0.19), t("reload", 0.6, (s, r, a, o) => ((r - o) * 0.6 + 1.4 * a + 0.14 * Math.sin(s * 3130)) * (Math.exp(-s * 61) + 0.6 * Math.exp(-Math.abs(s - 0.15) * 63) + 0.88 * Math.exp(-Math.abs(s - 0.42) * 90))), t("ready", 0.28, (s, r, a, o) => (0.65 * r + 0.29 * Math.sin(s * 5700) + 0.43 * Math.sin(s * 2122)) * Math.exp(-s * 43) + Math.exp(-Math.abs(s - 0.075) * 82) * o), t("swap", 0.31, (s, r, a, o) => a * 0.59 + Math.exp(-Math.abs(s - 0.178) * 94) * o * 0.9), t("impact", 0.19, (s, r, a, o) => (r - o) * Math.exp(-s * 31) * 0.5 + Math.sin(s * 9623) * Math.exp(-s * 34) * 0.16), t("hit", 0.132, (s, r, a, o) => (r * 0.54 + Math.sin(s * 5812) * 0.21 + Math.sin(s * 3910) * 0.36) * Math.exp(-s * 47)), t("score", 0.37, (s, r, a, o) => (Math.sin(s * 8240) * 0.23 + Math.sin(s * 6280) * 0.12 + o * 0.82) * Math.exp(-s * 15) + 0.42 * Math.sin(s * 680) * Math.exp(-s * 47)), t("hurt", 0.289, (s, r, a, o) => 1.5 * (a * 1.6 + 0.48 * Math.sin(s * 256)) * Math.exp(-s * 13)), t("ui", 0.095, (s, r, a, o) => (o + 0.21 * Math.sin(s * 6119)) * Math.exp(-s * 66)), t("air", 5, (s, r, a, o, l) => (l + 0.09 * a) * (0.3 + 0.11 * Math.sin(s * ps / 5)));
        let i = Tt.createBufferSource();
        i.buffer = Ec.air, i.loop = true, Ya = Tt.createGain(), i.connect(Ya), Ya.connect(Wr), i.start(), ms();
      } catch (n) {
        console.warn("Audio disabled", n);
      }
    }
  }
  function fy() {
    if (Fr || !Tt) return;
    let n = Tt.sampleRate, e = 0.204, t = Tt.createBuffer(1, Math.floor(n * e * 64), n), i = t.getChannelData(0), s = [[48, 52, 55, 60, 64, 55, 60, 64], [48, 50, 57, 62, 65, 57, 62, 65], [47, 50, 55, 62, 65, 55, 62, 65], [48, 52, 55, 60, 64, 55, 60, 64]];
    for (let r = 0; r < 64; r++) {
      let a = s[r >> 4][r % 8], o = ps * 440 * 2 ** ((a - 69) / 12), l = r % 8 <= 1 ? 1.62 : 0.91;
      for (let c = 0; c < n * 2.4; c++) {
        let h = c / n, u = (1 - Math.exp(-h * 102)) * Math.exp(-h * 4.3 / l);
        i[(Math.floor(r * e * n) + c) % i.length] += 0.118 * u * (Math.sin(h * o) + 0.25 * Math.sin(h * o * 2.002) + 0.116 * Math.sin(h * o * 3.006));
      }
    }
    Fr = Tt.createBufferSource(), Fr.buffer = t, Fr.loop = true, Fr.connect(Qa), Fr.start();
  }
  function ms() {
    !Tt || !Wr || !Qa || (Ge.theme && fy(), Wr.gain.setTargetAtTime(Ge.volume / 100, Tt.currentTime, 0.04), Qa.gain.setTargetAtTime(Je === "menu" ? Ge.theme * 6e-3 : 0, Tt.currentTime, 0.15), Ya && Ya.gain.setTargetAtTime(Je === "play" ? 0.49 : 0.09, Tt.currentTime, 0.18));
  }
  function xn(n, e = null, t = 1) {
    if (!Tt || !Ec[n] || Ge.volume <= 0 || Tt.state === "suspended") return;
    let i = 1, s = 0, r = 1;
    if (e && rt.length && !rt.includes(e)) {
      let c = rt[0];
      rt.length > 1 && Dt(e, rt[1]) < Dt(e, c) && (c = rt[1]);
      let h = Dt(e, c);
      if (i = Le(2.86 / (2.26 + h), 0.032, 0.74), n === "step" && h > 13) return;
      s = Math.sin(Math.atan2(e.x - c.x, c.z - e.z) - c.yaw) * 0.83, r = 1 - Le(h / 300, 0, 0.19);
    }
    let a = Tt.createBufferSource(), o = Tt.createGain(), l = Tt.createStereoPanner();
    if(n.startsWith("fire") && e) r *= jt[e.kit]?.tone || 1;
    a.buffer = Ec[n], a.playbackRate.value = dn(0.94, 1.058) * r, o.gain.value = i * t * (n.startsWith("fire") ? 0.74 : 1), l.pan.value = s, a.connect(o), o.connect(l), l.connect(Wr), a.start();
  }
  var Je = "loading", Ke = [], rt = [], an = [0, 0], qs = [], dy = [], er = 300, Vt = 0, zn = 0, Oi = -1, Ie = { mode: "solo", size: 4, level: 1, target: 30, together: false, kit: 0 }, Ge = { volume: 57, theme: 0, quality: "Auto", finish: "Factory", sens: 100, fov: 72, marker: "Mint", showFps: false, motion: 78, assist: true, flip: false }, rn = { xp: 0, rounds: 0, wins: 0, kills: 0, deaths: 0, best: 0, hits: 0, shots: 0, history: [] }, Mu = true, py = { ...Ge }, my = JSON.stringify(rn), rp = "yardline.pier9.v1";
  try {
    let n = JSON.parse(localStorage.getItem(rp) || "{}");
    Object.assign(Ge, n.prefs), Object.assign(rn, n.profile), n.config && Object.assign(Ie, n.config, { mode: "solo" });
  } catch {
    Mu = false;
  }
  function eo() {
    if (District.online()) { District.scheduleSync(); return; }
    try {
      localStorage.setItem(rp, JSON.stringify({ profile: rn, prefs: Ge, config: Ie }));
    } catch {
      Mu = false;
    }
  }
  var gy = ["Mako", "Axel", "Scout", "Iris", "Rio", "Bolt", "Echo", "Hawk", "Tess", "Dune", "North", "Mars"], ap = [{ lag: 0.54, turn: 3.6, error: 0.048, burst: 4.25, run: 0.67 }, { lag: 0.32, turn: 6.4, error: 0.027, burst: 6.7, run: 0.81 }, { lag: 0.186, turn: 10, error: 0.014, burst: 8.2, run: 0.96 }], _y = 2.25, op = 0.314, Jn = (n) => n.y + 1.626 - n.crouch * 0.47, ki = (n) => Lt(n.x, Jn(n), n.z), xy = [[-0.57, 20.34], [5.82, 20.94], [-5.52, 21.49], [14.18, 21.1], [-14.5, 19.85], [1.44, 23.22], [-8.48, 22.33], [7.4, 14.21], [-12.9, 18.97], [14.51, 12.83]];
  function lp(n, e, t = 100, i = 0) {
    let s = 1 / (e.x || 1e-10), r = 1 / (e.y || 1e-10), a = 1 / (e.z || 1e-10);
    for (let o of kn) {
      let l = ((s > 0 ? o.l - i : o.r + i) - n.x) * s, c = ((s > 0 ? o.r + i : o.l - i) - n.x) * s;
      if (l > t || c < 0) continue;
      let h = ((a > 0 ? o.t - i : o.b + i) - n.z) * a, u = ((a > 0 ? o.b + i : o.t - i) - n.z) * a;
      h > t || u < 0 || l > u || h > c || (l = Math.max(l, h, ((r > 0 ? o.min : o.h) - n.y) * r, 0), c = Math.min(c, u, ((r > 0 ? o.h : o.min) - n.y) * r), c >= l && l < t && (t = l));
    }
    return e.y < 0 && (t = Math.min(t, -n.y / e.y)), t;
  }
  function qr(n, e, t = 0) {
    let i = e.clone().sub(n), s = i.length();
    return !s || lp(n, i.divideScalar(s), s, t) >= s - 2e-3;
  }
  function Ac(n, e) {
    return qr(Lt(n.x, 0.36, n.z), Lt(e.x, 0.36, e.z), 0.335);
  }
  function yy(n, e, t = 0.348) {
    return Math.abs(n) < 17.32 && Math.abs(e) < 24.36 && !kn.some((i) => n > i.l - t && n < i.r + t && e > i.t - t && e < i.b + t);
  }
  var fn = [], Ws = [], ka = [];
  function vy() {
    fn = [];
    for (let e of kn) for (let t of [e.l - 0.48, e.r + 0.48]) for (let i of [e.t - 0.48, e.b + 0.48]) yy(t, i, 0.38) && !fn.some((s) => Dt(s, { x: t, z: i }) < 0.24) && fn.push({ x: t, z: i });
    let n = fn.length;
    for (let e = 0; e < n; e++) {
      Ws[e] = new Float32Array(n).fill(1e5), ka[e] = new Int16Array(n).fill(-1);
      for (let t = 0; t < n; t++) Ac(fn[e], fn[t]) && (Ws[e][t] = Dt(fn[e], fn[t]), ka[e][t] = t);
    }
    for (let e = 0; e < n; e++) for (let t = 0; t < n; t++) for (let i = 0; i < n; i++) {
      let s = Ws[t][e] + Ws[e][i];
      s + 1e-3 < Ws[t][i] && (Ws[t][i] = s, ka[t][i] = ka[t][e]);
    }
  }
  function My(n, e) {
    if (Ac(n, e)) return [{ x: e.x, z: e.z }];
    let t = (c) => fn.map((h, u) => ({ d: Dt(h, c), i: u })).sort((h, u) => h.d - u.d).slice(0, 28).filter((h) => Ac(c, fn[h.i])).slice(0, 8), i = t(n), s = t(e), r = 1e5, a = -1, o = -1, l = [];
    i.length || (i = fn.map((c, h) => ({ d: Dt(c, n), i: h })).sort((c, h) => c.d - h.d).slice(0, 1)), s.length || (s = fn.map((c, h) => ({ d: Dt(c, e), i: h })).sort((c, h) => c.d - h.d).slice(0, 2));
    for (let c of i) for (let h of s) {
      let u = c.d + Ws[c.i][h.i] + h.d;
      u < r && (r = u, a = c.i, o = h.i);
    }
    if (a !== -1) for (l.push(fn[a]); a !== o && l.length < 32 && (a = ka[a][o], !(a < 0)); ) l.push(fn[a]);
    return l.push({ x: e.x, z: e.z }), l;
  }
  function Sy(n, e, t, i) {
    let s = { team: n, id: t, human: e, startIndex: i, slot: 0, modelTeam:n, name: e === 1 ? "Player 1" : e === 2 ? "Player 2" : gy[t], kills: 0, deaths: 0, shots: 0, hits: 0, streak: 0, best: 0, headshots: 0, kit: e ? Ie.kit : 0, model: ip(n), x: 0, z: 0, hp: 0 };
    return Ke.push(s), s;
  }
  function cp(n, e = false) {
    let t = n.team === 0 ? 1 : -1, i = xy.map(([r, a]) => ({ x: r * t, z: a * t })), s = i[n.startIndex];
    if (!e) {
      let r = -1e9;
      for (let a of i) {
        let o = dn(0, 4);
        for (let l of Ke) if (l !== n && l.hp > 0) {
          let c = Dt(l, a);
          if (c < 2.42 && (o -= 80), !District.enemy(l, n)) continue;
          o += Math.min(c, 20) * 0.36, qr(ki(l), Lt(a.x, 1.45, a.z)) && (o -= c < 12 ? 27 : 8);
        }
        o > r && (r = o, s = a);
      }
    }
    Object.assign(n, { ...s, y: 0, vx: 0, vy: 0, vz: 0, ground: true, crouch: 0, zoom: 0, bob: 0, land: 0, move: 0, kick: 0, flash: 0, swayX: 0, swayY: 0, lean: 0, sprint: 0, inspect: 0, yaw: n.team ? $e : 0, pitch: 0, hp: 100, jumpLatch: false, reload: 0, swap: 0, ammo: Array.from({length:80},(_,id)=>jt[id]?.mag||0), cool: 0, burst: 0, respawn: 0, hurt: 0, hit: 0, hurtAngle: 0, hitType: 0, safe: e ? 1.02 : 1.67, lastHit: -12, lastFire: -13, killer: "", badge: "", badgeTime: 0, recover: 0, step: 0, kicker: 0, spread: 0, flinch: 0, brain: { foe: null, look: dn(0.04, 0.27), route: [], plan: 0, dir: 1, strafe: 0, reaction: 0, burst: 0, break: 0, stuck: 0, stall: 0, last: { ...s }, lane: n.startIndex === 3 ? 15 * t : n.startIndex === 4 ? -15 * t : 0, alert: null, seen: 0 } });
    District.spawn(n, e);
  }
  function by(n) {
    Ie = { ...n }, hp(), an = [0, 0], qs = [], dy = [], er = 300, Vt = 0, zn = 2.4, Oi = -1;
    District.start();
    let e = Ie.mode !== "solo", t = e && Ie.together;
    t && (Ie.size = Math.max(2, Ie.size));
    for (let i = 0; i < Ie.size; i++) for (let s = 0; s < 2; s++) Sy(s, !i && !s ? 1 : e && (t && i === 1 && s === 0 || !t && i === 0 && s === 1) ? 2 : 0, Ke.length, i);
    rt = [Ke.find((i) => i.human === (tr() ? 2 : 1))];
    for (let i of Ke) cp(i, true);
    District.ready();
    bp(), Uc();
  }
  function hp() {
    for (let n of Ke) _n.remove(n.model.base), n.box?.children.forEach(g => g.geometry.dispose()), n.model.flash.material.dispose();
    Ke = [], rt = [];
  }
  function Cc(n) {
    let e = op;
    for (let t of kn) {
      if (n.y >= t.h - 1e-3 || n.x <= t.l - e || n.x >= t.r + e || n.z <= t.t - e || n.z >= t.b + e) continue;
      let i = n.x - Le(n.x, t.l, t.r), s = n.z - Le(n.z, t.t, t.b), r = Math.hypot(i, s);
      r < e && r > 1e-5 && (n.x += i * (e - r) / r, n.z += s * (e - r) / r);
    }
    n.x = Le(n.x, -17.34, 17.34), n.z = Le(n.z, -24.34, 24.34);
  }
  function wy(n) {
    let e = 0;
    for (let t of kn) n.y + 6e-3 >= t.h && Qh(n.x - Le(n.x, t.l, t.r)) + Qh(n.z - Le(n.z, t.t, t.b)) < Qh(op - 0.012) && (e = Math.max(e, t.h));
    return e;
  }
  function Ty(n, e) {
    let t = n.brain, i = ap[Ie.level], s = { x: 0, z: 0, yaw: n.yaw, pitch: n.pitch, kit: -1 };
    if (n.blind > Vt) { t.foe=null; t.look=.14; return s; }
    if (t.look -= e, t.plan -= e, t.strafe -= e, t.break -= e, t.reaction -= e, t.look <= 0) {
      t.look = dn(0.092, 0.162);
      let a = null, o = 999;
      for (let l of Ke) if (l.hp > 0 && District.enemy(l,n) && l.safe <= 0.2) {
        let c = Dt(l, n), h = Math.abs(mi(Math.atan2(l.x - n.x, n.z - l.z) - n.yaw)), u = Vt - l.lastFire < 0.95;
        if (h > 1.51 && c > 5.8 && !u && l !== t.foe && t.alert !== l) continue;
        let f = c + h * 3 - (l === t.foe ? 7 : 0) - (l === t.alert ? 4 : 0);
        f < o && !District.obscured(n,l) && qr(ki(n), Lt(l.x, Jn(l) - 0.125, l.z)) && (a = l, o = f);
      }
      a !== t.foe && (t.reaction = i.lag * dn(0.8, 1.37), t.foe = a, t.burst = 0, t.plan = 0), a && (t.seen = Vt, t.alert = a);
    }
    let r = n.prop || (n.meleeOnly && t.foe && Dt(t.foe,n)>1.6) || (District.modeIs(14) && !n.ammo[n.kit]) ? null : t.foe;
    if (r && r.hp > 0 && t.break < 0.68) {
      let a = Dt(r, n), o = Math.atan2(r.x - n.x, n.z - r.z), l = Math.atan2(Jn(r) - Jn(n) - 0.267 + Math.sin(Vt * 4.2 + n.id) * 0.069, a), c = mi(o - n.yaw);
      s.yaw = n.yaw + Le(c, -e * i.turn, e * i.turn), s.pitch = ci(n.pitch, l, 12, e), t.strafe <= 0 && (t.strafe = dn(0.45, 1.65), t.dir = (Math.random() < 0.5 ? -1 : 1) * dn(0.45, 1)), s.x = t.dir * i.run, s.z = (a > 15 ? 0.78 : a < 4 ? -0.77 : 0.12) * i.run, (n.hp < 38 || n.reload > 0) && !t.seeking && (t.seeking = true, t.foe = null, t.plan = 0, t.break = 1.21), s.crouch = a > 14 && Math.sin(Vt * 3 + n.id) > 0.63, s.aim = a > 11, s.fire = t.reaction <= 0 && Math.abs(c) < 0.17 && t.break <= 0 && Math.abs(l - n.pitch) < 0.15, t.burst > i.burst * (jt[n.kit].rig === 2 ? 0.27 : 1) && (t.break = dn(0.22, 0.61), t.burst = 0, s.fire = false);
    } else {
      if (t.plan <= 0 || !t.route.length) {
        let o = Ke.filter((c) => c.hp > 0 && District.enemy(n,c)).sort((c, h) => Dt(c, n) - Dt(h, n)), l = t.alert && Vt - t.seen < 4 && t.alert.hp > 0 ? t.alert : o[n.id % 3 === 0 && o.length > 1 ? 1 : 0];
        if (t.seeking) {
          let c = fn.filter((h) => Dt(h, n) < 7.5 && (!l || !qr(Lt(h.x, 1.24, h.z), ki(l))));
          c.length && (l = Cd(c)), t.seeking = false;
        } else t.lane && Vt < 10 && Math.abs(n.z) > 4 && (l = { x: t.lane, z: n.team ? 1 : -1 });
        l = District.goal(n) || l;
        l || (l = Cd(fn)), t.route = My(n, l), t.plan = dn(0.66, 1.53);
      }
      for (; t.route.length > 1 && (Dt(n, t.route[0]) < 0.38 || Ac(n, t.route[1])); ) t.route.shift();
      let a = t.route[0];
      if (a) {
        let o = Math.atan2(a.x - n.x, n.z - a.z), l = mi(o - n.yaw);
        s.yaw += Le(l, -i.turn * e, i.turn * e), s.pitch = ci(n.pitch, 0, 6, e), s.x = Math.sin(l) * i.run, s.z = Math.cos(l) * i.run, s.sprint = Dt(a, n) > 5.3 && Math.abs(l) < 0.42, Dt(n, a) < 0.35 && (t.plan = 0);
      }
      t.stall += e, t.stall > 0.52 && (Dt(t.last, n) < 0.31 && (t.plan = 0, t.stuck = 0.39, t.dir = Math.random() < 0.5 ? -1 : 1), t.last = { x: n.x, z: n.z }, t.stall = 0), t.stuck > 0 && (t.stuck -= e, s.x = t.dir, s.z = 0.13, s.jump = true), n.ammo[n.kit] < jt[n.kit].mag * 0.33 && (s.reload = true);
    }
    return s;
  }
  function up(n, e, t, i = false) {
    let s = !!e.crouch && n.ground, r = e.aim && !n.reload && !n.swap, a = e.sprint && !r && !s && !e.fire && !n.reload && e.z > 0.18;
    n.crouch = ci(n.crouch, s ? 1 : 0, 15, t), n.zoom = ci(n.zoom, r ? 1 : 0, 19, t), n.sprint = ci(n.sprint, a ? 1 : 0, District.has(n,3) ? 19 : 11, t);
    let o = (a ? 7.26 : s ? 2.53 : r ? 3.47 : 5.35), l = Math.max(1, Math.hypot(e.x, e.z)), c = Math.cos(n.yaw), h = Math.sin(n.yaw), u = (c * e.x + h * e.z) / l, f = (h * e.x - c * e.z) / l;
    o = District.moving(n,e,t,o);
    n.vx = ci(n.vx, o * u, n.ground ? 17 : 4.6, t), n.vz = ci(n.vz, o * f, n.ground ? 17 : 4.6, t), e.jump && n.ground && !n.jumpLatch && (n.vy = 7.06, n.ground = false, i || xn("jump", n)), n.jumpLatch = e.jump, n.x += n.vx * t, n.z += n.vz * t, Cc(n);
    n.travel += Math.hypot(n.vx, n.vz) * t;
    let p = wy(n);
    n.vy -= 19.6 * t, n.y += n.vy * t, n.y <= p ? (n.vy < -3.1 && (n.land = 1, i || xn("land", n)), n.y = p, n.vy = 0, n.ground = true) : n.ground = false, n.lean = ci(n.lean, e.x, 9, t), n.move = ci(n.move, n.ground ? Le(Math.hypot(n.vx, n.vz) / 5.36) : 0, 11, t), n.bob += Math.hypot(n.vx, n.vz) * t * 1.81, n.step -= t, n.move > 0.39 && n.ground && n.step <= 0 && !s && !i && (n.step = a ? 0.27 : 0.34, xn("step", n));
  }
  function Ey(n, e, t) {
    District.action(n, e); if (!n.hp) return;
    for (let s of ["cool", "flash", "hurt", "hit", "safe", "badgeTime", "inspect", "swap"]) n[s] = Math.max(0, n[s] - t);
    for (let [s, r] of [["kick", 17], ["kicker", 10], ["land", 13], ["spread", 5], ["swayX", 13], ["swayY", 13], ["flinch", 12]]) n[s] *= Math.exp(-t * r);
    Vt - n.lastHit > 5.25 && !n.down && n.hp < n.maxHp && (n.hp = Math.min(n.maxHp, n.hp + 11 * t)), n.yaw = mi(e.yaw), n.pitch = Le(e.pitch, -1.44, 1.44);
    // Switching and throwing can arrive in one network update. Retain the
    // switch until the current hand action is over, then recheck ownership.
    if (e.kit >= 0 && n.slots.includes(e.kit)) n.nextKit = e.kit;
    if (!n.swap && n.nextKit >= 0) {
      const target = n.nextKit;
      n.nextKit = -1;
      if (target !== n.kit && n.slots.includes(target)) {
        n.slot = n.slots.indexOf(target); n.kit = target;
        n.burst = n.pendingFire = n.reload = n.inspect = 0;
        n.swap = District.part(n,12) ? 0.24 : 0.38;
        District.stat(n,"Swaps"); xn("swap", n);
      }
    }
    let i = jt[n.kit];
    n.reload > 0 && (n.reload = Math.max(0, n.reload - t * (District.part(n,6) ? 1.5 : 1)), n.reload || (n.ammo[n.kit] = District.capacity(n), xn("ready", n))), !n.swap && !District.modeIs(14) && (e.reload || n.ammo[n.kit] === 0) && n.ammo[n.kit] < District.capacity(n) && !n.reload && (n.reload = i.refill, n.inspect = 0, District.stat(n,"Reloads"), xn("reload", n)), e.inspect && !n.swap && !n.inspect && !n.reload && (District.stat(n,"Inspections"), n.inspect = 1.48), (e.fire || e.aim || e.sprint) && (n.inspect = 0), up(n, e, t), District.trigger(n,e) && Ay(n);
  }
  function Fd(n, e, t, i, s, r, a, o) {
    let l = (t - r - n.x) / (e.x || 1e-9), c = (t + r - n.x) / (e.x || 1e-9), h = (i - n.y) / (e.y || 1e-9), u = (i + a - n.y) / (e.y || 1e-9), f = (s - o - n.z) / (e.z || 1e-9), p = (s + o - n.z) / (e.z || 1e-9), g = Math.max(0, Math.min(l, c), Math.min(h, u), Math.min(f, p));
    return g <= Math.min(Math.max(l, c), Math.max(h, u), Math.max(f, p)) ? g : 999;
  }
  function Ay(n) {
    let e = jt[n.kit], t = ki(n), i = !n.human, s = i ? ap[Ie.level].error : 0, r = Le(1 + (an[n.team] - an[1 - n.team]) * 0.017, 0.81, 1.14), a = i ? s * r + (n.ground ? 0 : 0.015) : (qt(e.spread, e.aim, n.zoom) + n.move * e.move * (1 - n.zoom * 0.65) + n.spread + (n.ground ? 0 : 0.052)) * (1 - 0.38 * n.crouch), o = dn(0, ps), l = Math.sqrt(Math.random()) * a * District.spreadScale(n) * (i ? 1.72 : 1), c = Xd(n.yaw + Math.cos(o) * l, n.pitch + n.kicker + Math.sin(o) * l), h = lp(t, c, 78), u = null, f = false;
    n.ammo[n.kit]--, n.safe = 0, n.cool = e.pause && !n.burst ? e.pause : e.rate, n.flash = 0.061, n.kick = 1, n.shots++, n.lastFire = Vt, n.brain.burst++;
    for (let _ of Ke) {
      if (!District.enemy(n,_) || _.hp <= 0 || _.safe > 0) continue;
      let m = Fd(t, c, _.x, Jn(_) - 0.161, _.z, 0.18, 0.361, 0.175), d = Fd(t, c, _.x, _.y, _.z, 0.292, Jn(_) - _.y - 0.151, 0.236);
      Math.min(m, d) < h && (u = _, f = m < d, h = Math.min(m, d));
    }
    let p = t.clone().addScaledVector(c, h);
    i || (n.kicker += e.pitch * (District.part(n,14) || District.part(n,13) && n.zoom ? .76 : 1) * (1 - 0.56 * n.zoom), n.spread = Math.min(n.spread + e.spread * 0.741, 0.029));
    if (District.impact(n,t,c,p,u,f)) { u=null; f=false; }
    let g = [n.id, p.x, p.y, p.z, f, u?.id ?? -1, u?.hp === 0];
    wp(g), jr() && to.push(g);
  }
  function Cy(n) {
    if (zn > 0) {
      zn = Math.max(0, zn - n);
      return;
    }
    Vt += n; if (District.step(n)) return;
    for (let e of Ke) {
      if (e.hp <= 0) {
        e.respawn = Math.max(0, e.respawn - n), District.canRespawn(e) && !e.respawn && cp(e);
        continue;
      }
      let t = e.human ? jr() && e.human === 2 ? Dy(e) : Mp(e, n) : Ty(e, n);
      Ey(e, t, n);
    }
    for (let e = 0; e < Ke.length; e++) {
      let t = Ke[e];
      if (t.hp) for (let i = 0; i < e; i++) {
        let s = Ke[i];
        if (!s.hp || Math.abs(t.y - s.y) > 1.23) continue;
        let r = Dt(t, s);
        if (r < 0.58 && r > 1e-3) {
          let a = (0.58 - r) * 0.5 / r, o = (t.x - s.x) * a, l = (t.z - s.z) * a;
          t.x += o, t.z += l, s.x -= o, s.z -= l, Cc(t), Cc(s);
        }
      }
    }
    if (District.finished()) yp();
  }
  function Ry() {
    let n = rt[0], e = n.kills * 100 + n.headshots * 25 + (Oi === n.team ? 250 : 75);
    e += District.award(n, Oi === n.team);
    return rn.xp += e, rn.rounds++, rn.wins += Oi === n.team ? 1 : 0, rn.kills += n.kills, rn.deaths += n.deaths, rn.hits += n.hits, rn.shots += n.shots, rn.best = Math.max(rn.best, n.best), rn.history.unshift({ day: (/* @__PURE__ */ new Date()).toLocaleDateString("en-GB", { day: "2-digit", month: "short" }), result: Oi === -1 ? "Draw" : Oi === n.team ? "Win" : "Loss", score: District.displayScore(n,District.individual()?0:n.team) + " \u2013 " + District.displayScore(n,District.individual()?1:1-n.team), kills: n.kills, deaths: n.deaths, xp: e }), rn.history.length = Math.min(12, rn.history.length), eo(), e;
  }
  var _i = "", to = [], zi = null, fp = 0, Zs = 0, li = null, Iy = 0, Js = 0, tr = () => Ie.mode === "lan" && _i === "join", jr = () => Ie.mode === "lan" && _i === "host", Zr = () => District.connected(), Va = "x y z yaw pitch hp vx vy vz ground crouch move bob lean flash kick sprint zoom reload kit swap inspect safe hit hitType hurt hurtAngle badge badgeTime killer respawn land kicker lastFire lastHit kills deaths shots hits streak best headshots ammo spread slot slots team gear tokens earned points assists travel slide blind slow hack tagged down action holding maxHp meleeOnly prop castAt castEnd castId utilityUntil utilityText resisted beacon".split(" ");
  function Jr(packet) { District.send(packet); }
  function no() { _i = ""; zi = li = null; to = []; Ie.mode = "solo"; District.disconnect(); Fi(); }
  function dp() { if (Je !== "menu") Tu(false); no(); us("Party disconnected"); }
  function Dy(n) {
    if (!zi || performance.now() - fp > 420) return { x: 0, z: 0, yaw: n.yaw, pitch: n.pitch, kit: -1 };
    let e = { ...zi };
    return District.clearEdges(zi), zi.kit = -1, e;
  }
  function mp(n = false) {
    let e = Ke.map((t) => Va.map((i) => {
      let s = t[i];
      return typeof s == "number" ? Math.round(s * 1e4) / 1e4 : s;
    }));
    Jr({ type: "s", world: District.world(), id: Js, aa: e, score: an, l: er, w: zn, f: qs, e: to, done: n }), to = [];
  }
  function Uy(n) {
    if (!n || typeof n != "object") return;
    if (n.type === "leave") {
      dp();
      return;
    }
    if (jr() && n.type === "u" && n.id === Js) {
      let t = n.u;
      if (!t || ![t.x, t.z, t.yaw, t.pitch].every(Number.isFinite)) return;
      let i = Number.isInteger(t.kit) && jt[t.kit] ? t.kit : zi?.kit ?? -1;
      const previous=zi; zi = { x: Le(t.x, -1, 1), z: Le(t.z, -1, 1), yaw: mi(t.yaw), pitch: Le(t.pitch, -1.44, 1.44), kit: i };
      for (let s of ["aim", "fire", "reload", "jump", "crouch", "sprint", "inspect", "knife", "pickup", "hop", "use", "lethal", "tactical", "call0", "call1", "call2", "bonus"]) zi[s] = !!t[s];
      for(const k of ["pickup","knife","call0","call1","call2","bonus","inspect","lethal","tactical"]) if(previous?.[k]) zi[k]=true;
      fp = performance.now();
    }
    if (!tr()) return;
    if (n.type === "start") {
      let t = n.opts;
      if (!Number.isInteger(t.size) || t.size < 1 || t.size > 6 || ![0, 1, 2].includes(t.level) || ![1,2,3,10,20,30,50,75].includes(t.target) || !jt[t.kit]) return;
      Js = n.id, fu({ mode: "lan", size: t.size, level: t.level, target: t.target, together: !!t.together, kit: t.kit, map: t.map, rule:t.rule, minutes:t.minutes }, true);
      return;
    }
    if (n.type !== "s" || n.id !== Js || !Array.isArray(n.aa) || n.aa.length !== Ke.length || !["play", "pause"].includes(Je)) return;
    let e = zn;
    for (let t = 0; t < n.aa.length; t++) {
      let i = Ke[t], s = n.aa[t];
      if (!Array.isArray(s) || s.length !== Va.length) continue;
      let r = i === rt[0], a = { yaw: i.yaw, pitch: i.pitch, x: i.x, y: i.y, z: i.z, hp: i.hp }, o = i.reload;
      if (Number.isInteger(s[Va.indexOf("kit")]) && jt[s[Va.indexOf("kit")]]) {
        for (let l = 0; l < Va.length; l++) {
          let c = Va[l], h = s[l];
          if(c==="beacon"){ i.beacon=h&&Number.isFinite(h.x)&&Number.isFinite(h.z)?{x:h.x,z:h.z}:null; continue; }
          typeof h == typeof i[c] && typeof h != "object" && (i[c] = h), ["ammo","slots","gear","tokens","earned"].includes(c) && Array.isArray(h) && h.every(Number.isFinite) && (i[c] = h);
        }
        r && a.hp > 0 && i.hp > 0 && (i.yaw = a.yaw, i.pitch = a.pitch, !e && Dt(i, a) < 1 && (i.x = qt(i.x, a.x, 0.65), i.z = qt(i.z, a.z, 0.65), i.y = qt(i.y, a.y, 0.55), Cc(i))), o === 0 && i.reload > 0 && xn("reload", i), o > 0 && i.reload === 0 && xn("ready", i);
        if(District.modeIs(12) && i.team!==i.modelTeam)District.role(i);
        if (r && a.hp > 0 && !i.hp) District.beginReplay(Ke.find(q=>q.name===i.killer));
      }
    }
    an = n.score, er = n.l, District.applyWorld(n.world), zn = n.w, qs = n.f.filter((t) => Ke[t.a] && Ke[t.b] && jt[t.k]).slice(0, 4);
    for (let t of n.e) Ke[t[0]] && wp(t);
    n.done && yp();
  }
  function Ny(n) {
    let e = rt[0];
    if (!e) return;
    let t = Mp(e, n);
    if (!li) li = t;
    else {
      li.kit >= 0 && t.kit < 0 && (t.kit = li.kit);
      for (let i of ["jump", "fire", "inspect", "reload", "knife", "pickup", "lethal", "tactical", "call0", "call1", "call2", "bonus"]) li[i] && (t[i] = true);
      li = t;
    }
    !zn && e.hp > 0 && (e.yaw = mi(t.yaw), e.pitch = Le(t.pitch, -1.44, 1.44), up(e, t, n, true), e.swayX *= Math.exp(-13 * n), e.swayY *= Math.exp(-13 * n)), Zs -= n, Zs <= 0 && (Zs = 1 / 60, Jr({ type: "u", u: li, id: Js }), li = null);
  }
  var di = "", io = /* @__PURE__ */ new Set(), Su = /* @__PURE__ */ new Set(), so = [false, false, false], ls = {}, hs = { x: 0, z: 0 }, Br = null, zr = null, rc = [0, 0], pi = matchMedia("(pointer:coarse)").matches, ro = false, zd, cs = false, Ks = false;
  var Ga = [], Fy = "", Xr = -1, pc = (n) => Array.from(document.querySelectorAll(n)), zy = [["fov", "Field of view", 59, 92, "\xB0"], ["sens", "Look sensitivity", 25, 230, "%"], ["motion", "Camera motion", 0, 100, "%"], ["marker", "Crosshair", "Mint", "White", "Yellow", "Pink"], ["volume", "Sound effects", 0, 100, "%"], ["theme", "Menu music", 0, 100, "%"], ["showFps", "Display frame rate"], ["assist", "Controller & touch aim assist"], ["flip", "Invert vertical look"]];
  function us(n) {
    J("notice").textContent = n, J("notice").hidden = false, clearTimeout(zd), zd = setTimeout(() => J("notice").hidden = true, 3150);
  }
  function Fi() { District.refresh(); }
  function gp() {
    let n = J("options");
    n.innerHTML = "";
    for (let e of zy) {
      if (Cn && e[0] === "finish") continue;
      let [t, i, s, r, a] = e, o = document.createElement("div"), l = document.createElement(s && typeof s == "string" ? "select" : "input"), c = document.createElement("div");
      o.className = "set", o.textContent = i, l.setAttribute("aria-label", i), l.id = "option-" + t;
      let h = document.createElement("output");
      if (s === void 0) l.type = "checkbox", l.checked = Ge[t];
      else if (typeof s == "string") {
        for (let u of e.slice(2)) l.add(new Option(u, u));
        l.value = Ge[t];
      } else l.type = "number", l.min = s, l.max = r, l.value = Ge[t], h.textContent = Ge[t] + a;
      l.oninput = () => {
        Ge[t] = s === void 0 ? l.checked : typeof s == "string" ? l.value : Le(+l.value,s,r), typeof s == "number" && (h.textContent = l.value + a), t === "quality" && Kd(), t === "finish" && vu(Pc.indexOf(l.value)), (t === "theme" || t === "volume") && (Dc(), ms()), eo();
      }, t === "volume" && (l.onchange = () => xn("ready", null, 0.65)), c.append(l), typeof s == "number" && c.append(h), o.append(c), n.append(o);
    }
  }
  function bu(n) {
    return '<div class="table">' + n.map((e, t) => '<div class="row ' + (t ? "" : "top") + '">' + e.map((i) => "<span>" + i + "</span>").join("") + "</div>").join("") + "</div>";
  }
  function _p() {
    let n = rn, e = District.level();
    J("records").innerHTML = '<div class="flex"><b>Level ' + e + "</b><small>" + n.xp + ' XP</small></div><div class="bar"><div style="width:' + n.xp % 1000 / 10 + '%"></div></div><div class="grid3">' + [["Matches", n.rounds], ["Wins", n.wins], ["Best streak", n.best], ["Eliminations", n.kills], ["K / D", (n.kills / Math.max(1, n.deaths)).toFixed(2)], ["Accuracy", Math.round(100 * n.hits / Math.max(1, n.shots)) + "%"]].map(([t, i]) => '<div class="stat"><small>' + t + "</small><b>" + i + "</b></div>").join("") + "</div>" + (n.history.length ? "<h3>Recent matches</h3>" + bu([["Date", "Result", "Score", "K / D", "XP"], ...n.history.map((t) => [t.day, t.result, t.score, t.kills + " / " + t.deaths, "+" + t.xp])]) : "<p>Finish your first match to record a result.</p>"), J("erase").textContent = "Reset career", J("saveStatus").textContent = Mu ? "Settings and career stats save in this browser after each match." : "Browser storage is unavailable. Stats only last until you close the game.";
    District.career();
  }
  function xi(n) {
    Fy = di, di = n || "", J("shade").hidden = !di;
    for (let e of pc(".panel")) e.hidden = e.id !== di;
    di && (n === "settings" && gp(), n === "career" && _p(), J(n).append(J("close")), J("close").hidden = ["result", "paused"].includes(n), J(n).scrollTop = 0);
  }
  function ac() {
    if (di === "paused") return xp();
    if (di === "result") return Tu();
    xi(Je === "pause" ? "paused" : "");
  }
  function Uc() {
    ro = false, io.clear(), Su.clear(), so = [false, false, false], hs = { x: 0, z: 0 }, Br = zr = null, ls = {}, Xr = -1, Ga = [], J("pad").firstChild.style.transform = "";
  }
  function uu() {
    return Je === "play" && !pi && !di;
  }
  function wu() {
    Ks = false, document.pointerLockElement && document.exitPointerLock(), J("catch").hidden = true, J("touch").hidden = true, Uc();
  }
  async function qa() {
    if (Dc(), J("catch").hidden = true, J("touch").hidden = !pi, !!uu() && (Ks = true, document.pointerLockElement !== gt)) {
      if (!gt.requestPointerLock || cs) {
        cs = true, Ks = false, us("Move the cursor to turn. Hold left click to fire.");
        return;
      }
      try {
        await gt.requestPointerLock();
      } catch {
        uu() && (J("catch").hidden = false, Ks = false);
      }
    }
  }
  function Xs() {
    Je === "play" && (Je = "pause", wu(), J("pauseTitle").textContent = Ie.mode === "lan" ? "Match menu" : "Paused", J("pauseMsg").textContent = Ie.mode === "lan" ? "The network match is still running." : "Your match is paused.", xi("paused"), ms());
  }
  function xp() {
    Je === "pause" && (Je = "play", xi(""), Uc(), qa(), ms(), Rc = performance.now());
  }
  function fu(n = Ie, e = false) {
    if (n.mode === "lan" && !e && (!Zr() || tr())) return District.social();
    Dc(), Hy(), xi(""), J("home").hidden = true, by(n), eo(), Je = "play", Rc = performance.now(), gc = 0, to = [], zi = li = null, Zs = 0, jr() && (Js = Math.floor(Math.random() * 1e7), Jr({ type: "start", opts: Ie, id: Js })), e ? (J("catch").hidden = false, J("touch").hidden = true) : qa(), ms(), js();
  }
  function Tu(n = true) {
    Je = "menu", wu(), n && _i && (Jr({ type: "leave" }), no()), hp(), District.leave(), bp(), fe.clearRect(0, 0, Ct.width, Ct.height), xi(""), J("home").hidden = false, Fi(), ms(), js(), ds();
  }
  function yp() {
    if (!["pause", "play"].includes(Je)) return;
    jr() && mp(true), Je = "end", wu(), Oi = District.winner();
    let n = Ry();
    J("outcome").textContent = Oi === -1 ? "Draw" : Oi === rt[0].team ? "Victory" : "Defeat", J("summary").innerHTML = '<div class="flex"><h3 style="color:' + fi[0] + '">TIDE  ' + an[0] + "</h3><b>+" + n + ' XP</b><h3 style="color:' + fi[1] + '">' + an[1] + "  EMBER</h3></div>" + bu([["Player", "Team", "Kills", "Deaths", "Streak"], ...[...Ke].sort((e, t) => t.kills - e.kills || e.deaths - t.deaths).map((e) => [e.name, '<b style="color:' + fi[e.team] + '">' + ja[e.team] + "</b>", e.kills, e.deaths, e.best])]), J("again").disabled = tr(), J("again").textContent = tr() ? "Host can restart" : "Play again", xi("result"), xn("score"), ms();
    District.summary();
  }
  function kd(n, e, t) {
    if (!n || n.hp <= 0 || Je !== "play" || zn > 1.95 || Math.abs(e) > 370 || Math.abs(t) > 250) return;
    let i = Ge.sens * 21e-6 * qt(1, jt[n.kit].rig === 2 ? 0.38 : 0.66, n.zoom);
    n.yaw = mi(n.yaw + e * i), n.pitch = Le(n.pitch + t * i * (Ge.flip ? 1 : -1), -1.44, 1.44), n.swayX = Le(n.swayX - e * 0.011, -1, 1) * Ge.motion / 100, n.swayY = Le(n.swayY + t * 0.012, -1, 1) * Ge.motion / 100;
  }
  function vp() {
    try {
      return Array.from(navigator.getGamepads?.() || []).find((n) => n?.connected && n.buttons.length >= 10);
    } catch {
      return null;
    }
  }
  var kt = (n) => io.has(n) ? 1 : 0, Ba = (n) => Su.delete(n);
  function Mp(n, e) {
    let t = n === rt[1], i = { x: 0, z: 0, yaw: n.yaw, pitch: n.pitch, kit: -1 };
    if (Je !== "play" || !J("catch").hidden) return i;
    let s = t || rt.length === 1 ? vp() : null, r = t ? ["ArrowRight", "ArrowLeft", "ArrowUp", "ArrowDown", "KeyO", "KeyU", "Period", "KeyP", "KeyM", "KeyH", "KeyN", "KeyY"] : ["KeyD", "KeyA", "KeyW", "KeyS", "KeyC", "Space", "ShiftLeft", "__", "__", "KeyR", "KeyF", "KeyQ"];
    i.x = kt(r[0]) - kt(r[1]), i.z = kt(r[2]) - kt(r[3]), i.crouch = kt(r[4]), i.jump = kt(r[5]), i.sprint = kt(r[6]), i.fire = kt(r[7]), i.aim = kt(r[8]), i.reload = kt(r[9]), i.inspect = Ba(r[10]), i.jump = Ba(r[5]) || i.jump, i.reload = Ba(r[9]) || i.reload, Ba(r[11]) && (i.kit = n.slots[1 - n.slot] ?? -1);
    let a = 0, o = 0, l = false;
    if (t) a = kt("KeyL") - kt("KeyJ"), o = kt("KeyI") - kt("KeyK"), l = true;
    else {
      cs && rt.length === 1 && (a = kt("ArrowRight") - kt("ArrowLeft"), o = kt("ArrowUp") - kt("ArrowDown")), i.x += hs.x, i.z += hs.z, i.crouch || (i.crouch = kt("ControlLeft") || ls.crouch), i.jump || (i.jump = ls.jump), i.sprint || (i.sprint = kt("ShiftRight") || hs.z > 0.86), i.fire = so[0] || ls.fire || ro, ro = false, i.aim = so[2] || ls.aim, i.reload || (i.reload = ls.reload);
      for (let h = 0; h < n.slots.length; h++) Ba("Digit" + (h + 1)) && (i.kit = n.slots[h]);
      Xr >= 0 && (i.kit = Xr, Xr = -1), l = pi;
    }
    if (s) {
      let h = (f) => {
        let p = s.axes[f] || 0;
        return Math.sign(p) * Le((Math.abs(p) - 0.14) / 0.86) ** 1.38;
      }, u = (f) => s.buttons[f]?.pressed || false;
      i.x += h(0), i.z -= h(1), a += h(2), o -= h(3), i.fire || (i.fire = u(7)), i.aim || (i.aim = u(6)), i.crouch || (i.crouch = u(1)), i.sprint || (i.sprint = u(10)), i.reload || (i.reload = u(2)), i.jump || (i.jump = u(0)), i.inspect || (i.inspect = u(12) && !Ga[12]), u(3) && !Ga[3] && (i.kit = n.slots[1 - n.slot] ?? -1), u(9) && !Ga[9] && setTimeout(Xs, 0), l = true;
      for (const [index,key] of [[11,"KeyV"],[5,"KeyG"],[4,"KeyX"],[14,"Digit3"],[15,"Digit4"],[8,"Digit5"],[13,"KeyE"]]) if(u(index) && !Ga[index]) Su.add(key);
      if(u(13)) ls.use = true; else if(!pi) ls.use = false;
      Ga = s.buttons.map(f => f.pressed);
    }
    let c = (i.aim ? 1.12 : 2.77) * e * Ge.sens * 0.01;
    if (i.yaw += a * c, i.pitch += o * c * 0.72 * (Ge.flip ? -1 : 1), Ge.assist && l && (i.aim || i.fire || t)) {
      let h = null, u = t ? 0.252 : 0.114;
      for (let f of Ke) if (District.enemy(f,n) && f.hp > 0) {
        let p = mi(Math.atan2(f.x - n.x, n.z - f.z) - i.yaw), g = Math.atan2(Jn(f) - Jn(n) - 0.296, Dt(n, f)) - i.pitch, _ = Math.hypot(p, g);
        _ < u && qr(ki(n), ki(f)) && (h = { yaw: p, pitch: g }, u = _);
      }
      if (h) {
        let f = Le(e * (t ? 10 : 4));
        i.yaw += h.yaw * f, i.pitch += h.pitch * f;
      }
    }
    District.commands(n,i); return i;
  }
  function ky() {
    District.mount();
    document.addEventListener("click", e => {
      let t = e.target.closest("button");
      if (!t || t.dataset.touch) return;
      Dc(); xn("ui", null, 0.53); t.blur();
      if(t.dataset.open) xi(t.dataset.open);
    });
    for (let e of ["size", "level", "target"]) J(e).onchange = () => {
      Ie[e] = +J(e).value;
    };
    J("play").onclick = () => District.launch(), J("again").onclick = () => District.launch(), J("quit").onclick = J("lobby").onclick = () => Tu(), J("fullscreen").onclick = async () => {
      try {
        document.fullscreenElement ? await document.exitFullscreen() : await document.documentElement.requestFullscreen();
      } catch {
        us("Fullscreen is unavailable in this window. Try F11.");
      }
    }, J("close").onclick = ac, J("shade").onclick = (e) => {
      e.target === J("shade") && !["paused", "result"].includes(di) && ac();
    }, J("resume").onclick = xp, J("capture").onclick = qa, J("altcapture").onclick = () => {
      cs = true, qa();
    }, J("defaults").onclick = () => {
      Object.assign(Ge, py), gp(), Kd(), vu(0), ms(), eo();
    }, J("erase").onclick = () => {
      if (J("erase").textContent === "Reset career") {
        J("erase").textContent = "Confirm reset";
        return;
      }
      District.reset(), rn = JSON.parse(my), eo(), _p();
    }, addEventListener("keydown", (e) => {
      if (e.code === "Escape") {
        if (e.repeat) return;
        Je === "play" ? Xs() : di && ac();
        return;
      }
      Je === "play" && (["Tab", "Space", "ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "ControlLeft", "ShiftLeft", "KeyW", "KeyS", "KeyD", "KeyA", "KeyR", "KeyF"].includes(e.code) && e.preventDefault(), e.repeat || Su.add(District.binding(e.code)), io.add(District.binding(e.code)));
    }), addEventListener("keyup", (e) => {
      io.delete(District.binding(e.code));
    }), addEventListener("blur", () => {
      Uc(), Je === "play" && Ie.mode !== "lan" && Xs();
    }), document.addEventListener("visibilitychange", () => {
      document.hidden && Je === "play" && Xs();
    }), document.addEventListener("pointerlockchange", () => {
      document.pointerLockElement === gt ? (J("catch").hidden = true, Ks = false, cs = false) : Je === "play" && !pi && !Ks && Xs();
    }), document.addEventListener("pointerlockerror", () => {
      uu() && !cs && (Ks = false, J("catch").hidden = false);
    }), gt.addEventListener("mousedown", (e) => {
      if (!(Je !== "play" || pi)) {
        if (!document.pointerLockElement && !cs) {
          qa();
          return;
        }
        so[e.button] = true, e.button === 0 && (ro = true);
      }
    }), addEventListener("mouseup", (e) => so[e.button] = false), addEventListener("mousemove", (e) => {
      Je === "play" && (document.pointerLockElement === gt || cs) && kd(rt[0], e.movementX, e.movementY);
    }), gt.addEventListener("wheel", (e) => {
      Je === "play" && (e.preventDefault(), Xr = rt[0].slots[1 - rt[0].slot] ?? -1);
    }, { passive: false }), gt.oncontextmenu = (e) => e.preventDefault(), addEventListener("pointerdown", (e) => {
      if (Je !== "play" || !pi || e.pointerType === "mouse") return;
      let t = e.target, i = t.dataset.touch;
      if (i === "use") ls.pick = true;
      const press={lethal:'KeyG',tactical:'KeyX',knife:'KeyV',call0:'Digit3',call1:'Digit4',call2:'Digit5',bonus:'KeyT'};
      if (press[i]) { Su.add(press[i]); e.preventDefault(); return; }
      if (i === "pause") return Xs();
      if (i === "switch") {
        Xr = rt[0].slots[1 - rt[0].slot] ?? -1;
        return;
      }
      i ? (i === "fire" && (ro = true), t.setPointerCapture(e.pointerId), ls[i] = true) : t.closest("#pad") ? (zr = e.pointerId, J("pad").setPointerCapture(zr), n(e)) : t === gt && (Br = e.pointerId, rc = [e.clientX, e.clientY], gt.setPointerCapture(Br));
    });
    function n(e) {
      if (e.pointerId === zr) {
        let t = J("pad").getBoundingClientRect(), i = (e.clientX - t.left - t.width / 2) / 45, s = (t.top + t.height / 2 - e.clientY) / 45, r = Math.max(1, Math.hypot(i, s));
        hs = { x: i / r, z: s / r }, J("pad").firstChild.style.transform = "translate(" + hs.x * 39 + "px," + -hs.z * 39 + "px)";
      } else e.pointerId === Br && (kd(rt[0], (e.clientX - rc[0]) * 1.86, (e.clientY - rc[1]) * 1.86), rc = [e.clientX, e.clientY]);
    }
    addEventListener("pointermove", n);
    for (let e of ["pointerup", "pointercancel"]) addEventListener(e, (t) => {
      t.target.dataset?.touch && (ls[t.target.dataset.touch] = false), t.pointerId === zr && (hs = { x: 0, z: 0 }, zr = null, J("pad").firstChild.style.transform = ""), t.pointerId === Br && (Br = null);
    });
    Fi();
  }
  var Za = [], Ja = [], Ka = [], $s;
  var Sp, du = new Float32Array(2048 * 3), mc = new Float32Array(2048 * 3), Hr = 1, Ha = 60, Vd = 0, Rc = performance.now(), gc = 0, kr = [], Vy = { Mint: "#5cffe1", White: "#ffffff", Yellow: "#ffdf44", Pink: "#ff83cd" };
  function Gy() {
    let n = new hn();
    n.setAttribute("position", new Gt(du, 3).setUsage($l)), n.setAttribute("color", new Gt(mc, 3).setUsage($l)), n.setDrawRange(0, 0), $s = new Sa(n, new wr({ transparent: true, opacity: 0.86, vertexColors: true, blending: Us, depthWrite: false })), $s.frustumCulled = false, _n.add($s);
    let e = Kn(64), t = e.getContext("2d"), i = t.createRadialGradient(32, 32, 0, 32, 32, 32);
    for (let [r, a] of [[0, "#11100fee"], [0.33, "#242220eb"], [0.51, "#93846cda"], [0.68, "#685c4d80"], [1, "#4b453900"]]) i.addColorStop(r, a);
    t.fillStyle = i, t.fillRect(0, 0, 64, 64);
    let s = new Zn(e);
    s.colorSpace = zt, Sp = new Qi({ map: s, depthWrite: false, transparent: true, opacity: 0.86 });
  }
  function bp() {
    Za = [], Ja = [];
    for (let n of Ka) _n.remove(n);
    Ka = [], $s?.geometry.setDrawRange(0, 0);
  }
  function wp([n, e, t, i, s, r, a]) {
    let o = Ke[n];
    if (!o) return;
    let l = ki(o), c = Xd(o.yaw, o.pitch);
    l.addScaledVector(c, 0.95), l.x += Math.cos(o.yaw) * 0.135, l.z += Math.sin(o.yaw) * 0.135, l.y -= 0.147;
    let h = Lt(e, t, i), u = r !== -1;
    if (xn("fire" + jt[o.kit].rig, o), u && rt.includes(o) && xn(a ? "score" : "hit", o, 0.94), u && rt.includes(Ke[r]) && xn("hurt", Ke[r], 0.75), !u && rt.some((f) => Dt(h, f) < 3.7) && xn("impact", h, 0.6), (o.shots % 2 === 0 || jt[o.kit].rig === 2) && Za.push({ start: l, end: h, t: 0.071 }), l.distanceTo(h) < 73) {
      let f = h.clone().addScaledVector(c, -0.054);
      for (let p = 0; p < (u ? 5 : 11); p++) {
        let g = Lt(dn(-1, 1), dn(-0.25, 1), dn(-1, 1)).addScaledVector(c, -0.67).multiplyScalar(dn(0.72, 3.8));
        Ja.push({ v: g, p: f.clone(), t: dn(0.073, 0.29), hit: u });
      }
      if (!u && t < 9.2) {
        let p = Ka.length > 54 ? Ka.shift() : new Is(Sp);
        p.position.copy(f), p.scale.setScalar(dn(0.091, 0.145)), _n.add(p), Ka.push(p);
      }
    }
  }
  function Tp(n) {
    let e = 0;
    function t(i, s, r, a, o) {
      if (!(e >= 2046)) {
        i.toArray(du, e * 3), s.toArray(du, e * 3 + 3);
        for (let l = 0; l < 2; l++) mc[e * 3] = r, mc[e * 3 + 1] = a, mc[e * 3 + 2] = o, e++;
      }
    }
    for (let i of Za) {
      i.t -= n;
      let s = 1 - Le(i.t / 0.071);
      t(i.start.clone().lerp(i.end, Le(s - 0.12, 0.09, 0.95)), i.start.clone().lerp(i.end, Le(s + 0.4)), 1.45 * (1 - s), 0.76 * (1 - s), 0.28 * (1 - s));
    }
    for (let i of Ja) {
      i.t -= n, i.v.y -= n * 7.1, i.p.addScaledVector(i.v, n);
      let s = Le(i.t * 7);
      t(i.p, i.p.clone().addScaledVector(i.v, 0.021), s * 1.42, s * (i.hit ? 0.24 : 0.72), s * 0.2);
    }
    Za = Za.filter((i) => i.t > 0), Ja = Ja.filter((i) => i.t > 0 && i.p.y > 0.02), $s.geometry.attributes.position.needsUpdate = true, $s.geometry.attributes.color.needsUpdate = true, $s.geometry.setDrawRange(0, e);
  }
  function js() {
    hi = Math.max(1, innerWidth), ui = Math.max(1, innerHeight);
    let n = Ge.quality === "Ultra" || Ge.quality === "Auto" && hi * ui * devicePixelRatio ** 2 >= 6500000 && !Yd ? 2 : Ge.quality === "High" ? 1.45 : 1.23, e = Math.min(devicePixelRatio || 1, n, Math.sqrt(8294400 / (hi * ui))), t = Ge.quality === "Auto" ? Hr : Ge.quality === "Performance" ? 0.72 : 1;
    beginViewCheck()
    if (Cn) {
      let s = Math.min(1, (Ge.quality === "Ultra" ? 1344 : Ge.quality === "High" ? 1120 : Ge.quality === "Performance" ? 640 : 864) / hi, 760 / ui);
      xc.canvas.width = 2 * Math.ceil(hi * s / 2)
      xc.canvas.height = 2 * Math.ceil(ui * s / 2)
    } else Pt.setSize(Math.round(hi * e * t), Math.round(ui * e * t), false);
    let i = Math.min(devicePixelRatio || 1, 1.8);
    Ct.width = Math.round(hi * i), Ct.height = Math.round(ui * i);
  }
  function Hy() {
    for (let n of kr) n.model.base.visible = false;
  }
  function ds() {
    // Prewarm the 3D scene once. The lobby artwork fills the entire screen.
    if (J("harbour").naturalWidth && (Cn || kr.length)) return;
    if (Je === "menu") {
      if (Cn) return Zy();
      if (Pt) {
        kr.length || (kr = [0, 1].map((n) => ({ id: n, model: ip(n, true), hp: 100, kit: 0, x: n ? 1.94 : 0.686, y: 0, z: n ? 15.93 : 17.2, yaw: n ? -2.76 : -2.15, pitch: n ? -0.016 : -0.106, crouch: 0, move: 0, bob: 0, kick: 0, lean: 0, reload: 0, ground: true })));
        for (let n of kr) n.model.base.visible = true, sp(n, 0), n.model.showcaseKits.forEach((e, t) => e.visible = t === (n.id ? 2 : jt[Ie.kit].rig));
        Et.position.set(0, 1.236, 19.09), Et.aspect = hi / ui, Et.fov = Et.aspect < 1 ? 61 : 48, Et.rotation.set(0.025, Et.aspect < 1 ? -0.33 : 0, 0, "YXZ"), Et.updateProjectionMatrix(), Et.aspect >= 1 && (kr[0].model.base.position.x = 0.444 * Et.aspect, kr[1].model.base.position.x = 1.164 * Et.aspect), pu.position.copy(Et.position), Pt.setScissorTest(false), Pt.setViewport(0, 0, gt.width, gt.height), Pt.clear(), Pt.render(_n, Et);
      }
    }
  }
  function vt(n, e, t, i = 16, s = "#fff", r = "left", a = "bold FONTpx Cond") {
    fe.textAlign = r, fe.textBaseline = "middle", fe.font = a.replace("FONT", i), fe.fillStyle = s, fe.fillText(n, e, t);
  }
  function mt(n, e, t, i, s, r = 0) {
    fe.fillStyle = s, r ? (fe.beginPath(), fe.roundRect(n, e, t, i, r), fe.fill()) : fe.fillRect(n, e, t, i);
  }
  function oc(n, e, t, i, s, r = 2) {
    fe.beginPath(), fe.moveTo(n, e), fe.lineTo(t, i), fe.lineWidth = r, fe.strokeStyle = s, fe.stroke();
  }
  function _c(n, e, t, i) {
    fe.fillStyle = i, fe.beginPath(), fe.arc(n, e, t, 0, ps), fe.fill();
  }
  function oi(n = true) {
    fe.shadowColor = "rgba(0,0,0,.68)", fe.shadowBlur = n ? 4 : 0, fe.shadowOffsetY = n ? 1 : 0;
  }
  var An = "FONTpx Mono", Vr = "FONTpx Display", os = "rgba(9,17,22,.83)", su = (n) => String(n).padStart(2, "0");
  function Wy(n, e, t, i) {
    fe.save(), fe.translate(e, t), _c(0, 0, i + 2, "#eef6f770"), _c(0, 0, i, os), fe.clip();
    let s = i / 18;
    fe.rotate(-n.yaw), fe.save(), fe.scale(s, s), fe.translate(-n.x, -n.z), mt(-18, -25, 36, 50, "#a1b3b425");
    for (let r of kn) mt(r.l, r.t, r.w, r.d, r.h < 1.3 ? "#879697" : "#c5d1ce9e");
    mt(-0.09, -25, 0.18, 50, "#fff3"), fe.restore();
    for (let r of Ke) if (r !== n && r.hp > 0) {
      let a = !District.enemy(n,r);
      if (!a && !District.radar(n,r)) continue;
      _c((r.x - n.x) * s, (r.z - n.z) * s, a ? 3.6 : 4.31, a ? fi[r.team] : "#ff463e");
    }
    District.decoyBlips(n,s);
    fe.restore(), fe.beginPath(), fe.moveTo(e, t - 7), fe.lineTo(e + 5.7, t + 6), fe.lineTo(e, t + 3.6), fe.lineTo(e - 5.7, t + 6), fe.closePath(), fe.fillStyle = "#ffe171", fe.fill();
  }
  function Xy(n, e, t) {
    let i = e / 2, s = t / 2, r = Math.min(564, e * 0.87), a = Ke.length, o = 34, l = a * o + 107, c = s - l / 2, h = i - r / 2;
    mt(h, c, r, l, "#0b161cf3", 6), vt(District.mapName(), h + 22, c + 29, 30, "#fff", "left", Vr), vt(District.modeName(), h + r - 20, c + 28, 14, "#ffcf64", "right", An);
    for (let [u, f] of [["PLAYER", 0.05], ["TEAM", 0.45], ["K", 0.73], ["D", 0.84], ["HS", 0.92]]) vt(u, h + r * f, c + 64, 13, "#c1c8cc", "left", An);
    [...Ke].sort((u, f) => u.team - f.team || f.kills - u.kills).forEach((u, f) => {
      let p = c + f * o + 91;
      u === n && mt(h + 6, p - 15, r - 12, 31, "#ffffff19", 3);
      for (let [g, _] of [[u.name + (u === n ? "   \u2022" : ""), 0.05], [ja[u.team], 0.45], [u.kills, 0.73], [u.deaths, 0.84], [u.headshots, 0.92]]) vt(g, h + r * _, p, 19, _ === 0.45 ? fi[u.team] : "#fff");
    });
  }
  function Ep(n, e, t, i, s) {
    let r = Math.min(s / 735, i / 900);
    i / s < 1 && (r = Math.min(i / 669, s / 790)), i / s > 2.5 && (r = s / 643), pi && (r = Math.min(Math.max(r, 0.57),s/600,i/650));
    let a = i / r, o = s / r, l = a / 2, c = o / 2;
    fe.save(), fe.translate(e, t), fe.scale(r, r), fe.beginPath(), fe.rect(0, 0, a, o), fe.clip();
    let h = fi[n.team], u = Math.max(0, Math.ceil(er)), f = n.hp > 0, p = !f, g = a < 740, _ = rt.indexOf(n);
    if (n.hurt > 0 || n.hp < 32 && f) {
      let v = fe.createRadialGradient(l, c, o * 0.29, l, c, Math.max(l, c) * 1.17);
      v.addColorStop(0, "#930d0400"), v.addColorStop(1, "rgba(200,20,3," + Le(n.hurt * 1.53 + (n.hp < 32 ? 0.3 : 0)) + ")"), mt(0, 0, a, o, v), n.hurt > 0.02 && (fe.save(), fe.translate(l, c), fe.rotate(mi(n.hurtAngle - n.yaw)), fe.beginPath(), fe.arc(0, 0, 88, -1.99, -1.151), fe.strokeStyle = "#ff4d3e", fe.lineWidth = 6, fe.stroke(), fe.restore());
    }
    if (f && !zn) {
      for (let A of Ke) if (n !== A && A.hp > 0 && !District.enemy(A,n)) {
        let T = Lt(A.x, Jn(A) + 0.45, A.z).project(Et);
        if (T.z > 0 && T.z < 1 && Math.abs(T.x) < 1 && Math.abs(T.y) < 0.92 && qr(ki(n), ki(A))) {
          let C = (T.x + 1) * l, I = (1 - T.y) * c;
          oi(), vt(A.name, C, I - 10, 15, h, "center"), fe.beginPath(), fe.moveTo(C - 4, I), fe.lineTo(C + 4, I), fe.lineTo(C, I + 5), fe.fillStyle = h, fe.fill(), oi(false);
        }
      }
      let v = 5 + Le(n.move * 4 + n.spread * 284 + (n.ground ? 0 : 9), 0, 21), x = Vy[Ge.marker];
      if (n.zoom < 0.78 && n.inspect < 0.2 && n.sprint < 0.82) {
        for (let A of [-1, 1]) for (let T of [4, 2]) {
          let C = T === 4 ? "#071521ac" : x;
          oc(l + A * v, c, l + A * (v + 7), c, C, T), oc(l, c + A * v, l, c + A * (v + 7), C, T);
        }
        _c(l, c, 1.36, x);
      }
      if (n.hit > 0) for (let A of [-1, 1]) for (let T of [-1, 1]) oc(l + A * 7, c + T * 7, l + 14 * A, c + 14 * T, "#0e11169c", 4.4), oc(l + A * 7, c + T * 7, l + 14 * A, c + 14 * T, n.hitType === 3 ? "#ff8054" : "white", 2.31);
      n.badgeTime > 0.01 && (fe.globalAlpha = Le(n.badgeTime * 4), oi(), vt(n.badge, l, c + 88, 21, "#ffda7b", "center"), oi(false), fe.globalAlpha = 1), n.reload > 0 && (mt(l - 60, c + 55, 120, 4, "#0b171cc4"), mt(l - 60, c + 55, 120 * (1 - n.reload / jt[n.kit].refill), 4, "#ffd267"), oi(), vt("RELOADING", l, c + 42, 13, "white", "center", An), oi(false)), n.safe > 0.1 && (oi(), vt("SPAWN SHIELD", l, o - 48, 13, "#e6fcff", "center", An), oi(false));
    }
    let m = g ? 53 : 69;
    if(!District.blockedRadar(n)) Wy(n, m + 23, m + 23, m);else{_c(m+23,m+23,m,os);vt("OFFLINE",m+23,m+23,15,"#ffae7b","center",An);}
    let d = rt.length > 1, w = m + 23;
    mt(w - m, m * 2 + 31, 2 * m, 24, os, 3), vt(d ? "P" + n.human + "  /  " + ja[n.team] : Math.abs(n.z) > 17 ? n.z > 0 ? "NORTH DOCK" : "SOUTH DOCK" : Math.abs(n.x) > 11 ? n.x < 0 ? "WEST LANE" : "EAST LANE" : n.x < -5 ? "BAY A" : n.x > 5 ? "BAY B" : "MID YARD", w, m * 2 + 43, 12, h, "center", An), mt(l - 127, 19, 254, 53, os, 4);
    for (let v of [0, 1]) {
      let x = l + (v ? 88 : -88);
      mt(x - 37, 19, 74, 4, fi[v]), mt(x - 37, 23, 74, 46, v ? "#fe782827" : "#48c7ff26"), vt(su(District.displayScore(n,v)), x, 49, 37, fi[v], "center", Vr);
    }
    if (vt(Math.floor(u / 60) + ":" + su(u % 60), l, 39, 25, u < 30 ? "#ff8659" : "#fff", "center", Vr), vt(District.limit(), l, 60, 10, "#d2d4d0", "center", An), !pi) {
      let v = 0;
      for (let x of qs) if (Vt - x.t < 4.3) {
        let A = Ke[x.a], T = Ke[x.b];
        if (!A || !T) continue;
        let C = 25 + v * 35, I = a - 21;
        fe.font = "bold 16px Cond";
        let b = fe.measureText(A.name).width, M = fe.measureText(T.name).width, R = b + M + 132;
        mt(I - R, C, R, 28, os, 3), A === n && mt(I - R, C, 3, 28, "#ffce63"), vt(A.name, I - R + 11, C + 14, 16, fi[A.team]), vt((x.by==="knife"?"KNIFE":x.by==="support"?"STREAK":x.by==="area"?"GEAR":jt[x.k].name) + (x.h ? " \u2022" : ""), I - R + 66 + b, C + 14, 11, "#f9f8ee", "center", An), vt(T.name, I - 11, C + 14, 16, fi[T.team], "right"), v++;
      }
    }
    if (f) {
      let v = 24, x = o - (pi ? 36 : 55), A = g ? 190 : 231;
      mt(v, x - 28, A, 57, os, 4), mt(v, x - 28, 4, 57, h), mt(v + 18, x - 3, 19, 6, "#fbfffd"), mt(v + 24.5, x - 9, 6, 18, "#fbfffd"), vt(Math.ceil(n.hp), v + 50, x + 3, 37, n.hp < 35 ? "#ff735e" : "white", "left", Vr);
      for (let C = 0; C < 10; C++) {
        let I = (A - 120) / 10;
        mt(v + 105 + C * I, x - 6, I - 2, 13, "#fff3"), mt(v + 105 + C * I, x - 6, (I - 2) * Le(n.hp * 10 / n.maxHp - C), 13, n.hp < 35 ? "#ff7957" : h);
      }
      let T = a - A - 24;
      mt(T, x - 28, A, 57, os, 4), mt(a - 28, x - 28, 4, 57, "#ffc457"), vt(jt[n.kit].name, T + 16, x - 6, 20, "#fff"), vt(jt[n.kit].kind.toUpperCase()+" / "+jt[n.kit].cycle.toUpperCase(), T + 16, x + 13, 11, "#d9ddde", "left", An), vt(su(n.ammo[n.kit]), a - 89, x + 3, 39, n.ammo[n.kit] < 6 ? "#ffb444" : "#fff", "right", Vr), vt("/ " + District.capacity(n), a - 82, x + 5, 18, "#ccd5d9"), !pi && !g && (oi(), vt(n.kills + " K   /   " + n.deaths + " D", l, o - 22, 13, "#fff", "center", An), oi(false));
    }
    zn > 0 ? (mt(l - 194, c - 61, 388, 124, os, 5), vt(District.modeName(), l, c - 32, 15, h, "center", An), vt("READY   " + Math.ceil(zn), l, c + 11, 51, "#fff", "center", Vr), vt(District.mapName() + "   /   " + District.limit(), l, c + 42, 12, "#ccd5d9", "center", An)) : p && (mt(0, 0, a, o, "#060c164d"), mt(l - 192, c - 43, 384, 98, os, 4), vt("Eliminated by " + n.killer, l, c - 15, 24, "#ffb68f", "center"), vt(District.canRespawn(n) ? "RESPAWN IN " + n.respawn.toFixed(1) + "s" : "SPECTATING", l, c + 23, 23, "white", "center", An)), District.overlay(n,a,o), Ge.showFps && vt(Math.round(Ha) + " FPS", a - 16, o - 10, 12, "#fff", "right", An), (io.has("Tab") || vp()?.buttons[8]?.pressed) && Xy(n, a, o), fe.restore();
  }
  function Yy(n, e) {
    let t = rt.length, i = hi / ui > 1.52 && t === 2, s = i ? 0.5 : 1, r = !i && t > 1 ? 0.5 : 1, a = i ? e * 0.5 : 0, o = !i && t === 2 ? (1 - e) * 0.5 : 0, l = gt.width, c = gt.height, h = Math.round(s * l), u = Math.round(r * c);
    Pt.setViewport(Math.floor(a * l), Math.floor(o * c), h, u), Pt.setScissor(Math.floor(a * l), Math.floor(o * c), h, u), Pt.clear(true, true, true);
    let f = h / u, p = f < 1.3 ? Le((1.3 - f) * 17, 0, 13) : 0;
    Et.aspect = za.aspect = f, Et.fov = qt(Ge.fov + p + n.sprint * 4.4, District.zoomFov(n), n.zoom), Et.updateProjectionMatrix(), za.fov = (f < 1 ? 71 : 58) - (jt[n.kit].rig === 2 ? 21 : 5) * n.zoom, za.updateProjectionMatrix();
    let g = Ge.motion * 0.01, _ = n.move * (1 - n.zoom) * g, m = n.hp > 0 ? 0 : Le((2.25 - n.respawn) * 2.2);
    Et.position.set(n.x, Jn(n) + 0.029 * _ * Math.cos(2 * n.bob) - 0.06 * n.land * g - m * 0.84, n.z), Et.rotation.set(n.pitch + n.kicker + n.flinch * 0.011 * g, -n.yaw, 46e-4 * Math.cos(n.bob) * _ - n.lean * 9e-3 * g + m * 0.08, "YXZ"), pu.position.copy(Et.position);
    for (let d of Ke) d.model.base.visible = d !== n && Dt(n, d) > 0.42;
    Pt.render(_n, Et), n.hp > 0 && !n.prop && !n.meleeOnly && (uy(n, Vt), Pt.clearDepth(), Pt.render(Ui, za), District.clearPaint()), Ep(n, Ct.width * a, Ct.height * (1 - r - o), Ct.width * s, Ct.height * r);
  }
  function Kr(n) {
    if (repairingView) return
    if (Cn) return District.render(n, drawView)
    const alive = rt[0]?.hp > 0
    if (alive !== previousLife) beginViewCheck()
    previousLife = alive
    try {
      District.render(n, drawView)
      checkView()
    } catch (error) { void recoverView(error) }
  }
  function drawView(n) {
    if (Cn) return $y(n);
    Tp(n);
    for (let e of Ke) sp(e, Vt);
    fe.clearRect(0, 0, Ct.width, Ct.height), Pt.setScissorTest(true);
    for (let e = 0; e < rt.length; e++) Yy(rt[e], e);
    Pt.setScissorTest(false), rt.length > 1 && (hi / ui > 1.52 ? mt(Ct.width * 0.5 - 2, 0, 4, Ct.height, "#0e161b") : mt(0, Ct.height * 0.5 - 2, Ct.width, 4, "#0e161b"));
  }
  var Ic = {}, Ys = {}, Ap = [], Or = null, Gd, Hd, Cp, Rp = [];
  async function qy() {
    let backup
    let n = ["pilot00", "pilot10"];
    if (!J("harbour").naturalWidth) n.push("menu00", "menu10", "menu20");
    for (let e = 0; e < 3; e++) for (let t = 0; t < 4; t++) n.push("hand" + e + t);
    for (let e = 0; e < n.length; e += 3) await Promise.all(n.slice(e, e + 3).map(async (t) => {
      try {
        Ic[t] = await Mc("compat-" + t)
      } catch {
        if (t.startsWith('menu')) return
        const sprites = await (backup ||= Mc('compat-backup'))
        const pilot=t.startsWith('pilot'), id=+t.at(-2)
        const c=Kn(pilot?2240:640,pilot?1120:360)
        if (pilot) c.getContext('2d').drawImage(sprites,0,id*560,1120,560,0,0,2240,1120)
        else c.getContext('2d').drawImage(sprites,1120,id*360,640,360,0,0,640,360)
        Ic[t]=c
      }
    }));
    for (let e = 0; e < 2; e++) {
      let t = Ic["pilot" + e + "0"], i = Kn(t.width, t.height).getContext("2d");
      i.drawImage(t, 0, 0), Ap[e] = new Uint32Array(i.getImageData(0, 0, t.width, t.height).data.buffer);
      delete Ic["pilot" + e + "0"]
    }
  }
  function Zy() {
    let n = Ic["menu" + jt[Ie.kit].rig + "0"];
    if (!n) return;
    let e = Math.max(xc.canvas.width / n.width, xc.canvas.height / n.height);
    xc.drawImage(n, (xc.canvas.width - n.width * e) * 0.65, (xc.canvas.height - n.height * e) * 0.45, n.width * e, n.height * e);
  }
  function Jy() {
    function n(i, s, r, a) {
      let o = Kn(512), l = o.getContext("2d", { willReadFrequently: true });
      l.drawImage(It[s].image, 0, 0, 512, 512), r && (l.globalCompositeOperation = "multiply", l.fillStyle = r, l.fillRect(0, 0, 512, 512), l.globalCompositeOperation = "source-over"), a && a(l);
      let c = l.getImageData(0, 0, 512, 512);
      Ys[i] = new Uint32Array(c.data.buffer), l.fillStyle = "rgba(6,29,44,.22)", l.fillRect(0, 0, 512, 512), Ys[i + "S"] = new Uint32Array(l.getImageData(0, 0, 512, 512).data.buffer);
    }
    n("floor", "floor", null, (i) => {
      i.fillStyle = "#e5b051b8", i.fillRect(12, 0, 8, 512), i.fillStyle = "#fff6d68a", i.fillRect(252, 0, 8, 116), i.fillRect(252, 254, 8, 116);
    }), n("crate", "boards", "#f4e3d2", (i) => {
      i.lineWidth = 36, i.strokeStyle = "#d1a777", i.strokeRect(4, 4, 504, 504), i.lineWidth = 24, i.beginPath(), i.moveTo(18, 489), i.lineTo(493, 16), i.stroke(), i.strokeStyle = "#57391b", i.lineWidth = 4, i.strokeRect(2, 2, 508, 508);
      for (let s of [0, 444]) for (let r of [2, 484]) i.fillStyle = "#6a5740", i.fillRect(s, r, 68, 24), i.fillStyle = "#cec4b2", i.fillRect(s + 29, r + 7, 10, 10);
      i.fillStyle = "#d6c294", i.fillRect(172, 298, 160, 72), i.fillStyle = "#322e26", i.textAlign = "center", i.font = "bold 27px Cond", i.fillText("KEEP DRY", 252, 344);
    });
    for (let i = 0; i < 2; i++) {
      let s = i ? "#be542e" : "#267899", r = i ? "#dd7141" : "#448daa";
      n("ship" + i, "rib", s, (a) => {
        a.strokeStyle = "#333438", a.lineWidth = 12, a.strokeRect(4, 4, 504, 504), a.fillStyle = "#fcf0d9", a.textAlign = "center", a.font = "100px Display", a.fillText("MARIS", 256, 265), a.font = "bold 20px Cond", a.fillText("F R E I G H T", 256, 303);
        for (let o of [22, 481]) {
          a.fillStyle = "#aaa998", a.fillRect(o, 17, 8, 478);
          for (let l of [25, 184, 332, 457]) a.fillStyle = "#474546", a.fillRect(o - 8, l, 23, 21);
        }
      }), n("drum" + i, "steel", s, (a) => {
        a.fillStyle = "#e0dabe", a.fillRect(0, 193, 512, 91), a.fillStyle = "#303536";
        for (let o of [8, 146, 330, 484]) a.fillRect(0, o, 512, 15);
      });
      for (let a of ["shed", "wall"]) n(a + i, a === "shed" ? "brick" : "wall", null, (o) => {
        o.fillStyle = "#6e7271", o.fillRect(0, 0, 512, 133), o.fillRect(0, 444, 512, 68), o.drawImage(It.glass.image, 21, 15, 474, 98), o.fillStyle = s, o.fillRect(0, 429, 512, 14), o.fillStyle = "#8b8c83";
        for (let l of [3, 490]) o.fillRect(l, 0, 18, 512);
        a === "shed" ? (o.fillStyle = s, o.font = "265px Display", o.textAlign = "center", o.fillText(i ? "B" : "A", 256, 382)) : (o.fillStyle = "#333b3e", o.fillRect(72, 228, 368, 284), o.drawImage(It.shutter.image, 84, 242, 344, 270), o.globalCompositeOperation = "multiply", o.fillStyle = r, o.fillRect(84, 242, 344, 270), o.globalCompositeOperation = "source-over", o.fillStyle = "#1a343d", o.fillRect(132, 155, 248, 48), o.fillStyle = "#f3e7ca", o.textAlign = "center", o.font = "bold 35px Cond", o.fillText("PIER 09", 256, 191));
      });
    }
    n("beam", "coat", "#fbaa2c", (i) => {
      i.fillStyle = "#282c33";
      for (let s of [0, 486]) i.fillRect(0, s, 512, 26);
      i.fillRect(228, 25, 25, 462);
    }), n("pillar", "steel", "#efae38"), n("sky", "clouds", null);
    let e = Kn(512).getContext("2d");
    e.drawImage(gu.value.image, 0, 0, 512, 512), Cp = e.getImageData(0, 0, 512, 512).data;
    let t = (i, s, r, a, o, l, c) => ({ x: i, z: s, w: r, d: a, min: o, h: l, kind: c, l: i - r / 2, r: i + r / 2, t: s - a / 2, b: s + a / 2 });
    Rp = [t(0, -2.9, 26, 1.8, 9.59, 10.49, "beam"), t(-11.4, -2.9, 0.51, 1.8, 6.7, 9.61, "pillar"), t(11.4, -2.9, 0.51, 1.8, 6.7, 9.61, "pillar")];
    for (let i of kn) {
      let s = Math.max(i.w, i.d), r = i.colorID || 0;
      i.kind = s > 30 ? "wall" + +(i.x < 0 || i.z < 0) : i.h > 6 ? "shed" + +(i.x > 0) : s >= 5 ? "ship" + r : s < 1 ? "drum" + r : "crate";
    }
  }
  function Ky(n, e, t, i, s) {
    (!Or || Or.width !== i || Or.height !== s) && (Or = xc.createImageData(i, s), Gd = new Float32Array(i * s), Hd = new Uint32Array(Or.data.buffer));
    let r = Hd, a = Gd, o = Math.sin(n.yaw), l = Math.cos(n.yaw), c = i / 2, h = s / 2, u = i / s, f = qt(Ge.fov + Le((1.3 - u) * 17, 0, 13), District.zoomFov(n), n.zoom), p = s * 0.5 / Math.tan(f * $e / 360), g = Le(n.pitch + n.kicker, -1.435, 1.435), _ = h + Math.tan(g) * p, m = Jn(n) - (n.hp <= 0 ? 0.69 : 0) + Math.cos(n.bob * 2) * n.move * 0.025, d = n.x, w = n.z, v = Ys.sky, x = Ys.floor, A = Ys.floorS, T = l / p, C = o / p, I = o - c * T, b = -l - c * C;
    a.fill(1e3);
    for (let L = 0; L < s; L++) {
      let z = L * i;
      if (L <= _) {
        let X = (Math.floor(500 - (_ - L) * 0.99) & 511) * 512, k = Le((_ - L) / s, 0, 1), j = Math.round(202 - 119 * k), W = Math.round(222 - 64 * k), se = Math.floor(n.yaw * 512 / $e);
        for (let re = 0; re < i; re++) {
          let ae = (v[X + (se + (re >> 1) & 511)] & 255) / 255, Se = ae * ae * 0.8;
          r[z + re] = 4278190080 | 237 + 17 * Se << 16 | W + (252 - W) * Se << 8 | (j + (251 - j) * Se | 0);
        }
      } else {
        let X = Math.min(142, m * p / (L - _)), k = d + I * X, j = w + b * X, W = T * X, se = C * X;
        for (let re = 0; re < i; re++, k += W, j += se) {
          let ae = ((Math.floor(j * 54) & 511) << 9) + (Math.floor(k * 54) & 511), Se = Cp[((j * 8 + 256 | 0) << 9) + (k * 8 + 256 | 0) << 2];
          r[z + re] = Se < 174 ? A[ae] : x[ae], a[z + re] = X;
        }
      }
    }
    function M(L, z, X, k, j, W, se, re) {
      let ae = L - d, Se = z - w, Be = X - d, q = k - w, ee = ae * o - Se * l, oe = Be * o - q * l, ne = ae * l + Se * o, Me = Be * l + q * o;
      if (ee <= 0.045 && oe <= 0.045) return;
      let He = 0, we = 512 * re;
      if (ee < 0.045) {
        let St = (0.045 - ee) / (oe - ee);
        ne = qt(ne, Me, St), He = we * St, ee = 0.045;
      }
      if (oe < 0.045) {
        let St = (0.045 - oe) / (ee - oe);
        Me = qt(Me, ne, St), we *= 1 - St, oe = 0.045;
      }
      let at = c + ne * p / ee, tt = c + Me * p / oe, We = Math.max(0, Math.ceil(Math.min(at, tt))), P = Math.min(i, Math.ceil(Math.max(at, tt)));
      if (!(P <= We)) for (let St = We; St < P; St++) {
        let Ze = (St - at) / (tt - at), Xe = (1 - Ze) / ee, _e = Ze / oe, ot = p * (Xe + _e), Te = 1 / (Xe + _e), E = Math.floor((Xe * He + _e * we) * Te) & 511, y = _ + (m - W) * ot, B = _ + (m - j) * ot, K = Math.max(0, Math.floor(y)), Q = Math.min(s, Math.ceil(B));
        if (K >= Q) continue;
        let Z = 512 / (B - y), be = (K - y) * Z;
        for (let le = K, pe = le * i + St; le < Q; le++, pe += i, be += Z) Te < a[pe] && (a[pe] = Te, r[pe] = se[((be | 0) & 511) * 512 + E]);
      }
    }
    function R(L) {
      let { l: z, r: X, t: k, b: j, kind: W } = L, se = Ys[W], re = Ys[W + "S"];
      if (d < z && M(z, k, z, j, L.min, L.h, re, L.d > 20 ? 6 : 1), d > X && M(X, j, X, k, L.min, L.h, se, L.d > 20 ? 6 : 1), w < k && M(X, k, z, k, L.min, L.h, re, L.w > 20 ? 4 : 1), w > j && M(z, j, X, j, L.min, L.h, se, L.w > 20 ? 4 : 1), m <= L.h || L.min > 0) return;
      let ae = (L.x - d) * o - (L.z - w) * l, Se = (L.w * Math.abs(o) + L.d * Math.abs(l)) / 2;
      if (ae + Se <= 0.04) return;
      let Be = (m - L.h) * p, q = Math.max(0, Math.floor(_ + Be / (ae + Se))), ee = Math.min(s, Math.ceil(_ + Be / Math.max(0.04, ae - Se)));
      for (let oe = q; oe < ee; oe++) {
        let ne = Be / (oe - _);
        if (!(ne > 0)) continue;
        let Me = d + I * ne, He = w + b * ne, we = ne * T || 1e-12, at = ne * C || 1e-12, tt = (z - Me) / we, We = (X - Me) / we, P = (k - He) / at, St = (j - He) / at, Ze = Math.max(0, Math.ceil(Math.min(tt, We)), Math.ceil(Math.min(P, St))), Xe = Math.min(i, Math.ceil(Math.max(tt, We)), Math.ceil(Math.max(P, St)));
        for (let _e = Ze; _e < Xe; _e++) {
          let ot = oe * i + _e;
          ne < a[ot] && (r[ot] = se[(((He + _e * at) * 242 | 0) & 511) * 512 + (((Me + _e * we) * 242 | 0) & 511)], a[ot] = ne);
        }
      }
    }
    for (let L of kn) R(L);
    for (let L of Rp) R(L);
    for (let L of Ke) {
      if (L === n || L.hp <= 0) continue;
      let z = L.x - d, X = L.z - w, k = o * z - l * X;
      if (k < 0.29) continue;
      let j = Ap[L.team], W = mi(L.yaw - Math.atan2(z, -X)), se = L.move > 0.18 ? [1, 2, 3, 2][Math.floor(L.bob / ps * 4) % 4] : 0, re = (Math.round(W / ($e / 4)) + 8) % 8, ae = 2.18 * p / k, Se = ae * (1 - L.crouch * 0.25), Be = c + (z * l + X * o) * p / k - ae * 0.5, q = _ + (m - L.y) * p / k - Se * 0.916;
      if (L.prop) { District.drawCrate(r,a,i,s,k,Be,q,ae,Se,Ys.crate); continue; }
      for (let ee = Math.max(0, Be | 0), oe = Math.min(i, Be + ae); ee < oe; ee++) {
        let ne = Math.min(279, Math.max(0, Math.floor((ee - Be) / ae * 280))) + re * 280;
        for (let Me = Math.max(0, q | 0), He = Math.min(s, q + Se); Me < He; Me++) {
          let we = Me * i + ee;
          if (a[we] < k) continue;
          let at = Math.floor((Me - q) / Se * 280) + 280 * se, tt = j[at * 2240 + ne];
          tt >>> 24 > 128 && (r[we] = tt, a[we] = k);
        }
      }
    }
    let V = xc;
    if (V.putImageData(Or, e, t), V.save(), V.translate(e, t), V.beginPath(), V.rect(0, 0, i, s), V.clip(), n.hp > 0 && !n.prop && !n.meleeOnly) {
      let L = n.zoom > 0.55 ? 1 : n.inspect > 0.12 ? 2 : n.reload > 0.1 ? 3 : 0, z = Ic["hand" + jt[n.kit].rig + L], X = Math.min(s * 16 / 9, i * 1.39), k = X * 9 / 16, j = n.move * (1 - n.zoom) * Ge.motion / 100, W = (i - X) / 2 + j * Math.sin(n.bob) * 0.017 * i, se = (L === 1 ? (s - k) / 2 : s - k) + j * (1 + Math.cos(2 * n.bob)) * 0.01 * s + n.sprint * 0.085 * s + 0.32 * s * Math.sin(n.swap / 0.38 * $e) - n.kick * s * 0.019;
      if (District.drawHand(V,n,L,W,se,X,k+s*n.kick*.023,z), n.flash > 0) {
        let re = c + (n.zoom > 0.55 ? 0 : X * 0.09), ae = h + (n.zoom > 0.55 ? 0.15 : 0.129) * s, Se = 0.095 * s, Be = V.createRadialGradient(re, ae, 0, re, ae, Se);
        Be.addColorStop(0, "#ffffdd"), Be.addColorStop(0.3, "#ffad27dc"), Be.addColorStop(1, "#ff640000"), V.fillStyle = Be, V.fillRect(re - Se, ae - Se, Se * 2, Se * 2);
      }
    }
    V.restore(), Et.position.set(d, m, w), Et.rotation.set(g, -n.yaw, 0, "YXZ"), Et.aspect = u, Et.fov = f, Et.updateProjectionMatrix(), Et.updateMatrixWorld();
  }
  function $y(n) {
    Tp(n);
    let e = rt.length > 1, t = e && hi / ui > 1.52, i = t ? 0.5 : 1, s = e && !t ? 0.5 : 1;
    fe.clearRect(0, 0, Ct.width, Ct.height);
    for (let r = 0; r < rt.length; r++) {
      let a = t ? r * 0.5 : 0, o = t ? 0 : r * 0.5;
      const w=xc.canvas.width, h=xc.canvas.height
      Ky(rt[r], a*w, o*h, w*i, h*s)
      // Compose the scene and HUD together, even if the WebGL layer was lost.
      fe.drawImage(xc.canvas,a*w,o*h,w*i,h*s,a*Ct.width,o*Ct.height,i*Ct.width,s*Ct.height)
      Ep(rt[r], a*Ct.width, o*Ct.height, i*Ct.width, s*Ct.height)
    }
    e && (t ? mt(Ct.width / 2 - 2, 0, 4, Ct.height, "#0a1116") : mt(0, Ct.height / 2 - 2, Ct.width, 4, "#0a1116"));
  }
  function Ip(n) {
    if (repairingView) { Rc=n; requestAnimationFrame(Ip); return }
    let e = Math.max(8e-4, (n - Rc) / 1e3), t = Math.min(e, 0.108);
    if (Rc = n, cc += t, Je === "play" || Je === "pause" && Ie.mode === "lan") {
      if (Ha = ci(Ha, Math.min(260, 1 / e), 1.64, t), Ge.quality === "Auto" && cc - Vd > 1.51 && Vt > 1) {
        let i = Hr;
        Hr = Le(Hr + (Ha < 43 ? -0.105 : Ha > 57 ? 0.04 : 0), 0.64, 1), Vd = cc, Hr !== i && js();
      }
      for (gc += t; gc >= 1 / 120 && Je !== "end"; ) tr() ? Ny(1 / 120) : Cy(1 / 120), gc -= 1 / 120;
      jr() && Je !== "end" && (Zs -= t, Zs <= 0 && (mp(), Zs = 1 / 32)), Ke.length && Kr(t);
    }
    requestAnimationFrame(Ip);
  }
  async function jy() {
    try {
      openView()
      js()
      ky()
      await Promise.all([Jd(), Promise.allSettled(["bold 72px Cond","50px Display","14px Mono"].map(font=>document.fonts.load(font)))])
      J("loadMsg").textContent = "Preparing the yard…"
      J("meter").style.width = "81%"
      await new Promise(t => requestAnimationFrame(t))
      Wx(); qx(); ry(); vy(); Gy()
      if (Cn) { await qy(); Jy() }
      else $x()
      Ud(); Nd()
      if (!Cn && Ge.finish !== "Factory") await vu(Pc.indexOf(Ge.finish))
      hc.clear()
      J("meter").style.width = "96%"
      J("loadMsg").textContent = "Setting up lighting…"
      await new Promise(t => requestAnimationFrame(t))
      Je = "menu"
      if (!Cn) {
        gt.addEventListener("webglcontextlost", event => {
          event.preventDefault()
          void recoverView()
        })
        try {
          ds()
          for (const rig of $a) rig.root.visible = true
          Pt.compile(Ui, za)
          if (Pt.getContext().isContextLost()) await recoverView()
        } catch (error) { await recoverView(error) }
      }
      J("home").hidden = false
      if (!repairingView) J("loading").hidden = true
      addEventListener("resize", () => {
        js()
        if (Je === "menu") ds()
        else if (Ke.length) Kr(0)
      })
      document.addEventListener("visibilitychange", () => { if (!document.hidden) beginViewCheck() })
      requestAnimationFrame(Ip)
    } catch (n) {
      loadingProblem(n)
    }
  }
