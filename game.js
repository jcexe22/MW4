(() => {
  var af = 0, gh = 1, of = 2;
  var _h = 1, ol = 2, ni = 3, Ci = 0, tn = 1, En = 2, Pi = 0, ws = 1, Us = 2, xh = 3, yh = 4, lf = 5, Ki = 100, cf = 101, hf = 102, uf = 103, ff = 104, df = 200, pf = 201, mf = 202, gf = 203, Do = 204, Uo = 205, _f = 206, xf = 207, yf = 208, vf = 209, Mf = 210, Sf = 211, bf = 212, wf = 213, Tf = 214, ll = 0, cl = 1, hl = 2, Ts = 3, ul = 4, fl = 5, dl = 6, pl = 7, ml = 0, Ef = 1, Af = 2, Li = 0, Cf = 1, Rf = 2, If = 3, Pf = 4, Lf = 5, Df = 6, Uf = 7;
  var vh = 300, Ns = 301, Fs = 302, Rr = 303, gl = 304, Ra = 306, Es = 1e3, Zi = 1001, No = 1002, Ln = 1003, Nf = 1004;
  var Ia = 1005;
  var Yn = 1006, _l = 1007;
  var is = 1008;
  var ii = 1009, Mh = 1010, Sh = 1011, Ir = 1012, xl = 1013, ss = 1014, si = 1015, Pr = 1016, yl = 1017, vl = 1018, Os = 1020, bh = 35902, wh = 1021, Th = 1022, Nn = 1023, Eh = 1024, Ah = 1025, bs = 1026, As = 1027, Ch = 1028, Ml = 1029, Rh = 1030, Sl = 1031;
  var bl = 1033, Pa = 33776, La = 33777, Da = 33778, Ua = 33779, wl = 35840, Tl = 35841, El = 35842, Al = 35843, Cl = 36196, Rl = 37492, Il = 37496, Pl = 37808, Ll = 37809, Dl = 37810, Ul = 37811, Nl = 37812, Fl = 37813, Ol = 37814, Bl = 37815, zl = 37816, kl = 37817, Vl = 37818, Gl = 37819, Hl = 37820, Wl = 37821, Na = 36492, Xl = 36494, Yl = 36495, Ih = 36283, ql = 36284, Zl = 36285, Jl = 36286;
  var ca = 2300, Fo = 2301, Lo = 2302, ch = 2400, hh = 2401, uh = 2402;
  var Ff = 3200, Of = 3201;
  var Kl = 0, Bf = 1, Di = "", zt = "srgb", Cs = "srgb-linear", ha = "linear", pt = "srgb";
  var Ss = 7680;
  var fh = 519, zf = 512, kf = 513, Vf = 514, Ph = 515, Gf = 516, Hf = 517, Wf = 518, Xf = 519, Oo = 35044, $l = 35048;
  var Lh = "300 es", Qn = 2e3, ua = 2001;
  var Ri = class {
    addEventListener(e, t) {
      this._listeners === void 0 && (this._listeners = {});
      let i = this._listeners;
      i[e] === void 0 && (i[e] = []), i[e].indexOf(t) === -1 && i[e].push(t);
    }
    hasEventListener(e, t) {
      let i = this._listeners;
      return i === void 0 ? false : i[e] !== void 0 && i[e].indexOf(t) !== -1;
    }
    removeEventListener(e, t) {
      let i = this._listeners;
      if (i === void 0) return;
      let s = i[e];
      if (s !== void 0) {
        let r = s.indexOf(t);
        r !== -1 && s.splice(r, 1);
      }
    }
    dispatchEvent(e) {
      let t = this._listeners;
      if (t === void 0) return;
      let i = t[e.type];
      if (i !== void 0) {
        e.target = this;
        let s = i.slice(0);
        for (let r = 0, a = s.length; r < a; r++) s[r].call(this, e);
        e.target = null;
      }
    }
  }, ln = ["00", "01", "02", "03", "04", "05", "06", "07", "08", "09", "0a", "0b", "0c", "0d", "0e", "0f", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "1a", "1b", "1c", "1d", "1e", "1f", "20", "21", "22", "23", "24", "25", "26", "27", "28", "29", "2a", "2b", "2c", "2d", "2e", "2f", "30", "31", "32", "33", "34", "35", "36", "37", "38", "39", "3a", "3b", "3c", "3d", "3e", "3f", "40", "41", "42", "43", "44", "45", "46", "47", "48", "49", "4a", "4b", "4c", "4d", "4e", "4f", "50", "51", "52", "53", "54", "55", "56", "57", "58", "59", "5a", "5b", "5c", "5d", "5e", "5f", "60", "61", "62", "63", "64", "65", "66", "67", "68", "69", "6a", "6b", "6c", "6d", "6e", "6f", "70", "71", "72", "73", "74", "75", "76", "77", "78", "79", "7a", "7b", "7c", "7d", "7e", "7f", "80", "81", "82", "83", "84", "85", "86", "87", "88", "89", "8a", "8b", "8c", "8d", "8e", "8f", "90", "91", "92", "93", "94", "95", "96", "97", "98", "99", "9a", "9b", "9c", "9d", "9e", "9f", "a0", "a1", "a2", "a3", "a4", "a5", "a6", "a7", "a8", "a9", "aa", "ab", "ac", "ad", "ae", "af", "b0", "b1", "b2", "b3", "b4", "b5", "b6", "b7", "b8", "b9", "ba", "bb", "bc", "bd", "be", "bf", "c0", "c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9", "ca", "cb", "cc", "cd", "ce", "cf", "d0", "d1", "d2", "d3", "d4", "d5", "d6", "d7", "d8", "d9", "da", "db", "dc", "dd", "de", "df", "e0", "e1", "e2", "e3", "e4", "e5", "e6", "e7", "e8", "e9", "ea", "eb", "ec", "ed", "ee", "ef", "f0", "f1", "f2", "f3", "f4", "f5", "f6", "f7", "f8", "f9", "fa", "fb", "fc", "fd", "fe", "ff"];
  var Oc = Math.PI / 180, Bo = 180 / Math.PI;
  function Ji() {
    let n = Math.random() * 4294967295 | 0, e = Math.random() * 4294967295 | 0, t = Math.random() * 4294967295 | 0, i = Math.random() * 4294967295 | 0;
    return (ln[n & 255] + ln[n >> 8 & 255] + ln[n >> 16 & 255] + ln[n >> 24 & 255] + "-" + ln[e & 255] + ln[e >> 8 & 255] + "-" + ln[e >> 16 & 15 | 64] + ln[e >> 24 & 255] + "-" + ln[t & 63 | 128] + ln[t >> 8 & 255] + "-" + ln[t >> 16 & 255] + ln[t >> 24 & 255] + ln[i & 255] + ln[i >> 8 & 255] + ln[i >> 16 & 255] + ln[i >> 24 & 255]).toLowerCase();
  }
  function je(n, e, t) {
    return Math.max(e, Math.min(t, n));
  }
  function Op(n, e) {
    return (n % e + e) % e;
  }
  function Bc(n, e, t) {
    return (1 - t) * n + t * e;
  }
  function jn(n, e) {
    switch (e.constructor) {
      case Float32Array:
        return n;
      case Uint32Array:
        return n / 4294967295;
      case Uint16Array:
        return n / 65535;
      case Uint8Array:
        return n / 255;
      case Int32Array:
        return Math.max(n / 2147483647, -1);
      case Int16Array:
        return Math.max(n / 32767, -1);
      case Int8Array:
        return Math.max(n / 127, -1);
      default:
        throw new Error("Invalid component type.");
    }
  }
  function _t(n, e) {
    switch (e.constructor) {
      case Float32Array:
        return n;
      case Uint32Array:
        return Math.round(n * 4294967295);
      case Uint16Array:
        return Math.round(n * 65535);
      case Uint8Array:
        return Math.round(n * 255);
      case Int32Array:
        return Math.round(n * 2147483647);
      case Int16Array:
        return Math.round(n * 32767);
      case Int8Array:
        return Math.round(n * 127);
      default:
        throw new Error("Invalid component type.");
    }
  }
  var Ne = class n {
    constructor(e = 0, t = 0) {
      n.prototype.isVector2 = true, this.x = e, this.y = t;
    }
    get width() {
      return this.x;
    }
    set width(e) {
      this.x = e;
    }
    get height() {
      return this.y;
    }
    set height(e) {
      this.y = e;
    }
    set(e, t) {
      return this.x = e, this.y = t, this;
    }
    setScalar(e) {
      return this.x = e, this.y = e, this;
    }
    setX(e) {
      return this.x = e, this;
    }
    setY(e) {
      return this.y = e, this;
    }
    setComponent(e, t) {
      switch (e) {
        case 0:
          this.x = t;
          break;
        case 1:
          this.y = t;
          break;
        default:
          throw new Error("index is out of range: " + e);
      }
      return this;
    }
    getComponent(e) {
      switch (e) {
        case 0:
          return this.x;
        case 1:
          return this.y;
        default:
          throw new Error("index is out of range: " + e);
      }
    }
    clone() {
      return new this.constructor(this.x, this.y);
    }
    copy(e) {
      return this.x = e.x, this.y = e.y, this;
    }
    add(e) {
      return this.x += e.x, this.y += e.y, this;
    }
    addScalar(e) {
      return this.x += e, this.y += e, this;
    }
    addVectors(e, t) {
      return this.x = e.x + t.x, this.y = e.y + t.y, this;
    }
    addScaledVector(e, t) {
      return this.x += e.x * t, this.y += e.y * t, this;
    }
    sub(e) {
      return this.x -= e.x, this.y -= e.y, this;
    }
    subScalar(e) {
      return this.x -= e, this.y -= e, this;
    }
    subVectors(e, t) {
      return this.x = e.x - t.x, this.y = e.y - t.y, this;
    }
    multiply(e) {
      return this.x *= e.x, this.y *= e.y, this;
    }
    multiplyScalar(e) {
      return this.x *= e, this.y *= e, this;
    }
    divide(e) {
      return this.x /= e.x, this.y /= e.y, this;
    }
    divideScalar(e) {
      return this.multiplyScalar(1 / e);
    }
    applyMatrix3(e) {
      let t = this.x, i = this.y, s = e.elements;
      return this.x = s[0] * t + s[3] * i + s[6], this.y = s[1] * t + s[4] * i + s[7], this;
    }
    min(e) {
      return this.x = Math.min(this.x, e.x), this.y = Math.min(this.y, e.y), this;
    }
    max(e) {
      return this.x = Math.max(this.x, e.x), this.y = Math.max(this.y, e.y), this;
    }
    clamp(e, t) {
      return this.x = je(this.x, e.x, t.x), this.y = je(this.y, e.y, t.y), this;
    }
    clampScalar(e, t) {
      return this.x = je(this.x, e, t), this.y = je(this.y, e, t), this;
    }
    clampLength(e, t) {
      let i = this.length();
      return this.divideScalar(i || 1).multiplyScalar(je(i, e, t));
    }
    floor() {
      return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this;
    }
    ceil() {
      return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this;
    }
    round() {
      return this.x = Math.round(this.x), this.y = Math.round(this.y), this;
    }
    roundToZero() {
      return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this;
    }
    negate() {
      return this.x = -this.x, this.y = -this.y, this;
    }
    dot(e) {
      return this.x * e.x + this.y * e.y;
    }
    cross(e) {
      return this.x * e.y - this.y * e.x;
    }
    lengthSq() {
      return this.x * this.x + this.y * this.y;
    }
    length() {
      return Math.sqrt(this.x * this.x + this.y * this.y);
    }
    manhattanLength() {
      return Math.abs(this.x) + Math.abs(this.y);
    }
    normalize() {
      return this.divideScalar(this.length() || 1);
    }
    angle() {
      return Math.atan2(-this.y, -this.x) + Math.PI;
    }
    angleTo(e) {
      let t = Math.sqrt(this.lengthSq() * e.lengthSq());
      if (t === 0) return Math.PI / 2;
      let i = this.dot(e) / t;
      return Math.acos(je(i, -1, 1));
    }
    distanceTo(e) {
      return Math.sqrt(this.distanceToSquared(e));
    }
    distanceToSquared(e) {
      let t = this.x - e.x, i = this.y - e.y;
      return t * t + i * i;
    }
    manhattanDistanceTo(e) {
      return Math.abs(this.x - e.x) + Math.abs(this.y - e.y);
    }
    setLength(e) {
      return this.normalize().multiplyScalar(e);
    }
    lerp(e, t) {
      return this.x += (e.x - this.x) * t, this.y += (e.y - this.y) * t, this;
    }
    lerpVectors(e, t, i) {
      return this.x = e.x + (t.x - e.x) * i, this.y = e.y + (t.y - e.y) * i, this;
    }
    equals(e) {
      return e.x === this.x && e.y === this.y;
    }
    fromArray(e, t = 0) {
      return this.x = e[t], this.y = e[t + 1], this;
    }
    toArray(e = [], t = 0) {
      return e[t] = this.x, e[t + 1] = this.y, e;
    }
    fromBufferAttribute(e, t) {
      return this.x = e.getX(t), this.y = e.getY(t), this;
    }
    rotateAround(e, t) {
      let i = Math.cos(t), s = Math.sin(t), r = this.x - e.x, a = this.y - e.y;
      return this.x = r * i - a * s + e.x, this.y = r * s + a * i + e.y, this;
    }
    random() {
      return this.x = Math.random(), this.y = Math.random(), this;
    }
    *[Symbol.iterator]() {
      yield this.x, yield this.y;
    }
  }, Oe = class n {
    constructor(e, t, i, s, r, a, o, l, c) {
      n.prototype.isMatrix3 = true, this.elements = [1, 0, 0, 0, 1, 0, 0, 0, 1], e !== void 0 && this.set(e, t, i, s, r, a, o, l, c);
    }
    set(e, t, i, s, r, a, o, l, c) {
      let h = this.elements;
      return h[0] = e, h[1] = s, h[2] = o, h[3] = t, h[4] = r, h[5] = l, h[6] = i, h[7] = a, h[8] = c, this;
    }
    identity() {
      return this.set(1, 0, 0, 0, 1, 0, 0, 0, 1), this;
    }
    copy(e) {
      let t = this.elements, i = e.elements;
      return t[0] = i[0], t[1] = i[1], t[2] = i[2], t[3] = i[3], t[4] = i[4], t[5] = i[5], t[6] = i[6], t[7] = i[7], t[8] = i[8], this;
    }
    extractBasis(e, t, i) {
      return e.setFromMatrix3Column(this, 0), t.setFromMatrix3Column(this, 1), i.setFromMatrix3Column(this, 2), this;
    }
    setFromMatrix4(e) {
      let t = e.elements;
      return this.set(t[0], t[4], t[8], t[1], t[5], t[9], t[2], t[6], t[10]), this;
    }
    multiply(e) {
      return this.multiplyMatrices(this, e);
    }
    premultiply(e) {
      return this.multiplyMatrices(e, this);
    }
    multiplyMatrices(e, t) {
      let i = e.elements, s = t.elements, r = this.elements, a = i[0], o = i[3], l = i[6], c = i[1], h = i[4], u = i[7], f = i[2], p = i[5], g = i[8], _ = s[0], m = s[3], d = s[6], w = s[1], v = s[4], x = s[7], A = s[2], T = s[5], C = s[8];
      return r[0] = a * _ + o * w + l * A, r[3] = a * m + o * v + l * T, r[6] = a * d + o * x + l * C, r[1] = c * _ + h * w + u * A, r[4] = c * m + h * v + u * T, r[7] = c * d + h * x + u * C, r[2] = f * _ + p * w + g * A, r[5] = f * m + p * v + g * T, r[8] = f * d + p * x + g * C, this;
    }
    multiplyScalar(e) {
      let t = this.elements;
      return t[0] *= e, t[3] *= e, t[6] *= e, t[1] *= e, t[4] *= e, t[7] *= e, t[2] *= e, t[5] *= e, t[8] *= e, this;
    }
    determinant() {
      let e = this.elements, t = e[0], i = e[1], s = e[2], r = e[3], a = e[4], o = e[5], l = e[6], c = e[7], h = e[8];
      return t * a * h - t * o * c - i * r * h + i * o * l + s * r * c - s * a * l;
    }
    invert() {
      let e = this.elements, t = e[0], i = e[1], s = e[2], r = e[3], a = e[4], o = e[5], l = e[6], c = e[7], h = e[8], u = h * a - o * c, f = o * l - h * r, p = c * r - a * l, g = t * u + i * f + s * p;
      if (g === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
      let _ = 1 / g;
      return e[0] = u * _, e[1] = (s * c - h * i) * _, e[2] = (o * i - s * a) * _, e[3] = f * _, e[4] = (h * t - s * l) * _, e[5] = (s * r - o * t) * _, e[6] = p * _, e[7] = (i * l - c * t) * _, e[8] = (a * t - i * r) * _, this;
    }
    transpose() {
      let e, t = this.elements;
      return e = t[1], t[1] = t[3], t[3] = e, e = t[2], t[2] = t[6], t[6] = e, e = t[5], t[5] = t[7], t[7] = e, this;
    }
    getNormalMatrix(e) {
      return this.setFromMatrix4(e).invert().transpose();
    }
    transposeIntoArray(e) {
      let t = this.elements;
      return e[0] = t[0], e[1] = t[3], e[2] = t[6], e[3] = t[1], e[4] = t[4], e[5] = t[7], e[6] = t[2], e[7] = t[5], e[8] = t[8], this;
    }
    setUvTransform(e, t, i, s, r, a, o) {
      let l = Math.cos(r), c = Math.sin(r);
      return this.set(i * l, i * c, -i * (l * a + c * o) + a + e, -s * c, s * l, -s * (-c * a + l * o) + o + t, 0, 0, 1), this;
    }
    scale(e, t) {
      return this.premultiply(zc.makeScale(e, t)), this;
    }
    rotate(e) {
      return this.premultiply(zc.makeRotation(-e)), this;
    }
    translate(e, t) {
      return this.premultiply(zc.makeTranslation(e, t)), this;
    }
    makeTranslation(e, t) {
      return e.isVector2 ? this.set(1, 0, e.x, 0, 1, e.y, 0, 0, 1) : this.set(1, 0, e, 0, 1, t, 0, 0, 1), this;
    }
    makeRotation(e) {
      let t = Math.cos(e), i = Math.sin(e);
      return this.set(t, -i, 0, i, t, 0, 0, 0, 1), this;
    }
    makeScale(e, t) {
      return this.set(e, 0, 0, 0, t, 0, 0, 0, 1), this;
    }
    equals(e) {
      let t = this.elements, i = e.elements;
      for (let s = 0; s < 9; s++) if (t[s] !== i[s]) return false;
      return true;
    }
    fromArray(e, t = 0) {
      for (let i = 0; i < 9; i++) this.elements[i] = e[i + t];
      return this;
    }
    toArray(e = [], t = 0) {
      let i = this.elements;
      return e[t] = i[0], e[t + 1] = i[1], e[t + 2] = i[2], e[t + 3] = i[3], e[t + 4] = i[4], e[t + 5] = i[5], e[t + 6] = i[6], e[t + 7] = i[7], e[t + 8] = i[8], e;
    }
    clone() {
      return new this.constructor().fromArray(this.elements);
    }
  }, zc = new Oe();
  function Dh(n) {
    for (let e = n.length - 1; e >= 0; --e) if (n[e] >= 65535) return true;
    return false;
  }
  function fa(n) {
    return document.createElementNS("http://www.w3.org/1999/xhtml", n);
  }
  function Yf() {
    let n = fa("canvas");
    return n.style.display = "block", n;
  }
  var Du = {};
  function rs(n) {
    n in Du || (Du[n] = true, console.warn(n));
  }
  function qf(n, e, t) {
    return new Promise(function(i, s) {
      function r() {
        switch (n.clientWaitSync(e, n.SYNC_FLUSH_COMMANDS_BIT, 0)) {
          case n.WAIT_FAILED:
            s();
            break;
          case n.TIMEOUT_EXPIRED:
            setTimeout(r, t);
            break;
          default:
            i();
        }
      }
      setTimeout(r, t);
    });
  }
  function Zf(n) {
    let e = n.elements;
    e[2] = 0.5 * e[2] + 0.5 * e[3], e[6] = 0.5 * e[6] + 0.5 * e[7], e[10] = 0.5 * e[10] + 0.5 * e[11], e[14] = 0.5 * e[14] + 0.5 * e[15];
  }
  function Jf(n) {
    let e = n.elements;
    e[11] === -1 ? (e[10] = -e[10] - 1, e[14] = -e[14]) : (e[10] = -e[10], e[14] = -e[14] + 1);
  }
  var Uu = new Oe().set(0.4123908, 0.3575843, 0.1804808, 0.212639, 0.7151687, 0.0721923, 0.0193308, 0.1191948, 0.9505322), Nu = new Oe().set(3.2409699, -1.5373832, -0.4986108, -0.9692436, 1.8759675, 0.0415551, 0.0556301, -0.203977, 1.0569715);
  function Bp() {
    let n = { enabled: true, workingColorSpace: Cs, spaces: {}, convert: function(s, r, a) {
      return this.enabled === false || r === a || !r || !a || (this.spaces[r].transfer === pt && (s.r = Ai(s.r), s.g = Ai(s.g), s.b = Ai(s.b)), this.spaces[r].primaries !== this.spaces[a].primaries && (s.applyMatrix3(this.spaces[r].toXYZ), s.applyMatrix3(this.spaces[a].fromXYZ)), this.spaces[a].transfer === pt && (s.r = yr(s.r), s.g = yr(s.g), s.b = yr(s.b))), s;
    }, fromWorkingColorSpace: function(s, r) {
      return this.convert(s, this.workingColorSpace, r);
    }, toWorkingColorSpace: function(s, r) {
      return this.convert(s, r, this.workingColorSpace);
    }, getPrimaries: function(s) {
      return this.spaces[s].primaries;
    }, getTransfer: function(s) {
      return s === Di ? ha : this.spaces[s].transfer;
    }, getLuminanceCoefficients: function(s, r = this.workingColorSpace) {
      return s.fromArray(this.spaces[r].luminanceCoefficients);
    }, define: function(s) {
      Object.assign(this.spaces, s);
    }, _getMatrix: function(s, r, a) {
      return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ);
    }, _getDrawingBufferColorSpace: function(s) {
      return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace;
    }, _getUnpackColorSpace: function(s = this.workingColorSpace) {
      return this.spaces[s].workingColorSpaceConfig.unpackColorSpace;
    } }, e = [0.64, 0.33, 0.3, 0.6, 0.15, 0.06], t = [0.2126, 0.7152, 0.0722], i = [0.3127, 0.329];
    return n.define({ [Cs]: { primaries: e, whitePoint: i, transfer: ha, toXYZ: Uu, fromXYZ: Nu, luminanceCoefficients: t, workingColorSpaceConfig: { unpackColorSpace: zt }, outputColorSpaceConfig: { drawingBufferColorSpace: zt } }, [zt]: { primaries: e, whitePoint: i, transfer: pt, toXYZ: Uu, fromXYZ: Nu, luminanceCoefficients: t, outputColorSpaceConfig: { drawingBufferColorSpace: zt } } }), n;
  }
  var st = Bp();
  function Ai(n) {
    return n < 0.04045 ? n * 0.0773993808 : Math.pow(n * 0.9478672986 + 0.0521327014, 2.4);
  }
  function yr(n) {
    return n < 31308e-7 ? n * 12.92 : 1.055 * Math.pow(n, 0.41666) - 0.055;
  }
  var ir, zo = class {
    static getDataURL(e) {
      if (/^data:/i.test(e.src) || typeof HTMLCanvasElement > "u") return e.src;
      let t;
      if (e instanceof HTMLCanvasElement) t = e;
      else {
        ir === void 0 && (ir = fa("canvas")), ir.width = e.width, ir.height = e.height;
        let i = ir.getContext("2d");
        e instanceof ImageData ? i.putImageData(e, 0, 0) : i.drawImage(e, 0, 0, e.width, e.height), t = ir;
      }
      return t.toDataURL("image/png");
    }
    static sRGBToLinear(e) {
      if (typeof HTMLImageElement < "u" && e instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && e instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && e instanceof ImageBitmap) {
        let t = fa("canvas");
        t.width = e.width, t.height = e.height;
        let i = t.getContext("2d");
        i.drawImage(e, 0, 0, e.width, e.height);
        let s = i.getImageData(0, 0, e.width, e.height), r = s.data;
        for (let a = 0; a < r.length; a++) r[a] = Ai(r[a] / 255) * 255;
        return i.putImageData(s, 0, 0), t;
      } else if (e.data) {
        let t = e.data.slice(0);
        for (let i = 0; i < t.length; i++) t instanceof Uint8Array || t instanceof Uint8ClampedArray ? t[i] = Math.floor(Ai(t[i] / 255) * 255) : t[i] = Ai(t[i]);
        return { data: t, width: e.width, height: e.height };
      } else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."), e;
    }
  }, zp = 0, vr = class {
    constructor(e = null) {
      this.isSource = true, Object.defineProperty(this, "id", { value: zp++ }), this.uuid = Ji(), this.data = e, this.dataReady = true, this.version = 0;
    }
    set needsUpdate(e) {
      e === true && this.version++;
    }
    toJSON(e) {
      let t = e === void 0 || typeof e == "string";
      if (!t && e.images[this.uuid] !== void 0) return e.images[this.uuid];
      let i = { uuid: this.uuid, url: "" }, s = this.data;
      if (s !== null) {
        let r;
        if (Array.isArray(s)) {
          r = [];
          for (let a = 0, o = s.length; a < o; a++) s[a].isDataTexture ? r.push(kc(s[a].image)) : r.push(kc(s[a]));
        } else r = kc(s);
        i.url = r;
      }
      return t || (e.images[this.uuid] = i), i;
    }
  };
  function kc(n) {
    return typeof HTMLImageElement < "u" && n instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && n instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && n instanceof ImageBitmap ? zo.getDataURL(n) : n.data ? { data: Array.from(n.data), width: n.width, height: n.height, type: n.data.constructor.name } : (console.warn("THREE.Texture: Unable to serialize Texture."), {});
  }
  var kp = 0, en = class n extends Ri {
    constructor(e = n.DEFAULT_IMAGE, t = n.DEFAULT_MAPPING, i = Zi, s = Zi, r = Yn, a = is, o = Nn, l = ii, c = n.DEFAULT_ANISOTROPY, h = Di) {
      super(), this.isTexture = true, Object.defineProperty(this, "id", { value: kp++ }), this.uuid = Ji(), this.name = "", this.source = new vr(e), this.mipmaps = [], this.mapping = t, this.channel = 0, this.wrapS = i, this.wrapT = s, this.magFilter = r, this.minFilter = a, this.anisotropy = c, this.format = o, this.internalFormat = null, this.type = l, this.offset = new Ne(0, 0), this.repeat = new Ne(1, 1), this.center = new Ne(0, 0), this.rotation = 0, this.matrixAutoUpdate = true, this.matrix = new Oe(), this.generateMipmaps = true, this.premultiplyAlpha = false, this.flipY = true, this.unpackAlignment = 4, this.colorSpace = h, this.userData = {}, this.version = 0, this.onUpdate = null, this.renderTarget = null, this.isRenderTargetTexture = false, this.pmremVersion = 0;
    }
    get image() {
      return this.source.data;
    }
    set image(e = null) {
      this.source.data = e;
    }
    updateMatrix() {
      this.matrix.setUvTransform(this.offset.x, this.offset.y, this.repeat.x, this.repeat.y, this.rotation, this.center.x, this.center.y);
    }
    clone() {
      return new this.constructor().copy(this);
    }
    copy(e) {
      return this.name = e.name, this.source = e.source, this.mipmaps = e.mipmaps.slice(0), this.mapping = e.mapping, this.channel = e.channel, this.wrapS = e.wrapS, this.wrapT = e.wrapT, this.magFilter = e.magFilter, this.minFilter = e.minFilter, this.anisotropy = e.anisotropy, this.format = e.format, this.internalFormat = e.internalFormat, this.type = e.type, this.offset.copy(e.offset), this.repeat.copy(e.repeat), this.center.copy(e.center), this.rotation = e.rotation, this.matrixAutoUpdate = e.matrixAutoUpdate, this.matrix.copy(e.matrix), this.generateMipmaps = e.generateMipmaps, this.premultiplyAlpha = e.premultiplyAlpha, this.flipY = e.flipY, this.unpackAlignment = e.unpackAlignment, this.colorSpace = e.colorSpace, this.renderTarget = e.renderTarget, this.isRenderTargetTexture = e.isRenderTargetTexture, this.userData = JSON.parse(JSON.stringify(e.userData)), this.needsUpdate = true, this;
    }
    toJSON(e) {
      let t = e === void 0 || typeof e == "string";
      if (!t && e.textures[this.uuid] !== void 0) return e.textures[this.uuid];
      let i = { metadata: { version: 4.6, type: "Texture", generator: "Texture.toJSON" }, uuid: this.uuid, name: this.name, image: this.source.toJSON(e).uuid, mapping: this.mapping, channel: this.channel, repeat: [this.repeat.x, this.repeat.y], offset: [this.offset.x, this.offset.y], center: [this.center.x, this.center.y], rotation: this.rotation, wrap: [this.wrapS, this.wrapT], format: this.format, internalFormat: this.internalFormat, type: this.type, colorSpace: this.colorSpace, minFilter: this.minFilter, magFilter: this.magFilter, anisotropy: this.anisotropy, flipY: this.flipY, generateMipmaps: this.generateMipmaps, premultiplyAlpha: this.premultiplyAlpha, unpackAlignment: this.unpackAlignment };
      return Object.keys(this.userData).length > 0 && (i.userData = this.userData), t || (e.textures[this.uuid] = i), i;
    }
    dispose() {
      this.dispatchEvent({ type: "dispose" });
    }
    transformUv(e) {
      if (this.mapping !== vh) return e;
      if (e.applyMatrix3(this.matrix), e.x < 0 || e.x > 1) switch (this.wrapS) {
        case Es:
          e.x = e.x - Math.floor(e.x);
          break;
        case Zi:
          e.x = e.x < 0 ? 0 : 1;
          break;
        case No:
          Math.abs(Math.floor(e.x) % 2) === 1 ? e.x = Math.ceil(e.x) - e.x : e.x = e.x - Math.floor(e.x);
          break;
      }
      if (e.y < 0 || e.y > 1) switch (this.wrapT) {
        case Es:
          e.y = e.y - Math.floor(e.y);
          break;
        case Zi:
          e.y = e.y < 0 ? 0 : 1;
          break;
        case No:
          Math.abs(Math.floor(e.y) % 2) === 1 ? e.y = Math.ceil(e.y) - e.y : e.y = e.y - Math.floor(e.y);
          break;
      }
      return this.flipY && (e.y = 1 - e.y), e;
    }
    set needsUpdate(e) {
      e === true && (this.version++, this.source.needsUpdate = true);
    }
    set needsPMREMUpdate(e) {
      e === true && this.pmremVersion++;
    }
  };
  en.DEFAULT_IMAGE = null;
  en.DEFAULT_MAPPING = vh;
  en.DEFAULT_ANISOTROPY = 1;
  var dt = class n {
    constructor(e = 0, t = 0, i = 0, s = 1) {
      n.prototype.isVector4 = true, this.x = e, this.y = t, this.z = i, this.w = s;
    }
    get width() {
      return this.z;
    }
    set width(e) {
      this.z = e;
    }
    get height() {
      return this.w;
    }
    set height(e) {
      this.w = e;
    }
    set(e, t, i, s) {
      return this.x = e, this.y = t, this.z = i, this.w = s, this;
    }
    setScalar(e) {
      return this.x = e, this.y = e, this.z = e, this.w = e, this;
    }
    setX(e) {
      return this.x = e, this;
    }
    setY(e) {
      return this.y = e, this;
    }
    setZ(e) {
      return this.z = e, this;
    }
    setW(e) {
      return this.w = e, this;
    }
    setComponent(e, t) {
      switch (e) {
        case 0:
          this.x = t;
          break;
        case 1:
          this.y = t;
          break;
        case 2:
          this.z = t;
          break;
        case 3:
          this.w = t;
          break;
        default:
          throw new Error("index is out of range: " + e);
      }
      return this;
    }
    getComponent(e) {
      switch (e) {
        case 0:
          return this.x;
        case 1:
          return this.y;
        case 2:
          return this.z;
        case 3:
          return this.w;
        default:
          throw new Error("index is out of range: " + e);
      }
    }
    clone() {
      return new this.constructor(this.x, this.y, this.z, this.w);
    }
    copy(e) {
      return this.x = e.x, this.y = e.y, this.z = e.z, this.w = e.w !== void 0 ? e.w : 1, this;
    }
    add(e) {
      return this.x += e.x, this.y += e.y, this.z += e.z, this.w += e.w, this;
    }
    addScalar(e) {
      return this.x += e, this.y += e, this.z += e, this.w += e, this;
    }
    addVectors(e, t) {
      return this.x = e.x + t.x, this.y = e.y + t.y, this.z = e.z + t.z, this.w = e.w + t.w, this;
    }
    addScaledVector(e, t) {
      return this.x += e.x * t, this.y += e.y * t, this.z += e.z * t, this.w += e.w * t, this;
    }
    sub(e) {
      return this.x -= e.x, this.y -= e.y, this.z -= e.z, this.w -= e.w, this;
    }
    subScalar(e) {
      return this.x -= e, this.y -= e, this.z -= e, this.w -= e, this;
    }
    subVectors(e, t) {
      return this.x = e.x - t.x, this.y = e.y - t.y, this.z = e.z - t.z, this.w = e.w - t.w, this;
    }
    multiply(e) {
      return this.x *= e.x, this.y *= e.y, this.z *= e.z, this.w *= e.w, this;
    }
    multiplyScalar(e) {
      return this.x *= e, this.y *= e, this.z *= e, this.w *= e, this;
    }
    applyMatrix4(e) {
      let t = this.x, i = this.y, s = this.z, r = this.w, a = e.elements;
      return this.x = a[0] * t + a[4] * i + a[8] * s + a[12] * r, this.y = a[1] * t + a[5] * i + a[9] * s + a[13] * r, this.z = a[2] * t + a[6] * i + a[10] * s + a[14] * r, this.w = a[3] * t + a[7] * i + a[11] * s + a[15] * r, this;
    }
    divide(e) {
      return this.x /= e.x, this.y /= e.y, this.z /= e.z, this.w /= e.w, this;
    }
    divideScalar(e) {
      return this.multiplyScalar(1 / e);
    }
    setAxisAngleFromQuaternion(e) {
      this.w = 2 * Math.acos(e.w);
      let t = Math.sqrt(1 - e.w * e.w);
      return t < 1e-4 ? (this.x = 1, this.y = 0, this.z = 0) : (this.x = e.x / t, this.y = e.y / t, this.z = e.z / t), this;
    }
    setAxisAngleFromRotationMatrix(e) {
      let t, i, s, r, l = e.elements, c = l[0], h = l[4], u = l[8], f = l[1], p = l[5], g = l[9], _ = l[2], m = l[6], d = l[10];
      if (Math.abs(h - f) < 0.01 && Math.abs(u - _) < 0.01 && Math.abs(g - m) < 0.01) {
        if (Math.abs(h + f) < 0.1 && Math.abs(u + _) < 0.1 && Math.abs(g + m) < 0.1 && Math.abs(c + p + d - 3) < 0.1) return this.set(1, 0, 0, 0), this;
        t = Math.PI;
        let v = (c + 1) / 2, x = (p + 1) / 2, A = (d + 1) / 2, T = (h + f) / 4, C = (u + _) / 4, I = (g + m) / 4;
        return v > x && v > A ? v < 0.01 ? (i = 0, s = 0.707106781, r = 0.707106781) : (i = Math.sqrt(v), s = T / i, r = C / i) : x > A ? x < 0.01 ? (i = 0.707106781, s = 0, r = 0.707106781) : (s = Math.sqrt(x), i = T / s, r = I / s) : A < 0.01 ? (i = 0.707106781, s = 0.707106781, r = 0) : (r = Math.sqrt(A), i = C / r, s = I / r), this.set(i, s, r, t), this;
      }
      let w = Math.sqrt((m - g) * (m - g) + (u - _) * (u - _) + (f - h) * (f - h));
      return Math.abs(w) < 1e-3 && (w = 1), this.x = (m - g) / w, this.y = (u - _) / w, this.z = (f - h) / w, this.w = Math.acos((c + p + d - 1) / 2), this;
    }
    setFromMatrixPosition(e) {
      let t = e.elements;
      return this.x = t[12], this.y = t[13], this.z = t[14], this.w = t[15], this;
    }
    min(e) {
      return this.x = Math.min(this.x, e.x), this.y = Math.min(this.y, e.y), this.z = Math.min(this.z, e.z), this.w = Math.min(this.w, e.w), this;
    }
    max(e) {
      return this.x = Math.max(this.x, e.x), this.y = Math.max(this.y, e.y), this.z = Math.max(this.z, e.z), this.w = Math.max(this.w, e.w), this;
    }
    clamp(e, t) {
      return this.x = je(this.x, e.x, t.x), this.y = je(this.y, e.y, t.y), this.z = je(this.z, e.z, t.z), this.w = je(this.w, e.w, t.w), this;
    }
    clampScalar(e, t) {
      return this.x = je(this.x, e, t), this.y = je(this.y, e, t), this.z = je(this.z, e, t), this.w = je(this.w, e, t), this;
    }
    clampLength(e, t) {
      let i = this.length();
      return this.divideScalar(i || 1).multiplyScalar(je(i, e, t));
    }
    floor() {
      return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this.w = Math.floor(this.w), this;
    }
    ceil() {
      return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this.w = Math.ceil(this.w), this;
    }
    round() {
      return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this.w = Math.round(this.w), this;
    }
    roundToZero() {
      return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this.w = Math.trunc(this.w), this;
    }
    negate() {
      return this.x = -this.x, this.y = -this.y, this.z = -this.z, this.w = -this.w, this;
    }
    dot(e) {
      return this.x * e.x + this.y * e.y + this.z * e.z + this.w * e.w;
    }
    lengthSq() {
      return this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w;
    }
    length() {
      return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w);
    }
    manhattanLength() {
      return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z) + Math.abs(this.w);
    }
    normalize() {
      return this.divideScalar(this.length() || 1);
    }
    setLength(e) {
      return this.normalize().multiplyScalar(e);
    }
    lerp(e, t) {
      return this.x += (e.x - this.x) * t, this.y += (e.y - this.y) * t, this.z += (e.z - this.z) * t, this.w += (e.w - this.w) * t, this;
    }
    lerpVectors(e, t, i) {
      return this.x = e.x + (t.x - e.x) * i, this.y = e.y + (t.y - e.y) * i, this.z = e.z + (t.z - e.z) * i, this.w = e.w + (t.w - e.w) * i, this;
    }
    equals(e) {
      return e.x === this.x && e.y === this.y && e.z === this.z && e.w === this.w;
    }
    fromArray(e, t = 0) {
      return this.x = e[t], this.y = e[t + 1], this.z = e[t + 2], this.w = e[t + 3], this;
    }
    toArray(e = [], t = 0) {
      return e[t] = this.x, e[t + 1] = this.y, e[t + 2] = this.z, e[t + 3] = this.w, e;
    }
    fromBufferAttribute(e, t) {
      return this.x = e.getX(t), this.y = e.getY(t), this.z = e.getZ(t), this.w = e.getW(t), this;
    }
    random() {
      return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this.w = Math.random(), this;
    }
    *[Symbol.iterator]() {
      yield this.x, yield this.y, yield this.z, yield this.w;
    }
  }, ko = class extends Ri {
    constructor(e = 1, t = 1, i = {}) {
      super(), this.isRenderTarget = true, this.width = e, this.height = t, this.depth = 1, this.scissor = new dt(0, 0, e, t), this.scissorTest = false, this.viewport = new dt(0, 0, e, t);
      let s = { width: e, height: t, depth: 1 };
      i = Object.assign({ generateMipmaps: false, internalFormat: null, minFilter: Yn, depthBuffer: true, stencilBuffer: false, resolveDepthBuffer: true, resolveStencilBuffer: true, depthTexture: null, samples: 0, count: 1 }, i);
      let r = new en(s, i.mapping, i.wrapS, i.wrapT, i.magFilter, i.minFilter, i.format, i.type, i.anisotropy, i.colorSpace);
      r.flipY = false, r.generateMipmaps = i.generateMipmaps, r.internalFormat = i.internalFormat, this.textures = [];
      let a = i.count;
      for (let o = 0; o < a; o++) this.textures[o] = r.clone(), this.textures[o].isRenderTargetTexture = true, this.textures[o].renderTarget = this;
      this.depthBuffer = i.depthBuffer, this.stencilBuffer = i.stencilBuffer, this.resolveDepthBuffer = i.resolveDepthBuffer, this.resolveStencilBuffer = i.resolveStencilBuffer, this._depthTexture = null, this.depthTexture = i.depthTexture, this.samples = i.samples;
    }
    get texture() {
      return this.textures[0];
    }
    set texture(e) {
      this.textures[0] = e;
    }
    set depthTexture(e) {
      this._depthTexture !== null && (this._depthTexture.renderTarget = null), e !== null && (e.renderTarget = this), this._depthTexture = e;
    }
    get depthTexture() {
      return this._depthTexture;
    }
    setSize(e, t, i = 1) {
      if (this.width !== e || this.height !== t || this.depth !== i) {
        this.width = e, this.height = t, this.depth = i;
        for (let s = 0, r = this.textures.length; s < r; s++) this.textures[s].image.width = e, this.textures[s].image.height = t, this.textures[s].image.depth = i;
        this.dispose();
      }
      this.viewport.set(0, 0, e, t), this.scissor.set(0, 0, e, t);
    }
    clone() {
      return new this.constructor().copy(this);
    }
    copy(e) {
      this.width = e.width, this.height = e.height, this.depth = e.depth, this.scissor.copy(e.scissor), this.scissorTest = e.scissorTest, this.viewport.copy(e.viewport), this.textures.length = 0;
      for (let t = 0, i = e.textures.length; t < i; t++) {
        this.textures[t] = e.textures[t].clone(), this.textures[t].isRenderTargetTexture = true, this.textures[t].renderTarget = this;
        let s = Object.assign({}, e.textures[t].image);
        this.textures[t].source = new vr(s);
      }
      return this.depthBuffer = e.depthBuffer, this.stencilBuffer = e.stencilBuffer, this.resolveDepthBuffer = e.resolveDepthBuffer, this.resolveStencilBuffer = e.resolveStencilBuffer, e.depthTexture !== null && (this.depthTexture = e.depthTexture.clone()), this.samples = e.samples, this;
    }
    dispose() {
      this.dispatchEvent({ type: "dispose" });
    }
  }, ei = class extends ko {
    constructor(e = 1, t = 1, i = {}) {
      super(e, t, i), this.isWebGLRenderTarget = true;
    }
  }, da = class extends en {
    constructor(e = null, t = 1, i = 1, s = 1) {
      super(null), this.isDataArrayTexture = true, this.image = { data: e, width: t, height: i, depth: s }, this.magFilter = Ln, this.minFilter = Ln, this.wrapR = Zi, this.generateMipmaps = false, this.flipY = false, this.unpackAlignment = 1, this.layerUpdates = /* @__PURE__ */ new Set();
    }
    addLayerUpdate(e) {
      this.layerUpdates.add(e);
    }
    clearLayerUpdates() {
      this.layerUpdates.clear();
    }
  };
  var Vo = class extends en {
    constructor(e = null, t = 1, i = 1, s = 1) {
      super(null), this.isData3DTexture = true, this.image = { data: e, width: t, height: i, depth: s }, this.magFilter = Ln, this.minFilter = Ln, this.wrapR = Zi, this.generateMipmaps = false, this.flipY = false, this.unpackAlignment = 1;
    }
  };
  var Ii = class {
    constructor(e = 0, t = 0, i = 0, s = 1) {
      this.isQuaternion = true, this._x = e, this._y = t, this._z = i, this._w = s;
    }
    static slerpFlat(e, t, i, s, r, a, o) {
      let l = i[s + 0], c = i[s + 1], h = i[s + 2], u = i[s + 3], f = r[a + 0], p = r[a + 1], g = r[a + 2], _ = r[a + 3];
      if (o === 0) {
        e[t + 0] = l, e[t + 1] = c, e[t + 2] = h, e[t + 3] = u;
        return;
      }
      if (o === 1) {
        e[t + 0] = f, e[t + 1] = p, e[t + 2] = g, e[t + 3] = _;
        return;
      }
      if (u !== _ || l !== f || c !== p || h !== g) {
        let m = 1 - o, d = l * f + c * p + h * g + u * _, w = d >= 0 ? 1 : -1, v = 1 - d * d;
        if (v > Number.EPSILON) {
          let A = Math.sqrt(v), T = Math.atan2(A, d * w);
          m = Math.sin(m * T) / A, o = Math.sin(o * T) / A;
        }
        let x = o * w;
        if (l = l * m + f * x, c = c * m + p * x, h = h * m + g * x, u = u * m + _ * x, m === 1 - o) {
          let A = 1 / Math.sqrt(l * l + c * c + h * h + u * u);
          l *= A, c *= A, h *= A, u *= A;
        }
      }
      e[t] = l, e[t + 1] = c, e[t + 2] = h, e[t + 3] = u;
    }
    static multiplyQuaternionsFlat(e, t, i, s, r, a) {
      let o = i[s], l = i[s + 1], c = i[s + 2], h = i[s + 3], u = r[a], f = r[a + 1], p = r[a + 2], g = r[a + 3];
      return e[t] = o * g + h * u + l * p - c * f, e[t + 1] = l * g + h * f + c * u - o * p, e[t + 2] = c * g + h * p + o * f - l * u, e[t + 3] = h * g - o * u - l * f - c * p, e;
    }
    get x() {
      return this._x;
    }
    set x(e) {
      this._x = e, this._onChangeCallback();
    }
    get y() {
      return this._y;
    }
    set y(e) {
      this._y = e, this._onChangeCallback();
    }
    get z() {
      return this._z;
    }
    set z(e) {
      this._z = e, this._onChangeCallback();
    }
    get w() {
      return this._w;
    }
    set w(e) {
      this._w = e, this._onChangeCallback();
    }
    set(e, t, i, s) {
      return this._x = e, this._y = t, this._z = i, this._w = s, this._onChangeCallback(), this;
    }
    clone() {
      return new this.constructor(this._x, this._y, this._z, this._w);
    }
    copy(e) {
      return this._x = e.x, this._y = e.y, this._z = e.z, this._w = e.w, this._onChangeCallback(), this;
    }
    setFromEuler(e, t = true) {
      let i = e._x, s = e._y, r = e._z, a = e._order, o = Math.cos, l = Math.sin, c = o(i / 2), h = o(s / 2), u = o(r / 2), f = l(i / 2), p = l(s / 2), g = l(r / 2);
      switch (a) {
        case "XYZ":
          this._x = f * h * u + c * p * g, this._y = c * p * u - f * h * g, this._z = c * h * g + f * p * u, this._w = c * h * u - f * p * g;
          break;
        case "YXZ":
          this._x = f * h * u + c * p * g, this._y = c * p * u - f * h * g, this._z = c * h * g - f * p * u, this._w = c * h * u + f * p * g;
          break;
        case "ZXY":
          this._x = f * h * u - c * p * g, this._y = c * p * u + f * h * g, this._z = c * h * g + f * p * u, this._w = c * h * u - f * p * g;
          break;
        case "ZYX":
          this._x = f * h * u - c * p * g, this._y = c * p * u + f * h * g, this._z = c * h * g - f * p * u, this._w = c * h * u + f * p * g;
          break;
        case "YZX":
          this._x = f * h * u + c * p * g, this._y = c * p * u + f * h * g, this._z = c * h * g - f * p * u, this._w = c * h * u - f * p * g;
          break;
        case "XZY":
          this._x = f * h * u - c * p * g, this._y = c * p * u - f * h * g, this._z = c * h * g + f * p * u, this._w = c * h * u + f * p * g;
          break;
        default:
          console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: " + a);
      }
      return t === true && this._onChangeCallback(), this;
    }
    setFromAxisAngle(e, t) {
      let i = t / 2, s = Math.sin(i);
      return this._x = e.x * s, this._y = e.y * s, this._z = e.z * s, this._w = Math.cos(i), this._onChangeCallback(), this;
    }
    setFromRotationMatrix(e) {
      let t = e.elements, i = t[0], s = t[4], r = t[8], a = t[1], o = t[5], l = t[9], c = t[2], h = t[6], u = t[10], f = i + o + u;
      if (f > 0) {
        let p = 0.5 / Math.sqrt(f + 1);
        this._w = 0.25 / p, this._x = (h - l) * p, this._y = (r - c) * p, this._z = (a - s) * p;
      } else if (i > o && i > u) {
        let p = 2 * Math.sqrt(1 + i - o - u);
        this._w = (h - l) / p, this._x = 0.25 * p, this._y = (s + a) / p, this._z = (r + c) / p;
      } else if (o > u) {
        let p = 2 * Math.sqrt(1 + o - i - u);
        this._w = (r - c) / p, this._x = (s + a) / p, this._y = 0.25 * p, this._z = (l + h) / p;
      } else {
        let p = 2 * Math.sqrt(1 + u - i - o);
        this._w = (a - s) / p, this._x = (r + c) / p, this._y = (l + h) / p, this._z = 0.25 * p;
      }
      return this._onChangeCallback(), this;
    }
    setFromUnitVectors(e, t) {
      let i = e.dot(t) + 1;
      return i < Number.EPSILON ? (i = 0, Math.abs(e.x) > Math.abs(e.z) ? (this._x = -e.y, this._y = e.x, this._z = 0, this._w = i) : (this._x = 0, this._y = -e.z, this._z = e.y, this._w = i)) : (this._x = e.y * t.z - e.z * t.y, this._y = e.z * t.x - e.x * t.z, this._z = e.x * t.y - e.y * t.x, this._w = i), this.normalize();
    }
    angleTo(e) {
      return 2 * Math.acos(Math.abs(je(this.dot(e), -1, 1)));
    }
    rotateTowards(e, t) {
      let i = this.angleTo(e);
      if (i === 0) return this;
      let s = Math.min(1, t / i);
      return this.slerp(e, s), this;
    }
    identity() {
      return this.set(0, 0, 0, 1);
    }
    invert() {
      return this.conjugate();
    }
    conjugate() {
      return this._x *= -1, this._y *= -1, this._z *= -1, this._onChangeCallback(), this;
    }
    dot(e) {
      return this._x * e._x + this._y * e._y + this._z * e._z + this._w * e._w;
    }
    lengthSq() {
      return this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w;
    }
    length() {
      return Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w);
    }
    normalize() {
      let e = this.length();
      return e === 0 ? (this._x = 0, this._y = 0, this._z = 0, this._w = 1) : (e = 1 / e, this._x = this._x * e, this._y = this._y * e, this._z = this._z * e, this._w = this._w * e), this._onChangeCallback(), this;
    }
    multiply(e) {
      return this.multiplyQuaternions(this, e);
    }
    premultiply(e) {
      return this.multiplyQuaternions(e, this);
    }
    multiplyQuaternions(e, t) {
      let i = e._x, s = e._y, r = e._z, a = e._w, o = t._x, l = t._y, c = t._z, h = t._w;
      return this._x = i * h + a * o + s * c - r * l, this._y = s * h + a * l + r * o - i * c, this._z = r * h + a * c + i * l - s * o, this._w = a * h - i * o - s * l - r * c, this._onChangeCallback(), this;
    }
    slerp(e, t) {
      if (t === 0) return this;
      if (t === 1) return this.copy(e);
      let i = this._x, s = this._y, r = this._z, a = this._w, o = a * e._w + i * e._x + s * e._y + r * e._z;
      if (o < 0 ? (this._w = -e._w, this._x = -e._x, this._y = -e._y, this._z = -e._z, o = -o) : this.copy(e), o >= 1) return this._w = a, this._x = i, this._y = s, this._z = r, this;
      let l = 1 - o * o;
      if (l <= Number.EPSILON) {
        let p = 1 - t;
        return this._w = p * a + t * this._w, this._x = p * i + t * this._x, this._y = p * s + t * this._y, this._z = p * r + t * this._z, this.normalize(), this;
      }
      let c = Math.sqrt(l), h = Math.atan2(c, o), u = Math.sin((1 - t) * h) / c, f = Math.sin(t * h) / c;
      return this._w = a * u + this._w * f, this._x = i * u + this._x * f, this._y = s * u + this._y * f, this._z = r * u + this._z * f, this._onChangeCallback(), this;
    }
    slerpQuaternions(e, t, i) {
      return this.copy(e).slerp(t, i);
    }
    random() {
      let e = 2 * Math.PI * Math.random(), t = 2 * Math.PI * Math.random(), i = Math.random(), s = Math.sqrt(1 - i), r = Math.sqrt(i);
      return this.set(s * Math.sin(e), s * Math.cos(e), r * Math.sin(t), r * Math.cos(t));
    }
    equals(e) {
      return e._x === this._x && e._y === this._y && e._z === this._z && e._w === this._w;
    }
    fromArray(e, t = 0) {
      return this._x = e[t], this._y = e[t + 1], this._z = e[t + 2], this._w = e[t + 3], this._onChangeCallback(), this;
    }
    toArray(e = [], t = 0) {
      return e[t] = this._x, e[t + 1] = this._y, e[t + 2] = this._z, e[t + 3] = this._w, e;
    }
    fromBufferAttribute(e, t) {
      return this._x = e.getX(t), this._y = e.getY(t), this._z = e.getZ(t), this._w = e.getW(t), this._onChangeCallback(), this;
    }
    toJSON() {
      return this.toArray();
    }
    _onChange(e) {
      return this._onChangeCallback = e, this;
    }
    _onChangeCallback() {
    }
    *[Symbol.iterator]() {
      yield this._x, yield this._y, yield this._z, yield this._w;
    }
  }, D = class n {
    constructor(e = 0, t = 0, i = 0) {
      n.prototype.isVector3 = true, this.x = e, this.y = t, this.z = i;
    }
    set(e, t, i) {
      return i === void 0 && (i = this.z), this.x = e, this.y = t, this.z = i, this;
    }
    setScalar(e) {
      return this.x = e, this.y = e, this.z = e, this;
    }
    setX(e) {
      return this.x = e, this;
    }
    setY(e) {
      return this.y = e, this;
    }
    setZ(e) {
      return this.z = e, this;
    }
    setComponent(e, t) {
      switch (e) {
        case 0:
          this.x = t;
          break;
        case 1:
          this.y = t;
          break;
        case 2:
          this.z = t;
          break;
        default:
          throw new Error("index is out of range: " + e);
      }
      return this;
    }
    getComponent(e) {
      switch (e) {
        case 0:
          return this.x;
        case 1:
          return this.y;
        case 2:
          return this.z;
        default:
          throw new Error("index is out of range: " + e);
      }
    }
    clone() {
      return new this.constructor(this.x, this.y, this.z);
    }
    copy(e) {
      return this.x = e.x, this.y = e.y, this.z = e.z, this;
    }
    add(e) {
      return this.x += e.x, this.y += e.y, this.z += e.z, this;
    }
    addScalar(e) {
      return this.x += e, this.y += e, this.z += e, this;
    }
    addVectors(e, t) {
      return this.x = e.x + t.x, this.y = e.y + t.y, this.z = e.z + t.z, this;
    }
    addScaledVector(e, t) {
      return this.x += e.x * t, this.y += e.y * t, this.z += e.z * t, this;
    }
    sub(e) {
      return this.x -= e.x, this.y -= e.y, this.z -= e.z, this;
    }
    subScalar(e) {
      return this.x -= e, this.y -= e, this.z -= e, this;
    }
    subVectors(e, t) {
      return this.x = e.x - t.x, this.y = e.y - t.y, this.z = e.z - t.z, this;
    }
    multiply(e) {
      return this.x *= e.x, this.y *= e.y, this.z *= e.z, this;
    }
    multiplyScalar(e) {
      return this.x *= e, this.y *= e, this.z *= e, this;
    }
    multiplyVectors(e, t) {
      return this.x = e.x * t.x, this.y = e.y * t.y, this.z = e.z * t.z, this;
    }
    applyEuler(e) {
      return this.applyQuaternion(Fu.setFromEuler(e));
    }
    applyAxisAngle(e, t) {
      return this.applyQuaternion(Fu.setFromAxisAngle(e, t));
    }
    applyMatrix3(e) {
      let t = this.x, i = this.y, s = this.z, r = e.elements;
      return this.x = r[0] * t + r[3] * i + r[6] * s, this.y = r[1] * t + r[4] * i + r[7] * s, this.z = r[2] * t + r[5] * i + r[8] * s, this;
    }
    applyNormalMatrix(e) {
      return this.applyMatrix3(e).normalize();
    }
    applyMatrix4(e) {
      let t = this.x, i = this.y, s = this.z, r = e.elements, a = 1 / (r[3] * t + r[7] * i + r[11] * s + r[15]);
      return this.x = (r[0] * t + r[4] * i + r[8] * s + r[12]) * a, this.y = (r[1] * t + r[5] * i + r[9] * s + r[13]) * a, this.z = (r[2] * t + r[6] * i + r[10] * s + r[14]) * a, this;
    }
    applyQuaternion(e) {
      let t = this.x, i = this.y, s = this.z, r = e.x, a = e.y, o = e.z, l = e.w, c = 2 * (a * s - o * i), h = 2 * (o * t - r * s), u = 2 * (r * i - a * t);
      return this.x = t + l * c + a * u - o * h, this.y = i + l * h + o * c - r * u, this.z = s + l * u + r * h - a * c, this;
    }
    project(e) {
      return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix);
    }
    unproject(e) {
      return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld);
    }
    transformDirection(e) {
      let t = this.x, i = this.y, s = this.z, r = e.elements;
      return this.x = r[0] * t + r[4] * i + r[8] * s, this.y = r[1] * t + r[5] * i + r[9] * s, this.z = r[2] * t + r[6] * i + r[10] * s, this.normalize();
    }
    divide(e) {
      return this.x /= e.x, this.y /= e.y, this.z /= e.z, this;
    }
    divideScalar(e) {
      return this.multiplyScalar(1 / e);
    }
    min(e) {
      return this.x = Math.min(this.x, e.x), this.y = Math.min(this.y, e.y), this.z = Math.min(this.z, e.z), this;
    }
    max(e) {
      return this.x = Math.max(this.x, e.x), this.y = Math.max(this.y, e.y), this.z = Math.max(this.z, e.z), this;
    }
    clamp(e, t) {
      return this.x = je(this.x, e.x, t.x), this.y = je(this.y, e.y, t.y), this.z = je(this.z, e.z, t.z), this;
    }
    clampScalar(e, t) {
      return this.x = je(this.x, e, t), this.y = je(this.y, e, t), this.z = je(this.z, e, t), this;
    }
    clampLength(e, t) {
      let i = this.length();
      return this.divideScalar(i || 1).multiplyScalar(je(i, e, t));
    }
    floor() {
      return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this;
    }
    ceil() {
      return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this;
    }
    round() {
      return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this;
    }
    roundToZero() {
      return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this;
    }
    negate() {
      return this.x = -this.x, this.y = -this.y, this.z = -this.z, this;
    }
    dot(e) {
      return this.x * e.x + this.y * e.y + this.z * e.z;
    }
    lengthSq() {
      return this.x * this.x + this.y * this.y + this.z * this.z;
    }
    length() {
      return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z);
    }
    manhattanLength() {
      return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z);
    }
    normalize() {
      return this.divideScalar(this.length() || 1);
    }
    setLength(e) {
      return this.normalize().multiplyScalar(e);
    }
    lerp(e, t) {
      return this.x += (e.x - this.x) * t, this.y += (e.y - this.y) * t, this.z += (e.z - this.z) * t, this;
    }
    lerpVectors(e, t, i) {
      return this.x = e.x + (t.x - e.x) * i, this.y = e.y + (t.y - e.y) * i, this.z = e.z + (t.z - e.z) * i, this;
    }
    cross(e) {
      return this.crossVectors(this, e);
    }
    crossVectors(e, t) {
      let i = e.x, s = e.y, r = e.z, a = t.x, o = t.y, l = t.z;
      return this.x = s * l - r * o, this.y = r * a - i * l, this.z = i * o - s * a, this;
    }
    projectOnVector(e) {
      let t = e.lengthSq();
      if (t === 0) return this.set(0, 0, 0);
      let i = e.dot(this) / t;
      return this.copy(e).multiplyScalar(i);
    }
    projectOnPlane(e) {
      return Vc.copy(this).projectOnVector(e), this.sub(Vc);
    }
    reflect(e) {
      return this.sub(Vc.copy(e).multiplyScalar(2 * this.dot(e)));
    }
    angleTo(e) {
      let t = Math.sqrt(this.lengthSq() * e.lengthSq());
      if (t === 0) return Math.PI / 2;
      let i = this.dot(e) / t;
      return Math.acos(je(i, -1, 1));
    }
    distanceTo(e) {
      return Math.sqrt(this.distanceToSquared(e));
    }
    distanceToSquared(e) {
      let t = this.x - e.x, i = this.y - e.y, s = this.z - e.z;
      return t * t + i * i + s * s;
    }
    manhattanDistanceTo(e) {
      return Math.abs(this.x - e.x) + Math.abs(this.y - e.y) + Math.abs(this.z - e.z);
    }
    setFromSpherical(e) {
      return this.setFromSphericalCoords(e.radius, e.phi, e.theta);
    }
    setFromSphericalCoords(e, t, i) {
      let s = Math.sin(t) * e;
      return this.x = s * Math.sin(i), this.y = Math.cos(t) * e, this.z = s * Math.cos(i), this;
    }
    setFromCylindrical(e) {
      return this.setFromCylindricalCoords(e.radius, e.theta, e.y);
    }
    setFromCylindricalCoords(e, t, i) {
      return this.x = e * Math.sin(t), this.y = i, this.z = e * Math.cos(t), this;
    }
    setFromMatrixPosition(e) {
      let t = e.elements;
      return this.x = t[12], this.y = t[13], this.z = t[14], this;
    }
    setFromMatrixScale(e) {
      let t = this.setFromMatrixColumn(e, 0).length(), i = this.setFromMatrixColumn(e, 1).length(), s = this.setFromMatrixColumn(e, 2).length();
      return this.x = t, this.y = i, this.z = s, this;
    }
    setFromMatrixColumn(e, t) {
      return this.fromArray(e.elements, t * 4);
    }
    setFromMatrix3Column(e, t) {
      return this.fromArray(e.elements, t * 3);
    }
    setFromEuler(e) {
      return this.x = e._x, this.y = e._y, this.z = e._z, this;
    }
    setFromColor(e) {
      return this.x = e.r, this.y = e.g, this.z = e.b, this;
    }
    equals(e) {
      return e.x === this.x && e.y === this.y && e.z === this.z;
    }
    fromArray(e, t = 0) {
      return this.x = e[t], this.y = e[t + 1], this.z = e[t + 2], this;
    }
    toArray(e = [], t = 0) {
      return e[t] = this.x, e[t + 1] = this.y, e[t + 2] = this.z, e;
    }
    fromBufferAttribute(e, t) {
      return this.x = e.getX(t), this.y = e.getY(t), this.z = e.getZ(t), this;
    }
    random() {
      return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this;
    }
    randomDirection() {
      let e = Math.random() * Math.PI * 2, t = Math.random() * 2 - 1, i = Math.sqrt(1 - t * t);
      return this.x = i * Math.cos(e), this.y = t, this.z = i * Math.sin(e), this;
    }
    *[Symbol.iterator]() {
      yield this.x, yield this.y, yield this.z;
    }
  }, Vc = new D(), Fu = new Ii(), $i = class {
    constructor(e = new D(1 / 0, 1 / 0, 1 / 0), t = new D(-1 / 0, -1 / 0, -1 / 0)) {
      this.isBox3 = true, this.min = e, this.max = t;
    }
    set(e, t) {
      return this.min.copy(e), this.max.copy(t), this;
    }
    setFromArray(e) {
      this.makeEmpty();
      for (let t = 0, i = e.length; t < i; t += 3) this.expandByPoint(Hn.fromArray(e, t));
      return this;
    }
    setFromBufferAttribute(e) {
      this.makeEmpty();
      for (let t = 0, i = e.count; t < i; t++) this.expandByPoint(Hn.fromBufferAttribute(e, t));
      return this;
    }
    setFromPoints(e) {
      this.makeEmpty();
      for (let t = 0, i = e.length; t < i; t++) this.expandByPoint(e[t]);
      return this;
    }
    setFromCenterAndSize(e, t) {
      let i = Hn.copy(t).multiplyScalar(0.5);
      return this.min.copy(e).sub(i), this.max.copy(e).add(i), this;
    }
    setFromObject(e, t = false) {
      return this.makeEmpty(), this.expandByObject(e, t);
    }
    clone() {
      return new this.constructor().copy(this);
    }
    copy(e) {
      return this.min.copy(e.min), this.max.copy(e.max), this;
    }
    makeEmpty() {
      return this.min.x = this.min.y = this.min.z = 1 / 0, this.max.x = this.max.y = this.max.z = -1 / 0, this;
    }
    isEmpty() {
      return this.max.x < this.min.x || this.max.y < this.min.y || this.max.z < this.min.z;
    }
    getCenter(e) {
      return this.isEmpty() ? e.set(0, 0, 0) : e.addVectors(this.min, this.max).multiplyScalar(0.5);
    }
    getSize(e) {
      return this.isEmpty() ? e.set(0, 0, 0) : e.subVectors(this.max, this.min);
    }
    expandByPoint(e) {
      return this.min.min(e), this.max.max(e), this;
    }
    expandByVector(e) {
      return this.min.sub(e), this.max.add(e), this;
    }
    expandByScalar(e) {
      return this.min.addScalar(-e), this.max.addScalar(e), this;
    }
    expandByObject(e, t = false) {
      e.updateWorldMatrix(false, false);
      let i = e.geometry;
      if (i !== void 0) {
        let r = i.getAttribute("position");
        if (t === true && r !== void 0 && e.isInstancedMesh !== true) for (let a = 0, o = r.count; a < o; a++) e.isMesh === true ? e.getVertexPosition(a, Hn) : Hn.fromBufferAttribute(r, a), Hn.applyMatrix4(e.matrixWorld), this.expandByPoint(Hn);
        else e.boundingBox !== void 0 ? (e.boundingBox === null && e.computeBoundingBox(), lo.copy(e.boundingBox)) : (i.boundingBox === null && i.computeBoundingBox(), lo.copy(i.boundingBox)), lo.applyMatrix4(e.matrixWorld), this.union(lo);
      }
      let s = e.children;
      for (let r = 0, a = s.length; r < a; r++) this.expandByObject(s[r], t);
      return this;
    }
    containsPoint(e) {
      return e.x >= this.min.x && e.x <= this.max.x && e.y >= this.min.y && e.y <= this.max.y && e.z >= this.min.z && e.z <= this.max.z;
    }
    containsBox(e) {
      return this.min.x <= e.min.x && e.max.x <= this.max.x && this.min.y <= e.min.y && e.max.y <= this.max.y && this.min.z <= e.min.z && e.max.z <= this.max.z;
    }
    getParameter(e, t) {
      return t.set((e.x - this.min.x) / (this.max.x - this.min.x), (e.y - this.min.y) / (this.max.y - this.min.y), (e.z - this.min.z) / (this.max.z - this.min.z));
    }
    intersectsBox(e) {
      return e.max.x >= this.min.x && e.min.x <= this.max.x && e.max.y >= this.min.y && e.min.y <= this.max.y && e.max.z >= this.min.z && e.min.z <= this.max.z;
    }
    intersectsSphere(e) {
      return this.clampPoint(e.center, Hn), Hn.distanceToSquared(e.center) <= e.radius * e.radius;
    }
    intersectsPlane(e) {
      let t, i;
      return e.normal.x > 0 ? (t = e.normal.x * this.min.x, i = e.normal.x * this.max.x) : (t = e.normal.x * this.max.x, i = e.normal.x * this.min.x), e.normal.y > 0 ? (t += e.normal.y * this.min.y, i += e.normal.y * this.max.y) : (t += e.normal.y * this.max.y, i += e.normal.y * this.min.y), e.normal.z > 0 ? (t += e.normal.z * this.min.z, i += e.normal.z * this.max.z) : (t += e.normal.z * this.max.z, i += e.normal.z * this.min.z), t <= -e.constant && i >= -e.constant;
    }
    intersectsTriangle(e) {
      if (this.isEmpty()) return false;
      this.getCenter(ea), co.subVectors(this.max, ea), sr.subVectors(e.a, ea), rr.subVectors(e.b, ea), ar.subVectors(e.c, ea), Gi.subVectors(rr, sr), Hi.subVectors(ar, rr), xs.subVectors(sr, ar);
      let t = [0, -Gi.z, Gi.y, 0, -Hi.z, Hi.y, 0, -xs.z, xs.y, Gi.z, 0, -Gi.x, Hi.z, 0, -Hi.x, xs.z, 0, -xs.x, -Gi.y, Gi.x, 0, -Hi.y, Hi.x, 0, -xs.y, xs.x, 0];
      return !Gc(t, sr, rr, ar, co) || (t = [1, 0, 0, 0, 1, 0, 0, 0, 1], !Gc(t, sr, rr, ar, co)) ? false : (ho.crossVectors(Gi, Hi), t = [ho.x, ho.y, ho.z], Gc(t, sr, rr, ar, co));
    }
    clampPoint(e, t) {
      return t.copy(e).clamp(this.min, this.max);
    }
    distanceToPoint(e) {
      return this.clampPoint(e, Hn).distanceTo(e);
    }
    getBoundingSphere(e) {
      return this.isEmpty() ? e.makeEmpty() : (this.getCenter(e.center), e.radius = this.getSize(Hn).length() * 0.5), e;
    }
    intersect(e) {
      return this.min.max(e.min), this.max.min(e.max), this.isEmpty() && this.makeEmpty(), this;
    }
    union(e) {
      return this.min.min(e.min), this.max.max(e.max), this;
    }
    applyMatrix4(e) {
      return this.isEmpty() ? this : (vi[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(e), vi[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(e), vi[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(e), vi[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(e), vi[4].set(this.max.x, this.min.y, this.min.z).applyMatrix4(e), vi[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(e), vi[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(e), vi[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(e), this.setFromPoints(vi), this);
    }
    translate(e) {
      return this.min.add(e), this.max.add(e), this;
    }
    equals(e) {
      return e.min.equals(this.min) && e.max.equals(this.max);
    }
  }, vi = [new D(), new D(), new D(), new D(), new D(), new D(), new D(), new D()], Hn = new D(), lo = new $i(), sr = new D(), rr = new D(), ar = new D(), Gi = new D(), Hi = new D(), xs = new D(), ea = new D(), co = new D(), ho = new D(), ys = new D();
  function Gc(n, e, t, i, s) {
    for (let r = 0, a = n.length - 3; r <= a; r += 3) {
      ys.fromArray(n, r);
      let o = s.x * Math.abs(ys.x) + s.y * Math.abs(ys.y) + s.z * Math.abs(ys.z), l = e.dot(ys), c = t.dot(ys), h = i.dot(ys);
      if (Math.max(-Math.max(l, c, h), Math.min(l, c, h)) > o) return false;
    }
    return true;
  }
  var Vp = new $i(), ta = new D(), Hc = new D(), Rs = class {
    constructor(e = new D(), t = -1) {
      this.isSphere = true, this.center = e, this.radius = t;
    }
    set(e, t) {
      return this.center.copy(e), this.radius = t, this;
    }
    setFromPoints(e, t) {
      let i = this.center;
      t !== void 0 ? i.copy(t) : Vp.setFromPoints(e).getCenter(i);
      let s = 0;
      for (let r = 0, a = e.length; r < a; r++) s = Math.max(s, i.distanceToSquared(e[r]));
      return this.radius = Math.sqrt(s), this;
    }
    copy(e) {
      return this.center.copy(e.center), this.radius = e.radius, this;
    }
    isEmpty() {
      return this.radius < 0;
    }
    makeEmpty() {
      return this.center.set(0, 0, 0), this.radius = -1, this;
    }
    containsPoint(e) {
      return e.distanceToSquared(this.center) <= this.radius * this.radius;
    }
    distanceToPoint(e) {
      return e.distanceTo(this.center) - this.radius;
    }
    intersectsSphere(e) {
      let t = this.radius + e.radius;
      return e.center.distanceToSquared(this.center) <= t * t;
    }
    intersectsBox(e) {
      return e.intersectsSphere(this);
    }
    intersectsPlane(e) {
      return Math.abs(e.distanceToPoint(this.center)) <= this.radius;
    }
    clampPoint(e, t) {
      let i = this.center.distanceToSquared(e);
      return t.copy(e), i > this.radius * this.radius && (t.sub(this.center).normalize(), t.multiplyScalar(this.radius).add(this.center)), t;
    }
    getBoundingBox(e) {
      return this.isEmpty() ? (e.makeEmpty(), e) : (e.set(this.center, this.center), e.expandByScalar(this.radius), e);
    }
    applyMatrix4(e) {
      return this.center.applyMatrix4(e), this.radius = this.radius * e.getMaxScaleOnAxis(), this;
    }
    translate(e) {
      return this.center.add(e), this;
    }
    expandByPoint(e) {
      if (this.isEmpty()) return this.center.copy(e), this.radius = 0, this;
      ta.subVectors(e, this.center);
      let t = ta.lengthSq();
      if (t > this.radius * this.radius) {
        let i = Math.sqrt(t), s = (i - this.radius) * 0.5;
        this.center.addScaledVector(ta, s / i), this.radius += s;
      }
      return this;
    }
    union(e) {
      return e.isEmpty() ? this : this.isEmpty() ? (this.copy(e), this) : (this.center.equals(e.center) === true ? this.radius = Math.max(this.radius, e.radius) : (Hc.subVectors(e.center, this.center).setLength(e.radius), this.expandByPoint(ta.copy(e.center).add(Hc)), this.expandByPoint(ta.copy(e.center).sub(Hc))), this);
    }
    equals(e) {
      return e.center.equals(this.center) && e.radius === this.radius;
    }
    clone() {
      return new this.constructor().copy(this);
    }
  }, Mi = new D(), Wc = new D(), uo = new D(), Wi = new D(), Xc = new D(), fo = new D(), Yc = new D(), pa = class {
    constructor(e = new D(), t = new D(0, 0, -1)) {
      this.origin = e, this.direction = t;
    }
    set(e, t) {
      return this.origin.copy(e), this.direction.copy(t), this;
    }
    copy(e) {
      return this.origin.copy(e.origin), this.direction.copy(e.direction), this;
    }
    at(e, t) {
      return t.copy(this.origin).addScaledVector(this.direction, e);
    }
    lookAt(e) {
      return this.direction.copy(e).sub(this.origin).normalize(), this;
    }
    recast(e) {
      return this.origin.copy(this.at(e, Mi)), this;
    }
    closestPointToPoint(e, t) {
      t.subVectors(e, this.origin);
      let i = t.dot(this.direction);
      return i < 0 ? t.copy(this.origin) : t.copy(this.origin).addScaledVector(this.direction, i);
    }
    distanceToPoint(e) {
      return Math.sqrt(this.distanceSqToPoint(e));
    }
    distanceSqToPoint(e) {
      let t = Mi.subVectors(e, this.origin).dot(this.direction);
      return t < 0 ? this.origin.distanceToSquared(e) : (Mi.copy(this.origin).addScaledVector(this.direction, t), Mi.distanceToSquared(e));
    }
    distanceSqToSegment(e, t, i, s) {
      Wc.copy(e).add(t).multiplyScalar(0.5), uo.copy(t).sub(e).normalize(), Wi.copy(this.origin).sub(Wc);
      let r = e.distanceTo(t) * 0.5, a = -this.direction.dot(uo), o = Wi.dot(this.direction), l = -Wi.dot(uo), c = Wi.lengthSq(), h = Math.abs(1 - a * a), u, f, p, g;
      if (h > 0) if (u = a * l - o, f = a * o - l, g = r * h, u >= 0) if (f >= -g) if (f <= g) {
        let _ = 1 / h;
        u *= _, f *= _, p = u * (u + a * f + 2 * o) + f * (a * u + f + 2 * l) + c;
      } else f = r, u = Math.max(0, -(a * f + o)), p = -u * u + f * (f + 2 * l) + c;
      else f = -r, u = Math.max(0, -(a * f + o)), p = -u * u + f * (f + 2 * l) + c;
      else f <= -g ? (u = Math.max(0, -(-a * r + o)), f = u > 0 ? -r : Math.min(Math.max(-r, -l), r), p = -u * u + f * (f + 2 * l) + c) : f <= g ? (u = 0, f = Math.min(Math.max(-r, -l), r), p = f * (f + 2 * l) + c) : (u = Math.max(0, -(a * r + o)), f = u > 0 ? r : Math.min(Math.max(-r, -l), r), p = -u * u + f * (f + 2 * l) + c);
      else f = a > 0 ? -r : r, u = Math.max(0, -(a * f + o)), p = -u * u + f * (f + 2 * l) + c;
      return i && i.copy(this.origin).addScaledVector(this.direction, u), s && s.copy(Wc).addScaledVector(uo, f), p;
    }
    intersectSphere(e, t) {
      Mi.subVectors(e.center, this.origin);
      let i = Mi.dot(this.direction), s = Mi.dot(Mi) - i * i, r = e.radius * e.radius;
      if (s > r) return null;
      let a = Math.sqrt(r - s), o = i - a, l = i + a;
      return l < 0 ? null : o < 0 ? this.at(l, t) : this.at(o, t);
    }
    intersectsSphere(e) {
      return this.distanceSqToPoint(e.center) <= e.radius * e.radius;
    }
    distanceToPlane(e) {
      let t = e.normal.dot(this.direction);
      if (t === 0) return e.distanceToPoint(this.origin) === 0 ? 0 : null;
      let i = -(this.origin.dot(e.normal) + e.constant) / t;
      return i >= 0 ? i : null;
    }
    intersectPlane(e, t) {
      let i = this.distanceToPlane(e);
      return i === null ? null : this.at(i, t);
    }
    intersectsPlane(e) {
      let t = e.distanceToPoint(this.origin);
      return t === 0 || e.normal.dot(this.direction) * t < 0;
    }
    intersectBox(e, t) {
      let i, s, r, a, o, l, c = 1 / this.direction.x, h = 1 / this.direction.y, u = 1 / this.direction.z, f = this.origin;
      return c >= 0 ? (i = (e.min.x - f.x) * c, s = (e.max.x - f.x) * c) : (i = (e.max.x - f.x) * c, s = (e.min.x - f.x) * c), h >= 0 ? (r = (e.min.y - f.y) * h, a = (e.max.y - f.y) * h) : (r = (e.max.y - f.y) * h, a = (e.min.y - f.y) * h), i > a || r > s || ((r > i || isNaN(i)) && (i = r), (a < s || isNaN(s)) && (s = a), u >= 0 ? (o = (e.min.z - f.z) * u, l = (e.max.z - f.z) * u) : (o = (e.max.z - f.z) * u, l = (e.min.z - f.z) * u), i > l || o > s) || ((o > i || i !== i) && (i = o), (l < s || s !== s) && (s = l), s < 0) ? null : this.at(i >= 0 ? i : s, t);
    }
    intersectsBox(e) {
      return this.intersectBox(e, Mi) !== null;
    }
    intersectTriangle(e, t, i, s, r) {
      Xc.subVectors(t, e), fo.subVectors(i, e), Yc.crossVectors(Xc, fo);
      let a = this.direction.dot(Yc), o;
      if (a > 0) {
        if (s) return null;
        o = 1;
      } else if (a < 0) o = -1, a = -a;
      else return null;
      Wi.subVectors(this.origin, e);
      let l = o * this.direction.dot(fo.crossVectors(Wi, fo));
      if (l < 0) return null;
      let c = o * this.direction.dot(Xc.cross(Wi));
      if (c < 0 || l + c > a) return null;
      let h = -o * Wi.dot(Yc);
      return h < 0 ? null : this.at(h / a, r);
    }
    applyMatrix4(e) {
      return this.origin.applyMatrix4(e), this.direction.transformDirection(e), this;
    }
    equals(e) {
      return e.origin.equals(this.origin) && e.direction.equals(this.direction);
    }
    clone() {
      return new this.constructor().copy(this);
    }
  }, yt = class n {
    constructor(e, t, i, s, r, a, o, l, c, h, u, f, p, g, _, m) {
      n.prototype.isMatrix4 = true, this.elements = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1], e !== void 0 && this.set(e, t, i, s, r, a, o, l, c, h, u, f, p, g, _, m);
    }
    set(e, t, i, s, r, a, o, l, c, h, u, f, p, g, _, m) {
      let d = this.elements;
      return d[0] = e, d[4] = t, d[8] = i, d[12] = s, d[1] = r, d[5] = a, d[9] = o, d[13] = l, d[2] = c, d[6] = h, d[10] = u, d[14] = f, d[3] = p, d[7] = g, d[11] = _, d[15] = m, this;
    }
    identity() {
      return this.set(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this;
    }
    clone() {
      return new n().fromArray(this.elements);
    }
    copy(e) {
      let t = this.elements, i = e.elements;
      return t[0] = i[0], t[1] = i[1], t[2] = i[2], t[3] = i[3], t[4] = i[4], t[5] = i[5], t[6] = i[6], t[7] = i[7], t[8] = i[8], t[9] = i[9], t[10] = i[10], t[11] = i[11], t[12] = i[12], t[13] = i[13], t[14] = i[14], t[15] = i[15], this;
    }
    copyPosition(e) {
      let t = this.elements, i = e.elements;
      return t[12] = i[12], t[13] = i[13], t[14] = i[14], this;
    }
    setFromMatrix3(e) {
      let t = e.elements;
      return this.set(t[0], t[3], t[6], 0, t[1], t[4], t[7], 0, t[2], t[5], t[8], 0, 0, 0, 0, 1), this;
    }
    extractBasis(e, t, i) {
      return e.setFromMatrixColumn(this, 0), t.setFromMatrixColumn(this, 1), i.setFromMatrixColumn(this, 2), this;
    }
    makeBasis(e, t, i) {
      return this.set(e.x, t.x, i.x, 0, e.y, t.y, i.y, 0, e.z, t.z, i.z, 0, 0, 0, 0, 1), this;
    }
    extractRotation(e) {
      let t = this.elements, i = e.elements, s = 1 / or.setFromMatrixColumn(e, 0).length(), r = 1 / or.setFromMatrixColumn(e, 1).length(), a = 1 / or.setFromMatrixColumn(e, 2).length();
      return t[0] = i[0] * s, t[1] = i[1] * s, t[2] = i[2] * s, t[3] = 0, t[4] = i[4] * r, t[5] = i[5] * r, t[6] = i[6] * r, t[7] = 0, t[8] = i[8] * a, t[9] = i[9] * a, t[10] = i[10] * a, t[11] = 0, t[12] = 0, t[13] = 0, t[14] = 0, t[15] = 1, this;
    }
    makeRotationFromEuler(e) {
      let t = this.elements, i = e.x, s = e.y, r = e.z, a = Math.cos(i), o = Math.sin(i), l = Math.cos(s), c = Math.sin(s), h = Math.cos(r), u = Math.sin(r);
      if (e.order === "XYZ") {
        let f = a * h, p = a * u, g = o * h, _ = o * u;
        t[0] = l * h, t[4] = -l * u, t[8] = c, t[1] = p + g * c, t[5] = f - _ * c, t[9] = -o * l, t[2] = _ - f * c, t[6] = g + p * c, t[10] = a * l;
      } else if (e.order === "YXZ") {
        let f = l * h, p = l * u, g = c * h, _ = c * u;
        t[0] = f + _ * o, t[4] = g * o - p, t[8] = a * c, t[1] = a * u, t[5] = a * h, t[9] = -o, t[2] = p * o - g, t[6] = _ + f * o, t[10] = a * l;
      } else if (e.order === "ZXY") {
        let f = l * h, p = l * u, g = c * h, _ = c * u;
        t[0] = f - _ * o, t[4] = -a * u, t[8] = g + p * o, t[1] = p + g * o, t[5] = a * h, t[9] = _ - f * o, t[2] = -a * c, t[6] = o, t[10] = a * l;
      } else if (e.order === "ZYX") {
        let f = a * h, p = a * u, g = o * h, _ = o * u;
        t[0] = l * h, t[4] = g * c - p, t[8] = f * c + _, t[1] = l * u, t[5] = _ * c + f, t[9] = p * c - g, t[2] = -c, t[6] = o * l, t[10] = a * l;
      } else if (e.order === "YZX") {
        let f = a * l, p = a * c, g = o * l, _ = o * c;
        t[0] = l * h, t[4] = _ - f * u, t[8] = g * u + p, t[1] = u, t[5] = a * h, t[9] = -o * h, t[2] = -c * h, t[6] = p * u + g, t[10] = f - _ * u;
      } else if (e.order === "XZY") {
        let f = a * l, p = a * c, g = o * l, _ = o * c;
        t[0] = l * h, t[4] = -u, t[8] = c * h, t[1] = f * u + _, t[5] = a * h, t[9] = p * u - g, t[2] = g * u - p, t[6] = o * h, t[10] = _ * u + f;
      }
      return t[3] = 0, t[7] = 0, t[11] = 0, t[12] = 0, t[13] = 0, t[14] = 0, t[15] = 1, this;
    }
    makeRotationFromQuaternion(e) {
      return this.compose(Gp, e, Hp);
    }
    lookAt(e, t, i) {
      let s = this.elements;
      return bn.subVectors(e, t), bn.lengthSq() === 0 && (bn.z = 1), bn.normalize(), Xi.crossVectors(i, bn), Xi.lengthSq() === 0 && (Math.abs(i.z) === 1 ? bn.x += 1e-4 : bn.z += 1e-4, bn.normalize(), Xi.crossVectors(i, bn)), Xi.normalize(), po.crossVectors(bn, Xi), s[0] = Xi.x, s[4] = po.x, s[8] = bn.x, s[1] = Xi.y, s[5] = po.y, s[9] = bn.y, s[2] = Xi.z, s[6] = po.z, s[10] = bn.z, this;
    }
    multiply(e) {
      return this.multiplyMatrices(this, e);
    }
    premultiply(e) {
      return this.multiplyMatrices(e, this);
    }
    multiplyMatrices(e, t) {
      let i = e.elements, s = t.elements, r = this.elements, a = i[0], o = i[4], l = i[8], c = i[12], h = i[1], u = i[5], f = i[9], p = i[13], g = i[2], _ = i[6], m = i[10], d = i[14], w = i[3], v = i[7], x = i[11], A = i[15], T = s[0], C = s[4], I = s[8], b = s[12], M = s[1], R = s[5], V = s[9], L = s[13], z = s[2], X = s[6], k = s[10], j = s[14], W = s[3], se = s[7], re = s[11], ae = s[15];
      return r[0] = a * T + o * M + l * z + c * W, r[4] = a * C + o * R + l * X + c * se, r[8] = a * I + o * V + l * k + c * re, r[12] = a * b + o * L + l * j + c * ae, r[1] = h * T + u * M + f * z + p * W, r[5] = h * C + u * R + f * X + p * se, r[9] = h * I + u * V + f * k + p * re, r[13] = h * b + u * L + f * j + p * ae, r[2] = g * T + _ * M + m * z + d * W, r[6] = g * C + _ * R + m * X + d * se, r[10] = g * I + _ * V + m * k + d * re, r[14] = g * b + _ * L + m * j + d * ae, r[3] = w * T + v * M + x * z + A * W, r[7] = w * C + v * R + x * X + A * se, r[11] = w * I + v * V + x * k + A * re, r[15] = w * b + v * L + x * j + A * ae, this;
    }
    multiplyScalar(e) {
      let t = this.elements;
      return t[0] *= e, t[4] *= e, t[8] *= e, t[12] *= e, t[1] *= e, t[5] *= e, t[9] *= e, t[13] *= e, t[2] *= e, t[6] *= e, t[10] *= e, t[14] *= e, t[3] *= e, t[7] *= e, t[11] *= e, t[15] *= e, this;
    }
    determinant() {
      let e = this.elements, t = e[0], i = e[4], s = e[8], r = e[12], a = e[1], o = e[5], l = e[9], c = e[13], h = e[2], u = e[6], f = e[10], p = e[14], g = e[3], _ = e[7], m = e[11], d = e[15];
      return g * (+r * l * u - s * c * u - r * o * f + i * c * f + s * o * p - i * l * p) + _ * (+t * l * p - t * c * f + r * a * f - s * a * p + s * c * h - r * l * h) + m * (+t * c * u - t * o * p - r * a * u + i * a * p + r * o * h - i * c * h) + d * (-s * o * h - t * l * u + t * o * f + s * a * u - i * a * f + i * l * h);
    }
    transpose() {
      let e = this.elements, t;
      return t = e[1], e[1] = e[4], e[4] = t, t = e[2], e[2] = e[8], e[8] = t, t = e[6], e[6] = e[9], e[9] = t, t = e[3], e[3] = e[12], e[12] = t, t = e[7], e[7] = e[13], e[13] = t, t = e[11], e[11] = e[14], e[14] = t, this;
    }
    setPosition(e, t, i) {
      let s = this.elements;
      return e.isVector3 ? (s[12] = e.x, s[13] = e.y, s[14] = e.z) : (s[12] = e, s[13] = t, s[14] = i), this;
    }
    invert() {
      let e = this.elements, t = e[0], i = e[1], s = e[2], r = e[3], a = e[4], o = e[5], l = e[6], c = e[7], h = e[8], u = e[9], f = e[10], p = e[11], g = e[12], _ = e[13], m = e[14], d = e[15], w = u * m * c - _ * f * c + _ * l * p - o * m * p - u * l * d + o * f * d, v = g * f * c - h * m * c - g * l * p + a * m * p + h * l * d - a * f * d, x = h * _ * c - g * u * c + g * o * p - a * _ * p - h * o * d + a * u * d, A = g * u * l - h * _ * l - g * o * f + a * _ * f + h * o * m - a * u * m, T = t * w + i * v + s * x + r * A;
      if (T === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
      let C = 1 / T;
      return e[0] = w * C, e[1] = (_ * f * r - u * m * r - _ * s * p + i * m * p + u * s * d - i * f * d) * C, e[2] = (o * m * r - _ * l * r + _ * s * c - i * m * c - o * s * d + i * l * d) * C, e[3] = (u * l * r - o * f * r - u * s * c + i * f * c + o * s * p - i * l * p) * C, e[4] = v * C, e[5] = (h * m * r - g * f * r + g * s * p - t * m * p - h * s * d + t * f * d) * C, e[6] = (g * l * r - a * m * r - g * s * c + t * m * c + a * s * d - t * l * d) * C, e[7] = (a * f * r - h * l * r + h * s * c - t * f * c - a * s * p + t * l * p) * C, e[8] = x * C, e[9] = (g * u * r - h * _ * r - g * i * p + t * _ * p + h * i * d - t * u * d) * C, e[10] = (a * _ * r - g * o * r + g * i * c - t * _ * c - a * i * d + t * o * d) * C, e[11] = (h * o * r - a * u * r - h * i * c + t * u * c + a * i * p - t * o * p) * C, e[12] = A * C, e[13] = (h * _ * s - g * u * s + g * i * f - t * _ * f - h * i * m + t * u * m) * C, e[14] = (g * o * s - a * _ * s - g * i * l + t * _ * l + a * i * m - t * o * m) * C, e[15] = (a * u * s - h * o * s + h * i * l - t * u * l - a * i * f + t * o * f) * C, this;
    }
    scale(e) {
      let t = this.elements, i = e.x, s = e.y, r = e.z;
      return t[0] *= i, t[4] *= s, t[8] *= r, t[1] *= i, t[5] *= s, t[9] *= r, t[2] *= i, t[6] *= s, t[10] *= r, t[3] *= i, t[7] *= s, t[11] *= r, this;
    }
    getMaxScaleOnAxis() {
      let e = this.elements, t = e[0] * e[0] + e[1] * e[1] + e[2] * e[2], i = e[4] * e[4] + e[5] * e[5] + e[6] * e[6], s = e[8] * e[8] + e[9] * e[9] + e[10] * e[10];
      return Math.sqrt(Math.max(t, i, s));
    }
    makeTranslation(e, t, i) {
      return e.isVector3 ? this.set(1, 0, 0, e.x, 0, 1, 0, e.y, 0, 0, 1, e.z, 0, 0, 0, 1) : this.set(1, 0, 0, e, 0, 1, 0, t, 0, 0, 1, i, 0, 0, 0, 1), this;
    }
    makeRotationX(e) {
      let t = Math.cos(e), i = Math.sin(e);
      return this.set(1, 0, 0, 0, 0, t, -i, 0, 0, i, t, 0, 0, 0, 0, 1), this;
    }
    makeRotationY(e) {
      let t = Math.cos(e), i = Math.sin(e);
      return this.set(t, 0, i, 0, 0, 1, 0, 0, -i, 0, t, 0, 0, 0, 0, 1), this;
    }
    makeRotationZ(e) {
      let t = Math.cos(e), i = Math.sin(e);
      return this.set(t, -i, 0, 0, i, t, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this;
    }
    makeRotationAxis(e, t) {
      let i = Math.cos(t), s = Math.sin(t), r = 1 - i, a = e.x, o = e.y, l = e.z, c = r * a, h = r * o;
      return this.set(c * a + i, c * o - s * l, c * l + s * o, 0, c * o + s * l, h * o + i, h * l - s * a, 0, c * l - s * o, h * l + s * a, r * l * l + i, 0, 0, 0, 0, 1), this;
    }
    makeScale(e, t, i) {
      return this.set(e, 0, 0, 0, 0, t, 0, 0, 0, 0, i, 0, 0, 0, 0, 1), this;
    }
    makeShear(e, t, i, s, r, a) {
      return this.set(1, i, r, 0, e, 1, a, 0, t, s, 1, 0, 0, 0, 0, 1), this;
    }
    compose(e, t, i) {
      let s = this.elements, r = t._x, a = t._y, o = t._z, l = t._w, c = r + r, h = a + a, u = o + o, f = r * c, p = r * h, g = r * u, _ = a * h, m = a * u, d = o * u, w = l * c, v = l * h, x = l * u, A = i.x, T = i.y, C = i.z;
      return s[0] = (1 - (_ + d)) * A, s[1] = (p + x) * A, s[2] = (g - v) * A, s[3] = 0, s[4] = (p - x) * T, s[5] = (1 - (f + d)) * T, s[6] = (m + w) * T, s[7] = 0, s[8] = (g + v) * C, s[9] = (m - w) * C, s[10] = (1 - (f + _)) * C, s[11] = 0, s[12] = e.x, s[13] = e.y, s[14] = e.z, s[15] = 1, this;
    }
    decompose(e, t, i) {
      let s = this.elements, r = or.set(s[0], s[1], s[2]).length(), a = or.set(s[4], s[5], s[6]).length(), o = or.set(s[8], s[9], s[10]).length();
      this.determinant() < 0 && (r = -r), e.x = s[12], e.y = s[13], e.z = s[14], Wn.copy(this);
      let c = 1 / r, h = 1 / a, u = 1 / o;
      return Wn.elements[0] *= c, Wn.elements[1] *= c, Wn.elements[2] *= c, Wn.elements[4] *= h, Wn.elements[5] *= h, Wn.elements[6] *= h, Wn.elements[8] *= u, Wn.elements[9] *= u, Wn.elements[10] *= u, t.setFromRotationMatrix(Wn), i.x = r, i.y = a, i.z = o, this;
    }
    makePerspective(e, t, i, s, r, a, o = Qn) {
      let l = this.elements, c = 2 * r / (t - e), h = 2 * r / (i - s), u = (t + e) / (t - e), f = (i + s) / (i - s), p, g;
      if (o === Qn) p = -(a + r) / (a - r), g = -2 * a * r / (a - r);
      else if (o === ua) p = -a / (a - r), g = -a * r / (a - r);
      else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: " + o);
      return l[0] = c, l[4] = 0, l[8] = u, l[12] = 0, l[1] = 0, l[5] = h, l[9] = f, l[13] = 0, l[2] = 0, l[6] = 0, l[10] = p, l[14] = g, l[3] = 0, l[7] = 0, l[11] = -1, l[15] = 0, this;
    }
    makeOrthographic(e, t, i, s, r, a, o = Qn) {
      let l = this.elements, c = 1 / (t - e), h = 1 / (i - s), u = 1 / (a - r), f = (t + e) * c, p = (i + s) * h, g, _;
      if (o === Qn) g = (a + r) * u, _ = -2 * u;
      else if (o === ua) g = r * u, _ = -1 * u;
      else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: " + o);
      return l[0] = 2 * c, l[4] = 0, l[8] = 0, l[12] = -f, l[1] = 0, l[5] = 2 * h, l[9] = 0, l[13] = -p, l[2] = 0, l[6] = 0, l[10] = _, l[14] = -g, l[3] = 0, l[7] = 0, l[11] = 0, l[15] = 1, this;
    }
    equals(e) {
      let t = this.elements, i = e.elements;
      for (let s = 0; s < 16; s++) if (t[s] !== i[s]) return false;
      return true;
    }
    fromArray(e, t = 0) {
      for (let i = 0; i < 16; i++) this.elements[i] = e[i + t];
      return this;
    }
    toArray(e = [], t = 0) {
      let i = this.elements;
      return e[t] = i[0], e[t + 1] = i[1], e[t + 2] = i[2], e[t + 3] = i[3], e[t + 4] = i[4], e[t + 5] = i[5], e[t + 6] = i[6], e[t + 7] = i[7], e[t + 8] = i[8], e[t + 9] = i[9], e[t + 10] = i[10], e[t + 11] = i[11], e[t + 12] = i[12], e[t + 13] = i[13], e[t + 14] = i[14], e[t + 15] = i[15], e;
    }
  }, or = new D(), Wn = new yt(), Gp = new D(0, 0, 0), Hp = new D(1, 1, 1), Xi = new D(), po = new D(), bn = new D(), Ou = new yt(), Bu = new Ii(), Dn = class n {
    constructor(e = 0, t = 0, i = 0, s = n.DEFAULT_ORDER) {
      this.isEuler = true, this._x = e, this._y = t, this._z = i, this._order = s;
    }
    get x() {
      return this._x;
    }
    set x(e) {
      this._x = e, this._onChangeCallback();
    }
    get y() {
      return this._y;
    }
    set y(e) {
      this._y = e, this._onChangeCallback();
    }
    get z() {
      return this._z;
    }
    set z(e) {
      this._z = e, this._onChangeCallback();
    }
    get order() {
      return this._order;
    }
    set order(e) {
      this._order = e, this._onChangeCallback();
    }
    set(e, t, i, s = this._order) {
      return this._x = e, this._y = t, this._z = i, this._order = s, this._onChangeCallback(), this;
    }
    clone() {
      return new this.constructor(this._x, this._y, this._z, this._order);
    }
    copy(e) {
      return this._x = e._x, this._y = e._y, this._z = e._z, this._order = e._order, this._onChangeCallback(), this;
    }
    setFromRotationMatrix(e, t = this._order, i = true) {
      let s = e.elements, r = s[0], a = s[4], o = s[8], l = s[1], c = s[5], h = s[9], u = s[2], f = s[6], p = s[10];
      switch (t) {
        case "XYZ":
          this._y = Math.asin(je(o, -1, 1)), Math.abs(o) < 0.9999999 ? (this._x = Math.atan2(-h, p), this._z = Math.atan2(-a, r)) : (this._x = Math.atan2(f, c), this._z = 0);
          break;
        case "YXZ":
          this._x = Math.asin(-je(h, -1, 1)), Math.abs(h) < 0.9999999 ? (this._y = Math.atan2(o, p), this._z = Math.atan2(l, c)) : (this._y = Math.atan2(-u, r), this._z = 0);
          break;
        case "ZXY":
          this._x = Math.asin(je(f, -1, 1)), Math.abs(f) < 0.9999999 ? (this._y = Math.atan2(-u, p), this._z = Math.atan2(-a, c)) : (this._y = 0, this._z = Math.atan2(l, r));
          break;
        case "ZYX":
          this._y = Math.asin(-je(u, -1, 1)), Math.abs(u) < 0.9999999 ? (this._x = Math.atan2(f, p), this._z = Math.atan2(l, r)) : (this._x = 0, this._z = Math.atan2(-a, c));
          break;
        case "YZX":
          this._z = Math.asin(je(l, -1, 1)), Math.abs(l) < 0.9999999 ? (this._x = Math.atan2(-h, c), this._y = Math.atan2(-u, r)) : (this._x = 0, this._y = Math.atan2(o, p));
          break;
        case "XZY":
          this._z = Math.asin(-je(a, -1, 1)), Math.abs(a) < 0.9999999 ? (this._x = Math.atan2(f, c), this._y = Math.atan2(o, r)) : (this._x = Math.atan2(-h, p), this._y = 0);
          break;
        default:
          console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: " + t);
      }
      return this._order = t, i === true && this._onChangeCallback(), this;
    }
    setFromQuaternion(e, t, i) {
      return Ou.makeRotationFromQuaternion(e), this.setFromRotationMatrix(Ou, t, i);
    }
    setFromVector3(e, t = this._order) {
      return this.set(e.x, e.y, e.z, t);
    }
    reorder(e) {
      return Bu.setFromEuler(this), this.setFromQuaternion(Bu, e);
    }
    equals(e) {
      return e._x === this._x && e._y === this._y && e._z === this._z && e._order === this._order;
    }
    fromArray(e) {
      return this._x = e[0], this._y = e[1], this._z = e[2], e[3] !== void 0 && (this._order = e[3]), this._onChangeCallback(), this;
    }
    toArray(e = [], t = 0) {
      return e[t] = this._x, e[t + 1] = this._y, e[t + 2] = this._z, e[t + 3] = this._order, e;
    }
    _onChange(e) {
      return this._onChangeCallback = e, this;
    }
    _onChangeCallback() {
    }
    *[Symbol.iterator]() {
      yield this._x, yield this._y, yield this._z, yield this._order;
    }
  };
  Dn.DEFAULT_ORDER = "XYZ";
  var ma = class {
    constructor() {
      this.mask = 1;
    }
    set(e) {
      this.mask = (1 << e | 0) >>> 0;
    }
    enable(e) {
      this.mask |= 1 << e | 0;
    }
    enableAll() {
      this.mask = -1;
    }
    toggle(e) {
      this.mask ^= 1 << e | 0;
    }
    disable(e) {
      this.mask &= ~(1 << e | 0);
    }
    disableAll() {
      this.mask = 0;
    }
    test(e) {
      return (this.mask & e.mask) !== 0;
    }
    isEnabled(e) {
      return (this.mask & (1 << e | 0)) !== 0;
    }
  }, Wp = 0, zu = new D(), lr = new Ii(), Si = new yt(), mo = new D(), na = new D(), Xp = new D(), Yp = new Ii(), ku = new D(1, 0, 0), Vu = new D(0, 1, 0), Gu = new D(0, 0, 1), Hu = { type: "added" }, qp = { type: "removed" }, cr = { type: "childadded", child: null }, qc = { type: "childremoved", child: null }, Kt = class n extends Ri {
    constructor() {
      super(), this.isObject3D = true, Object.defineProperty(this, "id", { value: Wp++ }), this.uuid = Ji(), this.name = "", this.type = "Object3D", this.parent = null, this.children = [], this.up = n.DEFAULT_UP.clone();
      let e = new D(), t = new Dn(), i = new Ii(), s = new D(1, 1, 1);
      function r() {
        i.setFromEuler(t, false);
      }
      function a() {
        t.setFromQuaternion(i, void 0, false);
      }
      t._onChange(r), i._onChange(a), Object.defineProperties(this, { position: { configurable: true, enumerable: true, value: e }, rotation: { configurable: true, enumerable: true, value: t }, quaternion: { configurable: true, enumerable: true, value: i }, scale: { configurable: true, enumerable: true, value: s }, modelViewMatrix: { value: new yt() }, normalMatrix: { value: new Oe() } }), this.matrix = new yt(), this.matrixWorld = new yt(), this.matrixAutoUpdate = n.DEFAULT_MATRIX_AUTO_UPDATE, this.matrixWorldAutoUpdate = n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE, this.matrixWorldNeedsUpdate = false, this.layers = new ma(), this.visible = true, this.castShadow = false, this.receiveShadow = false, this.frustumCulled = true, this.renderOrder = 0, this.animations = [], this.userData = {};
    }
    onBeforeShadow() {
    }
    onAfterShadow() {
    }
    onBeforeRender() {
    }
    onAfterRender() {
    }
    applyMatrix4(e) {
      this.matrixAutoUpdate && this.updateMatrix(), this.matrix.premultiply(e), this.matrix.decompose(this.position, this.quaternion, this.scale);
    }
    applyQuaternion(e) {
      return this.quaternion.premultiply(e), this;
    }
    setRotationFromAxisAngle(e, t) {
      this.quaternion.setFromAxisAngle(e, t);
    }
    setRotationFromEuler(e) {
      this.quaternion.setFromEuler(e, true);
    }
    setRotationFromMatrix(e) {
      this.quaternion.setFromRotationMatrix(e);
    }
    setRotationFromQuaternion(e) {
      this.quaternion.copy(e);
    }
    rotateOnAxis(e, t) {
      return lr.setFromAxisAngle(e, t), this.quaternion.multiply(lr), this;
    }
    rotateOnWorldAxis(e, t) {
      return lr.setFromAxisAngle(e, t), this.quaternion.premultiply(lr), this;
    }
    rotateX(e) {
      return this.rotateOnAxis(ku, e);
    }
    rotateY(e) {
      return this.rotateOnAxis(Vu, e);
    }
    rotateZ(e) {
      return this.rotateOnAxis(Gu, e);
    }
    translateOnAxis(e, t) {
      return zu.copy(e).applyQuaternion(this.quaternion), this.position.add(zu.multiplyScalar(t)), this;
    }
    translateX(e) {
      return this.translateOnAxis(ku, e);
    }
    translateY(e) {
      return this.translateOnAxis(Vu, e);
    }
    translateZ(e) {
      return this.translateOnAxis(Gu, e);
    }
    localToWorld(e) {
      return this.updateWorldMatrix(true, false), e.applyMatrix4(this.matrixWorld);
    }
    worldToLocal(e) {
      return this.updateWorldMatrix(true, false), e.applyMatrix4(Si.copy(this.matrixWorld).invert());
    }
    lookAt(e, t, i) {
      e.isVector3 ? mo.copy(e) : mo.set(e, t, i);
      let s = this.parent;
      this.updateWorldMatrix(true, false), na.setFromMatrixPosition(this.matrixWorld), this.isCamera || this.isLight ? Si.lookAt(na, mo, this.up) : Si.lookAt(mo, na, this.up), this.quaternion.setFromRotationMatrix(Si), s && (Si.extractRotation(s.matrixWorld), lr.setFromRotationMatrix(Si), this.quaternion.premultiply(lr.invert()));
    }
    add(e) {
      if (arguments.length > 1) {
        for (let t = 0; t < arguments.length; t++) this.add(arguments[t]);
        return this;
      }
      return e === this ? (console.error("THREE.Object3D.add: object can't be added as a child of itself.", e), this) : (e && e.isObject3D ? (e.removeFromParent(), e.parent = this, this.children.push(e), e.dispatchEvent(Hu), cr.child = e, this.dispatchEvent(cr), cr.child = null) : console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.", e), this);
    }
    remove(e) {
      if (arguments.length > 1) {
        for (let i = 0; i < arguments.length; i++) this.remove(arguments[i]);
        return this;
      }
      let t = this.children.indexOf(e);
      return t !== -1 && (e.parent = null, this.children.splice(t, 1), e.dispatchEvent(qp), qc.child = e, this.dispatchEvent(qc), qc.child = null), this;
    }
    removeFromParent() {
      let e = this.parent;
      return e !== null && e.remove(this), this;
    }
    clear() {
      return this.remove(...this.children);
    }
    attach(e) {
      return this.updateWorldMatrix(true, false), Si.copy(this.matrixWorld).invert(), e.parent !== null && (e.parent.updateWorldMatrix(true, false), Si.multiply(e.parent.matrixWorld)), e.applyMatrix4(Si), e.removeFromParent(), e.parent = this, this.children.push(e), e.updateWorldMatrix(false, true), e.dispatchEvent(Hu), cr.child = e, this.dispatchEvent(cr), cr.child = null, this;
    }
    getObjectById(e) {
      return this.getObjectByProperty("id", e);
    }
    getObjectByName(e) {
      return this.getObjectByProperty("name", e);
    }
    getObjectByProperty(e, t) {
      if (this[e] === t) return this;
      for (let i = 0, s = this.children.length; i < s; i++) {
        let a = this.children[i].getObjectByProperty(e, t);
        if (a !== void 0) return a;
      }
    }
    getObjectsByProperty(e, t, i = []) {
      this[e] === t && i.push(this);
      let s = this.children;
      for (let r = 0, a = s.length; r < a; r++) s[r].getObjectsByProperty(e, t, i);
      return i;
    }
    getWorldPosition(e) {
      return this.updateWorldMatrix(true, false), e.setFromMatrixPosition(this.matrixWorld);
    }
    getWorldQuaternion(e) {
      return this.updateWorldMatrix(true, false), this.matrixWorld.decompose(na, e, Xp), e;
    }
    getWorldScale(e) {
      return this.updateWorldMatrix(true, false), this.matrixWorld.decompose(na, Yp, e), e;
    }
    getWorldDirection(e) {
      this.updateWorldMatrix(true, false);
      let t = this.matrixWorld.elements;
      return e.set(t[8], t[9], t[10]).normalize();
    }
    raycast() {
    }
    traverse(e) {
      e(this);
      let t = this.children;
      for (let i = 0, s = t.length; i < s; i++) t[i].traverse(e);
    }
    traverseVisible(e) {
      if (this.visible === false) return;
      e(this);
      let t = this.children;
      for (let i = 0, s = t.length; i < s; i++) t[i].traverseVisible(e);
    }
    traverseAncestors(e) {
      let t = this.parent;
      t !== null && (e(t), t.traverseAncestors(e));
    }
    updateMatrix() {
      this.matrix.compose(this.position, this.quaternion, this.scale), this.matrixWorldNeedsUpdate = true;
    }
    updateMatrixWorld(e) {
      this.matrixAutoUpdate && this.updateMatrix(), (this.matrixWorldNeedsUpdate || e) && (this.matrixWorldAutoUpdate === true && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), this.matrixWorldNeedsUpdate = false, e = true);
      let t = this.children;
      for (let i = 0, s = t.length; i < s; i++) t[i].updateMatrixWorld(e);
    }
    updateWorldMatrix(e, t) {
      let i = this.parent;
      if (e === true && i !== null && i.updateWorldMatrix(true, false), this.matrixAutoUpdate && this.updateMatrix(), this.matrixWorldAutoUpdate === true && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), t === true) {
        let s = this.children;
        for (let r = 0, a = s.length; r < a; r++) s[r].updateWorldMatrix(false, true);
      }
    }
    toJSON(e) {
      let t = e === void 0 || typeof e == "string", i = {};
      t && (e = { geometries: {}, materials: {}, textures: {}, images: {}, shapes: {}, skeletons: {}, animations: {}, nodes: {} }, i.metadata = { version: 4.6, type: "Object", generator: "Object3D.toJSON" });
      let s = {};
      s.uuid = this.uuid, s.type = this.type, this.name !== "" && (s.name = this.name), this.castShadow === true && (s.castShadow = true), this.receiveShadow === true && (s.receiveShadow = true), this.visible === false && (s.visible = false), this.frustumCulled === false && (s.frustumCulled = false), this.renderOrder !== 0 && (s.renderOrder = this.renderOrder), Object.keys(this.userData).length > 0 && (s.userData = this.userData), s.layers = this.layers.mask, s.matrix = this.matrix.toArray(), s.up = this.up.toArray(), this.matrixAutoUpdate === false && (s.matrixAutoUpdate = false), this.isInstancedMesh && (s.type = "InstancedMesh", s.count = this.count, s.instanceMatrix = this.instanceMatrix.toJSON(), this.instanceColor !== null && (s.instanceColor = this.instanceColor.toJSON())), this.isBatchedMesh && (s.type = "BatchedMesh", s.perObjectFrustumCulled = this.perObjectFrustumCulled, s.sortObjects = this.sortObjects, s.drawRanges = this._drawRanges, s.reservedRanges = this._reservedRanges, s.visibility = this._visibility, s.active = this._active, s.bounds = this._bounds.map((o) => ({ boxInitialized: o.boxInitialized, boxMin: o.box.min.toArray(), boxMax: o.box.max.toArray(), sphereInitialized: o.sphereInitialized, sphereRadius: o.sphere.radius, sphereCenter: o.sphere.center.toArray() })), s.maxInstanceCount = this._maxInstanceCount, s.maxVertexCount = this._maxVertexCount, s.maxIndexCount = this._maxIndexCount, s.geometryInitialized = this._geometryInitialized, s.geometryCount = this._geometryCount, s.matricesTexture = this._matricesTexture.toJSON(e), this._colorsTexture !== null && (s.colorsTexture = this._colorsTexture.toJSON(e)), this.boundingSphere !== null && (s.boundingSphere = { center: s.boundingSphere.center.toArray(), radius: s.boundingSphere.radius }), this.boundingBox !== null && (s.boundingBox = { min: s.boundingBox.min.toArray(), max: s.boundingBox.max.toArray() }));
      function r(o, l) {
        return o[l.uuid] === void 0 && (o[l.uuid] = l.toJSON(e)), l.uuid;
      }
      if (this.isScene) this.background && (this.background.isColor ? s.background = this.background.toJSON() : this.background.isTexture && (s.background = this.background.toJSON(e).uuid)), this.environment && this.environment.isTexture && this.environment.isRenderTargetTexture !== true && (s.environment = this.environment.toJSON(e).uuid);
      else if (this.isMesh || this.isLine || this.isPoints) {
        s.geometry = r(e.geometries, this.geometry);
        let o = this.geometry.parameters;
        if (o !== void 0 && o.shapes !== void 0) {
          let l = o.shapes;
          if (Array.isArray(l)) for (let c = 0, h = l.length; c < h; c++) {
            let u = l[c];
            r(e.shapes, u);
          }
          else r(e.shapes, l);
        }
      }
      if (this.isSkinnedMesh && (s.bindMode = this.bindMode, s.bindMatrix = this.bindMatrix.toArray(), this.skeleton !== void 0 && (r(e.skeletons, this.skeleton), s.skeleton = this.skeleton.uuid)), this.material !== void 0) if (Array.isArray(this.material)) {
        let o = [];
        for (let l = 0, c = this.material.length; l < c; l++) o.push(r(e.materials, this.material[l]));
        s.material = o;
      } else s.material = r(e.materials, this.material);
      if (this.children.length > 0) {
        s.children = [];
        for (let o = 0; o < this.children.length; o++) s.children.push(this.children[o].toJSON(e).object);
      }
      if (this.animations.length > 0) {
        s.animations = [];
        for (let o = 0; o < this.animations.length; o++) {
          let l = this.animations[o];
          s.animations.push(r(e.animations, l));
        }
      }
      if (t) {
        let o = a(e.geometries), l = a(e.materials), c = a(e.textures), h = a(e.images), u = a(e.shapes), f = a(e.skeletons), p = a(e.animations), g = a(e.nodes);
        o.length > 0 && (i.geometries = o), l.length > 0 && (i.materials = l), c.length > 0 && (i.textures = c), h.length > 0 && (i.images = h), u.length > 0 && (i.shapes = u), f.length > 0 && (i.skeletons = f), p.length > 0 && (i.animations = p), g.length > 0 && (i.nodes = g);
      }
      return i.object = s, i;
      function a(o) {
        let l = [];
        for (let c in o) {
          let h = o[c];
          delete h.metadata, l.push(h);
        }
        return l;
      }
    }
    clone(e) {
      return new this.constructor().copy(this, e);
    }
    copy(e, t = true) {
      if (this.name = e.name, this.up.copy(e.up), this.position.copy(e.position), this.rotation.order = e.rotation.order, this.quaternion.copy(e.quaternion), this.scale.copy(e.scale), this.matrix.copy(e.matrix), this.matrixWorld.copy(e.matrixWorld), this.matrixAutoUpdate = e.matrixAutoUpdate, this.matrixWorldAutoUpdate = e.matrixWorldAutoUpdate, this.matrixWorldNeedsUpdate = e.matrixWorldNeedsUpdate, this.layers.mask = e.layers.mask, this.visible = e.visible, this.castShadow = e.castShadow, this.receiveShadow = e.receiveShadow, this.frustumCulled = e.frustumCulled, this.renderOrder = e.renderOrder, this.animations = e.animations.slice(), this.userData = JSON.parse(JSON.stringify(e.userData)), t === true) for (let i = 0; i < e.children.length; i++) {
        let s = e.children[i];
        this.add(s.clone());
      }
      return this;
    }
  };
  Kt.DEFAULT_UP = new D(0, 1, 0);
  Kt.DEFAULT_MATRIX_AUTO_UPDATE = true;
  Kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE = true;
  var Xn = new D(), bi = new D(), Zc = new D(), wi = new D(), hr = new D(), ur = new D(), Wu = new D(), Jc = new D(), Kc = new D(), $c = new D(), jc = new dt(), Qc = new dt(), eh = new dt(), Ti = class n {
    constructor(e = new D(), t = new D(), i = new D()) {
      this.a = e, this.b = t, this.c = i;
    }
    static getNormal(e, t, i, s) {
      s.subVectors(i, t), Xn.subVectors(e, t), s.cross(Xn);
      let r = s.lengthSq();
      return r > 0 ? s.multiplyScalar(1 / Math.sqrt(r)) : s.set(0, 0, 0);
    }
    static getBarycoord(e, t, i, s, r) {
      Xn.subVectors(s, t), bi.subVectors(i, t), Zc.subVectors(e, t);
      let a = Xn.dot(Xn), o = Xn.dot(bi), l = Xn.dot(Zc), c = bi.dot(bi), h = bi.dot(Zc), u = a * c - o * o;
      if (u === 0) return r.set(0, 0, 0), null;
      let f = 1 / u, p = (c * l - o * h) * f, g = (a * h - o * l) * f;
      return r.set(1 - p - g, g, p);
    }
    static containsPoint(e, t, i, s) {
      return this.getBarycoord(e, t, i, s, wi) === null ? false : wi.x >= 0 && wi.y >= 0 && wi.x + wi.y <= 1;
    }
    static getInterpolation(e, t, i, s, r, a, o, l) {
      return this.getBarycoord(e, t, i, s, wi) === null ? (l.x = 0, l.y = 0, "z" in l && (l.z = 0), "w" in l && (l.w = 0), null) : (l.setScalar(0), l.addScaledVector(r, wi.x), l.addScaledVector(a, wi.y), l.addScaledVector(o, wi.z), l);
    }
    static getInterpolatedAttribute(e, t, i, s, r, a) {
      return jc.setScalar(0), Qc.setScalar(0), eh.setScalar(0), jc.fromBufferAttribute(e, t), Qc.fromBufferAttribute(e, i), eh.fromBufferAttribute(e, s), a.setScalar(0), a.addScaledVector(jc, r.x), a.addScaledVector(Qc, r.y), a.addScaledVector(eh, r.z), a;
    }
    static isFrontFacing(e, t, i, s) {
      return Xn.subVectors(i, t), bi.subVectors(e, t), Xn.cross(bi).dot(s) < 0;
    }
    set(e, t, i) {
      return this.a.copy(e), this.b.copy(t), this.c.copy(i), this;
    }
    setFromPointsAndIndices(e, t, i, s) {
      return this.a.copy(e[t]), this.b.copy(e[i]), this.c.copy(e[s]), this;
    }
    setFromAttributeAndIndices(e, t, i, s) {
      return this.a.fromBufferAttribute(e, t), this.b.fromBufferAttribute(e, i), this.c.fromBufferAttribute(e, s), this;
    }
    clone() {
      return new this.constructor().copy(this);
    }
    copy(e) {
      return this.a.copy(e.a), this.b.copy(e.b), this.c.copy(e.c), this;
    }
    getArea() {
      return Xn.subVectors(this.c, this.b), bi.subVectors(this.a, this.b), Xn.cross(bi).length() * 0.5;
    }
    getMidpoint(e) {
      return e.addVectors(this.a, this.b).add(this.c).multiplyScalar(1 / 3);
    }
    getNormal(e) {
      return n.getNormal(this.a, this.b, this.c, e);
    }
    getPlane(e) {
      return e.setFromCoplanarPoints(this.a, this.b, this.c);
    }
    getBarycoord(e, t) {
      return n.getBarycoord(e, this.a, this.b, this.c, t);
    }
    getInterpolation(e, t, i, s, r) {
      return n.getInterpolation(e, this.a, this.b, this.c, t, i, s, r);
    }
    containsPoint(e) {
      return n.containsPoint(e, this.a, this.b, this.c);
    }
    isFrontFacing(e) {
      return n.isFrontFacing(this.a, this.b, this.c, e);
    }
    intersectsBox(e) {
      return e.intersectsTriangle(this);
    }
    closestPointToPoint(e, t) {
      let i = this.a, s = this.b, r = this.c, a, o;
      hr.subVectors(s, i), ur.subVectors(r, i), Jc.subVectors(e, i);
      let l = hr.dot(Jc), c = ur.dot(Jc);
      if (l <= 0 && c <= 0) return t.copy(i);
      Kc.subVectors(e, s);
      let h = hr.dot(Kc), u = ur.dot(Kc);
      if (h >= 0 && u <= h) return t.copy(s);
      let f = l * u - h * c;
      if (f <= 0 && l >= 0 && h <= 0) return a = l / (l - h), t.copy(i).addScaledVector(hr, a);
      $c.subVectors(e, r);
      let p = hr.dot($c), g = ur.dot($c);
      if (g >= 0 && p <= g) return t.copy(r);
      let _ = p * c - l * g;
      if (_ <= 0 && c >= 0 && g <= 0) return o = c / (c - g), t.copy(i).addScaledVector(ur, o);
      let m = h * g - p * u;
      if (m <= 0 && u - h >= 0 && p - g >= 0) return Wu.subVectors(r, s), o = (u - h) / (u - h + (p - g)), t.copy(s).addScaledVector(Wu, o);
      let d = 1 / (m + _ + f);
      return a = _ * d, o = f * d, t.copy(i).addScaledVector(hr, a).addScaledVector(ur, o);
    }
    equals(e) {
      return e.a.equals(this.a) && e.b.equals(this.b) && e.c.equals(this.c);
    }
  }, Kf = { aliceblue: 15792383, antiquewhite: 16444375, aqua: 65535, aquamarine: 8388564, azure: 15794175, beige: 16119260, bisque: 16770244, black: 0, blanchedalmond: 16772045, blue: 255, blueviolet: 9055202, brown: 10824234, burlywood: 14596231, cadetblue: 6266528, chartreuse: 8388352, chocolate: 13789470, coral: 16744272, cornflowerblue: 6591981, cornsilk: 16775388, crimson: 14423100, cyan: 65535, darkblue: 139, darkcyan: 35723, darkgoldenrod: 12092939, darkgray: 11119017, darkgreen: 25600, darkgrey: 11119017, darkkhaki: 12433259, darkmagenta: 9109643, darkolivegreen: 5597999, darkorange: 16747520, darkorchid: 10040012, darkred: 9109504, darksalmon: 15308410, darkseagreen: 9419919, darkslateblue: 4734347, darkslategray: 3100495, darkslategrey: 3100495, darkturquoise: 52945, darkviolet: 9699539, deeppink: 16716947, deepskyblue: 49151, dimgray: 6908265, dimgrey: 6908265, dodgerblue: 2003199, firebrick: 11674146, floralwhite: 16775920, forestgreen: 2263842, fuchsia: 16711935, gainsboro: 14474460, ghostwhite: 16316671, gold: 16766720, goldenrod: 14329120, gray: 8421504, green: 32768, greenyellow: 11403055, grey: 8421504, honeydew: 15794160, hotpink: 16738740, indianred: 13458524, indigo: 4915330, ivory: 16777200, khaki: 15787660, lavender: 15132410, lavenderblush: 16773365, lawngreen: 8190976, lemonchiffon: 16775885, lightblue: 11393254, lightcoral: 15761536, lightcyan: 14745599, lightgoldenrodyellow: 16448210, lightgray: 13882323, lightgreen: 9498256, lightgrey: 13882323, lightpink: 16758465, lightsalmon: 16752762, lightseagreen: 2142890, lightskyblue: 8900346, lightslategray: 7833753, lightslategrey: 7833753, lightsteelblue: 11584734, lightyellow: 16777184, lime: 65280, limegreen: 3329330, linen: 16445670, magenta: 16711935, maroon: 8388608, mediumaquamarine: 6737322, mediumblue: 205, mediumorchid: 12211667, mediumpurple: 9662683, mediumseagreen: 3978097, mediumslateblue: 8087790, mediumspringgreen: 64154, mediumturquoise: 4772300, mediumvioletred: 13047173, midnightblue: 1644912, mintcream: 16121850, mistyrose: 16770273, moccasin: 16770229, navajowhite: 16768685, navy: 128, oldlace: 16643558, olive: 8421376, olivedrab: 7048739, orange: 16753920, orangered: 16729344, orchid: 14315734, palegoldenrod: 15657130, palegreen: 10025880, paleturquoise: 11529966, palevioletred: 14381203, papayawhip: 16773077, peachpuff: 16767673, peru: 13468991, pink: 16761035, plum: 14524637, powderblue: 11591910, purple: 8388736, rebeccapurple: 6697881, red: 16711680, rosybrown: 12357519, royalblue: 4286945, saddlebrown: 9127187, salmon: 16416882, sandybrown: 16032864, seagreen: 3050327, seashell: 16774638, sienna: 10506797, silver: 12632256, skyblue: 8900331, slateblue: 6970061, slategray: 7372944, slategrey: 7372944, snow: 16775930, springgreen: 65407, steelblue: 4620980, tan: 13808780, teal: 32896, thistle: 14204888, tomato: 16737095, turquoise: 4251856, violet: 15631086, wheat: 16113331, white: 16777215, whitesmoke: 16119285, yellow: 16776960, yellowgreen: 10145074 }, Yi = { h: 0, s: 0, l: 0 }, go = { h: 0, s: 0, l: 0 };
  function th(n, e, t) {
    return t < 0 && (t += 1), t > 1 && (t -= 1), t < 1 / 6 ? n + (e - n) * 6 * t : t < 1 / 2 ? e : t < 2 / 3 ? n + (e - n) * 6 * (2 / 3 - t) : n;
  }
  var ke = class {
    constructor(e, t, i) {
      return this.isColor = true, this.r = 1, this.g = 1, this.b = 1, this.set(e, t, i);
    }
    set(e, t, i) {
      if (t === void 0 && i === void 0) {
        let s = e;
        s && s.isColor ? this.copy(s) : typeof s == "number" ? this.setHex(s) : typeof s == "string" && this.setStyle(s);
      } else this.setRGB(e, t, i);
      return this;
    }
    setScalar(e) {
      return this.r = e, this.g = e, this.b = e, this;
    }
    setHex(e, t = zt) {
      return e = Math.floor(e), this.r = (e >> 16 & 255) / 255, this.g = (e >> 8 & 255) / 255, this.b = (e & 255) / 255, st.toWorkingColorSpace(this, t), this;
    }
    setRGB(e, t, i, s = st.workingColorSpace) {
      return this.r = e, this.g = t, this.b = i, st.toWorkingColorSpace(this, s), this;
    }
    setHSL(e, t, i, s = st.workingColorSpace) {
      if (e = Op(e, 1), t = je(t, 0, 1), i = je(i, 0, 1), t === 0) this.r = this.g = this.b = i;
      else {
        let r = i <= 0.5 ? i * (1 + t) : i + t - i * t, a = 2 * i - r;
        this.r = th(a, r, e + 1 / 3), this.g = th(a, r, e), this.b = th(a, r, e - 1 / 3);
      }
      return st.toWorkingColorSpace(this, s), this;
    }
    setStyle(e, t = zt) {
      function i(r) {
        r !== void 0 && parseFloat(r) < 1 && console.warn("THREE.Color: Alpha component of " + e + " will be ignored.");
      }
      let s;
      if (s = /^(\w+)\(([^\)]*)\)/.exec(e)) {
        let r, a = s[1], o = s[2];
        switch (a) {
          case "rgb":
          case "rgba":
            if (r = /^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o)) return i(r[4]), this.setRGB(Math.min(255, parseInt(r[1], 10)) / 255, Math.min(255, parseInt(r[2], 10)) / 255, Math.min(255, parseInt(r[3], 10)) / 255, t);
            if (r = /^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o)) return i(r[4]), this.setRGB(Math.min(100, parseInt(r[1], 10)) / 100, Math.min(100, parseInt(r[2], 10)) / 100, Math.min(100, parseInt(r[3], 10)) / 100, t);
            break;
          case "hsl":
          case "hsla":
            if (r = /^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o)) return i(r[4]), this.setHSL(parseFloat(r[1]) / 360, parseFloat(r[2]) / 100, parseFloat(r[3]) / 100, t);
            break;
          default:
            console.warn("THREE.Color: Unknown color model " + e);
        }
      } else if (s = /^\#([A-Fa-f\d]+)$/.exec(e)) {
        let r = s[1], a = r.length;
        if (a === 3) return this.setRGB(parseInt(r.charAt(0), 16) / 15, parseInt(r.charAt(1), 16) / 15, parseInt(r.charAt(2), 16) / 15, t);
        if (a === 6) return this.setHex(parseInt(r, 16), t);
        console.warn("THREE.Color: Invalid hex color " + e);
      } else if (e && e.length > 0) return this.setColorName(e, t);
      return this;
    }
    setColorName(e, t = zt) {
      let i = Kf[e.toLowerCase()];
      return i !== void 0 ? this.setHex(i, t) : console.warn("THREE.Color: Unknown color " + e), this;
    }
    clone() {
      return new this.constructor(this.r, this.g, this.b);
    }
    copy(e) {
      return this.r = e.r, this.g = e.g, this.b = e.b, this;
    }
    copySRGBToLinear(e) {
      return this.r = Ai(e.r), this.g = Ai(e.g), this.b = Ai(e.b), this;
    }
    copyLinearToSRGB(e) {
      return this.r = yr(e.r), this.g = yr(e.g), this.b = yr(e.b), this;
    }
    convertSRGBToLinear() {
      return this.copySRGBToLinear(this), this;
    }
    convertLinearToSRGB() {
      return this.copyLinearToSRGB(this), this;
    }
    getHex(e = zt) {
      return st.fromWorkingColorSpace(cn.copy(this), e), Math.round(je(cn.r * 255, 0, 255)) * 65536 + Math.round(je(cn.g * 255, 0, 255)) * 256 + Math.round(je(cn.b * 255, 0, 255));
    }
    getHexString(e = zt) {
      return ("000000" + this.getHex(e).toString(16)).slice(-6);
    }
    getHSL(e, t = st.workingColorSpace) {
      st.fromWorkingColorSpace(cn.copy(this), t);
      let i = cn.r, s = cn.g, r = cn.b, a = Math.max(i, s, r), o = Math.min(i, s, r), l, c, h = (o + a) / 2;
      if (o === a) l = 0, c = 0;
      else {
        let u = a - o;
        switch (c = h <= 0.5 ? u / (a + o) : u / (2 - a - o), a) {
          case i:
            l = (s - r) / u + (s < r ? 6 : 0);
            break;
          case s:
            l = (r - i) / u + 2;
            break;
          case r:
            l = (i - s) / u + 4;
            break;
        }
        l /= 6;
      }
      return e.h = l, e.s = c, e.l = h, e;
    }
    getRGB(e, t = st.workingColorSpace) {
      return st.fromWorkingColorSpace(cn.copy(this), t), e.r = cn.r, e.g = cn.g, e.b = cn.b, e;
    }
    getStyle(e = zt) {
      st.fromWorkingColorSpace(cn.copy(this), e);
      let t = cn.r, i = cn.g, s = cn.b;
      return e !== zt ? `color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})` : `rgb(${Math.round(t * 255)},${Math.round(i * 255)},${Math.round(s * 255)})`;
    }
    offsetHSL(e, t, i) {
      return this.getHSL(Yi), this.setHSL(Yi.h + e, Yi.s + t, Yi.l + i);
    }
    add(e) {
      return this.r += e.r, this.g += e.g, this.b += e.b, this;
    }
    addColors(e, t) {
      return this.r = e.r + t.r, this.g = e.g + t.g, this.b = e.b + t.b, this;
    }
    addScalar(e) {
      return this.r += e, this.g += e, this.b += e, this;
    }
    sub(e) {
      return this.r = Math.max(0, this.r - e.r), this.g = Math.max(0, this.g - e.g), this.b = Math.max(0, this.b - e.b), this;
    }
    multiply(e) {
      return this.r *= e.r, this.g *= e.g, this.b *= e.b, this;
    }
    multiplyScalar(e) {
      return this.r *= e, this.g *= e, this.b *= e, this;
    }
    lerp(e, t) {
      return this.r += (e.r - this.r) * t, this.g += (e.g - this.g) * t, this.b += (e.b - this.b) * t, this;
    }
    lerpColors(e, t, i) {
      return this.r = e.r + (t.r - e.r) * i, this.g = e.g + (t.g - e.g) * i, this.b = e.b + (t.b - e.b) * i, this;
    }
    lerpHSL(e, t) {
      this.getHSL(Yi), e.getHSL(go);
      let i = Bc(Yi.h, go.h, t), s = Bc(Yi.s, go.s, t), r = Bc(Yi.l, go.l, t);
      return this.setHSL(i, s, r), this;
    }
    setFromVector3(e) {
      return this.r = e.x, this.g = e.y, this.b = e.z, this;
    }
    applyMatrix3(e) {
      let t = this.r, i = this.g, s = this.b, r = e.elements;
      return this.r = r[0] * t + r[3] * i + r[6] * s, this.g = r[1] * t + r[4] * i + r[7] * s, this.b = r[2] * t + r[5] * i + r[8] * s, this;
    }
    equals(e) {
      return e.r === this.r && e.g === this.g && e.b === this.b;
    }
    fromArray(e, t = 0) {
      return this.r = e[t], this.g = e[t + 1], this.b = e[t + 2], this;
    }
    toArray(e = [], t = 0) {
      return e[t] = this.r, e[t + 1] = this.g, e[t + 2] = this.b, e;
    }
    fromBufferAttribute(e, t) {
      return this.r = e.getX(t), this.g = e.getY(t), this.b = e.getZ(t), this;
    }
    toJSON() {
      return this.getHex();
    }
    *[Symbol.iterator]() {
      yield this.r, yield this.g, yield this.b;
    }
  }, cn = new ke();
  ke.NAMES = Kf;
  var Zp = 0, qn = class extends Ri {
    constructor() {
      super(), this.isMaterial = true, Object.defineProperty(this, "id", { value: Zp++ }), this.uuid = Ji(), this.name = "", this.type = "Material", this.blending = ws, this.side = Ci, this.vertexColors = false, this.opacity = 1, this.transparent = false, this.alphaHash = false, this.blendSrc = Do, this.blendDst = Uo, this.blendEquation = Ki, this.blendSrcAlpha = null, this.blendDstAlpha = null, this.blendEquationAlpha = null, this.blendColor = new ke(0, 0, 0), this.blendAlpha = 0, this.depthFunc = Ts, this.depthTest = true, this.depthWrite = true, this.stencilWriteMask = 255, this.stencilFunc = fh, this.stencilRef = 0, this.stencilFuncMask = 255, this.stencilFail = Ss, this.stencilZFail = Ss, this.stencilZPass = Ss, this.stencilWrite = false, this.clippingPlanes = null, this.clipIntersection = false, this.clipShadows = false, this.shadowSide = null, this.colorWrite = true, this.precision = null, this.polygonOffset = false, this.polygonOffsetFactor = 0, this.polygonOffsetUnits = 0, this.dithering = false, this.alphaToCoverage = false, this.premultipliedAlpha = false, this.forceSinglePass = false, this.visible = true, this.toneMapped = true, this.userData = {}, this.version = 0, this._alphaTest = 0;
    }
    get alphaTest() {
      return this._alphaTest;
    }
    set alphaTest(e) {
      this._alphaTest > 0 != e > 0 && this.version++, this._alphaTest = e;
    }
    onBeforeRender() {
    }
    onBeforeCompile() {
    }
    customProgramCacheKey() {
      return this.onBeforeCompile.toString();
    }
    setValues(e) {
      if (e !== void 0) for (let t in e) {
        let i = e[t];
        if (i === void 0) {
          console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);
          continue;
        }
        let s = this[t];
        if (s === void 0) {
          console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);
          continue;
        }
        s && s.isColor ? s.set(i) : s && s.isVector3 && i && i.isVector3 ? s.copy(i) : this[t] = i;
      }
    }
    toJSON(e) {
      let t = e === void 0 || typeof e == "string";
      t && (e = { textures: {}, images: {} });
      let i = { metadata: { version: 4.6, type: "Material", generator: "Material.toJSON" } };
      i.uuid = this.uuid, i.type = this.type, this.name !== "" && (i.name = this.name), this.color && this.color.isColor && (i.color = this.color.getHex()), this.roughness !== void 0 && (i.roughness = this.roughness), this.metalness !== void 0 && (i.metalness = this.metalness), this.sheen !== void 0 && (i.sheen = this.sheen), this.sheenColor && this.sheenColor.isColor && (i.sheenColor = this.sheenColor.getHex()), this.sheenRoughness !== void 0 && (i.sheenRoughness = this.sheenRoughness), this.emissive && this.emissive.isColor && (i.emissive = this.emissive.getHex()), this.emissiveIntensity !== void 0 && this.emissiveIntensity !== 1 && (i.emissiveIntensity = this.emissiveIntensity), this.specular && this.specular.isColor && (i.specular = this.specular.getHex()), this.specularIntensity !== void 0 && (i.specularIntensity = this.specularIntensity), this.specularColor && this.specularColor.isColor && (i.specularColor = this.specularColor.getHex()), this.shininess !== void 0 && (i.shininess = this.shininess), this.clearcoat !== void 0 && (i.clearcoat = this.clearcoat), this.clearcoatRoughness !== void 0 && (i.clearcoatRoughness = this.clearcoatRoughness), this.clearcoatMap && this.clearcoatMap.isTexture && (i.clearcoatMap = this.clearcoatMap.toJSON(e).uuid), this.clearcoatRoughnessMap && this.clearcoatRoughnessMap.isTexture && (i.clearcoatRoughnessMap = this.clearcoatRoughnessMap.toJSON(e).uuid), this.clearcoatNormalMap && this.clearcoatNormalMap.isTexture && (i.clearcoatNormalMap = this.clearcoatNormalMap.toJSON(e).uuid, i.clearcoatNormalScale = this.clearcoatNormalScale.toArray()), this.dispersion !== void 0 && (i.dispersion = this.dispersion), this.iridescence !== void 0 && (i.iridescence = this.iridescence), this.iridescenceIOR !== void 0 && (i.iridescenceIOR = this.iridescenceIOR), this.iridescenceThicknessRange !== void 0 && (i.iridescenceThicknessRange = this.iridescenceThicknessRange), this.iridescenceMap && this.iridescenceMap.isTexture && (i.iridescenceMap = this.iridescenceMap.toJSON(e).uuid), this.iridescenceThicknessMap && this.iridescenceThicknessMap.isTexture && (i.iridescenceThicknessMap = this.iridescenceThicknessMap.toJSON(e).uuid), this.anisotropy !== void 0 && (i.anisotropy = this.anisotropy), this.anisotropyRotation !== void 0 && (i.anisotropyRotation = this.anisotropyRotation), this.anisotropyMap && this.anisotropyMap.isTexture && (i.anisotropyMap = this.anisotropyMap.toJSON(e).uuid), this.map && this.map.isTexture && (i.map = this.map.toJSON(e).uuid), this.matcap && this.matcap.isTexture && (i.matcap = this.matcap.toJSON(e).uuid), this.alphaMap && this.alphaMap.isTexture && (i.alphaMap = this.alphaMap.toJSON(e).uuid), this.lightMap && this.lightMap.isTexture && (i.lightMap = this.lightMap.toJSON(e).uuid, i.lightMapIntensity = this.lightMapIntensity), this.aoMap && this.aoMap.isTexture && (i.aoMap = this.aoMap.toJSON(e).uuid, i.aoMapIntensity = this.aoMapIntensity), this.bumpMap && this.bumpMap.isTexture && (i.bumpMap = this.bumpMap.toJSON(e).uuid, i.bumpScale = this.bumpScale), this.normalMap && this.normalMap.isTexture && (i.normalMap = this.normalMap.toJSON(e).uuid, i.normalMapType = this.normalMapType, i.normalScale = this.normalScale.toArray()), this.displacementMap && this.displacementMap.isTexture && (i.displacementMap = this.displacementMap.toJSON(e).uuid, i.displacementScale = this.displacementScale, i.displacementBias = this.displacementBias), this.roughnessMap && this.roughnessMap.isTexture && (i.roughnessMap = this.roughnessMap.toJSON(e).uuid), this.metalnessMap && this.metalnessMap.isTexture && (i.metalnessMap = this.metalnessMap.toJSON(e).uuid), this.emissiveMap && this.emissiveMap.isTexture && (i.emissiveMap = this.emissiveMap.toJSON(e).uuid), this.specularMap && this.specularMap.isTexture && (i.specularMap = this.specularMap.toJSON(e).uuid), this.specularIntensityMap && this.specularIntensityMap.isTexture && (i.specularIntensityMap = this.specularIntensityMap.toJSON(e).uuid), this.specularColorMap && this.specularColorMap.isTexture && (i.specularColorMap = this.specularColorMap.toJSON(e).uuid), this.envMap && this.envMap.isTexture && (i.envMap = this.envMap.toJSON(e).uuid, this.combine !== void 0 && (i.combine = this.combine)), this.envMapRotation !== void 0 && (i.envMapRotation = this.envMapRotation.toArray()), this.envMapIntensity !== void 0 && (i.envMapIntensity = this.envMapIntensity), this.reflectivity !== void 0 && (i.reflectivity = this.reflectivity), this.refractionRatio !== void 0 && (i.refractionRatio = this.refractionRatio), this.gradientMap && this.gradientMap.isTexture && (i.gradientMap = this.gradientMap.toJSON(e).uuid), this.transmission !== void 0 && (i.transmission = this.transmission), this.transmissionMap && this.transmissionMap.isTexture && (i.transmissionMap = this.transmissionMap.toJSON(e).uuid), this.thickness !== void 0 && (i.thickness = this.thickness), this.thicknessMap && this.thicknessMap.isTexture && (i.thicknessMap = this.thicknessMap.toJSON(e).uuid), this.attenuationDistance !== void 0 && this.attenuationDistance !== 1 / 0 && (i.attenuationDistance = this.attenuationDistance), this.attenuationColor !== void 0 && (i.attenuationColor = this.attenuationColor.getHex()), this.size !== void 0 && (i.size = this.size), this.shadowSide !== null && (i.shadowSide = this.shadowSide), this.sizeAttenuation !== void 0 && (i.sizeAttenuation = this.sizeAttenuation), this.blending !== ws && (i.blending = this.blending), this.side !== Ci && (i.side = this.side), this.vertexColors === true && (i.vertexColors = true), this.opacity < 1 && (i.opacity = this.opacity), this.transparent === true && (i.transparent = true), this.blendSrc !== Do && (i.blendSrc = this.blendSrc), this.blendDst !== Uo && (i.blendDst = this.blendDst), this.blendEquation !== Ki && (i.blendEquation = this.blendEquation), this.blendSrcAlpha !== null && (i.blendSrcAlpha = this.blendSrcAlpha), this.blendDstAlpha !== null && (i.blendDstAlpha = this.blendDstAlpha), this.blendEquationAlpha !== null && (i.blendEquationAlpha = this.blendEquationAlpha), this.blendColor && this.blendColor.isColor && (i.blendColor = this.blendColor.getHex()), this.blendAlpha !== 0 && (i.blendAlpha = this.blendAlpha), this.depthFunc !== Ts && (i.depthFunc = this.depthFunc), this.depthTest === false && (i.depthTest = this.depthTest), this.depthWrite === false && (i.depthWrite = this.depthWrite), this.colorWrite === false && (i.colorWrite = this.colorWrite), this.stencilWriteMask !== 255 && (i.stencilWriteMask = this.stencilWriteMask), this.stencilFunc !== fh && (i.stencilFunc = this.stencilFunc), this.stencilRef !== 0 && (i.stencilRef = this.stencilRef), this.stencilFuncMask !== 255 && (i.stencilFuncMask = this.stencilFuncMask), this.stencilFail !== Ss && (i.stencilFail = this.stencilFail), this.stencilZFail !== Ss && (i.stencilZFail = this.stencilZFail), this.stencilZPass !== Ss && (i.stencilZPass = this.stencilZPass), this.stencilWrite === true && (i.stencilWrite = this.stencilWrite), this.rotation !== void 0 && this.rotation !== 0 && (i.rotation = this.rotation), this.polygonOffset === true && (i.polygonOffset = true), this.polygonOffsetFactor !== 0 && (i.polygonOffsetFactor = this.polygonOffsetFactor), this.polygonOffsetUnits !== 0 && (i.polygonOffsetUnits = this.polygonOffsetUnits), this.linewidth !== void 0 && this.linewidth !== 1 && (i.linewidth = this.linewidth), this.dashSize !== void 0 && (i.dashSize = this.dashSize), this.gapSize !== void 0 && (i.gapSize = this.gapSize), this.scale !== void 0 && (i.scale = this.scale), this.dithering === true && (i.dithering = true), this.alphaTest > 0 && (i.alphaTest = this.alphaTest), this.alphaHash === true && (i.alphaHash = true), this.alphaToCoverage === true && (i.alphaToCoverage = true), this.premultipliedAlpha === true && (i.premultipliedAlpha = true), this.forceSinglePass === true && (i.forceSinglePass = true), this.wireframe === true && (i.wireframe = true), this.wireframeLinewidth > 1 && (i.wireframeLinewidth = this.wireframeLinewidth), this.wireframeLinecap !== "round" && (i.wireframeLinecap = this.wireframeLinecap), this.wireframeLinejoin !== "round" && (i.wireframeLinejoin = this.wireframeLinejoin), this.flatShading === true && (i.flatShading = true), this.visible === false && (i.visible = false), this.toneMapped === false && (i.toneMapped = false), this.fog === false && (i.fog = false), Object.keys(this.userData).length > 0 && (i.userData = this.userData);
      function s(r) {
        let a = [];
        for (let o in r) {
          let l = r[o];
          delete l.metadata, a.push(l);
        }
        return a;
      }
      if (t) {
        let r = s(e.textures), a = s(e.images);
        r.length > 0 && (i.textures = r), a.length > 0 && (i.images = a);
      }
      return i;
    }
    clone() {
      return new this.constructor().copy(this);
    }
    copy(e) {
      this.name = e.name, this.blending = e.blending, this.side = e.side, this.vertexColors = e.vertexColors, this.opacity = e.opacity, this.transparent = e.transparent, this.blendSrc = e.blendSrc, this.blendDst = e.blendDst, this.blendEquation = e.blendEquation, this.blendSrcAlpha = e.blendSrcAlpha, this.blendDstAlpha = e.blendDstAlpha, this.blendEquationAlpha = e.blendEquationAlpha, this.blendColor.copy(e.blendColor), this.blendAlpha = e.blendAlpha, this.depthFunc = e.depthFunc, this.depthTest = e.depthTest, this.depthWrite = e.depthWrite, this.stencilWriteMask = e.stencilWriteMask, this.stencilFunc = e.stencilFunc, this.stencilRef = e.stencilRef, this.stencilFuncMask = e.stencilFuncMask, this.stencilFail = e.stencilFail, this.stencilZFail = e.stencilZFail, this.stencilZPass = e.stencilZPass, this.stencilWrite = e.stencilWrite;
      let t = e.clippingPlanes, i = null;
      if (t !== null) {
        let s = t.length;
        i = new Array(s);
        for (let r = 0; r !== s; ++r) i[r] = t[r].clone();
      }
      return this.clippingPlanes = i, this.clipIntersection = e.clipIntersection, this.clipShadows = e.clipShadows, this.shadowSide = e.shadowSide, this.colorWrite = e.colorWrite, this.precision = e.precision, this.polygonOffset = e.polygonOffset, this.polygonOffsetFactor = e.polygonOffsetFactor, this.polygonOffsetUnits = e.polygonOffsetUnits, this.dithering = e.dithering, this.alphaTest = e.alphaTest, this.alphaHash = e.alphaHash, this.alphaToCoverage = e.alphaToCoverage, this.premultipliedAlpha = e.premultipliedAlpha, this.forceSinglePass = e.forceSinglePass, this.visible = e.visible, this.toneMapped = e.toneMapped, this.userData = JSON.parse(JSON.stringify(e.userData)), this;
    }
    dispose() {
      this.dispatchEvent({ type: "dispose" });
    }
    set needsUpdate(e) {
      e === true && this.version++;
    }
    onBuild() {
      console.warn("Material: onBuild() has been removed.");
    }
  }, ji = class extends qn {
    constructor(e) {
      super(), this.isMeshBasicMaterial = true, this.type = "MeshBasicMaterial", this.color = new ke(16777215), this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new Dn(), this.combine = ml, this.reflectivity = 1, this.refractionRatio = 0.98, this.wireframe = false, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.fog = true, this.setValues(e);
    }
    copy(e) {
      return super.copy(e), this.color.copy(e.color), this.map = e.map, this.lightMap = e.lightMap, this.lightMapIntensity = e.lightMapIntensity, this.aoMap = e.aoMap, this.aoMapIntensity = e.aoMapIntensity, this.specularMap = e.specularMap, this.alphaMap = e.alphaMap, this.envMap = e.envMap, this.envMapRotation.copy(e.envMapRotation), this.combine = e.combine, this.reflectivity = e.reflectivity, this.refractionRatio = e.refractionRatio, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.wireframeLinecap = e.wireframeLinecap, this.wireframeLinejoin = e.wireframeLinejoin, this.fog = e.fog, this;
    }
  };
  var Bt = new D(), _o = new Ne(), Jp = 0, Gt = class {
    constructor(e, t, i = false) {
      if (Array.isArray(e)) throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");
      this.isBufferAttribute = true, Object.defineProperty(this, "id", { value: Jp++ }), this.name = "", this.array = e, this.itemSize = t, this.count = e !== void 0 ? e.length / t : 0, this.normalized = i, this.usage = Oo, this.updateRanges = [], this.gpuType = si, this.version = 0;
    }
    onUploadCallback() {
    }
    set needsUpdate(e) {
      e === true && this.version++;
    }
    setUsage(e) {
      return this.usage = e, this;
    }
    addUpdateRange(e, t) {
      this.updateRanges.push({ start: e, count: t });
    }
    clearUpdateRanges() {
      this.updateRanges.length = 0;
    }
    copy(e) {
      return this.name = e.name, this.array = new e.array.constructor(e.array), this.itemSize = e.itemSize, this.count = e.count, this.normalized = e.normalized, this.usage = e.usage, this.gpuType = e.gpuType, this;
    }
    copyAt(e, t, i) {
      e *= this.itemSize, i *= t.itemSize;
      for (let s = 0, r = this.itemSize; s < r; s++) this.array[e + s] = t.array[i + s];
      return this;
    }
    copyArray(e) {
      return this.array.set(e), this;
    }
    applyMatrix3(e) {
      if (this.itemSize === 2) for (let t = 0, i = this.count; t < i; t++) _o.fromBufferAttribute(this, t), _o.applyMatrix3(e), this.setXY(t, _o.x, _o.y);
      else if (this.itemSize === 3) for (let t = 0, i = this.count; t < i; t++) Bt.fromBufferAttribute(this, t), Bt.applyMatrix3(e), this.setXYZ(t, Bt.x, Bt.y, Bt.z);
      return this;
    }
    applyMatrix4(e) {
      for (let t = 0, i = this.count; t < i; t++) Bt.fromBufferAttribute(this, t), Bt.applyMatrix4(e), this.setXYZ(t, Bt.x, Bt.y, Bt.z);
      return this;
    }
    applyNormalMatrix(e) {
      for (let t = 0, i = this.count; t < i; t++) Bt.fromBufferAttribute(this, t), Bt.applyNormalMatrix(e), this.setXYZ(t, Bt.x, Bt.y, Bt.z);
      return this;
    }
    transformDirection(e) {
      for (let t = 0, i = this.count; t < i; t++) Bt.fromBufferAttribute(this, t), Bt.transformDirection(e), this.setXYZ(t, Bt.x, Bt.y, Bt.z);
      return this;
    }
    set(e, t = 0) {
      return this.array.set(e, t), this;
    }
    getComponent(e, t) {
      let i = this.array[e * this.itemSize + t];
      return this.normalized && (i = jn(i, this.array)), i;
    }
    setComponent(e, t, i) {
      return this.normalized && (i = _t(i, this.array)), this.array[e * this.itemSize + t] = i, this;
    }
    getX(e) {
      let t = this.array[e * this.itemSize];
      return this.normalized && (t = jn(t, this.array)), t;
    }
    setX(e, t) {
      return this.normalized && (t = _t(t, this.array)), this.array[e * this.itemSize] = t, this;
    }
    getY(e) {
      let t = this.array[e * this.itemSize + 1];
      return this.normalized && (t = jn(t, this.array)), t;
    }
    setY(e, t) {
      return this.normalized && (t = _t(t, this.array)), this.array[e * this.itemSize + 1] = t, this;
    }
    getZ(e) {
      let t = this.array[e * this.itemSize + 2];
      return this.normalized && (t = jn(t, this.array)), t;
    }
    setZ(e, t) {
      return this.normalized && (t = _t(t, this.array)), this.array[e * this.itemSize + 2] = t, this;
    }
    getW(e) {
      let t = this.array[e * this.itemSize + 3];
      return this.normalized && (t = jn(t, this.array)), t;
    }
    setW(e, t) {
      return this.normalized && (t = _t(t, this.array)), this.array[e * this.itemSize + 3] = t, this;
    }
    setXY(e, t, i) {
      return e *= this.itemSize, this.normalized && (t = _t(t, this.array), i = _t(i, this.array)), this.array[e + 0] = t, this.array[e + 1] = i, this;
    }
    setXYZ(e, t, i, s) {
      return e *= this.itemSize, this.normalized && (t = _t(t, this.array), i = _t(i, this.array), s = _t(s, this.array)), this.array[e + 0] = t, this.array[e + 1] = i, this.array[e + 2] = s, this;
    }
    setXYZW(e, t, i, s, r) {
      return e *= this.itemSize, this.normalized && (t = _t(t, this.array), i = _t(i, this.array), s = _t(s, this.array), r = _t(r, this.array)), this.array[e + 0] = t, this.array[e + 1] = i, this.array[e + 2] = s, this.array[e + 3] = r, this;
    }
    onUpload(e) {
      return this.onUploadCallback = e, this;
    }
    clone() {
      return new this.constructor(this.array, this.itemSize).copy(this);
    }
    toJSON() {
      let e = { itemSize: this.itemSize, type: this.array.constructor.name, array: Array.from(this.array), normalized: this.normalized };
      return this.name !== "" && (e.name = this.name), this.usage !== Oo && (e.usage = this.usage), e;
    }
  };
  var ga = class extends Gt {
    constructor(e, t, i) {
      super(new Uint16Array(e), t, i);
    }
  };
  var _a = class extends Gt {
    constructor(e, t, i) {
      super(new Uint32Array(e), t, i);
    }
  };
  var Ft = class extends Gt {
    constructor(e, t, i) {
      super(new Float32Array(e), t, i);
    }
  }, Kp = 0, Pn = new yt(), nh = new Kt(), fr = new D(), wn = new $i(), ia = new $i(), Zt = new D(), hn = class n extends Ri {
    constructor() {
      super(), this.isBufferGeometry = true, Object.defineProperty(this, "id", { value: Kp++ }), this.uuid = Ji(), this.name = "", this.type = "BufferGeometry", this.index = null, this.indirect = null, this.attributes = {}, this.morphAttributes = {}, this.morphTargetsRelative = false, this.groups = [], this.boundingBox = null, this.boundingSphere = null, this.drawRange = { start: 0, count: 1 / 0 }, this.userData = {};
    }
    getIndex() {
      return this.index;
    }
    setIndex(e) {
      return Array.isArray(e) ? this.index = new (Dh(e) ? _a : ga)(e, 1) : this.index = e, this;
    }
    setIndirect(e) {
      return this.indirect = e, this;
    }
    getIndirect() {
      return this.indirect;
    }
    getAttribute(e) {
      return this.attributes[e];
    }
    setAttribute(e, t) {
      return this.attributes[e] = t, this;
    }
    deleteAttribute(e) {
      return delete this.attributes[e], this;
    }
    hasAttribute(e) {
      return this.attributes[e] !== void 0;
    }
    addGroup(e, t, i = 0) {
      this.groups.push({ start: e, count: t, materialIndex: i });
    }
    clearGroups() {
      this.groups = [];
    }
    setDrawRange(e, t) {
      this.drawRange.start = e, this.drawRange.count = t;
    }
    applyMatrix4(e) {
      let t = this.attributes.position;
      t !== void 0 && (t.applyMatrix4(e), t.needsUpdate = true);
      let i = this.attributes.normal;
      if (i !== void 0) {
        let r = new Oe().getNormalMatrix(e);
        i.applyNormalMatrix(r), i.needsUpdate = true;
      }
      let s = this.attributes.tangent;
      return s !== void 0 && (s.transformDirection(e), s.needsUpdate = true), this.boundingBox !== null && this.computeBoundingBox(), this.boundingSphere !== null && this.computeBoundingSphere(), this;
    }
    applyQuaternion(e) {
      return Pn.makeRotationFromQuaternion(e), this.applyMatrix4(Pn), this;
    }
    rotateX(e) {
      return Pn.makeRotationX(e), this.applyMatrix4(Pn), this;
    }
    rotateY(e) {
      return Pn.makeRotationY(e), this.applyMatrix4(Pn), this;
    }
    rotateZ(e) {
      return Pn.makeRotationZ(e), this.applyMatrix4(Pn), this;
    }
    translate(e, t, i) {
      return Pn.makeTranslation(e, t, i), this.applyMatrix4(Pn), this;
    }
    scale(e, t, i) {
      return Pn.makeScale(e, t, i), this.applyMatrix4(Pn), this;
    }
    lookAt(e) {
      return nh.lookAt(e), nh.updateMatrix(), this.applyMatrix4(nh.matrix), this;
    }
    center() {
      return this.computeBoundingBox(), this.boundingBox.getCenter(fr).negate(), this.translate(fr.x, fr.y, fr.z), this;
    }
    setFromPoints(e) {
      let t = this.getAttribute("position");
      if (t === void 0) {
        let i = [];
        for (let s = 0, r = e.length; s < r; s++) {
          let a = e[s];
          i.push(a.x, a.y, a.z || 0);
        }
        this.setAttribute("position", new Ft(i, 3));
      } else {
        let i = Math.min(e.length, t.count);
        for (let s = 0; s < i; s++) {
          let r = e[s];
          t.setXYZ(s, r.x, r.y, r.z || 0);
        }
        e.length > t.count && console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."), t.needsUpdate = true;
      }
      return this;
    }
    computeBoundingBox() {
      this.boundingBox === null && (this.boundingBox = new $i());
      let e = this.attributes.position, t = this.morphAttributes.position;
      if (e && e.isGLBufferAttribute) {
        console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.", this), this.boundingBox.set(new D(-1 / 0, -1 / 0, -1 / 0), new D(1 / 0, 1 / 0, 1 / 0));
        return;
      }
      if (e !== void 0) {
        if (this.boundingBox.setFromBufferAttribute(e), t) for (let i = 0, s = t.length; i < s; i++) {
          let r = t[i];
          wn.setFromBufferAttribute(r), this.morphTargetsRelative ? (Zt.addVectors(this.boundingBox.min, wn.min), this.boundingBox.expandByPoint(Zt), Zt.addVectors(this.boundingBox.max, wn.max), this.boundingBox.expandByPoint(Zt)) : (this.boundingBox.expandByPoint(wn.min), this.boundingBox.expandByPoint(wn.max));
        }
      } else this.boundingBox.makeEmpty();
      (isNaN(this.boundingBox.min.x) || isNaN(this.boundingBox.min.y) || isNaN(this.boundingBox.min.z)) && console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.', this);
    }
    computeBoundingSphere() {
      this.boundingSphere === null && (this.boundingSphere = new Rs());
      let e = this.attributes.position, t = this.morphAttributes.position;
      if (e && e.isGLBufferAttribute) {
        console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.", this), this.boundingSphere.set(new D(), 1 / 0);
        return;
      }
      if (e) {
        let i = this.boundingSphere.center;
        if (wn.setFromBufferAttribute(e), t) for (let r = 0, a = t.length; r < a; r++) {
          let o = t[r];
          ia.setFromBufferAttribute(o), this.morphTargetsRelative ? (Zt.addVectors(wn.min, ia.min), wn.expandByPoint(Zt), Zt.addVectors(wn.max, ia.max), wn.expandByPoint(Zt)) : (wn.expandByPoint(ia.min), wn.expandByPoint(ia.max));
        }
        wn.getCenter(i);
        let s = 0;
        for (let r = 0, a = e.count; r < a; r++) Zt.fromBufferAttribute(e, r), s = Math.max(s, i.distanceToSquared(Zt));
        if (t) for (let r = 0, a = t.length; r < a; r++) {
          let o = t[r], l = this.morphTargetsRelative;
          for (let c = 0, h = o.count; c < h; c++) Zt.fromBufferAttribute(o, c), l && (fr.fromBufferAttribute(e, c), Zt.add(fr)), s = Math.max(s, i.distanceToSquared(Zt));
        }
        this.boundingSphere.radius = Math.sqrt(s), isNaN(this.boundingSphere.radius) && console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.', this);
      }
    }
    computeTangents() {
      let e = this.index, t = this.attributes;
      if (e === null || t.position === void 0 || t.normal === void 0 || t.uv === void 0) {
        console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");
        return;
      }
      let i = t.position, s = t.normal, r = t.uv;
      this.hasAttribute("tangent") === false && this.setAttribute("tangent", new Gt(new Float32Array(4 * i.count), 4));
      let a = this.getAttribute("tangent"), o = [], l = [];
      for (let I = 0; I < i.count; I++) o[I] = new D(), l[I] = new D();
      let c = new D(), h = new D(), u = new D(), f = new Ne(), p = new Ne(), g = new Ne(), _ = new D(), m = new D();
      function d(I, b, M) {
        c.fromBufferAttribute(i, I), h.fromBufferAttribute(i, b), u.fromBufferAttribute(i, M), f.fromBufferAttribute(r, I), p.fromBufferAttribute(r, b), g.fromBufferAttribute(r, M), h.sub(c), u.sub(c), p.sub(f), g.sub(f);
        let R = 1 / (p.x * g.y - g.x * p.y);
        isFinite(R) && (_.copy(h).multiplyScalar(g.y).addScaledVector(u, -p.y).multiplyScalar(R), m.copy(u).multiplyScalar(p.x).addScaledVector(h, -g.x).multiplyScalar(R), o[I].add(_), o[b].add(_), o[M].add(_), l[I].add(m), l[b].add(m), l[M].add(m));
      }
      let w = this.groups;
      w.length === 0 && (w = [{ start: 0, count: e.count }]);
      for (let I = 0, b = w.length; I < b; ++I) {
        let M = w[I], R = M.start, V = M.count;
        for (let L = R, z = R + V; L < z; L += 3) d(e.getX(L + 0), e.getX(L + 1), e.getX(L + 2));
      }
      let v = new D(), x = new D(), A = new D(), T = new D();
      function C(I) {
        A.fromBufferAttribute(s, I), T.copy(A);
        let b = o[I];
        v.copy(b), v.sub(A.multiplyScalar(A.dot(b))).normalize(), x.crossVectors(T, b);
        let R = x.dot(l[I]) < 0 ? -1 : 1;
        a.setXYZW(I, v.x, v.y, v.z, R);
      }
      for (let I = 0, b = w.length; I < b; ++I) {
        let M = w[I], R = M.start, V = M.count;
        for (let L = R, z = R + V; L < z; L += 3) C(e.getX(L + 0)), C(e.getX(L + 1)), C(e.getX(L + 2));
      }
    }
    computeVertexNormals() {
      let e = this.index, t = this.getAttribute("position");
      if (t !== void 0) {
        let i = this.getAttribute("normal");
        if (i === void 0) i = new Gt(new Float32Array(t.count * 3), 3), this.setAttribute("normal", i);
        else for (let f = 0, p = i.count; f < p; f++) i.setXYZ(f, 0, 0, 0);
        let s = new D(), r = new D(), a = new D(), o = new D(), l = new D(), c = new D(), h = new D(), u = new D();
        if (e) for (let f = 0, p = e.count; f < p; f += 3) {
          let g = e.getX(f + 0), _ = e.getX(f + 1), m = e.getX(f + 2);
          s.fromBufferAttribute(t, g), r.fromBufferAttribute(t, _), a.fromBufferAttribute(t, m), h.subVectors(a, r), u.subVectors(s, r), h.cross(u), o.fromBufferAttribute(i, g), l.fromBufferAttribute(i, _), c.fromBufferAttribute(i, m), o.add(h), l.add(h), c.add(h), i.setXYZ(g, o.x, o.y, o.z), i.setXYZ(_, l.x, l.y, l.z), i.setXYZ(m, c.x, c.y, c.z);
        }
        else for (let f = 0, p = t.count; f < p; f += 3) s.fromBufferAttribute(t, f + 0), r.fromBufferAttribute(t, f + 1), a.fromBufferAttribute(t, f + 2), h.subVectors(a, r), u.subVectors(s, r), h.cross(u), i.setXYZ(f + 0, h.x, h.y, h.z), i.setXYZ(f + 1, h.x, h.y, h.z), i.setXYZ(f + 2, h.x, h.y, h.z);
        this.normalizeNormals(), i.needsUpdate = true;
      }
    }
    normalizeNormals() {
      let e = this.attributes.normal;
      for (let t = 0, i = e.count; t < i; t++) Zt.fromBufferAttribute(e, t), Zt.normalize(), e.setXYZ(t, Zt.x, Zt.y, Zt.z);
    }
    toNonIndexed() {
      function e(o, l) {
        let c = o.array, h = o.itemSize, u = o.normalized, f = new c.constructor(l.length * h), p = 0, g = 0;
        for (let _ = 0, m = l.length; _ < m; _++) {
          o.isInterleavedBufferAttribute ? p = l[_] * o.data.stride + o.offset : p = l[_] * h;
          for (let d = 0; d < h; d++) f[g++] = c[p++];
        }
        return new Gt(f, h, u);
      }
      if (this.index === null) return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."), this;
      let t = new n(), i = this.index.array, s = this.attributes;
      for (let o in s) {
        let l = s[o], c = e(l, i);
        t.setAttribute(o, c);
      }
      let r = this.morphAttributes;
      for (let o in r) {
        let l = [], c = r[o];
        for (let h = 0, u = c.length; h < u; h++) {
          let f = c[h], p = e(f, i);
          l.push(p);
        }
        t.morphAttributes[o] = l;
      }
      t.morphTargetsRelative = this.morphTargetsRelative;
      let a = this.groups;
      for (let o = 0, l = a.length; o < l; o++) {
        let c = a[o];
        t.addGroup(c.start, c.count, c.materialIndex);
      }
      return t;
    }
    toJSON() {
      let e = { metadata: { version: 4.6, type: "BufferGeometry", generator: "BufferGeometry.toJSON" } };
      if (e.uuid = this.uuid, e.type = this.type, this.name !== "" && (e.name = this.name), Object.keys(this.userData).length > 0 && (e.userData = this.userData), this.parameters !== void 0) {
        let l = this.parameters;
        for (let c in l) l[c] !== void 0 && (e[c] = l[c]);
        return e;
      }
      e.data = { attributes: {} };
      let t = this.index;
      t !== null && (e.data.index = { type: t.array.constructor.name, array: Array.prototype.slice.call(t.array) });
      let i = this.attributes;
      for (let l in i) {
        let c = i[l];
        e.data.attributes[l] = c.toJSON(e.data);
      }
      let s = {}, r = false;
      for (let l in this.morphAttributes) {
        let c = this.morphAttributes[l], h = [];
        for (let u = 0, f = c.length; u < f; u++) {
          let p = c[u];
          h.push(p.toJSON(e.data));
        }
        h.length > 0 && (s[l] = h, r = true);
      }
      r && (e.data.morphAttributes = s, e.data.morphTargetsRelative = this.morphTargetsRelative);
      let a = this.groups;
      a.length > 0 && (e.data.groups = JSON.parse(JSON.stringify(a)));
      let o = this.boundingSphere;
      return o !== null && (e.data.boundingSphere = { center: o.center.toArray(), radius: o.radius }), e;
    }
    clone() {
      return new this.constructor().copy(this);
    }
    copy(e) {
      this.index = null, this.attributes = {}, this.morphAttributes = {}, this.groups = [], this.boundingBox = null, this.boundingSphere = null;
      let t = {};
      this.name = e.name;
      let i = e.index;
      i !== null && this.setIndex(i.clone(t));
      let s = e.attributes;
      for (let c in s) {
        let h = s[c];
        this.setAttribute(c, h.clone(t));
      }
      let r = e.morphAttributes;
      for (let c in r) {
        let h = [], u = r[c];
        for (let f = 0, p = u.length; f < p; f++) h.push(u[f].clone(t));
        this.morphAttributes[c] = h;
      }
      this.morphTargetsRelative = e.morphTargetsRelative;
      let a = e.groups;
      for (let c = 0, h = a.length; c < h; c++) {
        let u = a[c];
        this.addGroup(u.start, u.count, u.materialIndex);
      }
      let o = e.boundingBox;
      o !== null && (this.boundingBox = o.clone());
      let l = e.boundingSphere;
      return l !== null && (this.boundingSphere = l.clone()), this.drawRange.start = e.drawRange.start, this.drawRange.count = e.drawRange.count, this.userData = e.userData, this;
    }
    dispose() {
      this.dispatchEvent({ type: "dispose" });
    }
  }, Xu = new yt(), vs = new pa(), xo = new Rs(), Yu = new D(), yo = new D(), vo = new D(), Mo = new D(), ih = new D(), So = new D(), qu = new D(), bo = new D(), $t = class extends Kt {
    constructor(e = new hn(), t = new ji()) {
      super(), this.isMesh = true, this.type = "Mesh", this.geometry = e, this.material = t, this.morphTargetDictionary = void 0, this.morphTargetInfluences = void 0, this.updateMorphTargets();
    }
    copy(e, t) {
      return super.copy(e, t), e.morphTargetInfluences !== void 0 && (this.morphTargetInfluences = e.morphTargetInfluences.slice()), e.morphTargetDictionary !== void 0 && (this.morphTargetDictionary = Object.assign({}, e.morphTargetDictionary)), this.material = Array.isArray(e.material) ? e.material.slice() : e.material, this.geometry = e.geometry, this;
    }
    updateMorphTargets() {
      let t = this.geometry.morphAttributes, i = Object.keys(t);
      if (i.length > 0) {
        let s = t[i[0]];
        if (s !== void 0) {
          this.morphTargetInfluences = [], this.morphTargetDictionary = {};
          for (let r = 0, a = s.length; r < a; r++) {
            let o = s[r].name || String(r);
            this.morphTargetInfluences.push(0), this.morphTargetDictionary[o] = r;
          }
        }
      }
    }
    getVertexPosition(e, t) {
      let i = this.geometry, s = i.attributes.position, r = i.morphAttributes.position, a = i.morphTargetsRelative;
      t.fromBufferAttribute(s, e);
      let o = this.morphTargetInfluences;
      if (r && o) {
        So.set(0, 0, 0);
        for (let l = 0, c = r.length; l < c; l++) {
          let h = o[l], u = r[l];
          h !== 0 && (ih.fromBufferAttribute(u, e), a ? So.addScaledVector(ih, h) : So.addScaledVector(ih.sub(t), h));
        }
        t.add(So);
      }
      return t;
    }
    raycast(e, t) {
      let i = this.geometry, s = this.material, r = this.matrixWorld;
      s !== void 0 && (i.boundingSphere === null && i.computeBoundingSphere(), xo.copy(i.boundingSphere), xo.applyMatrix4(r), vs.copy(e.ray).recast(e.near), !(xo.containsPoint(vs.origin) === false && (vs.intersectSphere(xo, Yu) === null || vs.origin.distanceToSquared(Yu) > (e.far - e.near) ** 2)) && (Xu.copy(r).invert(), vs.copy(e.ray).applyMatrix4(Xu), !(i.boundingBox !== null && vs.intersectsBox(i.boundingBox) === false) && this._computeIntersections(e, t, vs)));
    }
    _computeIntersections(e, t, i) {
      let s, r = this.geometry, a = this.material, o = r.index, l = r.attributes.position, c = r.attributes.uv, h = r.attributes.uv1, u = r.attributes.normal, f = r.groups, p = r.drawRange;
      if (o !== null) if (Array.isArray(a)) for (let g = 0, _ = f.length; g < _; g++) {
        let m = f[g], d = a[m.materialIndex], w = Math.max(m.start, p.start), v = Math.min(o.count, Math.min(m.start + m.count, p.start + p.count));
        for (let x = w, A = v; x < A; x += 3) {
          let T = o.getX(x), C = o.getX(x + 1), I = o.getX(x + 2);
          s = wo(this, d, e, i, c, h, u, T, C, I), s && (s.faceIndex = Math.floor(x / 3), s.face.materialIndex = m.materialIndex, t.push(s));
        }
      }
      else {
        let g = Math.max(0, p.start), _ = Math.min(o.count, p.start + p.count);
        for (let m = g, d = _; m < d; m += 3) {
          let w = o.getX(m), v = o.getX(m + 1), x = o.getX(m + 2);
          s = wo(this, a, e, i, c, h, u, w, v, x), s && (s.faceIndex = Math.floor(m / 3), t.push(s));
        }
      }
      else if (l !== void 0) if (Array.isArray(a)) for (let g = 0, _ = f.length; g < _; g++) {
        let m = f[g], d = a[m.materialIndex], w = Math.max(m.start, p.start), v = Math.min(l.count, Math.min(m.start + m.count, p.start + p.count));
        for (let x = w, A = v; x < A; x += 3) {
          let T = x, C = x + 1, I = x + 2;
          s = wo(this, d, e, i, c, h, u, T, C, I), s && (s.faceIndex = Math.floor(x / 3), s.face.materialIndex = m.materialIndex, t.push(s));
        }
      }
      else {
        let g = Math.max(0, p.start), _ = Math.min(l.count, p.start + p.count);
        for (let m = g, d = _; m < d; m += 3) {
          let w = m, v = m + 1, x = m + 2;
          s = wo(this, a, e, i, c, h, u, w, v, x), s && (s.faceIndex = Math.floor(m / 3), t.push(s));
        }
      }
    }
  };
  function $p(n, e, t, i, s, r, a, o) {
    let l;
    if (e.side === tn ? l = i.intersectTriangle(a, r, s, true, o) : l = i.intersectTriangle(s, r, a, e.side === Ci, o), l === null) return null;
    bo.copy(o), bo.applyMatrix4(n.matrixWorld);
    let c = t.ray.origin.distanceTo(bo);
    return c < t.near || c > t.far ? null : { distance: c, point: bo.clone(), object: n };
  }
  function wo(n, e, t, i, s, r, a, o, l, c) {
    n.getVertexPosition(o, yo), n.getVertexPosition(l, vo), n.getVertexPosition(c, Mo);
    let h = $p(n, e, t, i, yo, vo, Mo, qu);
    if (h) {
      let u = new D();
      Ti.getBarycoord(qu, yo, vo, Mo, u), s && (h.uv = Ti.getInterpolatedAttribute(s, o, l, c, u, new Ne())), r && (h.uv1 = Ti.getInterpolatedAttribute(r, o, l, c, u, new Ne())), a && (h.normal = Ti.getInterpolatedAttribute(a, o, l, c, u, new D()), h.normal.dot(i.direction) > 0 && h.normal.multiplyScalar(-1));
      let f = { a: o, b: l, c, normal: new D(), materialIndex: 0 };
      Ti.getNormal(yo, vo, Mo, f.normal), h.face = f, h.barycoord = u;
    }
    return h;
  }
  var ti = class n extends hn {
    constructor(e = 1, t = 1, i = 1, s = 1, r = 1, a = 1) {
      super(), this.type = "BoxGeometry", this.parameters = { width: e, height: t, depth: i, widthSegments: s, heightSegments: r, depthSegments: a };
      let o = this;
      s = Math.floor(s), r = Math.floor(r), a = Math.floor(a);
      let l = [], c = [], h = [], u = [], f = 0, p = 0;
      g("z", "y", "x", -1, -1, i, t, e, a, r, 0), g("z", "y", "x", 1, -1, i, t, -e, a, r, 1), g("x", "z", "y", 1, 1, e, i, t, s, a, 2), g("x", "z", "y", 1, -1, e, i, -t, s, a, 3), g("x", "y", "z", 1, -1, e, t, i, s, r, 4), g("x", "y", "z", -1, -1, e, t, -i, s, r, 5), this.setIndex(l), this.setAttribute("position", new Ft(c, 3)), this.setAttribute("normal", new Ft(h, 3)), this.setAttribute("uv", new Ft(u, 2));
      function g(_, m, d, w, v, x, A, T, C, I, b) {
        let M = x / C, R = A / I, V = x / 2, L = A / 2, z = T / 2, X = C + 1, k = I + 1, j = 0, W = 0, se = new D();
        for (let re = 0; re < k; re++) {
          let ae = re * R - L;
          for (let Se = 0; Se < X; Se++) {
            let Be = Se * M - V;
            se[_] = Be * w, se[m] = ae * v, se[d] = z, c.push(se.x, se.y, se.z), se[_] = 0, se[m] = 0, se[d] = T > 0 ? 1 : -1, h.push(se.x, se.y, se.z), u.push(Se / C), u.push(1 - re / I), j += 1;
          }
        }
        for (let re = 0; re < I; re++) for (let ae = 0; ae < C; ae++) {
          let Se = f + ae + X * re, Be = f + ae + X * (re + 1), q = f + (ae + 1) + X * (re + 1), ee = f + (ae + 1) + X * re;
          l.push(Se, Be, ee), l.push(Be, q, ee), W += 6;
        }
        o.addGroup(p, W, b), p += W, f += j;
      }
    }
    copy(e) {
      return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
    }
    static fromJSON(e) {
      return new n(e.width, e.height, e.depth, e.widthSegments, e.heightSegments, e.depthSegments);
    }
  };
  function Bs(n) {
    let e = {};
    for (let t in n) {
      e[t] = {};
      for (let i in n[t]) {
        let s = n[t][i];
        s && (s.isColor || s.isMatrix3 || s.isMatrix4 || s.isVector2 || s.isVector3 || s.isVector4 || s.isTexture || s.isQuaternion) ? s.isRenderTargetTexture ? (console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."), e[t][i] = null) : e[t][i] = s.clone() : Array.isArray(s) ? e[t][i] = s.slice() : e[t][i] = s;
      }
    }
    return e;
  }
  function un(n) {
    let e = {};
    for (let t = 0; t < n.length; t++) {
      let i = Bs(n[t]);
      for (let s in i) e[s] = i[s];
    }
    return e;
  }
  function jp(n) {
    let e = [];
    for (let t = 0; t < n.length; t++) e.push(n[t].clone());
    return e;
  }
  function Uh(n) {
    let e = n.getRenderTarget();
    return e === null ? n.outputColorSpace : e.isXRRenderTarget === true ? e.texture.colorSpace : st.workingColorSpace;
  }
  var $f = { clone: Bs, merge: un }, Qp = `void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`, em = `void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`, Tn = class extends qn {
    constructor(e) {
      super(), this.isShaderMaterial = true, this.type = "ShaderMaterial", this.defines = {}, this.uniforms = {}, this.uniformsGroups = [], this.vertexShader = Qp, this.fragmentShader = em, this.linewidth = 1, this.wireframe = false, this.wireframeLinewidth = 1, this.fog = false, this.lights = false, this.clipping = false, this.forceSinglePass = true, this.extensions = { clipCullDistance: false, multiDraw: false }, this.defaultAttributeValues = { color: [1, 1, 1], uv: [0, 0], uv1: [0, 0] }, this.index0AttributeName = void 0, this.uniformsNeedUpdate = false, this.glslVersion = null, e !== void 0 && this.setValues(e);
    }
    copy(e) {
      return super.copy(e), this.fragmentShader = e.fragmentShader, this.vertexShader = e.vertexShader, this.uniforms = Bs(e.uniforms), this.uniformsGroups = jp(e.uniformsGroups), this.defines = Object.assign({}, e.defines), this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.fog = e.fog, this.lights = e.lights, this.clipping = e.clipping, this.extensions = Object.assign({}, e.extensions), this.glslVersion = e.glslVersion, this;
    }
    toJSON(e) {
      let t = super.toJSON(e);
      t.glslVersion = this.glslVersion, t.uniforms = {};
      for (let s in this.uniforms) {
        let a = this.uniforms[s].value;
        a && a.isTexture ? t.uniforms[s] = { type: "t", value: a.toJSON(e).uuid } : a && a.isColor ? t.uniforms[s] = { type: "c", value: a.getHex() } : a && a.isVector2 ? t.uniforms[s] = { type: "v2", value: a.toArray() } : a && a.isVector3 ? t.uniforms[s] = { type: "v3", value: a.toArray() } : a && a.isVector4 ? t.uniforms[s] = { type: "v4", value: a.toArray() } : a && a.isMatrix3 ? t.uniforms[s] = { type: "m3", value: a.toArray() } : a && a.isMatrix4 ? t.uniforms[s] = { type: "m4", value: a.toArray() } : t.uniforms[s] = { value: a };
      }
      Object.keys(this.defines).length > 0 && (t.defines = this.defines), t.vertexShader = this.vertexShader, t.fragmentShader = this.fragmentShader, t.lights = this.lights, t.clipping = this.clipping;
      let i = {};
      for (let s in this.extensions) this.extensions[s] === true && (i[s] = true);
      return Object.keys(i).length > 0 && (t.extensions = i), t;
    }
  }, xa = class extends Kt {
    constructor() {
      super(), this.isCamera = true, this.type = "Camera", this.matrixWorldInverse = new yt(), this.projectionMatrix = new yt(), this.projectionMatrixInverse = new yt(), this.coordinateSystem = Qn;
    }
    copy(e, t) {
      return super.copy(e, t), this.matrixWorldInverse.copy(e.matrixWorldInverse), this.projectionMatrix.copy(e.projectionMatrix), this.projectionMatrixInverse.copy(e.projectionMatrixInverse), this.coordinateSystem = e.coordinateSystem, this;
    }
    getWorldDirection(e) {
      return super.getWorldDirection(e).negate();
    }
    updateMatrixWorld(e) {
      super.updateMatrixWorld(e), this.matrixWorldInverse.copy(this.matrixWorld).invert();
    }
    updateWorldMatrix(e, t) {
      super.updateWorldMatrix(e, t), this.matrixWorldInverse.copy(this.matrixWorld).invert();
    }
    clone() {
      return new this.constructor().copy(this);
    }
  }, qi = new D(), Zu = new Ne(), Ju = new Ne(), Jt = class extends xa {
    constructor(e = 50, t = 1, i = 0.1, s = 2e3) {
      super(), this.isPerspectiveCamera = true, this.type = "PerspectiveCamera", this.fov = e, this.zoom = 1, this.near = i, this.far = s, this.focus = 10, this.aspect = t, this.view = null, this.filmGauge = 35, this.filmOffset = 0, this.updateProjectionMatrix();
    }
    copy(e, t) {
      return super.copy(e, t), this.fov = e.fov, this.zoom = e.zoom, this.near = e.near, this.far = e.far, this.focus = e.focus, this.aspect = e.aspect, this.view = e.view === null ? null : Object.assign({}, e.view), this.filmGauge = e.filmGauge, this.filmOffset = e.filmOffset, this;
    }
    setFocalLength(e) {
      let t = 0.5 * this.getFilmHeight() / e;
      this.fov = Bo * 2 * Math.atan(t), this.updateProjectionMatrix();
    }
    getFocalLength() {
      let e = Math.tan(Oc * 0.5 * this.fov);
      return 0.5 * this.getFilmHeight() / e;
    }
    getEffectiveFOV() {
      return Bo * 2 * Math.atan(Math.tan(Oc * 0.5 * this.fov) / this.zoom);
    }
    getFilmWidth() {
      return this.filmGauge * Math.min(this.aspect, 1);
    }
    getFilmHeight() {
      return this.filmGauge / Math.max(this.aspect, 1);
    }
    getViewBounds(e, t, i) {
      qi.set(-1, -1, 0.5).applyMatrix4(this.projectionMatrixInverse), t.set(qi.x, qi.y).multiplyScalar(-e / qi.z), qi.set(1, 1, 0.5).applyMatrix4(this.projectionMatrixInverse), i.set(qi.x, qi.y).multiplyScalar(-e / qi.z);
    }
    getViewSize(e, t) {
      return this.getViewBounds(e, Zu, Ju), t.subVectors(Ju, Zu);
    }
    setViewOffset(e, t, i, s, r, a) {
      this.aspect = e / t, this.view === null && (this.view = { enabled: true, fullWidth: 1, fullHeight: 1, offsetX: 0, offsetY: 0, width: 1, height: 1 }), this.view.enabled = true, this.view.fullWidth = e, this.view.fullHeight = t, this.view.offsetX = i, this.view.offsetY = s, this.view.width = r, this.view.height = a, this.updateProjectionMatrix();
    }
    clearViewOffset() {
      this.view !== null && (this.view.enabled = false), this.updateProjectionMatrix();
    }
    updateProjectionMatrix() {
      let e = this.near, t = e * Math.tan(Oc * 0.5 * this.fov) / this.zoom, i = 2 * t, s = this.aspect * i, r = -0.5 * s, a = this.view;
      if (this.view !== null && this.view.enabled) {
        let l = a.fullWidth, c = a.fullHeight;
        r += a.offsetX * s / l, t -= a.offsetY * i / c, s *= a.width / l, i *= a.height / c;
      }
      let o = this.filmOffset;
      o !== 0 && (r += e * o / this.getFilmWidth()), this.projectionMatrix.makePerspective(r, r + s, t, t - i, e, this.far, this.coordinateSystem), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
    }
    toJSON(e) {
      let t = super.toJSON(e);
      return t.object.fov = this.fov, t.object.zoom = this.zoom, t.object.near = this.near, t.object.far = this.far, t.object.focus = this.focus, t.object.aspect = this.aspect, this.view !== null && (t.object.view = Object.assign({}, this.view)), t.object.filmGauge = this.filmGauge, t.object.filmOffset = this.filmOffset, t;
    }
  }, dr = -90, pr = 1, Go = class extends Kt {
    constructor(e, t, i) {
      super(), this.type = "CubeCamera", this.renderTarget = i, this.coordinateSystem = null, this.activeMipmapLevel = 0;
      let s = new Jt(dr, pr, e, t);
      s.layers = this.layers, this.add(s);
      let r = new Jt(dr, pr, e, t);
      r.layers = this.layers, this.add(r);
      let a = new Jt(dr, pr, e, t);
      a.layers = this.layers, this.add(a);
      let o = new Jt(dr, pr, e, t);
      o.layers = this.layers, this.add(o);
      let l = new Jt(dr, pr, e, t);
      l.layers = this.layers, this.add(l);
      let c = new Jt(dr, pr, e, t);
      c.layers = this.layers, this.add(c);
    }
    updateCoordinateSystem() {
      let e = this.coordinateSystem, t = this.children.concat(), [i, s, r, a, o, l] = t;
      for (let c of t) this.remove(c);
      if (e === Qn) i.up.set(0, 1, 0), i.lookAt(1, 0, 0), s.up.set(0, 1, 0), s.lookAt(-1, 0, 0), r.up.set(0, 0, -1), r.lookAt(0, 1, 0), a.up.set(0, 0, 1), a.lookAt(0, -1, 0), o.up.set(0, 1, 0), o.lookAt(0, 0, 1), l.up.set(0, 1, 0), l.lookAt(0, 0, -1);
      else if (e === ua) i.up.set(0, -1, 0), i.lookAt(-1, 0, 0), s.up.set(0, -1, 0), s.lookAt(1, 0, 0), r.up.set(0, 0, 1), r.lookAt(0, 1, 0), a.up.set(0, 0, -1), a.lookAt(0, -1, 0), o.up.set(0, -1, 0), o.lookAt(0, 0, 1), l.up.set(0, -1, 0), l.lookAt(0, 0, -1);
      else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: " + e);
      for (let c of t) this.add(c), c.updateMatrixWorld();
    }
    update(e, t) {
      this.parent === null && this.updateMatrixWorld();
      let { renderTarget: i, activeMipmapLevel: s } = this;
      this.coordinateSystem !== e.coordinateSystem && (this.coordinateSystem = e.coordinateSystem, this.updateCoordinateSystem());
      let [r, a, o, l, c, h] = this.children, u = e.getRenderTarget(), f = e.getActiveCubeFace(), p = e.getActiveMipmapLevel(), g = e.xr.enabled;
      e.xr.enabled = false;
      let _ = i.texture.generateMipmaps;
      i.texture.generateMipmaps = false, e.setRenderTarget(i, 0, s), e.render(t, r), e.setRenderTarget(i, 1, s), e.render(t, a), e.setRenderTarget(i, 2, s), e.render(t, o), e.setRenderTarget(i, 3, s), e.render(t, l), e.setRenderTarget(i, 4, s), e.render(t, c), i.texture.generateMipmaps = _, e.setRenderTarget(i, 5, s), e.render(t, h), e.setRenderTarget(u, f, p), e.xr.enabled = g, i.texture.needsPMREMUpdate = true;
    }
  }, ya = class extends en {
    constructor(e, t, i, s, r, a, o, l, c, h) {
      e = e !== void 0 ? e : [], t = t !== void 0 ? t : Ns, super(e, t, i, s, r, a, o, l, c, h), this.isCubeTexture = true, this.flipY = false;
    }
    get images() {
      return this.image;
    }
    set images(e) {
      this.image = e;
    }
  }, Ho = class extends ei {
    constructor(e = 1, t = {}) {
      super(e, e, t), this.isWebGLCubeRenderTarget = true;
      let i = { width: e, height: e, depth: 1 }, s = [i, i, i, i, i, i];
      this.texture = new ya(s, t.mapping, t.wrapS, t.wrapT, t.magFilter, t.minFilter, t.format, t.type, t.anisotropy, t.colorSpace), this.texture.isRenderTargetTexture = true, this.texture.generateMipmaps = t.generateMipmaps !== void 0 ? t.generateMipmaps : false, this.texture.minFilter = t.minFilter !== void 0 ? t.minFilter : Yn;
    }
    fromEquirectangularTexture(e, t) {
      this.texture.type = t.type, this.texture.colorSpace = t.colorSpace, this.texture.generateMipmaps = t.generateMipmaps, this.texture.minFilter = t.minFilter, this.texture.magFilter = t.magFilter;
      let i = { uniforms: { tEquirect: { value: null } }, vertexShader: `

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`, fragmentShader: `

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			` }, s = new ti(5, 5, 5), r = new Tn({ name: "CubemapFromEquirect", uniforms: Bs(i.uniforms), vertexShader: i.vertexShader, fragmentShader: i.fragmentShader, side: tn, blending: Pi });
      r.uniforms.tEquirect.value = t;
      let a = new $t(s, r), o = t.minFilter;
      return t.minFilter === is && (t.minFilter = Yn), new Go(1, 10, this).update(e, a), t.minFilter = o, a.geometry.dispose(), a.material.dispose(), this;
    }
    clear(e, t, i, s) {
      let r = e.getRenderTarget();
      for (let a = 0; a < 6; a++) e.setRenderTarget(this, a), e.clear(t, i, s);
      e.setRenderTarget(r);
    }
  }, Ei = class extends Kt {
    constructor() {
      super(), this.isGroup = true, this.type = "Group";
    }
  }, tm = { type: "move" }, Mr = class {
    constructor() {
      this._targetRay = null, this._grip = null, this._hand = null;
    }
    getHandSpace() {
      return this._hand === null && (this._hand = new Ei(), this._hand.matrixAutoUpdate = false, this._hand.visible = false, this._hand.joints = {}, this._hand.inputState = { pinching: false }), this._hand;
    }
    getTargetRaySpace() {
      return this._targetRay === null && (this._targetRay = new Ei(), this._targetRay.matrixAutoUpdate = false, this._targetRay.visible = false, this._targetRay.hasLinearVelocity = false, this._targetRay.linearVelocity = new D(), this._targetRay.hasAngularVelocity = false, this._targetRay.angularVelocity = new D()), this._targetRay;
    }
    getGripSpace() {
      return this._grip === null && (this._grip = new Ei(), this._grip.matrixAutoUpdate = false, this._grip.visible = false, this._grip.hasLinearVelocity = false, this._grip.linearVelocity = new D(), this._grip.hasAngularVelocity = false, this._grip.angularVelocity = new D()), this._grip;
    }
    dispatchEvent(e) {
      return this._targetRay !== null && this._targetRay.dispatchEvent(e), this._grip !== null && this._grip.dispatchEvent(e), this._hand !== null && this._hand.dispatchEvent(e), this;
    }
    connect(e) {
      if (e && e.hand) {
        let t = this._hand;
        if (t) for (let i of e.hand.values()) this._getHandJoint(t, i);
      }
      return this.dispatchEvent({ type: "connected", data: e }), this;
    }
    disconnect(e) {
      return this.dispatchEvent({ type: "disconnected", data: e }), this._targetRay !== null && (this._targetRay.visible = false), this._grip !== null && (this._grip.visible = false), this._hand !== null && (this._hand.visible = false), this;
    }
    update(e, t, i) {
      let s = null, r = null, a = null, o = this._targetRay, l = this._grip, c = this._hand;
      if (e && t.session.visibilityState !== "visible-blurred") {
        if (c && e.hand) {
          a = true;
          for (let _ of e.hand.values()) {
            let m = t.getJointPose(_, i), d = this._getHandJoint(c, _);
            m !== null && (d.matrix.fromArray(m.transform.matrix), d.matrix.decompose(d.position, d.rotation, d.scale), d.matrixWorldNeedsUpdate = true, d.jointRadius = m.radius), d.visible = m !== null;
          }
          let h = c.joints["index-finger-tip"], u = c.joints["thumb-tip"], f = h.position.distanceTo(u.position), p = 0.02, g = 5e-3;
          c.inputState.pinching && f > p + g ? (c.inputState.pinching = false, this.dispatchEvent({ type: "pinchend", handedness: e.handedness, target: this })) : !c.inputState.pinching && f <= p - g && (c.inputState.pinching = true, this.dispatchEvent({ type: "pinchstart", handedness: e.handedness, target: this }));
        } else l !== null && e.gripSpace && (r = t.getPose(e.gripSpace, i), r !== null && (l.matrix.fromArray(r.transform.matrix), l.matrix.decompose(l.position, l.rotation, l.scale), l.matrixWorldNeedsUpdate = true, r.linearVelocity ? (l.hasLinearVelocity = true, l.linearVelocity.copy(r.linearVelocity)) : l.hasLinearVelocity = false, r.angularVelocity ? (l.hasAngularVelocity = true, l.angularVelocity.copy(r.angularVelocity)) : l.hasAngularVelocity = false));
        o !== null && (s = t.getPose(e.targetRaySpace, i), s === null && r !== null && (s = r), s !== null && (o.matrix.fromArray(s.transform.matrix), o.matrix.decompose(o.position, o.rotation, o.scale), o.matrixWorldNeedsUpdate = true, s.linearVelocity ? (o.hasLinearVelocity = true, o.linearVelocity.copy(s.linearVelocity)) : o.hasLinearVelocity = false, s.angularVelocity ? (o.hasAngularVelocity = true, o.angularVelocity.copy(s.angularVelocity)) : o.hasAngularVelocity = false, this.dispatchEvent(tm)));
      }
      return o !== null && (o.visible = s !== null), l !== null && (l.visible = r !== null), c !== null && (c.visible = a !== null), this;
    }
    _getHandJoint(e, t) {
      if (e.joints[t.jointName] === void 0) {
        let i = new Ei();
        i.matrixAutoUpdate = false, i.visible = false, e.joints[t.jointName] = i, e.add(i);
      }
      return e.joints[t.jointName];
    }
  }, va = class n {
    constructor(e, t = 25e-5) {
      this.isFogExp2 = true, this.name = "", this.color = new ke(e), this.density = t;
    }
    clone() {
      return new n(this.color, this.density);
    }
    toJSON() {
      return { type: "FogExp2", name: this.name, color: this.color.getHex(), density: this.density };
    }
  };
  var Sr = class extends Kt {
    constructor() {
      super(), this.isScene = true, this.type = "Scene", this.background = null, this.environment = null, this.fog = null, this.backgroundBlurriness = 0, this.backgroundIntensity = 1, this.backgroundRotation = new Dn(), this.environmentIntensity = 1, this.environmentRotation = new Dn(), this.overrideMaterial = null, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
    }
    copy(e, t) {
      return super.copy(e, t), e.background !== null && (this.background = e.background.clone()), e.environment !== null && (this.environment = e.environment.clone()), e.fog !== null && (this.fog = e.fog.clone()), this.backgroundBlurriness = e.backgroundBlurriness, this.backgroundIntensity = e.backgroundIntensity, this.backgroundRotation.copy(e.backgroundRotation), this.environmentIntensity = e.environmentIntensity, this.environmentRotation.copy(e.environmentRotation), e.overrideMaterial !== null && (this.overrideMaterial = e.overrideMaterial.clone()), this.matrixAutoUpdate = e.matrixAutoUpdate, this;
    }
    toJSON(e) {
      let t = super.toJSON(e);
      return this.fog !== null && (t.object.fog = this.fog.toJSON()), this.backgroundBlurriness > 0 && (t.object.backgroundBlurriness = this.backgroundBlurriness), this.backgroundIntensity !== 1 && (t.object.backgroundIntensity = this.backgroundIntensity), t.object.backgroundRotation = this.backgroundRotation.toArray(), this.environmentIntensity !== 1 && (t.object.environmentIntensity = this.environmentIntensity), t.object.environmentRotation = this.environmentRotation.toArray(), t;
    }
  }, Wo = class {
    constructor(e, t) {
      this.isInterleavedBuffer = true, this.array = e, this.stride = t, this.count = e !== void 0 ? e.length / t : 0, this.usage = Oo, this.updateRanges = [], this.version = 0, this.uuid = Ji();
    }
    onUploadCallback() {
    }
    set needsUpdate(e) {
      e === true && this.version++;
    }
    setUsage(e) {
      return this.usage = e, this;
    }
    addUpdateRange(e, t) {
      this.updateRanges.push({ start: e, count: t });
    }
    clearUpdateRanges() {
      this.updateRanges.length = 0;
    }
    copy(e) {
      return this.array = new e.array.constructor(e.array), this.count = e.count, this.stride = e.stride, this.usage = e.usage, this;
    }
    copyAt(e, t, i) {
      e *= this.stride, i *= t.stride;
      for (let s = 0, r = this.stride; s < r; s++) this.array[e + s] = t.array[i + s];
      return this;
    }
    set(e, t = 0) {
      return this.array.set(e, t), this;
    }
    clone(e) {
      e.arrayBuffers === void 0 && (e.arrayBuffers = {}), this.array.buffer._uuid === void 0 && (this.array.buffer._uuid = Ji()), e.arrayBuffers[this.array.buffer._uuid] === void 0 && (e.arrayBuffers[this.array.buffer._uuid] = this.array.slice(0).buffer);
      let t = new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]), i = new this.constructor(t, this.stride);
      return i.setUsage(this.usage), i;
    }
    onUpload(e) {
      return this.onUploadCallback = e, this;
    }
    toJSON(e) {
      return e.arrayBuffers === void 0 && (e.arrayBuffers = {}), this.array.buffer._uuid === void 0 && (this.array.buffer._uuid = Ji()), e.arrayBuffers[this.array.buffer._uuid] === void 0 && (e.arrayBuffers[this.array.buffer._uuid] = Array.from(new Uint32Array(this.array.buffer))), { uuid: this.uuid, buffer: this.array.buffer._uuid, type: this.array.constructor.name, stride: this.stride };
    }
  }, mn = new D(), Ma = class n {
    constructor(e, t, i, s = false) {
      this.isInterleavedBufferAttribute = true, this.name = "", this.data = e, this.itemSize = t, this.offset = i, this.normalized = s;
    }
    get count() {
      return this.data.count;
    }
    get array() {
      return this.data.array;
    }
    set needsUpdate(e) {
      this.data.needsUpdate = e;
    }
    applyMatrix4(e) {
      for (let t = 0, i = this.data.count; t < i; t++) mn.fromBufferAttribute(this, t), mn.applyMatrix4(e), this.setXYZ(t, mn.x, mn.y, mn.z);
      return this;
    }
    applyNormalMatrix(e) {
      for (let t = 0, i = this.count; t < i; t++) mn.fromBufferAttribute(this, t), mn.applyNormalMatrix(e), this.setXYZ(t, mn.x, mn.y, mn.z);
      return this;
    }
    transformDirection(e) {
      for (let t = 0, i = this.count; t < i; t++) mn.fromBufferAttribute(this, t), mn.transformDirection(e), this.setXYZ(t, mn.x, mn.y, mn.z);
      return this;
    }
    getComponent(e, t) {
      let i = this.array[e * this.data.stride + this.offset + t];
      return this.normalized && (i = jn(i, this.array)), i;
    }
    setComponent(e, t, i) {
      return this.normalized && (i = _t(i, this.array)), this.data.array[e * this.data.stride + this.offset + t] = i, this;
    }
    setX(e, t) {
      return this.normalized && (t = _t(t, this.array)), this.data.array[e * this.data.stride + this.offset] = t, this;
    }
    setY(e, t) {
      return this.normalized && (t = _t(t, this.array)), this.data.array[e * this.data.stride + this.offset + 1] = t, this;
    }
    setZ(e, t) {
      return this.normalized && (t = _t(t, this.array)), this.data.array[e * this.data.stride + this.offset + 2] = t, this;
    }
    setW(e, t) {
      return this.normalized && (t = _t(t, this.array)), this.data.array[e * this.data.stride + this.offset + 3] = t, this;
    }
    getX(e) {
      let t = this.data.array[e * this.data.stride + this.offset];
      return this.normalized && (t = jn(t, this.array)), t;
    }
    getY(e) {
      let t = this.data.array[e * this.data.stride + this.offset + 1];
      return this.normalized && (t = jn(t, this.array)), t;
    }
    getZ(e) {
      let t = this.data.array[e * this.data.stride + this.offset + 2];
      return this.normalized && (t = jn(t, this.array)), t;
    }
    getW(e) {
      let t = this.data.array[e * this.data.stride + this.offset + 3];
      return this.normalized && (t = jn(t, this.array)), t;
    }
    setXY(e, t, i) {
      return e = e * this.data.stride + this.offset, this.normalized && (t = _t(t, this.array), i = _t(i, this.array)), this.data.array[e + 0] = t, this.data.array[e + 1] = i, this;
    }
    setXYZ(e, t, i, s) {
      return e = e * this.data.stride + this.offset, this.normalized && (t = _t(t, this.array), i = _t(i, this.array), s = _t(s, this.array)), this.data.array[e + 0] = t, this.data.array[e + 1] = i, this.data.array[e + 2] = s, this;
    }
    setXYZW(e, t, i, s, r) {
      return e = e * this.data.stride + this.offset, this.normalized && (t = _t(t, this.array), i = _t(i, this.array), s = _t(s, this.array), r = _t(r, this.array)), this.data.array[e + 0] = t, this.data.array[e + 1] = i, this.data.array[e + 2] = s, this.data.array[e + 3] = r, this;
    }
    clone(e) {
      if (e === void 0) {
        console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");
        let t = [];
        for (let i = 0; i < this.count; i++) {
          let s = i * this.data.stride + this.offset;
          for (let r = 0; r < this.itemSize; r++) t.push(this.data.array[s + r]);
        }
        return new Gt(new this.array.constructor(t), this.itemSize, this.normalized);
      } else return e.interleavedBuffers === void 0 && (e.interleavedBuffers = {}), e.interleavedBuffers[this.data.uuid] === void 0 && (e.interleavedBuffers[this.data.uuid] = this.data.clone(e)), new n(e.interleavedBuffers[this.data.uuid], this.itemSize, this.offset, this.normalized);
    }
    toJSON(e) {
      if (e === void 0) {
        console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");
        let t = [];
        for (let i = 0; i < this.count; i++) {
          let s = i * this.data.stride + this.offset;
          for (let r = 0; r < this.itemSize; r++) t.push(this.data.array[s + r]);
        }
        return { itemSize: this.itemSize, type: this.array.constructor.name, array: t, normalized: this.normalized };
      } else return e.interleavedBuffers === void 0 && (e.interleavedBuffers = {}), e.interleavedBuffers[this.data.uuid] === void 0 && (e.interleavedBuffers[this.data.uuid] = this.data.toJSON(e)), { isInterleavedBufferAttribute: true, itemSize: this.itemSize, data: this.data.uuid, offset: this.offset, normalized: this.normalized };
    }
  }, Qi = class extends qn {
    constructor(e) {
      super(), this.isSpriteMaterial = true, this.type = "SpriteMaterial", this.color = new ke(16777215), this.map = null, this.alphaMap = null, this.rotation = 0, this.sizeAttenuation = true, this.transparent = true, this.fog = true, this.setValues(e);
    }
    copy(e) {
      return super.copy(e), this.color.copy(e.color), this.map = e.map, this.alphaMap = e.alphaMap, this.rotation = e.rotation, this.sizeAttenuation = e.sizeAttenuation, this.fog = e.fog, this;
    }
  }, mr, sa = new D(), gr = new D(), _r = new D(), xr = new Ne(), ra = new Ne(), jf = new yt(), To = new D(), aa = new D(), Eo = new D(), Ku = new Ne(), sh = new Ne(), $u = new Ne(), Is = class extends Kt {
    constructor(e = new Qi()) {
      if (super(), this.isSprite = true, this.type = "Sprite", mr === void 0) {
        mr = new hn();
        let t = new Float32Array([-0.5, -0.5, 0, 0, 0, 0.5, -0.5, 0, 1, 0, 0.5, 0.5, 0, 1, 1, -0.5, 0.5, 0, 0, 1]), i = new Wo(t, 5);
        mr.setIndex([0, 1, 2, 0, 2, 3]), mr.setAttribute("position", new Ma(i, 3, 0, false)), mr.setAttribute("uv", new Ma(i, 2, 3, false));
      }
      this.geometry = mr, this.material = e, this.center = new Ne(0.5, 0.5);
    }
    raycast(e, t) {
      e.camera === null && console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'), gr.setFromMatrixScale(this.matrixWorld), jf.copy(e.camera.matrixWorld), this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse, this.matrixWorld), _r.setFromMatrixPosition(this.modelViewMatrix), e.camera.isPerspectiveCamera && this.material.sizeAttenuation === false && gr.multiplyScalar(-_r.z);
      let i = this.material.rotation, s, r;
      i !== 0 && (r = Math.cos(i), s = Math.sin(i));
      let a = this.center;
      Ao(To.set(-0.5, -0.5, 0), _r, a, gr, s, r), Ao(aa.set(0.5, -0.5, 0), _r, a, gr, s, r), Ao(Eo.set(0.5, 0.5, 0), _r, a, gr, s, r), Ku.set(0, 0), sh.set(1, 0), $u.set(1, 1);
      let o = e.ray.intersectTriangle(To, aa, Eo, false, sa);
      if (o === null && (Ao(aa.set(-0.5, 0.5, 0), _r, a, gr, s, r), sh.set(0, 1), o = e.ray.intersectTriangle(To, Eo, aa, false, sa), o === null)) return;
      let l = e.ray.origin.distanceTo(sa);
      l < e.near || l > e.far || t.push({ distance: l, point: sa.clone(), uv: Ti.getInterpolation(sa, To, aa, Eo, Ku, sh, $u, new Ne()), face: null, object: this });
    }
    copy(e, t) {
      return super.copy(e, t), e.center !== void 0 && this.center.copy(e.center), this.material = e.material, this;
    }
  };
  function Ao(n, e, t, i, s, r) {
    xr.subVectors(n, t).addScalar(0.5).multiply(i), s !== void 0 ? (ra.x = r * xr.x - s * xr.y, ra.y = s * xr.x + r * xr.y) : ra.copy(xr), n.copy(e), n.x += ra.x, n.y += ra.y, n.applyMatrix4(jf);
  }
  var rh = new D(), nm = new D(), im = new Oe(), $n = class {
    constructor(e = new D(1, 0, 0), t = 0) {
      this.isPlane = true, this.normal = e, this.constant = t;
    }
    set(e, t) {
      return this.normal.copy(e), this.constant = t, this;
    }
    setComponents(e, t, i, s) {
      return this.normal.set(e, t, i), this.constant = s, this;
    }
    setFromNormalAndCoplanarPoint(e, t) {
      return this.normal.copy(e), this.constant = -t.dot(this.normal), this;
    }
    setFromCoplanarPoints(e, t, i) {
      let s = rh.subVectors(i, t).cross(nm.subVectors(e, t)).normalize();
      return this.setFromNormalAndCoplanarPoint(s, e), this;
    }
    copy(e) {
      return this.normal.copy(e.normal), this.constant = e.constant, this;
    }
    normalize() {
      let e = 1 / this.normal.length();
      return this.normal.multiplyScalar(e), this.constant *= e, this;
    }
    negate() {
      return this.constant *= -1, this.normal.negate(), this;
    }
    distanceToPoint(e) {
      return this.normal.dot(e) + this.constant;
    }
    distanceToSphere(e) {
      return this.distanceToPoint(e.center) - e.radius;
    }
    projectPoint(e, t) {
      return t.copy(e).addScaledVector(this.normal, -this.distanceToPoint(e));
    }
    intersectLine(e, t) {
      let i = e.delta(rh), s = this.normal.dot(i);
      if (s === 0) return this.distanceToPoint(e.start) === 0 ? t.copy(e.start) : null;
      let r = -(e.start.dot(this.normal) + this.constant) / s;
      return r < 0 || r > 1 ? null : t.copy(e.start).addScaledVector(i, r);
    }
    intersectsLine(e) {
      let t = this.distanceToPoint(e.start), i = this.distanceToPoint(e.end);
      return t < 0 && i > 0 || i < 0 && t > 0;
    }
    intersectsBox(e) {
      return e.intersectsPlane(this);
    }
    intersectsSphere(e) {
      return e.intersectsPlane(this);
    }
    coplanarPoint(e) {
      return e.copy(this.normal).multiplyScalar(-this.constant);
    }
    applyMatrix4(e, t) {
      let i = t || im.getNormalMatrix(e), s = this.coplanarPoint(rh).applyMatrix4(e), r = this.normal.applyMatrix3(i).normalize();
      return this.constant = -s.dot(r), this;
    }
    translate(e) {
      return this.constant -= e.dot(this.normal), this;
    }
    equals(e) {
      return e.normal.equals(this.normal) && e.constant === this.constant;
    }
    clone() {
      return new this.constructor().copy(this);
    }
  }, Ms = new Rs(), Co = new D(), br = class {
    constructor(e = new $n(), t = new $n(), i = new $n(), s = new $n(), r = new $n(), a = new $n()) {
      this.planes = [e, t, i, s, r, a];
    }
    set(e, t, i, s, r, a) {
      let o = this.planes;
      return o[0].copy(e), o[1].copy(t), o[2].copy(i), o[3].copy(s), o[4].copy(r), o[5].copy(a), this;
    }
    copy(e) {
      let t = this.planes;
      for (let i = 0; i < 6; i++) t[i].copy(e.planes[i]);
      return this;
    }
    setFromProjectionMatrix(e, t = Qn) {
      let i = this.planes, s = e.elements, r = s[0], a = s[1], o = s[2], l = s[3], c = s[4], h = s[5], u = s[6], f = s[7], p = s[8], g = s[9], _ = s[10], m = s[11], d = s[12], w = s[13], v = s[14], x = s[15];
      if (i[0].setComponents(l - r, f - c, m - p, x - d).normalize(), i[1].setComponents(l + r, f + c, m + p, x + d).normalize(), i[2].setComponents(l + a, f + h, m + g, x + w).normalize(), i[3].setComponents(l - a, f - h, m - g, x - w).normalize(), i[4].setComponents(l - o, f - u, m - _, x - v).normalize(), t === Qn) i[5].setComponents(l + o, f + u, m + _, x + v).normalize();
      else if (t === ua) i[5].setComponents(o, u, _, v).normalize();
      else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: " + t);
      return this;
    }
    intersectsObject(e) {
      if (e.boundingSphere !== void 0) e.boundingSphere === null && e.computeBoundingSphere(), Ms.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);
      else {
        let t = e.geometry;
        t.boundingSphere === null && t.computeBoundingSphere(), Ms.copy(t.boundingSphere).applyMatrix4(e.matrixWorld);
      }
      return this.intersectsSphere(Ms);
    }
    intersectsSprite(e) {
      return Ms.center.set(0, 0, 0), Ms.radius = 0.7071067811865476, Ms.applyMatrix4(e.matrixWorld), this.intersectsSphere(Ms);
    }
    intersectsSphere(e) {
      let t = this.planes, i = e.center, s = -e.radius;
      for (let r = 0; r < 6; r++) if (t[r].distanceToPoint(i) < s) return false;
      return true;
    }
    intersectsBox(e) {
      let t = this.planes;
      for (let i = 0; i < 6; i++) {
        let s = t[i];
        if (Co.x = s.normal.x > 0 ? e.max.x : e.min.x, Co.y = s.normal.y > 0 ? e.max.y : e.min.y, Co.z = s.normal.z > 0 ? e.max.z : e.min.z, s.distanceToPoint(Co) < 0) return false;
      }
      return true;
    }
    containsPoint(e) {
      let t = this.planes;
      for (let i = 0; i < 6; i++) if (t[i].distanceToPoint(e) < 0) return false;
      return true;
    }
    clone() {
      return new this.constructor().copy(this);
    }
  };
  var wr = class extends qn {
    constructor(e) {
      super(), this.isLineBasicMaterial = true, this.type = "LineBasicMaterial", this.color = new ke(16777215), this.map = null, this.linewidth = 1, this.linecap = "round", this.linejoin = "round", this.fog = true, this.setValues(e);
    }
    copy(e) {
      return super.copy(e), this.color.copy(e.color), this.map = e.map, this.linewidth = e.linewidth, this.linecap = e.linecap, this.linejoin = e.linejoin, this.fog = e.fog, this;
    }
  }, Xo = new D(), Yo = new D(), ju = new yt(), oa = new pa(), Ro = new Rs(), ah = new D(), Qu = new D(), qo = class extends Kt {
    constructor(e = new hn(), t = new wr()) {
      super(), this.isLine = true, this.type = "Line", this.geometry = e, this.material = t, this.morphTargetDictionary = void 0, this.morphTargetInfluences = void 0, this.updateMorphTargets();
    }
    copy(e, t) {
      return super.copy(e, t), this.material = Array.isArray(e.material) ? e.material.slice() : e.material, this.geometry = e.geometry, this;
    }
    computeLineDistances() {
      let e = this.geometry;
      if (e.index === null) {
        let t = e.attributes.position, i = [0];
        for (let s = 1, r = t.count; s < r; s++) Xo.fromBufferAttribute(t, s - 1), Yo.fromBufferAttribute(t, s), i[s] = i[s - 1], i[s] += Xo.distanceTo(Yo);
        e.setAttribute("lineDistance", new Ft(i, 1));
      } else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");
      return this;
    }
    raycast(e, t) {
      let i = this.geometry, s = this.matrixWorld, r = e.params.Line.threshold, a = i.drawRange;
      if (i.boundingSphere === null && i.computeBoundingSphere(), Ro.copy(i.boundingSphere), Ro.applyMatrix4(s), Ro.radius += r, e.ray.intersectsSphere(Ro) === false) return;
      ju.copy(s).invert(), oa.copy(e.ray).applyMatrix4(ju);
      let o = r / ((this.scale.x + this.scale.y + this.scale.z) / 3), l = o * o, c = this.isLineSegments ? 2 : 1, h = i.index, f = i.attributes.position;
      if (h !== null) {
        let p = Math.max(0, a.start), g = Math.min(h.count, a.start + a.count);
        for (let _ = p, m = g - 1; _ < m; _ += c) {
          let d = h.getX(_), w = h.getX(_ + 1), v = Io(this, e, oa, l, d, w, _);
          v && t.push(v);
        }
        if (this.isLineLoop) {
          let _ = h.getX(g - 1), m = h.getX(p), d = Io(this, e, oa, l, _, m, g - 1);
          d && t.push(d);
        }
      } else {
        let p = Math.max(0, a.start), g = Math.min(f.count, a.start + a.count);
        for (let _ = p, m = g - 1; _ < m; _ += c) {
          let d = Io(this, e, oa, l, _, _ + 1, _);
          d && t.push(d);
        }
        if (this.isLineLoop) {
          let _ = Io(this, e, oa, l, g - 1, p, g - 1);
          _ && t.push(_);
        }
      }
    }
    updateMorphTargets() {
      let t = this.geometry.morphAttributes, i = Object.keys(t);
      if (i.length > 0) {
        let s = t[i[0]];
        if (s !== void 0) {
          this.morphTargetInfluences = [], this.morphTargetDictionary = {};
          for (let r = 0, a = s.length; r < a; r++) {
            let o = s[r].name || String(r);
            this.morphTargetInfluences.push(0), this.morphTargetDictionary[o] = r;
          }
        }
      }
    }
  };
  function Io(n, e, t, i, s, r, a) {
    let o = n.geometry.attributes.position;
    if (Xo.fromBufferAttribute(o, s), Yo.fromBufferAttribute(o, r), t.distanceSqToSegment(Xo, Yo, ah, Qu) > i) return;
    ah.applyMatrix4(n.matrixWorld);
    let c = e.ray.origin.distanceTo(ah);
    if (!(c < e.near || c > e.far)) return { distance: c, point: Qu.clone().applyMatrix4(n.matrixWorld), index: a, face: null, faceIndex: null, barycoord: null, object: n };
  }
  var ef = new D(), tf = new D(), Sa = class extends qo {
    constructor(e, t) {
      super(e, t), this.isLineSegments = true, this.type = "LineSegments";
    }
    computeLineDistances() {
      let e = this.geometry;
      if (e.index === null) {
        let t = e.attributes.position, i = [];
        for (let s = 0, r = t.count; s < r; s += 2) ef.fromBufferAttribute(t, s), tf.fromBufferAttribute(t, s + 1), i[s] = s === 0 ? 0 : i[s - 1], i[s + 1] = i[s] + ef.distanceTo(tf);
        e.setAttribute("lineDistance", new Ft(i, 1));
      } else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");
      return this;
    }
  };
  var Zn = class extends en {
    constructor(e, t, i, s, r, a, o, l, c) {
      super(e, t, i, s, r, a, o, l, c), this.isCanvasTexture = true, this.needsUpdate = true;
    }
  }, ba = class extends en {
    constructor(e, t, i, s, r, a, o, l, c, h = bs) {
      if (h !== bs && h !== As) throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");
      i === void 0 && h === bs && (i = ss), i === void 0 && h === As && (i = Os), super(null, s, r, a, o, l, h, i, c), this.isDepthTexture = true, this.image = { width: e, height: t }, this.magFilter = o !== void 0 ? o : Ln, this.minFilter = l !== void 0 ? l : Ln, this.flipY = false, this.generateMipmaps = false, this.compareFunction = null;
    }
    copy(e) {
      return super.copy(e), this.source = new vr(Object.assign({}, e.image)), this.compareFunction = e.compareFunction, this;
    }
    toJSON(e) {
      let t = super.toJSON(e);
      return this.compareFunction !== null && (t.compareFunction = this.compareFunction), t;
    }
  };
  var Tr = class n extends hn {
    constructor(e = 1, t = 1, i = 1, s = 32, r = 1, a = false, o = 0, l = Math.PI * 2) {
      super(), this.type = "CylinderGeometry", this.parameters = { radiusTop: e, radiusBottom: t, height: i, radialSegments: s, heightSegments: r, openEnded: a, thetaStart: o, thetaLength: l };
      let c = this;
      s = Math.floor(s), r = Math.floor(r);
      let h = [], u = [], f = [], p = [], g = 0, _ = [], m = i / 2, d = 0;
      w(), a === false && (e > 0 && v(true), t > 0 && v(false)), this.setIndex(h), this.setAttribute("position", new Ft(u, 3)), this.setAttribute("normal", new Ft(f, 3)), this.setAttribute("uv", new Ft(p, 2));
      function w() {
        let x = new D(), A = new D(), T = 0, C = (t - e) / i;
        for (let I = 0; I <= r; I++) {
          let b = [], M = I / r, R = M * (t - e) + e;
          for (let V = 0; V <= s; V++) {
            let L = V / s, z = L * l + o, X = Math.sin(z), k = Math.cos(z);
            A.x = R * X, A.y = -M * i + m, A.z = R * k, u.push(A.x, A.y, A.z), x.set(X, C, k).normalize(), f.push(x.x, x.y, x.z), p.push(L, 1 - M), b.push(g++);
          }
          _.push(b);
        }
        for (let I = 0; I < s; I++) for (let b = 0; b < r; b++) {
          let M = _[b][I], R = _[b + 1][I], V = _[b + 1][I + 1], L = _[b][I + 1];
          (e > 0 || b !== 0) && (h.push(M, R, L), T += 3), (t > 0 || b !== r - 1) && (h.push(R, V, L), T += 3);
        }
        c.addGroup(d, T, 0), d += T;
      }
      function v(x) {
        let A = g, T = new Ne(), C = new D(), I = 0, b = x === true ? e : t, M = x === true ? 1 : -1;
        for (let V = 1; V <= s; V++) u.push(0, m * M, 0), f.push(0, M, 0), p.push(0.5, 0.5), g++;
        let R = g;
        for (let V = 0; V <= s; V++) {
          let z = V / s * l + o, X = Math.cos(z), k = Math.sin(z);
          C.x = b * k, C.y = m * M, C.z = b * X, u.push(C.x, C.y, C.z), f.push(0, M, 0), T.x = X * 0.5 + 0.5, T.y = k * 0.5 * M + 0.5, p.push(T.x, T.y), g++;
        }
        for (let V = 0; V < s; V++) {
          let L = A + V, z = R + V;
          x === true ? h.push(z, z + 1, L) : h.push(z + 1, z, L), I += 3;
        }
        c.addGroup(d, I, x === true ? 1 : 2), d += I;
      }
    }
    copy(e) {
      return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
    }
    static fromJSON(e) {
      return new n(e.radiusTop, e.radiusBottom, e.height, e.radialSegments, e.heightSegments, e.openEnded, e.thetaStart, e.thetaLength);
    }
  };
  var es = class n extends hn {
    constructor(e = 1, t = 1, i = 1, s = 1) {
      super(), this.type = "PlaneGeometry", this.parameters = { width: e, height: t, widthSegments: i, heightSegments: s };
      let r = e / 2, a = t / 2, o = Math.floor(i), l = Math.floor(s), c = o + 1, h = l + 1, u = e / o, f = t / l, p = [], g = [], _ = [], m = [];
      for (let d = 0; d < h; d++) {
        let w = d * f - a;
        for (let v = 0; v < c; v++) {
          let x = v * u - r;
          g.push(x, -w, 0), _.push(0, 0, 1), m.push(v / o), m.push(1 - d / l);
        }
      }
      for (let d = 0; d < l; d++) for (let w = 0; w < o; w++) {
        let v = w + c * d, x = w + c * (d + 1), A = w + 1 + c * (d + 1), T = w + 1 + c * d;
        p.push(v, x, T), p.push(x, A, T);
      }
      this.setIndex(p), this.setAttribute("position", new Ft(g, 3)), this.setAttribute("normal", new Ft(_, 3)), this.setAttribute("uv", new Ft(m, 2));
    }
    copy(e) {
      return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
    }
    static fromJSON(e) {
      return new n(e.width, e.height, e.widthSegments, e.heightSegments);
    }
  };
  var Ps = class n extends hn {
    constructor(e = 1, t = 32, i = 16, s = 0, r = Math.PI * 2, a = 0, o = Math.PI) {
      super(), this.type = "SphereGeometry", this.parameters = { radius: e, widthSegments: t, heightSegments: i, phiStart: s, phiLength: r, thetaStart: a, thetaLength: o }, t = Math.max(3, Math.floor(t)), i = Math.max(2, Math.floor(i));
      let l = Math.min(a + o, Math.PI), c = 0, h = [], u = new D(), f = new D(), p = [], g = [], _ = [], m = [];
      for (let d = 0; d <= i; d++) {
        let w = [], v = d / i, x = 0;
        d === 0 && a === 0 ? x = 0.5 / t : d === i && l === Math.PI && (x = -0.5 / t);
        for (let A = 0; A <= t; A++) {
          let T = A / t;
          u.x = -e * Math.cos(s + T * r) * Math.sin(a + v * o), u.y = e * Math.cos(a + v * o), u.z = e * Math.sin(s + T * r) * Math.sin(a + v * o), g.push(u.x, u.y, u.z), f.copy(u).normalize(), _.push(f.x, f.y, f.z), m.push(T + x, 1 - v), w.push(c++);
        }
        h.push(w);
      }
      for (let d = 0; d < i; d++) for (let w = 0; w < t; w++) {
        let v = h[d][w + 1], x = h[d][w], A = h[d + 1][w], T = h[d + 1][w + 1];
        (d !== 0 || a > 0) && p.push(v, x, T), (d !== i - 1 || l < Math.PI) && p.push(x, A, T);
      }
      this.setIndex(p), this.setAttribute("position", new Ft(g, 3)), this.setAttribute("normal", new Ft(_, 3)), this.setAttribute("uv", new Ft(m, 2));
    }
    copy(e) {
      return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
    }
    static fromJSON(e) {
      return new n(e.radius, e.widthSegments, e.heightSegments, e.phiStart, e.phiLength, e.thetaStart, e.thetaLength);
    }
  };
  var Er = class n extends hn {
    constructor(e = 1, t = 0.4, i = 12, s = 48, r = Math.PI * 2) {
      super(), this.type = "TorusGeometry", this.parameters = { radius: e, tube: t, radialSegments: i, tubularSegments: s, arc: r }, i = Math.floor(i), s = Math.floor(s);
      let a = [], o = [], l = [], c = [], h = new D(), u = new D(), f = new D();
      for (let p = 0; p <= i; p++) for (let g = 0; g <= s; g++) {
        let _ = g / s * r, m = p / i * Math.PI * 2;
        u.x = (e + t * Math.cos(m)) * Math.cos(_), u.y = (e + t * Math.cos(m)) * Math.sin(_), u.z = t * Math.sin(m), o.push(u.x, u.y, u.z), h.x = e * Math.cos(_), h.y = e * Math.sin(_), f.subVectors(u, h).normalize(), l.push(f.x, f.y, f.z), c.push(g / s), c.push(p / i);
      }
      for (let p = 1; p <= i; p++) for (let g = 1; g <= s; g++) {
        let _ = (s + 1) * p + g - 1, m = (s + 1) * (p - 1) + g - 1, d = (s + 1) * (p - 1) + g, w = (s + 1) * p + g;
        a.push(_, m, w), a.push(m, d, w);
      }
      this.setIndex(a), this.setAttribute("position", new Ft(o, 3)), this.setAttribute("normal", new Ft(l, 3)), this.setAttribute("uv", new Ft(c, 2));
    }
    copy(e) {
      return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
    }
    static fromJSON(e) {
      return new n(e.radius, e.tube, e.radialSegments, e.tubularSegments, e.arc);
    }
  };
  var wa = class extends qn {
    constructor(e) {
      super(), this.isMeshStandardMaterial = true, this.type = "MeshStandardMaterial", this.defines = { STANDARD: "" }, this.color = new ke(16777215), this.roughness = 1, this.metalness = 0, this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.emissive = new ke(0), this.emissiveIntensity = 1, this.emissiveMap = null, this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, this.normalMapType = Kl, this.normalScale = new Ne(1, 1), this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.roughnessMap = null, this.metalnessMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new Dn(), this.envMapIntensity = 1, this.wireframe = false, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.flatShading = false, this.fog = true, this.setValues(e);
    }
    copy(e) {
      return super.copy(e), this.defines = { STANDARD: "" }, this.color.copy(e.color), this.roughness = e.roughness, this.metalness = e.metalness, this.map = e.map, this.lightMap = e.lightMap, this.lightMapIntensity = e.lightMapIntensity, this.aoMap = e.aoMap, this.aoMapIntensity = e.aoMapIntensity, this.emissive.copy(e.emissive), this.emissiveMap = e.emissiveMap, this.emissiveIntensity = e.emissiveIntensity, this.bumpMap = e.bumpMap, this.bumpScale = e.bumpScale, this.normalMap = e.normalMap, this.normalMapType = e.normalMapType, this.normalScale.copy(e.normalScale), this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this.roughnessMap = e.roughnessMap, this.metalnessMap = e.metalnessMap, this.alphaMap = e.alphaMap, this.envMap = e.envMap, this.envMapRotation.copy(e.envMapRotation), this.envMapIntensity = e.envMapIntensity, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.wireframeLinecap = e.wireframeLinecap, this.wireframeLinejoin = e.wireframeLinejoin, this.flatShading = e.flatShading, this.fog = e.fog, this;
    }
  };
  var Ta = class extends qn {
    constructor(e) {
      super(), this.isMeshLambertMaterial = true, this.type = "MeshLambertMaterial", this.color = new ke(16777215), this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.emissive = new ke(0), this.emissiveIntensity = 1, this.emissiveMap = null, this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, this.normalMapType = Kl, this.normalScale = new Ne(1, 1), this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new Dn(), this.combine = ml, this.reflectivity = 1, this.refractionRatio = 0.98, this.wireframe = false, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.flatShading = false, this.fog = true, this.setValues(e);
    }
    copy(e) {
      return super.copy(e), this.color.copy(e.color), this.map = e.map, this.lightMap = e.lightMap, this.lightMapIntensity = e.lightMapIntensity, this.aoMap = e.aoMap, this.aoMapIntensity = e.aoMapIntensity, this.emissive.copy(e.emissive), this.emissiveMap = e.emissiveMap, this.emissiveIntensity = e.emissiveIntensity, this.bumpMap = e.bumpMap, this.bumpScale = e.bumpScale, this.normalMap = e.normalMap, this.normalMapType = e.normalMapType, this.normalScale.copy(e.normalScale), this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this.specularMap = e.specularMap, this.alphaMap = e.alphaMap, this.envMap = e.envMap, this.envMapRotation.copy(e.envMapRotation), this.combine = e.combine, this.reflectivity = e.reflectivity, this.refractionRatio = e.refractionRatio, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.wireframeLinecap = e.wireframeLinecap, this.wireframeLinejoin = e.wireframeLinejoin, this.flatShading = e.flatShading, this.fog = e.fog, this;
    }
  }, Zo = class extends qn {
    constructor(e) {
      super(), this.isMeshDepthMaterial = true, this.type = "MeshDepthMaterial", this.depthPacking = Ff, this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.wireframe = false, this.wireframeLinewidth = 1, this.setValues(e);
    }
    copy(e) {
      return super.copy(e), this.depthPacking = e.depthPacking, this.map = e.map, this.alphaMap = e.alphaMap, this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this;
    }
  }, Jo = class extends qn {
    constructor(e) {
      super(), this.isMeshDistanceMaterial = true, this.type = "MeshDistanceMaterial", this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.setValues(e);
    }
    copy(e) {
      return super.copy(e), this.map = e.map, this.alphaMap = e.alphaMap, this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this;
    }
  };
  function Po(n, e, t) {
    return !n || !t && n.constructor === e ? n : typeof e.BYTES_PER_ELEMENT == "number" ? new e(n) : Array.prototype.slice.call(n);
  }
  function sm(n) {
    return ArrayBuffer.isView(n) && !(n instanceof DataView);
  }
  var Ls = class {
    constructor(e, t, i, s) {
      this.parameterPositions = e, this._cachedIndex = 0, this.resultBuffer = s !== void 0 ? s : new t.constructor(i), this.sampleValues = t, this.valueSize = i, this.settings = null, this.DefaultSettings_ = {};
    }
    evaluate(e) {
      let t = this.parameterPositions, i = this._cachedIndex, s = t[i], r = t[i - 1];
      n: {
        e: {
          let a;
          t: {
            i: if (!(e < s)) {
              for (let o = i + 2; ; ) {
                if (s === void 0) {
                  if (e < r) break i;
                  return i = t.length, this._cachedIndex = i, this.copySampleValue_(i - 1);
                }
                if (i === o) break;
                if (r = s, s = t[++i], e < s) break e;
              }
              a = t.length;
              break t;
            }
            if (!(e >= r)) {
              let o = t[1];
              e < o && (i = 2, r = o);
              for (let l = i - 2; ; ) {
                if (r === void 0) return this._cachedIndex = 0, this.copySampleValue_(0);
                if (i === l) break;
                if (s = r, r = t[--i - 1], e >= r) break e;
              }
              a = i, i = 0;
              break t;
            }
            break n;
          }
          for (; i < a; ) {
            let o = i + a >>> 1;
            e < t[o] ? a = o : i = o + 1;
          }
          if (s = t[i], r = t[i - 1], r === void 0) return this._cachedIndex = 0, this.copySampleValue_(0);
          if (s === void 0) return i = t.length, this._cachedIndex = i, this.copySampleValue_(i - 1);
        }
        this._cachedIndex = i, this.intervalChanged_(i, r, s);
      }
      return this.interpolate_(i, r, e, s);
    }
    getSettings_() {
      return this.settings || this.DefaultSettings_;
    }
    copySampleValue_(e) {
      let t = this.resultBuffer, i = this.sampleValues, s = this.valueSize, r = e * s;
      for (let a = 0; a !== s; ++a) t[a] = i[r + a];
      return t;
    }
    interpolate_() {
      throw new Error("call to abstract method");
    }
    intervalChanged_() {
    }
  }, Ko = class extends Ls {
    constructor(e, t, i, s) {
      super(e, t, i, s), this._weightPrev = -0, this._offsetPrev = -0, this._weightNext = -0, this._offsetNext = -0, this.DefaultSettings_ = { endingStart: ch, endingEnd: ch };
    }
    intervalChanged_(e, t, i) {
      let s = this.parameterPositions, r = e - 2, a = e + 1, o = s[r], l = s[a];
      if (o === void 0) switch (this.getSettings_().endingStart) {
        case hh:
          r = e, o = 2 * t - i;
          break;
        case uh:
          r = s.length - 2, o = t + s[r] - s[r + 1];
          break;
        default:
          r = e, o = i;
      }
      if (l === void 0) switch (this.getSettings_().endingEnd) {
        case hh:
          a = e, l = 2 * i - t;
          break;
        case uh:
          a = 1, l = i + s[1] - s[0];
          break;
        default:
          a = e - 1, l = t;
      }
      let c = (i - t) * 0.5, h = this.valueSize;
      this._weightPrev = c / (t - o), this._weightNext = c / (l - i), this._offsetPrev = r * h, this._offsetNext = a * h;
    }
    interpolate_(e, t, i, s) {
      let r = this.resultBuffer, a = this.sampleValues, o = this.valueSize, l = e * o, c = l - o, h = this._offsetPrev, u = this._offsetNext, f = this._weightPrev, p = this._weightNext, g = (i - t) / (s - t), _ = g * g, m = _ * g, d = -f * m + 2 * f * _ - f * g, w = (1 + f) * m + (-1.5 - 2 * f) * _ + (-0.5 + f) * g + 1, v = (-1 - p) * m + (1.5 + p) * _ + 0.5 * g, x = p * m - p * _;
      for (let A = 0; A !== o; ++A) r[A] = d * a[h + A] + w * a[c + A] + v * a[l + A] + x * a[u + A];
      return r;
    }
  }, $o = class extends Ls {
    constructor(e, t, i, s) {
      super(e, t, i, s);
    }
    interpolate_(e, t, i, s) {
      let r = this.resultBuffer, a = this.sampleValues, o = this.valueSize, l = e * o, c = l - o, h = (i - t) / (s - t), u = 1 - h;
      for (let f = 0; f !== o; ++f) r[f] = a[c + f] * u + a[l + f] * h;
      return r;
    }
  }, jo = class extends Ls {
    constructor(e, t, i, s) {
      super(e, t, i, s);
    }
    interpolate_(e) {
      return this.copySampleValue_(e - 1);
    }
  }, Un = class {
    constructor(e, t, i, s) {
      if (e === void 0) throw new Error("THREE.KeyframeTrack: track name is undefined");
      if (t === void 0 || t.length === 0) throw new Error("THREE.KeyframeTrack: no keyframes in track named " + e);
      this.name = e, this.times = Po(t, this.TimeBufferType), this.values = Po(i, this.ValueBufferType), this.setInterpolation(s || this.DefaultInterpolation);
    }
    static toJSON(e) {
      let t = e.constructor, i;
      if (t.toJSON !== this.toJSON) i = t.toJSON(e);
      else {
        i = { name: e.name, times: Po(e.times, Array), values: Po(e.values, Array) };
        let s = e.getInterpolation();
        s !== e.DefaultInterpolation && (i.interpolation = s);
      }
      return i.type = e.ValueTypeName, i;
    }
    InterpolantFactoryMethodDiscrete(e) {
      return new jo(this.times, this.values, this.getValueSize(), e);
    }
    InterpolantFactoryMethodLinear(e) {
      return new $o(this.times, this.values, this.getValueSize(), e);
    }
    InterpolantFactoryMethodSmooth(e) {
      return new Ko(this.times, this.values, this.getValueSize(), e);
    }
    setInterpolation(e) {
      let t;
      switch (e) {
        case ca:
          t = this.InterpolantFactoryMethodDiscrete;
          break;
        case Fo:
          t = this.InterpolantFactoryMethodLinear;
          break;
        case Lo:
          t = this.InterpolantFactoryMethodSmooth;
          break;
      }
      if (t === void 0) {
        let i = "unsupported interpolation for " + this.ValueTypeName + " keyframe track named " + this.name;
        if (this.createInterpolant === void 0) if (e !== this.DefaultInterpolation) this.setInterpolation(this.DefaultInterpolation);
        else throw new Error(i);
        return console.warn("THREE.KeyframeTrack:", i), this;
      }
      return this.createInterpolant = t, this;
    }
    getInterpolation() {
      switch (this.createInterpolant) {
        case this.InterpolantFactoryMethodDiscrete:
          return ca;
        case this.InterpolantFactoryMethodLinear:
          return Fo;
        case this.InterpolantFactoryMethodSmooth:
          return Lo;
      }
    }
    getValueSize() {
      return this.values.length / this.times.length;
    }
    shift(e) {
      if (e !== 0) {
        let t = this.times;
        for (let i = 0, s = t.length; i !== s; ++i) t[i] += e;
      }
      return this;
    }
    scale(e) {
      if (e !== 1) {
        let t = this.times;
        for (let i = 0, s = t.length; i !== s; ++i) t[i] *= e;
      }
      return this;
    }
    trim(e, t) {
      let i = this.times, s = i.length, r = 0, a = s - 1;
      for (; r !== s && i[r] < e; ) ++r;
      for (; a !== -1 && i[a] > t; ) --a;
      if (++a, r !== 0 || a !== s) {
        r >= a && (a = Math.max(a, 1), r = a - 1);
        let o = this.getValueSize();
        this.times = i.slice(r, a), this.values = this.values.slice(r * o, a * o);
      }
      return this;
    }
    validate() {
      let e = true, t = this.getValueSize();
      t - Math.floor(t) !== 0 && (console.error("THREE.KeyframeTrack: Invalid value size in track.", this), e = false);
      let i = this.times, s = this.values, r = i.length;
      r === 0 && (console.error("THREE.KeyframeTrack: Track is empty.", this), e = false);
      let a = null;
      for (let o = 0; o !== r; o++) {
        let l = i[o];
        if (typeof l == "number" && isNaN(l)) {
          console.error("THREE.KeyframeTrack: Time is not a valid number.", this, o, l), e = false;
          break;
        }
        if (a !== null && a > l) {
          console.error("THREE.KeyframeTrack: Out of order keys.", this, o, l, a), e = false;
          break;
        }
        a = l;
      }
      if (s !== void 0 && sm(s)) for (let o = 0, l = s.length; o !== l; ++o) {
        let c = s[o];
        if (isNaN(c)) {
          console.error("THREE.KeyframeTrack: Value is not a valid number.", this, o, c), e = false;
          break;
        }
      }
      return e;
    }
    optimize() {
      let e = this.times.slice(), t = this.values.slice(), i = this.getValueSize(), s = this.getInterpolation() === Lo, r = e.length - 1, a = 1;
      for (let o = 1; o < r; ++o) {
        let l = false, c = e[o], h = e[o + 1];
        if (c !== h && (o !== 1 || c !== e[0])) if (s) l = true;
        else {
          let u = o * i, f = u - i, p = u + i;
          for (let g = 0; g !== i; ++g) {
            let _ = t[u + g];
            if (_ !== t[f + g] || _ !== t[p + g]) {
              l = true;
              break;
            }
          }
        }
        if (l) {
          if (o !== a) {
            e[a] = e[o];
            let u = o * i, f = a * i;
            for (let p = 0; p !== i; ++p) t[f + p] = t[u + p];
          }
          ++a;
        }
      }
      if (r > 0) {
        e[a] = e[r];
        for (let o = r * i, l = a * i, c = 0; c !== i; ++c) t[l + c] = t[o + c];
        ++a;
      }
      return a !== e.length ? (this.times = e.slice(0, a), this.values = t.slice(0, a * i)) : (this.times = e, this.values = t), this;
    }
    clone() {
      let e = this.times.slice(), t = this.values.slice(), i = this.constructor, s = new i(this.name, e, t);
      return s.createInterpolant = this.createInterpolant, s;
    }
  };
  Un.prototype.TimeBufferType = Float32Array;
  Un.prototype.ValueBufferType = Float32Array;
  Un.prototype.DefaultInterpolation = Fo;
  var ts = class extends Un {
    constructor(e, t, i) {
      super(e, t, i);
    }
  };
  ts.prototype.ValueTypeName = "bool";
  ts.prototype.ValueBufferType = Array;
  ts.prototype.DefaultInterpolation = ca;
  ts.prototype.InterpolantFactoryMethodLinear = void 0;
  ts.prototype.InterpolantFactoryMethodSmooth = void 0;
  var Qo = class extends Un {
  };
  Qo.prototype.ValueTypeName = "color";
  var el = class extends Un {
  };
  el.prototype.ValueTypeName = "number";
  var tl = class extends Ls {
    constructor(e, t, i, s) {
      super(e, t, i, s);
    }
    interpolate_(e, t, i, s) {
      let r = this.resultBuffer, a = this.sampleValues, o = this.valueSize, l = (i - t) / (s - t), c = e * o;
      for (let h = c + o; c !== h; c += 4) Ii.slerpFlat(r, 0, a, c - o, a, c, l);
      return r;
    }
  }, Ea = class extends Un {
    InterpolantFactoryMethodLinear(e) {
      return new tl(this.times, this.values, this.getValueSize(), e);
    }
  };
  Ea.prototype.ValueTypeName = "quaternion";
  Ea.prototype.InterpolantFactoryMethodSmooth = void 0;
  var ns = class extends Un {
    constructor(e, t, i) {
      super(e, t, i);
    }
  };
  ns.prototype.ValueTypeName = "string";
  ns.prototype.ValueBufferType = Array;
  ns.prototype.DefaultInterpolation = ca;
  ns.prototype.InterpolantFactoryMethodLinear = void 0;
  ns.prototype.InterpolantFactoryMethodSmooth = void 0;
  var nl = class extends Un {
  };
  nl.prototype.ValueTypeName = "vector";
  var il = class {
    constructor(e, t, i) {
      let s = this, r = false, a = 0, o = 0, l, c = [];
      this.onStart = void 0, this.onLoad = e, this.onProgress = t, this.onError = i, this.itemStart = function(h) {
        o++, r === false && s.onStart !== void 0 && s.onStart(h, a, o), r = true;
      }, this.itemEnd = function(h) {
        a++, s.onProgress !== void 0 && s.onProgress(h, a, o), a === o && (r = false, s.onLoad !== void 0 && s.onLoad());
      }, this.itemError = function(h) {
        s.onError !== void 0 && s.onError(h);
      }, this.resolveURL = function(h) {
        return l ? l(h) : h;
      }, this.setURLModifier = function(h) {
        return l = h, this;
      }, this.addHandler = function(h, u) {
        return c.push(h, u), this;
      }, this.removeHandler = function(h) {
        let u = c.indexOf(h);
        return u !== -1 && c.splice(u, 2), this;
      }, this.getHandler = function(h) {
        for (let u = 0, f = c.length; u < f; u += 2) {
          let p = c[u], g = c[u + 1];
          if (p.global && (p.lastIndex = 0), p.test(h)) return g;
        }
        return null;
      };
    }
  }, Qf = new il(), sl = class {
    constructor(e) {
      this.manager = e !== void 0 ? e : Qf, this.crossOrigin = "anonymous", this.withCredentials = false, this.path = "", this.resourcePath = "", this.requestHeader = {};
    }
    load() {
    }
    loadAsync(e, t) {
      let i = this;
      return new Promise(function(s, r) {
        i.load(e, s, t, r);
      });
    }
    parse() {
    }
    setCrossOrigin(e) {
      return this.crossOrigin = e, this;
    }
    setWithCredentials(e) {
      return this.withCredentials = e, this;
    }
    setPath(e) {
      return this.path = e, this;
    }
    setResourcePath(e) {
      return this.resourcePath = e, this;
    }
    setRequestHeader(e) {
      return this.requestHeader = e, this;
    }
  };
  sl.DEFAULT_MATERIAL_NAME = "__DEFAULT";
  var Ar = class extends Kt {
    constructor(e, t = 1) {
      super(), this.isLight = true, this.type = "Light", this.color = new ke(e), this.intensity = t;
    }
    dispose() {
    }
    copy(e, t) {
      return super.copy(e, t), this.color.copy(e.color), this.intensity = e.intensity, this;
    }
    toJSON(e) {
      let t = super.toJSON(e);
      return t.object.color = this.color.getHex(), t.object.intensity = this.intensity, this.groundColor !== void 0 && (t.object.groundColor = this.groundColor.getHex()), this.distance !== void 0 && (t.object.distance = this.distance), this.angle !== void 0 && (t.object.angle = this.angle), this.decay !== void 0 && (t.object.decay = this.decay), this.penumbra !== void 0 && (t.object.penumbra = this.penumbra), this.shadow !== void 0 && (t.object.shadow = this.shadow.toJSON()), this.target !== void 0 && (t.object.target = this.target.uuid), t;
    }
  }, Cr = class extends Ar {
    constructor(e, t, i) {
      super(e, i), this.isHemisphereLight = true, this.type = "HemisphereLight", this.position.copy(Kt.DEFAULT_UP), this.updateMatrix(), this.groundColor = new ke(t);
    }
    copy(e, t) {
      return super.copy(e, t), this.groundColor.copy(e.groundColor), this;
    }
  }, oh = new yt(), nf = new D(), sf = new D(), rl = class {
    constructor(e) {
      this.camera = e, this.intensity = 1, this.bias = 0, this.normalBias = 0, this.radius = 1, this.blurSamples = 8, this.mapSize = new Ne(512, 512), this.map = null, this.mapPass = null, this.matrix = new yt(), this.autoUpdate = true, this.needsUpdate = false, this._frustum = new br(), this._frameExtents = new Ne(1, 1), this._viewportCount = 1, this._viewports = [new dt(0, 0, 1, 1)];
    }
    getViewportCount() {
      return this._viewportCount;
    }
    getFrustum() {
      return this._frustum;
    }
    updateMatrices(e) {
      let t = this.camera, i = this.matrix;
      nf.setFromMatrixPosition(e.matrixWorld), t.position.copy(nf), sf.setFromMatrixPosition(e.target.matrixWorld), t.lookAt(sf), t.updateMatrixWorld(), oh.multiplyMatrices(t.projectionMatrix, t.matrixWorldInverse), this._frustum.setFromProjectionMatrix(oh), i.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1), i.multiply(oh);
    }
    getViewport(e) {
      return this._viewports[e];
    }
    getFrameExtents() {
      return this._frameExtents;
    }
    dispose() {
      this.map && this.map.dispose(), this.mapPass && this.mapPass.dispose();
    }
    copy(e) {
      return this.camera = e.camera.clone(), this.intensity = e.intensity, this.bias = e.bias, this.radius = e.radius, this.mapSize.copy(e.mapSize), this;
    }
    clone() {
      return new this.constructor().copy(this);
    }
    toJSON() {
      let e = {};
      return this.intensity !== 1 && (e.intensity = this.intensity), this.bias !== 0 && (e.bias = this.bias), this.normalBias !== 0 && (e.normalBias = this.normalBias), this.radius !== 1 && (e.radius = this.radius), (this.mapSize.x !== 512 || this.mapSize.y !== 512) && (e.mapSize = this.mapSize.toArray()), e.camera = this.camera.toJSON(false).object, delete e.camera.matrix, e;
    }
  };
  var rf = new yt(), la = new D(), lh = new D(), dh = class extends rl {
    constructor() {
      super(new Jt(90, 1, 0.5, 500)), this.isPointLightShadow = true, this._frameExtents = new Ne(4, 2), this._viewportCount = 6, this._viewports = [new dt(2, 1, 1, 1), new dt(0, 1, 1, 1), new dt(3, 1, 1, 1), new dt(1, 1, 1, 1), new dt(3, 0, 1, 1), new dt(1, 0, 1, 1)], this._cubeDirections = [new D(1, 0, 0), new D(-1, 0, 0), new D(0, 0, 1), new D(0, 0, -1), new D(0, 1, 0), new D(0, -1, 0)], this._cubeUps = [new D(0, 1, 0), new D(0, 1, 0), new D(0, 1, 0), new D(0, 1, 0), new D(0, 0, 1), new D(0, 0, -1)];
    }
    updateMatrices(e, t = 0) {
      let i = this.camera, s = this.matrix, r = e.distance || i.far;
      r !== i.far && (i.far = r, i.updateProjectionMatrix()), la.setFromMatrixPosition(e.matrixWorld), i.position.copy(la), lh.copy(i.position), lh.add(this._cubeDirections[t]), i.up.copy(this._cubeUps[t]), i.lookAt(lh), i.updateMatrixWorld(), s.makeTranslation(-la.x, -la.y, -la.z), rf.multiplyMatrices(i.projectionMatrix, i.matrixWorldInverse), this._frustum.setFromProjectionMatrix(rf);
    }
  }, Aa = class extends Ar {
    constructor(e, t, i = 0, s = 2) {
      super(e, t), this.isPointLight = true, this.type = "PointLight", this.distance = i, this.decay = s, this.shadow = new dh();
    }
    get power() {
      return this.intensity * 4 * Math.PI;
    }
    set power(e) {
      this.intensity = e / (4 * Math.PI);
    }
    dispose() {
      this.shadow.dispose();
    }
    copy(e, t) {
      return super.copy(e, t), this.distance = e.distance, this.decay = e.decay, this.shadow = e.shadow.clone(), this;
    }
  }, Ca = class extends xa {
    constructor(e = -1, t = 1, i = 1, s = -1, r = 0.1, a = 2e3) {
      super(), this.isOrthographicCamera = true, this.type = "OrthographicCamera", this.zoom = 1, this.view = null, this.left = e, this.right = t, this.top = i, this.bottom = s, this.near = r, this.far = a, this.updateProjectionMatrix();
    }
    copy(e, t) {
      return super.copy(e, t), this.left = e.left, this.right = e.right, this.top = e.top, this.bottom = e.bottom, this.near = e.near, this.far = e.far, this.zoom = e.zoom, this.view = e.view === null ? null : Object.assign({}, e.view), this;
    }
    setViewOffset(e, t, i, s, r, a) {
      this.view === null && (this.view = { enabled: true, fullWidth: 1, fullHeight: 1, offsetX: 0, offsetY: 0, width: 1, height: 1 }), this.view.enabled = true, this.view.fullWidth = e, this.view.fullHeight = t, this.view.offsetX = i, this.view.offsetY = s, this.view.width = r, this.view.height = a, this.updateProjectionMatrix();
    }
    clearViewOffset() {
      this.view !== null && (this.view.enabled = false), this.updateProjectionMatrix();
    }
    updateProjectionMatrix() {
      let e = (this.right - this.left) / (2 * this.zoom), t = (this.top - this.bottom) / (2 * this.zoom), i = (this.right + this.left) / 2, s = (this.top + this.bottom) / 2, r = i - e, a = i + e, o = s + t, l = s - t;
      if (this.view !== null && this.view.enabled) {
        let c = (this.right - this.left) / this.view.fullWidth / this.zoom, h = (this.top - this.bottom) / this.view.fullHeight / this.zoom;
        r += c * this.view.offsetX, a = r + c * this.view.width, o -= h * this.view.offsetY, l = o - h * this.view.height;
      }
      this.projectionMatrix.makeOrthographic(r, a, o, l, this.near, this.far, this.coordinateSystem), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
    }
    toJSON(e) {
      let t = super.toJSON(e);
      return t.object.zoom = this.zoom, t.object.left = this.left, t.object.right = this.right, t.object.top = this.top, t.object.bottom = this.bottom, t.object.near = this.near, t.object.far = this.far, this.view !== null && (t.object.view = Object.assign({}, this.view)), t;
    }
  }, ph = class extends rl {
    constructor() {
      super(new Ca(-5, 5, 5, -5, 0.5, 500)), this.isDirectionalLightShadow = true;
    }
  }, Ds = class extends Ar {
    constructor(e, t) {
      super(e, t), this.isDirectionalLight = true, this.type = "DirectionalLight", this.position.copy(Kt.DEFAULT_UP), this.updateMatrix(), this.target = new Kt(), this.shadow = new ph();
    }
    dispose() {
      this.shadow.dispose();
    }
    copy(e) {
      return super.copy(e), this.target = e.target.clone(), this.shadow = e.shadow.clone(), this;
    }
  };
  var al = class extends Jt {
    constructor(e = []) {
      super(), this.isArrayCamera = true, this.cameras = e, this.index = 0;
    }
  };
  var Nh = "\\[\\]\\.:\\/", rm = new RegExp("[" + Nh + "]", "g"), Fh = "[^" + Nh + "]", am = "[^" + Nh.replace("\\.", "") + "]", om = /((?:WC+[\/:])*)/.source.replace("WC", Fh), lm = /(WCOD+)?/.source.replace("WCOD", am), cm = /(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC", Fh), hm = /\.(WC+)(?:\[(.+)\])?/.source.replace("WC", Fh), um = new RegExp("^" + om + lm + cm + hm + "$"), fm = ["material", "materials", "bones", "map"], mh = class {
    constructor(e, t, i) {
      let s = i || At.parseTrackName(t);
      this._targetGroup = e, this._bindings = e.subscribe_(t, s);
    }
    getValue(e, t) {
      this.bind();
      let i = this._targetGroup.nCachedObjects_, s = this._bindings[i];
      s !== void 0 && s.getValue(e, t);
    }
    setValue(e, t) {
      let i = this._bindings;
      for (let s = this._targetGroup.nCachedObjects_, r = i.length; s !== r; ++s) i[s].setValue(e, t);
    }
    bind() {
      let e = this._bindings;
      for (let t = this._targetGroup.nCachedObjects_, i = e.length; t !== i; ++t) e[t].bind();
    }
    unbind() {
      let e = this._bindings;
      for (let t = this._targetGroup.nCachedObjects_, i = e.length; t !== i; ++t) e[t].unbind();
    }
  }, At = class n {
    constructor(e, t, i) {
      this.path = t, this.parsedPath = i || n.parseTrackName(t), this.node = n.findNode(e, this.parsedPath.nodeName), this.rootNode = e, this.getValue = this._getValue_unbound, this.setValue = this._setValue_unbound;
    }
    static create(e, t, i) {
      return e && e.isAnimationObjectGroup ? new n.Composite(e, t, i) : new n(e, t, i);
    }
    static sanitizeNodeName(e) {
      return e.replace(/\s/g, "_").replace(rm, "");
    }
    static parseTrackName(e) {
      let t = um.exec(e);
      if (t === null) throw new Error("PropertyBinding: Cannot parse trackName: " + e);
      let i = { nodeName: t[2], objectName: t[3], objectIndex: t[4], propertyName: t[5], propertyIndex: t[6] }, s = i.nodeName && i.nodeName.lastIndexOf(".");
      if (s !== void 0 && s !== -1) {
        let r = i.nodeName.substring(s + 1);
        fm.indexOf(r) !== -1 && (i.nodeName = i.nodeName.substring(0, s), i.objectName = r);
      }
      if (i.propertyName === null || i.propertyName.length === 0) throw new Error("PropertyBinding: can not parse propertyName from trackName: " + e);
      return i;
    }
    static findNode(e, t) {
      if (t === void 0 || t === "" || t === "." || t === -1 || t === e.name || t === e.uuid) return e;
      if (e.skeleton) {
        let i = e.skeleton.getBoneByName(t);
        if (i !== void 0) return i;
      }
      if (e.children) {
        let i = function(r) {
          for (let a = 0; a < r.length; a++) {
            let o = r[a];
            if (o.name === t || o.uuid === t) return o;
            let l = i(o.children);
            if (l) return l;
          }
          return null;
        }, s = i(e.children);
        if (s) return s;
      }
      return null;
    }
    _getValue_unavailable() {
    }
    _setValue_unavailable() {
    }
    _getValue_direct(e, t) {
      e[t] = this.targetObject[this.propertyName];
    }
    _getValue_array(e, t) {
      let i = this.resolvedProperty;
      for (let s = 0, r = i.length; s !== r; ++s) e[t++] = i[s];
    }
    _getValue_arrayElement(e, t) {
      e[t] = this.resolvedProperty[this.propertyIndex];
    }
    _getValue_toArray(e, t) {
      this.resolvedProperty.toArray(e, t);
    }
    _setValue_direct(e, t) {
      this.targetObject[this.propertyName] = e[t];
    }
    _setValue_direct_setNeedsUpdate(e, t) {
      this.targetObject[this.propertyName] = e[t], this.targetObject.needsUpdate = true;
    }
    _setValue_direct_setMatrixWorldNeedsUpdate(e, t) {
      this.targetObject[this.propertyName] = e[t], this.targetObject.matrixWorldNeedsUpdate = true;
    }
    _setValue_array(e, t) {
      let i = this.resolvedProperty;
      for (let s = 0, r = i.length; s !== r; ++s) i[s] = e[t++];
    }
    _setValue_array_setNeedsUpdate(e, t) {
      let i = this.resolvedProperty;
      for (let s = 0, r = i.length; s !== r; ++s) i[s] = e[t++];
      this.targetObject.needsUpdate = true;
    }
    _setValue_array_setMatrixWorldNeedsUpdate(e, t) {
      let i = this.resolvedProperty;
      for (let s = 0, r = i.length; s !== r; ++s) i[s] = e[t++];
      this.targetObject.matrixWorldNeedsUpdate = true;
    }
    _setValue_arrayElement(e, t) {
      this.resolvedProperty[this.propertyIndex] = e[t];
    }
    _setValue_arrayElement_setNeedsUpdate(e, t) {
      this.resolvedProperty[this.propertyIndex] = e[t], this.targetObject.needsUpdate = true;
    }
    _setValue_arrayElement_setMatrixWorldNeedsUpdate(e, t) {
      this.resolvedProperty[this.propertyIndex] = e[t], this.targetObject.matrixWorldNeedsUpdate = true;
    }
    _setValue_fromArray(e, t) {
      this.resolvedProperty.fromArray(e, t);
    }
    _setValue_fromArray_setNeedsUpdate(e, t) {
      this.resolvedProperty.fromArray(e, t), this.targetObject.needsUpdate = true;
    }
    _setValue_fromArray_setMatrixWorldNeedsUpdate(e, t) {
      this.resolvedProperty.fromArray(e, t), this.targetObject.matrixWorldNeedsUpdate = true;
    }
    _getValue_unbound(e, t) {
      this.bind(), this.getValue(e, t);
    }
    _setValue_unbound(e, t) {
      this.bind(), this.setValue(e, t);
    }
    bind() {
      let e = this.node, t = this.parsedPath, i = t.objectName, s = t.propertyName, r = t.propertyIndex;
      if (e || (e = n.findNode(this.rootNode, t.nodeName), this.node = e), this.getValue = this._getValue_unavailable, this.setValue = this._setValue_unavailable, !e) {
        console.warn("THREE.PropertyBinding: No target node found for track: " + this.path + ".");
        return;
      }
      if (i) {
        let c = t.objectIndex;
        switch (i) {
          case "materials":
            if (!e.material) {
              console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.", this);
              return;
            }
            if (!e.material.materials) {
              console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.", this);
              return;
            }
            e = e.material.materials;
            break;
          case "bones":
            if (!e.skeleton) {
              console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.", this);
              return;
            }
            e = e.skeleton.bones;
            for (let h = 0; h < e.length; h++) if (e[h].name === c) {
              c = h;
              break;
            }
            break;
          case "map":
            if ("map" in e) {
              e = e.map;
              break;
            }
            if (!e.material) {
              console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.", this);
              return;
            }
            if (!e.material.map) {
              console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.", this);
              return;
            }
            e = e.material.map;
            break;
          default:
            if (e[i] === void 0) {
              console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.", this);
              return;
            }
            e = e[i];
        }
        if (c !== void 0) {
          if (e[c] === void 0) {
            console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.", this, e);
            return;
          }
          e = e[c];
        }
      }
      let a = e[s];
      if (a === void 0) {
        let c = t.nodeName;
        console.error("THREE.PropertyBinding: Trying to update property for track: " + c + "." + s + " but it wasn't found.", e);
        return;
      }
      let o = this.Versioning.None;
      this.targetObject = e, e.isMaterial === true ? o = this.Versioning.NeedsUpdate : e.isObject3D === true && (o = this.Versioning.MatrixWorldNeedsUpdate);
      let l = this.BindingType.Direct;
      if (r !== void 0) {
        if (s === "morphTargetInfluences") {
          if (!e.geometry) {
            console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.", this);
            return;
          }
          if (!e.geometry.morphAttributes) {
            console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.", this);
            return;
          }
          e.morphTargetDictionary[r] !== void 0 && (r = e.morphTargetDictionary[r]);
        }
        l = this.BindingType.ArrayElement, this.resolvedProperty = a, this.propertyIndex = r;
      } else a.fromArray !== void 0 && a.toArray !== void 0 ? (l = this.BindingType.HasFromToArray, this.resolvedProperty = a) : Array.isArray(a) ? (l = this.BindingType.EntireArray, this.resolvedProperty = a) : this.propertyName = s;
      this.getValue = this.GetterByBindingType[l], this.setValue = this.SetterByBindingTypeAndVersioning[l][o];
    }
    unbind() {
      this.node = null, this.getValue = this._getValue_unbound, this.setValue = this._setValue_unbound;
    }
  };
  At.Composite = mh;
  At.prototype.BindingType = { Direct: 0, EntireArray: 1, ArrayElement: 2, HasFromToArray: 3 };
  At.prototype.Versioning = { None: 0, NeedsUpdate: 1, MatrixWorldNeedsUpdate: 2 };
  At.prototype.GetterByBindingType = [At.prototype._getValue_direct, At.prototype._getValue_array, At.prototype._getValue_arrayElement, At.prototype._getValue_toArray];
  At.prototype.SetterByBindingTypeAndVersioning = [[At.prototype._setValue_direct, At.prototype._setValue_direct_setNeedsUpdate, At.prototype._setValue_direct_setMatrixWorldNeedsUpdate], [At.prototype._setValue_array, At.prototype._setValue_array_setNeedsUpdate, At.prototype._setValue_array_setMatrixWorldNeedsUpdate], [At.prototype._setValue_arrayElement, At.prototype._setValue_arrayElement_setNeedsUpdate, At.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate], [At.prototype._setValue_fromArray, At.prototype._setValue_fromArray_setNeedsUpdate, At.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];
  var Qy = new Float32Array(1);
  function Oh(n, e, t, i) {
    let s = dm(i);
    switch (t) {
      case wh:
        return n * e;
      case Eh:
        return n * e;
      case Ah:
        return n * e * 2;
      case Ch:
        return n * e / s.components * s.byteLength;
      case Ml:
        return n * e / s.components * s.byteLength;
      case Rh:
        return n * e * 2 / s.components * s.byteLength;
      case Sl:
        return n * e * 2 / s.components * s.byteLength;
      case Th:
        return n * e * 3 / s.components * s.byteLength;
      case Nn:
        return n * e * 4 / s.components * s.byteLength;
      case bl:
        return n * e * 4 / s.components * s.byteLength;
      case Pa:
      case La:
        return Math.floor((n + 3) / 4) * Math.floor((e + 3) / 4) * 8;
      case Da:
      case Ua:
        return Math.floor((n + 3) / 4) * Math.floor((e + 3) / 4) * 16;
      case Tl:
      case Al:
        return Math.max(n, 16) * Math.max(e, 8) / 4;
      case wl:
      case El:
        return Math.max(n, 8) * Math.max(e, 8) / 2;
      case Cl:
      case Rl:
        return Math.floor((n + 3) / 4) * Math.floor((e + 3) / 4) * 8;
      case Il:
        return Math.floor((n + 3) / 4) * Math.floor((e + 3) / 4) * 16;
      case Pl:
        return Math.floor((n + 3) / 4) * Math.floor((e + 3) / 4) * 16;
      case Ll:
        return Math.floor((n + 4) / 5) * Math.floor((e + 3) / 4) * 16;
      case Dl:
        return Math.floor((n + 4) / 5) * Math.floor((e + 4) / 5) * 16;
      case Ul:
        return Math.floor((n + 5) / 6) * Math.floor((e + 4) / 5) * 16;
      case Nl:
        return Math.floor((n + 5) / 6) * Math.floor((e + 5) / 6) * 16;
      case Fl:
        return Math.floor((n + 7) / 8) * Math.floor((e + 4) / 5) * 16;
      case Ol:
        return Math.floor((n + 7) / 8) * Math.floor((e + 5) / 6) * 16;
      case Bl:
        return Math.floor((n + 7) / 8) * Math.floor((e + 7) / 8) * 16;
      case zl:
        return Math.floor((n + 9) / 10) * Math.floor((e + 4) / 5) * 16;
      case kl:
        return Math.floor((n + 9) / 10) * Math.floor((e + 5) / 6) * 16;
      case Vl:
        return Math.floor((n + 9) / 10) * Math.floor((e + 7) / 8) * 16;
      case Gl:
        return Math.floor((n + 9) / 10) * Math.floor((e + 9) / 10) * 16;
      case Hl:
        return Math.floor((n + 11) / 12) * Math.floor((e + 9) / 10) * 16;
      case Wl:
        return Math.floor((n + 11) / 12) * Math.floor((e + 11) / 12) * 16;
      case Na:
      case Xl:
      case Yl:
        return Math.ceil(n / 4) * Math.ceil(e / 4) * 16;
      case Ih:
      case ql:
        return Math.ceil(n / 4) * Math.ceil(e / 4) * 8;
      case Zl:
      case Jl:
        return Math.ceil(n / 4) * Math.ceil(e / 4) * 16;
    }
    throw new Error(`Unable to determine texture byte length for ${t} format.`);
  }
  function dm(n) {
    switch (n) {
      case ii:
      case Mh:
        return { byteLength: 1, components: 1 };
      case Ir:
      case Sh:
      case Pr:
        return { byteLength: 2, components: 1 };
      case yl:
      case vl:
        return { byteLength: 2, components: 4 };
      case ss:
      case xl:
      case si:
        return { byteLength: 4, components: 1 };
      case bh:
        return { byteLength: 4, components: 3 };
    }
    throw new Error(`Unknown texture type ${n}.`);
  }
  typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register", { detail: { revision: "174" } }));
  typeof window < "u" && (window.__THREE__ ? console.warn("WARNING: Multiple instances of Three.js being imported.") : window.__THREE__ = "174");
  function bd() {
    let n = null, e = false, t = null, i = null;
    function s(r, a) {
      t(r, a), i = n.requestAnimationFrame(s);
    }
    return { start: function() {
      e !== true && t !== null && (i = n.requestAnimationFrame(s), e = true);
    }, stop: function() {
      n.cancelAnimationFrame(i), e = false;
    }, setAnimationLoop: function(r) {
      t = r;
    }, setContext: function(r) {
      n = r;
    } };
  }
  function mm(n) {
    let e = /* @__PURE__ */ new WeakMap();
    function t(o, l) {
      let c = o.array, h = o.usage, u = c.byteLength, f = n.createBuffer();
      n.bindBuffer(l, f), n.bufferData(l, c, h), o.onUploadCallback();
      let p;
      if (c instanceof Float32Array) p = n.FLOAT;
      else if (c instanceof Uint16Array) o.isFloat16BufferAttribute ? p = n.HALF_FLOAT : p = n.UNSIGNED_SHORT;
      else if (c instanceof Int16Array) p = n.SHORT;
      else if (c instanceof Uint32Array) p = n.UNSIGNED_INT;
      else if (c instanceof Int32Array) p = n.INT;
      else if (c instanceof Int8Array) p = n.BYTE;
      else if (c instanceof Uint8Array) p = n.UNSIGNED_BYTE;
      else if (c instanceof Uint8ClampedArray) p = n.UNSIGNED_BYTE;
      else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: " + c);
      return { buffer: f, type: p, bytesPerElement: c.BYTES_PER_ELEMENT, version: o.version, size: u };
    }
    function i(o, l, c) {
      let h = l.array, u = l.updateRanges;
      if (n.bindBuffer(c, o), u.length === 0) n.bufferSubData(c, 0, h);
      else {
        u.sort((p, g) => p.start - g.start);
        let f = 0;
        for (let p = 1; p < u.length; p++) {
          let g = u[f], _ = u[p];
          _.start <= g.start + g.count + 1 ? g.count = Math.max(g.count, _.start + _.count - g.start) : (++f, u[f] = _);
        }
        u.length = f + 1;
        for (let p = 0, g = u.length; p < g; p++) {
          let _ = u[p];
          n.bufferSubData(c, _.start * h.BYTES_PER_ELEMENT, h, _.start, _.count);
        }
        l.clearUpdateRanges();
      }
      l.onUploadCallback();
    }
    function s(o) {
      return o.isInterleavedBufferAttribute && (o = o.data), e.get(o);
    }
    function r(o) {
      o.isInterleavedBufferAttribute && (o = o.data);
      let l = e.get(o);
      l && (n.deleteBuffer(l.buffer), e.delete(o));
    }
    function a(o, l) {
      if (o.isInterleavedBufferAttribute && (o = o.data), o.isGLBufferAttribute) {
        let h = e.get(o);
        (!h || h.version < o.version) && e.set(o, { buffer: o.buffer, type: o.type, bytesPerElement: o.elementSize, version: o.version });
        return;
      }
      let c = e.get(o);
      if (c === void 0) e.set(o, t(o, l));
      else if (c.version < o.version) {
        if (c.size !== o.array.byteLength) throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");
        i(c.buffer, o, l), c.version = o.version;
      }
    }
    return { get: s, remove: r, update: a };
  }
  var gm = `#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`, _m = `#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`, xm = `#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`, ym = `#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`, vm = `#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`, Mm = `#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`, Sm = `#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`, bm = `#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`, wm = `#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`, Tm = `#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`, Em = `vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`, Am = `vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`, Cm = `float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`, Rm = `#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`, Im = `#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`, Pm = `#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`, Lm = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`, Dm = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`, Um = `#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`, Nm = `#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`, Fm = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`, Om = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`, Bm = `#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`, zm = `#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`, km = `#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`, Vm = `vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`, Gm = `#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`, Hm = `#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`, Wm = `#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`, Xm = `#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`, Ym = "gl_FragColor = linearToOutputTexel( gl_FragColor );", qm = `vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`, Zm = `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`, Jm = `#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`, Km = `#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`, $m = `#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`, jm = `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`, Qm = `#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`, e0 = `#ifdef USE_FOG
	varying float vFogDepth;
#endif`, t0 = `#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`, n0 = `#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`, i0 = `#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`, s0 = `#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`, r0 = `LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`, a0 = `varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`, o0 = `uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`, l0 = `#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`, c0 = `ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`, h0 = `varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`, u0 = `BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`, f0 = `varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`, d0 = `PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`, p0 = `struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`, m0 = `
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`, g0 = `#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`, _0 = `#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`, x0 = `#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`, y0 = `#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`, v0 = `#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`, M0 = `#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`, S0 = `#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`, b0 = `#ifdef USE_MAP
	uniform sampler2D map;
#endif`, w0 = `#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`, T0 = `#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`, E0 = `float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`, A0 = `#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`, C0 = `#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`, R0 = `#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`, I0 = `#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`, P0 = `#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`, L0 = `#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`, D0 = `float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`, U0 = `#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`, N0 = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`, F0 = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`, O0 = `#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`, B0 = `#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`, z0 = `#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`, k0 = `#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`, V0 = `#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`, G0 = `#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`, H0 = `#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`, W0 = `vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`, X0 = `#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`, Y0 = `vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`, q0 = `#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`, Z0 = `#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`, J0 = `float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`, K0 = `#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`, $0 = `#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`, j0 = `#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`, Q0 = `#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`, eg = `float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`, tg = `#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`, ng = `#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`, ig = `#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`, sg = `#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`, rg = `float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`, ag = `#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`, og = `#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`, lg = `#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`, cg = `#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`, hg = `#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`, ug = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`, fg = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`, dg = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`, pg = `#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`, mg = `varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`, gg = `uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, _g = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`, xg = `#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, yg = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`, vg = `uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, Mg = `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`, Sg = `#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`, bg = `#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`, wg = `#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`, Tg = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`, Eg = `uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, Ag = `uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`, Cg = `uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`, Rg = `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`, Ig = `uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, Pg = `#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, Lg = `#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, Dg = `#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`, Ug = `#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, Ng = `#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`, Fg = `#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`, Og = `#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, Bg = `#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, zg = `#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`, kg = `#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, Vg = `#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, Gg = `#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, Hg = `uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`, Wg = `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`, Xg = `#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, Yg = `uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`, qg = `uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`, Zg = `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`, qe = { alphahash_fragment: gm, alphahash_pars_fragment: _m, alphamap_fragment: xm, alphamap_pars_fragment: ym, alphatest_fragment: vm, alphatest_pars_fragment: Mm, aomap_fragment: Sm, aomap_pars_fragment: bm, batching_pars_vertex: wm, batching_vertex: Tm, begin_vertex: Em, beginnormal_vertex: Am, bsdfs: Cm, iridescence_fragment: Rm, bumpmap_pars_fragment: Im, clipping_planes_fragment: Pm, clipping_planes_pars_fragment: Lm, clipping_planes_pars_vertex: Dm, clipping_planes_vertex: Um, color_fragment: Nm, color_pars_fragment: Fm, color_pars_vertex: Om, color_vertex: Bm, common: zm, cube_uv_reflection_fragment: km, defaultnormal_vertex: Vm, displacementmap_pars_vertex: Gm, displacementmap_vertex: Hm, emissivemap_fragment: Wm, emissivemap_pars_fragment: Xm, colorspace_fragment: Ym, colorspace_pars_fragment: qm, envmap_fragment: Zm, envmap_common_pars_fragment: Jm, envmap_pars_fragment: Km, envmap_pars_vertex: $m, envmap_physical_pars_fragment: l0, envmap_vertex: jm, fog_vertex: Qm, fog_pars_vertex: e0, fog_fragment: t0, fog_pars_fragment: n0, gradientmap_pars_fragment: i0, lightmap_pars_fragment: s0, lights_lambert_fragment: r0, lights_lambert_pars_fragment: a0, lights_pars_begin: o0, lights_toon_fragment: c0, lights_toon_pars_fragment: h0, lights_phong_fragment: u0, lights_phong_pars_fragment: f0, lights_physical_fragment: d0, lights_physical_pars_fragment: p0, lights_fragment_begin: m0, lights_fragment_maps: g0, lights_fragment_end: _0, logdepthbuf_fragment: x0, logdepthbuf_pars_fragment: y0, logdepthbuf_pars_vertex: v0, logdepthbuf_vertex: M0, map_fragment: S0, map_pars_fragment: b0, map_particle_fragment: w0, map_particle_pars_fragment: T0, metalnessmap_fragment: E0, metalnessmap_pars_fragment: A0, morphinstance_vertex: C0, morphcolor_vertex: R0, morphnormal_vertex: I0, morphtarget_pars_vertex: P0, morphtarget_vertex: L0, normal_fragment_begin: D0, normal_fragment_maps: U0, normal_pars_fragment: N0, normal_pars_vertex: F0, normal_vertex: O0, normalmap_pars_fragment: B0, clearcoat_normal_fragment_begin: z0, clearcoat_normal_fragment_maps: k0, clearcoat_pars_fragment: V0, iridescence_pars_fragment: G0, opaque_fragment: H0, packing: W0, premultiplied_alpha_fragment: X0, project_vertex: Y0, dithering_fragment: q0, dithering_pars_fragment: Z0, roughnessmap_fragment: J0, roughnessmap_pars_fragment: K0, shadowmap_pars_fragment: $0, shadowmap_pars_vertex: j0, shadowmap_vertex: Q0, shadowmask_pars_fragment: eg, skinbase_vertex: tg, skinning_pars_vertex: ng, skinning_vertex: ig, skinnormal_vertex: sg, specularmap_fragment: rg, specularmap_pars_fragment: ag, tonemapping_fragment: og, tonemapping_pars_fragment: lg, transmission_fragment: cg, transmission_pars_fragment: hg, uv_pars_fragment: ug, uv_pars_vertex: fg, uv_vertex: dg, worldpos_vertex: pg, background_vert: mg, background_frag: gg, backgroundCube_vert: _g, backgroundCube_frag: xg, cube_vert: yg, cube_frag: vg, depth_vert: Mg, depth_frag: Sg, distanceRGBA_vert: bg, distanceRGBA_frag: wg, equirect_vert: Tg, equirect_frag: Eg, linedashed_vert: Ag, linedashed_frag: Cg, meshbasic_vert: Rg, meshbasic_frag: Ig, meshlambert_vert: Pg, meshlambert_frag: Lg, meshmatcap_vert: Dg, meshmatcap_frag: Ug, meshnormal_vert: Ng, meshnormal_frag: Fg, meshphong_vert: Og, meshphong_frag: Bg, meshphysical_vert: zg, meshphysical_frag: kg, meshtoon_vert: Vg, meshtoon_frag: Gg, points_vert: Hg, points_frag: Wg, shadow_vert: Xg, shadow_frag: Yg, sprite_vert: qg, sprite_frag: Zg }, ce = { common: { diffuse: { value: new ke(16777215) }, opacity: { value: 1 }, map: { value: null }, mapTransform: { value: new Oe() }, alphaMap: { value: null }, alphaMapTransform: { value: new Oe() }, alphaTest: { value: 0 } }, specularmap: { specularMap: { value: null }, specularMapTransform: { value: new Oe() } }, envmap: { envMap: { value: null }, envMapRotation: { value: new Oe() }, flipEnvMap: { value: -1 }, reflectivity: { value: 1 }, ior: { value: 1.5 }, refractionRatio: { value: 0.98 } }, aomap: { aoMap: { value: null }, aoMapIntensity: { value: 1 }, aoMapTransform: { value: new Oe() } }, lightmap: { lightMap: { value: null }, lightMapIntensity: { value: 1 }, lightMapTransform: { value: new Oe() } }, bumpmap: { bumpMap: { value: null }, bumpMapTransform: { value: new Oe() }, bumpScale: { value: 1 } }, normalmap: { normalMap: { value: null }, normalMapTransform: { value: new Oe() }, normalScale: { value: new Ne(1, 1) } }, displacementmap: { displacementMap: { value: null }, displacementMapTransform: { value: new Oe() }, displacementScale: { value: 1 }, displacementBias: { value: 0 } }, emissivemap: { emissiveMap: { value: null }, emissiveMapTransform: { value: new Oe() } }, metalnessmap: { metalnessMap: { value: null }, metalnessMapTransform: { value: new Oe() } }, roughnessmap: { roughnessMap: { value: null }, roughnessMapTransform: { value: new Oe() } }, gradientmap: { gradientMap: { value: null } }, fog: { fogDensity: { value: 25e-5 }, fogNear: { value: 1 }, fogFar: { value: 2e3 }, fogColor: { value: new ke(16777215) } }, lights: { ambientLightColor: { value: [] }, lightProbe: { value: [] }, directionalLights: { value: [], properties: { direction: {}, color: {} } }, directionalLightShadows: { value: [], properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {} } }, directionalShadowMap: { value: [] }, directionalShadowMatrix: { value: [] }, spotLights: { value: [], properties: { color: {}, position: {}, direction: {}, distance: {}, coneCos: {}, penumbraCos: {}, decay: {} } }, spotLightShadows: { value: [], properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {} } }, spotLightMap: { value: [] }, spotShadowMap: { value: [] }, spotLightMatrix: { value: [] }, pointLights: { value: [], properties: { color: {}, position: {}, decay: {}, distance: {} } }, pointLightShadows: { value: [], properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {}, shadowCameraNear: {}, shadowCameraFar: {} } }, pointShadowMap: { value: [] }, pointShadowMatrix: { value: [] }, hemisphereLights: { value: [], properties: { direction: {}, skyColor: {}, groundColor: {} } }, rectAreaLights: { value: [], properties: { color: {}, position: {}, width: {}, height: {} } }, ltc_1: { value: null }, ltc_2: { value: null } }, points: { diffuse: { value: new ke(16777215) }, opacity: { value: 1 }, size: { value: 1 }, scale: { value: 1 }, map: { value: null }, alphaMap: { value: null }, alphaMapTransform: { value: new Oe() }, alphaTest: { value: 0 }, uvTransform: { value: new Oe() } }, sprite: { diffuse: { value: new ke(16777215) }, opacity: { value: 1 }, center: { value: new Ne(0.5, 0.5) }, rotation: { value: 0 }, map: { value: null }, mapTransform: { value: new Oe() }, alphaMap: { value: null }, alphaMapTransform: { value: new Oe() }, alphaTest: { value: 0 } } }, ri = { basic: { uniforms: un([ce.common, ce.specularmap, ce.envmap, ce.aomap, ce.lightmap, ce.fog]), vertexShader: qe.meshbasic_vert, fragmentShader: qe.meshbasic_frag }, lambert: { uniforms: un([ce.common, ce.specularmap, ce.envmap, ce.aomap, ce.lightmap, ce.emissivemap, ce.bumpmap, ce.normalmap, ce.displacementmap, ce.fog, ce.lights, { emissive: { value: new ke(0) } }]), vertexShader: qe.meshlambert_vert, fragmentShader: qe.meshlambert_frag }, phong: { uniforms: un([ce.common, ce.specularmap, ce.envmap, ce.aomap, ce.lightmap, ce.emissivemap, ce.bumpmap, ce.normalmap, ce.displacementmap, ce.fog, ce.lights, { emissive: { value: new ke(0) }, specular: { value: new ke(1118481) }, shininess: { value: 30 } }]), vertexShader: qe.meshphong_vert, fragmentShader: qe.meshphong_frag }, standard: { uniforms: un([ce.common, ce.envmap, ce.aomap, ce.lightmap, ce.emissivemap, ce.bumpmap, ce.normalmap, ce.displacementmap, ce.roughnessmap, ce.metalnessmap, ce.fog, ce.lights, { emissive: { value: new ke(0) }, roughness: { value: 1 }, metalness: { value: 0 }, envMapIntensity: { value: 1 } }]), vertexShader: qe.meshphysical_vert, fragmentShader: qe.meshphysical_frag }, toon: { uniforms: un([ce.common, ce.aomap, ce.lightmap, ce.emissivemap, ce.bumpmap, ce.normalmap, ce.displacementmap, ce.gradientmap, ce.fog, ce.lights, { emissive: { value: new ke(0) } }]), vertexShader: qe.meshtoon_vert, fragmentShader: qe.meshtoon_frag }, matcap: { uniforms: un([ce.common, ce.bumpmap, ce.normalmap, ce.displacementmap, ce.fog, { matcap: { value: null } }]), vertexShader: qe.meshmatcap_vert, fragmentShader: qe.meshmatcap_frag }, points: { uniforms: un([ce.points, ce.fog]), vertexShader: qe.points_vert, fragmentShader: qe.points_frag }, dashed: { uniforms: un([ce.common, ce.fog, { scale: { value: 1 }, dashSize: { value: 1 }, totalSize: { value: 2 } }]), vertexShader: qe.linedashed_vert, fragmentShader: qe.linedashed_frag }, depth: { uniforms: un([ce.common, ce.displacementmap]), vertexShader: qe.depth_vert, fragmentShader: qe.depth_frag }, normal: { uniforms: un([ce.common, ce.bumpmap, ce.normalmap, ce.displacementmap, { opacity: { value: 1 } }]), vertexShader: qe.meshnormal_vert, fragmentShader: qe.meshnormal_frag }, sprite: { uniforms: un([ce.sprite, ce.fog]), vertexShader: qe.sprite_vert, fragmentShader: qe.sprite_frag }, background: { uniforms: { uvTransform: { value: new Oe() }, t2D: { value: null }, backgroundIntensity: { value: 1 } }, vertexShader: qe.background_vert, fragmentShader: qe.background_frag }, backgroundCube: { uniforms: { envMap: { value: null }, flipEnvMap: { value: -1 }, backgroundBlurriness: { value: 0 }, backgroundIntensity: { value: 1 }, backgroundRotation: { value: new Oe() } }, vertexShader: qe.backgroundCube_vert, fragmentShader: qe.backgroundCube_frag }, cube: { uniforms: { tCube: { value: null }, tFlip: { value: -1 }, opacity: { value: 1 } }, vertexShader: qe.cube_vert, fragmentShader: qe.cube_frag }, equirect: { uniforms: { tEquirect: { value: null } }, vertexShader: qe.equirect_vert, fragmentShader: qe.equirect_frag }, distanceRGBA: { uniforms: un([ce.common, ce.displacementmap, { referencePosition: { value: new D() }, nearDistance: { value: 1 }, farDistance: { value: 1e3 } }]), vertexShader: qe.distanceRGBA_vert, fragmentShader: qe.distanceRGBA_frag }, shadow: { uniforms: un([ce.lights, ce.fog, { color: { value: new ke(0) }, opacity: { value: 1 } }]), vertexShader: qe.shadow_vert, fragmentShader: qe.shadow_frag } };
  ri.physical = { uniforms: un([ri.standard.uniforms, { clearcoat: { value: 0 }, clearcoatMap: { value: null }, clearcoatMapTransform: { value: new Oe() }, clearcoatNormalMap: { value: null }, clearcoatNormalMapTransform: { value: new Oe() }, clearcoatNormalScale: { value: new Ne(1, 1) }, clearcoatRoughness: { value: 0 }, clearcoatRoughnessMap: { value: null }, clearcoatRoughnessMapTransform: { value: new Oe() }, dispersion: { value: 0 }, iridescence: { value: 0 }, iridescenceMap: { value: null }, iridescenceMapTransform: { value: new Oe() }, iridescenceIOR: { value: 1.3 }, iridescenceThicknessMinimum: { value: 100 }, iridescenceThicknessMaximum: { value: 400 }, iridescenceThicknessMap: { value: null }, iridescenceThicknessMapTransform: { value: new Oe() }, sheen: { value: 0 }, sheenColor: { value: new ke(0) }, sheenColorMap: { value: null }, sheenColorMapTransform: { value: new Oe() }, sheenRoughness: { value: 1 }, sheenRoughnessMap: { value: null }, sheenRoughnessMapTransform: { value: new Oe() }, transmission: { value: 0 }, transmissionMap: { value: null }, transmissionMapTransform: { value: new Oe() }, transmissionSamplerSize: { value: new Ne() }, transmissionSamplerMap: { value: null }, thickness: { value: 0 }, thicknessMap: { value: null }, thicknessMapTransform: { value: new Oe() }, attenuationDistance: { value: 0 }, attenuationColor: { value: new ke(0) }, specularColor: { value: new ke(1, 1, 1) }, specularColorMap: { value: null }, specularColorMapTransform: { value: new Oe() }, specularIntensity: { value: 1 }, specularIntensityMap: { value: null }, specularIntensityMapTransform: { value: new Oe() }, anisotropyVector: { value: new Ne() }, anisotropyMap: { value: null }, anisotropyMapTransform: { value: new Oe() } }]), vertexShader: qe.meshphysical_vert, fragmentShader: qe.meshphysical_frag };
  var jl = { r: 0, b: 0, g: 0 }, zs = new Dn(), Jg = new yt();
  function Kg(n, e, t, i, s, r, a) {
    let o = new ke(0), l = r === true ? 0 : 1, c, h, u = null, f = 0, p = null;
    function g(v) {
      let x = v.isScene === true ? v.background : null;
      return x && x.isTexture && (x = (v.backgroundBlurriness > 0 ? t : e).get(x)), x;
    }
    function _(v) {
      let x = false, A = g(v);
      A === null ? d(o, l) : A && A.isColor && (d(A, 1), x = true);
      let T = n.xr.getEnvironmentBlendMode();
      T === "additive" ? i.buffers.color.setClear(0, 0, 0, 1, a) : T === "alpha-blend" && i.buffers.color.setClear(0, 0, 0, 0, a), (n.autoClear || x) && (i.buffers.depth.setTest(true), i.buffers.depth.setMask(true), i.buffers.color.setMask(true), n.clear(n.autoClearColor, n.autoClearDepth, n.autoClearStencil));
    }
    function m(v, x) {
      let A = g(x);
      A && (A.isCubeTexture || A.mapping === Ra) ? (h === void 0 && (h = new $t(new ti(1, 1, 1), new Tn({ name: "BackgroundCubeMaterial", uniforms: Bs(ri.backgroundCube.uniforms), vertexShader: ri.backgroundCube.vertexShader, fragmentShader: ri.backgroundCube.fragmentShader, side: tn, depthTest: false, depthWrite: false, fog: false })), h.geometry.deleteAttribute("normal"), h.geometry.deleteAttribute("uv"), h.onBeforeRender = function(T, C, I) {
        this.matrixWorld.copyPosition(I.matrixWorld);
      }, Object.defineProperty(h.material, "envMap", { get: function() {
        return this.uniforms.envMap.value;
      } }), s.update(h)), zs.copy(x.backgroundRotation), zs.x *= -1, zs.y *= -1, zs.z *= -1, A.isCubeTexture && A.isRenderTargetTexture === false && (zs.y *= -1, zs.z *= -1), h.material.uniforms.envMap.value = A, h.material.uniforms.flipEnvMap.value = A.isCubeTexture && A.isRenderTargetTexture === false ? -1 : 1, h.material.uniforms.backgroundBlurriness.value = x.backgroundBlurriness, h.material.uniforms.backgroundIntensity.value = x.backgroundIntensity, h.material.uniforms.backgroundRotation.value.setFromMatrix4(Jg.makeRotationFromEuler(zs)), h.material.toneMapped = st.getTransfer(A.colorSpace) !== pt, (u !== A || f !== A.version || p !== n.toneMapping) && (h.material.needsUpdate = true, u = A, f = A.version, p = n.toneMapping), h.layers.enableAll(), v.unshift(h, h.geometry, h.material, 0, 0, null)) : A && A.isTexture && (c === void 0 && (c = new $t(new es(2, 2), new Tn({ name: "BackgroundMaterial", uniforms: Bs(ri.background.uniforms), vertexShader: ri.background.vertexShader, fragmentShader: ri.background.fragmentShader, side: Ci, depthTest: false, depthWrite: false, fog: false })), c.geometry.deleteAttribute("normal"), Object.defineProperty(c.material, "map", { get: function() {
        return this.uniforms.t2D.value;
      } }), s.update(c)), c.material.uniforms.t2D.value = A, c.material.uniforms.backgroundIntensity.value = x.backgroundIntensity, c.material.toneMapped = st.getTransfer(A.colorSpace) !== pt, A.matrixAutoUpdate === true && A.updateMatrix(), c.material.uniforms.uvTransform.value.copy(A.matrix), (u !== A || f !== A.version || p !== n.toneMapping) && (c.material.needsUpdate = true, u = A, f = A.version, p = n.toneMapping), c.layers.enableAll(), v.unshift(c, c.geometry, c.material, 0, 0, null));
    }
    function d(v, x) {
      v.getRGB(jl, Uh(n)), i.buffers.color.setClear(jl.r, jl.g, jl.b, x, a);
    }
    function w() {
      h !== void 0 && (h.geometry.dispose(), h.material.dispose(), h = void 0), c !== void 0 && (c.geometry.dispose(), c.material.dispose(), c = void 0);
    }
    return { getClearColor: function() {
      return o;
    }, setClearColor: function(v, x = 1) {
      o.set(v), l = x, d(o, l);
    }, getClearAlpha: function() {
      return l;
    }, setClearAlpha: function(v) {
      l = v, d(o, l);
    }, render: _, addToRenderList: m, dispose: w };
  }
  function $g(n, e) {
    let t = n.getParameter(n.MAX_VERTEX_ATTRIBS), i = {}, s = f(null), r = s, a = false;
    function o(M, R, V, L, z) {
      let X = false, k = u(L, V, R);
      r !== k && (r = k, c(r.object)), X = p(M, L, V, z), X && g(M, L, V, z), z !== null && e.update(z, n.ELEMENT_ARRAY_BUFFER), (X || a) && (a = false, x(M, R, V, L), z !== null && n.bindBuffer(n.ELEMENT_ARRAY_BUFFER, e.get(z).buffer));
    }
    function l() {
      return n.createVertexArray();
    }
    function c(M) {
      return n.bindVertexArray(M);
    }
    function h(M) {
      return n.deleteVertexArray(M);
    }
    function u(M, R, V) {
      let L = V.wireframe === true, z = i[M.id];
      z === void 0 && (z = {}, i[M.id] = z);
      let X = z[R.id];
      X === void 0 && (X = {}, z[R.id] = X);
      let k = X[L];
      return k === void 0 && (k = f(l()), X[L] = k), k;
    }
    function f(M) {
      let R = [], V = [], L = [];
      for (let z = 0; z < t; z++) R[z] = 0, V[z] = 0, L[z] = 0;
      return { geometry: null, program: null, wireframe: false, newAttributes: R, enabledAttributes: V, attributeDivisors: L, object: M, attributes: {}, index: null };
    }
    function p(M, R, V, L) {
      let z = r.attributes, X = R.attributes, k = 0, j = V.getAttributes();
      for (let W in j) if (j[W].location >= 0) {
        let re = z[W], ae = X[W];
        if (ae === void 0 && (W === "instanceMatrix" && M.instanceMatrix && (ae = M.instanceMatrix), W === "instanceColor" && M.instanceColor && (ae = M.instanceColor)), re === void 0 || re.attribute !== ae || ae && re.data !== ae.data) return true;
        k++;
      }
      return r.attributesNum !== k || r.index !== L;
    }
    function g(M, R, V, L) {
      let z = {}, X = R.attributes, k = 0, j = V.getAttributes();
      for (let W in j) if (j[W].location >= 0) {
        let re = X[W];
        re === void 0 && (W === "instanceMatrix" && M.instanceMatrix && (re = M.instanceMatrix), W === "instanceColor" && M.instanceColor && (re = M.instanceColor));
        let ae = {};
        ae.attribute = re, re && re.data && (ae.data = re.data), z[W] = ae, k++;
      }
      r.attributes = z, r.attributesNum = k, r.index = L;
    }
    function _() {
      let M = r.newAttributes;
      for (let R = 0, V = M.length; R < V; R++) M[R] = 0;
    }
    function m(M) {
      d(M, 0);
    }
    function d(M, R) {
      let V = r.newAttributes, L = r.enabledAttributes, z = r.attributeDivisors;
      V[M] = 1, L[M] === 0 && (n.enableVertexAttribArray(M), L[M] = 1), z[M] !== R && (n.vertexAttribDivisor(M, R), z[M] = R);
    }
    function w() {
      let M = r.newAttributes, R = r.enabledAttributes;
      for (let V = 0, L = R.length; V < L; V++) R[V] !== M[V] && (n.disableVertexAttribArray(V), R[V] = 0);
    }
    function v(M, R, V, L, z, X, k) {
      k === true ? n.vertexAttribIPointer(M, R, V, z, X) : n.vertexAttribPointer(M, R, V, L, z, X);
    }
    function x(M, R, V, L) {
      _();
      let z = L.attributes, X = V.getAttributes(), k = R.defaultAttributeValues;
      for (let j in X) {
        let W = X[j];
        if (W.location >= 0) {
          let se = z[j];
          if (se === void 0 && (j === "instanceMatrix" && M.instanceMatrix && (se = M.instanceMatrix), j === "instanceColor" && M.instanceColor && (se = M.instanceColor)), se !== void 0) {
            let re = se.normalized, ae = se.itemSize, Se = e.get(se);
            if (Se === void 0) continue;
            let Be = Se.buffer, q = Se.type, ee = Se.bytesPerElement, oe = q === n.INT || q === n.UNSIGNED_INT || se.gpuType === xl;
            if (se.isInterleavedBufferAttribute) {
              let ne = se.data, Me = ne.stride, He = se.offset;
              if (ne.isInstancedInterleavedBuffer) {
                for (let we = 0; we < W.locationSize; we++) d(W.location + we, ne.meshPerAttribute);
                M.isInstancedMesh !== true && L._maxInstanceCount === void 0 && (L._maxInstanceCount = ne.meshPerAttribute * ne.count);
              } else for (let we = 0; we < W.locationSize; we++) m(W.location + we);
              n.bindBuffer(n.ARRAY_BUFFER, Be);
              for (let we = 0; we < W.locationSize; we++) v(W.location + we, ae / W.locationSize, q, re, Me * ee, (He + ae / W.locationSize * we) * ee, oe);
            } else {
              if (se.isInstancedBufferAttribute) {
                for (let ne = 0; ne < W.locationSize; ne++) d(W.location + ne, se.meshPerAttribute);
                M.isInstancedMesh !== true && L._maxInstanceCount === void 0 && (L._maxInstanceCount = se.meshPerAttribute * se.count);
              } else for (let ne = 0; ne < W.locationSize; ne++) m(W.location + ne);
              n.bindBuffer(n.ARRAY_BUFFER, Be);
              for (let ne = 0; ne < W.locationSize; ne++) v(W.location + ne, ae / W.locationSize, q, re, ae * ee, ae / W.locationSize * ne * ee, oe);
            }
          } else if (k !== void 0) {
            let re = k[j];
            if (re !== void 0) switch (re.length) {
              case 2:
                n.vertexAttrib2fv(W.location, re);
                break;
              case 3:
                n.vertexAttrib3fv(W.location, re);
                break;
              case 4:
                n.vertexAttrib4fv(W.location, re);
                break;
              default:
                n.vertexAttrib1fv(W.location, re);
            }
          }
        }
      }
      w();
    }
    function A() {
      I();
      for (let M in i) {
        let R = i[M];
        for (let V in R) {
          let L = R[V];
          for (let z in L) h(L[z].object), delete L[z];
          delete R[V];
        }
        delete i[M];
      }
    }
    function T(M) {
      if (i[M.id] === void 0) return;
      let R = i[M.id];
      for (let V in R) {
        let L = R[V];
        for (let z in L) h(L[z].object), delete L[z];
        delete R[V];
      }
      delete i[M.id];
    }
    function C(M) {
      for (let R in i) {
        let V = i[R];
        if (V[M.id] === void 0) continue;
        let L = V[M.id];
        for (let z in L) h(L[z].object), delete L[z];
        delete V[M.id];
      }
    }
    function I() {
      b(), a = true, r !== s && (r = s, c(r.object));
    }
    function b() {
      s.geometry = null, s.program = null, s.wireframe = false;
    }
    return { setup: o, reset: I, resetDefaultState: b, dispose: A, releaseStatesOfGeometry: T, releaseStatesOfProgram: C, initAttributes: _, enableAttribute: m, disableUnusedAttributes: w };
  }
  function jg(n, e, t) {
    let i;
    function s(c) {
      i = c;
    }
    function r(c, h) {
      n.drawArrays(i, c, h), t.update(h, i, 1);
    }
    function a(c, h, u) {
      u !== 0 && (n.drawArraysInstanced(i, c, h, u), t.update(h, i, u));
    }
    function o(c, h, u) {
      if (u === 0) return;
      e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i, c, 0, h, 0, u);
      let p = 0;
      for (let g = 0; g < u; g++) p += h[g];
      t.update(p, i, 1);
    }
    function l(c, h, u, f) {
      if (u === 0) return;
      let p = e.get("WEBGL_multi_draw");
      if (p === null) for (let g = 0; g < c.length; g++) a(c[g], h[g], f[g]);
      else {
        p.multiDrawArraysInstancedWEBGL(i, c, 0, h, 0, f, 0, u);
        let g = 0;
        for (let _ = 0; _ < u; _++) g += h[_] * f[_];
        t.update(g, i, 1);
      }
    }
    this.setMode = s, this.render = r, this.renderInstances = a, this.renderMultiDraw = o, this.renderMultiDrawInstances = l;
  }
  function Qg(n, e, t, i) {
    let s;
    function r() {
      if (s !== void 0) return s;
      if (e.has("EXT_texture_filter_anisotropic") === true) {
        let C = e.get("EXT_texture_filter_anisotropic");
        s = n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
      } else s = 0;
      return s;
    }
    function a(C) {
      return !(C !== Nn && i.convert(C) !== n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT));
    }
    function o(C) {
      let I = C === Pr && (e.has("EXT_color_buffer_half_float") || e.has("EXT_color_buffer_float"));
      return !(C !== ii && i.convert(C) !== n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE) && C !== si && !I);
    }
    function l(C) {
      if (C === "highp") {
        if (n.getShaderPrecisionFormat(n.VERTEX_SHADER, n.HIGH_FLOAT).precision > 0 && n.getShaderPrecisionFormat(n.FRAGMENT_SHADER, n.HIGH_FLOAT).precision > 0) return "highp";
        C = "mediump";
      }
      return C === "mediump" && n.getShaderPrecisionFormat(n.VERTEX_SHADER, n.MEDIUM_FLOAT).precision > 0 && n.getShaderPrecisionFormat(n.FRAGMENT_SHADER, n.MEDIUM_FLOAT).precision > 0 ? "mediump" : "lowp";
    }
    let c = t.precision !== void 0 ? t.precision : "highp", h = l(c);
    h !== c && (console.warn("THREE.WebGLRenderer:", c, "not supported, using", h, "instead."), c = h);
    let u = t.logarithmicDepthBuffer === true, f = t.reverseDepthBuffer === true && e.has("EXT_clip_control"), p = n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS), g = n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS), _ = n.getParameter(n.MAX_TEXTURE_SIZE), m = n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE), d = n.getParameter(n.MAX_VERTEX_ATTRIBS), w = n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS), v = n.getParameter(n.MAX_VARYING_VECTORS), x = n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS), A = g > 0, T = n.getParameter(n.MAX_SAMPLES);
    return { isWebGL2: true, getMaxAnisotropy: r, getMaxPrecision: l, textureFormatReadable: a, textureTypeReadable: o, precision: c, logarithmicDepthBuffer: u, reverseDepthBuffer: f, maxTextures: p, maxVertexTextures: g, maxTextureSize: _, maxCubemapSize: m, maxAttributes: d, maxVertexUniforms: w, maxVaryings: v, maxFragmentUniforms: x, vertexTextures: A, maxSamples: T };
  }
  function e_(n) {
    let e = this, t = null, i = 0, s = false, r = false, a = new $n(), o = new Oe(), l = { value: null, needsUpdate: false };
    this.uniform = l, this.numPlanes = 0, this.numIntersection = 0, this.init = function(u, f) {
      let p = u.length !== 0 || f || i !== 0 || s;
      return s = f, i = u.length, p;
    }, this.beginShadows = function() {
      r = true, h(null);
    }, this.endShadows = function() {
      r = false;
    }, this.setGlobalState = function(u, f) {
      t = h(u, f, 0);
    }, this.setState = function(u, f, p) {
      let g = u.clippingPlanes, _ = u.clipIntersection, m = u.clipShadows, d = n.get(u);
      if (!s || g === null || g.length === 0 || r && !m) r ? h(null) : c();
      else {
        let w = r ? 0 : i, v = w * 4, x = d.clippingState || null;
        l.value = x, x = h(g, f, v, p);
        for (let A = 0; A !== v; ++A) x[A] = t[A];
        d.clippingState = x, this.numIntersection = _ ? this.numPlanes : 0, this.numPlanes += w;
      }
    };
    function c() {
      l.value !== t && (l.value = t, l.needsUpdate = i > 0), e.numPlanes = i, e.numIntersection = 0;
    }
    function h(u, f, p, g) {
      let _ = u !== null ? u.length : 0, m = null;
      if (_ !== 0) {
        if (m = l.value, g !== true || m === null) {
          let d = p + _ * 4, w = f.matrixWorldInverse;
          o.getNormalMatrix(w), (m === null || m.length < d) && (m = new Float32Array(d));
          for (let v = 0, x = p; v !== _; ++v, x += 4) a.copy(u[v]).applyMatrix4(w, o), a.normal.toArray(m, x), m[x + 3] = a.constant;
        }
        l.value = m, l.needsUpdate = true;
      }
      return e.numPlanes = _, e.numIntersection = 0, m;
    }
  }
  function t_(n) {
    let e = /* @__PURE__ */ new WeakMap();
    function t(a, o) {
      return o === Rr ? a.mapping = Ns : o === gl && (a.mapping = Fs), a;
    }
    function i(a) {
      if (a && a.isTexture) {
        let o = a.mapping;
        if (o === Rr || o === gl) if (e.has(a)) {
          let l = e.get(a).texture;
          return t(l, a.mapping);
        } else {
          let l = a.image;
          if (l && l.height > 0) {
            let c = new Ho(l.height);
            return c.fromEquirectangularTexture(n, a), e.set(a, c), a.addEventListener("dispose", s), t(c.texture, a.mapping);
          } else return null;
        }
      }
      return a;
    }
    function s(a) {
      let o = a.target;
      o.removeEventListener("dispose", s);
      let l = e.get(o);
      l !== void 0 && (e.delete(o), l.dispose());
    }
    function r() {
      e = /* @__PURE__ */ new WeakMap();
    }
    return { get: i, dispose: r };
  }
  var Dr = 4, ed = [0.125, 0.215, 0.35, 0.446, 0.526, 0.582], Gs = 20, Bh = new Ca(), td = new ke(), zh = null, kh = 0, Vh = 0, Gh = false, Vs = (1 + Math.sqrt(5)) / 2, Lr = 1 / Vs, nd = [new D(-Vs, Lr, 0), new D(Vs, Lr, 0), new D(-Lr, 0, Vs), new D(Lr, 0, Vs), new D(0, Vs, -Lr), new D(0, Vs, Lr), new D(-1, 1, -1), new D(1, 1, -1), new D(-1, 1, 1), new D(1, 1, 1)], n_ = new D(), tc = class {
    constructor(e) {
      this._renderer = e, this._pingPongRenderTarget = null, this._lodMax = 0, this._cubeSize = 0, this._lodPlanes = [], this._sizeLods = [], this._sigmas = [], this._blurMaterial = null, this._cubemapMaterial = null, this._equirectMaterial = null, this._compileMaterial(this._blurMaterial);
    }
    fromScene(e, t = 0, i = 0.1, s = 100, r = {}) {
      let { size: a = 256, position: o = n_ } = r;
      zh = this._renderer.getRenderTarget(), kh = this._renderer.getActiveCubeFace(), Vh = this._renderer.getActiveMipmapLevel(), Gh = this._renderer.xr.enabled, this._renderer.xr.enabled = false, this._setSize(a);
      let l = this._allocateTargets();
      return l.depthBuffer = true, this._sceneToCubeUV(e, i, s, l, o), t > 0 && this._blur(l, 0, 0, t), this._applyPMREM(l), this._cleanup(l), l;
    }
    fromEquirectangular(e, t = null) {
      return this._fromTexture(e, t);
    }
    fromCubemap(e, t = null) {
      return this._fromTexture(e, t);
    }
    compileCubemapShader() {
      this._cubemapMaterial === null && (this._cubemapMaterial = rd(), this._compileMaterial(this._cubemapMaterial));
    }
    compileEquirectangularShader() {
      this._equirectMaterial === null && (this._equirectMaterial = sd(), this._compileMaterial(this._equirectMaterial));
    }
    dispose() {
      this._dispose(), this._cubemapMaterial !== null && this._cubemapMaterial.dispose(), this._equirectMaterial !== null && this._equirectMaterial.dispose();
    }
    _setSize(e) {
      this._lodMax = Math.floor(Math.log2(e)), this._cubeSize = Math.pow(2, this._lodMax);
    }
    _dispose() {
      this._blurMaterial !== null && this._blurMaterial.dispose(), this._pingPongRenderTarget !== null && this._pingPongRenderTarget.dispose();
      for (let e = 0; e < this._lodPlanes.length; e++) this._lodPlanes[e].dispose();
    }
    _cleanup(e) {
      this._renderer.setRenderTarget(zh, kh, Vh), this._renderer.xr.enabled = Gh, e.scissorTest = false, Ql(e, 0, 0, e.width, e.height);
    }
    _fromTexture(e, t) {
      e.mapping === Ns || e.mapping === Fs ? this._setSize(e.image.length === 0 ? 16 : e.image[0].width || e.image[0].image.width) : this._setSize(e.image.width / 4), zh = this._renderer.getRenderTarget(), kh = this._renderer.getActiveCubeFace(), Vh = this._renderer.getActiveMipmapLevel(), Gh = this._renderer.xr.enabled, this._renderer.xr.enabled = false;
      let i = t || this._allocateTargets();
      return this._textureToCubeUV(e, i), this._applyPMREM(i), this._cleanup(i), i;
    }
    _allocateTargets() {
      let e = 3 * Math.max(this._cubeSize, 112), t = 4 * this._cubeSize, i = { magFilter: Yn, minFilter: Yn, generateMipmaps: false, type: Pr, format: Nn, colorSpace: Cs, depthBuffer: false }, s = id(e, t, i);
      if (this._pingPongRenderTarget === null || this._pingPongRenderTarget.width !== e || this._pingPongRenderTarget.height !== t) {
        this._pingPongRenderTarget !== null && this._dispose(), this._pingPongRenderTarget = id(e, t, i);
        let { _lodMax: r } = this;
        ({ sizeLods: this._sizeLods, lodPlanes: this._lodPlanes, sigmas: this._sigmas } = i_(r)), this._blurMaterial = s_(r, e, t);
      }
      return s;
    }
    _compileMaterial(e) {
      let t = new $t(this._lodPlanes[0], e);
      this._renderer.compile(t, Bh);
    }
    _sceneToCubeUV(e, t, i, s, r) {
      let l = new Jt(90, 1, t, i), c = [1, -1, 1, 1, 1, 1], h = [1, 1, 1, -1, -1, -1], u = this._renderer, f = u.autoClear, p = u.toneMapping;
      u.getClearColor(td), u.toneMapping = Li, u.autoClear = false;
      let g = new ji({ name: "PMREM.Background", side: tn, depthWrite: false, depthTest: false }), _ = new $t(new ti(), g), m = false, d = e.background;
      d ? d.isColor && (g.color.copy(d), e.background = null, m = true) : (g.color.copy(td), m = true);
      for (let w = 0; w < 6; w++) {
        let v = w % 3;
        v === 0 ? (l.up.set(0, c[w], 0), l.position.set(r.x, r.y, r.z), l.lookAt(r.x + h[w], r.y, r.z)) : v === 1 ? (l.up.set(0, 0, c[w]), l.position.set(r.x, r.y, r.z), l.lookAt(r.x, r.y + h[w], r.z)) : (l.up.set(0, c[w], 0), l.position.set(r.x, r.y, r.z), l.lookAt(r.x, r.y, r.z + h[w]));
        let x = this._cubeSize;
        Ql(s, v * x, w > 2 ? x : 0, x, x), u.setRenderTarget(s), m && u.render(_, l), u.render(e, l);
      }
      _.geometry.dispose(), _.material.dispose(), u.toneMapping = p, u.autoClear = f, e.background = d;
    }
    _textureToCubeUV(e, t) {
      let i = this._renderer, s = e.mapping === Ns || e.mapping === Fs;
      s ? (this._cubemapMaterial === null && (this._cubemapMaterial = rd()), this._cubemapMaterial.uniforms.flipEnvMap.value = e.isRenderTargetTexture === false ? -1 : 1) : this._equirectMaterial === null && (this._equirectMaterial = sd());
      let r = s ? this._cubemapMaterial : this._equirectMaterial, a = new $t(this._lodPlanes[0], r), o = r.uniforms;
      o.envMap.value = e;
      let l = this._cubeSize;
      Ql(t, 0, 0, 3 * l, 2 * l), i.setRenderTarget(t), i.render(a, Bh);
    }
    _applyPMREM(e) {
      let t = this._renderer, i = t.autoClear;
      t.autoClear = false;
      let s = this._lodPlanes.length;
      for (let r = 1; r < s; r++) {
        let a = Math.sqrt(this._sigmas[r] * this._sigmas[r] - this._sigmas[r - 1] * this._sigmas[r - 1]), o = nd[(s - r - 1) % nd.length];
        this._blur(e, r - 1, r, a, o);
      }
      t.autoClear = i;
    }
    _blur(e, t, i, s, r) {
      let a = this._pingPongRenderTarget;
      this._halfBlur(e, a, t, i, s, "latitudinal", r), this._halfBlur(a, e, i, i, s, "longitudinal", r);
    }
    _halfBlur(e, t, i, s, r, a, o) {
      let l = this._renderer, c = this._blurMaterial;
      a !== "latitudinal" && a !== "longitudinal" && console.error("blur direction must be either latitudinal or longitudinal!");
      let h = 3, u = new $t(this._lodPlanes[s], c), f = c.uniforms, p = this._sizeLods[i] - 1, g = isFinite(r) ? Math.PI / (2 * p) : 2 * Math.PI / (2 * Gs - 1), _ = r / g, m = isFinite(r) ? 1 + Math.floor(h * _) : Gs;
      m > Gs && console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Gs}`);
      let d = [], w = 0;
      for (let C = 0; C < Gs; ++C) {
        let I = C / _, b = Math.exp(-I * I / 2);
        d.push(b), C === 0 ? w += b : C < m && (w += 2 * b);
      }
      for (let C = 0; C < d.length; C++) d[C] = d[C] / w;
      f.envMap.value = e.texture, f.samples.value = m, f.weights.value = d, f.latitudinal.value = a === "latitudinal", o && (f.poleAxis.value = o);
      let { _lodMax: v } = this;
      f.dTheta.value = g, f.mipInt.value = v - i;
      let x = this._sizeLods[s], A = 3 * x * (s > v - Dr ? s - v + Dr : 0), T = 4 * (this._cubeSize - x);
      Ql(t, A, T, 3 * x, 2 * x), l.setRenderTarget(t), l.render(u, Bh);
    }
  };
  function i_(n) {
    let e = [], t = [], i = [], s = n, r = n - Dr + 1 + ed.length;
    for (let a = 0; a < r; a++) {
      let o = Math.pow(2, s);
      t.push(o);
      let l = 1 / o;
      a > n - Dr ? l = ed[a - n + Dr - 1] : a === 0 && (l = 0), i.push(l);
      let c = 1 / (o - 2), h = -c, u = 1 + c, f = [h, h, u, h, u, u, h, h, u, u, h, u], p = 6, g = 6, _ = 3, m = 2, d = 1, w = new Float32Array(_ * g * p), v = new Float32Array(m * g * p), x = new Float32Array(d * g * p);
      for (let T = 0; T < p; T++) {
        let C = T % 3 * 2 / 3 - 1, I = T > 2 ? 0 : -1, b = [C, I, 0, C + 2 / 3, I, 0, C + 2 / 3, I + 1, 0, C, I, 0, C + 2 / 3, I + 1, 0, C, I + 1, 0];
        w.set(b, _ * g * T), v.set(f, m * g * T);
        let M = [T, T, T, T, T, T];
        x.set(M, d * g * T);
      }
      let A = new hn();
      A.setAttribute("position", new Gt(w, _)), A.setAttribute("uv", new Gt(v, m)), A.setAttribute("faceIndex", new Gt(x, d)), e.push(A), s > Dr && s--;
    }
    return { lodPlanes: e, sizeLods: t, sigmas: i };
  }
  function id(n, e, t) {
    let i = new ei(n, e, t);
    return i.texture.mapping = Ra, i.texture.name = "PMREM.cubeUv", i.scissorTest = true, i;
  }
  function Ql(n, e, t, i, s) {
    n.viewport.set(e, t, i, s), n.scissor.set(e, t, i, s);
  }
  function s_(n, e, t) {
    let i = new Float32Array(Gs), s = new D(0, 1, 0);
    return new Tn({ name: "SphericalGaussianBlur", defines: { n: Gs, CUBEUV_TEXEL_WIDTH: 1 / e, CUBEUV_TEXEL_HEIGHT: 1 / t, CUBEUV_MAX_MIP: `${n}.0` }, uniforms: { envMap: { value: null }, samples: { value: 1 }, weights: { value: i }, latitudinal: { value: false }, dTheta: { value: 0 }, mipInt: { value: 0 }, poleAxis: { value: s } }, vertexShader: jh(), fragmentShader: `

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`, blending: Pi, depthTest: false, depthWrite: false });
  }
  function sd() {
    return new Tn({ name: "EquirectangularToCubeUV", uniforms: { envMap: { value: null } }, vertexShader: jh(), fragmentShader: `

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`, blending: Pi, depthTest: false, depthWrite: false });
  }
  function rd() {
    return new Tn({ name: "CubemapToCubeUV", uniforms: { envMap: { value: null }, flipEnvMap: { value: -1 } }, vertexShader: jh(), fragmentShader: `

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`, blending: Pi, depthTest: false, depthWrite: false });
  }
  function jh() {
    return `

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`;
  }
  function r_(n) {
    let e = /* @__PURE__ */ new WeakMap(), t = null;
    function i(o) {
      if (o && o.isTexture) {
        let l = o.mapping, c = l === Rr || l === gl, h = l === Ns || l === Fs;
        if (c || h) {
          let u = e.get(o), f = u !== void 0 ? u.texture.pmremVersion : 0;
          if (o.isRenderTargetTexture && o.pmremVersion !== f) return t === null && (t = new tc(n)), u = c ? t.fromEquirectangular(o, u) : t.fromCubemap(o, u), u.texture.pmremVersion = o.pmremVersion, e.set(o, u), u.texture;
          if (u !== void 0) return u.texture;
          {
            let p = o.image;
            return c && p && p.height > 0 || h && p && s(p) ? (t === null && (t = new tc(n)), u = c ? t.fromEquirectangular(o) : t.fromCubemap(o), u.texture.pmremVersion = o.pmremVersion, e.set(o, u), o.addEventListener("dispose", r), u.texture) : null;
          }
        }
      }
      return o;
    }
    function s(o) {
      let l = 0, c = 6;
      for (let h = 0; h < c; h++) o[h] !== void 0 && l++;
      return l === c;
    }
    function r(o) {
      let l = o.target;
      l.removeEventListener("dispose", r);
      let c = e.get(l);
      c !== void 0 && (e.delete(l), c.dispose());
    }
    function a() {
      e = /* @__PURE__ */ new WeakMap(), t !== null && (t.dispose(), t = null);
    }
    return { get: i, dispose: a };
  }
  function a_(n) {
    let e = {};
    function t(i) {
      if (e[i] !== void 0) return e[i];
      let s;
      switch (i) {
        case "WEBGL_depth_texture":
          s = n.getExtension("WEBGL_depth_texture") || n.getExtension("MOZ_WEBGL_depth_texture") || n.getExtension("WEBKIT_WEBGL_depth_texture");
          break;
        case "EXT_texture_filter_anisotropic":
          s = n.getExtension("EXT_texture_filter_anisotropic") || n.getExtension("MOZ_EXT_texture_filter_anisotropic") || n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");
          break;
        case "WEBGL_compressed_texture_s3tc":
          s = n.getExtension("WEBGL_compressed_texture_s3tc") || n.getExtension("MOZ_WEBGL_compressed_texture_s3tc") || n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");
          break;
        case "WEBGL_compressed_texture_pvrtc":
          s = n.getExtension("WEBGL_compressed_texture_pvrtc") || n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");
          break;
        default:
          s = n.getExtension(i);
      }
      return e[i] = s, s;
    }
    return { has: function(i) {
      return t(i) !== null;
    }, init: function() {
      t("EXT_color_buffer_float"), t("WEBGL_clip_cull_distance"), t("OES_texture_float_linear"), t("EXT_color_buffer_half_float"), t("WEBGL_multisampled_render_to_texture"), t("WEBGL_render_shared_exponent");
    }, get: function(i) {
      let s = t(i);
      return s === null && rs("THREE.WebGLRenderer: " + i + " extension not supported."), s;
    } };
  }
  function o_(n, e, t, i) {
    let s = {}, r = /* @__PURE__ */ new WeakMap();
    function a(u) {
      let f = u.target;
      f.index !== null && e.remove(f.index);
      for (let g in f.attributes) e.remove(f.attributes[g]);
      f.removeEventListener("dispose", a), delete s[f.id];
      let p = r.get(f);
      p && (e.remove(p), r.delete(f)), i.releaseStatesOfGeometry(f), f.isInstancedBufferGeometry === true && delete f._maxInstanceCount, t.memory.geometries--;
    }
    function o(u, f) {
      return s[f.id] === true || (f.addEventListener("dispose", a), s[f.id] = true, t.memory.geometries++), f;
    }
    function l(u) {
      let f = u.attributes;
      for (let p in f) e.update(f[p], n.ARRAY_BUFFER);
    }
    function c(u) {
      let f = [], p = u.index, g = u.attributes.position, _ = 0;
      if (p !== null) {
        let w = p.array;
        _ = p.version;
        for (let v = 0, x = w.length; v < x; v += 3) {
          let A = w[v + 0], T = w[v + 1], C = w[v + 2];
          f.push(A, T, T, C, C, A);
        }
      } else if (g !== void 0) {
        let w = g.array;
        _ = g.version;
        for (let v = 0, x = w.length / 3 - 1; v < x; v += 3) {
          let A = v + 0, T = v + 1, C = v + 2;
          f.push(A, T, T, C, C, A);
        }
      } else return;
      let m = new (Dh(f) ? _a : ga)(f, 1);
      m.version = _;
      let d = r.get(u);
      d && e.remove(d), r.set(u, m);
    }
    function h(u) {
      let f = r.get(u);
      if (f) {
        let p = u.index;
        p !== null && f.version < p.version && c(u);
      } else c(u);
      return r.get(u);
    }
    return { get: o, update: l, getWireframeAttribute: h };
  }
  function l_(n, e, t) {
    let i;
    function s(f) {
      i = f;
    }
    let r, a;
    function o(f) {
      r = f.type, a = f.bytesPerElement;
    }
    function l(f, p) {
      n.drawElements(i, p, r, f * a), t.update(p, i, 1);
    }
    function c(f, p, g) {
      g !== 0 && (n.drawElementsInstanced(i, p, r, f * a, g), t.update(p, i, g));
    }
    function h(f, p, g) {
      if (g === 0) return;
      e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i, p, 0, r, f, 0, g);
      let m = 0;
      for (let d = 0; d < g; d++) m += p[d];
      t.update(m, i, 1);
    }
    function u(f, p, g, _) {
      if (g === 0) return;
      let m = e.get("WEBGL_multi_draw");
      if (m === null) for (let d = 0; d < f.length; d++) c(f[d] / a, p[d], _[d]);
      else {
        m.multiDrawElementsInstancedWEBGL(i, p, 0, r, f, 0, _, 0, g);
        let d = 0;
        for (let w = 0; w < g; w++) d += p[w] * _[w];
        t.update(d, i, 1);
      }
    }
    this.setMode = s, this.setIndex = o, this.render = l, this.renderInstances = c, this.renderMultiDraw = h, this.renderMultiDrawInstances = u;
  }
  function c_(n) {
    let e = { geometries: 0, textures: 0 }, t = { frame: 0, calls: 0, triangles: 0, points: 0, lines: 0 };
    function i(r, a, o) {
      switch (t.calls++, a) {
        case n.TRIANGLES:
          t.triangles += o * (r / 3);
          break;
        case n.LINES:
          t.lines += o * (r / 2);
          break;
        case n.LINE_STRIP:
          t.lines += o * (r - 1);
          break;
        case n.LINE_LOOP:
          t.lines += o * r;
          break;
        case n.POINTS:
          t.points += o * r;
          break;
        default:
          console.error("THREE.WebGLInfo: Unknown draw mode:", a);
          break;
      }
    }
    function s() {
      t.calls = 0, t.triangles = 0, t.points = 0, t.lines = 0;
    }
    return { memory: e, render: t, programs: null, autoReset: true, reset: s, update: i };
  }
  function h_(n, e, t) {
    let i = /* @__PURE__ */ new WeakMap(), s = new dt();
    function r(a, o, l) {
      let c = a.morphTargetInfluences, h = o.morphAttributes.position || o.morphAttributes.normal || o.morphAttributes.color, u = h !== void 0 ? h.length : 0, f = i.get(o);
      if (f === void 0 || f.count !== u) {
        let b = function() {
          C.dispose(), i.delete(o), o.removeEventListener("dispose", b);
        };
        f !== void 0 && f.texture.dispose();
        let p = o.morphAttributes.position !== void 0, g = o.morphAttributes.normal !== void 0, _ = o.morphAttributes.color !== void 0, m = o.morphAttributes.position || [], d = o.morphAttributes.normal || [], w = o.morphAttributes.color || [], v = 0;
        p === true && (v = 1), g === true && (v = 2), _ === true && (v = 3);
        let x = o.attributes.position.count * v, A = 1;
        x > e.maxTextureSize && (A = Math.ceil(x / e.maxTextureSize), x = e.maxTextureSize);
        let T = new Float32Array(x * A * 4 * u), C = new da(T, x, A, u);
        C.type = si, C.needsUpdate = true;
        let I = v * 4;
        for (let M = 0; M < u; M++) {
          let R = m[M], V = d[M], L = w[M], z = x * A * 4 * M;
          for (let X = 0; X < R.count; X++) {
            let k = X * I;
            p === true && (s.fromBufferAttribute(R, X), T[z + k + 0] = s.x, T[z + k + 1] = s.y, T[z + k + 2] = s.z, T[z + k + 3] = 0), g === true && (s.fromBufferAttribute(V, X), T[z + k + 4] = s.x, T[z + k + 5] = s.y, T[z + k + 6] = s.z, T[z + k + 7] = 0), _ === true && (s.fromBufferAttribute(L, X), T[z + k + 8] = s.x, T[z + k + 9] = s.y, T[z + k + 10] = s.z, T[z + k + 11] = L.itemSize === 4 ? s.w : 1);
          }
        }
        f = { count: u, texture: C, size: new Ne(x, A) }, i.set(o, f), o.addEventListener("dispose", b);
      }
      if (a.isInstancedMesh === true && a.morphTexture !== null) l.getUniforms().setValue(n, "morphTexture", a.morphTexture, t);
      else {
        let p = 0;
        for (let _ = 0; _ < c.length; _++) p += c[_];
        let g = o.morphTargetsRelative ? 1 : 1 - p;
        l.getUniforms().setValue(n, "morphTargetBaseInfluence", g), l.getUniforms().setValue(n, "morphTargetInfluences", c);
      }
      l.getUniforms().setValue(n, "morphTargetsTexture", f.texture, t), l.getUniforms().setValue(n, "morphTargetsTextureSize", f.size);
    }
    return { update: r };
  }
  function u_(n, e, t, i) {
    let s = /* @__PURE__ */ new WeakMap();
    function r(l) {
      let c = i.render.frame, h = l.geometry, u = e.get(l, h);
      if (s.get(u) !== c && (e.update(u), s.set(u, c)), l.isInstancedMesh && (l.hasEventListener("dispose", o) === false && l.addEventListener("dispose", o), s.get(l) !== c && (t.update(l.instanceMatrix, n.ARRAY_BUFFER), l.instanceColor !== null && t.update(l.instanceColor, n.ARRAY_BUFFER), s.set(l, c))), l.isSkinnedMesh) {
        let f = l.skeleton;
        s.get(f) !== c && (f.update(), s.set(f, c));
      }
      return u;
    }
    function a() {
      s = /* @__PURE__ */ new WeakMap();
    }
    function o(l) {
      let c = l.target;
      c.removeEventListener("dispose", o), t.remove(c.instanceMatrix), c.instanceColor !== null && t.remove(c.instanceColor);
    }
    return { update: r, dispose: a };
  }
  var wd = new en(), ad = new ba(1, 1), Td = new da(), Ed = new Vo(), Ad = new ya(), od = [], ld = [], cd = new Float32Array(16), hd = new Float32Array(9), ud = new Float32Array(4);
  function Nr(n, e, t) {
    let i = n[0];
    if (i <= 0 || i > 0) return n;
    let s = e * t, r = od[s];
    if (r === void 0 && (r = new Float32Array(s), od[s] = r), e !== 0) {
      i.toArray(r, 0);
      for (let a = 1, o = 0; a !== e; ++a) o += t, n[a].toArray(r, o);
    }
    return r;
  }
  function Ht(n, e) {
    if (n.length !== e.length) return false;
    for (let t = 0, i = n.length; t < i; t++) if (n[t] !== e[t]) return false;
    return true;
  }
  function Wt(n, e) {
    for (let t = 0, i = e.length; t < i; t++) n[t] = e[t];
  }
  function ic(n, e) {
    let t = ld[e];
    t === void 0 && (t = new Int32Array(e), ld[e] = t);
    for (let i = 0; i !== e; ++i) t[i] = n.allocateTextureUnit();
    return t;
  }
  function f_(n, e) {
    let t = this.cache;
    t[0] !== e && (n.uniform1f(this.addr, e), t[0] = e);
  }
  function d_(n, e) {
    let t = this.cache;
    if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y) && (n.uniform2f(this.addr, e.x, e.y), t[0] = e.x, t[1] = e.y);
    else {
      if (Ht(t, e)) return;
      n.uniform2fv(this.addr, e), Wt(t, e);
    }
  }
  function p_(n, e) {
    let t = this.cache;
    if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z) && (n.uniform3f(this.addr, e.x, e.y, e.z), t[0] = e.x, t[1] = e.y, t[2] = e.z);
    else if (e.r !== void 0) (t[0] !== e.r || t[1] !== e.g || t[2] !== e.b) && (n.uniform3f(this.addr, e.r, e.g, e.b), t[0] = e.r, t[1] = e.g, t[2] = e.b);
    else {
      if (Ht(t, e)) return;
      n.uniform3fv(this.addr, e), Wt(t, e);
    }
  }
  function m_(n, e) {
    let t = this.cache;
    if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z || t[3] !== e.w) && (n.uniform4f(this.addr, e.x, e.y, e.z, e.w), t[0] = e.x, t[1] = e.y, t[2] = e.z, t[3] = e.w);
    else {
      if (Ht(t, e)) return;
      n.uniform4fv(this.addr, e), Wt(t, e);
    }
  }
  function g_(n, e) {
    let t = this.cache, i = e.elements;
    if (i === void 0) {
      if (Ht(t, e)) return;
      n.uniformMatrix2fv(this.addr, false, e), Wt(t, e);
    } else {
      if (Ht(t, i)) return;
      ud.set(i), n.uniformMatrix2fv(this.addr, false, ud), Wt(t, i);
    }
  }
  function __(n, e) {
    let t = this.cache, i = e.elements;
    if (i === void 0) {
      if (Ht(t, e)) return;
      n.uniformMatrix3fv(this.addr, false, e), Wt(t, e);
    } else {
      if (Ht(t, i)) return;
      hd.set(i), n.uniformMatrix3fv(this.addr, false, hd), Wt(t, i);
    }
  }
  function x_(n, e) {
    let t = this.cache, i = e.elements;
    if (i === void 0) {
      if (Ht(t, e)) return;
      n.uniformMatrix4fv(this.addr, false, e), Wt(t, e);
    } else {
      if (Ht(t, i)) return;
      cd.set(i), n.uniformMatrix4fv(this.addr, false, cd), Wt(t, i);
    }
  }
  function y_(n, e) {
    let t = this.cache;
    t[0] !== e && (n.uniform1i(this.addr, e), t[0] = e);
  }
  function v_(n, e) {
    let t = this.cache;
    if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y) && (n.uniform2i(this.addr, e.x, e.y), t[0] = e.x, t[1] = e.y);
    else {
      if (Ht(t, e)) return;
      n.uniform2iv(this.addr, e), Wt(t, e);
    }
  }
  function M_(n, e) {
    let t = this.cache;
    if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z) && (n.uniform3i(this.addr, e.x, e.y, e.z), t[0] = e.x, t[1] = e.y, t[2] = e.z);
    else {
      if (Ht(t, e)) return;
      n.uniform3iv(this.addr, e), Wt(t, e);
    }
  }
  function S_(n, e) {
    let t = this.cache;
    if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z || t[3] !== e.w) && (n.uniform4i(this.addr, e.x, e.y, e.z, e.w), t[0] = e.x, t[1] = e.y, t[2] = e.z, t[3] = e.w);
    else {
      if (Ht(t, e)) return;
      n.uniform4iv(this.addr, e), Wt(t, e);
    }
  }
  function b_(n, e) {
    let t = this.cache;
    t[0] !== e && (n.uniform1ui(this.addr, e), t[0] = e);
  }
  function w_(n, e) {
    let t = this.cache;
    if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y) && (n.uniform2ui(this.addr, e.x, e.y), t[0] = e.x, t[1] = e.y);
    else {
      if (Ht(t, e)) return;
      n.uniform2uiv(this.addr, e), Wt(t, e);
    }
  }
  function T_(n, e) {
    let t = this.cache;
    if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z) && (n.uniform3ui(this.addr, e.x, e.y, e.z), t[0] = e.x, t[1] = e.y, t[2] = e.z);
    else {
      if (Ht(t, e)) return;
      n.uniform3uiv(this.addr, e), Wt(t, e);
    }
  }
  function E_(n, e) {
    let t = this.cache;
    if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z || t[3] !== e.w) && (n.uniform4ui(this.addr, e.x, e.y, e.z, e.w), t[0] = e.x, t[1] = e.y, t[2] = e.z, t[3] = e.w);
    else {
      if (Ht(t, e)) return;
      n.uniform4uiv(this.addr, e), Wt(t, e);
    }
  }
  function A_(n, e, t) {
    let i = this.cache, s = t.allocateTextureUnit();
    i[0] !== s && (n.uniform1i(this.addr, s), i[0] = s);
    let r;
    this.type === n.SAMPLER_2D_SHADOW ? (ad.compareFunction = Ph, r = ad) : r = wd, t.setTexture2D(e || r, s);
  }
  function C_(n, e, t) {
    let i = this.cache, s = t.allocateTextureUnit();
    i[0] !== s && (n.uniform1i(this.addr, s), i[0] = s), t.setTexture3D(e || Ed, s);
  }
  function R_(n, e, t) {
    let i = this.cache, s = t.allocateTextureUnit();
    i[0] !== s && (n.uniform1i(this.addr, s), i[0] = s), t.setTextureCube(e || Ad, s);
  }
  function I_(n, e, t) {
    let i = this.cache, s = t.allocateTextureUnit();
    i[0] !== s && (n.uniform1i(this.addr, s), i[0] = s), t.setTexture2DArray(e || Td, s);
  }
  function P_(n) {
    switch (n) {
      case 5126:
        return f_;
      case 35664:
        return d_;
      case 35665:
        return p_;
      case 35666:
        return m_;
      case 35674:
        return g_;
      case 35675:
        return __;
      case 35676:
        return x_;
      case 5124:
      case 35670:
        return y_;
      case 35667:
      case 35671:
        return v_;
      case 35668:
      case 35672:
        return M_;
      case 35669:
      case 35673:
        return S_;
      case 5125:
        return b_;
      case 36294:
        return w_;
      case 36295:
        return T_;
      case 36296:
        return E_;
      case 35678:
      case 36198:
      case 36298:
      case 36306:
      case 35682:
        return A_;
      case 35679:
      case 36299:
      case 36307:
        return C_;
      case 35680:
      case 36300:
      case 36308:
      case 36293:
        return R_;
      case 36289:
      case 36303:
      case 36311:
      case 36292:
        return I_;
    }
  }
  function L_(n, e) {
    n.uniform1fv(this.addr, e);
  }
  function D_(n, e) {
    let t = Nr(e, this.size, 2);
    n.uniform2fv(this.addr, t);
  }
  function U_(n, e) {
    let t = Nr(e, this.size, 3);
    n.uniform3fv(this.addr, t);
  }
  function N_(n, e) {
    let t = Nr(e, this.size, 4);
    n.uniform4fv(this.addr, t);
  }
  function F_(n, e) {
    let t = Nr(e, this.size, 4);
    n.uniformMatrix2fv(this.addr, false, t);
  }
  function O_(n, e) {
    let t = Nr(e, this.size, 9);
    n.uniformMatrix3fv(this.addr, false, t);
  }
  function B_(n, e) {
    let t = Nr(e, this.size, 16);
    n.uniformMatrix4fv(this.addr, false, t);
  }
  function z_(n, e) {
    n.uniform1iv(this.addr, e);
  }
  function k_(n, e) {
    n.uniform2iv(this.addr, e);
  }
  function V_(n, e) {
    n.uniform3iv(this.addr, e);
  }
  function G_(n, e) {
    n.uniform4iv(this.addr, e);
  }
  function H_(n, e) {
    n.uniform1uiv(this.addr, e);
  }
  function W_(n, e) {
    n.uniform2uiv(this.addr, e);
  }
  function X_(n, e) {
    n.uniform3uiv(this.addr, e);
  }
  function Y_(n, e) {
    n.uniform4uiv(this.addr, e);
  }
  function q_(n, e, t) {
    let i = this.cache, s = e.length, r = ic(t, s);
    Ht(i, r) || (n.uniform1iv(this.addr, r), Wt(i, r));
    for (let a = 0; a !== s; ++a) t.setTexture2D(e[a] || wd, r[a]);
  }
  function Z_(n, e, t) {
    let i = this.cache, s = e.length, r = ic(t, s);
    Ht(i, r) || (n.uniform1iv(this.addr, r), Wt(i, r));
    for (let a = 0; a !== s; ++a) t.setTexture3D(e[a] || Ed, r[a]);
  }
  function J_(n, e, t) {
    let i = this.cache, s = e.length, r = ic(t, s);
    Ht(i, r) || (n.uniform1iv(this.addr, r), Wt(i, r));
    for (let a = 0; a !== s; ++a) t.setTextureCube(e[a] || Ad, r[a]);
  }
  function K_(n, e, t) {
    let i = this.cache, s = e.length, r = ic(t, s);
    Ht(i, r) || (n.uniform1iv(this.addr, r), Wt(i, r));
    for (let a = 0; a !== s; ++a) t.setTexture2DArray(e[a] || Td, r[a]);
  }
  function $_(n) {
    switch (n) {
      case 5126:
        return L_;
      case 35664:
        return D_;
      case 35665:
        return U_;
      case 35666:
        return N_;
      case 35674:
        return F_;
      case 35675:
        return O_;
      case 35676:
        return B_;
      case 5124:
      case 35670:
        return z_;
      case 35667:
      case 35671:
        return k_;
      case 35668:
      case 35672:
        return V_;
      case 35669:
      case 35673:
        return G_;
      case 5125:
        return H_;
      case 36294:
        return W_;
      case 36295:
        return X_;
      case 36296:
        return Y_;
      case 35678:
      case 36198:
      case 36298:
      case 36306:
      case 35682:
        return q_;
      case 35679:
      case 36299:
      case 36307:
        return Z_;
      case 35680:
      case 36300:
      case 36308:
      case 36293:
        return J_;
      case 36289:
      case 36303:
      case 36311:
      case 36292:
        return K_;
    }
  }
  var Wh = class {
    constructor(e, t, i) {
      this.id = e, this.addr = i, this.cache = [], this.type = t.type, this.setValue = P_(t.type);
    }
  }, Xh = class {
    constructor(e, t, i) {
      this.id = e, this.addr = i, this.cache = [], this.type = t.type, this.size = t.size, this.setValue = $_(t.type);
    }
  }, Yh = class {
    constructor(e) {
      this.id = e, this.seq = [], this.map = {};
    }
    setValue(e, t, i) {
      let s = this.seq;
      for (let r = 0, a = s.length; r !== a; ++r) {
        let o = s[r];
        o.setValue(e, t[o.id], i);
      }
    }
  }, Hh = /(\w+)(\])?(\[|\.)?/g;
  function fd(n, e) {
    n.seq.push(e), n.map[e.id] = e;
  }
  function j_(n, e, t) {
    let i = n.name, s = i.length;
    for (Hh.lastIndex = 0; ; ) {
      let r = Hh.exec(i), a = Hh.lastIndex, o = r[1], l = r[2] === "]", c = r[3];
      if (l && (o = o | 0), c === void 0 || c === "[" && a + 2 === s) {
        fd(t, c === void 0 ? new Wh(o, n, e) : new Xh(o, n, e));
        break;
      } else {
        let u = t.map[o];
        u === void 0 && (u = new Yh(o), fd(t, u)), t = u;
      }
    }
  }
  var Ur = class {
    constructor(e, t) {
      this.seq = [], this.map = {};
      let i = e.getProgramParameter(t, e.ACTIVE_UNIFORMS);
      for (let s = 0; s < i; ++s) {
        let r = e.getActiveUniform(t, s), a = e.getUniformLocation(t, r.name);
        j_(r, a, this);
      }
    }
    setValue(e, t, i, s) {
      let r = this.map[t];
      r !== void 0 && r.setValue(e, i, s);
    }
    setOptional(e, t, i) {
      let s = t[i];
      s !== void 0 && this.setValue(e, i, s);
    }
    static upload(e, t, i, s) {
      for (let r = 0, a = t.length; r !== a; ++r) {
        let o = t[r], l = i[o.id];
        l.needsUpdate !== false && o.setValue(e, l.value, s);
      }
    }
    static seqWithValue(e, t) {
      let i = [];
      for (let s = 0, r = e.length; s !== r; ++s) {
        let a = e[s];
        a.id in t && i.push(a);
      }
      return i;
    }
  };
  function dd(n, e, t) {
    let i = n.createShader(e);
    return n.shaderSource(i, t), n.compileShader(i), i;
  }
  var Q_ = 37297, ex = 0;
  function tx(n, e) {
    let t = n.split(`
`), i = [], s = Math.max(e - 6, 0), r = Math.min(e + 6, t.length);
    for (let a = s; a < r; a++) {
      let o = a + 1;
      i.push(`${o === e ? ">" : " "} ${o}: ${t[a]}`);
    }
    return i.join(`
`);
  }
  var pd = new Oe();
  function nx(n) {
    st._getMatrix(pd, st.workingColorSpace, n);
    let e = `mat3( ${pd.elements.map((t) => t.toFixed(4))} )`;
    switch (st.getTransfer(n)) {
      case ha:
        return [e, "LinearTransferOETF"];
      case pt:
        return [e, "sRGBTransferOETF"];
      default:
        return console.warn("THREE.WebGLProgram: Unsupported color space: ", n), [e, "LinearTransferOETF"];
    }
  }
  function md(n, e, t) {
    let i = n.getShaderParameter(e, n.COMPILE_STATUS), s = n.getShaderInfoLog(e).trim();
    if (i && s === "") return "";
    let r = /ERROR: 0:(\d+)/.exec(s);
    if (r) {
      let a = parseInt(r[1]);
      return t.toUpperCase() + `

` + s + `

` + tx(n.getShaderSource(e), a);
    } else return s;
  }
  function ix(n, e) {
    let t = nx(e);
    return [`vec4 ${n}( vec4 value ) {`, `	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`, "}"].join(`
`);
  }
  function sx(n, e) {
    let t;
    switch (e) {
      case Cf:
        t = "Linear";
        break;
      case Rf:
        t = "Reinhard";
        break;
      case If:
        t = "Cineon";
        break;
      case Pf:
        t = "ACESFilmic";
        break;
      case Df:
        t = "AgX";
        break;
      case Uf:
        t = "Neutral";
        break;
      case Lf:
        t = "Custom";
        break;
      default:
        console.warn("THREE.WebGLProgram: Unsupported toneMapping:", e), t = "Linear";
    }
    return "vec3 " + n + "( vec3 color ) { return " + t + "ToneMapping( color ); }";
  }
  var ec = new D();
  function rx() {
    st.getLuminanceCoefficients(ec);
    let n = ec.x.toFixed(4), e = ec.y.toFixed(4), t = ec.z.toFixed(4);
    return ["float luminance( const in vec3 rgb ) {", `	const vec3 weights = vec3( ${n}, ${e}, ${t} );`, "	return dot( weights, rgb );", "}"].join(`
`);
  }
  function ax(n) {
    return [n.extensionClipCullDistance ? "#extension GL_ANGLE_clip_cull_distance : require" : "", n.extensionMultiDraw ? "#extension GL_ANGLE_multi_draw : require" : ""].filter(Fa).join(`
`);
  }
  function ox(n) {
    let e = [];
    for (let t in n) {
      let i = n[t];
      i !== false && e.push("#define " + t + " " + i);
    }
    return e.join(`
`);
  }
  function lx(n, e) {
    let t = {}, i = n.getProgramParameter(e, n.ACTIVE_ATTRIBUTES);
    for (let s = 0; s < i; s++) {
      let r = n.getActiveAttrib(e, s), a = r.name, o = 1;
      r.type === n.FLOAT_MAT2 && (o = 2), r.type === n.FLOAT_MAT3 && (o = 3), r.type === n.FLOAT_MAT4 && (o = 4), t[a] = { type: r.type, location: n.getAttribLocation(e, a), locationSize: o };
    }
    return t;
  }
  function Fa(n) {
    return n !== "";
  }
  function gd(n, e) {
    let t = e.numSpotLightShadows + e.numSpotLightMaps - e.numSpotLightShadowsWithMaps;
    return n.replace(/NUM_DIR_LIGHTS/g, e.numDirLights).replace(/NUM_SPOT_LIGHTS/g, e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g, e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g, t).replace(/NUM_RECT_AREA_LIGHTS/g, e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g, e.numPointLights).replace(/NUM_HEMI_LIGHTS/g, e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g, e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g, e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g, e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g, e.numPointLightShadows);
  }
  function _d(n, e) {
    return n.replace(/NUM_CLIPPING_PLANES/g, e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g, e.numClippingPlanes - e.numClipIntersection);
  }
  var cx = /^[ \t]*#include +<([\w\d./]+)>/gm;
  function qh(n) {
    return n.replace(cx, ux);
  }
  var hx = /* @__PURE__ */ new Map();
  function ux(n, e) {
    let t = qe[e];
    if (t === void 0) {
      let i = hx.get(e);
      if (i !== void 0) t = qe[i], console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.', e, i);
      else throw new Error("Can not resolve #include <" + e + ">");
    }
    return qh(t);
  }
  var fx = /#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;
  function xd(n) {
    return n.replace(fx, dx);
  }
  function dx(n, e, t, i) {
    let s = "";
    for (let r = parseInt(e); r < parseInt(t); r++) s += i.replace(/\[\s*i\s*\]/g, "[ " + r + " ]").replace(/UNROLLED_LOOP_INDEX/g, r);
    return s;
  }
  function yd(n) {
    let e = `precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;
    return n.precision === "highp" ? e += `
#define HIGH_PRECISION` : n.precision === "mediump" ? e += `
#define MEDIUM_PRECISION` : n.precision === "lowp" && (e += `
#define LOW_PRECISION`), e;
  }
  function px(n) {
    let e = "SHADOWMAP_TYPE_BASIC";
    return n.shadowMapType === _h ? e = "SHADOWMAP_TYPE_PCF" : n.shadowMapType === ol ? e = "SHADOWMAP_TYPE_PCF_SOFT" : n.shadowMapType === ni && (e = "SHADOWMAP_TYPE_VSM"), e;
  }
  function mx(n) {
    let e = "ENVMAP_TYPE_CUBE";
    if (n.envMap) switch (n.envMapMode) {
      case Ns:
      case Fs:
        e = "ENVMAP_TYPE_CUBE";
        break;
      case Ra:
        e = "ENVMAP_TYPE_CUBE_UV";
        break;
    }
    return e;
  }
  function gx(n) {
    let e = "ENVMAP_MODE_REFLECTION";
    return n.envMap && n.envMapMode === Fs && (e = "ENVMAP_MODE_REFRACTION"), e;
  }
  function _x(n) {
    let e = "ENVMAP_BLENDING_NONE";
    if (n.envMap) switch (n.combine) {
      case ml:
        e = "ENVMAP_BLENDING_MULTIPLY";
        break;
      case Ef:
        e = "ENVMAP_BLENDING_MIX";
        break;
      case Af:
        e = "ENVMAP_BLENDING_ADD";
        break;
    }
    return e;
  }
  function xx(n) {
    let e = n.envMapCubeUVHeight;
    if (e === null) return null;
    let t = Math.log2(e) - 2, i = 1 / e;
    return { texelWidth: 1 / (3 * Math.max(Math.pow(2, t), 112)), texelHeight: i, maxMip: t };
  }
  function yx(n, e, t, i) {
    let s = n.getContext(), r = t.defines, a = t.vertexShader, o = t.fragmentShader, l = px(t), c = mx(t), h = gx(t), u = _x(t), f = xx(t), p = ax(t), g = ox(r), _ = s.createProgram(), m, d, w = t.glslVersion ? "#version " + t.glslVersion + `
` : "";
    t.isRawShaderMaterial ? (m = ["#define SHADER_TYPE " + t.shaderType, "#define SHADER_NAME " + t.shaderName, g].filter(Fa).join(`
`), m.length > 0 && (m += `
`), d = ["#define SHADER_TYPE " + t.shaderType, "#define SHADER_NAME " + t.shaderName, g].filter(Fa).join(`
`), d.length > 0 && (d += `
`)) : (m = [yd(t), "#define SHADER_TYPE " + t.shaderType, "#define SHADER_NAME " + t.shaderName, g, t.extensionClipCullDistance ? "#define USE_CLIP_DISTANCE" : "", t.batching ? "#define USE_BATCHING" : "", t.batchingColor ? "#define USE_BATCHING_COLOR" : "", t.instancing ? "#define USE_INSTANCING" : "", t.instancingColor ? "#define USE_INSTANCING_COLOR" : "", t.instancingMorph ? "#define USE_INSTANCING_MORPH" : "", t.useFog && t.fog ? "#define USE_FOG" : "", t.useFog && t.fogExp2 ? "#define FOG_EXP2" : "", t.map ? "#define USE_MAP" : "", t.envMap ? "#define USE_ENVMAP" : "", t.envMap ? "#define " + h : "", t.lightMap ? "#define USE_LIGHTMAP" : "", t.aoMap ? "#define USE_AOMAP" : "", t.bumpMap ? "#define USE_BUMPMAP" : "", t.normalMap ? "#define USE_NORMALMAP" : "", t.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "", t.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "", t.displacementMap ? "#define USE_DISPLACEMENTMAP" : "", t.emissiveMap ? "#define USE_EMISSIVEMAP" : "", t.anisotropy ? "#define USE_ANISOTROPY" : "", t.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "", t.clearcoatMap ? "#define USE_CLEARCOATMAP" : "", t.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "", t.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "", t.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "", t.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "", t.specularMap ? "#define USE_SPECULARMAP" : "", t.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "", t.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "", t.roughnessMap ? "#define USE_ROUGHNESSMAP" : "", t.metalnessMap ? "#define USE_METALNESSMAP" : "", t.alphaMap ? "#define USE_ALPHAMAP" : "", t.alphaHash ? "#define USE_ALPHAHASH" : "", t.transmission ? "#define USE_TRANSMISSION" : "", t.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "", t.thicknessMap ? "#define USE_THICKNESSMAP" : "", t.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "", t.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "", t.mapUv ? "#define MAP_UV " + t.mapUv : "", t.alphaMapUv ? "#define ALPHAMAP_UV " + t.alphaMapUv : "", t.lightMapUv ? "#define LIGHTMAP_UV " + t.lightMapUv : "", t.aoMapUv ? "#define AOMAP_UV " + t.aoMapUv : "", t.emissiveMapUv ? "#define EMISSIVEMAP_UV " + t.emissiveMapUv : "", t.bumpMapUv ? "#define BUMPMAP_UV " + t.bumpMapUv : "", t.normalMapUv ? "#define NORMALMAP_UV " + t.normalMapUv : "", t.displacementMapUv ? "#define DISPLACEMENTMAP_UV " + t.displacementMapUv : "", t.metalnessMapUv ? "#define METALNESSMAP_UV " + t.metalnessMapUv : "", t.roughnessMapUv ? "#define ROUGHNESSMAP_UV " + t.roughnessMapUv : "", t.anisotropyMapUv ? "#define ANISOTROPYMAP_UV " + t.anisotropyMapUv : "", t.clearcoatMapUv ? "#define CLEARCOATMAP_UV " + t.clearcoatMapUv : "", t.clearcoatNormalMapUv ? "#define CLEARCOAT_NORMALMAP_UV " + t.clearcoatNormalMapUv : "", t.clearcoatRoughnessMapUv ? "#define CLEARCOAT_ROUGHNESSMAP_UV " + t.clearcoatRoughnessMapUv : "", t.iridescenceMapUv ? "#define IRIDESCENCEMAP_UV " + t.iridescenceMapUv : "", t.iridescenceThicknessMapUv ? "#define IRIDESCENCE_THICKNESSMAP_UV " + t.iridescenceThicknessMapUv : "", t.sheenColorMapUv ? "#define SHEEN_COLORMAP_UV " + t.sheenColorMapUv : "", t.sheenRoughnessMapUv ? "#define SHEEN_ROUGHNESSMAP_UV " + t.sheenRoughnessMapUv : "", t.specularMapUv ? "#define SPECULARMAP_UV " + t.specularMapUv : "", t.specularColorMapUv ? "#define SPECULAR_COLORMAP_UV " + t.specularColorMapUv : "", t.specularIntensityMapUv ? "#define SPECULAR_INTENSITYMAP_UV " + t.specularIntensityMapUv : "", t.transmissionMapUv ? "#define TRANSMISSIONMAP_UV " + t.transmissionMapUv : "", t.thicknessMapUv ? "#define THICKNESSMAP_UV " + t.thicknessMapUv : "", t.vertexTangents && t.flatShading === false ? "#define USE_TANGENT" : "", t.vertexColors ? "#define USE_COLOR" : "", t.vertexAlphas ? "#define USE_COLOR_ALPHA" : "", t.vertexUv1s ? "#define USE_UV1" : "", t.vertexUv2s ? "#define USE_UV2" : "", t.vertexUv3s ? "#define USE_UV3" : "", t.pointsUvs ? "#define USE_POINTS_UV" : "", t.flatShading ? "#define FLAT_SHADED" : "", t.skinning ? "#define USE_SKINNING" : "", t.morphTargets ? "#define USE_MORPHTARGETS" : "", t.morphNormals && t.flatShading === false ? "#define USE_MORPHNORMALS" : "", t.morphColors ? "#define USE_MORPHCOLORS" : "", t.morphTargetsCount > 0 ? "#define MORPHTARGETS_TEXTURE_STRIDE " + t.morphTextureStride : "", t.morphTargetsCount > 0 ? "#define MORPHTARGETS_COUNT " + t.morphTargetsCount : "", t.doubleSided ? "#define DOUBLE_SIDED" : "", t.flipSided ? "#define FLIP_SIDED" : "", t.shadowMapEnabled ? "#define USE_SHADOWMAP" : "", t.shadowMapEnabled ? "#define " + l : "", t.sizeAttenuation ? "#define USE_SIZEATTENUATION" : "", t.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "", t.logarithmicDepthBuffer ? "#define USE_LOGDEPTHBUF" : "", t.reverseDepthBuffer ? "#define USE_REVERSEDEPTHBUF" : "", "uniform mat4 modelMatrix;", "uniform mat4 modelViewMatrix;", "uniform mat4 projectionMatrix;", "uniform mat4 viewMatrix;", "uniform mat3 normalMatrix;", "uniform vec3 cameraPosition;", "uniform bool isOrthographic;", "#ifdef USE_INSTANCING", "	attribute mat4 instanceMatrix;", "#endif", "#ifdef USE_INSTANCING_COLOR", "	attribute vec3 instanceColor;", "#endif", "#ifdef USE_INSTANCING_MORPH", "	uniform sampler2D morphTexture;", "#endif", "attribute vec3 position;", "attribute vec3 normal;", "attribute vec2 uv;", "#ifdef USE_UV1", "	attribute vec2 uv1;", "#endif", "#ifdef USE_UV2", "	attribute vec2 uv2;", "#endif", "#ifdef USE_UV3", "	attribute vec2 uv3;", "#endif", "#ifdef USE_TANGENT", "	attribute vec4 tangent;", "#endif", "#if defined( USE_COLOR_ALPHA )", "	attribute vec4 color;", "#elif defined( USE_COLOR )", "	attribute vec3 color;", "#endif", "#ifdef USE_SKINNING", "	attribute vec4 skinIndex;", "	attribute vec4 skinWeight;", "#endif", `
`].filter(Fa).join(`
`), d = [yd(t), "#define SHADER_TYPE " + t.shaderType, "#define SHADER_NAME " + t.shaderName, g, t.useFog && t.fog ? "#define USE_FOG" : "", t.useFog && t.fogExp2 ? "#define FOG_EXP2" : "", t.alphaToCoverage ? "#define ALPHA_TO_COVERAGE" : "", t.map ? "#define USE_MAP" : "", t.matcap ? "#define USE_MATCAP" : "", t.envMap ? "#define USE_ENVMAP" : "", t.envMap ? "#define " + c : "", t.envMap ? "#define " + h : "", t.envMap ? "#define " + u : "", f ? "#define CUBEUV_TEXEL_WIDTH " + f.texelWidth : "", f ? "#define CUBEUV_TEXEL_HEIGHT " + f.texelHeight : "", f ? "#define CUBEUV_MAX_MIP " + f.maxMip + ".0" : "", t.lightMap ? "#define USE_LIGHTMAP" : "", t.aoMap ? "#define USE_AOMAP" : "", t.bumpMap ? "#define USE_BUMPMAP" : "", t.normalMap ? "#define USE_NORMALMAP" : "", t.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "", t.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "", t.emissiveMap ? "#define USE_EMISSIVEMAP" : "", t.anisotropy ? "#define USE_ANISOTROPY" : "", t.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "", t.clearcoat ? "#define USE_CLEARCOAT" : "", t.clearcoatMap ? "#define USE_CLEARCOATMAP" : "", t.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "", t.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "", t.dispersion ? "#define USE_DISPERSION" : "", t.iridescence ? "#define USE_IRIDESCENCE" : "", t.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "", t.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "", t.specularMap ? "#define USE_SPECULARMAP" : "", t.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "", t.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "", t.roughnessMap ? "#define USE_ROUGHNESSMAP" : "", t.metalnessMap ? "#define USE_METALNESSMAP" : "", t.alphaMap ? "#define USE_ALPHAMAP" : "", t.alphaTest ? "#define USE_ALPHATEST" : "", t.alphaHash ? "#define USE_ALPHAHASH" : "", t.sheen ? "#define USE_SHEEN" : "", t.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "", t.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "", t.transmission ? "#define USE_TRANSMISSION" : "", t.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "", t.thicknessMap ? "#define USE_THICKNESSMAP" : "", t.vertexTangents && t.flatShading === false ? "#define USE_TANGENT" : "", t.vertexColors || t.instancingColor || t.batchingColor ? "#define USE_COLOR" : "", t.vertexAlphas ? "#define USE_COLOR_ALPHA" : "", t.vertexUv1s ? "#define USE_UV1" : "", t.vertexUv2s ? "#define USE_UV2" : "", t.vertexUv3s ? "#define USE_UV3" : "", t.pointsUvs ? "#define USE_POINTS_UV" : "", t.gradientMap ? "#define USE_GRADIENTMAP" : "", t.flatShading ? "#define FLAT_SHADED" : "", t.doubleSided ? "#define DOUBLE_SIDED" : "", t.flipSided ? "#define FLIP_SIDED" : "", t.shadowMapEnabled ? "#define USE_SHADOWMAP" : "", t.shadowMapEnabled ? "#define " + l : "", t.premultipliedAlpha ? "#define PREMULTIPLIED_ALPHA" : "", t.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "", t.decodeVideoTexture ? "#define DECODE_VIDEO_TEXTURE" : "", t.decodeVideoTextureEmissive ? "#define DECODE_VIDEO_TEXTURE_EMISSIVE" : "", t.logarithmicDepthBuffer ? "#define USE_LOGDEPTHBUF" : "", t.reverseDepthBuffer ? "#define USE_REVERSEDEPTHBUF" : "", "uniform mat4 viewMatrix;", "uniform vec3 cameraPosition;", "uniform bool isOrthographic;", t.toneMapping !== Li ? "#define TONE_MAPPING" : "", t.toneMapping !== Li ? qe.tonemapping_pars_fragment : "", t.toneMapping !== Li ? sx("toneMapping", t.toneMapping) : "", t.dithering ? "#define DITHERING" : "", t.opaque ? "#define OPAQUE" : "", qe.colorspace_pars_fragment, ix("linearToOutputTexel", t.outputColorSpace), rx(), t.useDepthPacking ? "#define DEPTH_PACKING " + t.depthPacking : "", `
`].filter(Fa).join(`
`)), a = qh(a), a = gd(a, t), a = _d(a, t), o = qh(o), o = gd(o, t), o = _d(o, t), a = xd(a), o = xd(o), t.isRawShaderMaterial !== true && (w = `#version 300 es
`, m = [p, "#define attribute in", "#define varying out", "#define texture2D texture"].join(`
`) + `
` + m, d = ["#define varying in", t.glslVersion === Lh ? "" : "layout(location = 0) out highp vec4 pc_fragColor;", t.glslVersion === Lh ? "" : "#define gl_FragColor pc_fragColor", "#define gl_FragDepthEXT gl_FragDepth", "#define texture2D texture", "#define textureCube texture", "#define texture2DProj textureProj", "#define texture2DLodEXT textureLod", "#define texture2DProjLodEXT textureProjLod", "#define textureCubeLodEXT textureLod", "#define texture2DGradEXT textureGrad", "#define texture2DProjGradEXT textureProjGrad", "#define textureCubeGradEXT textureGrad"].join(`
`) + `
` + d);
    let v = w + m + a, x = w + d + o, A = dd(s, s.VERTEX_SHADER, v), T = dd(s, s.FRAGMENT_SHADER, x);
    s.attachShader(_, A), s.attachShader(_, T), t.index0AttributeName !== void 0 ? s.bindAttribLocation(_, 0, t.index0AttributeName) : t.morphTargets === true && s.bindAttribLocation(_, 0, "position"), s.linkProgram(_);
    function C(R) {
      if (n.debug.checkShaderErrors) {
        let V = s.getProgramInfoLog(_).trim(), L = s.getShaderInfoLog(A).trim(), z = s.getShaderInfoLog(T).trim(), X = true, k = true;
        if (s.getProgramParameter(_, s.LINK_STATUS) === false) if (X = false, typeof n.debug.onShaderError == "function") n.debug.onShaderError(s, _, A, T);
        else {
          let j = md(s, A, "vertex"), W = md(s, T, "fragment");
          console.error("THREE.WebGLProgram: Shader Error " + s.getError() + " - VALIDATE_STATUS " + s.getProgramParameter(_, s.VALIDATE_STATUS) + `

Material Name: ` + R.name + `
Material Type: ` + R.type + `

Program Info Log: ` + V + `
` + j + `
` + W);
        }
        else V !== "" ? console.warn("THREE.WebGLProgram: Program Info Log:", V) : (L === "" || z === "") && (k = false);
        k && (R.diagnostics = { runnable: X, programLog: V, vertexShader: { log: L, prefix: m }, fragmentShader: { log: z, prefix: d } });
      }
      s.deleteShader(A), s.deleteShader(T), I = new Ur(s, _), b = lx(s, _);
    }
    let I;
    this.getUniforms = function() {
      return I === void 0 && C(this), I;
    };
    let b;
    this.getAttributes = function() {
      return b === void 0 && C(this), b;
    };
    let M = t.rendererExtensionParallelShaderCompile === false;
    return this.isReady = function() {
      return M === false && (M = s.getProgramParameter(_, Q_)), M;
    }, this.destroy = function() {
      i.releaseStatesOfProgram(this), s.deleteProgram(_), this.program = void 0;
    }, this.type = t.shaderType, this.name = t.shaderName, this.id = ex++, this.cacheKey = e, this.usedTimes = 1, this.program = _, this.vertexShader = A, this.fragmentShader = T, this;
  }
  var vx = 0, Zh = class {
    constructor() {
      this.shaderCache = /* @__PURE__ */ new Map(), this.materialCache = /* @__PURE__ */ new Map();
    }
    update(e) {
      let t = e.vertexShader, i = e.fragmentShader, s = this._getShaderStage(t), r = this._getShaderStage(i), a = this._getShaderCacheForMaterial(e);
      return a.has(s) === false && (a.add(s), s.usedTimes++), a.has(r) === false && (a.add(r), r.usedTimes++), this;
    }
    remove(e) {
      let t = this.materialCache.get(e);
      for (let i of t) i.usedTimes--, i.usedTimes === 0 && this.shaderCache.delete(i.code);
      return this.materialCache.delete(e), this;
    }
    getVertexShaderID(e) {
      return this._getShaderStage(e.vertexShader).id;
    }
    getFragmentShaderID(e) {
      return this._getShaderStage(e.fragmentShader).id;
    }
    dispose() {
      this.shaderCache.clear(), this.materialCache.clear();
    }
    _getShaderCacheForMaterial(e) {
      let t = this.materialCache, i = t.get(e);
      return i === void 0 && (i = /* @__PURE__ */ new Set(), t.set(e, i)), i;
    }
    _getShaderStage(e) {
      let t = this.shaderCache, i = t.get(e);
      return i === void 0 && (i = new Jh(e), t.set(e, i)), i;
    }
  }, Jh = class {
    constructor(e) {
      this.id = vx++, this.code = e, this.usedTimes = 0;
    }
  };
  function Mx(n, e, t, i, s, r, a) {
    let o = new ma(), l = new Zh(), c = /* @__PURE__ */ new Set(), h = [], u = s.logarithmicDepthBuffer, f = s.vertexTextures, p = s.precision, g = { MeshDepthMaterial: "depth", MeshDistanceMaterial: "distanceRGBA", MeshNormalMaterial: "normal", MeshBasicMaterial: "basic", MeshLambertMaterial: "lambert", MeshPhongMaterial: "phong", MeshToonMaterial: "toon", MeshStandardMaterial: "physical", MeshPhysicalMaterial: "physical", MeshMatcapMaterial: "matcap", LineBasicMaterial: "basic", LineDashedMaterial: "dashed", PointsMaterial: "points", ShadowMaterial: "shadow", SpriteMaterial: "sprite" };
    function _(b) {
      return c.add(b), b === 0 ? "uv" : `uv${b}`;
    }
    function m(b, M, R, V, L) {
      let z = V.fog, X = L.geometry, k = b.isMeshStandardMaterial ? V.environment : null, j = (b.isMeshStandardMaterial ? t : e).get(b.envMap || k), W = j && j.mapping === Ra ? j.image.height : null, se = g[b.type];
      b.precision !== null && (p = s.getMaxPrecision(b.precision), p !== b.precision && console.warn("THREE.WebGLProgram.getParameters:", b.precision, "not supported, using", p, "instead."));
      let re = X.morphAttributes.position || X.morphAttributes.normal || X.morphAttributes.color, ae = re !== void 0 ? re.length : 0, Se = 0;
      X.morphAttributes.position !== void 0 && (Se = 1), X.morphAttributes.normal !== void 0 && (Se = 2), X.morphAttributes.color !== void 0 && (Se = 3);
      let Be, q, ee, oe;
      if (se) {
        let ft = ri[se];
        Be = ft.vertexShader, q = ft.fragmentShader;
      } else Be = b.vertexShader, q = b.fragmentShader, l.update(b), ee = l.getVertexShaderID(b), oe = l.getFragmentShaderID(b);
      let ne = n.getRenderTarget(), Me = n.state.buffers.depth.getReversed(), He = L.isInstancedMesh === true, we = L.isBatchedMesh === true, at = !!b.map, tt = !!b.matcap, We = !!j, P = !!b.aoMap, St = !!b.lightMap, Ze = !!b.bumpMap, Xe = !!b.normalMap, _e = !!b.displacementMap, ot = !!b.emissiveMap, Te = !!b.metalnessMap, E = !!b.roughnessMap, y = b.anisotropy > 0, B = b.clearcoat > 0, K = b.dispersion > 0, Q = b.iridescence > 0, Z = b.sheen > 0, be = b.transmission > 0, le = y && !!b.anisotropyMap, pe = B && !!b.clearcoatMap, nt = B && !!b.clearcoatNormalMap, ie = B && !!b.clearcoatRoughnessMap, xe = Q && !!b.iridescenceMap, Pe = Q && !!b.iridescenceThicknessMap, De = Z && !!b.sheenColorMap, ye = Z && !!b.sheenRoughnessMap, Qe = !!b.specularMap, Ye = !!b.specularColorMap, bt = !!b.specularIntensityMap, U = be && !!b.transmissionMap, he = be && !!b.thicknessMap, Y = !!b.gradientMap, $ = !!b.alphaMap, me = b.alphaTest > 0, de = !!b.alphaHash, Ve = !!b.extensions, Ut = Li;
      b.toneMapped && (ne === null || ne.isXRRenderTarget === true) && (Ut = n.toneMapping);
      let on = { shaderID: se, shaderType: b.type, shaderName: b.name, vertexShader: Be, fragmentShader: q, defines: b.defines, customVertexShaderID: ee, customFragmentShaderID: oe, isRawShaderMaterial: b.isRawShaderMaterial === true, glslVersion: b.glslVersion, precision: p, batching: we, batchingColor: we && L._colorsTexture !== null, instancing: He, instancingColor: He && L.instanceColor !== null, instancingMorph: He && L.morphTexture !== null, supportsVertexTextures: f, outputColorSpace: ne === null ? n.outputColorSpace : ne.isXRRenderTarget === true ? ne.texture.colorSpace : Cs, alphaToCoverage: !!b.alphaToCoverage, map: at, matcap: tt, envMap: We, envMapMode: We && j.mapping, envMapCubeUVHeight: W, aoMap: P, lightMap: St, bumpMap: Ze, normalMap: Xe, displacementMap: f && _e, emissiveMap: ot, normalMapObjectSpace: Xe && b.normalMapType === Bf, normalMapTangentSpace: Xe && b.normalMapType === Kl, metalnessMap: Te, roughnessMap: E, anisotropy: y, anisotropyMap: le, clearcoat: B, clearcoatMap: pe, clearcoatNormalMap: nt, clearcoatRoughnessMap: ie, dispersion: K, iridescence: Q, iridescenceMap: xe, iridescenceThicknessMap: Pe, sheen: Z, sheenColorMap: De, sheenRoughnessMap: ye, specularMap: Qe, specularColorMap: Ye, specularIntensityMap: bt, transmission: be, transmissionMap: U, thicknessMap: he, gradientMap: Y, opaque: b.transparent === false && b.blending === ws && b.alphaToCoverage === false, alphaMap: $, alphaTest: me, alphaHash: de, combine: b.combine, mapUv: at && _(b.map.channel), aoMapUv: P && _(b.aoMap.channel), lightMapUv: St && _(b.lightMap.channel), bumpMapUv: Ze && _(b.bumpMap.channel), normalMapUv: Xe && _(b.normalMap.channel), displacementMapUv: _e && _(b.displacementMap.channel), emissiveMapUv: ot && _(b.emissiveMap.channel), metalnessMapUv: Te && _(b.metalnessMap.channel), roughnessMapUv: E && _(b.roughnessMap.channel), anisotropyMapUv: le && _(b.anisotropyMap.channel), clearcoatMapUv: pe && _(b.clearcoatMap.channel), clearcoatNormalMapUv: nt && _(b.clearcoatNormalMap.channel), clearcoatRoughnessMapUv: ie && _(b.clearcoatRoughnessMap.channel), iridescenceMapUv: xe && _(b.iridescenceMap.channel), iridescenceThicknessMapUv: Pe && _(b.iridescenceThicknessMap.channel), sheenColorMapUv: De && _(b.sheenColorMap.channel), sheenRoughnessMapUv: ye && _(b.sheenRoughnessMap.channel), specularMapUv: Qe && _(b.specularMap.channel), specularColorMapUv: Ye && _(b.specularColorMap.channel), specularIntensityMapUv: bt && _(b.specularIntensityMap.channel), transmissionMapUv: U && _(b.transmissionMap.channel), thicknessMapUv: he && _(b.thicknessMap.channel), alphaMapUv: $ && _(b.alphaMap.channel), vertexTangents: !!X.attributes.tangent && (Xe || y), vertexColors: b.vertexColors, vertexAlphas: b.vertexColors === true && !!X.attributes.color && X.attributes.color.itemSize === 4, pointsUvs: L.isPoints === true && !!X.attributes.uv && (at || $), fog: !!z, useFog: b.fog === true, fogExp2: !!z && z.isFogExp2, flatShading: b.flatShading === true, sizeAttenuation: b.sizeAttenuation === true, logarithmicDepthBuffer: u, reverseDepthBuffer: Me, skinning: L.isSkinnedMesh === true, morphTargets: X.morphAttributes.position !== void 0, morphNormals: X.morphAttributes.normal !== void 0, morphColors: X.morphAttributes.color !== void 0, morphTargetsCount: ae, morphTextureStride: Se, numDirLights: M.directional.length, numPointLights: M.point.length, numSpotLights: M.spot.length, numSpotLightMaps: M.spotLightMap.length, numRectAreaLights: M.rectArea.length, numHemiLights: M.hemi.length, numDirLightShadows: M.directionalShadowMap.length, numPointLightShadows: M.pointShadowMap.length, numSpotLightShadows: M.spotShadowMap.length, numSpotLightShadowsWithMaps: M.numSpotLightShadowsWithMaps, numLightProbes: M.numLightProbes, numClippingPlanes: a.numPlanes, numClipIntersection: a.numIntersection, dithering: b.dithering, shadowMapEnabled: n.shadowMap.enabled && R.length > 0, shadowMapType: n.shadowMap.type, toneMapping: Ut, decodeVideoTexture: at && b.map.isVideoTexture === true && st.getTransfer(b.map.colorSpace) === pt, decodeVideoTextureEmissive: ot && b.emissiveMap.isVideoTexture === true && st.getTransfer(b.emissiveMap.colorSpace) === pt, premultipliedAlpha: b.premultipliedAlpha, doubleSided: b.side === En, flipSided: b.side === tn, useDepthPacking: b.depthPacking >= 0, depthPacking: b.depthPacking || 0, index0AttributeName: b.index0AttributeName, extensionClipCullDistance: Ve && b.extensions.clipCullDistance === true && i.has("WEBGL_clip_cull_distance"), extensionMultiDraw: (Ve && b.extensions.multiDraw === true || we) && i.has("WEBGL_multi_draw"), rendererExtensionParallelShaderCompile: i.has("KHR_parallel_shader_compile"), customProgramCacheKey: b.customProgramCacheKey() };
      return on.vertexUv1s = c.has(1), on.vertexUv2s = c.has(2), on.vertexUv3s = c.has(3), c.clear(), on;
    }
    function d(b) {
      let M = [];
      if (b.shaderID ? M.push(b.shaderID) : (M.push(b.customVertexShaderID), M.push(b.customFragmentShaderID)), b.defines !== void 0) for (let R in b.defines) M.push(R), M.push(b.defines[R]);
      return b.isRawShaderMaterial === false && (w(M, b), v(M, b), M.push(n.outputColorSpace)), M.push(b.customProgramCacheKey), M.join();
    }
    function w(b, M) {
      b.push(M.precision), b.push(M.outputColorSpace), b.push(M.envMapMode), b.push(M.envMapCubeUVHeight), b.push(M.mapUv), b.push(M.alphaMapUv), b.push(M.lightMapUv), b.push(M.aoMapUv), b.push(M.bumpMapUv), b.push(M.normalMapUv), b.push(M.displacementMapUv), b.push(M.emissiveMapUv), b.push(M.metalnessMapUv), b.push(M.roughnessMapUv), b.push(M.anisotropyMapUv), b.push(M.clearcoatMapUv), b.push(M.clearcoatNormalMapUv), b.push(M.clearcoatRoughnessMapUv), b.push(M.iridescenceMapUv), b.push(M.iridescenceThicknessMapUv), b.push(M.sheenColorMapUv), b.push(M.sheenRoughnessMapUv), b.push(M.specularMapUv), b.push(M.specularColorMapUv), b.push(M.specularIntensityMapUv), b.push(M.transmissionMapUv), b.push(M.thicknessMapUv), b.push(M.combine), b.push(M.fogExp2), b.push(M.sizeAttenuation), b.push(M.morphTargetsCount), b.push(M.morphAttributeCount), b.push(M.numDirLights), b.push(M.numPointLights), b.push(M.numSpotLights), b.push(M.numSpotLightMaps), b.push(M.numHemiLights), b.push(M.numRectAreaLights), b.push(M.numDirLightShadows), b.push(M.numPointLightShadows), b.push(M.numSpotLightShadows), b.push(M.numSpotLightShadowsWithMaps), b.push(M.numLightProbes), b.push(M.shadowMapType), b.push(M.toneMapping), b.push(M.numClippingPlanes), b.push(M.numClipIntersection), b.push(M.depthPacking);
    }
    function v(b, M) {
      o.disableAll(), M.supportsVertexTextures && o.enable(0), M.instancing && o.enable(1), M.instancingColor && o.enable(2), M.instancingMorph && o.enable(3), M.matcap && o.enable(4), M.envMap && o.enable(5), M.normalMapObjectSpace && o.enable(6), M.normalMapTangentSpace && o.enable(7), M.clearcoat && o.enable(8), M.iridescence && o.enable(9), M.alphaTest && o.enable(10), M.vertexColors && o.enable(11), M.vertexAlphas && o.enable(12), M.vertexUv1s && o.enable(13), M.vertexUv2s && o.enable(14), M.vertexUv3s && o.enable(15), M.vertexTangents && o.enable(16), M.anisotropy && o.enable(17), M.alphaHash && o.enable(18), M.batching && o.enable(19), M.dispersion && o.enable(20), M.batchingColor && o.enable(21), b.push(o.mask), o.disableAll(), M.fog && o.enable(0), M.useFog && o.enable(1), M.flatShading && o.enable(2), M.logarithmicDepthBuffer && o.enable(3), M.reverseDepthBuffer && o.enable(4), M.skinning && o.enable(5), M.morphTargets && o.enable(6), M.morphNormals && o.enable(7), M.morphColors && o.enable(8), M.premultipliedAlpha && o.enable(9), M.shadowMapEnabled && o.enable(10), M.doubleSided && o.enable(11), M.flipSided && o.enable(12), M.useDepthPacking && o.enable(13), M.dithering && o.enable(14), M.transmission && o.enable(15), M.sheen && o.enable(16), M.opaque && o.enable(17), M.pointsUvs && o.enable(18), M.decodeVideoTexture && o.enable(19), M.decodeVideoTextureEmissive && o.enable(20), M.alphaToCoverage && o.enable(21), b.push(o.mask);
    }
    function x(b) {
      let M = g[b.type], R;
      if (M) {
        let V = ri[M];
        R = $f.clone(V.uniforms);
      } else R = b.uniforms;
      return R;
    }
    function A(b, M) {
      let R;
      for (let V = 0, L = h.length; V < L; V++) {
        let z = h[V];
        if (z.cacheKey === M) {
          R = z, ++R.usedTimes;
          break;
        }
      }
      return R === void 0 && (R = new yx(n, M, b, r), h.push(R)), R;
    }
    function T(b) {
      if (--b.usedTimes === 0) {
        let M = h.indexOf(b);
        h[M] = h[h.length - 1], h.pop(), b.destroy();
      }
    }
    function C(b) {
      l.remove(b);
    }
    function I() {
      l.dispose();
    }
    return { getParameters: m, getProgramCacheKey: d, getUniforms: x, acquireProgram: A, releaseProgram: T, releaseShaderCache: C, programs: h, dispose: I };
  }
  function Sx() {
    let n = /* @__PURE__ */ new WeakMap();
    function e(a) {
      return n.has(a);
    }
    function t(a) {
      let o = n.get(a);
      return o === void 0 && (o = {}, n.set(a, o)), o;
    }
    function i(a) {
      n.delete(a);
    }
    function s(a, o, l) {
      n.get(a)[o] = l;
    }
    function r() {
      n = /* @__PURE__ */ new WeakMap();
    }
    return { has: e, get: t, remove: i, update: s, dispose: r };
  }
  function bx(n, e) {
    return n.groupOrder !== e.groupOrder ? n.groupOrder - e.groupOrder : n.renderOrder !== e.renderOrder ? n.renderOrder - e.renderOrder : n.material.id !== e.material.id ? n.material.id - e.material.id : n.z !== e.z ? n.z - e.z : n.id - e.id;
  }
  function vd(n, e) {
    return n.groupOrder !== e.groupOrder ? n.groupOrder - e.groupOrder : n.renderOrder !== e.renderOrder ? n.renderOrder - e.renderOrder : n.z !== e.z ? e.z - n.z : n.id - e.id;
  }
  function Md() {
    let n = [], e = 0, t = [], i = [], s = [];
    function r() {
      e = 0, t.length = 0, i.length = 0, s.length = 0;
    }
    function a(u, f, p, g, _, m) {
      let d = n[e];
      return d === void 0 ? (d = { id: u.id, object: u, geometry: f, material: p, groupOrder: g, renderOrder: u.renderOrder, z: _, group: m }, n[e] = d) : (d.id = u.id, d.object = u, d.geometry = f, d.material = p, d.groupOrder = g, d.renderOrder = u.renderOrder, d.z = _, d.group = m), e++, d;
    }
    function o(u, f, p, g, _, m) {
      let d = a(u, f, p, g, _, m);
      p.transmission > 0 ? i.push(d) : p.transparent === true ? s.push(d) : t.push(d);
    }
    function l(u, f, p, g, _, m) {
      let d = a(u, f, p, g, _, m);
      p.transmission > 0 ? i.unshift(d) : p.transparent === true ? s.unshift(d) : t.unshift(d);
    }
    function c(u, f) {
      t.length > 1 && t.sort(u || bx), i.length > 1 && i.sort(f || vd), s.length > 1 && s.sort(f || vd);
    }
    function h() {
      for (let u = e, f = n.length; u < f; u++) {
        let p = n[u];
        if (p.id === null) break;
        p.id = null, p.object = null, p.geometry = null, p.material = null, p.group = null;
      }
    }
    return { opaque: t, transmissive: i, transparent: s, init: r, push: o, unshift: l, finish: h, sort: c };
  }
  function wx() {
    let n = /* @__PURE__ */ new WeakMap();
    function e(i, s) {
      let r = n.get(i), a;
      return r === void 0 ? (a = new Md(), n.set(i, [a])) : s >= r.length ? (a = new Md(), r.push(a)) : a = r[s], a;
    }
    function t() {
      n = /* @__PURE__ */ new WeakMap();
    }
    return { get: e, dispose: t };
  }
  function Tx() {
    let n = {};
    return { get: function(e) {
      if (n[e.id] !== void 0) return n[e.id];
      let t;
      switch (e.type) {
        case "DirectionalLight":
          t = { direction: new D(), color: new ke() };
          break;
        case "SpotLight":
          t = { position: new D(), direction: new D(), color: new ke(), distance: 0, coneCos: 0, penumbraCos: 0, decay: 0 };
          break;
        case "PointLight":
          t = { position: new D(), color: new ke(), distance: 0, decay: 0 };
          break;
        case "HemisphereLight":
          t = { direction: new D(), skyColor: new ke(), groundColor: new ke() };
          break;
        case "RectAreaLight":
          t = { color: new ke(), position: new D(), halfWidth: new D(), halfHeight: new D() };
          break;
      }
      return n[e.id] = t, t;
    } };
  }
  function Ex() {
    let n = {};
    return { get: function(e) {
      if (n[e.id] !== void 0) return n[e.id];
      let t;
      switch (e.type) {
        case "DirectionalLight":
          t = { shadowIntensity: 1, shadowBias: 0, shadowNormalBias: 0, shadowRadius: 1, shadowMapSize: new Ne() };
          break;
        case "SpotLight":
          t = { shadowIntensity: 1, shadowBias: 0, shadowNormalBias: 0, shadowRadius: 1, shadowMapSize: new Ne() };
          break;
        case "PointLight":
          t = { shadowIntensity: 1, shadowBias: 0, shadowNormalBias: 0, shadowRadius: 1, shadowMapSize: new Ne(), shadowCameraNear: 1, shadowCameraFar: 1e3 };
          break;
      }
      return n[e.id] = t, t;
    } };
  }
  var Ax = 0;
  function Cx(n, e) {
    return (e.castShadow ? 2 : 0) - (n.castShadow ? 2 : 0) + (e.map ? 1 : 0) - (n.map ? 1 : 0);
  }
  function Rx(n) {
    let e = new Tx(), t = Ex(), i = { version: 0, hash: { directionalLength: -1, pointLength: -1, spotLength: -1, rectAreaLength: -1, hemiLength: -1, numDirectionalShadows: -1, numPointShadows: -1, numSpotShadows: -1, numSpotMaps: -1, numLightProbes: -1 }, ambient: [0, 0, 0], probe: [], directional: [], directionalShadow: [], directionalShadowMap: [], directionalShadowMatrix: [], spot: [], spotLightMap: [], spotShadow: [], spotShadowMap: [], spotLightMatrix: [], rectArea: [], rectAreaLTC1: null, rectAreaLTC2: null, point: [], pointShadow: [], pointShadowMap: [], pointShadowMatrix: [], hemi: [], numSpotLightShadowsWithMaps: 0, numLightProbes: 0 };
    for (let c = 0; c < 9; c++) i.probe.push(new D());
    let s = new D(), r = new yt(), a = new yt();
    function o(c) {
      let h = 0, u = 0, f = 0;
      for (let b = 0; b < 9; b++) i.probe[b].set(0, 0, 0);
      let p = 0, g = 0, _ = 0, m = 0, d = 0, w = 0, v = 0, x = 0, A = 0, T = 0, C = 0;
      c.sort(Cx);
      for (let b = 0, M = c.length; b < M; b++) {
        let R = c[b], V = R.color, L = R.intensity, z = R.distance, X = R.shadow && R.shadow.map ? R.shadow.map.texture : null;
        if (R.isAmbientLight) h += V.r * L, u += V.g * L, f += V.b * L;
        else if (R.isLightProbe) {
          for (let k = 0; k < 9; k++) i.probe[k].addScaledVector(R.sh.coefficients[k], L);
          C++;
        } else if (R.isDirectionalLight) {
          let k = e.get(R);
          if (k.color.copy(R.color).multiplyScalar(R.intensity), R.castShadow) {
            let j = R.shadow, W = t.get(R);
            W.shadowIntensity = j.intensity, W.shadowBias = j.bias, W.shadowNormalBias = j.normalBias, W.shadowRadius = j.radius, W.shadowMapSize = j.mapSize, i.directionalShadow[p] = W, i.directionalShadowMap[p] = X, i.directionalShadowMatrix[p] = R.shadow.matrix, w++;
          }
          i.directional[p] = k, p++;
        } else if (R.isSpotLight) {
          let k = e.get(R);
          k.position.setFromMatrixPosition(R.matrixWorld), k.color.copy(V).multiplyScalar(L), k.distance = z, k.coneCos = Math.cos(R.angle), k.penumbraCos = Math.cos(R.angle * (1 - R.penumbra)), k.decay = R.decay, i.spot[_] = k;
          let j = R.shadow;
          if (R.map && (i.spotLightMap[A] = R.map, A++, j.updateMatrices(R), R.castShadow && T++), i.spotLightMatrix[_] = j.matrix, R.castShadow) {
            let W = t.get(R);
            W.shadowIntensity = j.intensity, W.shadowBias = j.bias, W.shadowNormalBias = j.normalBias, W.shadowRadius = j.radius, W.shadowMapSize = j.mapSize, i.spotShadow[_] = W, i.spotShadowMap[_] = X, x++;
          }
          _++;
        } else if (R.isRectAreaLight) {
          let k = e.get(R);
          k.color.copy(V).multiplyScalar(L), k.halfWidth.set(R.width * 0.5, 0, 0), k.halfHeight.set(0, R.height * 0.5, 0), i.rectArea[m] = k, m++;
        } else if (R.isPointLight) {
          let k = e.get(R);
          if (k.color.copy(R.color).multiplyScalar(R.intensity), k.distance = R.distance, k.decay = R.decay, R.castShadow) {
            let j = R.shadow, W = t.get(R);
            W.shadowIntensity = j.intensity, W.shadowBias = j.bias, W.shadowNormalBias = j.normalBias, W.shadowRadius = j.radius, W.shadowMapSize = j.mapSize, W.shadowCameraNear = j.camera.near, W.shadowCameraFar = j.camera.far, i.pointShadow[g] = W, i.pointShadowMap[g] = X, i.pointShadowMatrix[g] = R.shadow.matrix, v++;
          }
          i.point[g] = k, g++;
        } else if (R.isHemisphereLight) {
          let k = e.get(R);
          k.skyColor.copy(R.color).multiplyScalar(L), k.groundColor.copy(R.groundColor).multiplyScalar(L), i.hemi[d] = k, d++;
        }
      }
      m > 0 && (n.has("OES_texture_float_linear") === true ? (i.rectAreaLTC1 = ce.LTC_FLOAT_1, i.rectAreaLTC2 = ce.LTC_FLOAT_2) : (i.rectAreaLTC1 = ce.LTC_HALF_1, i.rectAreaLTC2 = ce.LTC_HALF_2)), i.ambient[0] = h, i.ambient[1] = u, i.ambient[2] = f;
      let I = i.hash;
      (I.directionalLength !== p || I.pointLength !== g || I.spotLength !== _ || I.rectAreaLength !== m || I.hemiLength !== d || I.numDirectionalShadows !== w || I.numPointShadows !== v || I.numSpotShadows !== x || I.numSpotMaps !== A || I.numLightProbes !== C) && (i.directional.length = p, i.spot.length = _, i.rectArea.length = m, i.point.length = g, i.hemi.length = d, i.directionalShadow.length = w, i.directionalShadowMap.length = w, i.pointShadow.length = v, i.pointShadowMap.length = v, i.spotShadow.length = x, i.spotShadowMap.length = x, i.directionalShadowMatrix.length = w, i.pointShadowMatrix.length = v, i.spotLightMatrix.length = x + A - T, i.spotLightMap.length = A, i.numSpotLightShadowsWithMaps = T, i.numLightProbes = C, I.directionalLength = p, I.pointLength = g, I.spotLength = _, I.rectAreaLength = m, I.hemiLength = d, I.numDirectionalShadows = w, I.numPointShadows = v, I.numSpotShadows = x, I.numSpotMaps = A, I.numLightProbes = C, i.version = Ax++);
    }
    function l(c, h) {
      let u = 0, f = 0, p = 0, g = 0, _ = 0, m = h.matrixWorldInverse;
      for (let d = 0, w = c.length; d < w; d++) {
        let v = c[d];
        if (v.isDirectionalLight) {
          let x = i.directional[u];
          x.direction.setFromMatrixPosition(v.matrixWorld), s.setFromMatrixPosition(v.target.matrixWorld), x.direction.sub(s), x.direction.transformDirection(m), u++;
        } else if (v.isSpotLight) {
          let x = i.spot[p];
          x.position.setFromMatrixPosition(v.matrixWorld), x.position.applyMatrix4(m), x.direction.setFromMatrixPosition(v.matrixWorld), s.setFromMatrixPosition(v.target.matrixWorld), x.direction.sub(s), x.direction.transformDirection(m), p++;
        } else if (v.isRectAreaLight) {
          let x = i.rectArea[g];
          x.position.setFromMatrixPosition(v.matrixWorld), x.position.applyMatrix4(m), a.identity(), r.copy(v.matrixWorld), r.premultiply(m), a.extractRotation(r), x.halfWidth.set(v.width * 0.5, 0, 0), x.halfHeight.set(0, v.height * 0.5, 0), x.halfWidth.applyMatrix4(a), x.halfHeight.applyMatrix4(a), g++;
        } else if (v.isPointLight) {
          let x = i.point[f];
          x.position.setFromMatrixPosition(v.matrixWorld), x.position.applyMatrix4(m), f++;
        } else if (v.isHemisphereLight) {
          let x = i.hemi[_];
          x.direction.setFromMatrixPosition(v.matrixWorld), x.direction.transformDirection(m), _++;
        }
      }
    }
    return { setup: o, setupView: l, state: i };
  }
  function Sd(n) {
    let e = new Rx(n), t = [], i = [];
    function s(h) {
      c.camera = h, t.length = 0, i.length = 0;
    }
    function r(h) {
      t.push(h);
    }
    function a(h) {
      i.push(h);
    }
    function o() {
      e.setup(t);
    }
    function l(h) {
      e.setupView(t, h);
    }
    let c = { lightsArray: t, shadowsArray: i, camera: null, lights: e, transmissionRenderTarget: {} };
    return { init: s, state: c, setupLights: o, setupLightsView: l, pushLight: r, pushShadow: a };
  }
  function Ix(n) {
    let e = /* @__PURE__ */ new WeakMap();
    function t(s, r = 0) {
      let a = e.get(s), o;
      return a === void 0 ? (o = new Sd(n), e.set(s, [o])) : r >= a.length ? (o = new Sd(n), a.push(o)) : o = a[r], o;
    }
    function i() {
      e = /* @__PURE__ */ new WeakMap();
    }
    return { get: t, dispose: i };
  }
  var Px = `void main() {
	gl_Position = vec4( position, 1.0 );
}`, Lx = `uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;
  function Dx(n, e, t) {
    let i = new br(), s = new Ne(), r = new Ne(), a = new dt(), o = new Zo({ depthPacking: Of }), l = new Jo(), c = {}, h = t.maxTextureSize, u = { [Ci]: tn, [tn]: Ci, [En]: En }, f = new Tn({ defines: { VSM_SAMPLES: 8 }, uniforms: { shadow_pass: { value: null }, resolution: { value: new Ne() }, radius: { value: 4 } }, vertexShader: Px, fragmentShader: Lx }), p = f.clone();
    p.defines.HORIZONTAL_PASS = 1;
    let g = new hn();
    g.setAttribute("position", new Gt(new Float32Array([-1, -1, 0.5, 3, -1, 0.5, -1, 3, 0.5]), 3));
    let _ = new $t(g, f), m = this;
    this.enabled = false, this.autoUpdate = true, this.needsUpdate = false, this.type = _h;
    let d = this.type;
    this.render = function(T, C, I) {
      if (m.enabled === false || m.autoUpdate === false && m.needsUpdate === false || T.length === 0) return;
      let b = n.getRenderTarget(), M = n.getActiveCubeFace(), R = n.getActiveMipmapLevel(), V = n.state;
      V.setBlending(Pi), V.buffers.color.setClear(1, 1, 1, 1), V.buffers.depth.setTest(true), V.setScissorTest(false);
      let L = d !== ni && this.type === ni, z = d === ni && this.type !== ni;
      for (let X = 0, k = T.length; X < k; X++) {
        let j = T[X], W = j.shadow;
        if (W === void 0) {
          console.warn("THREE.WebGLShadowMap:", j, "has no shadow.");
          continue;
        }
        if (W.autoUpdate === false && W.needsUpdate === false) continue;
        s.copy(W.mapSize);
        let se = W.getFrameExtents();
        if (s.multiply(se), r.copy(W.mapSize), (s.x > h || s.y > h) && (s.x > h && (r.x = Math.floor(h / se.x), s.x = r.x * se.x, W.mapSize.x = r.x), s.y > h && (r.y = Math.floor(h / se.y), s.y = r.y * se.y, W.mapSize.y = r.y)), W.map === null || L === true || z === true) {
          let ae = this.type !== ni ? { minFilter: Ln, magFilter: Ln } : {};
          W.map !== null && W.map.dispose(), W.map = new ei(s.x, s.y, ae), W.map.texture.name = j.name + ".shadowMap", W.camera.updateProjectionMatrix();
        }
        n.setRenderTarget(W.map), n.clear();
        let re = W.getViewportCount();
        for (let ae = 0; ae < re; ae++) {
          let Se = W.getViewport(ae);
          a.set(r.x * Se.x, r.y * Se.y, r.x * Se.z, r.y * Se.w), V.viewport(a), W.updateMatrices(j, ae), i = W.getFrustum(), x(C, I, W.camera, j, this.type);
        }
        W.isPointLightShadow !== true && this.type === ni && w(W, I), W.needsUpdate = false;
      }
      d = this.type, m.needsUpdate = false, n.setRenderTarget(b, M, R);
    };
    function w(T, C) {
      let I = e.update(_);
      f.defines.VSM_SAMPLES !== T.blurSamples && (f.defines.VSM_SAMPLES = T.blurSamples, p.defines.VSM_SAMPLES = T.blurSamples, f.needsUpdate = true, p.needsUpdate = true), T.mapPass === null && (T.mapPass = new ei(s.x, s.y)), f.uniforms.shadow_pass.value = T.map.texture, f.uniforms.resolution.value = T.mapSize, f.uniforms.radius.value = T.radius, n.setRenderTarget(T.mapPass), n.clear(), n.renderBufferDirect(C, null, I, f, _, null), p.uniforms.shadow_pass.value = T.mapPass.texture, p.uniforms.resolution.value = T.mapSize, p.uniforms.radius.value = T.radius, n.setRenderTarget(T.map), n.clear(), n.renderBufferDirect(C, null, I, p, _, null);
    }
    function v(T, C, I, b) {
      let M = null, R = I.isPointLight === true ? T.customDistanceMaterial : T.customDepthMaterial;
      if (R !== void 0) M = R;
      else if (M = I.isPointLight === true ? l : o, n.localClippingEnabled && C.clipShadows === true && Array.isArray(C.clippingPlanes) && C.clippingPlanes.length !== 0 || C.displacementMap && C.displacementScale !== 0 || C.alphaMap && C.alphaTest > 0 || C.map && C.alphaTest > 0) {
        let V = M.uuid, L = C.uuid, z = c[V];
        z === void 0 && (z = {}, c[V] = z);
        let X = z[L];
        X === void 0 && (X = M.clone(), z[L] = X, C.addEventListener("dispose", A)), M = X;
      }
      if (M.visible = C.visible, M.wireframe = C.wireframe, b === ni ? M.side = C.shadowSide !== null ? C.shadowSide : C.side : M.side = C.shadowSide !== null ? C.shadowSide : u[C.side], M.alphaMap = C.alphaMap, M.alphaTest = C.alphaTest, M.map = C.map, M.clipShadows = C.clipShadows, M.clippingPlanes = C.clippingPlanes, M.clipIntersection = C.clipIntersection, M.displacementMap = C.displacementMap, M.displacementScale = C.displacementScale, M.displacementBias = C.displacementBias, M.wireframeLinewidth = C.wireframeLinewidth, M.linewidth = C.linewidth, I.isPointLight === true && M.isMeshDistanceMaterial === true) {
        let V = n.properties.get(M);
        V.light = I;
      }
      return M;
    }
    function x(T, C, I, b, M) {
      if (T.visible === false) return;
      if (T.layers.test(C.layers) && (T.isMesh || T.isLine || T.isPoints) && (T.castShadow || T.receiveShadow && M === ni) && (!T.frustumCulled || i.intersectsObject(T))) {
        T.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse, T.matrixWorld);
        let L = e.update(T), z = T.material;
        if (Array.isArray(z)) {
          let X = L.groups;
          for (let k = 0, j = X.length; k < j; k++) {
            let W = X[k], se = z[W.materialIndex];
            if (se && se.visible) {
              let re = v(T, se, b, M);
              T.onBeforeShadow(n, T, C, I, L, re, W), n.renderBufferDirect(I, null, L, re, T, W), T.onAfterShadow(n, T, C, I, L, re, W);
            }
          }
        } else if (z.visible) {
          let X = v(T, z, b, M);
          T.onBeforeShadow(n, T, C, I, L, X, null), n.renderBufferDirect(I, null, L, X, T, null), T.onAfterShadow(n, T, C, I, L, X, null);
        }
      }
      let V = T.children;
      for (let L = 0, z = V.length; L < z; L++) x(V[L], C, I, b, M);
    }
    function A(T) {
      T.target.removeEventListener("dispose", A);
      for (let I in c) {
        let b = c[I], M = T.target.uuid;
        M in b && (b[M].dispose(), delete b[M]);
      }
    }
  }
  var Ux = { [ll]: cl, [hl]: dl, [ul]: pl, [Ts]: fl, [cl]: ll, [dl]: hl, [pl]: ul, [fl]: Ts };
  function Nx(n, e) {
    function t() {
      let U = false, he = new dt(), Y = null, $ = new dt(0, 0, 0, 0);
      return { setMask: function(me) {
        Y !== me && !U && (n.colorMask(me, me, me, me), Y = me);
      }, setLocked: function(me) {
        U = me;
      }, setClear: function(me, de, Ve, Ut, on) {
        on === true && (me *= Ut, de *= Ut, Ve *= Ut), he.set(me, de, Ve, Ut), $.equals(he) === false && (n.clearColor(me, de, Ve, Ut), $.copy(he));
      }, reset: function() {
        U = false, Y = null, $.set(-1, 0, 0, 0);
      } };
    }
    function i() {
      let U = false, he = false, Y = null, $ = null, me = null;
      return { setReversed: function(de) {
        if (he !== de) {
          let Ve = e.get("EXT_clip_control");
          he ? Ve.clipControlEXT(Ve.LOWER_LEFT_EXT, Ve.ZERO_TO_ONE_EXT) : Ve.clipControlEXT(Ve.LOWER_LEFT_EXT, Ve.NEGATIVE_ONE_TO_ONE_EXT);
          let Ut = me;
          me = null, this.setClear(Ut);
        }
        he = de;
      }, getReversed: function() {
        return he;
      }, setTest: function(de) {
        de ? ne(n.DEPTH_TEST) : Me(n.DEPTH_TEST);
      }, setMask: function(de) {
        Y !== de && !U && (n.depthMask(de), Y = de);
      }, setFunc: function(de) {
        if (he && (de = Ux[de]), $ !== de) {
          switch (de) {
            case ll:
              n.depthFunc(n.NEVER);
              break;
            case cl:
              n.depthFunc(n.ALWAYS);
              break;
            case hl:
              n.depthFunc(n.LESS);
              break;
            case Ts:
              n.depthFunc(n.LEQUAL);
              break;
            case ul:
              n.depthFunc(n.EQUAL);
              break;
            case fl:
              n.depthFunc(n.GEQUAL);
              break;
            case dl:
              n.depthFunc(n.GREATER);
              break;
            case pl:
              n.depthFunc(n.NOTEQUAL);
              break;
            default:
              n.depthFunc(n.LEQUAL);
          }
          $ = de;
        }
      }, setLocked: function(de) {
        U = de;
      }, setClear: function(de) {
        me !== de && (he && (de = 1 - de), n.clearDepth(de), me = de);
      }, reset: function() {
        U = false, Y = null, $ = null, me = null, he = false;
      } };
    }
    function s() {
      let U = false, he = null, Y = null, $ = null, me = null, de = null, Ve = null, Ut = null, on = null;
      return { setTest: function(ft) {
        U || (ft ? ne(n.STENCIL_TEST) : Me(n.STENCIL_TEST));
      }, setMask: function(ft) {
        he !== ft && !U && (n.stencilMask(ft), he = ft);
      }, setFunc: function(ft, Vn, yi) {
        (Y !== ft || $ !== Vn || me !== yi) && (n.stencilFunc(ft, Vn, yi), Y = ft, $ = Vn, me = yi);
      }, setOp: function(ft, Vn, yi) {
        (de !== ft || Ve !== Vn || Ut !== yi) && (n.stencilOp(ft, Vn, yi), de = ft, Ve = Vn, Ut = yi);
      }, setLocked: function(ft) {
        U = ft;
      }, setClear: function(ft) {
        on !== ft && (n.clearStencil(ft), on = ft);
      }, reset: function() {
        U = false, he = null, Y = null, $ = null, me = null, de = null, Ve = null, Ut = null, on = null;
      } };
    }
    let r = new t(), a = new i(), o = new s(), l = /* @__PURE__ */ new WeakMap(), c = /* @__PURE__ */ new WeakMap(), h = {}, u = {}, f = /* @__PURE__ */ new WeakMap(), p = [], g = null, _ = false, m = null, d = null, w = null, v = null, x = null, A = null, T = null, C = new ke(0, 0, 0), I = 0, b = false, M = null, R = null, V = null, L = null, z = null, X = n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS), k = false, j = 0, W = n.getParameter(n.VERSION);
    W.indexOf("WebGL") !== -1 ? (j = parseFloat(/^WebGL (\d)/.exec(W)[1]), k = j >= 1) : W.indexOf("OpenGL ES") !== -1 && (j = parseFloat(/^OpenGL ES (\d)/.exec(W)[1]), k = j >= 2);
    let se = null, re = {}, ae = n.getParameter(n.SCISSOR_BOX), Se = n.getParameter(n.VIEWPORT), Be = new dt().fromArray(ae), q = new dt().fromArray(Se);
    function ee(U, he, Y, $) {
      let me = new Uint8Array(4), de = n.createTexture();
      n.bindTexture(U, de), n.texParameteri(U, n.TEXTURE_MIN_FILTER, n.NEAREST), n.texParameteri(U, n.TEXTURE_MAG_FILTER, n.NEAREST);
      for (let Ve = 0; Ve < Y; Ve++) U === n.TEXTURE_3D || U === n.TEXTURE_2D_ARRAY ? n.texImage3D(he, 0, n.RGBA, 1, 1, $, 0, n.RGBA, n.UNSIGNED_BYTE, me) : n.texImage2D(he + Ve, 0, n.RGBA, 1, 1, 0, n.RGBA, n.UNSIGNED_BYTE, me);
      return de;
    }
    let oe = {};
    oe[n.TEXTURE_2D] = ee(n.TEXTURE_2D, n.TEXTURE_2D, 1), oe[n.TEXTURE_CUBE_MAP] = ee(n.TEXTURE_CUBE_MAP, n.TEXTURE_CUBE_MAP_POSITIVE_X, 6), oe[n.TEXTURE_2D_ARRAY] = ee(n.TEXTURE_2D_ARRAY, n.TEXTURE_2D_ARRAY, 1, 1), oe[n.TEXTURE_3D] = ee(n.TEXTURE_3D, n.TEXTURE_3D, 1, 1), r.setClear(0, 0, 0, 1), a.setClear(1), o.setClear(0), ne(n.DEPTH_TEST), a.setFunc(Ts), Ze(false), Xe(gh), ne(n.CULL_FACE), P(Pi);
    function ne(U) {
      h[U] !== true && (n.enable(U), h[U] = true);
    }
    function Me(U) {
      h[U] !== false && (n.disable(U), h[U] = false);
    }
    function He(U, he) {
      return u[U] !== he ? (n.bindFramebuffer(U, he), u[U] = he, U === n.DRAW_FRAMEBUFFER && (u[n.FRAMEBUFFER] = he), U === n.FRAMEBUFFER && (u[n.DRAW_FRAMEBUFFER] = he), true) : false;
    }
    function we(U, he) {
      let Y = p, $ = false;
      if (U) {
        Y = f.get(he), Y === void 0 && (Y = [], f.set(he, Y));
        let me = U.textures;
        if (Y.length !== me.length || Y[0] !== n.COLOR_ATTACHMENT0) {
          for (let de = 0, Ve = me.length; de < Ve; de++) Y[de] = n.COLOR_ATTACHMENT0 + de;
          Y.length = me.length, $ = true;
        }
      } else Y[0] !== n.BACK && (Y[0] = n.BACK, $ = true);
      $ && n.drawBuffers(Y);
    }
    function at(U) {
      return g !== U ? (n.useProgram(U), g = U, true) : false;
    }
    let tt = { [Ki]: n.FUNC_ADD, [cf]: n.FUNC_SUBTRACT, [hf]: n.FUNC_REVERSE_SUBTRACT };
    tt[uf] = n.MIN, tt[ff] = n.MAX;
    let We = { [df]: n.ZERO, [pf]: n.ONE, [mf]: n.SRC_COLOR, [Do]: n.SRC_ALPHA, [Mf]: n.SRC_ALPHA_SATURATE, [yf]: n.DST_COLOR, [_f]: n.DST_ALPHA, [gf]: n.ONE_MINUS_SRC_COLOR, [Uo]: n.ONE_MINUS_SRC_ALPHA, [vf]: n.ONE_MINUS_DST_COLOR, [xf]: n.ONE_MINUS_DST_ALPHA, [Sf]: n.CONSTANT_COLOR, [bf]: n.ONE_MINUS_CONSTANT_COLOR, [wf]: n.CONSTANT_ALPHA, [Tf]: n.ONE_MINUS_CONSTANT_ALPHA };
    function P(U, he, Y, $, me, de, Ve, Ut, on, ft) {
      if (U === Pi) {
        _ === true && (Me(n.BLEND), _ = false);
        return;
      }
      if (_ === false && (ne(n.BLEND), _ = true), U !== lf) {
        if (U !== m || ft !== b) {
          if ((d !== Ki || x !== Ki) && (n.blendEquation(n.FUNC_ADD), d = Ki, x = Ki), ft) switch (U) {
            case ws:
              n.blendFuncSeparate(n.ONE, n.ONE_MINUS_SRC_ALPHA, n.ONE, n.ONE_MINUS_SRC_ALPHA);
              break;
            case Us:
              n.blendFunc(n.ONE, n.ONE);
              break;
            case xh:
              n.blendFuncSeparate(n.ZERO, n.ONE_MINUS_SRC_COLOR, n.ZERO, n.ONE);
              break;
            case yh:
              n.blendFuncSeparate(n.ZERO, n.SRC_COLOR, n.ZERO, n.SRC_ALPHA);
              break;
            default:
              console.error("THREE.WebGLState: Invalid blending: ", U);
              break;
          }
          else switch (U) {
            case ws:
              n.blendFuncSeparate(n.SRC_ALPHA, n.ONE_MINUS_SRC_ALPHA, n.ONE, n.ONE_MINUS_SRC_ALPHA);
              break;
            case Us:
              n.blendFunc(n.SRC_ALPHA, n.ONE);
              break;
            case xh:
              n.blendFuncSeparate(n.ZERO, n.ONE_MINUS_SRC_COLOR, n.ZERO, n.ONE);
              break;
            case yh:
              n.blendFunc(n.ZERO, n.SRC_COLOR);
              break;
            default:
              console.error("THREE.WebGLState: Invalid blending: ", U);
              break;
          }
          w = null, v = null, A = null, T = null, C.set(0, 0, 0), I = 0, m = U, b = ft;
        }
        return;
      }
      me = me || he, de = de || Y, Ve = Ve || $, (he !== d || me !== x) && (n.blendEquationSeparate(tt[he], tt[me]), d = he, x = me), (Y !== w || $ !== v || de !== A || Ve !== T) && (n.blendFuncSeparate(We[Y], We[$], We[de], We[Ve]), w = Y, v = $, A = de, T = Ve), (Ut.equals(C) === false || on !== I) && (n.blendColor(Ut.r, Ut.g, Ut.b, on), C.copy(Ut), I = on), m = U, b = false;
    }
    function St(U, he) {
      U.side === En ? Me(n.CULL_FACE) : ne(n.CULL_FACE);
      let Y = U.side === tn;
      he && (Y = !Y), Ze(Y), U.blending === ws && U.transparent === false ? P(Pi) : P(U.blending, U.blendEquation, U.blendSrc, U.blendDst, U.blendEquationAlpha, U.blendSrcAlpha, U.blendDstAlpha, U.blendColor, U.blendAlpha, U.premultipliedAlpha), a.setFunc(U.depthFunc), a.setTest(U.depthTest), a.setMask(U.depthWrite), r.setMask(U.colorWrite);
      let $ = U.stencilWrite;
      o.setTest($), $ && (o.setMask(U.stencilWriteMask), o.setFunc(U.stencilFunc, U.stencilRef, U.stencilFuncMask), o.setOp(U.stencilFail, U.stencilZFail, U.stencilZPass)), ot(U.polygonOffset, U.polygonOffsetFactor, U.polygonOffsetUnits), U.alphaToCoverage === true ? ne(n.SAMPLE_ALPHA_TO_COVERAGE) : Me(n.SAMPLE_ALPHA_TO_COVERAGE);
    }
    function Ze(U) {
      M !== U && (U ? n.frontFace(n.CW) : n.frontFace(n.CCW), M = U);
    }
    function Xe(U) {
      U !== af ? (ne(n.CULL_FACE), U !== R && (U === gh ? n.cullFace(n.BACK) : U === of ? n.cullFace(n.FRONT) : n.cullFace(n.FRONT_AND_BACK))) : Me(n.CULL_FACE), R = U;
    }
    function _e(U) {
      U !== V && (k && n.lineWidth(U), V = U);
    }
    function ot(U, he, Y) {
      U ? (ne(n.POLYGON_OFFSET_FILL), (L !== he || z !== Y) && (n.polygonOffset(he, Y), L = he, z = Y)) : Me(n.POLYGON_OFFSET_FILL);
    }
    function Te(U) {
      U ? ne(n.SCISSOR_TEST) : Me(n.SCISSOR_TEST);
    }
    function E(U) {
      U === void 0 && (U = n.TEXTURE0 + X - 1), se !== U && (n.activeTexture(U), se = U);
    }
    function y(U, he, Y) {
      Y === void 0 && (se === null ? Y = n.TEXTURE0 + X - 1 : Y = se);
      let $ = re[Y];
      $ === void 0 && ($ = { type: void 0, texture: void 0 }, re[Y] = $), ($.type !== U || $.texture !== he) && (se !== Y && (n.activeTexture(Y), se = Y), n.bindTexture(U, he || oe[U]), $.type = U, $.texture = he);
    }
    function B() {
      let U = re[se];
      U !== void 0 && U.type !== void 0 && (n.bindTexture(U.type, null), U.type = void 0, U.texture = void 0);
    }
    function K() {
      try {
        n.compressedTexImage2D(...arguments);
      } catch (U) {
        console.error("THREE.WebGLState:", U);
      }
    }
    function Q() {
      try {
        n.compressedTexImage3D(...arguments);
      } catch (U) {
        console.error("THREE.WebGLState:", U);
      }
    }
    function Z() {
      try {
        n.texSubImage2D(...arguments);
      } catch (U) {
        console.error("THREE.WebGLState:", U);
      }
    }
    function be() {
      try {
        n.texSubImage3D(...arguments);
      } catch (U) {
        console.error("THREE.WebGLState:", U);
      }
    }
    function le() {
      try {
        n.compressedTexSubImage2D(...arguments);
      } catch (U) {
        console.error("THREE.WebGLState:", U);
      }
    }
    function pe() {
      try {
        n.compressedTexSubImage3D(...arguments);
      } catch (U) {
        console.error("THREE.WebGLState:", U);
      }
    }
    function nt() {
      try {
        n.texStorage2D(...arguments);
      } catch (U) {
        console.error("THREE.WebGLState:", U);
      }
    }
    function ie() {
      try {
        n.texStorage3D(...arguments);
      } catch (U) {
        console.error("THREE.WebGLState:", U);
      }
    }
    function xe() {
      try {
        n.texImage2D(...arguments);
      } catch (U) {
        console.error("THREE.WebGLState:", U);
      }
    }
    function Pe() {
      try {
        n.texImage3D(...arguments);
      } catch (U) {
        console.error("THREE.WebGLState:", U);
      }
    }
    function De(U) {
      Be.equals(U) === false && (n.scissor(U.x, U.y, U.z, U.w), Be.copy(U));
    }
    function ye(U) {
      q.equals(U) === false && (n.viewport(U.x, U.y, U.z, U.w), q.copy(U));
    }
    function Qe(U, he) {
      let Y = c.get(he);
      Y === void 0 && (Y = /* @__PURE__ */ new WeakMap(), c.set(he, Y));
      let $ = Y.get(U);
      $ === void 0 && ($ = n.getUniformBlockIndex(he, U.name), Y.set(U, $));
    }
    function Ye(U, he) {
      let $ = c.get(he).get(U);
      l.get(he) !== $ && (n.uniformBlockBinding(he, $, U.__bindingPointIndex), l.set(he, $));
    }
    function bt() {
      n.disable(n.BLEND), n.disable(n.CULL_FACE), n.disable(n.DEPTH_TEST), n.disable(n.POLYGON_OFFSET_FILL), n.disable(n.SCISSOR_TEST), n.disable(n.STENCIL_TEST), n.disable(n.SAMPLE_ALPHA_TO_COVERAGE), n.blendEquation(n.FUNC_ADD), n.blendFunc(n.ONE, n.ZERO), n.blendFuncSeparate(n.ONE, n.ZERO, n.ONE, n.ZERO), n.blendColor(0, 0, 0, 0), n.colorMask(true, true, true, true), n.clearColor(0, 0, 0, 0), n.depthMask(true), n.depthFunc(n.LESS), a.setReversed(false), n.clearDepth(1), n.stencilMask(4294967295), n.stencilFunc(n.ALWAYS, 0, 4294967295), n.stencilOp(n.KEEP, n.KEEP, n.KEEP), n.clearStencil(0), n.cullFace(n.BACK), n.frontFace(n.CCW), n.polygonOffset(0, 0), n.activeTexture(n.TEXTURE0), n.bindFramebuffer(n.FRAMEBUFFER, null), n.bindFramebuffer(n.DRAW_FRAMEBUFFER, null), n.bindFramebuffer(n.READ_FRAMEBUFFER, null), n.useProgram(null), n.lineWidth(1), n.scissor(0, 0, n.canvas.width, n.canvas.height), n.viewport(0, 0, n.canvas.width, n.canvas.height), h = {}, se = null, re = {}, u = {}, f = /* @__PURE__ */ new WeakMap(), p = [], g = null, _ = false, m = null, d = null, w = null, v = null, x = null, A = null, T = null, C = new ke(0, 0, 0), I = 0, b = false, M = null, R = null, V = null, L = null, z = null, Be.set(0, 0, n.canvas.width, n.canvas.height), q.set(0, 0, n.canvas.width, n.canvas.height), r.reset(), a.reset(), o.reset();
    }
    return { buffers: { color: r, depth: a, stencil: o }, enable: ne, disable: Me, bindFramebuffer: He, drawBuffers: we, useProgram: at, setBlending: P, setMaterial: St, setFlipSided: Ze, setCullFace: Xe, setLineWidth: _e, setPolygonOffset: ot, setScissorTest: Te, activeTexture: E, bindTexture: y, unbindTexture: B, compressedTexImage2D: K, compressedTexImage3D: Q, texImage2D: xe, texImage3D: Pe, updateUBOMapping: Qe, uniformBlockBinding: Ye, texStorage2D: nt, texStorage3D: ie, texSubImage2D: Z, texSubImage3D: be, compressedTexSubImage2D: le, compressedTexSubImage3D: pe, scissor: De, viewport: ye, reset: bt };
  }
  function Fx(n, e, t, i, s, r, a) {
    let o = e.has("WEBGL_multisampled_render_to_texture") ? e.get("WEBGL_multisampled_render_to_texture") : null, l = typeof navigator > "u" ? false : /OculusBrowser/g.test(navigator.userAgent), c = new Ne(), h = /* @__PURE__ */ new WeakMap(), u, f = /* @__PURE__ */ new WeakMap(), p = false;
    try {
      p = typeof OffscreenCanvas < "u" && new OffscreenCanvas(1, 1).getContext("2d") !== null;
    } catch {
    }
    function g(E, y) {
      return p ? new OffscreenCanvas(E, y) : fa("canvas");
    }
    function _(E, y, B) {
      let K = 1, Q = Te(E);
      if ((Q.width > B || Q.height > B) && (K = B / Math.max(Q.width, Q.height)), K < 1) if (typeof HTMLImageElement < "u" && E instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && E instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && E instanceof ImageBitmap || typeof VideoFrame < "u" && E instanceof VideoFrame) {
        let Z = Math.floor(K * Q.width), be = Math.floor(K * Q.height);
        u === void 0 && (u = g(Z, be));
        let le = y ? g(Z, be) : u;
        return le.width = Z, le.height = be, le.getContext("2d").drawImage(E, 0, 0, Z, be), console.warn("THREE.WebGLRenderer: Texture has been resized from (" + Q.width + "x" + Q.height + ") to (" + Z + "x" + be + ")."), le;
      } else return "data" in E && console.warn("THREE.WebGLRenderer: Image in DataTexture is too big (" + Q.width + "x" + Q.height + ")."), E;
      return E;
    }
    function m(E) {
      return E.generateMipmaps;
    }
    function d(E) {
      n.generateMipmap(E);
    }
    function w(E) {
      return E.isWebGLCubeRenderTarget ? n.TEXTURE_CUBE_MAP : E.isWebGL3DRenderTarget ? n.TEXTURE_3D : E.isWebGLArrayRenderTarget || E.isCompressedArrayTexture ? n.TEXTURE_2D_ARRAY : n.TEXTURE_2D;
    }
    function v(E, y, B, K, Q = false) {
      if (E !== null) {
        if (n[E] !== void 0) return n[E];
        console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '" + E + "'");
      }
      let Z = y;
      if (y === n.RED && (B === n.FLOAT && (Z = n.R32F), B === n.HALF_FLOAT && (Z = n.R16F), B === n.UNSIGNED_BYTE && (Z = n.R8)), y === n.RED_INTEGER && (B === n.UNSIGNED_BYTE && (Z = n.R8UI), B === n.UNSIGNED_SHORT && (Z = n.R16UI), B === n.UNSIGNED_INT && (Z = n.R32UI), B === n.BYTE && (Z = n.R8I), B === n.SHORT && (Z = n.R16I), B === n.INT && (Z = n.R32I)), y === n.RG && (B === n.FLOAT && (Z = n.RG32F), B === n.HALF_FLOAT && (Z = n.RG16F), B === n.UNSIGNED_BYTE && (Z = n.RG8)), y === n.RG_INTEGER && (B === n.UNSIGNED_BYTE && (Z = n.RG8UI), B === n.UNSIGNED_SHORT && (Z = n.RG16UI), B === n.UNSIGNED_INT && (Z = n.RG32UI), B === n.BYTE && (Z = n.RG8I), B === n.SHORT && (Z = n.RG16I), B === n.INT && (Z = n.RG32I)), y === n.RGB_INTEGER && (B === n.UNSIGNED_BYTE && (Z = n.RGB8UI), B === n.UNSIGNED_SHORT && (Z = n.RGB16UI), B === n.UNSIGNED_INT && (Z = n.RGB32UI), B === n.BYTE && (Z = n.RGB8I), B === n.SHORT && (Z = n.RGB16I), B === n.INT && (Z = n.RGB32I)), y === n.RGBA_INTEGER && (B === n.UNSIGNED_BYTE && (Z = n.RGBA8UI), B === n.UNSIGNED_SHORT && (Z = n.RGBA16UI), B === n.UNSIGNED_INT && (Z = n.RGBA32UI), B === n.BYTE && (Z = n.RGBA8I), B === n.SHORT && (Z = n.RGBA16I), B === n.INT && (Z = n.RGBA32I)), y === n.RGB && B === n.UNSIGNED_INT_5_9_9_9_REV && (Z = n.RGB9_E5), y === n.RGBA) {
        let be = Q ? ha : st.getTransfer(K);
        B === n.FLOAT && (Z = n.RGBA32F), B === n.HALF_FLOAT && (Z = n.RGBA16F), B === n.UNSIGNED_BYTE && (Z = be === pt ? n.SRGB8_ALPHA8 : n.RGBA8), B === n.UNSIGNED_SHORT_4_4_4_4 && (Z = n.RGBA4), B === n.UNSIGNED_SHORT_5_5_5_1 && (Z = n.RGB5_A1);
      }
      return (Z === n.R16F || Z === n.R32F || Z === n.RG16F || Z === n.RG32F || Z === n.RGBA16F || Z === n.RGBA32F) && e.get("EXT_color_buffer_float"), Z;
    }
    function x(E, y) {
      let B;
      return E ? y === null || y === ss || y === Os ? B = n.DEPTH24_STENCIL8 : y === si ? B = n.DEPTH32F_STENCIL8 : y === Ir && (B = n.DEPTH24_STENCIL8, console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")) : y === null || y === ss || y === Os ? B = n.DEPTH_COMPONENT24 : y === si ? B = n.DEPTH_COMPONENT32F : y === Ir && (B = n.DEPTH_COMPONENT16), B;
    }
    function A(E, y) {
      return m(E) === true || E.isFramebufferTexture && E.minFilter !== Ln && E.minFilter !== Yn ? Math.log2(Math.max(y.width, y.height)) + 1 : E.mipmaps !== void 0 && E.mipmaps.length > 0 ? E.mipmaps.length : E.isCompressedTexture && Array.isArray(E.image) ? y.mipmaps.length : 1;
    }
    function T(E) {
      let y = E.target;
      y.removeEventListener("dispose", T), I(y), y.isVideoTexture && h.delete(y);
    }
    function C(E) {
      let y = E.target;
      y.removeEventListener("dispose", C), M(y);
    }
    function I(E) {
      let y = i.get(E);
      if (y.__webglInit === void 0) return;
      let B = E.source, K = f.get(B);
      if (K) {
        let Q = K[y.__cacheKey];
        Q.usedTimes--, Q.usedTimes === 0 && b(E), Object.keys(K).length === 0 && f.delete(B);
      }
      i.remove(E);
    }
    function b(E) {
      let y = i.get(E);
      n.deleteTexture(y.__webglTexture);
      let B = E.source, K = f.get(B);
      delete K[y.__cacheKey], a.memory.textures--;
    }
    function M(E) {
      let y = i.get(E);
      if (E.depthTexture && (E.depthTexture.dispose(), i.remove(E.depthTexture)), E.isWebGLCubeRenderTarget) for (let K = 0; K < 6; K++) {
        if (Array.isArray(y.__webglFramebuffer[K])) for (let Q = 0; Q < y.__webglFramebuffer[K].length; Q++) n.deleteFramebuffer(y.__webglFramebuffer[K][Q]);
        else n.deleteFramebuffer(y.__webglFramebuffer[K]);
        y.__webglDepthbuffer && n.deleteRenderbuffer(y.__webglDepthbuffer[K]);
      }
      else {
        if (Array.isArray(y.__webglFramebuffer)) for (let K = 0; K < y.__webglFramebuffer.length; K++) n.deleteFramebuffer(y.__webglFramebuffer[K]);
        else n.deleteFramebuffer(y.__webglFramebuffer);
        if (y.__webglDepthbuffer && n.deleteRenderbuffer(y.__webglDepthbuffer), y.__webglMultisampledFramebuffer && n.deleteFramebuffer(y.__webglMultisampledFramebuffer), y.__webglColorRenderbuffer) for (let K = 0; K < y.__webglColorRenderbuffer.length; K++) y.__webglColorRenderbuffer[K] && n.deleteRenderbuffer(y.__webglColorRenderbuffer[K]);
        y.__webglDepthRenderbuffer && n.deleteRenderbuffer(y.__webglDepthRenderbuffer);
      }
      let B = E.textures;
      for (let K = 0, Q = B.length; K < Q; K++) {
        let Z = i.get(B[K]);
        Z.__webglTexture && (n.deleteTexture(Z.__webglTexture), a.memory.textures--), i.remove(B[K]);
      }
      i.remove(E);
    }
    let R = 0;
    function V() {
      R = 0;
    }
    function L() {
      let E = R;
      return E >= s.maxTextures && console.warn("THREE.WebGLTextures: Trying to use " + E + " texture units while this GPU supports only " + s.maxTextures), R += 1, E;
    }
    function z(E) {
      let y = [];
      return y.push(E.wrapS), y.push(E.wrapT), y.push(E.wrapR || 0), y.push(E.magFilter), y.push(E.minFilter), y.push(E.anisotropy), y.push(E.internalFormat), y.push(E.format), y.push(E.type), y.push(E.generateMipmaps), y.push(E.premultiplyAlpha), y.push(E.flipY), y.push(E.unpackAlignment), y.push(E.colorSpace), y.join();
    }
    function X(E, y) {
      let B = i.get(E);
      if (E.isVideoTexture && _e(E), E.isRenderTargetTexture === false && E.version > 0 && B.__version !== E.version) {
        let K = E.image;
        if (K === null) console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");
        else if (K.complete === false) console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");
        else {
          q(B, E, y);
          return;
        }
      }
      t.bindTexture(n.TEXTURE_2D, B.__webglTexture, n.TEXTURE0 + y);
    }
    function k(E, y) {
      let B = i.get(E);
      if (E.version > 0 && B.__version !== E.version) {
        q(B, E, y);
        return;
      }
      t.bindTexture(n.TEXTURE_2D_ARRAY, B.__webglTexture, n.TEXTURE0 + y);
    }
    function j(E, y) {
      let B = i.get(E);
      if (E.version > 0 && B.__version !== E.version) {
        q(B, E, y);
        return;
      }
      t.bindTexture(n.TEXTURE_3D, B.__webglTexture, n.TEXTURE0 + y);
    }
    function W(E, y) {
      let B = i.get(E);
      if (E.version > 0 && B.__version !== E.version) {
        ee(B, E, y);
        return;
      }
      t.bindTexture(n.TEXTURE_CUBE_MAP, B.__webglTexture, n.TEXTURE0 + y);
    }
    let se = { [Es]: n.REPEAT, [Zi]: n.CLAMP_TO_EDGE, [No]: n.MIRRORED_REPEAT }, re = { [Ln]: n.NEAREST, [Nf]: n.NEAREST_MIPMAP_NEAREST, [Ia]: n.NEAREST_MIPMAP_LINEAR, [Yn]: n.LINEAR, [_l]: n.LINEAR_MIPMAP_NEAREST, [is]: n.LINEAR_MIPMAP_LINEAR }, ae = { [zf]: n.NEVER, [Xf]: n.ALWAYS, [kf]: n.LESS, [Ph]: n.LEQUAL, [Vf]: n.EQUAL, [Wf]: n.GEQUAL, [Gf]: n.GREATER, [Hf]: n.NOTEQUAL };
    function Se(E, y) {
      if (y.type === si && e.has("OES_texture_float_linear") === false && (y.magFilter === Yn || y.magFilter === _l || y.magFilter === Ia || y.magFilter === is || y.minFilter === Yn || y.minFilter === _l || y.minFilter === Ia || y.minFilter === is) && console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."), n.texParameteri(E, n.TEXTURE_WRAP_S, se[y.wrapS]), n.texParameteri(E, n.TEXTURE_WRAP_T, se[y.wrapT]), (E === n.TEXTURE_3D || E === n.TEXTURE_2D_ARRAY) && n.texParameteri(E, n.TEXTURE_WRAP_R, se[y.wrapR]), n.texParameteri(E, n.TEXTURE_MAG_FILTER, re[y.magFilter]), n.texParameteri(E, n.TEXTURE_MIN_FILTER, re[y.minFilter]), y.compareFunction && (n.texParameteri(E, n.TEXTURE_COMPARE_MODE, n.COMPARE_REF_TO_TEXTURE), n.texParameteri(E, n.TEXTURE_COMPARE_FUNC, ae[y.compareFunction])), e.has("EXT_texture_filter_anisotropic") === true) {
        if (y.magFilter === Ln || y.minFilter !== Ia && y.minFilter !== is || y.type === si && e.has("OES_texture_float_linear") === false) return;
        if (y.anisotropy > 1 || i.get(y).__currentAnisotropy) {
          let B = e.get("EXT_texture_filter_anisotropic");
          n.texParameterf(E, B.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(y.anisotropy, s.getMaxAnisotropy())), i.get(y).__currentAnisotropy = y.anisotropy;
        }
      }
    }
    function Be(E, y) {
      let B = false;
      E.__webglInit === void 0 && (E.__webglInit = true, y.addEventListener("dispose", T));
      let K = y.source, Q = f.get(K);
      Q === void 0 && (Q = {}, f.set(K, Q));
      let Z = z(y);
      if (Z !== E.__cacheKey) {
        Q[Z] === void 0 && (Q[Z] = { texture: n.createTexture(), usedTimes: 0 }, a.memory.textures++, B = true), Q[Z].usedTimes++;
        let be = Q[E.__cacheKey];
        be !== void 0 && (Q[E.__cacheKey].usedTimes--, be.usedTimes === 0 && b(y)), E.__cacheKey = Z, E.__webglTexture = Q[Z].texture;
      }
      return B;
    }
    function q(E, y, B) {
      let K = n.TEXTURE_2D;
      (y.isDataArrayTexture || y.isCompressedArrayTexture) && (K = n.TEXTURE_2D_ARRAY), y.isData3DTexture && (K = n.TEXTURE_3D);
      let Q = Be(E, y), Z = y.source;
      t.bindTexture(K, E.__webglTexture, n.TEXTURE0 + B);
      let be = i.get(Z);
      if (Z.version !== be.__version || Q === true) {
        t.activeTexture(n.TEXTURE0 + B);
        let le = st.getPrimaries(st.workingColorSpace), pe = y.colorSpace === Di ? null : st.getPrimaries(y.colorSpace), nt = y.colorSpace === Di || le === pe ? n.NONE : n.BROWSER_DEFAULT_WEBGL;
        n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL, y.flipY), n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL, y.premultiplyAlpha), n.pixelStorei(n.UNPACK_ALIGNMENT, y.unpackAlignment), n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL, nt);
        let ie = _(y.image, false, s.maxTextureSize);
        ie = ot(y, ie);
        let xe = r.convert(y.format, y.colorSpace), Pe = r.convert(y.type), De = v(y.internalFormat, xe, Pe, y.colorSpace, y.isVideoTexture);
        Se(K, y);
        let ye, Qe = y.mipmaps, Ye = y.isVideoTexture !== true, bt = be.__version === void 0 || Q === true, U = Z.dataReady, he = A(y, ie);
        if (y.isDepthTexture) De = x(y.format === As, y.type), bt && (Ye ? t.texStorage2D(n.TEXTURE_2D, 1, De, ie.width, ie.height) : t.texImage2D(n.TEXTURE_2D, 0, De, ie.width, ie.height, 0, xe, Pe, null));
        else if (y.isDataTexture) if (Qe.length > 0) {
          Ye && bt && t.texStorage2D(n.TEXTURE_2D, he, De, Qe[0].width, Qe[0].height);
          for (let Y = 0, $ = Qe.length; Y < $; Y++) ye = Qe[Y], Ye ? U && t.texSubImage2D(n.TEXTURE_2D, Y, 0, 0, ye.width, ye.height, xe, Pe, ye.data) : t.texImage2D(n.TEXTURE_2D, Y, De, ye.width, ye.height, 0, xe, Pe, ye.data);
          y.generateMipmaps = false;
        } else Ye ? (bt && t.texStorage2D(n.TEXTURE_2D, he, De, ie.width, ie.height), U && t.texSubImage2D(n.TEXTURE_2D, 0, 0, 0, ie.width, ie.height, xe, Pe, ie.data)) : t.texImage2D(n.TEXTURE_2D, 0, De, ie.width, ie.height, 0, xe, Pe, ie.data);
        else if (y.isCompressedTexture) if (y.isCompressedArrayTexture) {
          Ye && bt && t.texStorage3D(n.TEXTURE_2D_ARRAY, he, De, Qe[0].width, Qe[0].height, ie.depth);
          for (let Y = 0, $ = Qe.length; Y < $; Y++) if (ye = Qe[Y], y.format !== Nn) if (xe !== null) if (Ye) {
            if (U) if (y.layerUpdates.size > 0) {
              let me = Oh(ye.width, ye.height, y.format, y.type);
              for (let de of y.layerUpdates) {
                let Ve = ye.data.subarray(de * me / ye.data.BYTES_PER_ELEMENT, (de + 1) * me / ye.data.BYTES_PER_ELEMENT);
                t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY, Y, 0, 0, de, ye.width, ye.height, 1, xe, Ve);
              }
              y.clearLayerUpdates();
            } else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY, Y, 0, 0, 0, ye.width, ye.height, ie.depth, xe, ye.data);
          } else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY, Y, De, ye.width, ye.height, ie.depth, 0, ye.data, 0, 0);
          else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");
          else Ye ? U && t.texSubImage3D(n.TEXTURE_2D_ARRAY, Y, 0, 0, 0, ye.width, ye.height, ie.depth, xe, Pe, ye.data) : t.texImage3D(n.TEXTURE_2D_ARRAY, Y, De, ye.width, ye.height, ie.depth, 0, xe, Pe, ye.data);
        } else {
          Ye && bt && t.texStorage2D(n.TEXTURE_2D, he, De, Qe[0].width, Qe[0].height);
          for (let Y = 0, $ = Qe.length; Y < $; Y++) ye = Qe[Y], y.format !== Nn ? xe !== null ? Ye ? U && t.compressedTexSubImage2D(n.TEXTURE_2D, Y, 0, 0, ye.width, ye.height, xe, ye.data) : t.compressedTexImage2D(n.TEXTURE_2D, Y, De, ye.width, ye.height, 0, ye.data) : console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()") : Ye ? U && t.texSubImage2D(n.TEXTURE_2D, Y, 0, 0, ye.width, ye.height, xe, Pe, ye.data) : t.texImage2D(n.TEXTURE_2D, Y, De, ye.width, ye.height, 0, xe, Pe, ye.data);
        }
        else if (y.isDataArrayTexture) if (Ye) {
          if (bt && t.texStorage3D(n.TEXTURE_2D_ARRAY, he, De, ie.width, ie.height, ie.depth), U) if (y.layerUpdates.size > 0) {
            let Y = Oh(ie.width, ie.height, y.format, y.type);
            for (let $ of y.layerUpdates) {
              let me = ie.data.subarray($ * Y / ie.data.BYTES_PER_ELEMENT, ($ + 1) * Y / ie.data.BYTES_PER_ELEMENT);
              t.texSubImage3D(n.TEXTURE_2D_ARRAY, 0, 0, 0, $, ie.width, ie.height, 1, xe, Pe, me);
            }
            y.clearLayerUpdates();
          } else t.texSubImage3D(n.TEXTURE_2D_ARRAY, 0, 0, 0, 0, ie.width, ie.height, ie.depth, xe, Pe, ie.data);
        } else t.texImage3D(n.TEXTURE_2D_ARRAY, 0, De, ie.width, ie.height, ie.depth, 0, xe, Pe, ie.data);
        else if (y.isData3DTexture) Ye ? (bt && t.texStorage3D(n.TEXTURE_3D, he, De, ie.width, ie.height, ie.depth), U && t.texSubImage3D(n.TEXTURE_3D, 0, 0, 0, 0, ie.width, ie.height, ie.depth, xe, Pe, ie.data)) : t.texImage3D(n.TEXTURE_3D, 0, De, ie.width, ie.height, ie.depth, 0, xe, Pe, ie.data);
        else if (y.isFramebufferTexture) {
          if (bt) if (Ye) t.texStorage2D(n.TEXTURE_2D, he, De, ie.width, ie.height);
          else {
            let Y = ie.width, $ = ie.height;
            for (let me = 0; me < he; me++) t.texImage2D(n.TEXTURE_2D, me, De, Y, $, 0, xe, Pe, null), Y >>= 1, $ >>= 1;
          }
        } else if (Qe.length > 0) {
          if (Ye && bt) {
            let Y = Te(Qe[0]);
            t.texStorage2D(n.TEXTURE_2D, he, De, Y.width, Y.height);
          }
          for (let Y = 0, $ = Qe.length; Y < $; Y++) ye = Qe[Y], Ye ? U && t.texSubImage2D(n.TEXTURE_2D, Y, 0, 0, xe, Pe, ye) : t.texImage2D(n.TEXTURE_2D, Y, De, xe, Pe, ye);
          y.generateMipmaps = false;
        } else if (Ye) {
          if (bt) {
            let Y = Te(ie);
            t.texStorage2D(n.TEXTURE_2D, he, De, Y.width, Y.height);
          }
          U && t.texSubImage2D(n.TEXTURE_2D, 0, 0, 0, xe, Pe, ie);
        } else t.texImage2D(n.TEXTURE_2D, 0, De, xe, Pe, ie);
        m(y) && d(K), be.__version = Z.version, y.onUpdate && y.onUpdate(y);
      }
      E.__version = y.version;
    }
    function ee(E, y, B) {
      if (y.image.length !== 6) return;
      let K = Be(E, y), Q = y.source;
      t.bindTexture(n.TEXTURE_CUBE_MAP, E.__webglTexture, n.TEXTURE0 + B);
      let Z = i.get(Q);
      if (Q.version !== Z.__version || K === true) {
        t.activeTexture(n.TEXTURE0 + B);
        let be = st.getPrimaries(st.workingColorSpace), le = y.colorSpace === Di ? null : st.getPrimaries(y.colorSpace), pe = y.colorSpace === Di || be === le ? n.NONE : n.BROWSER_DEFAULT_WEBGL;
        n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL, y.flipY), n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL, y.premultiplyAlpha), n.pixelStorei(n.UNPACK_ALIGNMENT, y.unpackAlignment), n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL, pe);
        let nt = y.isCompressedTexture || y.image[0].isCompressedTexture, ie = y.image[0] && y.image[0].isDataTexture, xe = [];
        for (let $ = 0; $ < 6; $++) !nt && !ie ? xe[$] = _(y.image[$], true, s.maxCubemapSize) : xe[$] = ie ? y.image[$].image : y.image[$], xe[$] = ot(y, xe[$]);
        let Pe = xe[0], De = r.convert(y.format, y.colorSpace), ye = r.convert(y.type), Qe = v(y.internalFormat, De, ye, y.colorSpace), Ye = y.isVideoTexture !== true, bt = Z.__version === void 0 || K === true, U = Q.dataReady, he = A(y, Pe);
        Se(n.TEXTURE_CUBE_MAP, y);
        let Y;
        if (nt) {
          Ye && bt && t.texStorage2D(n.TEXTURE_CUBE_MAP, he, Qe, Pe.width, Pe.height);
          for (let $ = 0; $ < 6; $++) {
            Y = xe[$].mipmaps;
            for (let me = 0; me < Y.length; me++) {
              let de = Y[me];
              y.format !== Nn ? De !== null ? Ye ? U && t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X + $, me, 0, 0, de.width, de.height, De, de.data) : t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X + $, me, Qe, de.width, de.height, 0, de.data) : console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()") : Ye ? U && t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X + $, me, 0, 0, de.width, de.height, De, ye, de.data) : t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X + $, me, Qe, de.width, de.height, 0, De, ye, de.data);
            }
          }
        } else {
          if (Y = y.mipmaps, Ye && bt) {
            Y.length > 0 && he++;
            let $ = Te(xe[0]);
            t.texStorage2D(n.TEXTURE_CUBE_MAP, he, Qe, $.width, $.height);
          }
          for (let $ = 0; $ < 6; $++) if (ie) {
            Ye ? U && t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X + $, 0, 0, 0, xe[$].width, xe[$].height, De, ye, xe[$].data) : t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X + $, 0, Qe, xe[$].width, xe[$].height, 0, De, ye, xe[$].data);
            for (let me = 0; me < Y.length; me++) {
              let Ve = Y[me].image[$].image;
              Ye ? U && t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X + $, me + 1, 0, 0, Ve.width, Ve.height, De, ye, Ve.data) : t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X + $, me + 1, Qe, Ve.width, Ve.height, 0, De, ye, Ve.data);
            }
          } else {
            Ye ? U && t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X + $, 0, 0, 0, De, ye, xe[$]) : t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X + $, 0, Qe, De, ye, xe[$]);
            for (let me = 0; me < Y.length; me++) {
              let de = Y[me];
              Ye ? U && t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X + $, me + 1, 0, 0, De, ye, de.image[$]) : t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X + $, me + 1, Qe, De, ye, de.image[$]);
            }
          }
        }
        m(y) && d(n.TEXTURE_CUBE_MAP), Z.__version = Q.version, y.onUpdate && y.onUpdate(y);
      }
      E.__version = y.version;
    }
    function oe(E, y, B, K, Q, Z) {
      let be = r.convert(B.format, B.colorSpace), le = r.convert(B.type), pe = v(B.internalFormat, be, le, B.colorSpace), nt = i.get(y), ie = i.get(B);
      if (ie.__renderTarget = y, !nt.__hasExternalTextures) {
        let xe = Math.max(1, y.width >> Z), Pe = Math.max(1, y.height >> Z);
        Q === n.TEXTURE_3D || Q === n.TEXTURE_2D_ARRAY ? t.texImage3D(Q, Z, pe, xe, Pe, y.depth, 0, be, le, null) : t.texImage2D(Q, Z, pe, xe, Pe, 0, be, le, null);
      }
      t.bindFramebuffer(n.FRAMEBUFFER, E), Xe(y) ? o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER, K, Q, ie.__webglTexture, 0, Ze(y)) : (Q === n.TEXTURE_2D || Q >= n.TEXTURE_CUBE_MAP_POSITIVE_X && Q <= n.TEXTURE_CUBE_MAP_NEGATIVE_Z) && n.framebufferTexture2D(n.FRAMEBUFFER, K, Q, ie.__webglTexture, Z), t.bindFramebuffer(n.FRAMEBUFFER, null);
    }
    function ne(E, y, B) {
      if (n.bindRenderbuffer(n.RENDERBUFFER, E), y.depthBuffer) {
        let K = y.depthTexture, Q = K && K.isDepthTexture ? K.type : null, Z = x(y.stencilBuffer, Q), be = y.stencilBuffer ? n.DEPTH_STENCIL_ATTACHMENT : n.DEPTH_ATTACHMENT, le = Ze(y);
        Xe(y) ? o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER, le, Z, y.width, y.height) : B ? n.renderbufferStorageMultisample(n.RENDERBUFFER, le, Z, y.width, y.height) : n.renderbufferStorage(n.RENDERBUFFER, Z, y.width, y.height), n.framebufferRenderbuffer(n.FRAMEBUFFER, be, n.RENDERBUFFER, E);
      } else {
        let K = y.textures;
        for (let Q = 0; Q < K.length; Q++) {
          let Z = K[Q], be = r.convert(Z.format, Z.colorSpace), le = r.convert(Z.type), pe = v(Z.internalFormat, be, le, Z.colorSpace), nt = Ze(y);
          B && Xe(y) === false ? n.renderbufferStorageMultisample(n.RENDERBUFFER, nt, pe, y.width, y.height) : Xe(y) ? o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER, nt, pe, y.width, y.height) : n.renderbufferStorage(n.RENDERBUFFER, pe, y.width, y.height);
        }
      }
      n.bindRenderbuffer(n.RENDERBUFFER, null);
    }
    function Me(E, y) {
      if (y && y.isWebGLCubeRenderTarget) throw new Error("Depth Texture with cube render targets is not supported");
      if (t.bindFramebuffer(n.FRAMEBUFFER, E), !(y.depthTexture && y.depthTexture.isDepthTexture)) throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");
      let K = i.get(y.depthTexture);
      K.__renderTarget = y, (!K.__webglTexture || y.depthTexture.image.width !== y.width || y.depthTexture.image.height !== y.height) && (y.depthTexture.image.width = y.width, y.depthTexture.image.height = y.height, y.depthTexture.needsUpdate = true), X(y.depthTexture, 0);
      let Q = K.__webglTexture, Z = Ze(y);
      if (y.depthTexture.format === bs) Xe(y) ? o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER, n.DEPTH_ATTACHMENT, n.TEXTURE_2D, Q, 0, Z) : n.framebufferTexture2D(n.FRAMEBUFFER, n.DEPTH_ATTACHMENT, n.TEXTURE_2D, Q, 0);
      else if (y.depthTexture.format === As) Xe(y) ? o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER, n.DEPTH_STENCIL_ATTACHMENT, n.TEXTURE_2D, Q, 0, Z) : n.framebufferTexture2D(n.FRAMEBUFFER, n.DEPTH_STENCIL_ATTACHMENT, n.TEXTURE_2D, Q, 0);
      else throw new Error("Unknown depthTexture format");
    }
    function He(E) {
      let y = i.get(E), B = E.isWebGLCubeRenderTarget === true;
      if (y.__boundDepthTexture !== E.depthTexture) {
        let K = E.depthTexture;
        if (y.__depthDisposeCallback && y.__depthDisposeCallback(), K) {
          let Q = () => {
            delete y.__boundDepthTexture, delete y.__depthDisposeCallback, K.removeEventListener("dispose", Q);
          };
          K.addEventListener("dispose", Q), y.__depthDisposeCallback = Q;
        }
        y.__boundDepthTexture = K;
      }
      if (E.depthTexture && !y.__autoAllocateDepthBuffer) {
        if (B) throw new Error("target.depthTexture not supported in Cube render targets");
        Me(y.__webglFramebuffer, E);
      } else if (B) {
        y.__webglDepthbuffer = [];
        for (let K = 0; K < 6; K++) if (t.bindFramebuffer(n.FRAMEBUFFER, y.__webglFramebuffer[K]), y.__webglDepthbuffer[K] === void 0) y.__webglDepthbuffer[K] = n.createRenderbuffer(), ne(y.__webglDepthbuffer[K], E, false);
        else {
          let Q = E.stencilBuffer ? n.DEPTH_STENCIL_ATTACHMENT : n.DEPTH_ATTACHMENT, Z = y.__webglDepthbuffer[K];
          n.bindRenderbuffer(n.RENDERBUFFER, Z), n.framebufferRenderbuffer(n.FRAMEBUFFER, Q, n.RENDERBUFFER, Z);
        }
      } else if (t.bindFramebuffer(n.FRAMEBUFFER, y.__webglFramebuffer), y.__webglDepthbuffer === void 0) y.__webglDepthbuffer = n.createRenderbuffer(), ne(y.__webglDepthbuffer, E, false);
      else {
        let K = E.stencilBuffer ? n.DEPTH_STENCIL_ATTACHMENT : n.DEPTH_ATTACHMENT, Q = y.__webglDepthbuffer;
        n.bindRenderbuffer(n.RENDERBUFFER, Q), n.framebufferRenderbuffer(n.FRAMEBUFFER, K, n.RENDERBUFFER, Q);
      }
      t.bindFramebuffer(n.FRAMEBUFFER, null);
    }
    function we(E, y, B) {
      let K = i.get(E);
      y !== void 0 && oe(K.__webglFramebuffer, E, E.texture, n.COLOR_ATTACHMENT0, n.TEXTURE_2D, 0), B !== void 0 && He(E);
    }
    function at(E) {
      let y = E.texture, B = i.get(E), K = i.get(y);
      E.addEventListener("dispose", C);
      let Q = E.textures, Z = E.isWebGLCubeRenderTarget === true, be = Q.length > 1;
      if (be || (K.__webglTexture === void 0 && (K.__webglTexture = n.createTexture()), K.__version = y.version, a.memory.textures++), Z) {
        B.__webglFramebuffer = [];
        for (let le = 0; le < 6; le++) if (y.mipmaps && y.mipmaps.length > 0) {
          B.__webglFramebuffer[le] = [];
          for (let pe = 0; pe < y.mipmaps.length; pe++) B.__webglFramebuffer[le][pe] = n.createFramebuffer();
        } else B.__webglFramebuffer[le] = n.createFramebuffer();
      } else {
        if (y.mipmaps && y.mipmaps.length > 0) {
          B.__webglFramebuffer = [];
          for (let le = 0; le < y.mipmaps.length; le++) B.__webglFramebuffer[le] = n.createFramebuffer();
        } else B.__webglFramebuffer = n.createFramebuffer();
        if (be) for (let le = 0, pe = Q.length; le < pe; le++) {
          let nt = i.get(Q[le]);
          nt.__webglTexture === void 0 && (nt.__webglTexture = n.createTexture(), a.memory.textures++);
        }
        if (E.samples > 0 && Xe(E) === false) {
          B.__webglMultisampledFramebuffer = n.createFramebuffer(), B.__webglColorRenderbuffer = [], t.bindFramebuffer(n.FRAMEBUFFER, B.__webglMultisampledFramebuffer);
          for (let le = 0; le < Q.length; le++) {
            let pe = Q[le];
            B.__webglColorRenderbuffer[le] = n.createRenderbuffer(), n.bindRenderbuffer(n.RENDERBUFFER, B.__webglColorRenderbuffer[le]);
            let nt = r.convert(pe.format, pe.colorSpace), ie = r.convert(pe.type), xe = v(pe.internalFormat, nt, ie, pe.colorSpace, E.isXRRenderTarget === true), Pe = Ze(E);
            n.renderbufferStorageMultisample(n.RENDERBUFFER, Pe, xe, E.width, E.height), n.framebufferRenderbuffer(n.FRAMEBUFFER, n.COLOR_ATTACHMENT0 + le, n.RENDERBUFFER, B.__webglColorRenderbuffer[le]);
          }
          n.bindRenderbuffer(n.RENDERBUFFER, null), E.depthBuffer && (B.__webglDepthRenderbuffer = n.createRenderbuffer(), ne(B.__webglDepthRenderbuffer, E, true)), t.bindFramebuffer(n.FRAMEBUFFER, null);
        }
      }
      if (Z) {
        t.bindTexture(n.TEXTURE_CUBE_MAP, K.__webglTexture), Se(n.TEXTURE_CUBE_MAP, y);
        for (let le = 0; le < 6; le++) if (y.mipmaps && y.mipmaps.length > 0) for (let pe = 0; pe < y.mipmaps.length; pe++) oe(B.__webglFramebuffer[le][pe], E, y, n.COLOR_ATTACHMENT0, n.TEXTURE_CUBE_MAP_POSITIVE_X + le, pe);
        else oe(B.__webglFramebuffer[le], E, y, n.COLOR_ATTACHMENT0, n.TEXTURE_CUBE_MAP_POSITIVE_X + le, 0);
        m(y) && d(n.TEXTURE_CUBE_MAP), t.unbindTexture();
      } else if (be) {
        for (let le = 0, pe = Q.length; le < pe; le++) {
          let nt = Q[le], ie = i.get(nt);
          t.bindTexture(n.TEXTURE_2D, ie.__webglTexture), Se(n.TEXTURE_2D, nt), oe(B.__webglFramebuffer, E, nt, n.COLOR_ATTACHMENT0 + le, n.TEXTURE_2D, 0), m(nt) && d(n.TEXTURE_2D);
        }
        t.unbindTexture();
      } else {
        let le = n.TEXTURE_2D;
        if ((E.isWebGL3DRenderTarget || E.isWebGLArrayRenderTarget) && (le = E.isWebGL3DRenderTarget ? n.TEXTURE_3D : n.TEXTURE_2D_ARRAY), t.bindTexture(le, K.__webglTexture), Se(le, y), y.mipmaps && y.mipmaps.length > 0) for (let pe = 0; pe < y.mipmaps.length; pe++) oe(B.__webglFramebuffer[pe], E, y, n.COLOR_ATTACHMENT0, le, pe);
        else oe(B.__webglFramebuffer, E, y, n.COLOR_ATTACHMENT0, le, 0);
        m(y) && d(le), t.unbindTexture();
      }
      E.depthBuffer && He(E);
    }
    function tt(E) {
      let y = E.textures;
      for (let B = 0, K = y.length; B < K; B++) {
        let Q = y[B];
        if (m(Q)) {
          let Z = w(E), be = i.get(Q).__webglTexture;
          t.bindTexture(Z, be), d(Z), t.unbindTexture();
        }
      }
    }
    let We = [], P = [];
    function St(E) {
      if (E.samples > 0) {
        if (Xe(E) === false) {
          let y = E.textures, B = E.width, K = E.height, Q = n.COLOR_BUFFER_BIT, Z = E.stencilBuffer ? n.DEPTH_STENCIL_ATTACHMENT : n.DEPTH_ATTACHMENT, be = i.get(E), le = y.length > 1;
          if (le) for (let pe = 0; pe < y.length; pe++) t.bindFramebuffer(n.FRAMEBUFFER, be.__webglMultisampledFramebuffer), n.framebufferRenderbuffer(n.FRAMEBUFFER, n.COLOR_ATTACHMENT0 + pe, n.RENDERBUFFER, null), t.bindFramebuffer(n.FRAMEBUFFER, be.__webglFramebuffer), n.framebufferTexture2D(n.DRAW_FRAMEBUFFER, n.COLOR_ATTACHMENT0 + pe, n.TEXTURE_2D, null, 0);
          t.bindFramebuffer(n.READ_FRAMEBUFFER, be.__webglMultisampledFramebuffer), t.bindFramebuffer(n.DRAW_FRAMEBUFFER, be.__webglFramebuffer);
          for (let pe = 0; pe < y.length; pe++) {
            if (E.resolveDepthBuffer && (E.depthBuffer && (Q |= n.DEPTH_BUFFER_BIT), E.stencilBuffer && E.resolveStencilBuffer && (Q |= n.STENCIL_BUFFER_BIT)), le) {
              n.framebufferRenderbuffer(n.READ_FRAMEBUFFER, n.COLOR_ATTACHMENT0, n.RENDERBUFFER, be.__webglColorRenderbuffer[pe]);
              let nt = i.get(y[pe]).__webglTexture;
              n.framebufferTexture2D(n.DRAW_FRAMEBUFFER, n.COLOR_ATTACHMENT0, n.TEXTURE_2D, nt, 0);
            }
            n.blitFramebuffer(0, 0, B, K, 0, 0, B, K, Q, n.NEAREST), l === true && (We.length = 0, P.length = 0, We.push(n.COLOR_ATTACHMENT0 + pe), E.depthBuffer && E.resolveDepthBuffer === false && (We.push(Z), P.push(Z), n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER, P)), n.invalidateFramebuffer(n.READ_FRAMEBUFFER, We));
          }
          if (t.bindFramebuffer(n.READ_FRAMEBUFFER, null), t.bindFramebuffer(n.DRAW_FRAMEBUFFER, null), le) for (let pe = 0; pe < y.length; pe++) {
            t.bindFramebuffer(n.FRAMEBUFFER, be.__webglMultisampledFramebuffer), n.framebufferRenderbuffer(n.FRAMEBUFFER, n.COLOR_ATTACHMENT0 + pe, n.RENDERBUFFER, be.__webglColorRenderbuffer[pe]);
            let nt = i.get(y[pe]).__webglTexture;
            t.bindFramebuffer(n.FRAMEBUFFER, be.__webglFramebuffer), n.framebufferTexture2D(n.DRAW_FRAMEBUFFER, n.COLOR_ATTACHMENT0 + pe, n.TEXTURE_2D, nt, 0);
          }
          t.bindFramebuffer(n.DRAW_FRAMEBUFFER, be.__webglMultisampledFramebuffer);
        } else if (E.depthBuffer && E.resolveDepthBuffer === false && l) {
          let y = E.stencilBuffer ? n.DEPTH_STENCIL_ATTACHMENT : n.DEPTH_ATTACHMENT;
          n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER, [y]);
        }
      }
    }
    function Ze(E) {
      return Math.min(s.maxSamples, E.samples);
    }
    function Xe(E) {
      let y = i.get(E);
      return E.samples > 0 && e.has("WEBGL_multisampled_render_to_texture") === true && y.__useRenderToTexture !== false;
    }
    function _e(E) {
      let y = a.render.frame;
      h.get(E) !== y && (h.set(E, y), E.update());
    }
    function ot(E, y) {
      let B = E.colorSpace, K = E.format, Q = E.type;
      return E.isCompressedTexture === true || E.isVideoTexture === true || B !== Cs && B !== Di && (st.getTransfer(B) === pt ? (K !== Nn || Q !== ii) && console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.") : console.error("THREE.WebGLTextures: Unsupported texture color space:", B)), y;
    }
    function Te(E) {
      return typeof HTMLImageElement < "u" && E instanceof HTMLImageElement ? (c.width = E.naturalWidth || E.width, c.height = E.naturalHeight || E.height) : typeof VideoFrame < "u" && E instanceof VideoFrame ? (c.width = E.displayWidth, c.height = E.displayHeight) : (c.width = E.width, c.height = E.height), c;
    }
    this.allocateTextureUnit = L, this.resetTextureUnits = V, this.setTexture2D = X, this.setTexture2DArray = k, this.setTexture3D = j, this.setTextureCube = W, this.rebindTextures = we, this.setupRenderTarget = at, this.updateRenderTargetMipmap = tt, this.updateMultisampleRenderTarget = St, this.setupDepthRenderbuffer = He, this.setupFrameBufferTexture = oe, this.useMultisampledRTT = Xe;
  }
  function Ox(n, e) {
    function t(i, s = Di) {
      let r, a = st.getTransfer(s);
      if (i === ii) return n.UNSIGNED_BYTE;
      if (i === yl) return n.UNSIGNED_SHORT_4_4_4_4;
      if (i === vl) return n.UNSIGNED_SHORT_5_5_5_1;
      if (i === bh) return n.UNSIGNED_INT_5_9_9_9_REV;
      if (i === Mh) return n.BYTE;
      if (i === Sh) return n.SHORT;
      if (i === Ir) return n.UNSIGNED_SHORT;
      if (i === xl) return n.INT;
      if (i === ss) return n.UNSIGNED_INT;
      if (i === si) return n.FLOAT;
      if (i === Pr) return n.HALF_FLOAT;
      if (i === wh) return n.ALPHA;
      if (i === Th) return n.RGB;
      if (i === Nn) return n.RGBA;
      if (i === Eh) return n.LUMINANCE;
      if (i === Ah) return n.LUMINANCE_ALPHA;
      if (i === bs) return n.DEPTH_COMPONENT;
      if (i === As) return n.DEPTH_STENCIL;
      if (i === Ch) return n.RED;
      if (i === Ml) return n.RED_INTEGER;
      if (i === Rh) return n.RG;
      if (i === Sl) return n.RG_INTEGER;
      if (i === bl) return n.RGBA_INTEGER;
      if (i === Pa || i === La || i === Da || i === Ua) if (a === pt) if (r = e.get("WEBGL_compressed_texture_s3tc_srgb"), r !== null) {
        if (i === Pa) return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;
        if (i === La) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;
        if (i === Da) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;
        if (i === Ua) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT;
      } else return null;
      else if (r = e.get("WEBGL_compressed_texture_s3tc"), r !== null) {
        if (i === Pa) return r.COMPRESSED_RGB_S3TC_DXT1_EXT;
        if (i === La) return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;
        if (i === Da) return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;
        if (i === Ua) return r.COMPRESSED_RGBA_S3TC_DXT5_EXT;
      } else return null;
      if (i === wl || i === Tl || i === El || i === Al) if (r = e.get("WEBGL_compressed_texture_pvrtc"), r !== null) {
        if (i === wl) return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;
        if (i === Tl) return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;
        if (i === El) return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;
        if (i === Al) return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG;
      } else return null;
      if (i === Cl || i === Rl || i === Il) if (r = e.get("WEBGL_compressed_texture_etc"), r !== null) {
        if (i === Cl || i === Rl) return a === pt ? r.COMPRESSED_SRGB8_ETC2 : r.COMPRESSED_RGB8_ETC2;
        if (i === Il) return a === pt ? r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC : r.COMPRESSED_RGBA8_ETC2_EAC;
      } else return null;
      if (i === Pl || i === Ll || i === Dl || i === Ul || i === Nl || i === Fl || i === Ol || i === Bl || i === zl || i === kl || i === Vl || i === Gl || i === Hl || i === Wl) if (r = e.get("WEBGL_compressed_texture_astc"), r !== null) {
        if (i === Pl) return a === pt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR : r.COMPRESSED_RGBA_ASTC_4x4_KHR;
        if (i === Ll) return a === pt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR : r.COMPRESSED_RGBA_ASTC_5x4_KHR;
        if (i === Dl) return a === pt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR : r.COMPRESSED_RGBA_ASTC_5x5_KHR;
        if (i === Ul) return a === pt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR : r.COMPRESSED_RGBA_ASTC_6x5_KHR;
        if (i === Nl) return a === pt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR : r.COMPRESSED_RGBA_ASTC_6x6_KHR;
        if (i === Fl) return a === pt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR : r.COMPRESSED_RGBA_ASTC_8x5_KHR;
        if (i === Ol) return a === pt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR : r.COMPRESSED_RGBA_ASTC_8x6_KHR;
        if (i === Bl) return a === pt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR : r.COMPRESSED_RGBA_ASTC_8x8_KHR;
        if (i === zl) return a === pt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR : r.COMPRESSED_RGBA_ASTC_10x5_KHR;
        if (i === kl) return a === pt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR : r.COMPRESSED_RGBA_ASTC_10x6_KHR;
        if (i === Vl) return a === pt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR : r.COMPRESSED_RGBA_ASTC_10x8_KHR;
        if (i === Gl) return a === pt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR : r.COMPRESSED_RGBA_ASTC_10x10_KHR;
        if (i === Hl) return a === pt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR : r.COMPRESSED_RGBA_ASTC_12x10_KHR;
        if (i === Wl) return a === pt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR : r.COMPRESSED_RGBA_ASTC_12x12_KHR;
      } else return null;
      if (i === Na || i === Xl || i === Yl) if (r = e.get("EXT_texture_compression_bptc"), r !== null) {
        if (i === Na) return a === pt ? r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT : r.COMPRESSED_RGBA_BPTC_UNORM_EXT;
        if (i === Xl) return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;
        if (i === Yl) return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT;
      } else return null;
      if (i === Ih || i === ql || i === Zl || i === Jl) if (r = e.get("EXT_texture_compression_rgtc"), r !== null) {
        if (i === Na) return r.COMPRESSED_RED_RGTC1_EXT;
        if (i === ql) return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;
        if (i === Zl) return r.COMPRESSED_RED_GREEN_RGTC2_EXT;
        if (i === Jl) return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT;
      } else return null;
      return i === Os ? n.UNSIGNED_INT_24_8 : n[i] !== void 0 ? n[i] : null;
    }
    return { convert: t };
  }
  var Bx = `
void main() {

	gl_Position = vec4( position, 1.0 );

}`, zx = `
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`, Kh = class {
    constructor() {
      this.texture = null, this.mesh = null, this.depthNear = 0, this.depthFar = 0;
    }
    init(e, t, i) {
      if (this.texture === null) {
        let s = new en(), r = e.properties.get(s);
        r.__webglTexture = t.texture, (t.depthNear !== i.depthNear || t.depthFar !== i.depthFar) && (this.depthNear = t.depthNear, this.depthFar = t.depthFar), this.texture = s;
      }
    }
    getMesh(e) {
      if (this.texture !== null && this.mesh === null) {
        let t = e.cameras[0].viewport, i = new Tn({ vertexShader: Bx, fragmentShader: zx, uniforms: { depthColor: { value: this.texture }, depthWidth: { value: t.z }, depthHeight: { value: t.w } } });
        this.mesh = new $t(new es(20, 20), i);
      }
      return this.mesh;
    }
    reset() {
      this.texture = null, this.mesh = null;
    }
    getDepthTexture() {
      return this.texture;
    }
  }, $h = class extends Ri {
    constructor(e, t) {
      super();
      let i = this, s = null, r = 1, a = null, o = "local-floor", l = 1, c = null, h = null, u = null, f = null, p = null, g = null, _ = new Kh(), m = t.getContextAttributes(), d = null, w = null, v = [], x = [], A = new Ne(), T = null, C = new Jt();
      C.viewport = new dt();
      let I = new Jt();
      I.viewport = new dt();
      let b = [C, I], M = new al(), R = null, V = null;
      this.cameraAutoUpdate = true, this.enabled = false, this.isPresenting = false, this.getController = function(q) {
        let ee = v[q];
        return ee === void 0 && (ee = new Mr(), v[q] = ee), ee.getTargetRaySpace();
      }, this.getControllerGrip = function(q) {
        let ee = v[q];
        return ee === void 0 && (ee = new Mr(), v[q] = ee), ee.getGripSpace();
      }, this.getHand = function(q) {
        let ee = v[q];
        return ee === void 0 && (ee = new Mr(), v[q] = ee), ee.getHandSpace();
      };
      function L(q) {
        let ee = x.indexOf(q.inputSource);
        if (ee === -1) return;
        let oe = v[ee];
        oe !== void 0 && (oe.update(q.inputSource, q.frame, c || a), oe.dispatchEvent({ type: q.type, data: q.inputSource }));
      }
      function z() {
        s.removeEventListener("select", L), s.removeEventListener("selectstart", L), s.removeEventListener("selectend", L), s.removeEventListener("squeeze", L), s.removeEventListener("squeezestart", L), s.removeEventListener("squeezeend", L), s.removeEventListener("end", z), s.removeEventListener("inputsourceschange", X);
        for (let q = 0; q < v.length; q++) {
          let ee = x[q];
          ee !== null && (x[q] = null, v[q].disconnect(ee));
        }
        R = null, V = null, _.reset(), e.setRenderTarget(d), p = null, f = null, u = null, s = null, w = null, Be.stop(), i.isPresenting = false, e.setPixelRatio(T), e.setSize(A.width, A.height, false), i.dispatchEvent({ type: "sessionend" });
      }
      this.setFramebufferScaleFactor = function(q) {
        r = q, i.isPresenting === true && console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.");
      }, this.setReferenceSpaceType = function(q) {
        o = q, i.isPresenting === true && console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.");
      }, this.getReferenceSpace = function() {
        return c || a;
      }, this.setReferenceSpace = function(q) {
        c = q;
      }, this.getBaseLayer = function() {
        return f !== null ? f : p;
      }, this.getBinding = function() {
        return u;
      }, this.getFrame = function() {
        return g;
      }, this.getSession = function() {
        return s;
      }, this.setSession = async function(q) {
        if (s = q, s !== null) {
          if (d = e.getRenderTarget(), s.addEventListener("select", L), s.addEventListener("selectstart", L), s.addEventListener("selectend", L), s.addEventListener("squeeze", L), s.addEventListener("squeezestart", L), s.addEventListener("squeezeend", L), s.addEventListener("end", z), s.addEventListener("inputsourceschange", X), m.xrCompatible !== true && await t.makeXRCompatible(), T = e.getPixelRatio(), e.getSize(A), typeof XRWebGLBinding < "u" && "createProjectionLayer" in XRWebGLBinding.prototype) {
            let oe = null, ne = null, Me = null;
            m.depth && (Me = m.stencil ? t.DEPTH24_STENCIL8 : t.DEPTH_COMPONENT24, oe = m.stencil ? As : bs, ne = m.stencil ? Os : ss);
            let He = { colorFormat: t.RGBA8, depthFormat: Me, scaleFactor: r };
            u = new XRWebGLBinding(s, t), f = u.createProjectionLayer(He), s.updateRenderState({ layers: [f] }), e.setPixelRatio(1), e.setSize(f.textureWidth, f.textureHeight, false), w = new ei(f.textureWidth, f.textureHeight, { format: Nn, type: ii, depthTexture: new ba(f.textureWidth, f.textureHeight, ne, void 0, void 0, void 0, void 0, void 0, void 0, oe), stencilBuffer: m.stencil, colorSpace: e.outputColorSpace, samples: m.antialias ? 4 : 0, resolveDepthBuffer: f.ignoreDepthValues === false, resolveStencilBuffer: f.ignoreDepthValues === false });
          } else {
            let oe = { antialias: m.antialias, alpha: true, depth: m.depth, stencil: m.stencil, framebufferScaleFactor: r };
            p = new XRWebGLLayer(s, t, oe), s.updateRenderState({ baseLayer: p }), e.setPixelRatio(1), e.setSize(p.framebufferWidth, p.framebufferHeight, false), w = new ei(p.framebufferWidth, p.framebufferHeight, { format: Nn, type: ii, colorSpace: e.outputColorSpace, stencilBuffer: m.stencil, resolveDepthBuffer: p.ignoreDepthValues === false, resolveStencilBuffer: p.ignoreDepthValues === false });
          }
          w.isXRRenderTarget = true, this.setFoveation(l), c = null, a = await s.requestReferenceSpace(o), Be.setContext(s), Be.start(), i.isPresenting = true, i.dispatchEvent({ type: "sessionstart" });
        }
      }, this.getEnvironmentBlendMode = function() {
        if (s !== null) return s.environmentBlendMode;
      }, this.getDepthTexture = function() {
        return _.getDepthTexture();
      };
      function X(q) {
        for (let ee = 0; ee < q.removed.length; ee++) {
          let oe = q.removed[ee], ne = x.indexOf(oe);
          ne >= 0 && (x[ne] = null, v[ne].disconnect(oe));
        }
        for (let ee = 0; ee < q.added.length; ee++) {
          let oe = q.added[ee], ne = x.indexOf(oe);
          if (ne === -1) {
            for (let He = 0; He < v.length; He++) if (He >= x.length) {
              x.push(oe), ne = He;
              break;
            } else if (x[He] === null) {
              x[He] = oe, ne = He;
              break;
            }
            if (ne === -1) break;
          }
          let Me = v[ne];
          Me && Me.connect(oe);
        }
      }
      let k = new D(), j = new D();
      function W(q, ee, oe) {
        k.setFromMatrixPosition(ee.matrixWorld), j.setFromMatrixPosition(oe.matrixWorld);
        let ne = k.distanceTo(j), Me = ee.projectionMatrix.elements, He = oe.projectionMatrix.elements, we = Me[14] / (Me[10] - 1), at = Me[14] / (Me[10] + 1), tt = (Me[9] + 1) / Me[5], We = (Me[9] - 1) / Me[5], P = (Me[8] - 1) / Me[0], St = (He[8] + 1) / He[0], Ze = we * P, Xe = we * St, _e = ne / (-P + St), ot = _e * -P;
        if (ee.matrixWorld.decompose(q.position, q.quaternion, q.scale), q.translateX(ot), q.translateZ(_e), q.matrixWorld.compose(q.position, q.quaternion, q.scale), q.matrixWorldInverse.copy(q.matrixWorld).invert(), Me[10] === -1) q.projectionMatrix.copy(ee.projectionMatrix), q.projectionMatrixInverse.copy(ee.projectionMatrixInverse);
        else {
          let Te = we + _e, E = at + _e, y = Ze - ot, B = Xe + (ne - ot), K = tt * at / E * Te, Q = We * at / E * Te;
          q.projectionMatrix.makePerspective(y, B, K, Q, Te, E), q.projectionMatrixInverse.copy(q.projectionMatrix).invert();
        }
      }
      function se(q, ee) {
        ee === null ? q.matrixWorld.copy(q.matrix) : q.matrixWorld.multiplyMatrices(ee.matrixWorld, q.matrix), q.matrixWorldInverse.copy(q.matrixWorld).invert();
      }
      this.updateCamera = function(q) {
        if (s === null) return;
        let ee = q.near, oe = q.far;
        _.texture !== null && (_.depthNear > 0 && (ee = _.depthNear), _.depthFar > 0 && (oe = _.depthFar)), M.near = I.near = C.near = ee, M.far = I.far = C.far = oe, (R !== M.near || V !== M.far) && (s.updateRenderState({ depthNear: M.near, depthFar: M.far }), R = M.near, V = M.far), C.layers.mask = q.layers.mask | 2, I.layers.mask = q.layers.mask | 4, M.layers.mask = C.layers.mask | I.layers.mask;
        let ne = q.parent, Me = M.cameras;
        se(M, ne);
        for (let He = 0; He < Me.length; He++) se(Me[He], ne);
        Me.length === 2 ? W(M, C, I) : M.projectionMatrix.copy(C.projectionMatrix), re(q, M, ne);
      };
      function re(q, ee, oe) {
        oe === null ? q.matrix.copy(ee.matrixWorld) : (q.matrix.copy(oe.matrixWorld), q.matrix.invert(), q.matrix.multiply(ee.matrixWorld)), q.matrix.decompose(q.position, q.quaternion, q.scale), q.updateMatrixWorld(true), q.projectionMatrix.copy(ee.projectionMatrix), q.projectionMatrixInverse.copy(ee.projectionMatrixInverse), q.isPerspectiveCamera && (q.fov = Bo * 2 * Math.atan(1 / q.projectionMatrix.elements[5]), q.zoom = 1);
      }
      this.getCamera = function() {
        return M;
      }, this.getFoveation = function() {
        if (!(f === null && p === null)) return l;
      }, this.setFoveation = function(q) {
        l = q, f !== null && (f.fixedFoveation = q), p !== null && p.fixedFoveation !== void 0 && (p.fixedFoveation = q);
      }, this.hasDepthSensing = function() {
        return _.texture !== null;
      }, this.getDepthSensingMesh = function() {
        return _.getMesh(M);
      };
      let ae = null;
      function Se(q, ee) {
        if (h = ee.getViewerPose(c || a), g = ee, h !== null) {
          let oe = h.views;
          p !== null && (e.setRenderTargetFramebuffer(w, p.framebuffer), e.setRenderTarget(w));
          let ne = false;
          oe.length !== M.cameras.length && (M.cameras.length = 0, ne = true);
          for (let we = 0; we < oe.length; we++) {
            let at = oe[we], tt = null;
            if (p !== null) tt = p.getViewport(at);
            else {
              let P = u.getViewSubImage(f, at);
              tt = P.viewport, we === 0 && (e.setRenderTargetTextures(w, P.colorTexture, f.ignoreDepthValues ? void 0 : P.depthStencilTexture), e.setRenderTarget(w));
            }
            let We = b[we];
            We === void 0 && (We = new Jt(), We.layers.enable(we), We.viewport = new dt(), b[we] = We), We.matrix.fromArray(at.transform.matrix), We.matrix.decompose(We.position, We.quaternion, We.scale), We.projectionMatrix.fromArray(at.projectionMatrix), We.projectionMatrixInverse.copy(We.projectionMatrix).invert(), We.viewport.set(tt.x, tt.y, tt.width, tt.height), we === 0 && (M.matrix.copy(We.matrix), M.matrix.decompose(M.position, M.quaternion, M.scale)), ne === true && M.cameras.push(We);
          }
          let Me = s.enabledFeatures;
          if (Me && Me.includes("depth-sensing") && s.depthUsage == "gpu-optimized" && u) {
            let we = u.getDepthInformation(oe[0]);
            we && we.isValid && we.texture && _.init(e, we, s.renderState);
          }
        }
        for (let oe = 0; oe < v.length; oe++) {
          let ne = x[oe], Me = v[oe];
          ne !== null && Me !== void 0 && Me.update(ne, ee, c || a);
        }
        ae && ae(q, ee), ee.detectedPlanes && i.dispatchEvent({ type: "planesdetected", data: ee }), g = null;
      }
      let Be = new bd();
      Be.setAnimationLoop(Se), this.setAnimationLoop = function(q) {
        ae = q;
      }, this.dispose = function() {
      };
    }
  }, ks = new Dn(), kx = new yt();
  function Vx(n, e) {
    function t(m, d) {
      m.matrixAutoUpdate === true && m.updateMatrix(), d.value.copy(m.matrix);
    }
    function i(m, d) {
      d.color.getRGB(m.fogColor.value, Uh(n)), d.isFog ? (m.fogNear.value = d.near, m.fogFar.value = d.far) : d.isFogExp2 && (m.fogDensity.value = d.density);
    }
    function s(m, d, w, v, x) {
      d.isMeshBasicMaterial || d.isMeshLambertMaterial ? r(m, d) : d.isMeshToonMaterial ? (r(m, d), u(m, d)) : d.isMeshPhongMaterial ? (r(m, d), h(m, d)) : d.isMeshStandardMaterial ? (r(m, d), f(m, d), d.isMeshPhysicalMaterial && p(m, d, x)) : d.isMeshMatcapMaterial ? (r(m, d), g(m, d)) : d.isMeshDepthMaterial ? r(m, d) : d.isMeshDistanceMaterial ? (r(m, d), _(m, d)) : d.isMeshNormalMaterial ? r(m, d) : d.isLineBasicMaterial ? (a(m, d), d.isLineDashedMaterial && o(m, d)) : d.isPointsMaterial ? l(m, d, w, v) : d.isSpriteMaterial ? c(m, d) : d.isShadowMaterial ? (m.color.value.copy(d.color), m.opacity.value = d.opacity) : d.isShaderMaterial && (d.uniformsNeedUpdate = false);
    }
    function r(m, d) {
      m.opacity.value = d.opacity, d.color && m.diffuse.value.copy(d.color), d.emissive && m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity), d.map && (m.map.value = d.map, t(d.map, m.mapTransform)), d.alphaMap && (m.alphaMap.value = d.alphaMap, t(d.alphaMap, m.alphaMapTransform)), d.bumpMap && (m.bumpMap.value = d.bumpMap, t(d.bumpMap, m.bumpMapTransform), m.bumpScale.value = d.bumpScale, d.side === tn && (m.bumpScale.value *= -1)), d.normalMap && (m.normalMap.value = d.normalMap, t(d.normalMap, m.normalMapTransform), m.normalScale.value.copy(d.normalScale), d.side === tn && m.normalScale.value.negate()), d.displacementMap && (m.displacementMap.value = d.displacementMap, t(d.displacementMap, m.displacementMapTransform), m.displacementScale.value = d.displacementScale, m.displacementBias.value = d.displacementBias), d.emissiveMap && (m.emissiveMap.value = d.emissiveMap, t(d.emissiveMap, m.emissiveMapTransform)), d.specularMap && (m.specularMap.value = d.specularMap, t(d.specularMap, m.specularMapTransform)), d.alphaTest > 0 && (m.alphaTest.value = d.alphaTest);
      let w = e.get(d), v = w.envMap, x = w.envMapRotation;
      v && (m.envMap.value = v, ks.copy(x), ks.x *= -1, ks.y *= -1, ks.z *= -1, v.isCubeTexture && v.isRenderTargetTexture === false && (ks.y *= -1, ks.z *= -1), m.envMapRotation.value.setFromMatrix4(kx.makeRotationFromEuler(ks)), m.flipEnvMap.value = v.isCubeTexture && v.isRenderTargetTexture === false ? -1 : 1, m.reflectivity.value = d.reflectivity, m.ior.value = d.ior, m.refractionRatio.value = d.refractionRatio), d.lightMap && (m.lightMap.value = d.lightMap, m.lightMapIntensity.value = d.lightMapIntensity, t(d.lightMap, m.lightMapTransform)), d.aoMap && (m.aoMap.value = d.aoMap, m.aoMapIntensity.value = d.aoMapIntensity, t(d.aoMap, m.aoMapTransform));
    }
    function a(m, d) {
      m.diffuse.value.copy(d.color), m.opacity.value = d.opacity, d.map && (m.map.value = d.map, t(d.map, m.mapTransform));
    }
    function o(m, d) {
      m.dashSize.value = d.dashSize, m.totalSize.value = d.dashSize + d.gapSize, m.scale.value = d.scale;
    }
    function l(m, d, w, v) {
      m.diffuse.value.copy(d.color), m.opacity.value = d.opacity, m.size.value = d.size * w, m.scale.value = v * 0.5, d.map && (m.map.value = d.map, t(d.map, m.uvTransform)), d.alphaMap && (m.alphaMap.value = d.alphaMap, t(d.alphaMap, m.alphaMapTransform)), d.alphaTest > 0 && (m.alphaTest.value = d.alphaTest);
    }
    function c(m, d) {
      m.diffuse.value.copy(d.color), m.opacity.value = d.opacity, m.rotation.value = d.rotation, d.map && (m.map.value = d.map, t(d.map, m.mapTransform)), d.alphaMap && (m.alphaMap.value = d.alphaMap, t(d.alphaMap, m.alphaMapTransform)), d.alphaTest > 0 && (m.alphaTest.value = d.alphaTest);
    }
    function h(m, d) {
      m.specular.value.copy(d.specular), m.shininess.value = Math.max(d.shininess, 1e-4);
    }
    function u(m, d) {
      d.gradientMap && (m.gradientMap.value = d.gradientMap);
    }
    function f(m, d) {
      m.metalness.value = d.metalness, d.metalnessMap && (m.metalnessMap.value = d.metalnessMap, t(d.metalnessMap, m.metalnessMapTransform)), m.roughness.value = d.roughness, d.roughnessMap && (m.roughnessMap.value = d.roughnessMap, t(d.roughnessMap, m.roughnessMapTransform)), d.envMap && (m.envMapIntensity.value = d.envMapIntensity);
    }
    function p(m, d, w) {
      m.ior.value = d.ior, d.sheen > 0 && (m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen), m.sheenRoughness.value = d.sheenRoughness, d.sheenColorMap && (m.sheenColorMap.value = d.sheenColorMap, t(d.sheenColorMap, m.sheenColorMapTransform)), d.sheenRoughnessMap && (m.sheenRoughnessMap.value = d.sheenRoughnessMap, t(d.sheenRoughnessMap, m.sheenRoughnessMapTransform))), d.clearcoat > 0 && (m.clearcoat.value = d.clearcoat, m.clearcoatRoughness.value = d.clearcoatRoughness, d.clearcoatMap && (m.clearcoatMap.value = d.clearcoatMap, t(d.clearcoatMap, m.clearcoatMapTransform)), d.clearcoatRoughnessMap && (m.clearcoatRoughnessMap.value = d.clearcoatRoughnessMap, t(d.clearcoatRoughnessMap, m.clearcoatRoughnessMapTransform)), d.clearcoatNormalMap && (m.clearcoatNormalMap.value = d.clearcoatNormalMap, t(d.clearcoatNormalMap, m.clearcoatNormalMapTransform), m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale), d.side === tn && m.clearcoatNormalScale.value.negate())), d.dispersion > 0 && (m.dispersion.value = d.dispersion), d.iridescence > 0 && (m.iridescence.value = d.iridescence, m.iridescenceIOR.value = d.iridescenceIOR, m.iridescenceThicknessMinimum.value = d.iridescenceThicknessRange[0], m.iridescenceThicknessMaximum.value = d.iridescenceThicknessRange[1], d.iridescenceMap && (m.iridescenceMap.value = d.iridescenceMap, t(d.iridescenceMap, m.iridescenceMapTransform)), d.iridescenceThicknessMap && (m.iridescenceThicknessMap.value = d.iridescenceThicknessMap, t(d.iridescenceThicknessMap, m.iridescenceThicknessMapTransform))), d.transmission > 0 && (m.transmission.value = d.transmission, m.transmissionSamplerMap.value = w.texture, m.transmissionSamplerSize.value.set(w.width, w.height), d.transmissionMap && (m.transmissionMap.value = d.transmissionMap, t(d.transmissionMap, m.transmissionMapTransform)), m.thickness.value = d.thickness, d.thicknessMap && (m.thicknessMap.value = d.thicknessMap, t(d.thicknessMap, m.thicknessMapTransform)), m.attenuationDistance.value = d.attenuationDistance, m.attenuationColor.value.copy(d.attenuationColor)), d.anisotropy > 0 && (m.anisotropyVector.value.set(d.anisotropy * Math.cos(d.anisotropyRotation), d.anisotropy * Math.sin(d.anisotropyRotation)), d.anisotropyMap && (m.anisotropyMap.value = d.anisotropyMap, t(d.anisotropyMap, m.anisotropyMapTransform))), m.specularIntensity.value = d.specularIntensity, m.specularColor.value.copy(d.specularColor), d.specularColorMap && (m.specularColorMap.value = d.specularColorMap, t(d.specularColorMap, m.specularColorMapTransform)), d.specularIntensityMap && (m.specularIntensityMap.value = d.specularIntensityMap, t(d.specularIntensityMap, m.specularIntensityMapTransform));
    }
    function g(m, d) {
      d.matcap && (m.matcap.value = d.matcap);
    }
    function _(m, d) {
      let w = e.get(d).light;
      m.referencePosition.value.setFromMatrixPosition(w.matrixWorld), m.nearDistance.value = w.shadow.camera.near, m.farDistance.value = w.shadow.camera.far;
    }
    return { refreshFogUniforms: i, refreshMaterialUniforms: s };
  }
  function Gx(n, e, t, i) {
    let s = {}, r = {}, a = [], o = n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);
    function l(w, v) {
      let x = v.program;
      i.uniformBlockBinding(w, x);
    }
    function c(w, v) {
      let x = s[w.id];
      x === void 0 && (g(w), x = h(w), s[w.id] = x, w.addEventListener("dispose", m));
      let A = v.program;
      i.updateUBOMapping(w, A);
      let T = e.render.frame;
      r[w.id] !== T && (f(w), r[w.id] = T);
    }
    function h(w) {
      let v = u();
      w.__bindingPointIndex = v;
      let x = n.createBuffer(), A = w.__size, T = w.usage;
      return n.bindBuffer(n.UNIFORM_BUFFER, x), n.bufferData(n.UNIFORM_BUFFER, A, T), n.bindBuffer(n.UNIFORM_BUFFER, null), n.bindBufferBase(n.UNIFORM_BUFFER, v, x), x;
    }
    function u() {
      for (let w = 0; w < o; w++) if (a.indexOf(w) === -1) return a.push(w), w;
      return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."), 0;
    }
    function f(w) {
      let v = s[w.id], x = w.uniforms, A = w.__cache;
      n.bindBuffer(n.UNIFORM_BUFFER, v);
      for (let T = 0, C = x.length; T < C; T++) {
        let I = Array.isArray(x[T]) ? x[T] : [x[T]];
        for (let b = 0, M = I.length; b < M; b++) {
          let R = I[b];
          if (p(R, T, b, A) === true) {
            let V = R.__offset, L = Array.isArray(R.value) ? R.value : [R.value], z = 0;
            for (let X = 0; X < L.length; X++) {
              let k = L[X], j = _(k);
              typeof k == "number" || typeof k == "boolean" ? (R.__data[0] = k, n.bufferSubData(n.UNIFORM_BUFFER, V + z, R.__data)) : k.isMatrix3 ? (R.__data[0] = k.elements[0], R.__data[1] = k.elements[1], R.__data[2] = k.elements[2], R.__data[3] = 0, R.__data[4] = k.elements[3], R.__data[5] = k.elements[4], R.__data[6] = k.elements[5], R.__data[7] = 0, R.__data[8] = k.elements[6], R.__data[9] = k.elements[7], R.__data[10] = k.elements[8], R.__data[11] = 0) : (k.toArray(R.__data, z), z += j.storage / Float32Array.BYTES_PER_ELEMENT);
            }
            n.bufferSubData(n.UNIFORM_BUFFER, V, R.__data);
          }
        }
      }
      n.bindBuffer(n.UNIFORM_BUFFER, null);
    }
    function p(w, v, x, A) {
      let T = w.value, C = v + "_" + x;
      if (A[C] === void 0) return typeof T == "number" || typeof T == "boolean" ? A[C] = T : A[C] = T.clone(), true;
      {
        let I = A[C];
        if (typeof T == "number" || typeof T == "boolean") {
          if (I !== T) return A[C] = T, true;
        } else if (I.equals(T) === false) return I.copy(T), true;
      }
      return false;
    }
    function g(w) {
      let v = w.uniforms, x = 0, A = 16;
      for (let C = 0, I = v.length; C < I; C++) {
        let b = Array.isArray(v[C]) ? v[C] : [v[C]];
        for (let M = 0, R = b.length; M < R; M++) {
          let V = b[M], L = Array.isArray(V.value) ? V.value : [V.value];
          for (let z = 0, X = L.length; z < X; z++) {
            let k = L[z], j = _(k), W = x % A, se = W % j.boundary, re = W + se;
            x += se, re !== 0 && A - re < j.storage && (x += A - re), V.__data = new Float32Array(j.storage / Float32Array.BYTES_PER_ELEMENT), V.__offset = x, x += j.storage;
          }
        }
      }
      let T = x % A;
      return T > 0 && (x += A - T), w.__size = x, w.__cache = {}, this;
    }
    function _(w) {
      let v = { boundary: 0, storage: 0 };
      return typeof w == "number" || typeof w == "boolean" ? (v.boundary = 4, v.storage = 4) : w.isVector2 ? (v.boundary = 8, v.storage = 8) : w.isVector3 || w.isColor ? (v.boundary = 16, v.storage = 12) : w.isVector4 ? (v.boundary = 16, v.storage = 16) : w.isMatrix3 ? (v.boundary = 48, v.storage = 48) : w.isMatrix4 ? (v.boundary = 64, v.storage = 64) : w.isTexture ? console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.") : console.warn("THREE.WebGLRenderer: Unsupported uniform value type.", w), v;
    }
    function m(w) {
      let v = w.target;
      v.removeEventListener("dispose", m);
      let x = a.indexOf(v.__bindingPointIndex);
      a.splice(x, 1), n.deleteBuffer(s[v.id]), delete s[v.id], delete r[v.id];
    }
    function d() {
      for (let w in s) n.deleteBuffer(s[w]);
      a = [], s = {}, r = {};
    }
    return { bind: l, update: c, dispose: d };
  }
  var nc = class {
    constructor(e = {}) {
      let { canvas: t = Yf(), context: i = null, depth: s = true, stencil: r = false, alpha: a = false, antialias: o = false, premultipliedAlpha: l = true, preserveDrawingBuffer: c = false, powerPreference: h = "default", failIfMajorPerformanceCaveat: u = false, reverseDepthBuffer: f = false } = e;
      this.isWebGLRenderer = true;
      let p;
      if (i !== null) {
        if (typeof WebGLRenderingContext < "u" && i instanceof WebGLRenderingContext) throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");
        p = i.getContextAttributes().alpha;
      } else p = a;
      let g = new Uint32Array(4), _ = new Int32Array(4), m = null, d = null, w = [], v = [];
      this.domElement = t, this.debug = { checkShaderErrors: true, onShaderError: null }, this.autoClear = true, this.autoClearColor = true, this.autoClearDepth = true, this.autoClearStencil = true, this.sortObjects = true, this.clippingPlanes = [], this.localClippingEnabled = false, this._outputColorSpace = zt, this.toneMapping = Li, this.toneMappingExposure = 1;
      let x = this, A = false, T = 0, C = 0, I = null, b = -1, M = null, R = new dt(), V = new dt(), L = null, z = new ke(0), X = 0, k = t.width, j = t.height, W = 1, se = null, re = null, ae = new dt(0, 0, k, j), Se = new dt(0, 0, k, j), Be = false, q = new br(), ee = false, oe = false;
      this.transmissionResolutionScale = 1;
      let ne = new yt(), Me = new yt(), He = new D(), we = new dt(), at = { background: null, fog: null, environment: null, overrideMaterial: null, isScene: true }, tt = false;
      function We() {
        return I === null ? W : 1;
      }
      let P = i;
      function St(S, N) {
        return t.getContext(S, N);
      }
      try {
        let S = { alpha: true, depth: s, stencil: r, antialias: o, premultipliedAlpha: l, preserveDrawingBuffer: c, powerPreference: h, failIfMajorPerformanceCaveat: u };
        if ("setAttribute" in t && t.setAttribute("data-engine", `three.js r${"174"}`), t.addEventListener("webglcontextlost", $, false), t.addEventListener("webglcontextrestored", me, false), t.addEventListener("webglcontextcreationerror", de, false), P === null) {
          let N = "webgl2";
          if (P = St(N, S), P === null) throw St(N) ? new Error("Error creating WebGL context with your selected attributes.") : new Error("Error creating WebGL context.");
        }
      } catch (S) {
        throw console.error("THREE.WebGLRenderer: " + S.message), S;
      }
      let Ze, Xe, _e, ot, Te, E, y, B, K, Q, Z, be, le, pe, nt, ie, xe, Pe, De, ye, Qe, Ye, bt, U;
      function he() {
        Ze = new a_(P), Ze.init(), Ye = new Ox(P, Ze), Xe = new Qg(P, Ze, e, Ye), _e = new Nx(P, Ze), Xe.reverseDepthBuffer && f && _e.buffers.depth.setReversed(true), ot = new c_(P), Te = new Sx(), E = new Fx(P, Ze, _e, Te, Xe, Ye, ot), y = new t_(x), B = new r_(x), K = new mm(P), bt = new $g(P, K), Q = new o_(P, K, ot, bt), Z = new u_(P, Q, K, ot), De = new h_(P, Xe, E), ie = new e_(Te), be = new Mx(x, y, B, Ze, Xe, bt, ie), le = new Vx(x, Te), pe = new wx(), nt = new Ix(Ze), Pe = new Kg(x, y, B, _e, Z, p, l), xe = new Dx(x, Z, Xe), U = new Gx(P, ot, Xe, _e), ye = new jg(P, Ze, ot), Qe = new l_(P, Ze, ot), ot.programs = be.programs, x.capabilities = Xe, x.extensions = Ze, x.properties = Te, x.renderLists = pe, x.shadowMap = xe, x.state = _e, x.info = ot;
      }
      he();
      let Y = new $h(x, P);
      this.xr = Y, this.getContext = function() {
        return P;
      }, this.getContextAttributes = function() {
        return P.getContextAttributes();
      }, this.forceContextLoss = function() {
        let S = Ze.get("WEBGL_lose_context");
        S && S.loseContext();
      }, this.forceContextRestore = function() {
        let S = Ze.get("WEBGL_lose_context");
        S && S.restoreContext();
      }, this.getPixelRatio = function() {
        return W;
      }, this.setPixelRatio = function(S) {
        S !== void 0 && (W = S, this.setSize(k, j, false));
      }, this.getSize = function(S) {
        return S.set(k, j);
      }, this.setSize = function(S, N, G = true) {
        if (Y.isPresenting) {
          console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");
          return;
        }
        k = S, j = N, t.width = Math.floor(S * W), t.height = Math.floor(N * W), G === true && (t.style.width = S + "px", t.style.height = N + "px"), this.setViewport(0, 0, S, N);
      }, this.getDrawingBufferSize = function(S) {
        return S.set(k * W, j * W).floor();
      }, this.setDrawingBufferSize = function(S, N, G) {
        k = S, j = N, W = G, t.width = Math.floor(S * G), t.height = Math.floor(N * G), this.setViewport(0, 0, S, N);
      }, this.getCurrentViewport = function(S) {
        return S.copy(R);
      }, this.getViewport = function(S) {
        return S.copy(ae);
      }, this.setViewport = function(S, N, G, H) {
        S.isVector4 ? ae.set(S.x, S.y, S.z, S.w) : ae.set(S, N, G, H), _e.viewport(R.copy(ae).multiplyScalar(W).round());
      }, this.getScissor = function(S) {
        return S.copy(Se);
      }, this.setScissor = function(S, N, G, H) {
        S.isVector4 ? Se.set(S.x, S.y, S.z, S.w) : Se.set(S, N, G, H), _e.scissor(V.copy(Se).multiplyScalar(W).round());
      }, this.getScissorTest = function() {
        return Be;
      }, this.setScissorTest = function(S) {
        _e.setScissorTest(Be = S);
      }, this.setOpaqueSort = function(S) {
        se = S;
      }, this.setTransparentSort = function(S) {
        re = S;
      }, this.getClearColor = function(S) {
        return S.copy(Pe.getClearColor());
      }, this.setClearColor = function() {
        Pe.setClearColor(...arguments);
      }, this.getClearAlpha = function() {
        return Pe.getClearAlpha();
      }, this.setClearAlpha = function() {
        Pe.setClearAlpha(...arguments);
      }, this.clear = function(S = true, N = true, G = true) {
        let H = 0;
        if (S) {
          let O = false;
          if (I !== null) {
            let te = I.texture.format;
            O = te === bl || te === Sl || te === Ml;
          }
          if (O) {
            let te = I.texture.type, ue = te === ii || te === ss || te === Ir || te === Os || te === yl || te === vl, ge = Pe.getClearColor(), ve = Pe.getClearAlpha(), Ue = ge.r, Fe = ge.g, Ee = ge.b;
            ue ? (g[0] = Ue, g[1] = Fe, g[2] = Ee, g[3] = ve, P.clearBufferuiv(P.COLOR, 0, g)) : (_[0] = Ue, _[1] = Fe, _[2] = Ee, _[3] = ve, P.clearBufferiv(P.COLOR, 0, _));
          } else H |= P.COLOR_BUFFER_BIT;
        }
        N && (H |= P.DEPTH_BUFFER_BIT), G && (H |= P.STENCIL_BUFFER_BIT, this.state.buffers.stencil.setMask(4294967295)), P.clear(H);
      }, this.clearColor = function() {
        this.clear(true, false, false);
      }, this.clearDepth = function() {
        this.clear(false, true, false);
      }, this.clearStencil = function() {
        this.clear(false, false, true);
      }, this.dispose = function() {
        t.removeEventListener("webglcontextlost", $, false), t.removeEventListener("webglcontextrestored", me, false), t.removeEventListener("webglcontextcreationerror", de, false), Pe.dispose(), pe.dispose(), nt.dispose(), Te.dispose(), y.dispose(), B.dispose(), Z.dispose(), bt.dispose(), U.dispose(), be.dispose(), Y.dispose(), Y.removeEventListener("sessionstart", Eu), Y.removeEventListener("sessionend", Au), gs.stop();
      };
      function $(S) {
        S.preventDefault(), console.log("THREE.WebGLRenderer: Context Lost."), A = true;
      }
      function me() {
        console.log("THREE.WebGLRenderer: Context Restored."), A = false;
        let S = ot.autoReset, N = xe.enabled, G = xe.autoUpdate, H = xe.needsUpdate, O = xe.type;
        he(), ot.autoReset = S, xe.enabled = N, xe.autoUpdate = G, xe.needsUpdate = H, xe.type = O;
      }
      function de(S) {
        console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ", S.statusMessage);
      }
      function Ve(S) {
        let N = S.target;
        N.removeEventListener("dispose", Ve), Ut(N);
      }
      function Ut(S) {
        on(S), Te.remove(S);
      }
      function on(S) {
        let N = Te.get(S).programs;
        N !== void 0 && (N.forEach(function(G) {
          be.releaseProgram(G);
        }), S.isShaderMaterial && be.releaseShaderCache(S));
      }
      this.renderBufferDirect = function(S, N, G, H, O, te) {
        N === null && (N = at);
        let ue = O.isMesh && O.matrixWorld.determinant() < 0, ge = Pp(S, N, G, H, O);
        _e.setMaterial(H, ue);
        let ve = G.index, Ue = 1;
        if (H.wireframe === true) {
          if (ve = Q.getWireframeAttribute(G), ve === void 0) return;
          Ue = 2;
        }
        let Fe = G.drawRange, Ee = G.attributes.position, it = Fe.start * Ue, ht = (Fe.start + Fe.count) * Ue;
        te !== null && (it = Math.max(it, te.start * Ue), ht = Math.min(ht, (te.start + te.count) * Ue)), ve !== null ? (it = Math.max(it, 0), ht = Math.min(ht, ve.count)) : Ee != null && (it = Math.max(it, 0), ht = Math.min(ht, Ee.count));
        let Ot = ht - it;
        if (Ot < 0 || Ot === 1 / 0) return;
        bt.setup(O, H, ge, G, ve);
        let Nt, lt = ye;
        if (ve !== null && (Nt = K.get(ve), lt = Qe, lt.setIndex(Nt)), O.isMesh) H.wireframe === true ? (_e.setLineWidth(H.wireframeLinewidth * We()), lt.setMode(P.LINES)) : lt.setMode(P.TRIANGLES);
        else if (O.isLine) {
          let Ae = H.linewidth;
          Ae === void 0 && (Ae = 1), _e.setLineWidth(Ae * We()), O.isLineSegments ? lt.setMode(P.LINES) : O.isLineLoop ? lt.setMode(P.LINE_LOOP) : lt.setMode(P.LINE_STRIP);
        } else O.isPoints ? lt.setMode(P.POINTS) : O.isSprite && lt.setMode(P.TRIANGLES);
        if (O.isBatchedMesh) if (O._multiDrawInstances !== null) rs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."), lt.renderMultiDrawInstances(O._multiDrawStarts, O._multiDrawCounts, O._multiDrawCount, O._multiDrawInstances);
        else if (Ze.get("WEBGL_multi_draw")) lt.renderMultiDraw(O._multiDrawStarts, O._multiDrawCounts, O._multiDrawCount);
        else {
          let Ae = O._multiDrawStarts, Qt = O._multiDrawCounts, ut = O._multiDrawCount, Gn = ve ? K.get(ve).bytesPerElement : 1, nr = Te.get(H).currentProgram.getUniforms();
          for (let Sn = 0; Sn < ut; Sn++) nr.setValue(P, "_gl_DrawID", Sn), lt.render(Ae[Sn] / Gn, Qt[Sn]);
        }
        else if (O.isInstancedMesh) lt.renderInstances(it, Ot, O.count);
        else if (G.isInstancedBufferGeometry) {
          let Ae = G._maxInstanceCount !== void 0 ? G._maxInstanceCount : 1 / 0, Qt = Math.min(G.instanceCount, Ae);
          lt.renderInstances(it, Ot, Qt);
        } else lt.render(it, Ot);
      };
      function ft(S, N, G) {
        S.transparent === true && S.side === En && S.forceSinglePass === false ? (S.side = tn, S.needsUpdate = true, oo(S, N, G), S.side = Ci, S.needsUpdate = true, oo(S, N, G), S.side = En) : oo(S, N, G);
      }
      this.compile = function(S, N, G = null) {
        G === null && (G = S), d = nt.get(G), d.init(N), v.push(d), G.traverseVisible(function(O) {
          O.isLight && O.layers.test(N.layers) && (d.pushLight(O), O.castShadow && d.pushShadow(O));
        }), S !== G && S.traverseVisible(function(O) {
          O.isLight && O.layers.test(N.layers) && (d.pushLight(O), O.castShadow && d.pushShadow(O));
        }), d.setupLights();
        let H = /* @__PURE__ */ new Set();
        return S.traverse(function(O) {
          if (!(O.isMesh || O.isPoints || O.isLine || O.isSprite)) return;
          let te = O.material;
          if (te) if (Array.isArray(te)) for (let ue = 0; ue < te.length; ue++) {
            let ge = te[ue];
            ft(ge, G, O), H.add(ge);
          }
          else ft(te, G, O), H.add(te);
        }), d = v.pop(), H;
      }, this.compileAsync = function(S, N, G = null) {
        let H = this.compile(S, N, G);
        return new Promise((O) => {
          function te() {
            if (H.forEach(function(ue) {
              Te.get(ue).currentProgram.isReady() && H.delete(ue);
            }), H.size === 0) {
              O(S);
              return;
            }
            setTimeout(te, 10);
          }
          Ze.get("KHR_parallel_shader_compile") !== null ? te() : setTimeout(te, 10);
        });
      };
      let Vn = null;
      function yi(S) {
        Vn && Vn(S);
      }
      function Eu() {
        gs.stop();
      }
      function Au() {
        gs.start();
      }
      let gs = new bd();
      gs.setAnimationLoop(yi), typeof self < "u" && gs.setContext(self), this.setAnimationLoop = function(S) {
        Vn = S, Y.setAnimationLoop(S), S === null ? gs.stop() : gs.start();
      }, Y.addEventListener("sessionstart", Eu), Y.addEventListener("sessionend", Au), this.render = function(S, N) {
        if (N !== void 0 && N.isCamera !== true) {
          console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");
          return;
        }
        if (A === true) return;
        if (S.matrixWorldAutoUpdate === true && S.updateMatrixWorld(), N.parent === null && N.matrixWorldAutoUpdate === true && N.updateMatrixWorld(), Y.enabled === true && Y.isPresenting === true && (Y.cameraAutoUpdate === true && Y.updateCamera(N), N = Y.getCamera()), S.isScene === true && S.onBeforeRender(x, S, N, I), d = nt.get(S, v.length), d.init(N), v.push(d), Me.multiplyMatrices(N.projectionMatrix, N.matrixWorldInverse), q.setFromProjectionMatrix(Me), oe = this.localClippingEnabled, ee = ie.init(this.clippingPlanes, oe), m = pe.get(S, w.length), m.init(), w.push(m), Y.enabled === true && Y.isPresenting === true) {
          let te = x.xr.getDepthSensingMesh();
          te !== null && Nc(te, N, -1 / 0, x.sortObjects);
        }
        Nc(S, N, 0, x.sortObjects), m.finish(), x.sortObjects === true && m.sort(se, re), tt = Y.enabled === false || Y.isPresenting === false || Y.hasDepthSensing() === false, tt && Pe.addToRenderList(m, S), this.info.render.frame++, ee === true && ie.beginShadows();
        let G = d.state.shadowsArray;
        xe.render(G, S, N), ee === true && ie.endShadows(), this.info.autoReset === true && this.info.reset();
        let H = m.opaque, O = m.transmissive;
        if (d.setupLights(), N.isArrayCamera) {
          let te = N.cameras;
          if (O.length > 0) for (let ue = 0, ge = te.length; ue < ge; ue++) {
            let ve = te[ue];
            Ru(H, O, S, ve);
          }
          tt && Pe.render(S);
          for (let ue = 0, ge = te.length; ue < ge; ue++) {
            let ve = te[ue];
            Cu(m, S, ve, ve.viewport);
          }
        } else O.length > 0 && Ru(H, O, S, N), tt && Pe.render(S), Cu(m, S, N);
        I !== null && C === 0 && (E.updateMultisampleRenderTarget(I), E.updateRenderTargetMipmap(I)), S.isScene === true && S.onAfterRender(x, S, N), bt.resetDefaultState(), b = -1, M = null, v.pop(), v.length > 0 ? (d = v[v.length - 1], ee === true && ie.setGlobalState(x.clippingPlanes, d.state.camera)) : d = null, w.pop(), w.length > 0 ? m = w[w.length - 1] : m = null;
      };
      function Nc(S, N, G, H) {
        if (S.visible === false) return;
        if (S.layers.test(N.layers)) {
          if (S.isGroup) G = S.renderOrder;
          else if (S.isLOD) S.autoUpdate === true && S.update(N);
          else if (S.isLight) d.pushLight(S), S.castShadow && d.pushShadow(S);
          else if (S.isSprite) {
            if (!S.frustumCulled || q.intersectsSprite(S)) {
              H && we.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Me);
              let ue = Z.update(S), ge = S.material;
              ge.visible && m.push(S, ue, ge, G, we.z, null);
            }
          } else if ((S.isMesh || S.isLine || S.isPoints) && (!S.frustumCulled || q.intersectsObject(S))) {
            let ue = Z.update(S), ge = S.material;
            if (H && (S.boundingSphere !== void 0 ? (S.boundingSphere === null && S.computeBoundingSphere(), we.copy(S.boundingSphere.center)) : (ue.boundingSphere === null && ue.computeBoundingSphere(), we.copy(ue.boundingSphere.center)), we.applyMatrix4(S.matrixWorld).applyMatrix4(Me)), Array.isArray(ge)) {
              let ve = ue.groups;
              for (let Ue = 0, Fe = ve.length; Ue < Fe; Ue++) {
                let Ee = ve[Ue], it = ge[Ee.materialIndex];
                it && it.visible && m.push(S, ue, it, G, we.z, Ee);
              }
            } else ge.visible && m.push(S, ue, ge, G, we.z, null);
          }
        }
        let te = S.children;
        for (let ue = 0, ge = te.length; ue < ge; ue++) Nc(te[ue], N, G, H);
      }
      function Cu(S, N, G, H) {
        let O = S.opaque, te = S.transmissive, ue = S.transparent;
        d.setupLightsView(G), ee === true && ie.setGlobalState(x.clippingPlanes, G), H && _e.viewport(R.copy(H)), O.length > 0 && ao(O, N, G), te.length > 0 && ao(te, N, G), ue.length > 0 && ao(ue, N, G), _e.buffers.depth.setTest(true), _e.buffers.depth.setMask(true), _e.buffers.color.setMask(true), _e.setPolygonOffset(false);
      }
      function Ru(S, N, G, H) {
        if ((G.isScene === true ? G.overrideMaterial : null) !== null) return;
        d.state.transmissionRenderTarget[H.id] === void 0 && (d.state.transmissionRenderTarget[H.id] = new ei(1, 1, { generateMipmaps: true, type: Ze.has("EXT_color_buffer_half_float") || Ze.has("EXT_color_buffer_float") ? Pr : ii, minFilter: is, samples: 4, stencilBuffer: r, resolveDepthBuffer: false, resolveStencilBuffer: false, colorSpace: st.workingColorSpace }));
        let te = d.state.transmissionRenderTarget[H.id], ue = H.viewport || R;
        te.setSize(ue.z * x.transmissionResolutionScale, ue.w * x.transmissionResolutionScale);
        let ge = x.getRenderTarget();
        x.setRenderTarget(te), x.getClearColor(z), X = x.getClearAlpha(), X < 1 && x.setClearColor(16777215, 0.5), x.clear(), tt && Pe.render(G);
        let ve = x.toneMapping;
        x.toneMapping = Li;
        let Ue = H.viewport;
        if (H.viewport !== void 0 && (H.viewport = void 0), d.setupLightsView(H), ee === true && ie.setGlobalState(x.clippingPlanes, H), ao(S, G, H), E.updateMultisampleRenderTarget(te), E.updateRenderTargetMipmap(te), Ze.has("WEBGL_multisampled_render_to_texture") === false) {
          let Fe = false;
          for (let Ee = 0, it = N.length; Ee < it; Ee++) {
            let ht = N[Ee], Ot = ht.object, Nt = ht.geometry, lt = ht.material, Ae = ht.group;
            if (lt.side === En && Ot.layers.test(H.layers)) {
              let Qt = lt.side;
              lt.side = tn, lt.needsUpdate = true, Iu(Ot, G, H, Nt, lt, Ae), lt.side = Qt, lt.needsUpdate = true, Fe = true;
            }
          }
          Fe === true && (E.updateMultisampleRenderTarget(te), E.updateRenderTargetMipmap(te));
        }
        x.setRenderTarget(ge), x.setClearColor(z, X), Ue !== void 0 && (H.viewport = Ue), x.toneMapping = ve;
      }
      function ao(S, N, G) {
        let H = N.isScene === true ? N.overrideMaterial : null;
        for (let O = 0, te = S.length; O < te; O++) {
          let ue = S[O], ge = ue.object, ve = ue.geometry, Ue = H === null ? ue.material : H, Fe = ue.group;
          ge.layers.test(G.layers) && Iu(ge, N, G, ve, Ue, Fe);
        }
      }
      function Iu(S, N, G, H, O, te) {
        S.onBeforeRender(x, N, G, H, O, te), S.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse, S.matrixWorld), S.normalMatrix.getNormalMatrix(S.modelViewMatrix), O.onBeforeRender(x, N, G, H, S, te), O.transparent === true && O.side === En && O.forceSinglePass === false ? (O.side = tn, O.needsUpdate = true, x.renderBufferDirect(G, N, H, O, S, te), O.side = Ci, O.needsUpdate = true, x.renderBufferDirect(G, N, H, O, S, te), O.side = En) : x.renderBufferDirect(G, N, H, O, S, te), S.onAfterRender(x, N, G, H, O, te);
      }
      function oo(S, N, G) {
        N.isScene !== true && (N = at);
        let H = Te.get(S), O = d.state.lights, te = d.state.shadowsArray, ue = O.state.version, ge = be.getParameters(S, O.state, te, N, G), ve = be.getProgramCacheKey(ge), Ue = H.programs;
        H.environment = S.isMeshStandardMaterial ? N.environment : null, H.fog = N.fog, H.envMap = (S.isMeshStandardMaterial ? B : y).get(S.envMap || H.environment), H.envMapRotation = H.environment !== null && S.envMap === null ? N.environmentRotation : S.envMapRotation, Ue === void 0 && (S.addEventListener("dispose", Ve), Ue = /* @__PURE__ */ new Map(), H.programs = Ue);
        let Fe = Ue.get(ve);
        if (Fe !== void 0) {
          if (H.currentProgram === Fe && H.lightsStateVersion === ue) return Lu(S, ge), Fe;
        } else ge.uniforms = be.getUniforms(S), S.onBeforeCompile(ge, x), Fe = be.acquireProgram(ge, ve), Ue.set(ve, Fe), H.uniforms = ge.uniforms;
        let Ee = H.uniforms;
        return (!S.isShaderMaterial && !S.isRawShaderMaterial || S.clipping === true) && (Ee.clippingPlanes = ie.uniform), Lu(S, ge), H.needsLights = Dp(S), H.lightsStateVersion = ue, H.needsLights && (Ee.ambientLightColor.value = O.state.ambient, Ee.lightProbe.value = O.state.probe, Ee.directionalLights.value = O.state.directional, Ee.directionalLightShadows.value = O.state.directionalShadow, Ee.spotLights.value = O.state.spot, Ee.spotLightShadows.value = O.state.spotShadow, Ee.rectAreaLights.value = O.state.rectArea, Ee.ltc_1.value = O.state.rectAreaLTC1, Ee.ltc_2.value = O.state.rectAreaLTC2, Ee.pointLights.value = O.state.point, Ee.pointLightShadows.value = O.state.pointShadow, Ee.hemisphereLights.value = O.state.hemi, Ee.directionalShadowMap.value = O.state.directionalShadowMap, Ee.directionalShadowMatrix.value = O.state.directionalShadowMatrix, Ee.spotShadowMap.value = O.state.spotShadowMap, Ee.spotLightMatrix.value = O.state.spotLightMatrix, Ee.spotLightMap.value = O.state.spotLightMap, Ee.pointShadowMap.value = O.state.pointShadowMap, Ee.pointShadowMatrix.value = O.state.pointShadowMatrix), H.currentProgram = Fe, H.uniformsList = null, Fe;
      }
      function Pu(S) {
        if (S.uniformsList === null) {
          let N = S.currentProgram.getUniforms();
          S.uniformsList = Ur.seqWithValue(N.seq, S.uniforms);
        }
        return S.uniformsList;
      }
      function Lu(S, N) {
        let G = Te.get(S);
        G.outputColorSpace = N.outputColorSpace, G.batching = N.batching, G.batchingColor = N.batchingColor, G.instancing = N.instancing, G.instancingColor = N.instancingColor, G.instancingMorph = N.instancingMorph, G.skinning = N.skinning, G.morphTargets = N.morphTargets, G.morphNormals = N.morphNormals, G.morphColors = N.morphColors, G.morphTargetsCount = N.morphTargetsCount, G.numClippingPlanes = N.numClippingPlanes, G.numIntersection = N.numClipIntersection, G.vertexAlphas = N.vertexAlphas, G.vertexTangents = N.vertexTangents, G.toneMapping = N.toneMapping;
      }
      function Pp(S, N, G, H, O) {
        N.isScene !== true && (N = at), E.resetTextureUnits();
        let te = N.fog, ue = H.isMeshStandardMaterial ? N.environment : null, ge = I === null ? x.outputColorSpace : I.isXRRenderTarget === true ? I.texture.colorSpace : Cs, ve = (H.isMeshStandardMaterial ? B : y).get(H.envMap || ue), Ue = H.vertexColors === true && !!G.attributes.color && G.attributes.color.itemSize === 4, Fe = !!G.attributes.tangent && (!!H.normalMap || H.anisotropy > 0), Ee = !!G.morphAttributes.position, it = !!G.morphAttributes.normal, ht = !!G.morphAttributes.color, Ot = Li;
        H.toneMapped && (I === null || I.isXRRenderTarget === true) && (Ot = x.toneMapping);
        let Nt = G.morphAttributes.position || G.morphAttributes.normal || G.morphAttributes.color, lt = Nt !== void 0 ? Nt.length : 0, Ae = Te.get(H), Qt = d.state.lights;
        if (ee === true && (oe === true || S !== M)) {
          let pn = S === M && H.id === b;
          ie.setState(H, S, pn);
        }
        let ut = false;
        H.version === Ae.__version ? (Ae.needsLights && Ae.lightsStateVersion !== Qt.state.version || Ae.outputColorSpace !== ge || O.isBatchedMesh && Ae.batching === false || !O.isBatchedMesh && Ae.batching === true || O.isBatchedMesh && Ae.batchingColor === true && O.colorTexture === null || O.isBatchedMesh && Ae.batchingColor === false && O.colorTexture !== null || O.isInstancedMesh && Ae.instancing === false || !O.isInstancedMesh && Ae.instancing === true || O.isSkinnedMesh && Ae.skinning === false || !O.isSkinnedMesh && Ae.skinning === true || O.isInstancedMesh && Ae.instancingColor === true && O.instanceColor === null || O.isInstancedMesh && Ae.instancingColor === false && O.instanceColor !== null || O.isInstancedMesh && Ae.instancingMorph === true && O.morphTexture === null || O.isInstancedMesh && Ae.instancingMorph === false && O.morphTexture !== null || Ae.envMap !== ve || H.fog === true && Ae.fog !== te || Ae.numClippingPlanes !== void 0 && (Ae.numClippingPlanes !== ie.numPlanes || Ae.numIntersection !== ie.numIntersection) || Ae.vertexAlphas !== Ue || Ae.vertexTangents !== Fe || Ae.morphTargets !== Ee || Ae.morphNormals !== it || Ae.morphColors !== ht || Ae.toneMapping !== Ot || Ae.morphTargetsCount !== lt) && (ut = true) : (ut = true, Ae.__version = H.version);
        let Gn = Ae.currentProgram;
        ut === true && (Gn = oo(H, N, O));
        let nr = false, Sn = false, Qr = false, Rt = Gn.getUniforms(), Rn = Ae.uniforms;
        if (_e.useProgram(Gn.program) && (nr = true, Sn = true, Qr = true), H.id !== b && (b = H.id, Sn = true), nr || M !== S) {
          _e.buffers.depth.getReversed() ? (ne.copy(S.projectionMatrix), Zf(ne), Jf(ne), Rt.setValue(P, "projectionMatrix", ne)) : Rt.setValue(P, "projectionMatrix", S.projectionMatrix), Rt.setValue(P, "viewMatrix", S.matrixWorldInverse);
          let yn = Rt.map.cameraPosition;
          yn !== void 0 && yn.setValue(P, He.setFromMatrixPosition(S.matrixWorld)), Xe.logarithmicDepthBuffer && Rt.setValue(P, "logDepthBufFC", 2 / (Math.log(S.far + 1) / Math.LN2)), (H.isMeshPhongMaterial || H.isMeshToonMaterial || H.isMeshLambertMaterial || H.isMeshBasicMaterial || H.isMeshStandardMaterial || H.isShaderMaterial) && Rt.setValue(P, "isOrthographic", S.isOrthographicCamera === true), M !== S && (M = S, Sn = true, Qr = true);
        }
        if (O.isSkinnedMesh) {
          Rt.setOptional(P, O, "bindMatrix"), Rt.setOptional(P, O, "bindMatrixInverse");
          let pn = O.skeleton;
          pn && (pn.boneTexture === null && pn.computeBoneTexture(), Rt.setValue(P, "boneTexture", pn.boneTexture, E));
        }
        O.isBatchedMesh && (Rt.setOptional(P, O, "batchingTexture"), Rt.setValue(P, "batchingTexture", O._matricesTexture, E), Rt.setOptional(P, O, "batchingIdTexture"), Rt.setValue(P, "batchingIdTexture", O._indirectTexture, E), Rt.setOptional(P, O, "batchingColorTexture"), O._colorsTexture !== null && Rt.setValue(P, "batchingColorTexture", O._colorsTexture, E));
        let In = G.morphAttributes;
        if ((In.position !== void 0 || In.normal !== void 0 || In.color !== void 0) && De.update(O, G, Gn), (Sn || Ae.receiveShadow !== O.receiveShadow) && (Ae.receiveShadow = O.receiveShadow, Rt.setValue(P, "receiveShadow", O.receiveShadow)), H.isMeshGouraudMaterial && H.envMap !== null && (Rn.envMap.value = ve, Rn.flipEnvMap.value = ve.isCubeTexture && ve.isRenderTargetTexture === false ? -1 : 1), H.isMeshStandardMaterial && H.envMap === null && N.environment !== null && (Rn.envMapIntensity.value = N.environmentIntensity), Sn && (Rt.setValue(P, "toneMappingExposure", x.toneMappingExposure), Ae.needsLights && Lp(Rn, Qr), te && H.fog === true && le.refreshFogUniforms(Rn, te), le.refreshMaterialUniforms(Rn, H, W, j, d.state.transmissionRenderTarget[S.id]), Ur.upload(P, Pu(Ae), Rn, E)), H.isShaderMaterial && H.uniformsNeedUpdate === true && (Ur.upload(P, Pu(Ae), Rn, E), H.uniformsNeedUpdate = false), H.isSpriteMaterial && Rt.setValue(P, "center", O.center), Rt.setValue(P, "modelViewMatrix", O.modelViewMatrix), Rt.setValue(P, "normalMatrix", O.normalMatrix), Rt.setValue(P, "modelMatrix", O.matrixWorld), H.isShaderMaterial || H.isRawShaderMaterial) {
          let pn = H.uniformsGroups;
          for (let yn = 0, Fc = pn.length; yn < Fc; yn++) {
            let _s = pn[yn];
            U.update(_s, Gn), U.bind(_s, Gn);
          }
        }
        return Gn;
      }
      function Lp(S, N) {
        S.ambientLightColor.needsUpdate = N, S.lightProbe.needsUpdate = N, S.directionalLights.needsUpdate = N, S.directionalLightShadows.needsUpdate = N, S.pointLights.needsUpdate = N, S.pointLightShadows.needsUpdate = N, S.spotLights.needsUpdate = N, S.spotLightShadows.needsUpdate = N, S.rectAreaLights.needsUpdate = N, S.hemisphereLights.needsUpdate = N;
      }
      function Dp(S) {
        return S.isMeshLambertMaterial || S.isMeshToonMaterial || S.isMeshPhongMaterial || S.isMeshStandardMaterial || S.isShadowMaterial || S.isShaderMaterial && S.lights === true;
      }
      this.getActiveCubeFace = function() {
        return T;
      }, this.getActiveMipmapLevel = function() {
        return C;
      }, this.getRenderTarget = function() {
        return I;
      }, this.setRenderTargetTextures = function(S, N, G) {
        Te.get(S.texture).__webglTexture = N, Te.get(S.depthTexture).__webglTexture = G;
        let H = Te.get(S);
        H.__hasExternalTextures = true, H.__autoAllocateDepthBuffer = G === void 0, H.__autoAllocateDepthBuffer || Ze.has("WEBGL_multisampled_render_to_texture") === true && (console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"), H.__useRenderToTexture = false);
      }, this.setRenderTargetFramebuffer = function(S, N) {
        let G = Te.get(S);
        G.__webglFramebuffer = N, G.__useDefaultFramebuffer = N === void 0;
      };
      let Up = P.createFramebuffer();
      this.setRenderTarget = function(S, N = 0, G = 0) {
        I = S, T = N, C = G;
        let H = true, O = null, te = false, ue = false;
        if (S) {
          let ve = Te.get(S);
          if (ve.__useDefaultFramebuffer !== void 0) _e.bindFramebuffer(P.FRAMEBUFFER, null), H = false;
          else if (ve.__webglFramebuffer === void 0) E.setupRenderTarget(S);
          else if (ve.__hasExternalTextures) E.rebindTextures(S, Te.get(S.texture).__webglTexture, Te.get(S.depthTexture).__webglTexture);
          else if (S.depthBuffer) {
            let Ee = S.depthTexture;
            if (ve.__boundDepthTexture !== Ee) {
              if (Ee !== null && Te.has(Ee) && (S.width !== Ee.image.width || S.height !== Ee.image.height)) throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");
              E.setupDepthRenderbuffer(S);
            }
          }
          let Ue = S.texture;
          (Ue.isData3DTexture || Ue.isDataArrayTexture || Ue.isCompressedArrayTexture) && (ue = true);
          let Fe = Te.get(S).__webglFramebuffer;
          S.isWebGLCubeRenderTarget ? (Array.isArray(Fe[N]) ? O = Fe[N][G] : O = Fe[N], te = true) : S.samples > 0 && E.useMultisampledRTT(S) === false ? O = Te.get(S).__webglMultisampledFramebuffer : Array.isArray(Fe) ? O = Fe[G] : O = Fe, R.copy(S.viewport), V.copy(S.scissor), L = S.scissorTest;
        } else R.copy(ae).multiplyScalar(W).floor(), V.copy(Se).multiplyScalar(W).floor(), L = Be;
        if (G !== 0 && (O = Up), _e.bindFramebuffer(P.FRAMEBUFFER, O) && H && _e.drawBuffers(S, O), _e.viewport(R), _e.scissor(V), _e.setScissorTest(L), te) {
          let ve = Te.get(S.texture);
          P.framebufferTexture2D(P.FRAMEBUFFER, P.COLOR_ATTACHMENT0, P.TEXTURE_CUBE_MAP_POSITIVE_X + N, ve.__webglTexture, G);
        } else if (ue) {
          let ve = Te.get(S.texture), Ue = N;
          P.framebufferTextureLayer(P.FRAMEBUFFER, P.COLOR_ATTACHMENT0, ve.__webglTexture, G, Ue);
        } else if (S !== null && G !== 0) {
          let ve = Te.get(S.texture);
          P.framebufferTexture2D(P.FRAMEBUFFER, P.COLOR_ATTACHMENT0, P.TEXTURE_2D, ve.__webglTexture, G);
        }
        b = -1;
      }, this.readRenderTargetPixels = function(S, N, G, H, O, te, ue) {
        if (!(S && S.isWebGLRenderTarget)) {
          console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
          return;
        }
        let ge = Te.get(S).__webglFramebuffer;
        if (S.isWebGLCubeRenderTarget && ue !== void 0 && (ge = ge[ue]), ge) {
          _e.bindFramebuffer(P.FRAMEBUFFER, ge);
          try {
            let ve = S.texture, Ue = ve.format, Fe = ve.type;
            if (!Xe.textureFormatReadable(Ue)) {
              console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");
              return;
            }
            if (!Xe.textureTypeReadable(Fe)) {
              console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");
              return;
            }
            N >= 0 && N <= S.width - H && G >= 0 && G <= S.height - O && P.readPixels(N, G, H, O, Ye.convert(Ue), Ye.convert(Fe), te);
          } finally {
            let ve = I !== null ? Te.get(I).__webglFramebuffer : null;
            _e.bindFramebuffer(P.FRAMEBUFFER, ve);
          }
        }
      }, this.readRenderTargetPixelsAsync = async function(S, N, G, H, O, te, ue) {
        if (!(S && S.isWebGLRenderTarget)) throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
        let ge = Te.get(S).__webglFramebuffer;
        if (S.isWebGLCubeRenderTarget && ue !== void 0 && (ge = ge[ue]), ge) {
          let ve = S.texture, Ue = ve.format, Fe = ve.type;
          if (!Xe.textureFormatReadable(Ue)) throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");
          if (!Xe.textureTypeReadable(Fe)) throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");
          if (N >= 0 && N <= S.width - H && G >= 0 && G <= S.height - O) {
            _e.bindFramebuffer(P.FRAMEBUFFER, ge);
            let Ee = P.createBuffer();
            P.bindBuffer(P.PIXEL_PACK_BUFFER, Ee), P.bufferData(P.PIXEL_PACK_BUFFER, te.byteLength, P.STREAM_READ), P.readPixels(N, G, H, O, Ye.convert(Ue), Ye.convert(Fe), 0);
            let it = I !== null ? Te.get(I).__webglFramebuffer : null;
            _e.bindFramebuffer(P.FRAMEBUFFER, it);
            let ht = P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE, 0);
            return P.flush(), await qf(P, ht, 4), P.bindBuffer(P.PIXEL_PACK_BUFFER, Ee), P.getBufferSubData(P.PIXEL_PACK_BUFFER, 0, te), P.deleteBuffer(Ee), P.deleteSync(ht), te;
          } else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.");
        }
      }, this.copyFramebufferToTexture = function(S, N = null, G = 0) {
        S.isTexture !== true && (rs("WebGLRenderer: copyFramebufferToTexture function signature has changed."), N = arguments[0] || null, S = arguments[1]);
        let H = Math.pow(2, -G), O = Math.floor(S.image.width * H), te = Math.floor(S.image.height * H), ue = N !== null ? N.x : 0, ge = N !== null ? N.y : 0;
        E.setTexture2D(S, 0), P.copyTexSubImage2D(P.TEXTURE_2D, G, 0, 0, ue, ge, O, te), _e.unbindTexture();
      };
      let Np = P.createFramebuffer(), Fp = P.createFramebuffer();
      this.copyTextureToTexture = function(S, N, G = null, H = null, O = 0, te = null) {
        S.isTexture !== true && (rs("WebGLRenderer: copyTextureToTexture function signature has changed."), H = arguments[0] || null, S = arguments[1], N = arguments[2], te = arguments[3] || 0, G = null), te === null && (O !== 0 ? (rs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."), te = O, O = 0) : te = 0);
        let ue, ge, ve, Ue, Fe, Ee, it, ht, Ot, Nt = S.isCompressedTexture ? S.mipmaps[te] : S.image;
        if (G !== null) ue = G.max.x - G.min.x, ge = G.max.y - G.min.y, ve = G.isBox3 ? G.max.z - G.min.z : 1, Ue = G.min.x, Fe = G.min.y, Ee = G.isBox3 ? G.min.z : 0;
        else {
          let In = Math.pow(2, -O);
          ue = Math.floor(Nt.width * In), ge = Math.floor(Nt.height * In), S.isDataArrayTexture ? ve = Nt.depth : S.isData3DTexture ? ve = Math.floor(Nt.depth * In) : ve = 1, Ue = 0, Fe = 0, Ee = 0;
        }
        H !== null ? (it = H.x, ht = H.y, Ot = H.z) : (it = 0, ht = 0, Ot = 0);
        let lt = Ye.convert(N.format), Ae = Ye.convert(N.type), Qt;
        N.isData3DTexture ? (E.setTexture3D(N, 0), Qt = P.TEXTURE_3D) : N.isDataArrayTexture || N.isCompressedArrayTexture ? (E.setTexture2DArray(N, 0), Qt = P.TEXTURE_2D_ARRAY) : (E.setTexture2D(N, 0), Qt = P.TEXTURE_2D), P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL, N.flipY), P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL, N.premultiplyAlpha), P.pixelStorei(P.UNPACK_ALIGNMENT, N.unpackAlignment);
        let ut = P.getParameter(P.UNPACK_ROW_LENGTH), Gn = P.getParameter(P.UNPACK_IMAGE_HEIGHT), nr = P.getParameter(P.UNPACK_SKIP_PIXELS), Sn = P.getParameter(P.UNPACK_SKIP_ROWS), Qr = P.getParameter(P.UNPACK_SKIP_IMAGES);
        P.pixelStorei(P.UNPACK_ROW_LENGTH, Nt.width), P.pixelStorei(P.UNPACK_IMAGE_HEIGHT, Nt.height), P.pixelStorei(P.UNPACK_SKIP_PIXELS, Ue), P.pixelStorei(P.UNPACK_SKIP_ROWS, Fe), P.pixelStorei(P.UNPACK_SKIP_IMAGES, Ee);
        let Rt = S.isDataArrayTexture || S.isData3DTexture, Rn = N.isDataArrayTexture || N.isData3DTexture;
        if (S.isDepthTexture) {
          let In = Te.get(S), pn = Te.get(N), yn = Te.get(In.__renderTarget), Fc = Te.get(pn.__renderTarget);
          _e.bindFramebuffer(P.READ_FRAMEBUFFER, yn.__webglFramebuffer), _e.bindFramebuffer(P.DRAW_FRAMEBUFFER, Fc.__webglFramebuffer);
          for (let _s = 0; _s < ve; _s++) Rt && (P.framebufferTextureLayer(P.READ_FRAMEBUFFER, P.COLOR_ATTACHMENT0, Te.get(S).__webglTexture, O, Ee + _s), P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER, P.COLOR_ATTACHMENT0, Te.get(N).__webglTexture, te, Ot + _s)), P.blitFramebuffer(Ue, Fe, ue, ge, it, ht, ue, ge, P.DEPTH_BUFFER_BIT, P.NEAREST);
          _e.bindFramebuffer(P.READ_FRAMEBUFFER, null), _e.bindFramebuffer(P.DRAW_FRAMEBUFFER, null);
        } else if (O !== 0 || S.isRenderTargetTexture || Te.has(S)) {
          let In = Te.get(S), pn = Te.get(N);
          _e.bindFramebuffer(P.READ_FRAMEBUFFER, Np), _e.bindFramebuffer(P.DRAW_FRAMEBUFFER, Fp);
          for (let yn = 0; yn < ve; yn++) Rt ? P.framebufferTextureLayer(P.READ_FRAMEBUFFER, P.COLOR_ATTACHMENT0, In.__webglTexture, O, Ee + yn) : P.framebufferTexture2D(P.READ_FRAMEBUFFER, P.COLOR_ATTACHMENT0, P.TEXTURE_2D, In.__webglTexture, O), Rn ? P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER, P.COLOR_ATTACHMENT0, pn.__webglTexture, te, Ot + yn) : P.framebufferTexture2D(P.DRAW_FRAMEBUFFER, P.COLOR_ATTACHMENT0, P.TEXTURE_2D, pn.__webglTexture, te), O !== 0 ? P.blitFramebuffer(Ue, Fe, ue, ge, it, ht, ue, ge, P.COLOR_BUFFER_BIT, P.NEAREST) : Rn ? P.copyTexSubImage3D(Qt, te, it, ht, Ot + yn, Ue, Fe, ue, ge) : P.copyTexSubImage2D(Qt, te, it, ht, Ue, Fe, ue, ge);
          _e.bindFramebuffer(P.READ_FRAMEBUFFER, null), _e.bindFramebuffer(P.DRAW_FRAMEBUFFER, null);
        } else Rn ? S.isDataTexture || S.isData3DTexture ? P.texSubImage3D(Qt, te, it, ht, Ot, ue, ge, ve, lt, Ae, Nt.data) : N.isCompressedArrayTexture ? P.compressedTexSubImage3D(Qt, te, it, ht, Ot, ue, ge, ve, lt, Nt.data) : P.texSubImage3D(Qt, te, it, ht, Ot, ue, ge, ve, lt, Ae, Nt) : S.isDataTexture ? P.texSubImage2D(P.TEXTURE_2D, te, it, ht, ue, ge, lt, Ae, Nt.data) : S.isCompressedTexture ? P.compressedTexSubImage2D(P.TEXTURE_2D, te, it, ht, Nt.width, Nt.height, lt, Nt.data) : P.texSubImage2D(P.TEXTURE_2D, te, it, ht, ue, ge, lt, Ae, Nt);
        P.pixelStorei(P.UNPACK_ROW_LENGTH, ut), P.pixelStorei(P.UNPACK_IMAGE_HEIGHT, Gn), P.pixelStorei(P.UNPACK_SKIP_PIXELS, nr), P.pixelStorei(P.UNPACK_SKIP_ROWS, Sn), P.pixelStorei(P.UNPACK_SKIP_IMAGES, Qr), te === 0 && N.generateMipmaps && P.generateMipmap(Qt), _e.unbindTexture();
      }, this.copyTextureToTexture3D = function(S, N, G = null, H = null, O = 0) {
        return S.isTexture !== true && (rs("WebGLRenderer: copyTextureToTexture3D function signature has changed."), G = arguments[0] || null, H = arguments[1] || null, S = arguments[2], N = arguments[3], O = arguments[4] || 0), rs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'), this.copyTextureToTexture(S, N, G, H, O);
      }, this.initRenderTarget = function(S) {
        Te.get(S).__webglFramebuffer === void 0 && E.setupRenderTarget(S);
      }, this.initTexture = function(S) {
        S.isCubeTexture ? E.setTextureCube(S, 0) : S.isData3DTexture ? E.setTexture3D(S, 0) : S.isDataArrayTexture || S.isCompressedArrayTexture ? E.setTexture2DArray(S, 0) : E.setTexture2D(S, 0), _e.unbindTexture();
      }, this.resetState = function() {
        T = 0, C = 0, I = null, _e.reset(), bt.reset();
      }, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
    }
    get coordinateSystem() {
      return Qn;
    }
    get outputColorSpace() {
      return this._outputColorSpace;
    }
    set outputColorSpace(e) {
      this._outputColorSpace = e;
      let t = this.getContext();
      t.drawingBufferColorspace = st._getDrawingBufferColorSpace(e), t.unpackColorSpace = st._getUnpackColorSpace();
    }
  };
  var Oa = new D();
  function Fn(n, e, t, i, s, r) {
    let a = 2 * Math.PI * s / 4, o = Math.max(r - 2 * s, 0), l = Math.PI / 4;
    Oa.copy(e), Oa[i] = 0, Oa.normalize();
    let c = 0.5 * a / (a + o), h = 1 - Oa.angleTo(n) / l;
    return Math.sign(Oa[t]) === 1 ? h * c : o / (a + o) + c + c * (1 - h);
  }
  var sc = class extends ti {
    constructor(e = 1, t = 1, i = 1, s = 2, r = 0.1) {
      if (s = s * 2 + 1, r = Math.min(e / 2, t / 2, i / 2, r), super(1, 1, 1, s, s, s), s === 1) return;
      let a = this.toNonIndexed();
      this.index = null, this.attributes.position = a.attributes.position, this.attributes.normal = a.attributes.normal, this.attributes.uv = a.attributes.uv;
      let o = new D(), l = new D(), c = new D(e, t, i).divideScalar(2).subScalar(r), h = this.attributes.position.array, u = this.attributes.normal.array, f = this.attributes.uv.array, p = h.length / 6, g = new D(), _ = 0.5 / s;
      for (let m = 0, d = 0; m < h.length; m += 3, d += 2) switch (o.fromArray(h, m), l.copy(o), l.x -= Math.sign(l.x) * _, l.y -= Math.sign(l.y) * _, l.z -= Math.sign(l.z) * _, l.normalize(), h[m + 0] = c.x * Math.sign(o.x) + l.x * r, h[m + 1] = c.y * Math.sign(o.y) + l.y * r, h[m + 2] = c.z * Math.sign(o.z) + l.z * r, u[m + 0] = l.x, u[m + 1] = l.y, u[m + 2] = l.z, Math.floor(m / p)) {
        case 0:
          g.set(1, 0, 0), f[d + 0] = Fn(g, l, "z", "y", r, i), f[d + 1] = 1 - Fn(g, l, "y", "z", r, t);
          break;
        case 1:
          g.set(-1, 0, 0), f[d + 0] = 1 - Fn(g, l, "z", "y", r, i), f[d + 1] = 1 - Fn(g, l, "y", "z", r, t);
          break;
        case 2:
          g.set(0, 1, 0), f[d + 0] = 1 - Fn(g, l, "x", "z", r, e), f[d + 1] = Fn(g, l, "z", "x", r, i);
          break;
        case 3:
          g.set(0, -1, 0), f[d + 0] = 1 - Fn(g, l, "x", "z", r, e), f[d + 1] = 1 - Fn(g, l, "z", "x", r, i);
          break;
        case 4:
          g.set(0, 0, 1), f[d + 0] = 1 - Fn(g, l, "x", "y", r, e), f[d + 1] = 1 - Fn(g, l, "y", "x", r, t);
          break;
        case 5:
          g.set(0, 0, -1), f[d + 0] = Fn(g, l, "x", "y", r, e), f[d + 1] = 1 - Fn(g, l, "y", "x", r, t);
          break;
      }
    }
  };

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
    let s = !n.startsWith("_"), r = { vertexColors: true, ...t }, a = i || (!Cn && !["mark","chain","_emit","_glow"].includes(n)) ? new wa(r) : new Ta(r);
    return a.name = n, a.userData.size = e, mu[n] = a, s && (a.customProgramCacheKey = () => (a.name === "floor" ? "yard" : "walls")+(a.roughnessMap?"-orm":""), a.onBeforeCompile = (o) => {
      // The packed plate stores surface cavities, roughness and exposed metal.
      if (a.roughnessMap) o.fragmentShader = o.fragmentShader.replace("#include <roughnessmap_fragment>", `
        vec3 yardSurface = texture2D(roughnessMap, vRoughnessMapUv).rgb;
        float roughnessFactor = clamp(roughness * (.61+.57*yardSurface.g), .27, .99);
        diffuseColor.rgb *= mix(.62, 1., yardSurface.r);`);
      o.uniforms.yardDim = gu, o.uniforms.silt = { value: It.dirt }, o.vertexShader = `varying vec3 site;
` + o.vertexShader.replace("#include <begin_vertex>", `#include <begin_vertex>
#ifdef USE_INSTANCING
site=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;
#else
site=(modelMatrix*vec4(position,1.)).xyz;
#endif
`), o.fragmentShader = `varying vec3 site;uniform sampler2D yardDim,silt;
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
    gn("base"), gn("mark", 0, { alphaMap: It.wear, alphaTest: 0.31, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1, side: En }), gn("chain", 2.7, { alphaMap: It.mesh, alphaTest: 0.42, side: En }), gn("_cloth", 0.66, { map: It.fabric, roughness: 0.84 }, true), gn("_plate", 0.41, { map: It.coat, metalness: 0.23, roughness: 0.59 }, true), gn("_metal", 0.45, { map: It.steel, normalMap: It.steelN || null, normalScale: new Ne(0.32, 0.32), metalness: 0.75, roughness: 0.35 }, true), gn("_rub", 0.32, { map: It.rubber, normalMap: It.rubberN || null, normalScale: new Ne(0.5, 0.5), metalness: 0.09, roughness: 0.72 }, true), gn("_edge", 0, { roughness: 0.28, metalness: 0.84 }, true), gn("_wood", 0.37, { map: It.grain, roughness: 0.51, metalness: 0.06 }, true), gn("_visor", 0, { roughness: 0.17, metalness: 0.64 }, true), gn("_emit", 0, { emissive: 16741654, emissiveIntensity: 2.4 }), gn("_glow", 0, { emissive: 10219509, emissiveIntensity: 1.6 }), gn("_body", 0.46, { map: It.fabric, roughness: 0.71, metalness: 0.1 }, true);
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
      i.src = (t.dataset.file && t.dataset.file+(n.startsWith("pose-")?"?v=point3":"")) || ("data:image/" + t.dataset.fmt + ";base64," + t.textContent)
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
    for(const q of kn)if(!(q.min>.2))Port.imprint(t,q);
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
    const garage=a && Port.bay(o,i,s);
    if(!garage){ F(o, ze("wall", l ? 15658714 : 16774885), 0, s / 2, -0.46, i, s, 0.9), F(o, ze("brick", 11709593), 0, 0.58, 0.012, i, 1.16, 0.055); } F(o, ze("rib", l ? 12701905 : 15196365), 0, s - 1.45, 0.013, i, 2.86, 0.08);
    // Keep the facade plinth and intermediate pillars clear of doors and overhead signs.
    const openings=a?[-12.15,0,12.15]:[-17,17],halfDoor=a?2.51:2.18
    let edge=-i/2
    for(const x of openings){
      const end=x-halfDoor
      if(end>edge)F(o,Re(r),(end+edge)/2,1.17,.097,end-edge,.162,.22)
      edge=x+halfDoor
    }
    if(edge<i/2)F(o,Re(r),(edge+i/2)/2,1.17,.097,i/2-edge,.162,.22)
    for(const y of [s-2.86,s-.1])F(o,Re(6579813),0,y,.097,i,.162,.22)
    for (let c = 0; c < i; c += 6.08) {
      let h = Math.min(6.08, i - c), u = -i / 2 + c + h / 2;
      const post=u-h/2,lower=openings.some(x=>Math.abs(post-x)<halfDoor+.2)?s-2.82:0
      F(o,ze("wall",14671570),post,(s+lower)/2,.11,.39,s-lower,.42)
      if (h>=3) {
        F(o, Re(Yt), u, s - 1.53, 0.091, h - 0.62, 1.945, 0.097), F(o, ze("glass", 13099246), u, s - 1.536, 0.146, h - 0.75, 1.79, 0.05);
        for (let f of [-1, 0, 1]) F(o, Re(5923681), u + f * h * 0.216, s - 1.53, 0.181, 0.055, 1.83, 0.08);
        F(o, Re(6579297), u, s - 1.532, 0.17, h - 0.72, 0.074, 0.095), F(o, Re(9210752), u, s - 2.52, 0.181, h - 0.47, 0.115, 0.29), !a && c % 2 !== 0 && c > 1 && (Xa(o, u, 3.84), bc(o, u, 4.86));
      }
    }
    for (let c = -i / 2 + 1.3; c < i / 2; c += 12.16) jd(o, c, s - 0.34, 0.355);
    if (a) {
      for (let c of [-12.15, 0, 12.15]) { if(!garage||c<=0)Sc(o, c, r, 4.97, 4.21); bc(o, c, 4.81); Bn(o, c, 5.61, 0.16, 3.1, 1.15, l ? "NORTH" : "SOUTH", l ? "#145169" : "#b54922", "#fff5de", "LOADING ONLY", 0, 127); }
      for (let c of [-6, 6]) Bn(o, c, 3.72, 0.1, 3.8, 3.27, l ? "01" : "02", "", l ? "#175970" : "#b14326", "", 0, 246), Xa(o, c, 1.7);
    } else {
      for (let c of [-17, 17]) Sc(o, c, 9802887, 4.3, 3.95);
      for (let c of [-9, 9]) Bn(o, c, 3.24, 0.116, 3.48, 1.62, District.sign(), "#273f47", "#e7e2d3", "MARIS   /   TRANSIT", 0, 132);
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
    Port.reset();et = xt(_n), ey(), Hs(et, ze("floor"), 0, 0, 0, 54, 62, 0, -$e / 2);
    if (District.mapId()) { District.environment(District.mapId()); Port.scenery();ty(); yu(et, true); return; }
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
    Port.scenery();ty(), yu(et, true), console.info("Static batches", et.children.length, "labels", $d);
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
  function ai(n, e, t, i, s, r) {
    let a = Lt(...t), o = Lt(...i), l = a.clone().lerp(o, 0.5), c = o.sub(a), h = Ce(n, e, l.x, l.y, l.z, s, c.length(), "y", 20, r);
    return h.quaternion.setFromUnitVectors(Lt(0, 1, 0), c.normalize()), h;
  }
  function hy() {
    const root=xt(Ui),left=xt(root),flash=new Is(new Qi({map:wc,blending:Us,transparent:true,depthWrite:false,opacity:.94}))
    root.add(flash)
    return {root,left,flash}
  }
  function Ud() {
    let n = Kn(256), e = n.getContext("2d");
    e.translate(128, 128);
    let t = e.createRadialGradient(0, 0, 2, 0, 0, 128);
    t.addColorStop(0, "#fff"), t.addColorStop(0.14, "#ffffcd"), t.addColorStop(0.29, "#ffca4aee"), t.addColorStop(0.5, "#ff781854"), t.addColorStop(1, "#fa681000"), e.fillStyle = t, e.fillRect(-128, -128, 256, 256);
    for (let i = 0; i < 18; i++) e.rotate(ct(0.24, 0.41)), e.beginPath(), e.moveTo(-13, 9), e.lineTo(0, ct(37, 127)), e.lineTo(14, 10), e.fill();
    wc = new Zn(n), wc.colorSpace = zt, $a = District.defaults.map((i, s) => hy(s)), Tc = new Aa(16752958, 0, 0.98), Ui.add(Tc);
  }
  function uy(n) {
    const rig=$a[jt[n.kit].rig]
    for(const v of $a)v.root.visible=v===rig
    District.look(n,rig); Port.castHands(rig); Port.motion(n,rig)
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
    return { base: t, upper: s, hip: i, head: a, arms: o, legs: l, shade: h, flash: c, showcase:e,showcaseKits: f, cast: u };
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
    m.rotation.z = n.yaw, m.scale.setScalar(3.12 - 0.9 * f - 1.38 * u), m.visible = n.ground && n.y < 0.2; District.actorPose(n); Port.shadowPose(n,n.model)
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
    n.crouch = ci(n.crouch, s ? 1 : 0, 15, t), n.zoom = ci(n.zoom, r ? 1 : 0, jt[n.kit].raise, t), n.sprint = ci(n.sprint, a ? 1 : 0, District.has(n,3) ? 19 : 11, t);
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
    for (let [s, r] of [["kick", jt[n.kit].returnSpeed], ["kicker", 4+jt[n.kit].returnSpeed*.35], ["land", 13], ["spread", jt[n.kit].settle], ["swayX", 13], ["swayY", 13], ["flinch", 12]]) n[s] *= Math.exp(-t * r);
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
    let e = jt[n.kit], t = ki(n), i = !n.human, s = i ? ap[Ie.level].error : 0, r = Le(1 + (an[n.team] - an[1 - n.team]) * 0.017, 0.81, 1.14), a = i ? s * r + (n.ground ? 0 : 0.015) : (qt(e.spread, e.aim, n.zoom) + n.move * e.move * (1 - n.zoom * 0.65) + n.spread + (n.ground ? 0 : 0.052)) * (1 - 0.38 * n.crouch), o = dn(0, ps), l = Math.sqrt(Math.random()) * (e.samples>1&&!i?0:a) * District.spreadScale(n) * (i ? 1.72 : 1), c = Xd(n.yaw + Math.cos(o) * l, n.pitch + n.kicker + Math.sin(o) * l), h = lp(t, c, 78), u = null, f = false;
    n.ammo[n.kit]--, n.safe = 0, n.cool = e.pause && !n.burst ? e.pause : e.rate, n.flash = 0.061, n.kick = 1, n.shots++, n.lastFire = Vt, n.brain.burst++;
    const isCloud=e.samples>1
    if(isCloud)District.scatter(n,t,c,h)
    i || (n.kicker += e.pitch * (District.part(n,14) || District.part(n,13) && n.zoom ? .76 : 1) * (1 - 0.56 * n.zoom), n.spread = Math.min(n.spread + e.spread * e.bloomStep, 0.029));
    if(isCloud)return
    for (let _ of Ke) {
      if (!District.enemy(n,_) || _.hp <= 0 || _.safe > 0) continue;
      let m = Fd(t, c, _.x, Jn(_) - 0.161, _.z, 0.18, 0.361, 0.175), d = Fd(t, c, _.x, _.y, _.z, 0.292, Jn(_) - _.y - 0.151, 0.236);
      Math.min(m, d) < h && (u = _, f = m < d, h = Math.min(m, d));
    }
    let p = t.clone().addScaledVector(c, h);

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
  var _i = "", to = [], zi = null, fp = 0, Zs = 0, li = null, Iy = 0, Js = 0, tr = () => Ie.mode === "lan" && _i === "join", jr = () => Ie.mode === "lan" && _i === "host", Zr = () => District.connected(), Va = "x y z yaw pitch hp vx vy vz ground crouch move bob lean flash kick sprint zoom reload kit swap inspect safe hit hitType hurt hurtAngle badge badgeTime killer respawn land kicker lastFire lastHit kills deaths shots hits streak best headshots ammo spread slot slots team gear tokens earned points assists travel slide blind slow hack tagged down action holding maxHp meleeOnly prop castAt castEnd castId slashAt score runScore scoreLabel scoreUntil victimId victimUntil utilityUntil utilityText resisted beacon".split(" ");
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
    J("outcome").textContent = Oi === -1 ? "Draw" : Oi === rt[0].team ? "Victory" : "Defeat", J("summary").innerHTML = '<div class="flex"><h3 style="color:' + fi[0] + '">TIDE  ' + an[0] + "</h3><b>+" + n + ' XP</b><h3 style="color:' + fi[1] + '">' + an[1] + "  EMBER</h3></div>" + bu([["Player", "Team", "Kills", "Deaths", "Score"], ...[...Ke].sort((e, t) => t.kills - e.kills || e.deaths - t.deaths).map((e) => [e.name, '<b style="color:' + fi[e.team] + '">' + ja[e.team] + "</b>", e.kills, e.deaths, e.score])]), J("again").disabled = tr(), J("again").textContent = tr() ? "Waiting for host" : "Return to lobby", xi("result"), xn("score"), ms();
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
    J("play").onclick = () => District.enterQueue(), J("again").onclick = () => District.returnToRoom(), J("quit").onclick = J("lobby").onclick = () => Tu(), J("fullscreen").onclick = async () => {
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
    s.colorSpace = zt, Sp = new ji({ side:En, map: s, depthWrite: false, transparent: true, opacity: 0.86 });
  }
  function bp() {
    Port.clearFX();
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
        let p = Ka.length > 54 ? Ka.shift() : new $t(au,Sp);
        Port.plume(f,Port.impactMark(p,h)), p.scale.setScalar(dn(0.091, 0.145)), _n.add(p), Ka.push(p);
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
      const reach=!a&&District.scanned(n,r)?Math.min(s,(i-6)/Math.max(.01,Dt(n,r))):s
      const x=(r.x-n.x)*reach,y=(r.z-n.z)*reach
      if(!a&&District.scanned(n,r))_c(x,y,6.5+Math.sin(Vt*7),"#ff714875")
      _c(x,y,a?3.6:4.31,a?fi[r.team]:"#ff463e");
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
    if ((District.inReplay() || n.victimUntil > Vt) && !J("notice").hidden && J("notice").textContent.startsWith("Move the cursor")) J("notice").hidden = true;
    if (District.inReplay()) {
      District.overlay(n,a,o);
      fe.restore();
      return;
    }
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
        if(jt[n.kit].samples>1) District.shotReticle(n,l,c,x,o)
        else for (let A of [-1, 1]) for (let T of [4, 2]) {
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
    for (let d of Ke) {
      d.model.base.visible = d !== n && Dt(n, d) > 0.42;
      District.actorDetail(d,Et.position)
    }
    Port.view(Et,n);const composite=Port.startFrame(h,u);Pt.render(_n, Et), n.hp > 0 && !n.prop && (uy(n, Vt), Pt.clearDepth(), Pt.render(Ui, za), District.clearPaint());if(composite)Port.present();Ep(n, Ct.width * a, Ct.height * (1 - r - o), Ct.width * s, Ct.height * r);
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
    Tp(n);District.atmosphere();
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
    const occlusion=District.yardShade()
    for (let L = 0; L < s; L++) {
      let z = L * i;
      if (L <= _) {
        let X = (Math.floor(500 - (_ - L) * 0.99) & 511) * 512, k = Le((_ - L) / s, 0, 1), [j,W,B] = Port.skyRow(k), se = Math.floor(n.yaw * 512 / $e);
        for (let re = 0; re < i; re++) {
          let ae = (v[X + (se + (re >> 1) & 511)] & 255) / 255, Se = ae * ae * 0.8;
          r[z + re] = 4278190080 | B + (250-B) * Se << 16 | W + (252 - W) * Se << 8 | (j + (251 - j) * Se | 0);
        }
      } else {
        let X = Math.min(142, m * p / (L - _)), k = d + I * X, j = w + b * X, W = T * X, se = C * X;
        for (let re = 0; re < i; re++, k += W, j += se) {
          let ae = ((Math.floor(j * 54) & 511) << 9) + (Math.floor(k * 54) & 511), Se = Cp[((j * 8 + 256 | 0) << 9) + (k * 8 + 256 | 0) << 2];
          const base=Se<174?A[ae]:x[ae],shade=occlusion[((j*8+256|0)<<9)+(k*8+256|0)]
          const light=256-shade
          r[z+re]=shade?0xff000000|(((base&0xff00ff)*light>>>8)&0xff00ff)|(((base&0xff00)*light>>>8)&0xff00):base
          a[z+re]=X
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
    Et.position.set(d, m, w), Et.rotation.set(g, -n.yaw, 0, "YXZ"), Et.aspect = u, Et.fov = f, Et.updateProjectionMatrix(), Et.updateMatrixWorld();
    const muzzle=n.hp>0&&!n.prop?District.drawHand(n,i,s,r,a):null
    xc.putImageData(Or,e,t)
    if(muzzle){
      const x=e+muzzle[0],y=t+muzzle[1],size=.16*s
      xc.drawImage(wc.image,x-size/2,y-size/2,size,size)
    }

  }
  function $y(n) {
    Tp(n);District.atmosphere();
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
        Hr = Le(Hr + (Ha < 51 ? -0.085 : Ha > 58 ? 0.035 : 0), 0.64, 1), Vd = cc, Hr !== i && js();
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
      await Promise.all([Jd(),Port.preload(),Port.plate(),Promise.allSettled(["bold 72px Cond","50px Display","14px Mono"].map(font=>document.fonts.load(font)))])
      J("loadMsg").textContent = "Preparing the yard…"
      J("meter").style.width = "81%"
      await new Promise(t => requestAnimationFrame(t))
      Wx(); if(!Cn)Port.surfaces(); qx(); ry(); vy(); Gy()
      if (Cn) { await qy(); Jy() }
      else {$x();Port.depth()}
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
          if(Pt.extensions.has('KHR_parallel_shader_compile'))await Pt.compileAsync(Ui,za)
          else Pt.compile(Ui,za)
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

// MW4 visual layer. Render-only randomness is independent of the simulation.
const Port=(()=>{
 let set,assets,sites=[],seed=9
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const cargo=new wa({vertexColors:true,roughness:.67,metalness:.24})
 async function bytes(key,path){
  const embedded=J('port-'+key)?.textContent
  if(embedded)return Uint8Array.from(atob(embedded),c=>c.charCodeAt(0)).buffer
  const source=await fetch('./assets/'+path,{signal:AbortSignal.timeout(5000)})
  if(!source.ok)throw Error('Missing '+key)
  return source.arrayBuffer()
 }
 async function preload(){
  if(Cn||typeof DecompressionStream==='undefined')return
  try{
   let file=await bytes('freight','freight.glb.gz')
   if(new Uint8Array(file)[0]===31)file=await new Response(new Blob([file]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
   const head=new DataView(file),length=head.getUint32(12,true)
   if(head.getUint32(0,true)!==0x46546c67||file.byteLength!==head.getUint32(8,true))throw Error('invalid cargo')
   const doc=JSON.parse(new TextDecoder().decode(new Uint8Array(file,20,length)))
   function attr(index){
    const a=doc.accessors[index],view=doc.bufferViews[a.bufferView],n=a.type==='VEC3'?3:1
    const ArrayType={5121:Uint8Array,5123:Uint16Array,5126:Float32Array}[a.componentType]
    return new Gt(new ArrayType(file,28+length+view.byteOffset,n*a.count),n,!!a.normalized)
   }
   assets=Object.fromEntries(doc.meshes.map(m=>{
    const p=m.primitives[0],g=new hn()
    for(const [key,id] of Object.entries({position:'POSITION',normal:'NORMAL',color:'COLOR_0'}))g.setAttribute(key,attr(p.attributes[id]))
    g.setIndex(attr(p.indices));g.computeBoundingSphere()
    return [m.name,g]
   }))
  }catch(e){console.warn('Loading bays remain closed',e.message)}
 }
 function park(name,x,y,z,yaw){
  const mesh=new $t(assets[name+'0'],cargo)
  mesh.position.set(x,y,z);mesh.rotation.y=yaw
  mesh.receiveShadow=true;mesh.castShadow=true;set.add(mesh)
  sites.push({name,mesh})
 }
 function reset(){
  seed=4802+District.mapId()*79
  shadowSetup()
  weather()
  probe()
  exposure()
  set?.traverse(o=>{
   if(o.userData.batch)o.dispatchEvent({type:'dispose'})
   if(o.userData.batch||o.userData.temporary)o.geometry.dispose()
   if(o.userData.temporary)o.material.dispose()
  })
  set?.removeFromParent()
  sites=[];set=xt(_n)
 }
 function bay(group,width,height){
  if(!assets||Cn)return false
  // Recess the display behind the original collision plane and keep the gate closed.
  const w=4.96,x=12.15
  const span=(m,y,z,h,d)=>{
   for(const [start,end] of [[-width/2,x-w/2],[x+w/2,width/2]])F(group,m,(start+end)/2,y,z,end-start,h,d)
  }
  span(ze('wall',0xece6d7),height/2,-.46,height,.9)
  span(ze('brick',0xb2ad99),.58,.012,1.16,.055)
  F(group,ze('wall'),x,(height+4.2)/2,-.46,w,height-4.2,.9)
  for(const side of [-1,1]){
   F(group,ze('brick',0x625e51),x+side*2.56,2.12,-4.2,.16,4.26,8.45)
   F(group,ze('stripe'),x+side*2.51,1,.09,.18,2,.22)
  }
  F(group,Re(0x22282b),x,2,-8,w,4.4,.3)
  F(group,Re(0x494943),x,.016,-4,w,.03,8)
  F(group,Re(0x282c2c),x,4.19,-4.15,w,.13,8.3)
  for(const y of [.27,.81])F(group,Re(0xc99847),x,y,.125,w,.07,.08)
  Hs(group,ze('chain',0x8d897d),x,.61,.13,w,1.16)
  F(group,ze('shutter',0x657575),x,3.86,.105,w,.75,.16)
  F(group,ze('_glow'),x,3.79,-1.5,2.6,.07,.18)
  const p=Lt(x,0,-3.64).applyQuaternion(group.quaternion).add(group.position)
  park('transport',p.x,0,p.z,group.rotation.y)
  return true
 }
 function scenery(){
  if(!Cn){repeat();beams();groundPrint();furnishings();createMotes()}
  const id=District.mapId()
  if(Cn)return
  for(const s of [-1,1]){
   if(assets&&![2,3,7,16].includes(id)){
    park('cooler',-s*6.2,9.19,s*25,s>0?Math.PI:0)
    if(!id)park('cooler',s*10,6.77,s*7,s>0?0:Math.PI)
   }
   const g=xt(et,s*17.56,0,0,-s*Math.PI/2)
   for(const z of [-12.5,6.3,18.7]){
    for(const [dx,r] of [[0,.107],[.26,.052]]){
     Ce(g,Re(dx?0x70543a:0x7b8580),z+dx,4.26,.04,r,8.48,'y',10)
     for(const y of [.38,1.21,3.67,5.15,7.42,8.39])Ce(g,Re(0x3c413d),z+dx,y,.04,r+.023,.073,'y',8)
    }
    F(g,Re(0x575c54),z+.79,2.06,.038,.75,1.13,.19,.02)
    for(let i=0;i<5;i++)F(g,Re(0x303532),z+.79,1.62+i*.07,.14,.55,.034,.033)
    ou(g,0x282e29,[z,5.1,.2],[z+.78,2.5,.16],.48,.022,7)
   }
  }
 }
 function view(camera,p){
  day.value=Vt
  trail.value.set(0,0)
  for(const {name,mesh} of sites){
   mesh.geometry=assets[name+Number(mesh.position.distanceToSquared(camera.position)<484)]
  }
 }
 // Keep colour and data separate. Finish plates contain cavity, roughness, metal.
 function surfaces(){
  const finish={
   floor:[.94,0,0xb7b4a9],wall:[.91,0,0xc6c3ba],brick:[.92,0,0xcabab0],
   shutter:[.63,.23,0xc5bab1],rib:[.72,.29,0xd0c9bd],steel:[.61,.58,0xd4d1c9],
   rubber:[.85,0],grain:[.81,0],boards:[.91,0,0xb7aa98],coat:[.65,.08],
   fabric:[.94,0],glass:[.27,.31,0x91a4af],stripe:[.69,.13],base:[.82,.04],
   _rub:[.84,0],_cloth:[.97,0],_plate:[.52,.22],_metal:[.41,.74],
   _edge:[.34,.69],_body:[.92,0],_wood:[.65,0],_visor:[.15,.58]
  }
  for(const [name,[roughness,metalness,color]] of Object.entries(finish)){
   const mat=mu[name]
   mat.roughness=roughness;mat.metalness=metalness
   if(color)mat.color.set(color)
  }
  for(const m of [mu._body,mu._cloth]){
   m.normalMap=It.fabricN||null
   m.normalScale.set(.49,.49)
  }
  mu._plate.normalMap=It.steelN||null;mu._plate.normalScale.set(.16,.16)
  mu._metal.roughnessMap=It['finish-steel']||null
  mu.glass.emissive.set(0x192532)
  mu._glow.emissive.set(0xf7e9c7)
  mu._glow.emissiveIntensity=2.9
  mu._visor.envMapIntensity=1.45
 }
 function patch(mat,id,compile){
  const next=mat.onBeforeCompile.bind(mat),key=mat.customProgramCacheKey()
  mat.customProgramCacheKey=()=>key+'|'+id
  mat.onBeforeCompile=(shader,r)=>{next(shader,r);compile(shader)}
 }
 // The bundled Three renderer has the instanced draw path but no helper constructor.
 function stream(a,n){return Object.assign(new Gt(a,n),{isInstancedBufferAttribute:true,meshPerAttribute:1})}
 function batch(name,build,points){
  if(!points.length)return
  const root=xt(null);build(root);yu(root)
  const transforms=new Float32Array(16*points.length),colors=new Float32Array(3*points.length)
  const node=xt(null),center=Lt()
  points.forEach(([x,y,z,angle=0,size=1,tone=1],i)=>{
   node.rotation.y=angle;node.position.set(x,y,z);node.scale.setScalar(size);node.updateMatrix()
   node.matrix.toArray(transforms,i*16);colors.set([tone,tone*.988,tone*.949],i*3)
   center.add(node.position)
  })
  center.multiplyScalar(1/points.length)
  for(const part of [...root.children]){
   part.geometry.computeBoundingSphere()
   const bound=part.geometry.boundingSphere.clone(),r=bound.radius+bound.center.length()
   bound.center.copy(center)
   bound.radius=Math.max(...points.map(([x,y,z,a,size=1])=>Math.hypot(x-center.x,y-center.y,z-center.z)+r*size))
   Object.assign(part,{name,isInstancedMesh:true,count:points.length,morphTexture:null,boundingSphere:bound,
    instanceMatrix:stream(transforms,16),instanceColor:stream(colors,3),receiveShadow:true})
   part.userData.batch=true
   set.add(part)
  }
 }
 function repeat(){
  const windows=[],fences=[],lamps=[],bags=[],stone=[],weeds=[],crates=[],blocks=[]
  const inside=[2,3,7,16].includes(District.mapId())
  for(const s of [-1,1]){
   for(let k=-3;k<=3;k++){
    windows.push([17.74*s,7.04,6.08*k+.58*s,-s*Math.PI/2,1,.74+random()*.43])
    if(k%2===0)lamps.push([17.45*s,4.38,6.08*k+.32,-s*Math.PI/2])
    if(!inside){
     fences.push([s*17.89,8.54,k*6.075,-s*Math.PI/2])
     blocks.push([s*(39+random()*4),2,k*9,-s*Math.PI/2,.82+random()*.45,.61+random()*.36])
    }
   }
   for(const q of kn)if(q.w>1.3&&q.w<2.5&&q.d>1.2&&q.d<2.6){
    crates.push([q.x,q.h-.16,q.z+s*(q.d/2+.061),s<0?Math.PI:0,.9+random()*.2,.7+random()*.3])
   }
   for(let k=0;k<8;k++)bags.push([s*17.54,.09+.163*(k>>2),s*(13.61+(k%4)*.59)+.18*(k>>2),1.56+.04*random(),.94+random()*.06,.68+random()*.24])
   for(let j=0;j<70;j++){
    const x=s*(17.58-random()**3*3.2),z=random()*46-23
    stone.push([x,.013,z,random()*6,.25+random()*.9,.5+random()*.72])
    if(!inside&&j%5===0)weeds.push([x,.01,z,random()*6,.55+random(),.65+random()*.4])
   }
  }
  batch('Window transoms',g=>{
   for(let k=-4;k<=4;k++)F(g,0x444a4c,k*.58,0,0,.026,1.82,.044)
   F(g,0x4b5050,0,-.87,0,5.5,.043,.15)
  },windows)
  batch('Roof rail',g=>{
   for(let k=0;k<3;k++)F(g,0x515555,0,.24+k*.38,0,6.1,.044,.044)
   for(let k=-2;k<=2;k++)F(g,0x4a4340,k*1.22,.53,0,.05,1.16,.05)
  },fences)
  batch('Service light',g=>{
   F(g,0x363b3d,0,0,0,1.22,.18,.42,.014)
   F(g,0xfff4c8,0,-.093,.038,1.09,.062,.36)
  },lamps)
  batch('Shipping clasps',g=>{
   for(const s of [-1,1]){
    F(g,0x5c5146,.49*s,0,0,.17,.21,.021)
    F(g,0xb8af92,.49*s,.02,.022,.105,.064,.026)
   }
  },crates)
  batch('Ballast',g=>Ce(g,0x767367,0,0,0,.055,.043,'y',5,.018),stone)
  batch('Verge grass',g=>{
   for(let k=0;k<6;k++){
    const a=k*2.4
    Qs(g,k%2?0x646136:0x938659,[0,0,0],[Math.sin(a)*.137,.125+random()*.155,Math.cos(a)*.137],.008,3)
   }
  },weeds)
  batch('Flood bags',g=>{
   F(g,0x9e9475,0,0,0,.31,.189,.602,.084)
   F(g,0x736e51,0,0,0,.32,.016,.612,.006)
  },bags)
  batch('Distant workshops',g=>{
   F(g,0x747779,0,9,0,8.76,18,9)
   for(let k=0;k<4;k++)F(g,0x343d40,0,17-k*2.44,4.53,8.4,1.14,.13)
   F(g,0x535653,1.6,18.8,0,2,1.64,2)
  },blocks)
 }
 let relief
 async function plate(){
  if(Cn||!Pt.extensions.has('WEBGL_compressed_texture_s3tc'))return
  try{
   const file=await bytes('patina','patina.ktx2'),v=new DataView(file),u=i=>v.getUint32(i,true)
   if(u(0)!==0x58544bab||u(12)!==131||u(20)!==512||u(24)!==512||u(40)!==10)throw Error('unsupported KTX2')
   const mipmaps=[]
   for(let j=0;j<10;j++)mipmaps.push({width:u(20)>>j,height:u(24)>>j,data:new Uint8Array(file,u(80+j*24),u(88+j*24))})
   const t=Object.assign(new en(),{format:Pa,isCompressedTexture:true,flipY:false,mipmaps,generateMipmaps:false,
    anisotropy:Math.min(4,Pt.capabilities.getMaxAnisotropy()),wrapS:Es,wrapT:Es})
   t.image={width:512,height:512};t.needsUpdate=true;relief=t
  }catch(e){console.warn('Using standard wear texture',e.message)}
 }
 function depth(){
  for(const name of ['floor','wall','brick','steel','boards','shutter','rib','_metal','_plate','_cloth','_wood']){
   const iron=['steel','_metal','_plate','shutter','rib'].includes(name),tiny=name.startsWith('_')
   patch(mu[name],'relief-'+name,s=>{
    s.uniforms.portHeight={value:relief||It.wear}
    s.fragmentShader='uniform sampler2D portHeight;\n'+s.fragmentShader.replace('#include <map_fragment>',`
     float microFade=1.-smoothstep(4.,18.,length(vViewPosition));
     vec2 uvPlate=vMapUv*2.22;
     ${name==='floor'&&!Yd?`
      vec3 sight=normalize((vec4(vViewPosition,0.)*viewMatrix).xyz);
      uvPlate+=sight.xz*(texture2D(portHeight,uvPlate).r-.5)*.0032*microFade/max(.31,sight.y);`:''}
     vec3 patina=texture2D(portHeight,uvPlate).rgb;
     float ridge=patina.${iron?'g':'r'};
     #include <map_fragment>
     diffuseColor.rgb*=mix(1.,clamp(.57+.8*ridge,.52,1.22),microFade);`).replace('#include <normal_fragment_maps>',`
     #include <normal_fragment_maps>
     vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition);
     vec3 rX=cross(py,normal),rY=cross(normal,px);
     float areaP=dot(px,rX);
     vec3 slopeP=dFdx(ridge)*rX+dFdy(ridge)*rY;
     normal=normalize(normal-sign(areaP)*slopeP*microFade*${tiny?'.00038':'.0102'}/max(abs(areaP),.000000001));`)
   })
  }
  puddles()
  floorLights()
  shutter()
  grade()
 }

 const tint={value:Wd(0)},zenith={value:Wd(0)},key={value:Wd(0)},cover={value:0},sunDir={value:Lt()},day={value:0},wet={value:0}
 let indoor,night,storm,winter,skyRgb
 function weather(){
  const id=District.mapId()
  indoor=[2,3,7,16].includes(id);night=[14,18].includes(id);storm=[1,11,15].includes(id);winter=[5,17].includes(id)
  const sunset=[8,12].includes(id)
  const [low,high,sun,strength,fill,bounce,haze,cloud,damp]=
   !id?[0xe6d1ae,0x526e83,0xffd59b,3.22,1.03,0x918371,.0105,.43,.41]:
   indoor?[0xb7ad9d,0x697a87,0xffcf98,1.54,1.73,0xb9a999,.013,.46,.21]:
   night?[0x52657e,0x172233,0xbad5ff,1.18,1.15,0x938575,.016,.37,.69]:
   storm?[0xb7c2c6,0x465b66,0xf2f4ff,1.24,1.52,0x78756c,.021,.97,.98]:
   winter?[0xe0eaf4,0x7c98ad,0xf7f9ff,2.07,1.79,0xccd9e2,.017,.65,.33]:
   sunset?[0xf4b98c,0x726c7c,0xffae69,3.63,1.16,0xbe8864,.015,.44,.32]:
   id===6?[0xf1d199,0x8aa1a4,0xffe3ab,3.62,1.28,0xd3b38d,.022,.12,0]:
   [0xcfd4d3,0x4e697a,0xffebca,2.85,1.32,0xa19681,.013,.4+id%5*.08,.29]
  skyRgb=[low,high].map(hex=>[16,8,0].map(s=>hex>>s&255))
  tint.value.set(low);zenith.value.set(high);key.value.set(sun);cover.value=cloud;wet.value=damp
  const hemi=_n.children.find(o=>o.isHemisphereLight)
  hemi.color.set(indoor?0xefdfd0:night?0x9db7df:0xd8e4f1);hemi.groundColor.set(bounce);hemi.intensity=fill
  const direction=id?1.26+id*2.4:2.54
  Xt.position.set(26*Math.cos(direction),!id?19:sunset?12:23+id%6,26*Math.sin(direction))
  sunDir.value.copy(Xt.position).normalize()
  Xt.color.set(sun);Xt.intensity=strength;Xt.shadow.needsUpdate=true
  _n.fog.color.set(low);_n.fog.density=haze;_n.background.copy(tint.value)
  _n.environmentIntensity=indoor?.46:night?.42:.58;Ui.environmentIntensity=night?.67:.89;lc.color.copy(key.value)
  const sky=pu.material
  if(sky.uniforms.horizon)return
  Object.assign(sky.uniforms,{horizon:tint,zenith,key,cover,light:sunDir,day})
  sky.fragmentShader=`
   varying vec3 vSite;uniform sampler2D cloud;uniform vec3 horizon,zenith,key,light;uniform float day,cover;
   void main(){
    vec3 ray=normalize(vSite);
    float height=max(ray.y,0.),c=clamp(dot(light,ray),0.,1.);
    float mie=.021/pow(max(.028,1.81-1.8*c),1.46);
    vec3 sky=mix(horizon,zenith,1.-exp(-3.35*height))+zenith*(.11+.09*c*c)+key*(mie+.17*pow(c,9.));
    vec2 pos=ray.xz/(height+.064)*.106+day*.00064;
    float mist=texture2D(cloud,pos).r*.61+texture2D(cloud,pos*.39+.341).r*.39;
    float shade=smoothstep(.59-cover*.57,.89-cover*.49,mist)*smoothstep(.01,.18,height);
    sky=mix(sky,horizon*(.59+mist*.61)+key*(.09*pow(c,38.)),shade*.96);
    gl_FragColor=vec4(sky,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`
  sky.needsUpdate=true
 }
 function skyRow(h){return skyRgb[0].map((a,i)=>qt(a,skyRgb[1][i],Le(h*1.88)))}

 function shadowSetup(){
  Xt.shadow.bias=-.00023;Xt.shadow.normalBias=.016;Xt.shadow.radius=1.55
  lc.castShadow=!Cn&&!Yd&&yc>=2
  if(lc.castShadow){
   Object.assign(lc.shadow.camera,{left:-.82,right:.82,top:.82,bottom:-.82,near:.2,far:5.2})
   lc.shadow.camera.updateProjectionMatrix()
   lc.shadow.mapSize.set(512,512);lc.shadow.normalBias=.0024;lc.shadow.bias=-.00022
  }
 }
 function castHands(rig){
  if(!lc.castShadow||rig.shadowKey===rig.cover&&rig.shadowTool===rig.tool)return
  rig.root.traverse(o=>{
   if(o.isMesh&&!o.material.transparent){o.receiveShadow=true;o.castShadow=true}
  })
  rig.shadowKey=rig.cover;rig.shadowTool=rig.tool
 }
 function shadowPose(p,m){
  const d=sunDir.value,az=Math.atan2(d.x,d.z)
  // The contact stencil runs from the foot towards the upper-left of the texture.
  m.cast.rotation.z=az+p.yaw+.7854
  m.cast.scale.multiplyScalar(Le(.69/d.y,.76,1.43))
  np.opacity=storm||indoor?.16:night?.21:.38
 }
 function imprint(t,q){
  const d=sunDir.value,size=Math.min(1.14,q.h*.24)/Math.max(.45,d.y)
  const density=storm||indoor?.014:.029
  for(let i=1;i<=9;i++){
   const f=i/9,r=.012+.122*f
   t.fillStyle='rgba(27,26,25,'+density*(1-.59*f)+')'
   t.beginPath();t.roundRect(q.l-d.x*f*size-r,q.t-d.z*f*size-r,q.w+r*2,q.d+r*2,r);t.fill()
  }
 }

 // A single HDR scene target keeps bloom out of the overlay and the sights legible.
 let frame,glare,reduce,combine,screen,cap
 function release(){
  frame?.dispose();glare?.dispose();frame=glare=null
 }
 function startFrame(w,h){
  if(rt.length!==1||Yd||yc===0||Hr<.86||!Pt.extensions.has('EXT_color_buffer_float')){
   if(frame)release()
   return false
  }
  if(!reduce){
   screen=new Jt()
   const gl=Pt.getContext()
   cap=Math.max(0,...Array.from(gl.getInternalformatParameter(gl.RENDERBUFFER,gl.RGBA16F,gl.SAMPLES)||[]).filter(n=>n<=4))
   const plane=new es(2,2)
   function pass(frag){
    const mesh=new $t(plane,new Tn({depthWrite:false,depthTest:false,
     uniforms:{picture:{value:null},halo:{value:null},delta:{value:new Ne()}},
     vertexShader:'varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}',
     fragmentShader:'varying vec2 st;uniform sampler2D picture,halo;uniform vec2 delta;\n'+frag}))
    mesh.frustumCulled=false
    return mesh
   }
   reduce=pass(`
    vec3 extractLight(vec2 dir){
     vec3 c=texture2D(picture,st+dir*delta).rgb;
     return min(c,vec3(8.))*smoothstep(1.35,3.55,dot(c,vec3(.23,.66,.11)));
    }
    void main(){
     gl_FragColor=vec4(.25*(extractLight(vec2(-1.,1.))+extractLight(vec2(1.,1.))+extractLight(vec2(-1.,-1.))+extractLight(vec2(1.,-1.))),1.);
    }`)
   combine=pass(`
    void main(){
     vec3 lit=texture2D(picture,st).rgb;
     vec3 glow=texture2D(halo,st).rgb*.19;
     for(int j=0;j<8;j++){
      float a=float(j)*.785398;
      vec2 dir=vec2(cos(a),sin(a))*delta;
      glow+=.072*texture2D(halo,st+dir*1.25).rgb+.029*texture2D(halo,st+dir*2.84).rgb;
     }
     gl_FragColor=vec4(lit+.093*glow,1.);
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
    }`)
  }
  if(frame&&(frame.width!==w||frame.height!==h))release()
  if(!frame){
   frame=new ei(w,h,{type:Pr,samples:w*h>4200000?0:cap})
   glare=new ei(Math.ceil(w/4),Math.ceil(h/4),{type:Pr,depthBuffer:false})
   for(const pass of [reduce,combine])pass.material.uniforms.picture.value=frame.texture
   reduce.material.uniforms.delta.value.set(1/w,1/h)
   combine.material.uniforms.delta.value.set(1/glare.width,1/glare.height)
   combine.material.uniforms.halo.value=glare.texture
  }
  Pt.setRenderTarget(frame);Pt.clear()
  return true
 }
 function present(){
  Pt.setRenderTarget(glare);Pt.render(reduce,screen)
  Pt.setRenderTarget(null);Pt.render(combine,screen)
 }

 function probe(){
  if(Cn)return
  // The local reflection is convolved once by the renderer, then shared by both cameras.
  const sheet=Kn(512,256),ctx=sheet.getContext('2d'),grad=ctx.createLinearGradient(0,0,0,256)
  for(const [u,col] of [[0,indoor?'#494845':zenith.value.getStyle()],[.405,tint.value.getStyle()],
   [.49,night?'#6b7277':'#c5ba9f'],[.53,'#393b3d'],[.76,night?'#383635':'#827c71'],[1,'#524b43']])grad.addColorStop(u,col)
  ctx.fillStyle=grad;ctx.fillRect(0,0,512,256)
  for(let j=0;j<16;j++){
   const h=12+random()*32
   ctx.fillStyle=j%3?'#545961':'#656057';ctx.fillRect(j*32,132-h,32,h)
   for(let n=0;n<5;n++){
    ctx.fillStyle=random()<.42?(night?'#ffda98':'#ced2cf'):'#292f32'
    ctx.fillRect(2+j*32+n*6,135-h,4,6)
   }
   if(indoor&&j%2){ctx.fillStyle='#ffeece';ctx.fillRect(32*j,44,24,7)}
  }
  const v=sunDir.value,x=256+Math.atan2(v.z,v.x)*256/Math.PI,y=128-256*Math.asin(v.y)/Math.PI
  if(!indoor){
   const halo=ctx.createRadialGradient(x,y,1,x,y,32)
   halo.addColorStop(0,'#fff8e9');halo.addColorStop(1,'#ffefcb00')
   ctx.fillStyle=halo;ctx.fillRect(x-32,y-32,64,64)
  }
  const env=new Zn(sheet)
  env.mapping=Rr;env.colorSpace=zt
  _n.environment?.dispose();_n.environment=Ui.environment=env
 }
 function puddles(){
  patch(mu.floor,'drainage',s=>{
   s.uniforms.damp=wet
   s.fragmentShader='uniform float damp;\n'+s.fragmentShader.replace('#include <normal_fragment_maps>',`
    #include <normal_fragment_maps>
    float basin=texture2D(portHeight,site.xz*.045+vec2(.136,.21)).b;
    float film=smoothstep(.42,.58,basin*.49+patina.b*.16+damp*.423)*smoothstep(.04,.36,damp);
    diffuseColor.rgb*=mix(1.,.68,film);
    normal=normalize(mix(normal,normalize(mat3(viewMatrix)*vec3(0.,1.,0.)),film*.82));`)
    .replace('#include <lights_physical_fragment>',`
     roughnessFactor=mix(roughnessFactor,.136,film);
     metalnessFactor=mix(metalnessFactor,.135,film);
     #include <lights_physical_fragment>`)
  })
 }

 const shafts={value:0}
 function beams(){
  shafts.value=indoor?.94:night?.74:storm?.1:0
  if(storm||Yd)return
  const pos=[],uv=[],idx=[]
  for(const s of [-1,1])for(let i=-3;i<=3;i+=2){
   const z=i*6.08+s*.58,n=pos.length/3
   for(const [y,w,off] of [[7.38,1.51,0],[.1,2.45,1]]){
    for(const a of [-1,1]){
     pos.push(s*(17.46-off*6.35),y,z+w*a+off*.74)
     uv.push(a,off)
    }
   }
   idx.push(n,n+2,n+1,n+1,n+2,n+3)
  }
  const geo=new hn()
  geo.setAttribute('position',new Gt(new Float32Array(pos),3));geo.setAttribute('uv',new Gt(new Float32Array(uv),2));geo.setIndex(idx)
  const mat=new Tn({transparent:true,blending:Us,depthWrite:false,side:En,
   uniforms:{vapour:{value:It.clouds},sun:key,clock:day,density:{value:indoor?.132:night?.056:.049}},
   vertexShader:`varying vec2 strip;varying float dist;
    void main(){strip=uv;vec4 p=modelViewMatrix*vec4(position,1.);dist=-p.z;gl_Position=projectionMatrix*p;}`,
   fragmentShader:`varying vec2 strip;varying float dist;uniform sampler2D vapour;uniform float density,clock;uniform vec3 sun;
    void main(){
     float w=(1.-smoothstep(.48,1.,abs(strip.x)))*smoothstep(0.,.11,strip.y)*(1.-smoothstep(.15,1.,strip.y));
     float f=texture2D(vapour,vec2(strip.x*.53+clock*.005,strip.y*.11)).r;
     gl_FragColor=vec4(sun,density*w*(.29+.71*f)*smoothstep(1.,7.,dist));
     #include <colorspace_fragment>
    }`})
  const mesh=new $t(geo,mat);mesh.userData.temporary=true;set.add(mesh)
 }
 function floorLights(){
  patch(mu.floor,'ceiling-spill',s=>{
   s.uniforms.apron=shafts
   s.fragmentShader='uniform float apron;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
    vec2 lamp=vec2(mod(site.x+5.,10.)-5.,mod(site.z,6.)-3.);
    float spread=exp(-dot(lamp*vec2(.37,.54),lamp*vec2(.37,.54)));
    outgoingLight+=apron*spread*(.024+.33*diffuseColor.rgb)*vec3(1.,.91,.73);
    #include <opaque_fragment>`)
  })
 }

 // Short shutter only on moving view-model materials. Camera, HUD and ADS remain sharp.
 const trail={value:new Ne()},history=new WeakMap()
 function shutter(){
  if(Yd)return
  for(const name of ['_metal','_plate','_wood','_cloth','_rub']){
   patch(mu[name],'shutter',s=>{
    s.uniforms.portTrail=trail
    s.fragmentShader='uniform vec2 portTrail;\n'+s.fragmentShader.replace('#include <map_fragment>',`
     vec2 sweep=dFdx(vMapUv)*portTrail.x+dFdy(vMapUv)*portTrail.y;
     vec4 centreTex=texture2D(map,vMapUv);
     if(dot(portTrail,portTrail)>.032){
      centreTex=.56*centreTex+.22*(texture2D(map,vMapUv+sweep)+texture2D(map,vMapUv-sweep));
     }
     diffuseColor*=centreTex;`)
   })
  }
 }
 function motion(p,rig){
  if(Cn||Yd)return
  const a=rig.root.position,b=rig.support.wrist.position,v=trail.value
  const x=a.x+b.x*.36+rig.root.rotation.y*.093,y=a.y+b.y*.29+rig.root.rotation.z*.072
  const prev=history.get(p)||{},dt=Vt-prev.time
  v.set(0,0)
  if(dt>0&&dt<.12&&p.zoom<.25&&p.flash<=0&&(p.sprint||p.swap||p.reload||p.slide||p.castEnd>Vt)){
   const speed=Math.min(1,Ge.motion/100)*.98/dt
   v.set(Le((x-prev.x)*speed,-1.16,1.16),Le((y-prev.y)*speed,-1.16,1.16))
  }
  prev.x=x;prev.y=y;prev.time=Vt;history.set(p,prev)
 }


 const balance={value:Lt(1,1,1)},sat={value:.9}
 function exposure(){
  if(Cn)return
  Pt.toneMapping=Pf;Pt.toneMappingExposure=indoor?1.21:night?1.27:storm?1.14:1.055
  sat.value=night?.76:storm?.81:.885
  if(winter||storm)balance.value.set(.957,.99,1.041)
  else if(indoor)balance.value.set(1.06,1.015,.966)
  else balance.value.set(1.024,1.01,.986)
 }
 function grade(){
  for(const mat of [cargo,...Object.values(mu)])if(mat?.isMeshStandardMaterial){
   patch(mat,'filmic',s=>{
    s.uniforms.wb=balance;s.uniforms.saturation=sat
    s.fragmentShader='uniform vec3 wb;uniform float saturation;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
     float lumaY=dot(vec3(.2126,.7152,.0722),outgoingLight);
     outgoingLight=mix(vec3(lumaY),outgoingLight,saturation)*wb;
     outgoingLight+=vec3(.0045,.0054,.0068)*(1.-smoothstep(.0,.16,lumaY));
     #include <opaque_fragment>`)
   })
  }
 }

 const pavement=new ji({transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1})
 function groundPrint(){
  const tile=Kn(1024,1536),c=tile.getContext('2d')
  c.translate(512,768);c.scale(1024/36,1536/50)
  c.lineCap='round'
  function stain(x,z,size){
   const g=c.createRadialGradient(x,z,0,x,z,size)
   g.addColorStop(0,'#231f1a85');g.addColorStop(.48,'#32291e3b');g.addColorStop(1,'#53443100')
   c.fillStyle=g;c.fillRect(x-size,z-size,size*2,size*2)
  }
  for(const q of kn)if(!q.min){
   for(let i=0;i<6;i++)stain(q.l+random()*q.w,i%2?q.t:q.b,.31+random()*.93)
  }
  function fissure(x,z,a,n,width){
   for(let i=0;i<n;i++){
    a+=random()*.97-.489
    const l=.12+random()*.23,X=x+Math.sin(a)*l,Z=z+Math.cos(a)*l
    c.lineWidth=width*(1-i/n*.77);c.strokeStyle='#29231da8'
    c.beginPath();c.moveTo(x,z);c.lineTo(X,Z);c.stroke()
    if(width>.032&&random()<.17)fissure(x,z,a+1.3,5,.026)
    x=X;z=Z
   }
  }
  for(let i=0;i<120;i++)fissure(random()*36-18,random()*50-25,random()*6.28,6+random()*14,.029+random()*.037)
  for(const s of [1,-1]){
   c.save()
   if(s<0)c.rotate(Math.PI)
   c.fillStyle='#ead499b8';c.font='bold .55px Cond';c.textAlign='center'
   c.fillText('KEEP   CLEAR',0,15.57,3.3)
   for(let k=0;k<11;k++)c.fillRect(-1.582+k*.3,15.93,.151,.167)
   c.fillRect(-1.64,14.79,3.28,.058)
   for(let row=0;row<3;row++){
    c.fillStyle=row===1?'#1e211c48':'#211c192e'
    for(let k=0;k<132;k++){
     const z=8+k*.121
     c.fillRect(1.16+row*.093-.052*(z-12)+.29*Math.cos(z*.69),z,.086,.068+random()*.036)
    }
   }
   for(let k=0;k<24;k++){
    c.save();c.translate(-3.58+k*.24,18.86-.37*k+(k%2)*.165);c.rotate(.48)
    c.fillStyle=winter?'#5a524571':'#382f2250'
    c.fillRect(-.048,.072,.096,.083)
    for(let j=0;j<4;j++)c.fillRect(-.056,-.126+j*.043,.113,.031)
    c.restore()
   }
   for(const x of [-13.67,13.67]){
    stain(x,5.1,1.37)
    const g=xt(et,x,.009,5.1)
    F(g,Re(0x403e35),0,0,0,.5,.015,1.39)
    for(let i=-8;i<=8;i++)F(g,Re(0x797873),0,.009,i*.078,.362,.014,.032)
   }
   c.restore()
  }
  c.globalCompositeOperation='destination-out'
  for(let i=0;i<9200;i++)c.fillRect(random()*36-18,random()*50-25,random()*.122,.016+random()*.073)
  c.globalCompositeOperation='source-over'
  const ink=new Zn(tile)
  ink.colorSpace=zt;ink.anisotropy=Math.min(4,Pt.capabilities.getMaxAnisotropy())
  pavement.map?.dispose();pavement.map=ink
  const mesh=new $t(au,pavement);mesh.scale.set(36,50,1);mesh.rotation.x=-Math.PI/2;mesh.position.y=.004;set.add(mesh)
 }
 function furnishings(){
  for(const s of [-1,1]){
   const g=xt(et,s*17.51,0,s*8.6,-s*Math.PI/2)
   for(let j=0;j<3;j++)ou(g,0x363636,[-6.15,5.12+j*.044,.16],[6.1,5.12+j*.044,.16],.62+j*.127,.021,12)
   F(g,Re(0x354139),.27,1.35,.065,1.23,.75,.114,.023)
   for(let j=0;j<3;j++){
    const a=j*.39-.127
    F(g,Re(0x777f70),a,1.35,.126,.37,.72,.04)
    F(g,Re(0xe7bc6e),a,1.52,.155,.139,.062,.018)
    Ce(g,Re(0x403e39),a,2.73,.071,.024,2.04,'y',7)
   }
   // Splintered pallet with a torn strap leaning against the electrical boxes.
   for(let k=0;k<7;k++)F(g,ze('boards',0x977655),1.04+k*.156,k===4?.31:.49,.12,.127,k===4?.59:.94,.041,0,.018,-.24,k===3?.09:0)
   for(const y of [.19,.52,.86])F(g,ze('boards',0x9d896a),1.51,y,.206-y*.21,1.16,.089,.08)
  }
 }
 function impactMark(obj,p){
  const axis=Lt(0,1,0)
  let dist=Math.abs(p.y),metal=false
  for(const q of kn){
   if(p.y>q.h+.06||p.y<q.min-.06||p.x<q.l-.1||p.x>q.r+.1||p.z<q.t-.1||p.z>q.b+.1)continue
   for(const [d,x,y,z] of [[p.x-q.l,-1,0,0],[p.x-q.r,1,0,0],[p.z-q.t,0,0,-1],[p.z-q.b,0,0,1],[p.y-q.h,0,1,0]]){
    if(Math.abs(d)>=dist)continue
    dist=Math.abs(d);axis.set(x,y,z);metal=q.w<1||q.d<1||Math.max(q.d,q.w)>=5&&q.h<4
   }
  }
  obj.visible=dist<.14
  obj.position.copy(p).addScaledVector(axis,.018)
  obj.quaternion.setFromUnitVectors(Lt(0,0,1),axis)
  return metal
 }

 // One streaming instance buffer for weather, airborne matter, smoke and short-lived fragments.
 const count=448,limit=154,pool=Array.from({length:limit},()=>({end:-1})),seen=new WeakSet()
 let cursor=0,motes,centres,colors,shape,weatherSeeds
 function clearFX(){for(const q of pool)q.end=-1;cursor=0}
 function plume(p,metal,blast=0){
  if(Cn)return
  for(let i=0;i<(blast?22:6);i++){
   const q=pool[cursor++%limit],a=random()*6.283
   const smoke=i%4===0,speed=(.55+random()*1.9)*(blast?1.85:1)
   q.x=p.x;q.y=p.y??.26;q.z=p.z;q.at=Vt
   q.life=smoke?.41+random()*.58:.13+random()*.28
   q.end=Vt+q.life;q.dx=Math.sin(a)*speed;q.dz=Math.cos(a)*speed
   q.dy=smoke?.56:random()*speed+.08;q.spark=!smoke&&(metal||blast)&&i%3!==2
   q.smoke=smoke;q.size=smoke?(blast?.73:.24):.016+.023*random()
  }
 }
 function createMotes(){
  if(!motes){
   const g=new es(1,1)
   g.isInstancedBufferGeometry=true;g.instanceCount=0
   const attr=name=>{
    const a=stream(new Float32Array(count*4),4).setUsage($l)
    g.setAttribute(name,a);return a
   }
   centres=attr('centre');colors=attr('shade');shape=attr('stretch')
   const mat=new Tn({transparent:true,depthWrite:false,
    uniforms:{clock:day,light:key,fumes:{value:It.clouds}},
    vertexShader:`
     attribute vec4 centre,shade,stretch;
     varying vec4 tone;varying vec2 loc;varying float kind;
     void main(){
      vec4 q=viewMatrix*vec4(centre.xyz,1.);
      tone=shade;tone.a*=smoothstep(.15,1.6,-q.z)*(1.-smoothstep(24.,58.,-q.z));
      loc=uv;kind=stretch.w;
      vec2 wh=position.xy*stretch.xy;
      float a=centre.w;
      q.xy+=mat2(cos(a),sin(a),-sin(a),cos(a))*wh;
      gl_Position=projectionMatrix*q;
     }`,
    fragmentShader:`
     varying vec4 tone;varying vec2 loc;varying float kind;
     uniform sampler2D fumes;uniform float clock;uniform vec3 light;
     void main(){
      vec2 p=loc*2.-1.;
      float w=1.-smoothstep(.07,1.,dot(p,p));
      vec4 c=tone;
      if(kind>1.5){
       vec2 f=vec2(p.x*.52,p.y*.38-clock*.18);
       float drift=texture2D(fumes,f).r;
       if(kind>2.5){
        p.x+=.51*(drift-.52)*loc.y;
        w=1.-smoothstep(0.,.94,dot(p,p));
        c.rgb*=mix(vec3(1.,.91,.46),vec3(1.,.25,.045),loc.y);
       }
       w*=smoothstep(.14,.76,drift);
      }
      if(kind<2.5)c.rgb*=mix(vec3(1.),light,.34);
      gl_FragColor=vec4(c.rgb,c.a*w);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
     }`})
   motes=new $t(g,mat);motes.frustumCulled=false;motes.renderOrder=5
  }
  weatherSeeds=Array.from({length:storm?238:94},()=>[random()*35-17.5,random()*8,random()*49-24.5,random()])
  clearFX();set.add(motes)
 }
 let live=0
 function mote(x,y,z,w,h,a,r,g,b,alpha,k=0){
  if(live>=count||alpha<=0)return
  centres.setXYZW(live,x,y,z,a);colors.setXYZW(live,r,g,b,alpha);shape.setXYZW(live,w,h,0,k);live++
 }
 function effects(match){
  if(!motes||!match)return
  live=0
  for(const q of match.fx)if(!seen.has(q)){
   seen.add(q);if(!q.blade&&Vt-q.time<.4)plume(q,true,q.r)
  }
  for(const q of pool)if(q.end>Vt&&Vt>=q.at){
   const t=Vt-q.at,f=t/q.life,s=q.size*(q.smoke?.6+f*1.54:1),h=q.y+t*(q.dy-(q.smoke?0:4.9)*t)
   if(h<.012)continue
   const x=q.x+t*q.dx,z=q.z+t*q.dz
   if(q.spark)mote(x,h,z,s*.64,s*(4-f*2),Math.atan2(-q.dx,q.dy-9.8*t),5,1.63,.21,1-f)
   else if(q.smoke)mote(x,h,z,s,s,q.dz+t,.55,.46,.36,.49*(1-f),2)
   else mote(x,h,z,s,s*1.47,t*27,.23,.16,.109,.93*(1-f))
  }
  for(const a of match.areas){
   if(a.until<Vt||a.start>Vt||!['smoke','heat','gas'].includes(a.kind))continue
   const hot=a.kind==='heat',fade=Le((a.until-Vt)*2.5)*Le((Vt-a.start)*4)
   for(let j=0;j<14;j++){
    const angle=j*2.4,k=(j*.153+Vt*(hot?1.69:.29))%1,d=a.r*(j%5)*.19
    const x=a.x+Math.cos(angle)*d+.29*k,z=a.z+Math.sin(angle)*d,y=.18+k*(hot?.79:2.25)
    if(hot)mote(x,y,z,.48,.79+k,-.11,5,1.63,.17,fade*(1-k),3)
    else mote(x,y,z,2.36,2.44,angle,.36,.365,a.kind==='gas'?.19:.34,.39*fade*Math.sin(k*3.14),2)
   }
  }
  for(const [x,h,z,u] of weatherSeeds){
   const y=8-(h+Vt*(storm?10.3:winter?.97:.31))%8
   if(storm)mote(x,y,z,.022,.39,.097,.77,.83,.92,.28)
   else if(winter)mote(x+.23*Math.sin(Vt+z),y,z,.044,.055,u,.91,.94,1,.68)
   else if(u<.081&&!indoor)mote(x+.48*Math.sin(Vt+x),y,z,.064,.107,Vt*3+u,.51,.29,.08,.81)
   else mote(x+.41*Math.sin(Vt+z),8-y,z,.024,.019,u,.92,.83,.68,.34)
  }
  motes.geometry.instanceCount=live
  for(const a of [centres,colors,shape])a.needsUpdate=true
 }

 // Cluster vertices only for distant views. Geometry is cached by original mesh, never by class.
 const reduced=new WeakMap()
 function clustered(source,spacing){
  if(reduced.has(source))return reduced.get(source)
  const mesh=new hn(),lookup=new Map(),pos=[],uv=[],col=[],indices=[],point=Lt()
  function append(part,transform){
   const a=part.attributes,idx=part.index?.array,local=new Uint32Array(a.position.count)
   for(let i=0;i<local.length;i++){
    point.fromBufferAttribute(a.position,i)
    if(transform)point.applyMatrix4(transform)
    const key=Math.round(point.x/spacing)+1024*(Math.round(point.y/spacing)+1024*Math.round(point.z/spacing))
    let v=lookup.get(key)
    if(v===undefined){
     v=pos.length/3;lookup.set(key,v);pos.push(point.x,point.y,point.z)
     uv.push(a.uv.getX(i),a.uv.getY(i))
     col.push(Math.round(255*a.color.getX(i)),Math.round(255*a.color.getY(i)),Math.round(255*a.color.getZ(i)))
    }
    local[i]=v
   }
   const size=idx?idx.length:local.length
   for(let i=0;i<size;i+=3){
    const a=local[idx?idx[i]:i],b=local[idx?idx[i+1]:i+1],c=local[idx?idx[i+2]:i+2]
    if(a!==b&&a!==c&&b!==c)indices.push(a,b,c)
   }
  }
  if(source.isBufferGeometry)append(source)
  else{
   source.updateWorldMatrix(true,true)
   source.traverse(o=>{if(o.isMesh)append(o.geometry,o.matrixWorld)})
  }
  mesh.setIndex(indices)
  mesh.setAttribute('position',new Gt(new Float32Array(pos),3))
  mesh.setAttribute('uv',new Gt(new Float32Array(uv),2))
  mesh.setAttribute('color',new Gt(new Uint8Array(col),3,true))
  mesh.computeVertexNormals();mesh.computeBoundingSphere()
  reduced.set(source,mesh)
  return mesh
 }
 // Cull only when one opaque slab covers the entire expanded silhouette.
 function covered(p,c){
  const span=1.26
  function across(near,far,x,z,dx,dz,lo,hi,q){
   if(Math.abs(dx)<span||x>near&&x<far)return false
   const d=((dx>0?near:far)-x)*Math.sign(dx)
   if(d<.02||d>Math.abs(dx)-span)return false
   const start=d/(Math.abs(dx)+span),end=d/(Math.abs(dx)-span)
   for(const u of [start,end]){
    if(z+(dz-span)*u<lo+.06||z+(dz+span)*u>hi-.06)return false
    if(q.min>0&&c.y+(p.y-c.y)*u<q.min+.06||c.y+(p.y+2.14-c.y)*u>q.h-.1)return false
   }
   return true
  }
  const dx=p.x-c.x,dz=p.z-c.z
  for(const q of kn){
   if(q.h<2.21||q.min>.2||Math.max(q.w,q.d)<2.5)continue
   if(across(q.l,q.r,c.x,c.z,dx,dz,q.t,q.b,q)||across(q.t,q.b,c.z,c.x,dz,dx,q.l,q.r,q))return true
  }
  return false
 }
 function actor(p,c,source){
  const m=p.model
  if(!m.base.visible||!source)return
  const dist=c.distanceTo(m.base.position),screenDistance=dist*Math.tan(Et.fov*Math.PI/360)
  if(dist>6&&covered(p,c)){m.base.visible=false;return}
  const far=screenDistance>(m.far?6.85:8.45)
  if(far!==m.far){
   m.far=far
   m.hip.traverse(o=>{
    if(!o.isMesh||o.material!==mu._body)return
    o.userData.closeMesh??=o.geometry
    o.geometry=far?clustered(o.userData.closeMesh,.021):o.userData.closeMesh
   })
  }
  if(m.farSource!==source){
   m.proxy?.removeFromParent();m.proxy=null;m.farSource=source
  }
  if(far&&!m.proxy){
   m.proxy=new $t(clustered(source,.009),mu._plate)
   m.proxy.position.copy(m.weapon.position)
   m.arms.add(m.proxy)
  }
  const held=!p.meleeOnly&&!p.prop
  if(m.proxy)m.proxy.visible=held&&far
  m.weapon.visible=held&&!far
 }

 return {reset,actor,plume,effects,clearFX,impactMark,motion,startFrame,present,release,castHands,shadowPose,imprint,skyRow,plate,depth,surfaces,preload,bay,scenery,view}
})()

  const District=(()=>{
// Stable save and pose-sheet IDs. Match tuning is in arcade units only.
// Name, magazine, damage, interval (ms), reload, kick, spread, finish, shape,
// effective distance, held speed, fire cycle, splash radius.
const profiles={
  0:['M4A1',30,28,105,1.88,14,8,'4b5656',0,29,1,'Auto'],
  5:['M16A4',30,32,81,1.92,13,6,'41494b',5,36,.98,'3-burst'],
  8:['AK-47',28,35,125,2.12,22,11,'8f4d2d',8,28,.96,'Auto'],
 11:['UMP45',25,26,99,1.54,13,12,'525960',2,20,1.04,'Auto'],
 13:['P90',50,16,65,1.98,7,16,'5e674b',7,15,1.08,'Auto'],
 15:['MP5',36,19,69,1.44,9,14,'333a41',5,18,1.058,'Auto'],
 20:['L86 LSW',48,29,109,2.28,14,9,'637052',3,33,.89,'Auto'],
 21:['RPD',70,33,129,2.94,18,11,'95603b',8,34,.83,'Auto'],
 25:['M249 SAW',75,26,92,3.08,16,12,'917f5c',5,30,.8,'Auto'],
 30:['Intervention',12,71,445,2.13,27,8,'625a4a',0,47,.92,'Single'],
 31:['Barrett .50cal',8,88,550,2.71,38,11,'515c5f',2,51,.84,'Single'],
 33:['M21 EBR',16,46,246,1.99,23,10,'4e5550',4,41,.951,'Single'],
 40:['USP .45',12,34,200,1.12,12,14,'484f54',0,17,1.06,'Single'],
 42:['M9',15,27,156,1.13,8,12,'404649',5,15,1.09,'Single'],
 49:['Sig P226',13,32,192,1.17,10,13,'8a9290',6,19,1.07,'Single'],
 60:['SPAS-12',8,92,560,2.07,28,41,'474f50',5,8,.92,'Single'],
 61:['AA-12',12,47,246,2.56,18,47,'606b59',7,6,.87,'Auto'],
 64:['M1014',7,67,404,2.13,23,38,'363f42',6,10,.94,'Single'],
 70:['AT4-HS',1,116,980,2.26,33,12,'657453',0,35,.69,'Single',3.9],
 71:['Thumper',1,102,735,1.58,22,16,'865333',8,25,.82,'Single',3.3],
 74:['RPG-7',2,111,1060,2.48,34,15,'8b5932',4,32,.65,'Single',4.4]
}
const weaponIds=Object.keys(profiles).map(Number)
const slotFor=id=>id>=40?1:0
const statLabels=['Accuracy','Damage','Range','Fire rate','Mobility','Control']

// View recovery, aim transition, spread recovery, early shot bloom and visual roll.
// Deliberately tuned for this game. Never scale the movement controller or the clock.
const handling={
  0:[17,19,5,.74,.014], 5:[20,18,7,.52,-.009], 8:[11,16,4,.9,-.039],
 11:[15,20,5,.62,.022],13:[26,26,8,.51,-.009],15:[20,23,6,.66,.018],
 20:[13,15,4.8,.58,.025],21:[10,12,3.8,.76,-.03],25:[14,11,3.5,.68,.031],
 30:[11,13,7,.94,-.036],31:[7.5,9,3,.98,.055],33:[15,16,6,.72,-.02],
 40:[15,24,7,.84,.026],42:[24,28,9,.45,-.012],49:[19,25,8,.57,.018],
 60:[9,15,4,1,.049],61:[13,12,3.6,.82,-.019],64:[11,17,5,.87,.034],
 70:[8,10,3,.91,-.033],71:[12,15,5,.82,.022],74:[7,9,3.5,.95,.041]
}
const patterns={60:[10,.084],61:[7,.1],64:[9,.068]}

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

// Each arena has a half-plan. Rotate it for balanced starts. Long edges
// always leave an outer route. X/Z coordinates are shared by both renderers.
const layouts=[
 [],
 ['h-9,5','w2,7','c9,11','p-4,14','b12,2','b-9,13'],
 ['g-11,4','g-6,4','l1,10','l11,10','p-9,15','s7,1'],
 ['t-10,4','t10,4','w0,6','c-8,12','p9,12','b3,15'],
 ['s-11,4','s11,4','s-11,12','s11,12','l3,6','p-5,14','b-5,4'],
 ['h10,5','h-9,12','w-4,3','p3,10','p10,14','b-13,5'],
 ['w-10,3','w2,5','w10,11','l-5,11','p-12,14','p12,3'],
 ['c-9,5','c-9,13','s4,3','s4,12','l10,8','p-2,11'],
 ['g-10,2','g9,7','g4,7','w-6,11','p-1,15','s12,2'],
 ['c-12,2','c-6,7','c9,10','l-7,14','p2,6','t13,2'],
 ['h-11,5','h3,12','w4,3','s-4,6','p11,7','p-11,14'],
 ['c-13,5','c-4,9','c4,4','c12,12','p-11,13','p4,13','b10,3'],
 ['t-5,5','t5,5','t-12,12','t12,12','w0,12','b-12,4','b12,4'],
 ['s-8,4','s-2,6','s7,2','s12,6','g-8,11','c6,11','p-1,14'],
 ['h-10,10','w7,4','l7,13','p-9,3','b13,12','s-2,12'],
 ['l-9,6','l1,13','c9,5','c12,13','p-6,13','b-2,4'],
 ['t-11,6','t-4,12','t8,10','s5,4','s-13,13','p12,4','b-3,3'],
 ['h-10,6','g3,5','s10,9','p-3,13','l-10,14','b12,4'],
 ['h9,9','g-9,6','g-4,6','s-12,12','w0,14','b11,3'],
 ['l-9,4','l3,8','c-11,12','s10,3','s10,11','g-2,15','p-4,9']
]
const palette=[0xb74531,0x33677a,0xa0afad,0x905336,0xd69d4e,0xd5e4e9,0xd1ad71,0x3b6b59,0x607d92,0x934335,0xb59068,0x4a777d,0x985c2e,0x746a3c,0x65784e,0x396d81,0xb76435,0xbcccd2,0x758391,0xe8a342]
let built=0,breakables=[]
function environment(id){
 const colour=palette[id],indoor=[2,3,7,16].includes(id),winter=[5,17].includes(id)
 const steel=Re(colour),trim=Re(0x424b4c)
 for(const side of [-1,1]){
  Pd(0,side*25,side>0?$e:0,37,9.2,colour,true)
  Yr(0,side*25.58,38,1.54,9.2)
  Pd(side*18,0,-side*$e/2,51,8.54,colour,false)
  Yr(side*18.53,0,1.54,51,8.54)
  Bn(et,0,5,side*24.7,7,1.5,maps[id].toUpperCase(),'#203036','#ffefc6',side>0?'NORTH  /  01':'SOUTH  /  02',side>0?$e:0,126)
  for(const shape of layouts[id]){
   const [x,z]=shape.slice(1).split(',').map(q=>side*Number(q))
   const type=shape[0]
   if(type==='p')nn(x,z,2.2,1.38,2)
   if(type==='b'){as(x,z,colour);as(x+.92*side,z,Gr)}
   if(type==='l'||type==='c')iu(x,z,side>0?colour:0x3a5d66,type==='l'?$e/2:0)
   if(type==='s'){
    Yr(x,z,1.18,1.18,7.8)
    F(et,ze('wall'),x,3.9,z,1.18,7.8,1.18)
    for(const y of [.4,1.55,6.9])F(et,y===1.55?ze('stripe'):steel,x,y,z,1.23,.44,1.23)
   }
   if(type==='t'){
    Yr(x,z,3.5,3.5,5.85)
    Ce(et,steel,x,2.9,z,1.8,5.8,'y',28)
    for(let j=0;j<6;j++)Ce(et,j===3?Re(0xe5dab3):trim,x,.2+j*1.08,z,1.85,j===3?.52:.12,'y',28)
    for(let j=0;j<14;j++)Qs(et,trim,[x-.26,j*.39,z+1.85],[x+.26,j*.39,z+1.85],.034)
    for(let off of [-.25,.25])Ce(et,trim,x+off,2.9,z+1.85,.04,5.8)
   }
   if(type==='h'||type==='w'||type==='g'){
    const h=type==='h'?5.9:type==='w'?2.5:1.43,width=type==='h'?6:4.7,depth=type==='h'?5.2:.68
    Yr(x,z,width,depth,h)
    F(et,ze(type==='g'?'coat':type==='w'?'wall':'brick',winter?0xe2e9ef:0xffefda),x,h/2,z,width,h,depth)
    F(et,steel,x,h-.17,z,width+.08,.29,depth+.08)
    if(type==='h'){
     for(let a of [-1,1]){
      const facade=xt(et,x,0,z+depth*.5*a,a===1?0:$e)
      Sc(facade,0,colour,3.7,3.44);F(facade,ze('glass'),0,4.7,.05,5.8,.99,.08)
      for(let col=-2;col<3;col++)F(facade,trim,col,4.7,.1,.08,1,.08)
      bc(facade,0,3.95)
     }
    }
   }
  }
  for(let j=-15;j<=15;j+=3)Hs(et,ze('mark',0xeec768),side*6.2,.012,j,.12,1.3,0,-$e/2)
  if(id===7||id===11||id===19)for(const off of [-.75,.75])F(et,trim,side*6.2+off,.024,0,.10,.05,47)
  if(id===4||id===19)F(et,ze('wall'),0,7.52,side*7,35.6,.89,10.5)
  if(id===9||id===15)iyOnce(side)
  if(id===8||id===18||id===1)for(let j=-2;j<=2;j++){
    const h=12+((id+j*3+51)%9)
    F(et,ze('brick'),j*8,h/2,side*32,7.6,h,6)
    for(let y=8;y<h;y+=2)F(et,ze('glass'),j*8,y,side*28.9,6.7,1.22,.15)
  }
 }
 if(indoor){
  F(et,ze('rib',0x888a84),0,8.8,0,36,.38,51)
  for(let z=-21;z<23;z+=6){
   F(et,steel,0,8.22,z,36,.54,.31)
   for(const x of [-10,0,10]){F(et,trim,x,7.84,z,4,.24,.45);F(et,ze('_glow'),x,7.68,z,3.9,.09,.38)}
  }
 }
 if(winter)for(let j=0;j<150;j++)Hs(et,ze('mark',0xecf4fc),ct(-17,17),.018,ct(-24,24),ct(.4,1.6),ct(.3,2),0,-$e/2,ct(0,6))
 sy()
 function iyOnce(side){if(side>0)iy()}
}
function changeMap(id){
 if(id===built)return
 _n.remove(et)
 for(const m of et.children)m.geometry?.dispose()
 gu.value?.dispose();mu.label?.map?.dispose();mu.label?.dispose()
 kn=[];Id.clear();$d=0;hc.clear();Ws=[];ka=[];built=id;eu=923419+id*109
 ry();vy();if(Cn){Jy();if(id)Rp=[]}
 Xt.shadow.needsUpdate=true
}
const spot=(x,z)=>{
 if(yy(x,z,.64))return {x,z}
 for(let d=.75;d<12;d+=.65)for(let a=0;a<6.28;a+=.39){
  const q=x+Math.sin(a)*d,r=z+Math.cos(a)*d
  if(Math.abs(q)<16.5&&Math.abs(r)<23&&yy(q,r,.66))return{x:q,z:r}
 }
 return{x:0,z:20}
}
function clearProps(){
 for(const b of breakables){_n.remove(b.obj);b.obj?.children.forEach(c=>c.geometry.dispose());const i=kn.indexOf(b.wall);if(i>=0)kn.splice(i,1)}
 breakables=[]
}
function addProps(){
 clearProps()
 for(const dir of [-1,1])for(const glass of [false,true]){
  if(!glass&&[2,7,8,17].includes(built))continue
  const {x,z}=spot((glass?5:12)*dir,(glass?-10:15)*dir),obj=xt(_n)
  if(glass){
   F(obj,ze('glass'),x,1,z,1.55,1.98,.06)
   for(const d of [-.8,.8])F(obj,Re(Yt),x+d,1,z,.061,2,.1)
   for(const y of [.07,1,1.98])F(obj,Re(Yt),x,y,z,1.63,.061,.1)
  }else{
   Ce(obj,Re(0xbe432e),x,.54,z,.4,1.08,'y',24)
   for(const y of [.05,.5,1.04])Ce(obj,Re(y===.5?0xf3d99b:0x383531),x,y,z,.407,y===.5?.2:.041,'y',24)
  }
  yu(obj)
  const wall=Yr(x,z,glass?1.65:.8,glass?.1:.8,glass?2:1.08)
  wall.kind=glass?'wall0':'drum1'
  breakables.push({x,z,obj,wall,glass,broken:false})
 }
}
function removeProp(b){
 if(!b||b.broken)return
 b.broken=true;b.obj.visible=false
 const index=kn.indexOf(b.wall);if(index>=0)kn.splice(index,1)
}

// Team victory, career XP, objective totals and per-life score have different lifetimes.
const lockedClass=()=>modeIs(12,13,14,18,19)
const requirement=(p,id)=>streaks[id][0]-(has(p,9)?100:0)
function credit(p,amount,label,eligible=true){
 if(!p||!amount)return
 p.score+=amount
 p.scoreLabel=label+'   +'+amount
 p.scoreUntil=Vt+1.75
 if(!eligible||!p.hp||lockedClass())return
 p.runScore+=amount
 for(const id of p.load.streaks){
  if(p.earned.includes(id)||p.runScore<requirement(p,id))continue
  p.earned.push(id);p.tokens.push(id)
  useInfo(p,streaks[id][1]+' READY    ['+(p.load.streaks.indexOf(id)+3)+']',2.6)
  if(own(p))xn('ready',p,.7)
 }
}
function elimination(p,q,by,head,oneShot){
 const earned=by!=='support'
 if(p.hp>0&&earned){
  p.streak++;p.best=Math.max(p.streak,p.best)
  p.chain=Vt-p.lastChain<=3?p.chain+1:1;p.lastChain=Vt
 }
 const bonus=earned&&p.hp?Math.min(p.chain,4):1
 const combo=['','','DOUBLE KILL','TRIPLE KILL','QUAD KILL'][bonus]
 const labels=[combo,head?'HEADSHOT':'',oneShot?'ONE SHOT ONE KILL':''].filter(Boolean)
 credit(p,100+(head?25:0)+(oneShot?50:0)+[0,0,50,75,100][bonus],labels.join('  +  ')||(earned?'ELIMINATION':'SUPPORT KILL'),earned)
 p.victimId=q.id;p.victimUntil=Vt+2.25
 match.lastElimination={id:p.id,victim:q.id,time:Vt,team:p.team,weapon:p.kit}
 if(own(p)){
  for(const title of labels){
   const name=title.toLowerCase().replace(/^./,c=>c.toUpperCase())
   book.medals[name]=(book.medals[name]||0)+1;note('Medals')
  }
 }
}
function scoreEvent(p,q,kind){
 if(!q||!enemy(p,q)||!q.hp||q.safe>0)return
 const key=q.id+'-'+q.deaths
 if(p.tags.has(key))return
 p.tags.add(key)
 credit(p,25,kind)
}
function streakHUD(p,w,h){
 if(p.scoreUntil>Vt){
  const txt=p.scoreLabel
  const size=txt.length>40?14:17
  fe.save();fe.globalAlpha=Le((p.scoreUntil-Vt)*4)
  fe.font='bold '+size+'px Cond'
  const width=Math.min(w*.62,Math.max(144,fe.measureText(txt).width+28))
  mt((w-width)/2,h/2-102,width,27,panelInk,3)
  vt(txt,w/2,h/2-88,size,'#ffd381','center')
  fe.restore()
 }
 if(p.victimUntil>Vt&&Ke[p.victimId]){
  const q=Ke[p.victimId],x=w/2
  const y=h-78+Math.max(0,p.victimUntil-Vt-2.04)*61
  fe.save();fe.globalAlpha=Le((p.victimUntil-Vt)*5)
  drawBanner(q,x-146,y,292,59,'ELIMINATED')
  fe.restore()
 }
}

// Host owns the vote, the starting line-up and the deadline. Local matches use
// the same flow with explicitly labelled bot slots. Messages stay in this room.
let queueState=null,queueClock=0,returnClock=0,matchRoster=[],remoteCard=null,rotation=0
const extraBots=['Piper','Juno','Otter','Nash','Vale','Ash','Reed','Drift','Sol','Wren','Sky','Finch']
const cleanCard=(v,name,bot=false)=>({
 name,bot,level:integer(v?.level,1,70,1),banner:integer(v?.banner,0,banners.length-1,0),
 title:integer(v?.title,0,titles.length-1,0),emblem:integer(v?.emblem,0,29,0)
})
const myCard=()=>cleanCard({...book,level:level()},account||'Player')
function botCard(id){
 const n=(id+rotation*3)%24
 return cleanCard({level:2+n*13%64,banner:(n*7+3)%banners.length,title:n*4%titles.length,emblem:n*5%29},[...gy,...extraBots][n],true)
}
function playerIdentity(p){
 if(p.human)return own(p)?myCard():cleanCard(remoteCard,partner||'Guest')
 return matchRoster[p.id]?.bot?matchRoster[p.id]:botCard(p.id)
}
function drawBanner(q,x,y,w,h,heading){
 const c=q.identity||playerIdentity(q),idx=c.banner
 const sky='#'+palette[idx+1].toString(16).padStart(6,'0')
 fe.save()
 fe.beginPath();fe.rect(x,y,w,h);fe.clip()
 mt(x,y,w,h,sky);_c(x+w*(.49+idx*.015),y+h*(.25+idx%5*.07),h*.32,'#ffe3a9')
 if(idx%3===1){
  fe.fillStyle='#263946';fe.beginPath();fe.moveTo(x,y+h)
  for(const [u,v] of [[0,.74],[.16,.4],[.26,.64],[.47,.09],[.65,.82],[.88,.29],[1,.79],[1,1]])fe.lineTo(x+w*u,y+h*v)
  fe.fill()
 }else for(let k=0;k<20;k++){
  const z=(10+Math.abs(Math.sin((idx+1)*k*7))*33)*h/78
  mt(x+k*w/19,y+h-z,w/19+1,z,'#16272d')
  mt(x+(k+.4)*w/19,y+h-z+5,3,2,'#ffd179')
 }
 const g=fe.createLinearGradient(x,0,x+w,0)
 g.addColorStop(0,'#06141ff7');g.addColorStop(.62,'#09192396');g.addColorStop(1,'#050d13bb')
 mt(x,y,w,h,g);mt(x,y,4,h,'#ffbd56')
 vt(heading,x+14,y+14,11,'#ffd58e','left',An)
 vt(c.name,x+14,y+39,24,'white')
 vt('LVL',x+w-34,y+15,10,'#e0ebec','center',An);vt(String(c.level),x+w-34,y+39,25,'#ffd58e','center',Vr)
 fe.restore()
}
function roomStatus(text,name=''){
 const log=J('roomLog'),entry=document.createElement('div')
 if(name){const b=document.createElement('b');b.textContent=name+'  ';entry.append(b)}
 else entry.className='roomEvent'
 entry.append(document.createTextNode(text));log.append(entry)
 while(log.childElementCount>32)log.firstElementChild.remove()
 log.scrollTop=log.scrollHeight
}
function closeQueue(){
 clearInterval(queueClock);clearTimeout(returnClock);queueState=null
 J('matchQueue').hidden=true;J('roomText').value=''
}
function queueLineup(mode,together){
 const size=({10:6,11:Math.min(3,setup.size),16:1,17:2,19:1})[mode]||setup.size
 const same=roomId&&together&&![1,13,14,16,19].includes(mode)
 const count=mode===19?1:2*Math.max(size,same?2:1)
 const cards=Array.from({length:count},(_,i)=>botCard(i))
 cards[0]=myCard()
 if(roomId)cards[same?2:1]=cleanCard(remoteCard,partner)
 return cards
}
function queueTally(){
 const q=queueState
 const votes=q.maps.map(()=>0)
 for(const vote of q.votes)if([0,1,2].includes(vote))votes[vote]++
 return votes
}
function renderRoster(){
 const q=queueState
 J('lineup').innerHTML=q.roster.map((v,j)=>v?'<div class="queueCard">'+card(v.banner,v.name,(v.bot?'BOT':v.name===(account||'Player')?'YOU':'PARTY')+'   /   '+titles[v.title],v.level,v.emblem)+'</div>':'<div class="queueVacant">Finding replacement…</div>').join('')
 J('inRoom').textContent=q.roster.filter(Boolean).length+' / '+q.roster.length
}
function renderVotes(){
 const q=queueState,tally=queueTally()
 for(let i=0;i<3;i++){
  const el=J('v'+i)
  el.setAttribute('aria-pressed',String(q.votes[_i==='join'?1:0]===i))
  el.querySelector('strong').textContent=tally[i]
 }
}
function queueStateMessage(){
 const q=queueState
 if(!q||_i!=='host')return
 send({type:'room',id:q.id,mode:q.mode,maps:q.maps,roster:q.roster,votes:q.votes,left:Math.max(0,q.deadline-performance.now()),again:q.again})
}
function showQueue(q){
 clearInterval(queueClock);clearTimeout(returnClock)
 queueState=q;xi('');Uc();J('home').hidden=true;J('matchQueue').hidden=false
 J('queueMode').textContent=modes[q.mode]
 J('queueLabel').textContent=(roomId?'PARTY':'LOCAL WITH BOTS')+(q.again?'   /   NEXT MATCH':'   /   MATCH LOBBY')
 J('queueStart').hidden=_i==='join'
 J('roomLog').replaceChildren()
 J('ballot').innerHTML=q.maps.map((id,i)=>'<button id="v'+i+'" data-vote="'+i+'">'+plan(id)+'<span>'+maps[id]+'</span><strong>0</strong></button>').join('')
 renderRoster();renderVotes()
 roomStatus(roomId?'Party chat with '+partner+'. Messages stay in this lobby.':'Local chat with bots. Vote or type a map name.')
 if(q.again&&q.left)roomStatus(q.left+' left the lobby.')
 queueClock=setInterval(queueTick,100);queueTick()
}
function queueTick(){
 const q=queueState
 if(!q)return
 const remaining=Math.max(0,q.deadline-performance.now())
 J('startsIn').textContent=remaining?Math.ceil(remaining/1000)+'s':_i==='join'?'Host…':'0s'
 J('queueProgress').style.width=Le(remaining/q.duration)*100+'%'
 if(_i==='join')return
 const elapsed=q.duration-remaining
 if(q.replacement&&elapsed>1500){
  q.roster[q.replacement.slot]=q.replacement.person
  roomStatus(q.replacement.person.name+' joined.','BOT');q.replacement=null
  renderRoster();queueStateMessage()
 }
 const players=q.roster.filter(c=>c?.bot)
 // Bot ballots are balanced. A real player's vote always breaks their tie.
 if(players.length>=3&&q.nextBot<3&&elapsed>1000+q.nextBot*1100){
  q.votes[2+q.nextBot]=q.nextBot;q.nextBot++
  renderVotes();queueStateMessage()
 }
 if(!remaining)startVoted()
}
function enterQueue(again=false){
 if(_i==='join'||looking||queueState)return
 if(_i&&book.mode===19)return us('Leave the party to run solo trials.')
 if(Je==='end')Tu(false)
 if(Je!=='menu')return
 refresh();const selected=book.map,duration=again?12000:7000
 const previous=matchRoster
 const roster=queueLineup(book.mode,setup.together)
 let replacement=null,left=''
 if(again){
  const slot=roster.findLastIndex(c=>c?.bot)
  if(slot>0){
   rotation++
   for(let j=1;j<roster.length;j++)if(previous.length===roster.length&&roster[j].bot&&previous[j]?.bot)roster[j]=previous[j]
   let person=botCard(slot)
   for(let j=0;j<24&&roster.some(c=>c.name===person.name);j++)person=botCard(slot+j+1)
   left=roster[slot].name;replacement={slot,person};roster[slot]=null
  }
 }
 const shift=1+rotation%8
 const options=[selected,(selected+shift)%20,(selected+shift+9)%20]
 const q={id:Date.now(),roster,mode:book.mode,maps:options,votes:[-1,-1],duration,deadline:performance.now()+duration,again,nextBot:0,left,replacement}
 showQueue(q);queueStateMessage()
}
function vote(i){
 if(!queueState||![0,1,2].includes(i))return
 queueState.votes[_i==='join'?1:0]=i;renderVotes()
 if(_i==='join')send({type:'vote',id:queueState.id,value:i})
 else queueStateMessage()
}
function startVoted(){
 const q=queueState
 if(!q||_i==='join')return
 if(q.replacement)q.roster[q.replacement.slot]=q.replacement.person
 const tally=queueTally(),chosen=q.maps[tally.indexOf(Math.max(...tally))]
 matchRoster=q.roster;queueStateMessage();closeQueue();launch(chosen)
}
function backToMenu(){
 if(!queueState)return
 if(_i==='host')send({type:'cancel',id:queueState.id})
 if(_i==='join'){send({type:'leave'});disconnect()}
 closeQueue();J('home').hidden=false;refresh()
}
function returnToRoom(){
 if(Je!=='end')return
 clearTimeout(returnClock)
 if(_i==='join'){Tu(false);return}
 enterQueue(true)
}
function endTimer(){
 clearTimeout(returnClock)
 if(_i!=='join')returnClock=setTimeout(returnToRoom,5200)
}
function lobbyMessage(m){
 if(m.type==='room'&&_i==='join'){
  if(!Number.isSafeInteger(m.id)||!Array.isArray(m.roster)||m.roster.length>12||m.roster.length<2||
    !Array.isArray(m.maps)||m.maps.length!==3||!m.maps.every(i=>Number.isInteger(i)&&i>=0&&i<20)||
    !Array.isArray(m.votes)||m.votes.length>5||!Number.isInteger(m.mode)||m.mode<0||m.mode>=19||!Number.isFinite(m.left))return
  const roster=m.roster.map((c,i)=>c?cleanCard(c,c.bot?String(c.name).replace(/[^a-z0-9]/gi,'').slice(0,16):i===0?partner:account,!!c.bot):null)
  const votes=m.votes.map(n=>integer(n,-1,2,-1))
  if(queueState?.id!==m.id){
   if(Je==='end')Tu(false)
   if(Je!=='menu')return
   showQueue({id:m.id,mode:m.mode,maps:m.maps,roster,votes,duration:m.again?12000:7000,deadline:performance.now()+Le(m.left,0,12000),again:m.again})
  }else{
   queueState.votes=votes;queueState.roster=roster;renderVotes();renderRoster()
  }
  matchRoster=roster
  return
 }
 if(!queueState||queueState.id!==m.id)return
 if(m.type==='chat'&&typeof m.text==='string')roomStatus(m.text.slice(0,120),partner)
 if(m.type==='cancel'&&_i==='join'){closeQueue();J('home').hidden=false;refresh()}
 if(m.type==='vote'&&_i==='host'&&[0,1,2].includes(m.value)){
  queueState.votes[1]=m.value;renderVotes();queueStateMessage()
 }
}
function mountLobby(){
 J('queueStart').onclick=startVoted;J('queueBack').onclick=backToMenu
 J('ballot').onclick=e=>{const b=e.target.closest('[data-vote]');if(b)vote(+b.dataset.vote)}
 J('roomSend').onsubmit=e=>{
  e.preventDefault()
  const text=J('roomText').value.trim().slice(0,120),q=queueState
  if(!text||!q)return
  J('roomText').value='';roomStatus(text,account||'Player')
  if(roomId){send({type:'chat',id:q.id,text});return}
  const pick=q.maps.findIndex(i=>text.toLowerCase().includes(maps[i].toLowerCase()))
  if(pick>=0)vote(pick)
  const bot=q.roster.find(c=>c?.bot)
  if(bot)setTimeout(()=>{
   if(queueState!==q)return
   roomStatus(pick>=0?'Vote in for '+maps[q.maps[pick]]+'.':/^(gg|wp)\b/i.test(text)?'Good game.':'Ready for '+modes[q.mode]+'.','BOT · '+bot.name)
  },500)
 }
 document.addEventListener('keydown',e=>{
  if(!queueState)return
  if(e.key==='Escape'){e.preventDefault();backToMenu()}
  e.stopImmediatePropagation()
 },true)
}

// Match rules run at the original fixed tick. Keep participant ids stable for replays and network snapshots.
let match, replaying=false, historyFrames=[], replay=null
const modeIs=(...ids)=>ids.includes(match?.mode)
const individual=()=>modeIs(1,13,14)
const enemy=(p,q)=>p!==q&&(individual()||p.team!==q.team)
const own=p=>p===rt[0]
const living=()=>Ke.filter(p=>p.hp>0)
const coords=p=>({x:p.x,z:p.z})
function tell(p,text,time=1.6){p.badge=text;p.badgeTime=time}
function announce(text){
 match.text=text;match.until=Vt+2.5
 if(book.announce&&window.speechSynthesis){const voice=new SpeechSynthesisUtterance(text);speechSynthesis.cancel();speechSynthesis.speak(voice)}
}
function mark(p,name){
 if(own(p)){note('Medals');book.medals[name]=(book.medals[name]||0)+1}
 tell(p,name.toUpperCase())
}
function start(){
 clearFloor();clearProps()
 const map=integer(Ie.map,0,19,book.map),mode=integer(Ie.rule,0,19,book.mode)
 changeMap(map);addProps()
 match={map,mode,round:1,attack:0,roundEnd:0,double:[false,false],drops:[],areas:[],fx:[],zones:[],flags:[],bomb:null,caseId:-1,
  serial:0,calls:[],next:1,until:0,text:'',end:integer(Ie.minutes,1,10,5)*60,force:null,champ:null,
  nuke:null,gate:0,rotation:0,nextRotate:30,gunOrder:[0,15,25,42,13,60,33,5,49,30]}
 if(modeIs(2)){match.end=90;Ie.target=3}
 if(modeIs(7))match.attack=0
 if(modeIs(6))Ie.target=3
 if(modeIs(8))Ie.target=1
 if(modeIs(7))Ie.target=2
 if(modeIs(13))Ie.target=10
 if(modeIs(10))Ie.size=6
 if(modeIs(11))Ie.size=Math.min(3,Ie.size)
 if(modeIs(16,19))Ie.size=1
 if(modeIs(17))Ie.size=2
 if(individual()||modeIs(16,19))Ie.together=false
 if(modeIs(19)){match.end=90;Ie.target=10}
 if(modeIs(18))match.end=100
 er=match.end;replay=null;historyFrames=[]
 J('stageName').textContent=maps[map]+'  /  '+modes[mode]
}
function makeZone(x,z,label){return {...spot(x,z),label,owner:-1,team:-1,fill:0,dead:false}}
function ready(){
 if(modeIs(19))while(Ke.length>1){const q=Ke.pop();_n.remove(q.model.base);q.model.flash.material.dispose()}
 if(modeIs(12))for(const p of Ke){p.team=+(p.id===1);role(p)}
 if(modeIs(18))for(const p of Ke)role(p)
 if(modeIs(2,7))match.zones=[makeZone(-10,-6,'A'),makeZone(10,-7,'B')]
 if(modeIs(3,10))match.zones=[makeZone(-8,13,'A'),makeZone(0,0,'B'),makeZone(8,-13,'C')]
 if(modeIs(4,5,15))match.zones=[makeZone(0,0,modeIs(4)?'HQ':'HILL')]
 if(modeIs(6,8))match.zones=[makeZone(0,19,'TIDE'),makeZone(0,-19,'EMBER')]
 if(modeIs(6))match.flags=match.zones.map((z,i)=>({...coords(z),carrier:-1,team:i}))
 if(modeIs(8))match.casePos=spot(0,0)
 if(modeIs(19))match.zones=[[9,14],[-9,8],[-14,0],[6,-6],[13,-16],[0,-21],[-13,-12],[0,0],[9,10],[0,19]].map(([x,z],i)=>makeZone(x,z,String(i+1)))
}
function role(p){
 p.meleeOnly=modeIs(12)&&p.team===1
 if(modeIs(12)&&p.team!==p.modelTeam){
  _n.remove(p.model.base);p.model.flash.material.dispose()
  p.model=ip(p.team);p.modelTeam=p.team
 }
 p.prop=modeIs(18)&&p.team===1
 if(p.prop&&!p.box){
  const box=p.box=xt(p.model.base)
  F(box,ze('boards'),0,.63,0,1.17,1.26,1.17)
  for(const h of [.1,1.14])F(box,ze('grain'),0,h,0,1.23,.15,1.23)
  for(const d of [-1,1])for(const f of [-1,1])F(box,ze('grain'),.53*d,.62,.53*f,.16,1.25,.16)
  yu(box);p.model.hip.visible=false
 }
}
function capacity(p,id=p.kit){
 if(modeIs(14))return 1
 const extended=(id===p.slots[1]?p.load.parts[2]===5:p.load.parts.slice(0,2).includes(5))
 return catalog[id].mag+(extended?Math.ceil(catalog[id].mag*.3):0)
}
function equip(p,cl){
 p.load=cleanClass(cl)
 p.slots=[p.load.primary,p.load.secondary];p.slot=0
 if(modeIs(13))p.slots=[match.gunOrder[Math.min(9,p.kills)]]
 if(modeIs(14))p.slots=[40]
 p.kit=p.slots[0];p.gear=modeIs(12,13,14,18,19)?[0,0]:[1,1]
 for(const id of p.slots)p.ammo[id]=modeIs(14)?1:capacity(p,id)
 if(own(p))for(const id of p.slots)sheet(id)
 p.maxHp=100;p.reload=0;p.swap=0
}
function spawn(p,initial){
 const home=yy(p.x,p.z,.325)?coords(p):spot(p.x,p.z)
 Object.assign(p,home)
 if(p.beacon&&!initial){Object.assign(p,p.beacon);p.beacon=null}
 const bot=baseClass(p.id%10)
 bot.primary=[0,15,30,8,13,5,15,31,0,21,0,11][p.id]
 bot.perks=[3,p.id%3?9:25,p.id%2?22:20]
 bot.streaks=p.id%4<2?[0,5,7]:[0,2,12]
 bot.gear=[p.id%2,p.id%3===0?2:1]
 const remote=p.human&&!own(p)
 p.identity=playerIdentity(p)
 p.name=p.identity.name
 p.score??=0;p.runScore=0;p.scoreLabel='';p.scoreUntil=0;p.victimUntil=0;p.victimId=-1
 p.chain=0;p.lastChain=-10;p.tags=new Set()
 p.botCall=Vt+1.2;p.botThrow=Vt+5+p.id%5
 equip(p,p.human?(remote?remoteKit:current()):bot)
 p.mastered=own(p)?book.pro.map((v,i)=>v>=50?i:-1):[]
 p.points??=0;p.assists??=0;p.travel??=0;p.lastKill??=-10;p.tokens??=[]
 Object.assign(p,{hp:p.maxHp,earned:[],slide:0,slideAfter:0,blind:0,slow:0,tagged:0,hack:0,holding:0,action:"",use:false,down:0,fireLatch:false,pendingFire:0,nextKit:-1,utilityUntil:0,utilityText:"",resisted:0,contributors:{},toolDelay:0,queuedTool:null,slashAt:-1,castAt:-1,castEnd:-1,castId:0,meleeOnly:false,prop:false})
 if(modeIs(12,18))role(p)
 if(own(p))replay=null
}
function leave(){
 closeQueue()
 clearFloor();clearProps();changeMap(0);historyFrames=[];replay=null;match=null
 if(window.speechSynthesis)speechSynthesis.cancel()
 if(!Cn){vc.value=It.coat;qd.value=0;mu._cloth.color.set(0xffffff)}
}
function goal(p){
 const m=match,z=m.zones
 if(modeIs(2,7)){
  if(m.bomb)return z[m.bomb.zone]
  const open=z.filter(t=>!t.dead)
  return open[p.id%open.length]
 }
 if(modeIs(3,10))return z.filter(t=>t.owner!==p.team).sort((a,b)=>Dt(p,a)-Dt(p,b))[p.id%2]||z[p.id%3]
 if(modeIs(4,5,15))return z[0]
 if(modeIs(6)){
  const ours=m.flags[p.team],theirs=m.flags[1-p.team]
  return theirs.carrier===p.id?z[p.team]:ours.carrier>=0&&p.id%3?Ke[ours.carrier]:Ke[theirs.carrier]||theirs
 }
 if(modeIs(8))return m.bomb?z[m.bomb.zone]:m.caseId===p.id?z[1-p.team]:Ke[m.caseId]||m.casePos
 if(modeIs(9,11))return m.drops.filter(t=>t.tag).sort((a,b)=>Dt(p,a)-Dt(p,b))[0]
 if(p.prop)return spot(Math.sin(p.id+Math.floor(Vt/6))*14,Math.cos(p.id+Math.floor(Vt/6))*18)
}
const canRespawn=p=>!modeIs(2,18)&&(!modeIs(14)||p.deaths<3)
function scores(p,amount=1){an[p.team]+=amount;p.points+=amount}
function roundWin(team,decisive=false){
 if(match.roundEnd)return
 an[team]++
 if(an[team]>=3)match.force=team
 if(decisive&&finishReplay(team,an[team]>=3))return
 if(match.force!==null)return
 match.roundEnd=Vt+2.25
 announce(ja[team]+' takes round '+match.round)
}
function resetRound(){
 const m=match
 m.round++;m.attack=1-m.attack;m.roundEnd=0;m.end=Vt+90;m.bomb=null;m.areas=[];m.drops=[];m.fx=[];m.nuke=null
 m.calls=[];m.lastElimination=null;replay=null
 for(const p of Ke){p.streak=0;p.tokens=[];p.beacon=null;cp(p,true)}
 clearProps();addProps();zn=2.4;er=90;historyFrames=[];qs=[]
}
function objectiveStep(dt){
 const m=match,alive=living(),z=m.zones,tick=Vt>=m.next
 if(m.nuke){if(Vt>=m.nuke.time){m.force=m.nuke.team;m.champ=m.nuke.by}return}
 if(tick)m.next=Vt+1
 if(modeIs(3,4,5,10,15)){
  if(modeIs(4,5)&&Vt>=m.nextRotate){
   const places=[[0,0],[-10,9],[10,-8],[-10,-11],[11,11]]
   const go=places[++m.rotation%5]
   m.zones=[makeZone(...go,z[0].label)];m.nextRotate+=30;announce('Objective moved');return
  }
  for(const site of z){
   const near=alive.filter(p=>Dt(site,p)<3.2)
   if(!near.length){if(modeIs(5,15))site.owner=-1}
   else if(near.every(p=>p.team===near[0].team)){
    const team=near[0].team
    if(site.team!==team){site.team=team;site.fill=0}
    site.fill=Math.min(1,site.fill+dt*(modeIs(5,15)?3:.44)*Math.sqrt(near.length))
    if(site.fill===1&&site.owner!==team){
     site.owner=team
     for(const p of near){p.points++;credit(p,125,'CAPTURE');if(own(p))note('Captures')}
     announce(ja[team]+' captured '+site.label)
    }
    if(tick&&site.owner===team)for(const p of near){
     p.points++;if((p.holdBonusAt||0)<=Vt){credit(p,15,'HOLD');p.holdBonusAt=Vt+2.95}
    }
   }else continue
   if(tick&&site.owner>=0)an[site.owner]++
  }
 }
 if(modeIs(6))for(const flag of m.flags){
  const carrier=Ke[flag.carrier]
  if(carrier){
   Object.assign(flag,coords(carrier))
   if(!carrier.hp)flag.carrier=-1
   else if(Dt(carrier,z[carrier.team])<2.4&&Dt(m.flags[carrier.team],z[carrier.team])<1){
    scores(carrier);credit(carrier,150,'FLAG CAPTURE');if(own(carrier))note('Captures');flag.carrier=-1;Object.assign(flag,coords(z[flag.team]));announce(carrier.name+' scored')
   }
  }else for(const p of alive)if(Dt(p,flag)<1.7){
   if(p.team===flag.team){
    if(Dt(flag,z[flag.team])>.25)credit(p,50,'FLAG RETURN')
    Object.assign(flag,coords(z[flag.team]))
   }
   else{flag.carrier=p.id;announce(p.name+' took the flag');break}
  }
 }
 if(modeIs(8)&&!m.bomb){
  let p=Ke[m.caseId]
  if(p&&!p.hp){m.casePos=coords(p);m.caseId=-1}
  if(m.caseId<0)m.caseId=alive.find(q=>Dt(q,m.casePos)<1.7)?.id??-1
 }
 if(modeIs(2,7,8)){
  for(const p of alive){
   const index=z.findIndex((site,i)=>!site.dead&&Dt(site,p)<2.65&&(m.bomb?m.bomb.team!==p.team&&m.bomb.zone===i:modeIs(8)?m.caseId===p.id&&i!==p.team:p.team===m.attack))
   p.action=index<0?'':m.bomb?'DISARM':'PLANT'
   if(index<0||p.human&&!p.use){p.holding=0;continue}
   p.holding+=dt/(m.bomb?3:2)
   if(p.holding>=1){
    p.points+=2;p.holding=0
    credit(p,m.bomb?150:100,m.bomb?'DISARM':'PLANT')
    if(m.bomb){
     m.bomb=null;announce('Site disarmed')
     if(modeIs(2))return roundWin(p.team)
     if(modeIs(8)){m.caseId=-1;m.casePos=spot(0,0)}
    }else{
     m.bomb={zone:index,team:p.team,time:Vt+25,by:p.id}
     announce('Site '+z[index].label+' armed')
    }
    for(const q of Ke)q.holding=0
    break
   }
  }
  if(m.bomb&&Vt>=m.bomb.time){
   const b=m.bomb;m.bomb=null
   z[b.zone].dead=true;visual(z[b.zone],5)
   credit(Ke[b.by],100,'SITE SECURED')
   if(modeIs(2))return roundWin(b.team)
   scores(Ke[b.by]);announce('Site secured')
  }
  if(modeIs(2)){
   const a=m.attack
   if(!alive.some(p=>p.team===1-a))return roundWin(a,true)
   if(!m.bomb&&(!alive.some(p=>p.team===a)||er<=0))return roundWin(1-a,!alive.some(p=>p.team===a))
  }
  if(!m.bomb&&er<=0&&modeIs(7))m.force=an[0]===2?0:1
 }
 if(modeIs(12,18)){
  const hunted=modeIs(12)?0:1
  if(!Ke.some(q=>q.team===hunted&&(q.hp>0||modeIs(12))))m.force=1-hunted
  else if(er<=0)m.force=hunted
  an[0]=Ke.filter(q=>q.team===0&&(q.hp>0||modeIs(12))).length;an[1]=Ke.filter(q=>q.team===1&&(q.hp>0||modeIs(12))).length
 }
 if(modeIs(19)){
  if(Dt(Ke[0],m.zones[m.gate])<2){
   m.gate++;scores(Ke[0]);xn('score',Ke[0])
   if(m.gate===z.length)m.force=0
  }else if(er<=0)m.force=1
 }
}
function step(dt){
 const m=match; if(advanceFinale())return true
 er=Math.max(0,m.end-Vt)
 if(m.roundEnd){
  if(Vt>=m.roundEnd)resetRound()
  return true
 }
 recordFrame();processEffects(dt);objectiveStep(dt)
 if(m.finale)return true
 if(m.nuke&&Vt>=m.nuke.time){m.force=m.nuke.team;m.champ=m.nuke.by}
 if(m.force!==null){
  if(modeIs(12,18)&&finishReplay(m.force,true))return true
  yp();return true
 }
 return !!m.roundEnd
}
function finished(){
 const m=match
 if(m.finale||m.nuke||m.roundEnd)return false
 if(individual()){
  const rank=Ke.slice().sort((a,b)=>b.kills-a.kills||a.deaths-b.deaths)
  const left=modeIs(14)?Ke.filter(q=>q.deaths<3):[]
  if(modeIs(14)&&left.length<=1||!modeIs(14)&&rank[0].kills>=Ie.target||er<=0){
   m.champ=left.length===1?left[0].id:rank[0].kills===rank[1].kills&&rank[0].deaths===rank[1].deaths?-1:rank[0].id
   return !(m.champ>=0&&er>0&&finishReplay(Ke[m.champ].team,true))
  }
  return false
 }
 if(modeIs(2,12,18,19))return false
 if(modeIs(0,16,17)&&an.some(score=>score>=Ie.target)&&finishReplay(winner(),true))return false
 return (!m.bomb&&er<=0)||an.some(score=>score>=Ie.target)
}
function winner(){
 if(individual())return match.champ<0?-1:match.champ===rt[0].id?rt[0].team:1-rt[0].team
 return match.force??(an[0]===an[1]?-1:an[0]>an[1]?0:1)
}
function displayScore(p,v){
 return individual()?(v===0?p.kills:Math.max(0,...Ke.filter(q=>q!==p).map(q=>q.kills))):an[v]
}
function limit(){
 if(modeIs(12,18))return 'SURVIVAL'
 if(modeIs(19))return match.gate+' / 10'
 if(modeIs(14))return '3 LIVES'
 return 'FIRST TO '+Ie.target
}

function commands(p,i){
 const edge=(code,touch)=>{const v=Ba(code)||ls[touch];if(v)ls[touch]=false;return !!v}
 i.use=!!(kt('KeyE')||ls.use);i.pickup=edge('KeyE','pick');i.knife=edge('KeyV','knife')
 i.lethal=edge('KeyG','lethal');i.tactical=edge('KeyX','tactical')
 i.call0=edge('Digit3','call0');i.call1=edge('Digit4','call1');i.call2=edge('Digit5','call2')
 i.bonus=edge('KeyT','bonus');i.hop=book.autoHop
}
function moving(p,input,dt,speed){
 if(p.ground&&input.crouch&&p.sprint>.62&&Vt>p.slideAfter){
  p.slide=.54;p.slideAfter=Vt+1.2
  if(own(p))note('Slides')
 }
 if(input.jump&&p.ground&&input.hop)p.jumpLatch=false
 if(input.jump&&p.ground&&!p.jumpLatch){p.slide=0;if(own(p))note('Jumps')}
 if(p.slide>0){
  input.z=Math.max(.7,input.z)
  speed=3.5+p.slide*11
  p.slide=Math.max(0,p.slide-dt)
 }
 if(part(p,8)&&input.aim)speed*=1.13
 if(p.meleeOnly)speed*=1.22
 else if(!p.prop&&!modeIs(19))speed*=catalog[p.kit].mobility*(has(p,25)?1.045:1)
 return p.down?1:Vt<p.slow?speed*.52:speed
}
const spreadScale=p=>(part(p,7)?.88:1)*(part(p,10)?.94:1)
const zoomFov=p=>catalog[p.kit].fov*(part(p,3)?.65:part(p,11)?.78:part(p,2)?.93:1)
// A short input buffer keeps a click made while coming out of sprint.
// The original automatic cycle still runs on the fixed simulation tick.
function trigger(p,input){
 const gun=catalog[p.kit],fresh=input.fire&&!p.fireLatch
 p.fireLatch=!!input.fire
 if(p.swap||p.reload||p.ammo[p.kit]<=0||p.meleeOnly||p.prop||modeIs(19)){
  p.burst=0;p.pendingFire=0;return false
 }
 if(fresh)p.pendingFire=Vt+.12
 if(p.cool>0||p.sprint>=.65)return false
 const sustained=gun.cycle==='Auto'||!p.human
 if(!p.burst&&!(sustained&&input.fire)&&!(p.pendingFire>Vt))return false
 if(gun.pause&&!p.burst)p.burst=Math.min(3,p.ammo[p.kit])
 if(p.burst)p.burst--
 p.pendingFire=0
 return true
}
const activeSupport=(p,id,hostile=false)=>match.areas.some(a=>a.robot&&a.id===id&&a.hp>0&&a.until>Vt&&enemy(p,Ke[a.by])===hostile)
const blockedRadar=p=>p.hack>Vt||activeSupport(p,2,true)
const aware=(p,q)=>has(p,20)&&q.move>.15&&Dt(p,q)<10
const scanned=(p,q)=>activeSupport(p,0)||q.tagged>Vt||aware(p,q)
function radar(p,q){
 if(blockedRadar(p)||q.safe>0)return false
 return scanned(p,q)||(!part(q,9)&&Vt-q.lastFire<=1.02)
}
function decoyBlips(p,scale){
 for(const a of match.areas)if(a.kind==='decoy'&&enemy(p,Ke[a.by])&&a.until>Vt&&(Vt-a.start)%1.12<.84){
  _c((a.x-p.x)*scale,(a.z-p.z)*scale,4.31,'#ff463e')
 }
}
function useInfo(p,text,time=1.65){
 p.utilityUntil=Vt+time;p.utilityText=text
}
function radio(p,id,down=false){
 match.calls.unshift({by:p.id,id,down,time:Vt})
 match.calls.length=Math.min(4,match.calls.length)
 if(book.announce&&window.speechSynthesis){
  const side=own(p)?'Your':enemy(rt[0],p)?'Enemy':'Friendly'
  speechSynthesis.speak(new SpeechSynthesisUtterance(side+' '+streaks[id][1]+(down?' destroyed':' called in')))
 }
}
function drop(obj){
 match.drops.push({uid:++match.serial,born:Vt,turn:((match.serial*2.39)%ps),y:0,...obj,expire:Vt+23})
 if(match.drops.length>60)match.drops.shift()
}
function equipDrop(p,d){
 if(d.crate){
  if(enemy(p,Ke[d.by])||!streaks[d.reward])return
  p.tokens.push(d.reward)
  const slot=p.load.streaks.indexOf(d.reward)
  useInfo(p,streaks[d.reward][1]+' READY   ['+(slot<0?keyName('T'):slot+3)+']',3)
  tell(p,'CARE PACKAGE CLAIMED');d.expire=0
 }else{
  if(!catalog[d.kit]||modeIs(12,13,14,18,19))return
  if(p.slots.includes(d.kit)){
   p.ammo[d.kit]=capacity(p,d.kit)
   if(p.kit===d.kit)p.reload=0
   tell(p,catalog[d.kit].name+'   AMMO FULL');d.expire=0
  }else{
   const slot=slotFor(d.kit),old={kit:p.slots[slot],ammo:p.ammo[p.slots[slot]]}
   p.slot=slot;p.burst=p.pendingFire=0
   p.slots[p.slot]=p.kit=d.kit
   p.ammo[p.kit]=Le(d.ammo??capacity(p),0,capacity(p))
   p.reload=0;p.inspect=0;p.swap=.32
   if(own(p))sheet(p.kit)
   Object.assign(d,old,{turn:(d.turn||0)+.45,expire:Vt+23})
   tell(p,catalog[p.kit].name+'   EQUIPPED')
  }
 }
 xn('swap',p)
 if(own(p))note('Pickups')
}
function clearPath(p,d){
 return Math.abs(p.y-(d.y||0))<1.9&&qr(ki(p),Lt(d.x,(d.y||0)+.26,d.z))
}
function nearest(p){
 let best,score=Infinity
 for(const d of match.drops){
  if(d.tag||d.expire<=Vt||Dt(p,d)>2.8)continue
  if(d.crate?enemy(p,Ke[d.by]):!catalog[d.kit]||modeIs(12,13,14,18,19))continue
  const angle=Math.abs(mi(Math.atan2(d.x-p.x,p.z-d.z)-p.yaw))
  const k=Dt(p,d)+angle*.46+(p.slots.includes(d.kit)?1:0)-(d.crate?.8:0)
  if(k<score&&clearPath(p,d)){best=d;score=k}
 }
 return best
}
function damage(p,q,amount,head=false,by='hit'){
 if(!q||!p||!enemy(p,q)||q.hp<=0||q.safe>0||match.roundEnd)return
 if((by==='area'||by==='launcher')&&has(q,22)){amount*=.65;q.resisted=Vt+1.25}
 const oneShot=q.hp>=q.maxHp&&(by==='hit'||by==='launcher')&&amount>=q.hp
 q.hp=Math.max(0,q.hp-amount)
 q.hurt=.38;q.flinch=1;q.hurtAngle=Math.atan2(p.x-q.x,q.z-p.z);q.lastHit=Vt
 q.brain.alert=p;q.brain.seen=Vt;q.brain.look=0;q.contributors[p.id]=Vt
 p.hit=.166;p.hitType=head?2:1
 if(by==='hit')p.hits++
 if(q.hp>0)return
 const prev=q.streak
 q.respawn=_y;q.streak=0;q.runScore=0;q.chain=0;q.deaths++;q.killer=p.name;q.flash=0
 if(!modeIs(12,13,14,18,19))drop({...coords(q),y:wy(q),kit:q.kit,ammo:q.ammo[q.kit]})
 if(modeIs(9,11))drop({...coords(q),tag:true,team:q.team})
 if(modeIs(0,16,17))an[p.team]++
 p.kills++;p.hitType=3;p.headshots+=head?1:0
 elimination(p,q,by,head,oneShot)
 if(own(p)){
  if(by==='hit'||by==='launcher')note('gun'+p.kit)
  if(by==='knife')note('Knife')
 }
 for(const id of Object.keys(q.contributors))if(+id!==p.id&&Vt-q.contributors[id]<6){
  const a=Ke[id];a.assists++;credit(a,40,'ASSIST')
 }
 if(by==='knife')mark(p,'Close call')
 else if(prev>=5)mark(p,'Shutdown')
 else if(p.streak&&p.streak%5===0)mark(p,'On a roll')
 else if(!qs.length)mark(p,'First blood')
 p.lastKill=Vt
 qs.unshift({a:p.id,b:q.id,k:p.kit,h:head,t:Vt,by});qs.length=Math.min(qs.length,4)
 if(own(q))beginReplay(p)
 if(modeIs(12)&&q.team===0){q.team=1;role(q)}
 if(modeIs(13)){p.slots[0]=p.kit=match.gunOrder[Math.min(9,p.kills)];p.ammo[p.kit]=catalog[p.kit].mag;p.reload=0;p.swap=.28}
 if(modeIs(14))p.ammo[p.kit]=1
}
function visual(q,r=3){match.fx.push({...coords(q),y:q.y??.75,r,time:Vt});if(rt[0]&&Dt(rt[0],q)<12)xn('impact',rt[0],.85)}
function burst(p,q,r,strength,by='area'){
 visual(q,r)
 for(const t of Ke)if(enemy(p,t)&&t.hp>0){
  const dy=Le(q.y||0,t.y,Jn(t))-(q.y||0),dist=Math.hypot(Dt(q,t),dy)
  if(dist<r)damage(p,t,strength*(1-.64*dist/r),false,by)
 }
}
function impact(p,origin,dir,hit,target,head){
 const gun=catalog[p.kit]
 const unit=intercept(p,origin,dir,hit)
 if(unit){
  hit.copy(unit.point)
  hurtSupport(p,unit.obj,gun.dmg*(gun.splash?1.8:1))
  if(gun.splash)burst(p,hit,gun.splash,gun.dmg,'launcher')
  return true
 }
 const prop=breakables.find(b=>!b.broken&&Math.abs(hit.x-b.x)<=b.wall.w/2+.01&&Math.abs(hit.z-b.z)<=b.wall.d/2+.01&&hit.y<=b.wall.h+.01)
 if(gun.splash){
  if(prop)removeProp(prop)
  if(target)p.hits++
  burst(p,hit,gun.splash,gun.dmg*rangeScale(gun,origin.distanceTo(hit)),'launcher')
  return
 }
 if(!target&&prop){
  removeProp(prop);visual(hit,1.2)
  if(prop.glass){
   const cap=lp(origin,dir,78)
   let best=cap
   for(const t of Ke)if(t.hp>0&&enemy(p,t)){
    const d=Fd(origin,dir,t.x,t.y,t.z,.3,1.73,.29)
    if(d<best){target=t;best=d}
   }
   if(target)damage(p,target,catalog[p.kit].dmg*.55)
  }else burst(p,prop,5,132)
  return
 }
 if(target)damage(p,target,(modeIs(14)?175:gun.dmg*rangeScale(gun,Dt(p,target)))*(head?1.93:1),head)
}
function rangeScale(gun,dist){
 const factor=Math.max(0,dist-gun.range)/gun.range
 return gun.type===6?Le(1.18-.92*factor,.26,1.18):Le(1-.47*factor,.53,1)
}
function aimAt(p,length=14){
 const eye=ki(p),dir=Xd(p.yaw,Math.min(p.pitch,.4))
 const pos=eye.addScaledVector(dir,Math.max(0,lp(eye,dir,length)-.3))
 const q=spot(Le(pos.x,-16.9,16.9),Le(pos.z,-23.9,23.9))
 if(qr(ki(p),Lt(q.x,.22,q.z))&&Dt(q,p)<=length+.1)return q
 // A short throw near cover must stay on the near side of the wall.
 for(let d=Math.min(length,Dt(p,pos));d>.4;d-=.35){
  const x=p.x+Math.sin(p.yaw)*d,z=p.z-Math.cos(p.yaw)*d
  if(yy(x,z,.12)&&qr(ki(p),Lt(x,.22,z)))return {x,z}
 }
 return coords(p)
}
function area(p,q,kind,duration,radius,strength=0,extra={}){
 match.areas.push({...coords(q),kind,by:p.id,start:Vt,until:Vt+duration,r:radius,power:strength,next:Vt,...extra})
}
function throwItem(p,slot){
 const id=p.load.gear[slot]+slot*10
 const detonate=match.areas.find(a=>a.kind==='remote'&&a.by===p.id)
 if(id===4&&detonate&&detonate.until>Vt){burst(p,detonate,4.2,125);detonate.until=0;useInfo(p,'C4  /  DETONATED');return}
 if(modeIs(12,13,14,18,19)||p.meleeOnly){tell(p,'EQUIPMENT DISABLED IN THIS MODE');return}
 if(p.toolDelay>Vt){
  if(p.gear[slot]){p.queuedTool=slot;useInfo(p,items[slot][id%10]+'  /  QUEUED',.55)}
  else tell(p,'EQUIPMENT RECOVERING',.6)
  return
 }
 if(!p.gear[slot]){tell(p,items[slot][id%10].toUpperCase()+'   EMPTY',.8);return}
 const delay=.185
 p.gear[slot]--;p.toolDelay=Vt+.46
 p.castAt=Vt;p.castEnd=Vt+delay*2.48;p.castId=id
 p.inspect=0;p.swap=Math.max(p.swap,.24)
 useInfo(p,items[slot][id%10]+'  /  THROWN')
 if(own(p))note('Equipment')
 xn('swap',p,.65)
 if(id===2){
  const from=ki(p),dir=Xd(p.yaw,p.pitch),dist=Math.max(.001,lp(from,dir,23)-.02)
  const end=from.clone().addScaledVector(dir,dist)
  area(p,end,'throw',delay+.135+.325*dist/23,0,2,{start:Vt+delay,y:end.y,from:{...coords(from),y:from.y},launch:p.yaw})
  return
 }
 const q=landPoint(p,id)
 const flight=[.94,.62,.25,.28,.4,.3,.43,.32,.4,.64,.52,.43,.42,.27,.42,.38,.28,.23,.20,.36][id]
 area(p,q,'throw',delay+flight,1,id,{start:Vt+delay,from:{...coords(p),y:Jn(p)},launch:p.yaw})
}
function land(p,a){
 const id=a.power
 if(id===2)return
 const label=items[+(id>=10)][id%10]
 useInfo(p,label+'  /  '+([4,5,8].includes(id)?'ARMED':[0,1,2,3,9,10,11,14].includes(id)?'IMPACT':'ACTIVE'))
 if(id===17){p.beacon=coords(a);tell(p,'NEXT SPAWN SET');return}
 if(id===4)tell(p,keyName('G')+'   DETONATE')
 if([0,1,3,9].includes(id)){
  burst(p,a,[4.6,3.7,0,3][id]||3.3,[125,144,0,97][id]||92)
  if(id===9)for(const s of [-1,1])area(p,{x:a.x+s*2,z:a.z},'delayed',.38,2.6,84)
 }else if(id===4)area(p,a,'remote',32,4,125)
 else if(id===5||id===8)area(p,a,'mine',24,id===5?1.9:2.5,id===5?125:102,{gear:id})
 else if(id===6||id===7)area(p,a,'heat',id===6?6:4,id===6?3.6:2.1,id===6?19:32)
 else if(id===12)area(p,a,'smoke',7,4)
 else if(id===13)area(p,a,'decoy',8,7)
 else if(id===15)area(p,a,'gas',6,3.8,11)
 else if(id===18)area(p,a,'supply',18,2.25)
 else if(id===19||id===16)area(p,a,'sensor',id===19?10:5,id===19?6:10,0,{gear:id})
 else{
  visual(a,5)
  for(const t of living())if(enemy(p,t)&&Dt(t,a)<6.5){
   const power=has(t,22)?.5:1
   if(has(t,22))t.resisted=Vt+1.25
   useInfo(p,label+'  /  AFFECTED '+t.name)
   if(id===10)t.blind=Vt+power*1.6
   if(id===11)t.slow=Vt+power*3.5
   if(id===14)t.hack=Vt+power*7
  }
 }
}
// A single entity owns the timer, model, health and radar or attack effect.
// Removing the last UAV immediately stops its scan, including in free-for-all.
const supportTypes={
 0:{seconds:30,hp:100,alt:10.5,speed:.22,radius:11},
 2:{seconds:24,hp:130,alt:11.5,speed:.19,radius:13},
 5:{seconds:24,hp:140,alt:0,period:.8,power:27,reach:13},
 7:{seconds:20,hp:210,alt:8.6,speed:.25,radius:10,period:1.2,power:26,reach:20},
 12:{seconds:26,hp:320,alt:9.5,speed:.17,radius:12,period:.95,power:31,reach:23}
}
function fly(a){
 const cfg=supportTypes[a.id],angle=a.phase+(Vt-a.start)*cfg.speed
 a.x=cfg.radius*Math.cos(angle);a.z=cfg.radius*1.32*Math.sin(angle)
 a.y=cfg.alt+.35*Math.sin(Vt+a.phase)
 a.heading=Math.atan2(-Math.sin(angle),-1.32*Math.cos(angle))
}
function deploySupport(p,id){
 const cfg=supportTypes[id],air=cfg.alt>0
 const pos=air?coords(p):aimAt(p,2)
 const a={...pos,y:0,kind:air?'air':'guard',by:p.id,id,robot:true,phase:p.id*1.22+(++match.serial)*2.4,
  start:Vt,until:Vt+cfg.seconds,next:Vt+1.2,hp:cfg.hp,maxHp:cfg.hp,title:streaks[id][1],
  r:cfg.reach||0,period:cfg.period,power:cfg.power||0}
 if(air)fly(a)
 match.areas.push(a)
}
// Use the same world-space position as the drawn model. The nearest wall
// or player limits this ray, and allied support cannot absorb a shot.
function intercept(p,origin,dir,hit){
 let best=origin.distanceTo(hit),obj=null
 for(const a of match.areas){
  if(!a.robot||a.hp<=0||a.until<=Vt||!enemy(p,Ke[a.by]))continue
  const ground=a.kind==='guard',rotor=a.id===7||a.id===12
  const radius=ground?.46:rotor?1.86:1.45,half=ground?.64:rotor?1.02:.72
  const v=Lt(a.x,a.y+(ground?.61:0),a.z).sub(origin)
  const d=v.dot(dir)
  if(d<=0||d>best+radius)continue
  const near=v.addScaledVector(dir,-d)
  if((near.x**2+near.z**2)/radius**2+near.y**2/half**2>1)continue
  if(d>=best||!qr(origin,Lt(a.x,a.y+(ground?.61:0),a.z)))continue
  best=d;obj=a
 }
 return obj?{obj,point:origin.clone().addScaledVector(dir,best)}:null
}
function hurtSupport(p,a,amount){
 a.hp=Math.max(0,a.hp-Math.ceil(amount));a.hurt=Vt+.21
 p.hit=.17;p.hitType=a.hp?1:3;p.hits++
 if(!a.hp){
  a.until=0;visual({...a,y:a.y||.8},3.5);radio(Ke[a.by],a.id,true)
  p.utilityUntil=0; tell(p,a.title.toUpperCase()+' DESTROYED');xn('score',p,.8)
 }else{xn('hit',p,.7);useInfo(p,a.title+'  /  '+a.hp+' HP',.8)}
}
function activate(p,id){
 if(!streaks[id]){tell(p,'NO BONUS CALL');return}
 if(modeIs(12,13,14,18,19)){tell(p,'STREAKS DISABLED IN THIS MODE');return}
 if(p.hack>Vt||match.nuke){tell(p,'SUPPORT OFFLINE');return}
 const ix=p.tokens.indexOf(id)
 if(ix<0){tell(p,streaks[id][1].toUpperCase()+'    '+(p.earned.includes(id)?'USED':p.runScore+' / '+requirement(p,id)+' PTS'),1);return}
 xn('ready',p,.84);p.tokens.splice(ix,1)
 if(own(p))note('Streaks')
 radio(p,id)
 useInfo(p,streaks[id][1]+'  /  CALLED IN')
 if(id===3){
  const pos=aimAt(p,2)
  drop({...pos,by:p.id,crate:true,team:p.team,reward:Cd([0,2,5,7,12])})
  useInfo(p,'CARE PACKAGE    ['+keyName('E')+'] CLAIM',3)
 }else if(id===24)match.nuke={team:p.team,by:p.id,time:Vt+5}
 else deploySupport(p,id)
}
function botAction(p,input){
 if(modeIs(12,13,14,18,19)||match.nuke)return
 if(p.tokens.length&&Vt>=p.botCall&&p.hack<=Vt){
  const id=p.tokens.find(k=>!activeSupport(p,k))
  if(id!=null)activate(p,id)
  p.botCall=Vt+2.5
 }
 // Bots use their own stock, with a delay between throws.
 if(input.fire&&p.brain.foe&&Vt>p.botThrow&&Dt(p,p.brain.foe)<12&&p.gear.some(Boolean)){
  p.botThrow=Vt+10
  throwItem(p,p.gear[p.id%2]?p.id%2:1-p.id%2)
 }
}
function action(p,input){
 p.use=input.use
 if(p.prop||modeIs(19)){input.fire=false;return}
 if(p.meleeOnly){input.knife=input.fire||(!p.human&&Ke.some(q=>enemy(p,q)&&q.hp>0&&Dt(p,q)<1.8));input.fire=false}
 if(!p.human&&modeIs(14)&&p.ammo[p.kit]===0)input.knife=true
 if(input.knife&&p.cool<=0&&!p.down){
  p.cool=.49;p.swap=.18;p.kick=1;p.slashAt=Vt
  const target=Ke.filter(q=>q.hp>0&&enemy(p,q)&&Dt(p,q)<1.82&&Math.abs(mi(Math.atan2(q.x-p.x,p.z-q.z)-p.yaw))<.98&&qr(ki(p),ki(q))).sort((a,b)=>Dt(p,a)-Dt(p,b))[0]
  if(target)damage(p,target,139,false,'knife')
 }
 if(!p.human)return botAction(p,input)
 if(input.pickup&&!p.action&&!modeIs(13,14,18,19)){const d=nearest(p);if(d)equipDrop(p,d);else tell(p,'NO PICKUP IN REACH',.65)}
 if(p.queuedTool!=null&&p.toolDelay<=Vt){
  const slot=p.queuedTool;p.queuedTool=null;throwItem(p,slot)
 }
 if(input.lethal)throwItem(p,0)
 if(input.tactical)throwItem(p,1)
 for(let k=0;k<3;k++)if(input['call'+k])activate(p,p.load.streaks[k])
 if(input.bonus)activate(p,p.tokens.find(id=>!p.load.streaks.includes(id)))
}
function processEffects(dt){
 const m=match
 m.calls=m.calls.filter(c=>Vt-c.time<5)
 m.fx=m.fx.filter(f=>Vt-f.time<.48)
 for(const d of m.drops)if(d.tag)for(const p of Ke)if(p.hp&&d.expire>Vt&&Dt(p,d)<1.35){
  if(p.team!==d.team){scores(p);credit(p,75,'TAG CONFIRMED')}
  else credit(p,25,'TAG DENIED')
  tell(p,p.team===d.team?'DENIED':'CONFIRMED');d.expire=0
 }
 m.drops=m.drops.filter(d=>d.expire>Vt)
 for(const a of m.areas){
  const p=Ke[a.by]
  if(a.kind==='throw'&&a.power===2){flyBlade(p,a);continue}
  if(a.until<=Vt){
   if(a.kind==='throw'){
    const before=Ke.reduce((n,q)=>n+q.hp,0)
    land(p,a);xn('impact',a,.35)
    const delta=Math.round(before-Ke.reduce((n,q)=>n+q.hp,0))
    if(delta>0)useInfo(p,items[0][a.power]+'  /  '+delta+' DAMAGE',1.7)
   }
   if(a.kind==='delayed')burst(p,a,a.r,a.power,a.support?'support':'area')
   continue
  }
  const kind=a.kind
  if(kind==='throw'||kind==='delayed'||kind==='remote'||kind==='smoke')continue
  if(kind==='blade'){
   if(p.hp>0&&p.gear[0]===0&&p.load.gear[0]===2&&Dt(p,a)<a.r&&qr(ki(p),Lt(a.x,Math.max(.18,a.y),a.z))){
    p.gear[0]=1;a.until=0;useInfo(p,'Throwing Knife  /  RECOVERED')
   }
   continue
  }
  if(kind==='air'){
   fly(a)
   if(!a.power)continue
  }
  if(Vt<a.next)continue
  a.next=Vt+(a.period||.36)
  if(kind==='supply'){
   for(const t of living())if(!enemy(t,p)&&Dt(a,t)<a.r){
    if(!t.gear[0]||!t.gear[1]||t.ammo[t.kit]<capacity(t))useInfo(t,'FIELD SUPPLY  /  REFILLED')
    t.ammo[t.kit]=capacity(t);t.gear=[1,1]
   }
   continue
  }
  const targets=living().filter(t=>enemy(p,t)&&Dt(t,a)<a.r&&(!a.robot||!t.safe)).sort((x,y)=>Dt(x,a)-Dt(y,a))
  for(const t of targets){
   if(kind==='mine'){burst(p,a,3.5,a.power);a.until=0;break}
   if(kind==='sensor'){
    scoreEvent(p,t,'ENEMY TAGGED')
    if(!(t.tagged>Vt))useInfo(p,'CONTACT  /  '+t.name+' ON RADAR',1.25)
    t.tagged=Vt+.85
   }
   if(kind==='decoy'&&!t.human){t.brain.route=My(t,a);t.brain.plan=.55}
   if(kind==='gas')t.slow=Vt+(has(t,22)?.25:.5)
   if(a.robot&&(!qr(Lt(a.x,a.y||1,a.z),ki(t))||obscured(a,t)))continue
   if(a.power){
    damage(p,t,a.power,false,a.robot||a.support?'support':'area')
    if(a.robot){a.trace={...coords(t),time:Vt};visual(t,1.1);break}
   }
  }
 }
 m.areas=m.areas.filter(a=>a.until>Vt)
}

// A shotgun performs one trigger action. Resolve each sample against cover before
// accumulating damage. Accuracy and sound are still accounted once per trigger.
function scatterRadius(p){
 const gun=catalog[p.kit]
 return (gun.radius*(1-.39*p.zoom)+p.move*.014+p.spread*.71+(p.ground?0:.034))*(1-.22*p.crouch)*spreadScale(p)
}
function scatter(p,eye,center,limit){
 const gun=catalog[p.kit],targets=new Map(),supports=new Map()
 const side=Lt(Math.cos(p.yaw),0,Math.sin(p.yaw)),upAxis=side.clone().cross(center).normalize()
 const radius=scatterRadius(p),hits=p.hits,id=p.kit
 let primary=null,first=limit,central=eye.clone().addScaledVector(center,limit)
 const phase=p.shots*2.39996
 for(let i=0;i<gun.samples;i++){
  const angle=phase+i*2.39996,k=radius*Math.sqrt(i/(gun.samples-1))
  const dir=center.clone().addScaledVector(side,k*Math.cos(angle)).addScaledVector(upAxis,k*Math.sin(angle)).normalize()
  let dist=lp(eye,dir,78),target=null
  for(const q of Ke){
   if(!enemy(p,q)||q.hp<=0||q.safe>0)continue
   const d=Fd(eye,dir,q.x,q.y,q.z,.296,Jn(q)-q.y+.113,.259)
   if(d<dist){target=q;dist=d}
  }
  const point=eye.clone().addScaledVector(dir,dist),unit=intercept(p,eye,dir,point)
  if(unit){
   supports.set(unit.obj,(supports.get(unit.obj)||0)+1)
   if(!i)central=unit.point
  }else if(target){
   targets.set(target,(targets.get(target)||0)+1)
   if(dist<first){first=dist;primary=target;central=point}
  }else if(!i)impact(p,eye,dir,point,null,false)
 }
 for(const [unit,n] of supports)hurtSupport(p,unit,gun.dmg*n/gun.samples)
 for(const [q,n] of targets){
  const power=gun.dmg*rangeScale(gun,Dt(p,q))*n/gun.samples
  damage(p,q,power)
 }
 p.hits=Math.min(p.hits,hits+1)
 const event=[p.id,central.x,central.y,central.z,false,primary?.id??-1,primary?.hp===0]
 wp(event);if(jr())to.push(event)
}
function shotReticle(p,x,y,col,h){
 const r=Le(scatterRadius(p)*h*.5/Math.tan(Et.fov*$e/360),14,72)
 fe.save()
 fe.lineCap='round'
 for(let j=0;j<4;j++){
  const a=j*$e/2
  fe.beginPath();fe.arc(x,y,r,a+.132,a+$e/2-.132)
  fe.lineWidth=4;fe.strokeStyle='#071521cc';fe.stroke()
  fe.lineWidth=1.9;fe.strokeStyle=col;fe.stroke()
 }
 _c(x,y,2.65,'#101619');_c(x,y,1.48,col)
 fe.restore()
}
// Compute against the same origin, direction and progress used by the renderer.
// Sweeping between ticks prevents tunnelling at low render rates.
function bladePosition(a,t){
 return Lt(a.from.x,a.from.y,a.from.z).lerp(Lt(a.x,a.y,a.z),Le(t))
}
function flyBlade(p,a){
 if(Vt<a.start)return
 const t=Le((Vt-a.start)/(a.until-a.start)),eye=bladePosition(a,a.progress||0)
 const dir=bladePosition(a,t).sub(eye),length=dir.length()
 dir.normalize()
 let hit=null,closest=length+.001
 for(const q of Ke){
  if(!enemy(p,q)||q.hp<=0||q.safe>0)continue
  const d=Fd(eye,dir,q.x,q.y-.015,q.z,.323,Jn(q)-q.y+.183,.298)
  if(d<closest){hit=q;closest=d}
 }
 a.progress=t
 if(hit){
  const v=eye.addScaledVector(dir,closest)
  damage(p,hit,140,false,'knife')
  useInfo(p,'Throwing Knife  /  HIT '+hit.name,2)
  match.fx.push({...coords(v),y:v.y,r:.61,time:Vt,blade:true})
  a.until=0
 }else if(t>=1){
  useInfo(p,'Knife missed  /  Recover it',2.4)
  area(p,a,'blade',16,1.6,0,{gear:2,y:a.y})
 }
}
function landPoint(p,id){
 if([5,8,17,18].includes(id))return aimAt(p,1.5)
 // A visible actor under the marker is a natural landing spot for a toss.
 const start=ki(p),dir=Xd(p.yaw,p.pitch)
 let best=lp(start,dir,12),result=null
 for(const q of Ke){
  if(!enemy(p,q)||q.hp<=0)continue
  const d=Fd(start,dir,q.x,q.y-.03,q.z,.39,Jn(q)-q.y+.23,.39)
  if(d<best&&qr(start,Lt(q.x,q.y+.27,q.z))){best=d;result=coords(q)}
 }
 return result||aimAt(p,12)
}

// Original exterior art. Sections run from rear to front in local view space.
// Each station is [distance, bottom, top, half width]. Split the normals at the end caps.
function contour(group,paint,sections,power=.52,segments=20) {
 const pos=[],uv=[],tri=[],pow=v=>Math.sign(v)*Math.abs(v)**power
 for(let k=0;k<sections.length;k++){
  const [d,lo,hi,w]=sections[k]
  for(let j=0;j<segments;j++){
   const a=ps*j/segments
   pos.push(w*pow(Math.cos(a)),(hi+lo+(hi-lo)*pow(Math.sin(a)))*.5,-d)
   uv.push(d*2.4,j/segments)
   if(k){
    const l=(k-1)*segments+j,r=(k-1)*segments+(j+1)%segments
    tri.push(l,l+segments,r+segments,l,r+segments,r)
   }
  }
 }
 for(const end of [0,sections.length-1]){
  const base=pos.length/3
  for(let j=0;j<segments;j++){
   const i=(end*segments+j)*3
   pos.push(pos[i],pos[i+1],pos[i+2]);uv.push(pos[i]*4,pos[i+1]*4)
   if(j>=2)tri.push(base,base+j-(end?0:1),base+j-(end?1:0))
  }
 }
 const geo=new hn()
 geo.setAttribute('position',new Gt(new Float32Array(pos),3))
 geo.setAttribute('uv',new Gt(new Float32Array(uv),2))
 geo.setIndex(tri);geo.computeVertexNormals()
 return Vi(group,geo,paint,0,0,0)
}
const wardrobe=new Map()
function shell(p){
 const g=xt(null),body=xt(g),feed=xt(g),action=xt(g),id=p.kit,gun=catalog[id],type=gun.type
 const casing=Wa(gun.coat),steel=_u(0x445058),blue=_u(0x303942),lip=xu(0x8c928d),dark=ru(0x1d2429),poly=Wa(0x393e3d)
 const wood=ze('_wood',0xa2562b),walnut=ze('_wood',0x753d21),sand=tu(0x78694c),olive=Wa(0x616548)
 const sides=[-1,1],b=(m,rows,e)=>contour(body,m,rows,e)
 let tip=.55,axis=.023,hand=.25,palm=-.066,sight=.117,rear=-.044,front=.43,optic=0,ring=false
 const pin=(d,y,w,r=.004)=>{for(const side of sides)dc(body,w*side,y,-d,r)}
 const tube=(m,a,z,r,y=axis)=>On(body,m,0,y,-(a+z)*.5,r,z-a)
 const rib=(m,a,z,n,w,h,y,depth=.006,parent=body)=>{
  for(let i=0;i<n;i++)F(parent,m,0,y,-qt(a,z,i/(n-1)),w,h,depth,.0015)
 }
 const strap=(m,d0,y0,d1,y1,w=.035,h=.014)=>Qs(body,m,[0,y0,-d0],[0,y1,-d1],w,8,h)
 const rail=(a,z,y,w=.045)=>{
  F(body,blue,0,y,-(a+z)/2,w*.81,.012,z-a,.002)
  rib(steel,a,z,Math.max(2,Math.floor((z-a)/.014)),w,.007,y+.007,.008)
 }
 function butt(m,start,end,mid=.048){
  b(m,[[start,-.096,.038,.023],[start+.018,-.103,mid,.034],[start+.055,-.091,mid+.003,.035],[end-.086,-.004,mid,.029],[end-.025,-.012,.038,.024],[end,-.015,.037,.023]])
  F(body,dark,0,-.025,-start,.068,.154,.022,.009,0,-.05)
  rib(m,start+.06,end-.083,3,.06,.018,mid-.02)
 }
 function frame(m,start,end){
  tube(blue,start,end,.023,.026)
  strap(m,start,.019,start+.01,-.097,.055,.031)
  strap(m,start+.01,-.09,end-.055,.018,.029,.021)
  F(body,dark,0,-.034,-start+.013,.052,.156,.015,.006)
 }
 function grip(m=poly,d=0){
  const h=xt(body,0,-.005,-d)
  contour(h,m,[[0,-.04,.04,.029],[.037,-.046,.032,.027],[.106,-.06,.015,.026],[.15,-.08,.006,.03],[.161,-.079,.006,.029]],.65).rotation.x=-$e/2
  for(let k=0;k<5;k++)F(h,dark,0,-.058-k*.017,.048+k*.006,.038,.005,.008,.001)
  if(type!==7){
   strap(blue,d,-.057,d+.073,-.058,.018,.009)
   strap(blue,d+.073,-.058,d+.093,-.006,.018,.009)
   Qs(body,dark,[0,-.012,-d-.034],[0,-.043,-d-.045],.005)
  }
 }
 function curve(d,len,delta,width=.042,paint=steel,bulge=.02){
  const f=xt(feed,0,0,-d),h=len+(part(p,5)?.05:0)
  const rows=[]
  for(let j=0;j<=8;j++){
   const t=j/8,x=delta*t*t-bulge*Math.sin(t*$e)
   rows.push([t*h,x-width,x+width,.025])
  }
  contour(f,paint,rows,.27).rotation.x=-$e/2
  for(const side of sides)for(let j=-1;j<=1;j++)for(let k=1;k<8;k++){
   const a=rows[k],c=rows[k+1],offset=width*(1+j*.49)
   Qs(f,dark,[side*.025,-a[0],-a[1]-offset],[side*.025,-c[0],-c[1]-offset],.0019,5)
  }
  F(f,dark,0,-h,-delta,.054,.012,width*2.09,.003,0,-Math.atan(delta/h))
 }
 function drum(d,size,m){
  On(feed,m,0,-size-.033,-d,size,.113)
  for(const s of sides){
   Dd(feed,0,-size-.033,-d+.056*s,size*.89,.006,dark)
   On(feed,steel,0,-size-.033,-d+.058*s,size*.39,.012)
  }
  F(feed,blue,0,-.047,-d,.066,.104,.084,.01)
 }
 function casingPins(a,z,y,w){
  for(const d of [a,a+.039,z-.027,z])pin(d,y,w)
  F(action,steel,-w-.002,y+.018,-(a+z)/2,.008,.015,(z-a)*.67,.002)
  Ce(action,lip,-w-.018,y+.019,-a-.055,.008,.032,'x')
 }
 function vent(d0,d1,num,y,w,len=.019,m=dark){
  for(let i=0;i<num;i++)for(const s of sides)F(body,m,w*s,y,-qt(d0,d1,i/(num-1)),.004,.014,len,.002)
 }
 switch(id){
 case 0:{
  // Separate silhouette, receiver faces, rail, sight bridge and open stock.
  tip=.611;hand=.286;front=.431;rear=-.07;sight=.156;axis=.029
  const graphite=Wa(0x30363a),park=_u(0x474c4f),panel=ru(0x232a2e)
  tube(park,-.274,-.062,.022,.031)
  for(const d of [-.117,-.103,-.091])tube(blue,d,d+.009,.026,.031)
  b(graphite,[[-.316,-.102,.053,.027],[-.304,-.113,.06,.033],[-.283,-.11,.061,.035],[-.25,-.055,.06,.032],[-.213,-.018,.058,.033],[-.154,.002,.058,.032],[-.126,.004,.048,.028]],.41)
  F(body,dark,0,-.028,.316,.068,.178,.021,.009,0,-.068)
  for(const sign of sides){
   Qs(body,poly,[.021*sign,-.09,.292],[.021*sign,-.015,.159],.009,8,.015)
   F(body,blue,.031*sign,.009,.219,.009,.014,.132,.003)
   F(body,steel,.034*sign,-.018,.227,.008,.014,.046,.003,0,-.23)
  }
  b(graphite,[[-.084,-.004,.061,.028],[-.062,-.018,.068,.034],[.059,-.028,.068,.036],[.075,-.061,.068,.039],[.087,-.068,.068,.039],[.164,-.053,.067,.04],[.174,-.014,.067,.033],[.194,-.009,.056,.03]],.22)
  b(park,[[-.091,.018,.064,.025],[-.071,.013,.071,.033],[.148,.012,.071,.036],[.191,.014,.068,.03]],.56)
  F(body,blue,0,-.061,-.12,.087,.014,.099,.004,0,.164)
  F(body,steel,0,.058,.079,.092,.017,.024,.005)
  F(action,blue,-.035,.038,-.084,.009,.026,.12,.004)
  F(action,park,-.039,.027,-.083,.007,.008,.103,.003)
  F(body,steel,-.042,-.016,-.106,.006,.071,.012,.002,0,-.04)
  Ce(body,blue,-.044,.013,.017,.013,.011,'x')
  F(body,park,-.052,.008,.031,.009,.009,.041,.003,0,-.46)
  for(const d of [-.058,.011,.071,.153])pin(d,.004,.039,.0048)
  tube(blue,.175,.611,.014)
  for(let j=0;j<6;j++)tube(j%2?dark:park,.184+.006*j,.19+.006*j,.039+.001*j)
  b(panel,[[.218,-.011,.064,.035],[.229,-.013,.069,.04],[.382,-.01,.067,.039],[.409,-.006,.06,.034]],.79)
  rail(-.082,.397,.073,.053)
  for(const s of sides){
   const pad=xt(body,.041*s,.025,0)
   F(pad,blue,0,0,-.314,.008,.044,.176,.003)
   rib(park,.232,.397,13,.014,.048,0,.007,pad)
   for(let k=0;k<6;k++)Ce(pad,panel,.006*s,0,-.245-k*.026,.006,.006,'x',8)
  }
  rib(blue,.23,.395,13,.043,.015,-.016,.007)
  for(const d of [.407,.448,.492,.537])tube(park,d,d+.011,.019)
  for(const s of sides){
   Qs(body,blue,[s*.01,.025,-.392],[s*.007,.132,-.431],.009)
   Qs(body,blue,[s*.01,.025,-.457],[s*.007,.132,-.431],.007)
   Qs(body,park,[s*.021,.067,.036],[s*.021,.107,.048],.009)
   Qs(body,blue,[s*.021,.106,.05],[s*.021,.108,-.104],.009)
   Qs(body,blue,[s*.021,.108,-.102],[s*.021,.073,-.144],.009)
  }
  Ce(body,park,-.039,.111,.049,.016,.023,'x')
  grip(panel)
  curve(.123,.204,.027,.041,_u(0x646b69),.003)
  break
 }
 case 5:{
  tip=.686;hand=.303;front=.524;sight=.151
  butt(poly,-.328,-.079)
  b(casing,[[-.094,-.007,.042,.025],[-.071,-.021,.061,.036],[.06,-.028,.061,.036],[.093,-.065,.06,.034],[.18,-.051,.06,.035],[.188,-.017,.055,.032]],.28)
  tube(blue,.17,tip,.0145);tube(dark,.181,.213,.047)
  b(poly,[[.205,-.021,.061,.041],[.231,-.024,.065,.044],[front-.016,-.011,.056,.033],[front,.001,.051,.029]],.76)
   strap(blue,-.067,.063,-.044,.109);strap(blue,-.044,.109,.115,.109,.042,.017)
   strap(blue,.115,.109,.154,.063); rear=-.045
   for(let j=0;j<14;j++){const k=j/13;F(body,blue,0,.021,-qt(.22,.503,k),.087-.019*k,.068-.019*k,.006,.002)}
  strap(steel,front-.047,.023,front,.09,.018,.015)
  grip();curve(.126,.213,-.013,.042,steel,.009)
  casingPins(-.065,.147,.015,.036);break
 }
 case 8:
  tip=.616;front=.563;hand=.29;sight=.105;rear=.129
  butt(wood,-.326,-.088);grip(walnut)
  b(blue,[[-.114,-.018,.04,.029],[-.081,-.027,.067,.035],[.152,-.034,.067,.034],[.208,-.025,.053,.031]],.28)
  b(steel,[[-.093,.03,.053,.028],[-.056,.034,.076,.032],[.151,.034,.076,.032],[.186,.032,.06,.028]],.86)
  for(const d of [-.052,-.027,.11])tube(blue,d,d+.006,.028,.05)
  tube(blue,.17,.616,.015);tube(steel,.201,.443,.016,.06)
  b(wood,[[.206,-.01,.035,.035],[.238,-.021,.034,.041],[.307,-.009,.036,.039],[.379,-.018,.036,.04],[.401,-.007,.036,.032]],.7)
  b(wood,[[.219,.041,.073,.027],[.243,.039,.082,.034],[.338,.039,.081,.034],[.375,.043,.071,.029]],.85)
  for(const d of [.211,.385])F(body,blue,0,.03,-d,.072,.087,.012,.005)
  strap(steel,.439,.06,.472,.022,.022,.025)
  curve(.119,.249,.089,.046,blue,.011);casingPins(-.078,.162,-.003,.034);break
 case 11:
  tip=.423;front=.341;hand=.26;rear=-.076;sight=.122;ring=true
  frame(poly,-.31,-.087);grip()
  b(casing,[[-.105,-.009,.046,.026],[-.076,-.022,.07,.034],[.074,-.041,.07,.035],[.138,-.071,.069,.037],[.18,-.038,.067,.033],[.33,-.018,.061,.034],[.361,.003,.051,.028]],.26)
  tube(steel,.33,tip,.022);rail(-.056,.212,.074)
  vent(.2,.314,4,.031,.033);curve(.124,.262,-.035,.031,dark,0)
  casingPins(-.084,.158,.011,.036);break
 case 13:{
  // Two open arches, continuous rounded heel and a low smoked-amber dorsal band.
  tip=.338;front=.213;rear=.039;axis=.036;hand=.163;palm=-.066;sight=.161;optic=.036
  const shell=Wa(0x373f3b),rim=ru(0x262d29),honey=ze('_visor',0x795436)
  b(shell,[[-.288,-.104,.046,.029],[-.273,-.124,.052,.044],[-.224,-.125,.054,.046],[-.171,-.112,.054,.046],[-.153,-.082,.054,.044],[-.142,-.036,.054,.043],[-.117,-.011,.054,.043],[-.071,-.002,.054,.044],[.008,-.02,.054,.044],[.061,-.012,.055,.042],[.139,-.003,.056,.042],[.218,-.018,.055,.043],[.252,-.012,.05,.034],[.27,.008,.044,.029]],.59)
  b(rim,[[-.305,-.105,.033,.031],[-.297,-.12,.048,.042],[-.279,-.119,.048,.043]],.58)
  b(shell,[[-.188,-.111,-.056,.039],[-.152,-.125,-.092,.04],[-.097,-.136,-.109,.032],[-.053,-.14,-.096,.035],[-.009,-.138,-.093,.034],[.052,-.135,-.104,.029],[.115,-.128,-.094,.031],[.156,-.113,-.067,.037],[.169,-.092,-.031,.04]],.7)
  b(shell,[[-.066,-.128,-.079,.026],[-.051,-.131,-.024,.033],[-.021,-.111,.013,.037],[.01,-.087,.011,.036],[.03,-.034,.013,.026]],.73)
  b(shell,[[.106,-.04,.006,.026],[.125,-.078,.018,.036],[.144,-.107,.027,.039],[.173,-.099,.032,.039],[.205,-.052,.028,.037],[.24,-.043,.021,.032],[.258,-.077,.021,.025],[.276,-.066,.017,.021]],.84)
  strap(rim,.044,-.013,.029,-.05,.02,.012)
  contour(feed,honey,[[-.236,.049,.073,.03],[-.212,.046,.084,.04],[.166,.047,.083,.039],[.202,.052,.078,.034],[.209,.056,.073,.029]],.48)
  for(let j=0;j<31;j++){
   const d=qt(-.203,.158,j/30)
   Ce(feed,_u(0xae8854),0,.078,-d,.0062,.066,'x',10)
   Ce(feed,steel,-.034,.078,-d,.0056,.003,'x',10)
  }
  F(feed,ze('_visor',0x755334),0,.083,.025,.078,.002,.391,.001)
  for(const s of sides){
   Qs(body,rim,[s*.044,.018,.274],[s*.044,.018,.057],.002)
   Qs(body,rim,[s*.044,.018,.275],[s*.044,-.085,.27],.002)
   Qs(body,rim,[s*.044,-.085,.27],[s*.044,-.097,.189],.002)
   Qs(body,poly,[s*.045,-.025,.175],[s*.045,-.094,.19],.002)
   F(body,rim,s*.045,-.055,.228,.004,.026,.055,.002)
   for(let j=0;j<4;j++)F(body,steel,s*.047,-.048-j*.005,.227,.002,.002,.038)
   for(let j=0;j<10;j++)F(body,rim,s*.041,.008,-.022-j*.009,.006,.002,.005)
  }
  for(const s of sides){
   F(feed,ze('_visor',0x654d33),s*.038,.062,.018,.005,.019,.385,.002)
   F(feed,lip,s*.038,.077,.009,.003,.002,.369)
   const u=xt(body,s*.04,0,0)
   Qs(u,blue,[0,.033,-.011],[0,.112,-.059],.015,8,.024)
   Qs(u,blue,[0,.036,-.231],[0,.112,-.181],.015,8,.027)
   F(u,steel,0,.111,-.121,.015,.017,.159,.004)
  }
  F(body,blue,0,.115,-.126,.095,.019,.175,.005)
  F(feed,rim,0,.065,.233,.086,.041,.031,.009)
  tube(blue,.246,tip,.019);pin(-.196,-.041,.045,.012);pin(-.049,.02,.043,.006);pin(.13,.014,.041,.006)
  F(action,steel,-.05,.039,-.157,.022,.012,.057,.005);break
 }
 case 15:
  tip=.425;hand=.264;front=.35;sight=.113;rear=-.039;ring=true
  grip(dark);tube(blue,-.096,.36,.032,.035)
  for(const s of sides)F(body,steel,.031*s,.019,.156,.011,.016,.303,.003)
  F(body,dark,0,-.019,.302,.051,.146,.032,.009,0,-.048)
  b(poly,[[-.088,-.013,.016,.028],[-.046,-.027,.028,.031],[.077,-.025,.019,.033],[.093,-.069,.026,.032],[.165,-.058,.027,.03],[.183,-.017,.02,.028]],.42)
  b(dark,[[.172,-.015,.054,.037],[.188,-.026,.058,.041],[.331,-.005,.051,.03],[.352,.002,.047,.028]],.68)
  tube(steel,.15,.347,.012,.065);tube(blue,.345,tip,.014);tube(steel,.372,.395,.019)
  curve(.122,.227,.043,.026,blue,.011)
  Ce(body,steel,0,.075,.04,.022,.019);Ce(body,dark,0,.088,.04,.018,.012)
  F(action,steel,-.03,.07,-.224,.052,.013,.019,.003);pin(-.068,.003,.031);pin(.147,-.009,.031);break
 case 20:
  tip=.663;hand=.218;front=.328;rear=-.079;sight=.145;optic=.038
  b(steel,[[-.415,-.081,.051,.032],[-.388,-.087,.063,.04],[-.295,-.069,.066,.041],[-.152,-.067,.063,.037],[-.126,-.023,.063,.034],[.132,-.021,.061,.035]],.23)
  F(body,dark,0,-.012,.408,.086,.17,.025,.008)
  b(olive,[[-.386,.016,.072,.044],[-.323,.008,.083,.045],[-.178,.013,.083,.044],[-.139,.021,.064,.033]])
  curve(-.185,.219,.029,.044,steel);grip(olive)
  tube(blue,.121,tip,.018);tube(steel,.332,.437,.029)
  b(casing,[[.119,-.023,.054,.039],[.135,-.035,.059,.043],[.291,-.032,.059,.045],[.33,-.015,.05,.036]],.48)
  vent(.15,.285,5,.025,.044)
  for(const s of sides)Qs(body,steel,[.018*s,.02,-.464],[.057*s,-.042,-.213],.009)
  rail(-.132,.113,.075);casingPins(-.124,.106,.007,.037);break
 case 21:
  tip=.763;hand=.351;front=.677;sight=.114;rear=.041
  butt(walnut,-.332,-.086);grip(wood)
  b(blue,[[-.114,-.021,.048,.032],[-.076,-.046,.064,.043],[.196,-.037,.067,.044],[.265,-.011,.05,.031]],.31)
  b(steel,[[-.09,.046,.067,.042],[-.042,.048,.084,.044],[.183,.041,.082,.044],[.243,.044,.065,.037]],.63)
  drum(.144,.108,olive);tube(steel,.241,tip,.016,.037);tube(blue,.264,.594,.018,-.005)
  b(wood,[[.266,-.023,.06,.04],[.297,-.047,.064,.047],[.347,-.022,.066,.042],[.424,-.028,.063,.045],[.457,-.005,.05,.032]],.66)
  vent(.302,.411,4,.028,.043,.017,walnut)
  for(const s of sides)Qs(body,blue,[s*.016,.021,-.647],[s*.058,-.061,-.421],.009)
  casingPins(-.052,.218,.012,.043);break
 case 25:
  tip=.666;hand=.308;front=.57;sight=.148;rear=-.054
  frame(poly,-.341,-.101);grip(dark)
  b(steel,[[-.118,-.028,.039,.035],[-.086,-.054,.069,.049],[.214,-.047,.071,.051],[.286,-.021,.064,.038]],.26)
  b(casing,[[-.085,.058,.074,.047],[-.048,.058,.096,.05],[.147,.063,.101,.05],[.218,.066,.078,.04]])
  F(feed,olive,0,-.138,-.142,.151,.191,.176,.016)
  for(const d of [.076,.212])F(feed,sand,0,-.142,-d,.158,.19,.022,.005)
  for(let k=0;k<10;k++)On(feed,_u(0xb89150),-.052-.038*Math.sin(k*.31),.063-k*.016,-.109,.007,.074)
  tube(blue,.263,tip,.018,.042);tube(steel,.253,.527,.022,-.004)
  b(poly,[[.251,-.028,.072,.042],[.278,-.039,.076,.049],[.422,-.023,.068,.048],[.451,-.009,.067,.039]])
  vent(.283,.405,5,.032,.049);rail(-.066,.18,.104)
  for(const s of sides)Qs(body,blue,[.02*s,.01,-.485],[.061*s,-.065,-.273],.009)
  casingPins(-.073,.21,.017,.052);break
 case 30:case 31:case 33:{
  const heavy=id===31,classic=id===33
  hand=classic?.295:.324;tip=heavy?.926:classic?.726:.859;front=.363;rear=-.127
  sight=heavy?.17:classic?.146:.159;optic=heavy?.057:classic?.044:.053
  if(classic){
   butt(olive,-.341,-.024)
   b(casing,[[-.06,-.012,.054,.028],[.031,-.021,.059,.035],[.155,-.045,.055,.039],[.284,-.027,.05,.037],[.494,-.005,.047,.03]],.61)
   b(steel,[[-.087,.021,.061,.029],[.012,.031,.079,.035],[.246,.027,.077,.03],[.448,.025,.06,.028]],.81)
   rail(.206,.443,.071);vent(.263,.409,6,.014,.036);grip(olive)
  }else if(heavy){
   b(casing,[[-.372,-.073,.05,.03],[-.353,-.082,.07,.042],[-.099,-.026,.072,.043],[.147,-.057,.072,.047],[.273,-.029,.072,.043],[.57,.004,.068,.039]],.24)
   F(body,dark,0,-.009,.371,.084,.169,.028,.009)
   vent(.285,.533,8,.032,.043,.021);rail(-.105,.441,.082);grip()
   for(const d of [.818,.865,.914])F(body,steel,0,.028,-d,.102,.078,.022,.004,0,-.15)
   tube(blue,.792,.918,.026)
  }else{
   frame(casing,-.376,-.097)
   b(casing,[[-.358,.019,.054,.028],[-.333,.022,.076,.036],[-.175,.041,.076,.038],[-.145,.037,.057,.031]])
   b(casing,[[-.118,-.012,.044,.028],[-.075,-.027,.073,.038],[.176,-.054,.076,.043],[.233,-.031,.05,.035],[.446,-.002,.047,.029]],.35)
   tube(blue,-.116,.231,.029,.051);rail(-.069,.247,.081);grip(dark)
   Qs(action,steel,[.019,.051,.022],[.08,-.008,.041],.012)
   Mn(action,blue,.084,-.011,.044,.024,.024,.025)
   rib(blue,.281,.418,7,.069,.05,.015)
  }
  curve(.134,classic?.176:heavy?.194:.145,0,heavy?.066:.05,blue,0)
  tube(steel,.241,tip,heavy?.023:.018);tube(blue,.468,.546,.027)
  if(!classic)for(const s of sides)Qs(body,blue,[s*.034,.01,-.404],[s*.059,-.062,-.636],.012)
  casingPins(-.054,.224,.011,heavy?.047:.038);break
 }
 case 40:case 42:case 49:{
  const open=id===42,light=id===49
  hand=.039;palm=-.09;tip=open?.217:light?.177:.197;front=tip-.026;rear=-.041;sight=open?.081:light?.095:.091;axis=.046
  grip(open?poly:dark,.001)
  b(casing,[[-.074,-.011,.023,.024],[-.041,-.034,.032,.028],[.049,-.019,.031,.027],[.098,-.024,.029,.024],[tip-.028,.004,.028,.022]],.41)
  const top=light?_u(0x929898):open?steel:blue
  contour(action,top,[[-.063,.024,.053,.021],[-.05,.023,sight-.018,.028],[open?.037:tip-.032,.024,sight-.018,.027],[tip-.009,.023,open?.039:sight-.023,.024]],open?.68:light?.56:.21)
  tube(open?lip:steel,.028,tip,.016,.047)
  if(light){
   b(poly,[[.018,-.008,.026,.019],[.057,-.027,.024,.025],[.123,-.014,.026,.024],[.156,.002,.022,.019]])
   for(const s of sides){
    F(body,blue,.029*s,.004,-.019,.007,.009,.068,.002)
    Ce(body,steel,.03*s,-.057,.019,.013,.013,'x')
   }
   Dd(body,0,.051,.067,.011,.004,steel)
  }else if(!open){
   F(body,poly,0,-.002,-.117,.054,.025,.116,.003)
   rib(steel,.092,.163,5,.054,.012,-.014,.007)
   for(const s of sides)F(body,poly,s*.026,.029,-.149,.009,.037,.076,.003)
  }
  if(open){
   for(const s of sides)F(action,steel,s*.021,.048,-.134,.009,.019,.136,.003)
   On(action,steel,0,.048,-.192,.026,.021);Dd(body,0,.042,.071,.012,.004,blue)
  }
  for(const s of sides){
   F(body,open?walnut:poly,s*.028,-.089,.026,.009,.118,.061,.004,0,-.29)
   for(let j=0;j<8;j++)F(action,dark,s*.027,.044,.043-j*.006,.003,.032,.003,0,0,light?-.28:.12)
   for(let j=0;j<7;j++)F(body,dark,.033*s,-.057-j*.011,.018+j*.003,.002,.004,.048)
  }
  F(feed,dark,0,-.166,.041,.063,.019,.083,.006)
  pin(.056,.005,.029);pin(-.012,-.043,.033);break
 }
 case 60:case 61:case 64:{
  const auto=id===61,fold=id===60
  axis=.041;hand=.318;tip=auto?.532:fold?.712:.658;front=tip-.07;sight=auto?.149:fold?.121:.115;rear=-.087;ring=!auto
  if(fold){
   F(body,blue,0,.062,.112,.079,.064,.039,.007)
   for(const s of sides){
    const t=xt(body,s*.04,0,0)
    Qs(t,steel,[0,.071,.114],[0,.104,-.365],.014,8,.029)
    for(let j=0;j<9;j++)Ce(t,dark,s*.008,.077+j*.003,-j*.047+.065,.009,.003,'x',10)
   }
   F(body,blue,0,.101,-.374,.094,.026,.14,.007)
   Qs(body,steel,[0,.11,-.437],[0,.052,-.542],.012)
  }else if(auto)butt(olive,-.337,-.014)
  else{frame(blue,-.311,-.136);F(body,poly,0,.022,.235,.071,.061,.153,.015)}
  grip(dark)
  b(auto?olive:steel,[[-.144,-.017,.043,.029],[-.112,-.029,auto?.098:.068,.041],[.118,auto?-.059:-.028,auto?.098:.071,.039],[.209,-.017,auto?.094:.066,.04]],auto?.29:.55)
  tube(blue,.167,tip,.022)
  if(auto){
   drum(.117,.104,dark);b(casing,[[.189,-.018,.094,.041],[.221,-.028,.091,.044],[.392,-.009,.079,.038],[.441,.003,.065,.032]],.42)
   vent(.245,.38,5,.051,.041);rail(-.089,.128,.106)
  }else{
   tube(steel,.182,tip-.036,.022,-.006)
   if(fold){
    b(blue,[[.164,.012,.064,.036],[.193,.01,.079,.041],[.513,.017,.078,.041],[.547,.023,.063,.032]],.69)
    vent(.209,.509,10,.052,.04,.021);vent(.196,.497,10,.029,.04,.022)
    contour(action,dark,[[.196,-.044,.02,.042],[.217,-.051,.025,.048],[.416,-.047,.024,.046],[.448,-.041,.013,.04]])
    rib(poly,.222,.417,12,.098,.068,-.013,.007,action)
   }else{
    rail(-.056,.124,.072)
    b(poly,[[.186,-.032,.051,.039],[.218,-.039,.049,.044],[.458,-.033,.049,.042],[.484,-.019,.039,.035]])
    vent(.244,.425,11,.007,.043,.009)
   }
   for(const d of [tip-.124,tip-.058])F(body,blue,0,.015,-d,.05,.093,.017,.007)
  }
  casingPins(-.109,.116,.009,.04);break
 }
 case 70:case 71:case 74:{
  const stub=id===71,bulb=id===74
  tip=bulb?.809:stub?.519:.632;hand=stub?.279:.196;sight=stub?.163:.178;axis=.042;rear=-.023;front=stub?.38:.323
  if(stub){
   butt(wood,-.31,.008);grip(walnut);tube(blue,-.083,.179,.051)
   contour(action,wood,[[.133,-.025,.012,.06],[.159,-.059,.016,.063],[.348,-.042,.015,.057],[.363,-.016,.01,.055]],.7)
   On(action,steel,0,.043,-.314,.064,.411)
   for(let j=0;j<6;j++)On(action,blue,0,.043,-.44-j*.013,.067,.008)
   for(const s of sides)F(body,blue,s*.031,.132,-.191,.009,.129,.015,.003)
   for(let j=0;j<4;j++)F(body,steel,0,.109+j*.019,-.191,.056,.004,.009)
  }else if(bulb){
   tube(blue,-.502,.38,.04);tube(wood,-.43,-.046,.054)
   Ce(body,steel,0,.042,.514,.046,.124,'z',24,.089)
   for(const d of [-.422,-.296,-.147,-.067,.332])tube(blue,d,d+.023,.059)
   contour(feed,olive,[[.336,.004,.079,.039],[.407,-.012,.096,.054],[.558,-.061,.144,.103],[.604,-.058,.14,.1],[.774,.022,.061,.02],[.809,.035,.049,.007]],1,28)
   On(feed,steel,0,.042,-.578,.104,.026);grip(wood);grip(poly,.177)
  }else{
   tube(olive,-.509,.607,.072)
   for(const d of [-.551,.555])tube(dark,d,d+.083,.096)
   for(const d of [-.392,-.34,.236,.485])tube(steel,d,d+.018,.078)
   tube(sand,-.253,-.124,.076);tube(_u(0xd0a949),.369,.414,.074)
   grip(dark);F(body,blue,0,-.029,-.003,.087,.052,.112,.007)
   ou(body,sand,[.058,.004,.384],[.06,.003,-.459],.156,.009,12)
  }
  break
 }
 default:throw Error('Missing art for '+id)
 }
 if(type!==4&&type!==7){
  tube(blue,tip-.046,tip,.021)
  for(const d of [tip-.041,tip-.028,tip-.006])tube(steel,d,d+.004,.023)
 }
 if(part(p,9)){tube(dark,tip-.012,tip+.14,.029);tip+=.14}
 tube(dark,tip-.001,tip+.001,.012)
 if(part(p,7)&&type!==4)grip(dark,hand)
 if(part(p,8)||part(p,14))F(body,poly,0,-.017,.316,.073,.152,.023,.007)
 if(part(p,10)||part(p,18))for(let j=0;j<4;j++)F(body,sand,0,0,-hand+j*.016,.091,.087,.016,.008,0,.084)
 if(part(p,12))ou(body,sand,[.028,0,.21],[.036,0,-hand],.17,.008,14)
 if(part(p,13))F(body,poly,0,.052,.213,.072,.036,.139,.011)
 const dot=part(p,1)||part(p,2)
 if(dot||part(p,3)||part(p,11)||part(p,15)){
  optic=dot?.034:.048;sight=Math.max(sight,type===4?.122:.148);rear=-.057;front=type===4?.057:.153
 }
 if(optic){
  sightTube(body,blue,sight,rear,front,optic,type===3)
  if(id===13){
   for(const s of sides){
    F(body,blue,s*.034,sight-.018,-.126,.015,.052,.17,.006)
    F(body,steel,s*.042,sight-.018,-.094,.003,.022,.08,.001)
    Ce(body,lip,s*.044,sight-.017,-.071,.004,.004,'x')
   }
   F(body,blue,0,.184,-.126,.063,.022,.168,.006)
  }
  // Polished lens bevel with a stepped, knurled outer collar. The central sight stays clear.
  Dd(body,0,sight,-rear+.0011,optic*(type===3?.738:.878),.00175,ze('_visor',0x6997a6))
  const teeth=type===3?28:16
  for(let i=0;i<teeth;i++){
   const a=i*ps/teeth,r=optic+(type===3?.004:.003)
   F(body,i%4?blue:steel,r*Math.cos(a),sight+r*Math.sin(a),-rear-(type===3?.032:.013),.002,.003,type===3?.027:.011,0,0,0,a)
  }
  const n=type===3?8:3
  for(let j=0;j<n;j++){
   const r=optic*(type===3&&j>2&&j<6?.79:1),z=-qt(rear,front,j/(n-1))
   Dd(body,0,sight,z,r,.006,j===0?dark:steel)
   if(j===0||j===n-1)Dd(body,0,sight,z+.002,r-.005,.0018,lip)
  }
  for(const s of sides){
   const d=qt(rear,front,s===1?.19:.79)
   F(body,blue,0,sight-optic-.017,-d,.048,.061,.029,.005)
   if(type===3)Dd(body,0,sight,-d,optic+.002,.007,dark)
  }
  if(type===3){
   Ce(body,blue,0,sight+.049,-.101,.022,.046)
   Ce(body,steel,-.051,sight,-.101,.02,.039,'x')
   for(const s of sides)F(body,blue,0,sight+s*optic*.31,-front,.0012,optic*.55,.001)
   F(body,blue,0,sight,-front,optic*1.35,.0012,.001)
  }
  Mn(body,ze('_glow'),0,sight,-front,.0019,.0019,.0019)
 }else{
  const small=type===4,r=small?.012:id===8?.017:.022
  if(!small)F(body,blue,0,(sight-r+axis)/2,-rear,.037,sight-r-axis+.007,.032,.004)
  if(ring||part(p,4)||id===0||id===5)Dd(body,0,sight,-rear,r,.0047,blue)
  else for(const s of sides){
   F(body,steel,s*r,sight-.009,-rear,.013,.023,.024,.003)
   Mn(body,ze('_glow'),s*r,sight-.004,-rear+.012,.002,.002,.001)
  }
  const low=small?sight-.021:axis
  F(body,blue,0,(sight+low)/2-.005,-front,small?.007:.011,sight-low,.013,.002)
  Mn(body,ze('_glow'),0,sight-.003,-front+.006,.0023,.003,.002)
  if(!small)F(body,blue,0,(sight+axis)/2-.011,-front,.021,sight-axis-.013,.021,.004)
  if(ring||part(p,4)||id===0||id===5){
   for(const s of sides){
    const z=-rear+.002,x=s*(r+.009)
    F(body,blue,x,sight-.012,z,.007,.037,.022,.003,0,.11)
    Ce(body,steel,x,sight-.006,z,.008,.012,'x',14)
    Ce(body,dark,x+s*.006,sight-.006,z,.004,.002,'x',6)
   }
  }
  if(ring||id===8)Dd(body,0,sight,-front,.027,.004,steel)
  else if(!small)for(const s of sides)Qs(body,steel,[s*.007,sight-.031,-front],[s*.025,sight+.013,-front],.004)
 }
 for(const piece of [body,feed,action])yu(piece)
 Object.assign(g,{feed,action,tip,hand,palm,sight,axis,optic})
 return g
}
function dress(p,rig){
 const tag=[p.kit,...(p.slot?[p.load.parts[2]]:p.load.parts.slice(0,2))].join('-')
 if(rig.outfit===tag)return
 if(rig.cover)rig.cover.removeFromParent()
 if(!wardrobe.has(tag)){
  if(wardrobe.size>=7){
   const key=wardrobe.keys().next().value,old=wardrobe.get(key)
   old.removeFromParent();old.traverse(c=>c.geometry?.dispose());wardrobe.delete(key)
   for(const other of $a)if(other.cover===old)other.outfit=null
  }
  wardrobe.set(tag,shell(p))
 }
 rig.outfit=tag;rig.cover=wardrobe.get(tag);rig.root.add(rig.cover)
}
function clearPaint(){
 if(!Cn){vc.value=It.coat;qd.value=0;mu._cloth.color.set(0xffffff)}
}

// The forearm pivots at the wrist, independently of finger curl and thumb roll.
function gloveRig(parent,side){
 const wrist=xt(parent),palm=xt(wrist),fingers=[],thumb=xt(wrist),arm=xt(wrist),upper=xt(parent),tips=[]
 const fabric=tu(0x676448),pad=ru(0x3c413b),black=ru(0x292e29),seam=tu(0xaa9d79)
 Mn(palm,fabric,-.046,-.044,.014,.035,.054,.072,.64,-.17,.23)
 // Reinforcement connects the thumb web and wrist cuff even during the open pose.
 Mn(palm,fabric,-.045,-.036,.043,.034,.044,.047,.39,.22,.17)
 Mn(palm,pad,-.067,-.043,.021,.013,.04,.059,.46,-.23,.24)
 for(let k=0;k<4;k++){
  const z=.04-k*.024,knuckle=xt(wrist,-.031,-.057,z)
  ai(knuckle,fabric,[-.015,.002,0],[.047,-.011,-.006],.014,.012)
  ai(knuckle,pad,[.047,-.011,-.006],[.076,.008,-.009],.012,.011)
  Qs(knuckle,seam,[-.014,.013,.007],[.028,.004,.003],.00145,5)
  Mn(knuckle,pad,.048,-.01,-.006,.014,.014,.013)
  const tip=xt(null,.076,.008,-.009)
  Mn(tip,black,0,.013,-.002,.012,.023,.011,.06,0,.04)
  yu(tip);tips.push(tip)
  Mn(palm,black,-.072,-.054,z,.014,.02,.013,.34,-.21,.16)
  F(palm,seam,-.083,-.049,z,.003,.013,.009,.001,0,0,.16)
  ai(palm,pad,[-.064,-.05,z],[-.035,-.057,z],.015,.013)
  yu(knuckle);knuckle.add(tip);fingers.push(knuckle)
 }
 ai(thumb,fabric,[-.057,-.043,.05],[-.054,.008,.006],.024,.02)
 Mn(thumb,pad,-.053,.012,-.019,.019,.02,.043,-.08,.14,.03)
 Mn(thumb,black,-.048,.012,-.053,.018,.018,.019)
 Qs(thumb,seam,[-.07,.018,.004],[-.066,.022,-.051],.0015)
 // Sleeves have uneven gathered sections, double cuffs and textile seams.
 contour(arm,tu(0x535a47),[[0,-.044,.044,.045],[.057,-.054,.055,.055],[.091,-.057,.06,.061],[.104,-.074,.073,.067],[.126,-.068,.064,.069],[.179,-.074,.082,.076],[.196,-.085,.067,.083],[.229,-.077,.081,.075],[.35,-.092,.082,.094],[.54,-.106,.102,.11]],.96)
 for(const [d,r,len,m] of [[.021,.053,.028,fabric],[.051,.056,.032,pad],[.068,.057,.006,seam],[.082,.06,.022,black],[.114,.069,.015,fabric]])On(arm,m,0,0,-d,r,len)
 F(arm,pad,-.05,.024,-.055,.021,.044,.052,.006,0,0,-.49)
 for(let k=0;k<3;k++)F(arm,seam,-.061,.021+k*.006,-.055,.004,.002,.026)
 for(let j=0;j<8;j++){
  const a=j*.021
  Qs(arm,seam,[-.058-a*.11,.04,-.125-a],[-.059-a*.11,.04,-.137-a],.0011,5)
 }
 for(const z of [.035,.011,-.013,-.037])Qs(palm,seam,[-.083,-.047,z],[-.073,-.025,z-.012],.0013,5)
 for(let j=0;j<14;j++){
  const a=j*.19+.28
  Qs(arm,seam,[Math.cos(a)*.057,Math.sin(a)*.057,-.061],[Math.cos(a+.118)*.057,Math.sin(a+.118)*.057,-.061],.00135,4)
 }
 for(const piece of [palm,thumb,arm])yu(piece)
 wrist.scale.x=side
 contour(upper,tu(0x4c5546),[[-.028,-.073,.074,.078],[.016,-.102,.093,.086],[.079,-.089,.089,.091],[.124,-.106,.112,.105],[.193,-.092,.09,.098],[.338,-.106,.135,.118]],.94,14)
 yu(upper)
 return {wrist,thumb,arm,fingers,upper,tips}
}
const thirdModels=new Map()
function actorPose(p){
 const m=p.model,id=m.showcase?(p.id?30:Ie.kit):p.kit
 if(!catalog[id])return
 if(m.displayId!==id){
  if(m.weapon)m.weapon.removeFromParent()
  if(!thirdModels.has(id)){
   const obj=shell({kit:id,slot:0,load:baseClass(0)})
   obj.traverse(o=>{if(o.isMesh)o.castShadow=false})
   thirdModels.set(id,obj)
  }
  m.displayId=id;m.weapon=thirdModels.get(id).clone()
  m.arms.add(m.weapon)
  m.weapon.position.set(.096,.014,-.315)
  m.flash.position.z=-.315-thirdModels.get(id).tip
 }
 const slide=p.slide||0,cast=throwMotion(p),run=p.sprint||0
 const reload=p.reload?Math.sin($e*p.reload/catalog[id].refill):0
 m.weapon.visible=!p.meleeOnly&&!p.prop
 m.hip.position.y-=.118*slide+(p.land||0)*.044
 m.upper.rotation.x-=.21*run-.28*slide
 m.upper.rotation.z+=.09*Math.sin(p.bob)*run
 m.arms.rotation.y=.23*reload+.33*run+.21*cast
 m.arms.rotation.z=-.38*reload-.22*run+.12*slide
 m.arms.rotation.x+=.27*reload-.28*run+.59*cast
 for(const [thigh,shin,s] of m.legs){
  thigh.rotation.x=qt(thigh.rotation.x,1.44-s*.27,slide)
  shin.rotation.x=qt(shin.rotation.x-.32*run*Math.max(0,s*Math.cos(p.bob)),s>0?-.27:-1.12,slide)
 }
}

// A hollow, stepped sight housing with inner walls and a clear centre.
function sightTube(body,paint,y,from,to,r,large){
 const a=from,b=to,L=b-a,inner=r*(large?.71:.84)
 const section=large?[[a,r],[a+.016,r+.004],[a+.048,r+.004],[a+.061,r],[a+L*.27,r],[a+L*.33,r*.81],[a+L*.64,r*.81],[a+L*.74,r*1.12],[b-.018,r*1.12],[b,r],[b,inner],[a,inner],[a,r]]
  :[[a,r],[a+.01,r+.003],[b-.01,r+.003],[b,r],[b,inner],[a,inner],[a,r]]
 const pos=[],uv=[],tri=[],n=32
 for(let j=0;j<section.length;j++)for(let k=0;k<n;k++){
  const [d,w]=section[j],angle=ps*k/n
  pos.push(Math.cos(angle)*w,y+Math.sin(angle)*w,-d);uv.push(k/n,d*3)
  if(j){
   const u=(j-1)*n+k,v=(j-1)*n+(k+1)%n
   tri.push(u,u+n,v+n,u,v+n,v)
  }
 }
 const geo=new hn()
 geo.setAttribute('position',new Gt(new Float32Array(pos),3));geo.setAttribute('uv',new Gt(new Float32Array(uv),2))
 geo.setIndex(tri);geo.computeVertexNormals();Vi(body,geo,paint,0,0,0)
}

// Local hand props share the action's equipment ID. The world flight takes over
// exactly at release. Only one prop is retained on each view rig.
function heldItem(id){
 const g=xt(null),metal=_u(0x565e62),black=ru(0x262b29),olive=Wa(0x60684c)
 const stripe=Wa(parseInt(band[id].slice(1),16)),bright=xu(0xafb7b4)
 if(id===2){
  contour(g,metal,[[.018,-.018,.018,.005],[.071,-.021,.017,.005],[.135,-.016,.012,.004],[.194,.002,.003,.001]],.24)
  for(const s of [-1,1]){
   Qs(g,bright,[.004*s,-.017,-.03],[.003*s,-.014,-.136],.002,5)
   Qs(g,bright,[.003*s,-.014,-.136],[0,.002,-.194],.0016,5)
  }
  F(g,metal,0,0,-.016,.026,.065,.013,.004)
  contour(g,black,[[-.116,-.021,.02,.017],[-.101,-.017,.017,.014],[.011,-.017,.017,.015]])
  for(let j=0;j<10;j++)On(g,metal,0,0,.013+j*.009,.018,.003)
  Dd(g,0,0,.114,.009,.002,bright)
  g.rotation.set(.93,.36,-.63)
 }else if([4,5,8,17,18].includes(id)){
  F(g,olive,0,0,0,.124,.079,.068,.012)
  for(const s of [-1,1])F(g,black,.039*s,0,0,.019,.083,.071,.003)
  F(g,metal,0,.009,.034,.052,.043,.008,.003)
  F(g,stripe,0,.01,.04,.039,.011,.004)
  for(let j=0;j<3;j++)Ce(g,black,.02*j-.022,.043,0,.008,.018)
 }else if(id<10&&id!==6&&id!==7){
  Mn(g,olive,0,0,0,.046,.059,.046)
  for(let k=-2;k<=2;k++)Ce(g,k===1?stripe:black,0,k*.018,0,.047-.003*k*k,.005,'y',20)
  for(let j=0;j<8;j++){
   const x=.045*Math.sin(j*ps/8),z=.045*Math.cos(j*ps/8)
   Qs(g,black,[x*.81,-.035,z*.81],[x,0,z],.0022)
   Qs(g,black,[x,0,z],[x*.81,.035,z*.81],.0022)
  }
 }else{
  Ce(g,id===6?ze('_visor',0x537040):metal,0,0,0,.038,.128,'y',24)
  Ce(g,stripe,0,.028,0,.039,.014)
  for(const k of [-.064,.061])Ce(g,black,0,k,0,.04,.007)
  for(let k=0;k<6;k++)F(g,black,0,.011-.007*k,.038,.037-.003*k,.003,.002)
 }
 if(![2,4,5,8,17,18].includes(id)){
  Ce(g,black,0,.067,0,.022,.021)
  F(g,metal,.012,.079,0,.064,.011,.025,.003)
  Qs(g,bright,[.038,.079,0],[.051,.001,0],.007,8,.019)
  Dd(g,-.027,.063,0,.018,.0025,bright)
 }
 const wrapper=xt(null);wrapper.add(g);return yu(wrapper)
}
function presentCast(p,rig,hand){
 const slash=p.slashAt>=0&&Vt>=p.slashAt&&Vt<p.slashAt+.42
 const tossing=Vt<p.castEnd&&Vt>=p.castAt
 const idle=p.meleeOnly&&!slash
 if(!slash&&!tossing&&!idle){if(rig.tool)rig.tool.visible=false;return}
 const id=tossing?p.castId:2
 if(rig.toolId!==id){
  if(rig.tool){rig.tool.removeFromParent();rig.tool.traverse(q=>q.geometry?.dispose())}
  rig.tool=heldItem(id);rig.toolId=id;rig.left.add(rig.tool)
 }
 const t=tossing?Le((Vt-p.castAt)/(p.castEnd-p.castAt)):slash?Le((Vt-p.slashAt)/.42):0
 const degree=idle?1:pulse(t,0,.196,.658,1),reach=ease(.19,.59,t)
 const pose=tossing?Lt(-.183+.145*reach,-.135+.117*reach,-.347-.256*reach):
  Lt(-.133+.4*reach,-.142+Math.sin(t*$e)*.122,-.395-.151*Math.sin(t*$e))
 const inv=rig.root.quaternion.clone().invert()
 pose.sub(rig.root.position).applyQuaternion(inv)
 hand.wrist.position.lerp(pose,degree)
 const spin=hand.spin||(hand.spin=xt(null))
 spin.rotation.set(.16+reach*.78,-.31+reach*.74,-.12+reach*.51)
 spin.quaternion.premultiply(inv)
 hand.wrist.quaternion.slerp(spin.quaternion,degree)
 const open=tossing?pulse(t,.312,.48,.68,.87):0
 hand.fingers.forEach((finger,i)=>finger.rotation.z=-open*(.92-i*.083))
 hand.thumb.rotation.x=-open*.46
 rig.tool.visible=idle||t>.038&&t<(tossing?1/2.48:.936)
 rig.tool.position.copy(hand.wrist.position)
 rig.tool.quaternion.copy(hand.wrist.quaternion)
 rig.tool.rotation.z+=tossing&&id===2?-.47:0
 if(tossing&&t>=1/2.48){
  const a=match.areas.find(e=>e.kind==='throw'&&e.by===p.id&&e.power===id&&Math.abs(e.start-p.castAt-.185)<.01)
  if(!a)return
  const flight=Le((Vt-a.start)/(a.until-a.start))
  if(flight>=handover(a))return
  const u=flight/handover(a),v=flightPoint(a,flight,true)
  if(!v)return
  const d=.487+u*(id===2?.97:1.52),tan=Math.tan((58-5*p.zoom)*$e/360)
  const world=Lt(v.x*d*tan*Et.aspect,v.y*d*tan,-d)
  rig.tool.position.copy(world.sub(rig.root.position).applyQuaternion(inv))
  rig.tool.rotation.x+=u*3.3;rig.tool.rotation.z+=u*1.7
  rig.tool.visible=true
 }
}

// CPU path for browsers without WebGL. Project the same posed, batched meshes and
// rasterise into the colour + depth buffers already used by the yard renderer.
const softBuffers=new WeakMap(),clothPixels=new Map()
function surfaceMap(material,tint){
 const painted=tint&&(material.name==='_metal'||material.name==='_plate'||material.name==='_wood')
 const key=painted?'finish'+tint:material.name
 if(!painted&&!material.map?.image)return null
 if(clothPixels.has(key))return clothPixels.get(key)
 const canvas=Kn(256),ctx=canvas.getContext('2d',{willReadFrequently:true})
 ctx.drawImage(painted?texture(tint).image:material.map.image,0,0,256,256)
 const pixels=new Uint32Array(ctx.getImageData(0,0,256,256).data.buffer)
 if(clothPixels.size>=14)clothPixels.delete(clothPixels.keys().next().value)
 clothPixels.set(key,pixels)
 return pixels
}
function drawHand(p,w,h,pixels,depth){
 uy(p)
 const rig=$a.find(v=>v.root.visible)||$a[catalog[p.kit].rig],root=rig.root
 const fov=(w/h<1?71:58)-(catalog[p.kit].rig===2?21:5)*p.zoom
 const scale=.5*h/Math.tan(fov*$e/360)
 const lightX=-.59*Math.cos(p.yaw)+.31*Math.sin(p.yaw),lightZ=.44*Math.cos(p.yaw)+.35*Math.sin(p.yaw)
 depth.fill(0)
 root.updateMatrixWorld(true)
 root.traverseVisible(o=>{
  if(!o.isMesh)return
  const geo=o.geometry,A=geo.attributes,P=A.position.array,N=A.normal.array,C=A.color.array,T=A.uv.array,I=geo.index.array
  const M=o.matrixWorld.elements,material=o.material
  const tex=surfaceMap(material,rig.tint),tinted=rig.tint&&['_plate','_wood','_metal'].includes(material.name)
  const reflection=material.metalness||0,glow=material.name==='_glow'
  let data=softBuffers.get(geo)
  if(!data){
   const rgb=new Float32Array(C.length)
   for(let i=0;i<C.length;i++)rgb[i]=Math.sqrt(C[i]*255)
   data={rgb,projected:new Float32Array(A.position.count*8)}
   softBuffers.set(geo,data)
  }
  const V=data.projected,colour=data.rgb
  for(let j=0,d=0,u=0;j<P.length;j+=3,d+=8,u+=2){
   const x=P[j],y=P[j+1],z=P[j+2],D=-(M[2]*x+M[6]*y+M[10]*z+M[14])
   if(D<.012){V[d+2]=0;continue}
   const inv=1/D
   V[d]=w*.5+scale*(M[0]*x+M[4]*y+M[8]*z+M[12])*inv
   V[d+1]=h*.5-scale*(M[1]*x+M[5]*y+M[9]*z+M[13])*inv
   V[d+2]=inv
   const a=N[j],b=N[j+1],c=N[j+2],nx=M[0]*a+M[4]*b+M[8]*c,ny=M[1]*a+M[5]*b+M[9]*c,nz=M[2]*a+M[6]*b+M[10]*c
   const light=Math.max(0,nx*lightX+ny*.71+nz*lightZ)
   const lum=.54+.19*ny+.53*light
   const edge=1-Math.min(1,Math.abs(nz)),edge2=edge*edge
   const shine=Math.max(0,light*.65+nz*.49),cube=shine*shine*shine,sixth=cube*cube
   let spec=(.36+reflection)*(.39*edge2*edge2*(ny+1)*29+sixth*sixth*47)
   if(glow)spec=210
   V[d+3]=colour[j]*lum+spec
   V[d+4]=colour[j+1]*lum+spec*1.04
   V[d+5]=colour[j+2]*(lum+.037)+spec*1.12
   if(tex){V[d+6]=T[u]*256*inv;V[d+7]=T[u+1]*256*inv}
  }
  const facing=M[0]*(M[5]*M[10]-M[9]*M[6])-M[4]*(M[1]*M[10]-M[9]*M[2])+M[8]*(M[1]*M[6]-M[5]*M[2])
  for(let j=0;j<I.length;j+=3){
   const a=I[j]*8,b=I[j+1]*8,c=I[j+2]*8
   const A=V[a+2],B=V[b+2],C=V[c+2]
   if(!A||!B||!C)continue
   const x=V[a],y=V[a+1],bx=V[b],by=V[b+1],cx=V[c],cy=V[c+1]
   const area=(bx-x)*(cy-y)-(by-y)*(cx-x)
   if(area*facing>=-.02)continue
   const x0=Math.max(0,Math.ceil(Math.min(x,bx,cx)-.5)),x1=Math.min(w-1,Math.floor(Math.max(x,bx,cx)-.5))
   const y0=Math.max(0,Math.ceil(Math.min(y,by,cy)-.5)),y1=Math.min(h-1,Math.floor(Math.max(y,by,cy)-.5))
   if(x0>x1||y0>y1)continue
   const dx=(cy-y)/area,dy=(x-cx)/area,ex=(y-by)/area,ey=(bx-x)/area
   // For wide triangles, clip each row to the three edge half-planes
   // before interpolating. Thin diagonals can cover very few pixels of their bounds.
   const span=x1-x0>=12,lx=-dx-ex
   const ru=span&&dx?1/dx:0,rv=span&&ex?1/ex:0,rl=span&&lx?1/lx:0
   for(let iy=y0;iy<=y1;iy++){
    let u=(x0+.5-x)*dx+(iy+.5-y)*dy,v=(x0+.5-x)*ex+(iy+.5-y)*ey
    let left=x0,right=x1
    if(span){
     const uEdge=-(u+.00001)*ru,vEdge=-(v+.00001)*rv,lEdge=-(1.00001-u-v)*rl
     const start=Math.ceil(Math.max(0,dx>0?uEdge:0,ex>0?vEdge:0,lx>0?lEdge:0))
     left+=start
     right=Math.floor(Math.min(x1,dx<0?x0+uEdge:x1,ex<0?x0+vEdge:x1,lx<0?x0+lEdge:x1))
     // Preserve the original sequence of additions at UV seams.
     for(let skip=0;skip<start;skip++){u+=dx;v+=ex}
    }
    for(let ix=left,idx=iy*w+left;ix<=right;ix++,idx++,u+=dx,v+=ex){
     const l=1-u-v
     if(l<-.00001||u<-.00001||v<-.00001)continue
     const z=A*l+B*u+C*v
     if(z<=depth[idx])continue
     depth[idx]=z
     let r=V[a+3]*l+V[b+3]*u+V[c+3]*v,g=V[a+4]*l+V[b+4]*u+V[c+4]*v,bl=V[a+5]*l+V[b+5]*u+V[c+5]*v
     if(tex){
      const tx=(V[a+6]*l+V[b+6]*u+V[c+6]*v)/z,ty=(V[a+7]*l+V[b+7]*u+V[c+7]*v)/z
      const pix=tex[(((-ty)|0)&255)*256+((tx|0)&255)]
      if(tinted){
       const amount=(.26+g*.005)
       r=r*.39+(pix&255)*amount;g=g*.39+((pix>>8)&255)*amount;bl=bl*.39+((pix>>16)&255)*amount
      }else{
       r*=.51+(pix&255)*.0021;g*=.51+((pix>>8)&255)*.0021;bl*=.51+((pix>>16)&255)*.0021
      }
     }
     pixels[idx]=0xff000000|(Math.min(255,bl)<<16)|(Math.min(255,g)<<8)|Math.min(255,r)
    }
   }
  }
 })
 if(!rig.flash.visible)return null
 const m=rig.flash.matrixWorld.elements
 return [w*.5-scale*m[12]/m[14],h*.5+scale*m[13]/m[14]]
}

// Bake soft contact shading for the flat yard floor once per layout.
let lastYard=null,lastCount=-1,occlusion
function yardShade(){
 if(lastYard===kn&&lastCount===kn.length&&occlusion?.map===built)return occlusion
 lastYard=kn;lastCount=kn.length
 const map=occlusion=new Uint8Array(512*512)
 map.map=built
 for(const q of kn){
  const left=(q.l+32)*8,top=(q.t+32)*8,right=left+q.w*8,bottom=top+q.d*8
  for(let y=Math.max(0,Math.floor(top)-9);y<Math.min(512,bottom+9);y++)
   for(let x=Math.max(0,Math.floor(left)-9);x<Math.min(512,right+9);x++){
    const k=512*y+x,dist=Math.hypot(Math.max(left-x,0,x-right),Math.max(top-y,0,y-bottom))
    const darkness=94*Math.max(0,1-dist/9)**2
    map[k]=Math.max(map[k],darkness)
   }
 }
 return map
}

// Request the equipped pair only. Atlas tiles are drawn from the same rigs as WebGL.
const sheets=new Map(),masked=new Map()
function sheet(id){
 if(!catalog[id])return null
 let row=sheets.get(id)
 if(!row||row.retryAt&&performance.now()>=row.retryAt){
  row={image:null}
  row.ready=Mc('pose-'+id).then(image=>{image.kitId=id;return row.image=image}).catch(()=>{
   row.retryAt=performance.now()+15000
   return null
  })
 }else sheets.delete(id)
 sheets.set(id,row)
 if(sheets.size>6)sheets.delete(sheets.keys().next().value)
 return row
}
function tile(ctx,img,j,x,y,w,h,camo=0){
 if(!img)return
 const u=(j%3)*896,v=Math.floor(j/3)*504
 if(!camo){ctx.drawImage(img,u,v,896,504,x,y,w,h);return}
 const key=img.kitId+'-'+j+'-'+camo
 let pc=masked.get(key)
 if(!pc){
  pc=Kn(896,504)
  const c=pc.getContext('2d')
  c.drawImage(img,u,v,896,504,0,0,896,504)
  c.globalCompositeOperation='source-atop'
  c.fillStyle='#'+paintColours[camo];c.globalAlpha=.27;c.fillRect(0,0,896,504)
  c.fillStyle=c.createPattern(texture(camo).image,'repeat')
  c.globalAlpha=.34;c.fillRect(0,0,896,504)
  if(masked.size>=8)masked.delete(masked.keys().next().value)
  masked.set(key,pc)
 }
 ctx.drawImage(pc,x,y,w,h)
}
function displayKits(){
 for(const canvas of pc('canvas[data-sheet]')){
  const id=+canvas.dataset.sheet
  sheet(id).ready.then(img=>{
   if(!img||!canvas.isConnected)return
   const c=canvas.getContext('2d')
   tile(c,img,5,0,0,896,504,+canvas.dataset.finish)
  })
 }
}
const floorModels=new Map()
function clearFloor(){
 for(const pool of supportPool.values())for(const obj of pool)obj.visible=false
 for(const obj of floorModels.values()){
  obj.removeFromParent()
  obj.paint?.traverse(q=>q.geometry?.dispose())
 }
 floorModels.clear()
}
function floorItems(p){
 if(Cn||!match)return
 supportItems()
 const keep=new Set()
 for(const d of match.drops){
  if(d.tag||d.crate||!catalog[d.kit]||Dt(d,p)>14||keep.size>=12)continue
  keep.add(d.uid)
  let obj=floorModels.get(d.uid)
  if(!obj||obj.kit!==d.kit){
   if(obj){obj.removeFromParent();obj.paint.traverse(q=>q.geometry?.dispose())}
   obj=xt(_n);obj.kit=d.kit
   const gun=catalog[d.kit],rig=$a[gun.rig],short=gun.type===4||gun.type===5
   const model=xt(obj);model.rotation.z=$e/2
   obj.paint=shell({kit:d.kit,slot:0,load:baseClass(0)})
   if(obj.paint.glove)obj.paint.glove.visible=false
   model.add(obj.paint)
   obj.scale.setScalar(short?1.55:1.27)
   floorModels.set(d.uid,obj)
  }
  obj.position.set(d.x,(d.y||0)+.105,d.z);obj.rotation.y=d.turn||0
 }
 for(const [key,obj]of floorModels)if(!keep.has(key)){
  obj.removeFromParent();obj.paint.traverse(q=>q.geometry?.dispose());floorModels.delete(key)
 }
}
function throwMotion(p){
 if(!(p.castEnd>Vt))return 0
 const t=Le((Vt-p.castAt)/(p.castEnd-p.castAt))
 return Math.sin(t*$e)**1.45
}

// Keep a small reusable set of world models. Draw calls scale with active support.
const supportPool=new Map()
function supportProp(kind){
 const obj=xt(_n),casework=Wa(0x667052),dark=_u(0x303c40),rubber=ru(0x20282c),tape=tu(0xc9a365)
 if(kind==='crate'){
  F(obj,casework,0,.293,0,.98,.522,.65,.032)
  F(obj,dark,0,.515,0,1.01,.047,.665,.012)
  F(obj,casework,0,.59,0,1.02,.11,.68,.018)
  for(const side of [-1,1]){
   const k=.32*side
   F(obj,tape,k,.34,0,.067,.643,.698,.008)
   for(const e of [-1,1]){
    F(obj,dark,k,.41,e*.351,.086,.091,.019,.007)
    F(obj,rubber,.46*side,.3,e*.316,.063,.591,.068,.011)
    for(let j=0;j<4;j++)F(obj,casework,(.05+j*.056)*side,.302,e*.33,.024,.3,.021,.006)
   }
  }
  F(obj,tape,0,.647,0,.081,.011,.297,.004)
  F(obj,tape,0,.648,0,.277,.011,.078,.004)
 }else if(kind==='guard'){
  for(let j=0;j<3;j++){
   const x=.43*Math.cos(j*ps/3),z=.43*Math.sin(j*ps/3)
   Qs(obj,dark,[0,.62,0],[x,.05,z],.044,10);Ce(obj,rubber,x,.04,z,.085,.08)
  }
  Ce(obj,casework,0,.6,0,.167,.29)
  F(obj,dark,0,.86,0,.53,.31,.5,.052)
  for(const d of [-1,1]){
   F(obj,casework,d*.274,.87,0,.146,.35,.45,.022)
   F(obj,tape,d*.29,.904,0,.137,.041,.46,.008)
  }
  On(obj,rubber,0,.87,-.334,.096,.411)
  Dd(obj,0,.87,-.539,.089,.019,dark)
  F(obj,casework,0,1.066,-.067,.237,.135,.21,.017)
  Mn(obj,cu,0,1.075,-.178,.044,.032,.016)
 }else if(kind==='helicopter'){
  const glass=ze('_visor',0x5c777c)
  Mn(obj,casework,0,0,0,.91,.87,1.97)
  Mn(obj,glass,0,.1,-1.13,.84,.72,1.19)
  Mn(obj,dark,0,-.42,-.95,.79,.45,1.36)
  Mn(obj,casework,0,.72,.12,.62,.4,1.15)
  Qs(obj,dark,[0,.75,0],[0,1.31,0],.085,12)
  Qs(obj,casework,[0,.11,1],[0,.52,4.7],.24,12)
  F(obj,dark,0,.9,4.62,.15,1.51,.59,.06,0,-.28)
  F(obj,casework,0,.47,4.27,2,.12,.44,.035)
  F(obj,tape,0,.46,4,.5,.47,.14,.02)
  for(const k of [-1,1]){
   F(obj,dark,k*.89,.03,.14,.08,.71,1.23,.03)
   F(obj,glass,k*.932,.18,.13,.03,.28,.79,.01)
   F(obj,casework,k*.94,-.16,.14,.044,.31,1.17,.018)
   Mn(obj,casework,k*.78,-.39,.83,.31,.26,.96)
   Mn(obj,dark,k*.47,.74,-.07,.28,.29,.92)
   for(const j of [-1,1])Qs(obj,dark,[k*.65,-.46,j*.7],[k*.94,-1.02,j*.7],.055)
   Qs(obj,dark,[k*.94,-1.02,1.52],[k*.94,-1.02,-1.47],.071)
   Qs(obj,dark,[k*.94,-1.02,-1.47],[k*.94,-.88,-1.78],.071)
   Mn(obj,k>0?cu:Qd,k*.98,.01,.59,.066,.056,.054)
  }
 }else{
  Mn(obj,casework,0,0,0,.74,.71,2.41)
  Mn(obj,ze('_visor',0x42525a),0,.22,-1.31,.69,.55,1.04)
  F(obj,dark,0,-.15,.524,1.22,1,2.63,.14)
  for(const side of [-1,1]){
   F(obj,casework,1.69*side,-.025,.36,2.91,.16,.85,.052,side*.21,0,side*.035)
   Mn(obj,casework,side*1.68,-.194,.183,.32,.32,1.13)
   F(obj,casework,side*.74,.2,2.39,1.65,.12,.57,.04)
   Mn(obj,side===1?cu:Qd,side*3.08,0,.64,.045,.053,.051)
  }
  F(obj,casework,0,.64,2.35,.123,1.24,.67,.038,0,-.33)
 }
 yu(obj)
 if(kind==='helicopter'){
  obj.rotor=xt(obj,0,1.31,0);obj.tail=xt(obj,.21,1,4.63)
  for(let k=0;k<2;k++){
   F(obj.rotor,dark,0,0,0,7.8,.044,.15,.015,k*$e/2)
   F(obj.tail,dark,0,0,0,.064,1.44,.1,.012,0,k*$e/2)
  }
 }
 return obj
}
function supportItems(){
 if(Cn)return
 const used=new Map()
 function get(kind){
  if(!supportPool.has(kind))supportPool.set(kind,[])
  const pool=supportPool.get(kind),n=used.get(kind)||0
  if(n>=24)return
  const model=pool[n]||(pool[n]=supportProp(kind))
  used.set(kind,n+1);model.visible=true;return model
 }
 for(const d of match.drops)if(d.crate){
  const obj=get('crate')
  if(!obj)continue
  obj.position.set(d.x,(d.y||0)+Math.pow(1-Le((Vt-d.born)/.62),2)*5,d.z)
  obj.rotation.y=d.turn
 }
 for(const a of match.areas){
  if(!a.robot||a.hp<=0||a.until<=Vt)continue
  if(a.kind==='guard'){
   const obj=get('guard')
   if(!obj)continue
   obj.position.set(a.x,0,a.z)
   obj.rotation.y=a.trace?Math.atan2(a.x-a.trace.x,a.z-a.trace.z):Math.sin(Vt*1.6)*1.4
  }else if(a.kind==='air'){
   const heli=a.id===7||a.id===12
   const obj=get(heli?'helicopter':'flyover')
   if(!obj)continue
   obj.position.set(a.x,a.y,a.z)
   obj.rotation.set(0,-a.heading,heli?.06:.16)
   obj.scale.setScalar(a.id===12?1.13:heli?.93:.86)
   if(heli){obj.rotor.rotation.y=Vt*37;obj.tail.rotation.x=Vt*45}
  }
 }
 for(const [kind,pool]of supportPool)for(let j=used.get(kind)||0;j<pool.length;j++)pool[j].visible=false
}

const keyName=letter=>(book.bind['Key'+letter]||'Key'+letter).slice(3)
const keyFill='#ffc767',panelInk='rgba(10,18,23,.88)'
function keyCap(label,x,y,active=false){
 mt(x,y,22,21,active?'#172027':'#f1f2ec',3)
 vt(label,x+11,y+11,15,active?'white':'#0e1418','center')
}
// The radio and health bars are drawn from the same entities the simulation uses.
function callFeed(p,w){
 const x=w/2
 let row=0
 for(const call of match.calls){
  const who=Ke[call.by],bad=enemy(p,who),side=who===p?'YOU':bad?'ENEMY':'FRIENDLY'
  const color=bad?'#ff9279':who===p?keyFill:'#83d6ff',y=110+row*29
  const label=streaks[call.id][1].toUpperCase()+(call.down?' DOWN':'')
  const text=side+(who===p?'':'  '+who.name)+'    /    '+label
  fe.save();fe.font='bold 17px Cond'
  const width=Math.ceil(fe.measureText(text).width)+40
  fe.globalAlpha=Le((5-Vt+call.time)*2)
  mt(x-width/2,y,width,26,panelInk,3);mt(x-width/2,y,4,26,color)
  vt(text,x,y+14,17,color,'center')
  fe.restore()
  if(++row===2)break
 }
}
function equipmentHUD(p,w,h){
 const m=match,disabled=p.hack>Vt
 const locked=modeIs(19,12,18,13,14),thin=w<825,base=thin?196:244
 const bottom=h-(pi?73:92),left=w-24-base
 if(!locked){
  const top=thin?192:205
  for(const [i,id] of p.load.perks.entries()){
   const col=['#88daff','#ff9885','#f4da84'][i],y=top+i*29
   const boosted=id===3&&p.sprint>.1||id===25&&p.move>.1||id===22&&p.resisted>Vt||id===20&&!blockedRadar(p)&&Ke.some(q=>enemy(p,q)&&q.hp&&q.safe<=0&&aware(p,q))
   const status=id===9?'−100':id===5?p.load.parts[1]?'×2':'1/2':boosted?id===22?'BLOCK':id===20?'SCAN':id===25?'+4.5%':'ON':''
   mt(24,y,169,26,boosted?col:panelInk,3);mt(24,y,3,26,col)
   vt(i+1,41,y+14,16,boosted?'#101b22':col,'center')
   vt(perks[id][0]+(pro(p,id)?' ★':''),56,y+14,17,boosted?'#101b22':'#f4f6f6')
   vt(status,184,y+14,14,boosted?'#101b22':col,'right')
  }
  const alerts=[]
  if(disabled)alerts.push(['DISRUPTED',p.hack,true])
  if(p.slow>Vt)alerts.push(['SLOWED',p.slow,true])
  for(const a of m.areas){
   if(!a.robot||!a.hp||a.until<=Vt)continue
   const hostile=enemy(p,Ke[a.by])
   if(!alerts.some(r=>r[0]===a.title&&r[2]===hostile))alerts.push([a.title,a.until,hostile,a])
  }
  alerts.sort((a,b)=>Number(b[2])-Number(a[2])||b[1]-a[1])
  const bonus=p.tokens.find(id=>!p.load.streaks.includes(id))
  const start=bottom-117
  const available=Math.floor((start-(bonus!=null?38:0)-(top+96))/26)
  for(let k=0;k<Math.min(4,available,alerts.length);k++){
   const [label,until,bad,a]=alerts[k],y=top+95+k*26
   const col=bad?'#ff997b':'#8ddaef'
   const angle=a?mi(Math.atan2(a.x-p.x,p.z-a.z)-p.yaw):0
   const dir=!a?'!':angle<-.32?'◀':angle>.32?'▶':a.kind==='air'?'▲':'◆'
   mt(24,y,thin?185:209,24,panelInk,3)
   vt(dir,40,y+13,12,col,'center','bold FONTpx sans-serif')
   vt(label,54,y+13,16,col)
   vt(Math.ceil(until-Vt)+'s',thin?201:225,y+13,15,col,'right')
  }
  if(!blockedRadar(p)&&activeSupport(p,0)){
   const r=w<740?53:69
   fe.save();fe.translate(23+r,23+r);fe.rotate((Vt%2)*$e)
   fe.beginPath();fe.moveTo(0,0);fe.arc(0,0,r,-1.24,0);fe.fillStyle='#7ee4fa30';fe.fill()
   oc(0,0,r,0,'#80efffbd',1.8);fe.restore()
  }
  for(let j=0;j<3;j++){
   const id=p.load.streaks[j],amount=p.tokens.filter(t=>t===id).length,need=requirement(p,id)
   const on=!!amount&&!disabled,spent=!on&&p.earned?.includes(id),y=start+j*39
   const ink=on?'#10181c':'#fbf9f2',fill=on?keyFill:panelInk
   mt(24,y,base,34,fill,3);keyCap(String(j+3),30,y+6,on)
   vt(streaks[id][1].toUpperCase(),60,y+18,thin?13:16,ink)
   vt(disabled?'EMP':on?amount>1?'×'+amount:'READY':spent?'USED':p.runScore+'/'+need,base+15,y+18,thin?14:16,on?'#151f22':keyFill,'right')
   mt(24,y+32,base*Le(p.runScore/need),2,on?'white':keyFill)
  }
  if(bonus!=null){mt(24,start-37,base,32,keyFill,3);keyCap(keyName('T'),30,start-32,true);vt(streaks[bonus][1],60,start-20,16,'#13191c')}
  if(p.utilityUntil>Vt){
   mt(left,bottom-178,base,30,panelInk,3)
   vt(p.utilityText,left+base/2,bottom-162,thin?13:15,keyFill,'center')
  }
  for(let j=0;j<2;j++){
   const enabled=p.gear[j]>0,remote=!j&&m.areas.some(a=>a.by===p.id&&a.kind==='remote'&&a.until>Vt)
   const y=bottom-144+40*j
   mt(left,y,base,36,panelInk,3);keyCap(keyName(j?'X':'G'),left+6,y+7)
   gearArt(p.load.gear[j]+10*j,left+46,y+19,.42,-.2)
   vt(remote?'Detonate':items[j][p.load.gear[j]],left+65,y+19,thin?14:17,enabled||remote?'white':'#b5b8bc')
   vt(remote?'ARMED':enabled?'× '+p.gear[j]:'EMPTY',w-33,y+19,thin?12:15,enabled||remote?keyFill:'#c8c8c8','right')
  }
 }else if(!modeIs(19)){
  mt(24,bottom-32,base,28,panelInk,3);vt('FIXED KIT   /   '+modes[m.mode].toUpperCase(),32,bottom-17,13,keyFill)
 }
 if(p.slots.length===2&&!p.meleeOnly&&!p.prop){
  for(const j of [0,1]){
   const id=p.slots[j],active=p.slot===j,y=bottom-63+31*j
   mt(left,y,base,29,active?'#28353df7':panelInk,2)
   mt(left,y,3,29,active?keyFill:'#697982')
   vt((j+1)+'   '+(j?'SECONDARY':'PRIMARY'),left+10,y+15,13,active?keyFill:'#c8d0d4')
   vt(names[id],w-33,y+15,thin?14:16,active?'white':'#c8d0d4','right')
  }
 }
}
const floorIcons=new Map()
function drawDrop(p,d,w,h){
 const v=Lt(d.x,(d.y||0)+.16,d.z).project(Et)
 if(v.z<0||v.z>=1||Math.abs(v.x)>1||v.y < -1.12||v.y>1)return
 const x=w*(1+v.x)/2,y=h*(1-v.y)/2,r=Le(260/(Dt(d,p)+.53),25,142)
 const active=Dt(d,p)<2.8,id=d.kit
 fe.save();fe.translate(x,y);fe.rotate(-.12)
 fe.beginPath();fe.ellipse(0,6,r*.57,r*.1,0,0,ps);fe.fillStyle='#0c111891';fe.fill()
 if(Cn){
  const img=sheets.get(id)?.image
  if(img)tile(fe,img,5,-r*.6,-r*.35,r*1.2,r*.68)
  else{
   const t=catalog[id].type
   if(!floorIcons.has(t))floorIcons.set(t,new Path2D(glyphs[t]))
   fe.save();fe.scale(r/120,r/129);fe.translate(-60,-23)
   fe.lineWidth=3;fe.strokeStyle='#fae7c9';fe.stroke(floorIcons.get(t))
   fe.fillStyle='#21282c';fe.fill(floorIcons.get(t));fe.restore()
  }
 }
 const tint=active?keyFill:'#f6f3e6'
 oc(-r*.39,r*.16,r*.39,r*.16,tint,1.6)
 fe.restore()
 if(active||Dt(d,p)<7.5){
  const cy=y-26-r*.12
  mt(x-58,cy-11,116,22,panelInk,2)
  vt(names[id],x,cy+1,15,tint,'center')
 }
}
const band=['#e4aa40','#e86132','#dadfe5','#f48952','#e5c466','#b1b78a','#eb762c','#e1642c','#d48637','#f3b456','#d5ecfa','#6cbfd9','#eae7de','#c5bba8','#8dceee','#94b461','#e67659','#a7c6d6','#9bd4a3','#71bcea']
function gearArt(id,x,y,scale,spin){
 fe.save();fe.translate(x,y);fe.rotate(spin);fe.scale(scale,scale)
 const tint=band[id],round=[0,1,3,8,9].includes(id)
 if(id===2){
  const edge=fe.createLinearGradient(-7,0,7,0)
  edge.addColorStop(0,'#283336');edge.addColorStop(.48,'#7c8687');edge.addColorStop(.54,'#faf5de');edge.addColorStop(1,'#9cadb5')
  fe.fillStyle=edge;fe.fill(new Path2D('M-6 -9 L-6 -37 L1 -56 Q9 -34 6 -9 Z'))
  mt(-5,-9,10,38,'#232b2b',3);mt(-10,-11,20,4,'#9b9c8f',2)
  for(let j=0;j<6;j++)oc(-4,-3+j*5,4,-5+j*5,'#777b71',2)
  mt(-5,24,10,4,'#aa995f',2)
 }else{
  const radius=round?20:id===4||id===5?24:15
  const g=fe.createLinearGradient(-radius,0,radius,0)
  g.addColorStop(0,'#24292a');g.addColorStop(.27,round?'#90926d':'#a4a9a5');g.addColorStop(.7,round?'#505549':'#525c5d');g.addColorStop(1,'#1f2425')
  mt(-10,-30,20,16,'#333938',4);mt(-9,-31,17,4,'#b5b4a8',1)
  mt(-radius,-20,radius*2,46,g,round?17:6)
  mt(-radius,-9,radius*2,5,tint,1)
  if(round){
   for(const d of [-1,0,1])oc(8*d,-14,8*d,20,'#22292399',2)
   for(let i=-1;i<3;i++)oc(-17,i*9,17,i*9,'#191b1b80',2)
  }else for(let j=0;j<4;j++)mt(-9,j*3+3,15-j*2,1,'#dfded4b5')
  fe.strokeStyle='#dadbd5';fe.lineWidth=2;fe.beginPath();fe.arc(-12,-28,7,0,ps);fe.stroke()
  oc(0,-31,16,-26,'#c7c2b6',4);oc(15,-25,radius+3,3,'#737874',5)
 }
 fe.restore()
}
// The mesh and small distant sprite follow one continuous screen trajectory.
function handover(a){return Math.min(.29,.138/(a.until-a.start))}
function flightPoint(a,t,firstPerson){
 let v
 if(a.power===2)v=bladePosition(a,t)
 else{
  const travel=1-(1-t)**1.55
  const arc=[0,10,11,12].includes(a.power),f=arc?Math.min(1,t*1.32):t
  const rise=arc?Math.max(0,Math.sin((t-.75)*$e*4))*.39:0
  const y=qt(a.from.y,.18,f)+Math.sin(f*$e)*(arc?1.02:.51)+rise
  v=Lt(qt(a.from.x,a.x,travel),y,qt(a.from.z,a.z,travel))
 }
 v.project(Et)
 if(firstPerson){
  const blend=ease(0,handover(a)*1.42,t)
  if(v.z>=1||v.z<=0||!Number.isFinite(v.x))v.set(0,0,.1)
  v.x=qt(-.206,v.x,blend);v.y=qt(-.262,v.y,blend)
 }else if(v.z>=1||v.z<=0||!Number.isFinite(v.x))return null
 return v
}
function flightArt(a,w,h){
 if(Vt<a.start)return
 const t=Le((Vt-a.start)/(a.until-a.start)),ownCast=Ke[a.by]===rt[0]
 if(ownCast&&t<handover(a)&&rt[0].castEnd>Vt&&rt[0].castId===a.power)return
 const v=flightPoint(a,t,ownCast)
 if(!v)return
 const x=(1+v.x)*w/2,sy=(1-v.y)*h/2
 if(sy>h+32||sy< -32||x< -32||x>w+32)return
 if(a.power===2){
  gearArt(2,x,sy,Le(.28+1.08*(1-t)**3,.26,1.3),t*ps*1.5+.2)
  return
 }
 const size=Le(.12+1.1/(1+Dt(rt[0],a)*t),.19,1.26)
 gearArt(a.power,x,sy,size,t*9.4)
 if(t>.15){
  const col=ownCast?keyFill:enemy(rt[0],Ke[a.by])?'#ff8a6b':'#93defb'
  fe.beginPath();fe.arc(x,sy,14,-$e/2,ps*(1-t)-$e/2);fe.strokeStyle=col;fe.lineWidth=2.5;fe.stroke()
  if(ownCast||Dt(rt[0],a)<6){
   const name=items[+(a.power>=10)][a.power%10]
   mt(x-64,sy-45,128,23,panelInk,3);vt(name,x,sy-33,15,col,'center')
  }
 }
}
function actionArt(p,w,h){

 for(const a of match.areas){
  if(a.robot&&(!a.hp||a.until<=Vt))continue
  if(a.kind==='air'||a.kind==='guard')supportArt(p,a,w,h)
  if(a.trace&&Vt-a.trace.time<.17){
   const u=Lt(a.x,a.y||1.2,a.z).project(Et),v=Lt(a.trace.x,.94,a.trace.z).project(Et)
   if(v.z>0&&v.z<1&&u.z>0&&u.z<1)oc(w*(1+u.x)/2,h*(1-u.y)/2,w*(1+v.x)/2,h*(1-v.y)/2,'#ffe79b',2)
  }
  if(!['gas','heat','mine','sensor','supply','guard','remote','decoy','smoke'].includes(a.kind))continue
  const dist=Dt(p,a)
  if(dist>30||enemy(p,Ke[a.by])&&!(has(p,20)&&dist<12)&&!clearPath(p,a))continue
  const v=Lt(a.x,.28,a.z).project(Et)
  if(v.z<=0||v.z>=1)continue
  const x=w*(1+v.x)/2,y=h*(1-v.y)/2,sz=Le(h/(dist+1),11,185)
  if(a.kind==='gas'||a.kind==='heat'||a.kind==='smoke'){
   for(let i=0;i<9;i++){
    const phase=(Vt*.83+i*.17)%1,xx=x+Math.sin(i*47+phase)*sz*a.r*.6,yy=y-phase*sz*1.72
    const heat=a.kind==='heat',r=sz*(heat?.35:.88)*(.66+phase)
    const g=fe.createRadialGradient(xx,yy,0,xx,yy,r)
    g.addColorStop(0,heat?'#ffbb49cc':a.kind==='smoke'?'#c6c7c5be':'#acbf74ae');g.addColorStop(1,heat?'#e0531100':'#b5b7a400')
    fe.globalAlpha=Math.sin(phase*$e);mt(xx-r,yy-r,r*2,r*2,g);fe.globalAlpha=1
   }
  }else if(a.kind==='guard'){
   if(Cn&&clearPath(p,a))drawSupply(a,w,h,true)
  }else gearArt(a.gear??({supply:18,decoy:13,remote:4}[a.kind]??4),x,y,Le(sz*.004,.16,.9),.22)
 }
}

function drawSupply(d,w,h,guard=false){
 const lift=guard?0:Math.pow(1-Le((Vt-d.born)/.62),2)*5
 const v=Lt(d.x,(d.y||0)+lift,d.z).project(Et)
 if(v.z<=0||v.z>=1)return
 const s=Le(h/(1+Dt(rt[0],d))*.007,.24,2.4)
 fe.save();fe.translate((1+v.x)*w*.5,(1-v.y)*h*.5);fe.scale(s,s)
 if(guard){
  for(const k of [-1,0,1])oc(0,-43,k*31,0,'#303935',6)
  mt(-23,-64,46,27,'#474f40',4);mt(-18,-75,36,14,'#222e31',3)
  _c(0,-67,3,'#ff8351')
 }else{
  mt(-34,-42,68,41,'#3a4638',4);mt(-35,-45,70,13,'#67715a',2)
  for(const d of [-1,1])mt(d*21-3,-45,6,44,'#c59750',1)
  mt(-3,-29,6,21,'#eee3c7');mt(-10,-22,20,6,'#eee3c7')
 }
 fe.restore()
}
// Compatibility renderer projects the same target that WebGL renders in 3D.
function airSilhouette(a,x,y,size,ink){
 const rotor=a.id===7||a.id===12
 fe.save();fe.translate(x,y);fe.scale(size/100,size/100)
 if(Math.cos(a.heading-rt[0].yaw)<0)fe.scale(-1,1)
 const path=(shape,color)=>{fe.fillStyle=color;fe.fill(new Path2D(shape))}
 if(rotor){
  path('M-35 -9 L-25 -19 L5 -17 L18 -9 L64 1 L84 -31 L95 -30 L88 4 L99 10 L53 10 L18 8 L2 23 L-44 23 Q-74 22 -61 5 L-49 -6Z','#1a2426')
  path('M-59 5 L-47 -5 L-23 -6 L-28 6Z','#85a1ac')
  path('M-18 -4 L4 -4 L2 14 L-19 14Z M12 -4 L29 1 L20 10 L11 10Z','#455450')
  oc(-35,20,-26,31,'#18262e',4);oc(1,15,10,31,'#18262e',4);oc(-48,31,14,31,'#18262e',4)
  oc(-11,-15,-11,-27,'#20282a',5)
  const spin=Math.cos(Vt*41)
  oc(-11-90*spin,-31,-11+90*spin,-23,'#151d20',3)
  oc(-11-90*Math.sin(Vt*41),-24,-11+90*Math.sin(Vt*41),-31,'#303734c9',3)
  _c(86,-20,6,ink)
 }else{
  path('M-101 -6 L-12 -16 L-6 -47 L8 -47 L19 -13 L94 -6 L106 5 L22 9 L11 23 L-11 23 L-28 10 L-106 5Z','#1e2c33')
  path('M-12 -14 L0 -33 L13 -14 L10 14 L0 21 L-10 12Z','#536462')
  path('M-9 0 Q0 -12 9 0 L6 11 L-6 11Z','#91aaba')
  for(const side of [-1,1])_c(side*97,1,3.8,ink)
 }
 fe.restore()
}
function supportArt(p,a,w,h){
 const hostile=enemy(p,Ke[a.by]),col=hostile?'#ff896b':'#84dfff'
 const air=a.kind==='air',pos=Lt(a.x,air?a.y:.82,a.z)
 if(!qr(ki(p),pos))return
 const d=pos.distanceTo(ki(p)),v=pos.project(Et)
 if(v.z<=0||v.z>=1||Math.abs(v.x)>1.02||Math.abs(v.y)>1.02){
  if(air&&a.until>Vt){
   const bearing=mi(Math.atan2(a.x-p.x,p.z-a.z)-p.yaw)
   const x=w/2+Le(bearing/1.4,-1,1)*w*.28,y=77
   fe.save();fe.translate(x,y);fe.rotate(bearing)
   fe.beginPath();fe.moveTo(0,-10);fe.lineTo(-7,6);fe.lineTo(0,3);fe.lineTo(7,6);fe.closePath()
   fe.fillStyle=col;fe.strokeStyle=panelInk;fe.lineWidth=2;fe.stroke();fe.fill();fe.restore()
  }
  return
 }
 const x=w*(1+v.x)/2,y=h*(1-v.y)/2
 const size=Le(h/(2*d*Math.tan(Et.fov*$e/360))*(a.id===12?3.4:2.8),16,218)
 if(air&&Cn)airSilhouette(a,x,y,size,col)
 const label=hostile?'ENEMY ':'ALLY '
 const cy=y-size*(air?.52:.45)-22,bar=a.id===7?193:152
 mt(x-bar/2,cy-12,bar,25,panelInk,3)
 vt(label+a.title.toUpperCase(),x,cy+1,15,a.hurt>Vt?'white':col,'center')
 mt(x-bar/2,cy+12,bar,4,'#293233');mt(x-bar/2,cy+12,bar*a.hp/a.maxHp,4,a.hurt>Vt?'white':col)
 if(hostile&&air&&Math.abs(v.x)<.25&&Math.abs(v.y)<.32){
  mt(x-63,y+size*.45+9,126,20,panelInk,2);vt('SHOOT DOWN',x,y+size*.45+20,13,col,'center')
 }
}

// Keep scene history local. Party snapshots carry just the decisive event and
// deadline, so the two clients can play their own recorded views.
function finishReplay(team,endOfMatch){
 const last=match.lastElimination
 if(!last||last.team!==team||Vt-last.time>.16||!Ke[last.id]||historyFrames.length<2)return false
 if(individual()&&last.id!==match.champ)return false
 const final=match.finale={...last,start:Vt,end:Vt+2.62,endOfMatch}
 startWinningView(final)
 return true
}
function startWinningView(final){
 if(!Ke[final.id]||!Ke[final.victim]||historyFrames.length<1)return
 const frames=[...historyFrames,{time:Vt,poses:Ke.map(pose)}]
 replay={id:final.id,time:final.start,frames,win:true,victim:final.victim,weapon:final.weapon}
}
function advanceFinale(){
 if(!match.finale)return false
 if(Vt>=match.finale.end){
  const end=match.finale.endOfMatch
  match.finale=null;replay=null
  if(end)yp()
  else resetRound()
 }
 return true
}
// A replay contains poses only. Temporarily present the recorded world without advancing its simulation.
const poseKeys='x y z yaw pitch kick kicker lean ground crouch move bob flash sprint zoom reload kit slot swap inspect land flinch slide castAt castEnd castId slashAt lastFire hp respawn swayX swayY'.split(' ')
const pose=p=>Object.fromEntries(poseKeys.map(k=>[k,p[k]]))
function recordFrame(){
 if(historyFrames.length&&Vt-historyFrames.at(-1).time<.046)return
 historyFrames.push({time:Vt,poses:Ke.map(pose)})
 if(historyFrames.length>42)historyFrames.shift()
}
function beginReplay(p){
 if(historyFrames.length<3||!p)return
 replay={id:p.id,time:Vt,frames:[...historyFrames,{time:Vt,poses:Ke.map(pose)}]}
}
function render(dt,draw){
 if(rt[0])floorItems(rt[0])
 if(!replay||!replay.win&&(rt[0].hp>0||Vt-replay.time>2)||zn||!Ke[replay.id])return draw(dt)
 const saved=Ke.map(pose),me=rt[0],frames=replay.frames
 const u=Le((Vt-replay.time)/(replay.win?2.25:1.94))
 const pos=replay.win?u*(1.44-.44*u):u
 const r=pos*(frames.length-1),i=Math.floor(r),w=r-i
 try{
  replaying=true
  Ke.forEach((p,j)=>{
   const a=frames[i].poses[j],b=frames[Math.min(i+1,frames.length-1)].poses[j]
   Object.assign(p,a)
   for(const key of ['x','y','z','pitch','bob','move','zoom','crouch','kick','sprint'])p[key]=qt(a[key],b[key],w)
   p.yaw=a.yaw+mi(b.yaw-a.yaw)*w
  })
  rt[0]=Ke[replay.id];draw(dt)
 }finally{
  rt[0]=me;replaying=false
  Ke.forEach((p,j)=>Object.assign(p,saved[j]))
 }
}
const paintColours=words('263035|586747|bda779|66717b|e0e3da|687350|c8a878|9b865d|b69875|bda883|383f42|466244|ae9370|70808c|50624a|a93225|356080|485734|6e795f|776658|5a6b48|ddab4b|bcc4ca|be8045|828f98|222a30|936d49|6c5244|c88f33|544877|e5cc81')
const paintCache=new Map()
function texture(id){
 if(!id)return It.coat
 if(paintCache.has(id))return paintCache.get(id)
 const canvas=Kn(256),ctx=canvas.getContext('2d')
 let seed=id*919+1
 const roll=()=>((seed=seed*16807%2147483647)/2147483647)
 ctx.fillStyle='#'+paintColours[id];ctx.fillRect(0,0,256,256)
 for(let i=0;i<(id>=21?140:210);i++){
  ctx.fillStyle=pick(['#10191888','#f4e5bd53','#080a0e69','#4c422856'],i)
  const x=roll()*256,y=roll()*256
  for(const dx of [-256,0,256])for(const dy of [-256,0,256]){
   if(id>=21){ctx.fillRect(x+dx,y+dy,roll()*35,.42);continue}
   if(id>=11&&id<=13)ctx.fillRect(Math.round(x/9)*9+dx,Math.round(y/9)*9+dy,18,9*(1+Math.floor(roll()*3)))
   else{ctx.beginPath();ctx.ellipse(x+dx,y+dy,7+roll()*31,id>=14&&id<=16?3:5+roll()*10,id>=14&&id<=16?-.68:roll()*2,0,ps);ctx.fill()}
  }
 }
 const tex=new Zn(canvas);tex.colorSpace=zt;tex.wrapS=tex.wrapT=Es;tex.needsUpdate=true
 paintCache.set(id,tex);return tex
}
// All pose progress comes from the existing game clock, including in the killcam.
function ease(a,b,t){
 const u=Le((t-a)/(b-a))
 return u*u*(3-2*u)
}
function pulse(t,a,b,c,d){return ease(a,b,t)*(1-ease(c,d,t))}
// Animation-only timing marks. Pull, re-seat, roll, lateral arc and wrist angle.
const beats={
 0:[.36,.704,.39,.059,-.11],5:[.39,.714,.34,.066,-.14],8:[.405,.759,.49,.073,-.26],
 11:[.374,.681,.46,.053,-.19],13:[.43,.767,-.33,.112,.21],15:[.345,.663,.52,.055,-.17],
 20:[.41,.745,.59,.072,-.14],21:[.372,.796,.44,.108,-.29],25:[.394,.771,.39,.13,-.21],
 30:[.42,.721,.47,.084,-.18],31:[.432,.788,.36,.102,-.219],33:[.408,.71,.44,.071,-.23],
 40:[.36,.67,.51,.066,-.16],42:[.325,.658,.48,.056,-.13],49:[.354,.687,.45,.061,-.11],
 60:[.4,.69,.485,.078,-.12],61:[.38,.75,.48,.125,-.23],64:[.33,.69,.43,.055,-.13],
 70:[.35,.75,.24,.11,.14],71:[.41,.708,.54,.091,-.22],74:[.433,.781,.35,.105,.24]
}
// Solve the two segments in camera space. The wrists stay locked to local grips.
// Convert the forearm back through the mirrored wrist and the upper arm through the root.
function sleeve(p,rig,hand,left,reach){
 const {wrist,arm,upper,tips,fingers}=hand,sign=left?-1:1,root=rig.root
 const inv=root.quaternion.clone().invert()
 const start=arm.position.set(-.052,-.062,.05).clone().multiply(wrist.scale).applyQuaternion(wrist.quaternion)
  .add(wrist.position).applyQuaternion(root.quaternion).add(root.position)
 const anchor=Lt(sign*.229,-.235-.04*p.crouch,.058+.045*p.sprint)
 const axis=anchor.clone().sub(start),length=Math.max(.001,axis.length())
 axis.normalize()
 const fore=Math.max(.291,length*.492),back=Math.max(.314,length*.514)
 const along=Le((length*length+fore*fore-back*back)/(2*length),-fore,fore)
 const pole=Lt(sign*(.55+.23*reach),-.89,.49)
 pole.addScaledVector(axis,-pole.dot(axis)).normalize()
 const elbow=start.clone().addScaledVector(axis,along).addScaledVector(pole,Math.sqrt(Math.max(0,fore*fore-along*along)))
 const local=elbow.clone().sub(start).applyQuaternion(inv).applyQuaternion(wrist.quaternion.clone().invert())
 local.x*=wrist.scale.x
 arm.scale.z=(local.length()+.03)/.54
 arm.quaternion.setFromUnitVectors(Lt(0,0,-1),local.normalize())
 upper.position.copy(elbow).sub(root.position).applyQuaternion(inv)
 const dir=anchor.sub(elbow).applyQuaternion(inv)
 upper.scale.z=(dir.length()+.06)/.338
 upper.quaternion.setFromUnitVectors(Lt(0,0,-1),dir.normalize())
 upper.visible=wrist.visible
 for(let i=0;i<tips.length;i++){
  const flex=fingers[i].rotation.z
  tips[i].rotation.z=.09+flex*.71+(!left&&i===0?.34*p.kick:.025*Math.sin(Vt*2.3+i))
 }
}
const lastPose=new WeakMap()
function look(p,rig){
 const previous=lastPose.get(p)
 const hold=previous?.rig===rig&&previous.outfit===rig.outfit&&p.swap>(part(p,12)?.24:.38)*.57&&p.castEnd<=Vt
 if(!hold)dress(p,rig)
 const id=hold?previous.id:p.kit,g=catalog[id],type=g.type,model=rig.cover
 const trim=[16,17,18,19].find(i=>part(p,i))
 const tint=p.load.camo[p.slot]||(trim?[24,26,5,25][trim-16]:0)
 rig.tint=tint
 if(!Cn){
  vc.value=texture(tint);qd.value=tint?1:0
  mu._cloth.color.set(p.load.skin?palette[p.load.skin]:0xffffff)
 }
 const small=type===4,bull=id===13,heavy=type===7,long=type===3
 const z=p.zoom,h=1-z,motion=Ge.motion/100,walk=p.move*h*motion,step=Math.sin(p.bob)*walk
 const run=p.sprint,slide=p.slide||0,kick=p.kick,cast=throwMotion(p)
 const [pull,seat,angle,arc,bend]=beats[id]
 const t=p.reload?1-p.reload/g.refill:0,tilt=pulse(t,0,pull*.63,seat,1)
 const take=pulse(t,pull*.44,pull,seat-.193,seat),reach=pulse(t,.022,pull*.53,seat-.014,.96)
 const seatTap=pulse(t,seat-.063,seat,seat+.016,seat+.093),weight=Le((1.12-g.mobility)*2.2)
 const sway=Math.sin(Vt*1.51+p.id)*.002*h*motion
 const stepLag=Math.sin(p.bob-.43)*walk*run
 const look=p.inspect?1-p.inspect/1.48:0,expose=pulse(look,0,.31,.64,1),roll=Math.sin(ps*look)*expose
 const slash=p.slashAt>=0&&Vt-p.slashAt<.42
 const swapLeft=Le(p.swap/(part(p,12)?.24:.38))
 const swap=p.castEnd>Vt||slash?0:pulse(1-swapLeft,0,.39,.5,1)
 const old=lastPose.get(p)
 if(old&&old.outfit===old.rig.outfit&&old.rig!==rig&&swapLeft>.57&&swap>0){
  // Keep the outgoing item in view until it has cleared the bottom edge.
  old.rig.root.visible=true;rig.root.visible=false
  old.rig.root.position.copy(old.pos);old.rig.root.position.y-=swap*.49
  old.rig.root.quaternion.copy(old.rot);old.rig.root.rotation.x-=swap*.51
  old.rig.flash.visible=false
 }
 model.visible=!p.meleeOnly
 const breath=Math.sin(Vt*1.73+p.id)*.0021*h
 const recoil=g.pitch*2.52*kick,cycle=Le((Vt-(p.lastFire??-100))/g.rate)
 const chamber=pulse(cycle,.09,.31,.41,.89),pump=id===60?chamber*.086:0
 const baseDepth=small?.363:bull?.477:heavy?.684:id===20?.591:long?.536:.476
 const inspectDepth=small?.391:bull?.52:heavy?.86:long?.83:.687
 const pivot=small?.068:bull?.026:heavy?.154:long?.22:id===60?.252:.138
 const rx=.05*h+recoil-.235*run+(bull?.053:.186)*tilt-.51*swap-.19*cast-.063*slide+.026*seatTap-.015*weight*run+.012*walk*Math.cos(p.bob*2)+.015*p.swayY*h
 const ry=(small?.215:bull?.242:heavy?.126:.168)*h+.02*step+.43*run+(bull?.409:.182)*tilt+.019*p.swayX*h+sway+.021*stepLag
 const rz=-.04*h-.034*step-.22*run-.04*p.swayX+-angle*tilt+.019*stepLag-.02*p.crouch*h+.083*swap+.28*cast+.135*slide+kick*g.twist
 const x=(small?.148:heavy?.224:.171)*h+step*.013+.013*p.swayX*h+(bull?-.041:.019)*tilt+.03*run+sway+.009*stepLag
 const y=qt(small?-.168:heavy?-.254:bull?-.229:-.197,-model.sight,z)+Math.cos(p.bob*2)*walk*.008+breath
 const depth=qt(baseDepth,small?.317:long?.469:baseDepth-.023,z)
 rig.root.position.set(qt(x,pivot+.021*roll,expose),
  qt(y,small?-.035:-.051,expose)-p.land*.018+.008*p.swayY*h-swap*.485-.012*p.crouch*h-.009*seatTap+tilt*(bull?.087:.038)-.059*run-slide*.065-cast*.21-.008*kick,
  -qt(depth,inspectDepth,expose)+recoil*.65-tilt*(bull?.123:.049)+Math.sin(p.bob*2)*walk*.006-.013*roll-.022*weight*run+.01*seatTap)
 rig.root.rotation.set(qt(rx,.089+.116*roll,expose),qt(ry,1.297+.21*roll,expose),qt(rz,-.11+.24*roll,expose),'YXZ')
 const tubeLoad=id===60||id===64,top=bull||id===74
 const travel=tubeLoad?Math.sin(t*ps*(id===60?3:4))*.033*tilt:take*(top?.147:small?-.174:-.223)+seatTap*.009
 const side=-arc*take+.016*take*Math.sin(t*ps)
 model.feed.position.set(side,travel,take*(top?-.047:.062))
 model.feed.rotation.set(take*bend,take*.127,-take*.136)
 model.action.position.z=pump+(small?.05:.024)*kick+.038*pulse(t,seat,seat+.057,seat+.071,.965)
 model.action.rotation.x=id===71?-.466*tilt:0
 if(!rig.support){
  rig.support=gloveRig(rig.left,1)
  rig.main=gloveRig(rig.left,-1)
 }
 const dest=small?-.026:bull?.134:id===20?.182:heavy?-.269:-.126
 const graspY=bull?.111:top?.129:tubeLoad?-.043:heavy?.026:-.106
 for(const [hand,left] of [[rig.main,false],[rig.support,true]]){
  const {wrist,thumb,fingers,arm}=hand
  if(left){
   wrist.position.set(-.006+side-(bull?.016:.054)*reach*(1-take)-.092*cast,qt(model.palm+.047,graspY,reach)+travel,qt(-model.hand+pump,dest,reach)+.036*take)
   wrist.rotation.set(-.155+reach*.31+take*bend,reach*-.47+.11*expose,-.07-reach*(bull?.28:top?1.37:.46))
  }else{
   wrist.position.set(.001,-.049,.019);wrist.rotation.set(1.23,-.11,-.06)
  }
  const loosen=left?Math.sin(reach*$e)+cast*.61+.18*seatTap:0
  thumb.rotation.x=-.35*loosen-.073*roll
  fingers.forEach((finger,i)=>finger.rotation.z=-loosen*(.41+i*.071)-.041*roll)
  if(left)presentCast(p,rig,hand)
  else wrist.visible=!p.meleeOnly
  sleeve(p,rig,hand,left,reach)
 }
 if(!swapLeft&&rig.root.visible){
  const state=old||{pos:Lt(),rot:rig.root.quaternion.clone()}
  state.id=id;state.rig=rig;state.outfit=rig.outfit;state.pos.copy(rig.root.position);state.rot.copy(rig.root.quaternion)
  lastPose.set(p,state)
 }
 const flash=rig.flash
 flash.position.set(0,model.axis,-model.tip-.022);flash.visible=p.flash>0
 flash.material.rotation=Vt*633;flash.scale.setScalar((.25+Math.sin(Vt*40)*.036)*(1-z*.55))
 Tc.intensity=flash.visible?.164:0
 Tc.position.copy(flash.position).applyQuaternion(rig.root.quaternion).add(rig.root.position)
 lc.position.set(-1.3*Math.cos(p.yaw)+Math.sin(p.yaw),2.2,1.1*Math.cos(p.yaw)+Math.sin(p.yaw))
}
function overlay(p,w,h){
 const m=match,c=w/2,b=h/2
 if(replaying){
  mt(0,0,w,56,'#10181deb');mt(0,h-46,w,46,'#10181deb')
  vt(replay.win?'ROUND WINNING KILLCAM':'KILLCAM',24,28,replay.win?21:26,'#ffb758','left',Vr)
  vt(p.name+'   /   '+catalog[p.kit].name,c,28,16,'white','center',An)
  vt('REPLAY',w-24,29,14,'#ffc66b','right',An)
  mt(0,h-46,w*Le((Vt-replay.time)/(replay.win?2.62:2)),3,'#ffc66b')
  if(replay.win){
   drawBanner(p,22,h-119,274,58,'ROUND WINNER')
   vt('ELIMINATED   '+Ke[replay.victim].name,c,h-21,15,'#ffda89','center',An)
  }else vt('RECORDED VIEW',c,h-21,13,'white','center',An)
  return
 }
 if(zn>0)return
 actionArt(p,w,h)
 const dot=(q,label,color='#ffcc60',height=1.6,edge=false)=>{
  const v=Lt(q.x,height,q.z).project(Et)
  if(!Number.isFinite(v.x)||v.z<0||v.z>=1||!edge&&Math.abs(v.x)>.98)return
  const x=Le((v.x+1)*c,53,w-53),y=Le((1-v.y)*b,122,h-112)
  const width=label.length*7.6+18
  mt(x-width/2,y-11,width,22,'#10171dd9',3);vt(label,x,y,12,color,'center',An)
 }
 for(const effect of m.fx){
  const v=Lt(effect.x,effect.y||.8,effect.z).project(Et)
  if(v.z<0||v.z>=1)continue
  const progress=Le((Vt-effect.time)/.48),r=Le(effect.r*h*(.08+progress*.5)/Math.max(2,Dt(effect,p)),4,255)
  const x=c*(1+v.x),y=b*(1-v.y)
  if(effect.blade){
   for(let j=0;j<7;j++)oc(x+Math.cos(j*3)*r,y+Math.sin(j*3)*r,x+Math.cos(j*3)*r*1.62,y+Math.sin(j*3)*r*1.62,'#f6db9e',1.8)
   continue
  }
  const flash=fe.createRadialGradient(x,y,0,x,y,r)
  flash.addColorStop(0,'#fff1a8cc');flash.addColorStop(.44,'#ef8839aa');flash.addColorStop(1,'#67351800')
  fe.globalAlpha=1-progress;mt(x-r,y-r,2*r,2*r,flash);fe.globalAlpha=1
 }
 for(const a of m.areas){
  const ally=!enemy(p,Ke[a.by]),dist=Dt(p,a),color=ally?'#a8e6fa':'#ff977a'
  if(a.robot||a.until<=Vt)continue
  if(a.kind==='throw'){
   flightArt(a,w,h)
  }else if(a.kind==='smoke'){
   const v=Lt(a.x,1.4,a.z).project(Et)
   if(dist<3.8)mt(0,0,w,h,'#acaeacf5')
   else if(v.z>0&&v.z<1){
    const x=(1+v.x)*c,y=(1-v.y)*b,r=h*a.r/dist,gr=fe.createRadialGradient(x,y,0,x,y,r)
    gr.addColorStop(0,'#afb2afff');gr.addColorStop(.55,'#a8adadf8');gr.addColorStop(1,'#969b9c00');mt(x-r,y-r,2*r,2*r,gr)
   }
  }else if(ally||has(p,20)&&dist<12||dist<7&&clearPath(p,a)){
   if(a.kind==='blade'){
    const v=Lt(a.x,Math.max(.23,a.y),a.z).project(Et)
    if(v.z>0&&v.z<1)gearArt(2,c*(1+v.x),b*(1-v.y),.41,1.16)
   }
   const name=a.kind==='blade'?'RECOVER KNIFE':a.gear!=null?items[+(a.gear>=10)][a.gear%10]:({heat:'Fire',remote:'C4',supply:'Field Supply',delayed:'Cluster'}[a.kind]||a.kind)
   dot(a,name.toUpperCase()+(ally?'  '+Math.ceil(a.until-Vt)+'s':''),color,.68)
  }
 }
 for(const [i,site] of m.zones.entries()){
  if(site.dead||modeIs(19)&&i!==m.gate)continue
  const left=m.bomb?.zone===i?' '+Math.ceil(m.bomb.time-Vt)+'s':site.fill>0&&site.fill<1?' '+Math.ceil(site.fill*100)+'%':''
  dot(site,site.label+left,fi[site.owner]||'#ffce71',2.15,true)
 }
 for(const flag of m.flags)if(flag.carrier!==p.id)dot(flag,'FLAG',fi[flag.team],1.12,true)
 if(modeIs(8)&&!m.bomb&&m.caseId!==p.id)dot(Ke[m.caseId]||m.casePos,'CASE','#ffd477',1.1,true)
 if(p.blind>Vt)mt(0,0,w,h,'rgba(245,242,215,'+Le((p.blind-Vt)*1.25)+')')
 for(const d of m.drops){
  if(d.tag||d.crate){
   if(clearPath(p,d)){if(d.crate&&Cn)drawSupply(d,w,h);dot(d,d.tag?'TAG':'SUPPLY',fi[d.team],d.tag?.67:.94)}
  }else if(Dt(d,p)<12&&clearPath(p,d))drawDrop(p,d,w,h)
 }
 if(p.beacon)dot(p.beacon,'NEXT SPAWN','#a9e9ab',.92)
 const status=m.nuke?'TACTICAL NUKE   '+Math.ceil(m.nuke.time-Vt):m.until>Vt&&book.subtitles?m.text:modeIs(2)?'ROUND '+m.round+'    /    '+(m.attack===p.team?'ATTACK':'DEFEND'):modeIs(12)?p.meleeOnly?'INFECTED  /  KNIFE':'SURVIVE':modeIs(18)?p.prop?'PROP  /  HIDE':'HUNT THE CRATES':modeIs(19)?'GATE '+Math.min(10,m.gate+1)+' / 10':modeIs(14)?Math.max(0,3-p.deaths)+' LIVES':individual()?'YOU       /       RIVAL':''
 if(status){mt(c-153,82,306,24,'#10171de6',3);vt(status,c,94,14,'#ffdd93','center',An)}
 callFeed(p,w)
 if(p.hp<=0)return
 const d=nearest(p)
 if(Cn&&d&&!d.crate&&!sheets.has(d.kit))sheet(d.kit)
 if(p.action||d){
  const key=keyName('E'),text=p.action?'HOLD '+key+'   /   '+p.action:key+'   /   '+(d.crate?'CLAIM DROP':p.slots.includes(d.kit)?'REFILL '+catalog[d.kit].name:(slotFor(d.kit)?'SECONDARY':'PRIMARY')+'   →   '+catalog[d.kit].name)
  mt(c-148,b+114,296,33,'#0b1116ea',3);vt(text,c,b+131,16,'#ffe4a1','center',An)
  if(p.action)mt(c-148,b+147,296*Le(p.holding),3,'#ffbe46')
 }
 equipmentHUD(p,w,h)
 streakHUD(p,w,h)
 if(p.zoom>.6&&(part(p,1)||part(p,2)||part(p,4)||part(p,15))){
  _c(c,b,part(p,2)?3:2,'#ff6242')
  if(part(p,4)||part(p,15)){fe.strokeStyle='#fff9';fe.lineWidth=1.5;fe.beginPath();fe.arc(c,b,part(p,4)?10:17,0,ps);fe.stroke()}
 }
}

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

function drawCrate(pixels,depth,w,h,d,x,y,width,height,atlas){
 const side=height*.62,top=y+height-side,left=x+(width-side)/2
 for(let i=Math.max(0,left|0);i<Math.min(w,left+side);i++)for(let j=Math.max(0,top|0);j<Math.min(h,top+side);j++){
  const index=j*w+i
  if(depth[index]<d)continue
  pixels[index]=atlas[Le(Math.floor(512*(i-left)/side),0,511)+512*Le(Math.floor(512*(j-top)/side),0,511)]
  depth[index]=d
 }
}
function obscured(p,q){
 for(const a of match.areas)if(a.kind==='smoke'){
  const x=q.x-p.x,z=q.z-p.z,t=Le(((a.x-p.x)*x+(a.z-p.z)*z)/(x*x+z*z||1))
  if(Math.hypot(p.x+t*x-a.x,p.z+t*z-a.z)<a.r)return true
 }
 return false
}
return {catalog,defaults,has,pro,part,capacity,modeIs,role,individual,enemy,blockedRadar,decoyBlips,trigger,goal,award,ready,spawn,leave,start,moving,action,commands,damage,radar,scanned,scatter,shotReticle,impact,spreadScale,zoomFov,
 atmosphere:()=>Port.effects(match),actorDetail:(p,c)=>Port.actor(p,c,thirdModels.get(p.model.displayId)),mapId:()=>built,sign:()=>maps[built].toUpperCase(),environment,finished,winner,step,canRespawn,displayScore,limit,stat:(p,key)=>{if(own(p))note(key)},drawCrate,obscured,
 inReplay:()=>replaying,overlay,render,look,actorPose,clearPaint,yardShade,drawHand,mapName:()=>maps[match.map].toUpperCase(),modeName:()=>modes[match.mode].toUpperCase(),
 refresh,level,launch,enterQueue,returnToRoom,mount,career,summary,binding,reset:()=>{book=cleanSave();save();refresh()},
 connected:()=>!!partner,send,world,applyWorld,beginReplay,clearEdges,disconnect,social,online:()=>!!account,scheduleSync}

  })();
  jt=District.catalog; jy();
})();
