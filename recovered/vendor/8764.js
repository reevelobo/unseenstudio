// webpack module 8764
const __module = function (t, e, n) {
  "use strict";
  var r = n(9742),
    i = n(645),
    o = n(7300);
  function s() {
    return l.TYPED_ARRAY_SUPPORT ? 2147483647 : 1073741823;
  }
  function a(t, e) {
    if (s() < e) throw new RangeError("Invalid typed array length");
    return (
      l.TYPED_ARRAY_SUPPORT
        ? ((t = new Uint8Array(e)).__proto__ = l.prototype)
        : (null === t && (t = new l(e)), (t.length = e)),
      t
    );
  }
  function l(t, e, n) {
    if (!(l.TYPED_ARRAY_SUPPORT || this instanceof l)) return new l(t, e, n);
    if ("number" == typeof t) {
      if ("string" == typeof e)
        throw new Error("If encoding is specified then the first argument must be a string");
      return h(this, t);
    }
    return u(this, t, e, n);
  }
  function u(t, e, n, r) {
    if ("number" == typeof e) throw new TypeError('"value" argument must not be a number');
    return "undefined" != typeof ArrayBuffer && e instanceof ArrayBuffer
      ? (function (t, e, n, r) {
          if ((e.byteLength, n < 0 || e.byteLength < n))
            throw new RangeError("'offset' is out of bounds");
          if (e.byteLength < n + (r || 0)) throw new RangeError("'length' is out of bounds");
          e =
            void 0 === n && void 0 === r
              ? new Uint8Array(e)
              : void 0 === r
                ? new Uint8Array(e, n)
                : new Uint8Array(e, n, r);
          l.TYPED_ARRAY_SUPPORT ? ((t = e).__proto__ = l.prototype) : (t = d(t, e));
          return t;
        })(t, e, n, r)
      : "string" == typeof e
        ? (function (t, e, n) {
            ("string" == typeof n && "" !== n) || (n = "utf8");
            if (!l.isEncoding(n)) throw new TypeError('"encoding" must be a valid string encoding');
            var r = 0 | f(e, n),
              i = (t = a(t, r)).write(e, n);
            i !== r && (t = t.slice(0, i));
            return t;
          })(t, e, n)
        : (function (t, e) {
            if (l.isBuffer(e)) {
              var n = 0 | p(e.length);
              return 0 === (t = a(t, n)).length || e.copy(t, 0, 0, n), t;
            }
            if (e) {
              if (
                ("undefined" != typeof ArrayBuffer && e.buffer instanceof ArrayBuffer) ||
                "length" in e
              )
                return "number" != typeof e.length || (r = e.length) != r ? a(t, 0) : d(t, e);
              if ("Buffer" === e.type && o(e.data)) return d(t, e.data);
            }
            var r;
            throw new TypeError(
              "First argument must be a string, Buffer, ArrayBuffer, Array, or array-like object.",
            );
          })(t, e);
  }
  function c(t) {
    if ("number" != typeof t) throw new TypeError('"size" argument must be a number');
    if (t < 0) throw new RangeError('"size" argument must not be negative');
  }
  function h(t, e) {
    if ((c(e), (t = a(t, e < 0 ? 0 : 0 | p(e))), !l.TYPED_ARRAY_SUPPORT))
      for (var n = 0; n < e; ++n) t[n] = 0;
    return t;
  }
  function d(t, e) {
    var n = e.length < 0 ? 0 : 0 | p(e.length);
    t = a(t, n);
    for (var r = 0; r < n; r += 1) t[r] = 255 & e[r];
    return t;
  }
  function p(t) {
    if (t >= s())
      throw new RangeError(
        "Attempt to allocate Buffer larger than maximum size: 0x" + s().toString(16) + " bytes",
      );
    return 0 | t;
  }
  function f(t, e) {
    if (l.isBuffer(t)) return t.length;
    if (
      "undefined" != typeof ArrayBuffer &&
      "function" == typeof ArrayBuffer.isView &&
      (ArrayBuffer.isView(t) || t instanceof ArrayBuffer)
    )
      return t.byteLength;
    "string" != typeof t && (t = "" + t);
    var n = t.length;
    if (0 === n) return 0;
    for (var r = !1; ; )
      switch (e) {
        case "ascii":
        case "latin1":
        case "binary":
          return n;
        case "utf8":
        case "utf-8":
        case void 0:
          return z(t).length;
        case "ucs2":
        case "ucs-2":
        case "utf16le":
        case "utf-16le":
          return 2 * n;
        case "hex":
          return n >>> 1;
        case "base64":
          return G(t).length;
        default:
          if (r) return z(t).length;
          (e = ("" + e).toLowerCase()), (r = !0);
      }
  }
  function m(t, e, n) {
    var r = !1;
    if (((void 0 === e || e < 0) && (e = 0), e > this.length)) return "";
    if (((void 0 === n || n > this.length) && (n = this.length), n <= 0)) return "";
    if ((n >>>= 0) <= (e >>>= 0)) return "";
    for (t || (t = "utf8"); ; )
      switch (t) {
        case "hex":
          return R(this, e, n);
        case "utf8":
        case "utf-8":
          return E(this, e, n);
        case "ascii":
          return C(this, e, n);
        case "latin1":
        case "binary":
          return P(this, e, n);
        case "base64":
          return T(this, e, n);
        case "ucs2":
        case "ucs-2":
        case "utf16le":
        case "utf-16le":
          return L(this, e, n);
        default:
          if (r) throw new TypeError("Unknown encoding: " + t);
          (t = (t + "").toLowerCase()), (r = !0);
      }
  }
  function v(t, e, n) {
    var r = t[e];
    (t[e] = t[n]), (t[n] = r);
  }
  function g(t, e, n, r, i) {
    if (0 === t.length) return -1;
    if (
      ("string" == typeof n
        ? ((r = n), (n = 0))
        : n > 2147483647
          ? (n = 2147483647)
          : n < -2147483648 && (n = -2147483648),
      (n = +n),
      isNaN(n) && (n = i ? 0 : t.length - 1),
      n < 0 && (n = t.length + n),
      n >= t.length)
    ) {
      if (i) return -1;
      n = t.length - 1;
    } else if (n < 0) {
      if (!i) return -1;
      n = 0;
    }
    if (("string" == typeof e && (e = l.from(e, r)), l.isBuffer(e)))
      return 0 === e.length ? -1 : _(t, e, n, r, i);
    if ("number" == typeof e)
      return (
        (e &= 255),
        l.TYPED_ARRAY_SUPPORT && "function" == typeof Uint8Array.prototype.indexOf
          ? i
            ? Uint8Array.prototype.indexOf.call(t, e, n)
            : Uint8Array.prototype.lastIndexOf.call(t, e, n)
          : _(t, [e], n, r, i)
      );
    throw new TypeError("val must be string, number or Buffer");
  }
  function _(t, e, n, r, i) {
    var o,
      s = 1,
      a = t.length,
      l = e.length;
    if (
      void 0 !== r &&
      ("ucs2" === (r = String(r).toLowerCase()) ||
        "ucs-2" === r ||
        "utf16le" === r ||
        "utf-16le" === r)
    ) {
      if (t.length < 2 || e.length < 2) return -1;
      (s = 2), (a /= 2), (l /= 2), (n /= 2);
    }
    function u(t, e) {
      return 1 === s ? t[e] : t.readUInt16BE(e * s);
    }
    if (i) {
      var c = -1;
      for (o = n; o < a; o++)
        if (u(t, o) === u(e, -1 === c ? 0 : o - c)) {
          if ((-1 === c && (c = o), o - c + 1 === l)) return c * s;
        } else -1 !== c && (o -= o - c), (c = -1);
    } else
      for (n + l > a && (n = a - l), o = n; o >= 0; o--) {
        for (var h = !0, d = 0; d < l; d++)
          if (u(t, o + d) !== u(e, d)) {
            h = !1;
            break;
          }
        if (h) return o;
      }
    return -1;
  }
  function b(t, e, n, r) {
    n = Number(n) || 0;
    var i = t.length - n;
    r ? (r = Number(r)) > i && (r = i) : (r = i);
    var o = e.length;
    if (o % 2 != 0) throw new TypeError("Invalid hex string");
    r > o / 2 && (r = o / 2);
    for (var s = 0; s < r; ++s) {
      var a = parseInt(e.substr(2 * s, 2), 16);
      if (isNaN(a)) return s;
      t[n + s] = a;
    }
    return s;
  }
  function y(t, e, n, r) {
    return H(z(e, t.length - n), t, n, r);
  }
  function x(t, e, n, r) {
    return H(
      (function (t) {
        for (var e = [], n = 0; n < t.length; ++n) e.push(255 & t.charCodeAt(n));
        return e;
      })(e),
      t,
      n,
      r,
    );
  }
  function w(t, e, n, r) {
    return x(t, e, n, r);
  }
  function S(t, e, n, r) {
    return H(G(e), t, n, r);
  }
  function M(t, e, n, r) {
    return H(
      (function (t, e) {
        for (var n, r, i, o = [], s = 0; s < t.length && !((e -= 2) < 0); ++s)
          (r = (n = t.charCodeAt(s)) >> 8), (i = n % 256), o.push(i), o.push(r);
        return o;
      })(e, t.length - n),
      t,
      n,
      r,
    );
  }
  function T(t, e, n) {
    return 0 === e && n === t.length ? r.fromByteArray(t) : r.fromByteArray(t.slice(e, n));
  }
  function E(t, e, n) {
    n = Math.min(t.length, n);
    for (var r = [], i = e; i < n; ) {
      var o,
        s,
        a,
        l,
        u = t[i],
        c = null,
        h = u > 239 ? 4 : u > 223 ? 3 : u > 191 ? 2 : 1;
      if (i + h <= n)
        switch (h) {
          case 1:
            u < 128 && (c = u);
            break;
          case 2:
            128 == (192 & (o = t[i + 1])) && (l = ((31 & u) << 6) | (63 & o)) > 127 && (c = l);
            break;
          case 3:
            (o = t[i + 1]),
              (s = t[i + 2]),
              128 == (192 & o) &&
                128 == (192 & s) &&
                (l = ((15 & u) << 12) | ((63 & o) << 6) | (63 & s)) > 2047 &&
                (l < 55296 || l > 57343) &&
                (c = l);
            break;
          case 4:
            (o = t[i + 1]),
              (s = t[i + 2]),
              (a = t[i + 3]),
              128 == (192 & o) &&
                128 == (192 & s) &&
                128 == (192 & a) &&
                (l = ((15 & u) << 18) | ((63 & o) << 12) | ((63 & s) << 6) | (63 & a)) > 65535 &&
                l < 1114112 &&
                (c = l);
        }
      null === c
        ? ((c = 65533), (h = 1))
        : c > 65535 &&
          ((c -= 65536), r.push(((c >>> 10) & 1023) | 55296), (c = 56320 | (1023 & c))),
        r.push(c),
        (i += h);
    }
    return (function (t) {
      var e = t.length;
      if (e <= A) return String.fromCharCode.apply(String, t);
      var n = "",
        r = 0;
      for (; r < e; ) n += String.fromCharCode.apply(String, t.slice(r, (r += A)));
      return n;
    })(r);
  }
  (e.lW = l),
    (e.h2 = 50),
    (l.TYPED_ARRAY_SUPPORT =
      void 0 !== n.g.TYPED_ARRAY_SUPPORT
        ? n.g.TYPED_ARRAY_SUPPORT
        : (function () {
            try {
              var t = new Uint8Array(1);
              return (
                (t.__proto__ = {
                  __proto__: Uint8Array.prototype,
                  foo: function () {
                    return 42;
                  },
                }),
                42 === t.foo() &&
                  "function" == typeof t.subarray &&
                  0 === t.subarray(1, 1).byteLength
              );
            } catch (t) {
              return !1;
            }
          })()),
    s(),
    (l.poolSize = 8192),
    (l._augment = function (t) {
      return (t.__proto__ = l.prototype), t;
    }),
    (l.from = function (t, e, n) {
      return u(null, t, e, n);
    }),
    l.TYPED_ARRAY_SUPPORT &&
      ((l.prototype.__proto__ = Uint8Array.prototype),
      (l.__proto__ = Uint8Array),
      "undefined" != typeof Symbol &&
        Symbol.species &&
        l[Symbol.species] === l &&
        Object.defineProperty(l, Symbol.species, { value: null, configurable: !0 })),
    (l.alloc = function (t, e, n) {
      return (function (t, e, n, r) {
        return (
          c(e),
          e <= 0
            ? a(t, e)
            : void 0 !== n
              ? "string" == typeof r
                ? a(t, e).fill(n, r)
                : a(t, e).fill(n)
              : a(t, e)
        );
      })(null, t, e, n);
    }),
    (l.allocUnsafe = function (t) {
      return h(null, t);
    }),
    (l.allocUnsafeSlow = function (t) {
      return h(null, t);
    }),
    (l.isBuffer = function (t) {
      return !(null == t || !t._isBuffer);
    }),
    (l.compare = function (t, e) {
      if (!l.isBuffer(t) || !l.isBuffer(e)) throw new TypeError("Arguments must be Buffers");
      if (t === e) return 0;
      for (var n = t.length, r = e.length, i = 0, o = Math.min(n, r); i < o; ++i)
        if (t[i] !== e[i]) {
          (n = t[i]), (r = e[i]);
          break;
        }
      return n < r ? -1 : r < n ? 1 : 0;
    }),
    (l.isEncoding = function (t) {
      switch (String(t).toLowerCase()) {
        case "hex":
        case "utf8":
        case "utf-8":
        case "ascii":
        case "latin1":
        case "binary":
        case "base64":
        case "ucs2":
        case "ucs-2":
        case "utf16le":
        case "utf-16le":
          return !0;
        default:
          return !1;
      }
    }),
    (l.concat = function (t, e) {
      if (!o(t)) throw new TypeError('"list" argument must be an Array of Buffers');
      if (0 === t.length) return l.alloc(0);
      var n;
      if (void 0 === e) for (e = 0, n = 0; n < t.length; ++n) e += t[n].length;
      var r = l.allocUnsafe(e),
        i = 0;
      for (n = 0; n < t.length; ++n) {
        var s = t[n];
        if (!l.isBuffer(s)) throw new TypeError('"list" argument must be an Array of Buffers');
        s.copy(r, i), (i += s.length);
      }
      return r;
    }),
    (l.byteLength = f),
    (l.prototype._isBuffer = !0),
    (l.prototype.swap16 = function () {
      var t = this.length;
      if (t % 2 != 0) throw new RangeError("Buffer size must be a multiple of 16-bits");
      for (var e = 0; e < t; e += 2) v(this, e, e + 1);
      return this;
    }),
    (l.prototype.swap32 = function () {
      var t = this.length;
      if (t % 4 != 0) throw new RangeError("Buffer size must be a multiple of 32-bits");
      for (var e = 0; e < t; e += 4) v(this, e, e + 3), v(this, e + 1, e + 2);
      return this;
    }),
    (l.prototype.swap64 = function () {
      var t = this.length;
      if (t % 8 != 0) throw new RangeError("Buffer size must be a multiple of 64-bits");
      for (var e = 0; e < t; e += 8)
        v(this, e, e + 7), v(this, e + 1, e + 6), v(this, e + 2, e + 5), v(this, e + 3, e + 4);
      return this;
    }),
    (l.prototype.toString = function () {
      var t = 0 | this.length;
      return 0 === t ? "" : 0 === arguments.length ? E(this, 0, t) : m.apply(this, arguments);
    }),
    (l.prototype.equals = function (t) {
      if (!l.isBuffer(t)) throw new TypeError("Argument must be a Buffer");
      return this === t || 0 === l.compare(this, t);
    }),
    (l.prototype.inspect = function () {
      var t = "",
        n = e.h2;
      return (
        this.length > 0 &&
          ((t = this.toString("hex", 0, n).match(/.{2}/g).join(" ")),
          this.length > n && (t += " ... ")),
        "<Buffer " + t + ">"
      );
    }),
    (l.prototype.compare = function (t, e, n, r, i) {
      if (!l.isBuffer(t)) throw new TypeError("Argument must be a Buffer");
      if (
        (void 0 === e && (e = 0),
        void 0 === n && (n = t ? t.length : 0),
        void 0 === r && (r = 0),
        void 0 === i && (i = this.length),
        e < 0 || n > t.length || r < 0 || i > this.length)
      )
        throw new RangeError("out of range index");
      if (r >= i && e >= n) return 0;
      if (r >= i) return -1;
      if (e >= n) return 1;
      if (this === t) return 0;
      for (
        var o = (i >>>= 0) - (r >>>= 0),
          s = (n >>>= 0) - (e >>>= 0),
          a = Math.min(o, s),
          u = this.slice(r, i),
          c = t.slice(e, n),
          h = 0;
        h < a;
        ++h
      )
        if (u[h] !== c[h]) {
          (o = u[h]), (s = c[h]);
          break;
        }
      return o < s ? -1 : s < o ? 1 : 0;
    }),
    (l.prototype.includes = function (t, e, n) {
      return -1 !== this.indexOf(t, e, n);
    }),
    (l.prototype.indexOf = function (t, e, n) {
      return g(this, t, e, n, !0);
    }),
    (l.prototype.lastIndexOf = function (t, e, n) {
      return g(this, t, e, n, !1);
    }),
    (l.prototype.write = function (t, e, n, r) {
      if (void 0 === e) (r = "utf8"), (n = this.length), (e = 0);
      else if (void 0 === n && "string" == typeof e) (r = e), (n = this.length), (e = 0);
      else {
        if (!isFinite(e))
          throw new Error(
            "Buffer.write(string, encoding, offset[, length]) is no longer supported",
          );
        (e |= 0), isFinite(n) ? ((n |= 0), void 0 === r && (r = "utf8")) : ((r = n), (n = void 0));
      }
      var i = this.length - e;
      if (
        ((void 0 === n || n > i) && (n = i), (t.length > 0 && (n < 0 || e < 0)) || e > this.length)
      )
        throw new RangeError("Attempt to write outside buffer bounds");
      r || (r = "utf8");
      for (var o = !1; ; )
        switch (r) {
          case "hex":
            return b(this, t, e, n);
          case "utf8":
          case "utf-8":
            return y(this, t, e, n);
          case "ascii":
            return x(this, t, e, n);
          case "latin1":
          case "binary":
            return w(this, t, e, n);
          case "base64":
            return S(this, t, e, n);
          case "ucs2":
          case "ucs-2":
          case "utf16le":
          case "utf-16le":
            return M(this, t, e, n);
          default:
            if (o) throw new TypeError("Unknown encoding: " + r);
            (r = ("" + r).toLowerCase()), (o = !0);
        }
    }),
    (l.prototype.toJSON = function () {
      return { type: "Buffer", data: Array.prototype.slice.call(this._arr || this, 0) };
    });
  var A = 4096;
  function C(t, e, n) {
    var r = "";
    n = Math.min(t.length, n);
    for (var i = e; i < n; ++i) r += String.fromCharCode(127 & t[i]);
    return r;
  }
  function P(t, e, n) {
    var r = "";
    n = Math.min(t.length, n);
    for (var i = e; i < n; ++i) r += String.fromCharCode(t[i]);
    return r;
  }
  function R(t, e, n) {
    var r = t.length;
    (!e || e < 0) && (e = 0), (!n || n < 0 || n > r) && (n = r);
    for (var i = "", o = e; o < n; ++o) i += V(t[o]);
    return i;
  }
  function L(t, e, n) {
    for (var r = t.slice(e, n), i = "", o = 0; o < r.length; o += 2)
      i += String.fromCharCode(r[o] + 256 * r[o + 1]);
    return i;
  }
  function k(t, e, n) {
    if (t % 1 != 0 || t < 0) throw new RangeError("offset is not uint");
    if (t + e > n) throw new RangeError("Trying to access beyond buffer length");
  }
  function O(t, e, n, r, i, o) {
    if (!l.isBuffer(t)) throw new TypeError('"buffer" argument must be a Buffer instance');
    if (e > i || e < o) throw new RangeError('"value" argument is out of bounds');
    if (n + r > t.length) throw new RangeError("Index out of range");
  }
  function D(t, e, n, r) {
    e < 0 && (e = 65535 + e + 1);
    for (var i = 0, o = Math.min(t.length - n, 2); i < o; ++i)
      t[n + i] = (e & (255 << (8 * (r ? i : 1 - i)))) >>> (8 * (r ? i : 1 - i));
  }
  function I(t, e, n, r) {
    e < 0 && (e = 4294967295 + e + 1);
    for (var i = 0, o = Math.min(t.length - n, 4); i < o; ++i)
      t[n + i] = (e >>> (8 * (r ? i : 3 - i))) & 255;
  }
  function U(t, e, n, r, i, o) {
    if (n + r > t.length) throw new RangeError("Index out of range");
    if (n < 0) throw new RangeError("Index out of range");
  }
  function F(t, e, n, r, o) {
    return o || U(t, 0, n, 4), i.write(t, e, n, r, 23, 4), n + 4;
  }
  function N(t, e, n, r, o) {
    return o || U(t, 0, n, 8), i.write(t, e, n, r, 52, 8), n + 8;
  }
  (l.prototype.slice = function (t, e) {
    var n,
      r = this.length;
    if (
      ((t = ~~t) < 0 ? (t += r) < 0 && (t = 0) : t > r && (t = r),
      (e = void 0 === e ? r : ~~e) < 0 ? (e += r) < 0 && (e = 0) : e > r && (e = r),
      e < t && (e = t),
      l.TYPED_ARRAY_SUPPORT)
    )
      (n = this.subarray(t, e)).__proto__ = l.prototype;
    else {
      var i = e - t;
      n = new l(i, void 0);
      for (var o = 0; o < i; ++o) n[o] = this[o + t];
    }
    return n;
  }),
    (l.prototype.readUIntLE = function (t, e, n) {
      (t |= 0), (e |= 0), n || k(t, e, this.length);
      for (var r = this[t], i = 1, o = 0; ++o < e && (i *= 256); ) r += this[t + o] * i;
      return r;
    }),
    (l.prototype.readUIntBE = function (t, e, n) {
      (t |= 0), (e |= 0), n || k(t, e, this.length);
      for (var r = this[t + --e], i = 1; e > 0 && (i *= 256); ) r += this[t + --e] * i;
      return r;
    }),
    (l.prototype.readUInt8 = function (t, e) {
      return e || k(t, 1, this.length), this[t];
    }),
    (l.prototype.readUInt16LE = function (t, e) {
      return e || k(t, 2, this.length), this[t] | (this[t + 1] << 8);
    }),
    (l.prototype.readUInt16BE = function (t, e) {
      return e || k(t, 2, this.length), (this[t] << 8) | this[t + 1];
    }),
    (l.prototype.readUInt32LE = function (t, e) {
      return (
        e || k(t, 4, this.length),
        (this[t] | (this[t + 1] << 8) | (this[t + 2] << 16)) + 16777216 * this[t + 3]
      );
    }),
    (l.prototype.readUInt32BE = function (t, e) {
      return (
        e || k(t, 4, this.length),
        16777216 * this[t] + ((this[t + 1] << 16) | (this[t + 2] << 8) | this[t + 3])
      );
    }),
    (l.prototype.readIntLE = function (t, e, n) {
      (t |= 0), (e |= 0), n || k(t, e, this.length);
      for (var r = this[t], i = 1, o = 0; ++o < e && (i *= 256); ) r += this[t + o] * i;
      return r >= (i *= 128) && (r -= Math.pow(2, 8 * e)), r;
    }),
    (l.prototype.readIntBE = function (t, e, n) {
      (t |= 0), (e |= 0), n || k(t, e, this.length);
      for (var r = e, i = 1, o = this[t + --r]; r > 0 && (i *= 256); ) o += this[t + --r] * i;
      return o >= (i *= 128) && (o -= Math.pow(2, 8 * e)), o;
    }),
    (l.prototype.readInt8 = function (t, e) {
      return e || k(t, 1, this.length), 128 & this[t] ? -1 * (255 - this[t] + 1) : this[t];
    }),
    (l.prototype.readInt16LE = function (t, e) {
      e || k(t, 2, this.length);
      var n = this[t] | (this[t + 1] << 8);
      return 32768 & n ? 4294901760 | n : n;
    }),
    (l.prototype.readInt16BE = function (t, e) {
      e || k(t, 2, this.length);
      var n = this[t + 1] | (this[t] << 8);
      return 32768 & n ? 4294901760 | n : n;
    }),
    (l.prototype.readInt32LE = function (t, e) {
      return (
        e || k(t, 4, this.length),
        this[t] | (this[t + 1] << 8) | (this[t + 2] << 16) | (this[t + 3] << 24)
      );
    }),
    (l.prototype.readInt32BE = function (t, e) {
      return (
        e || k(t, 4, this.length),
        (this[t] << 24) | (this[t + 1] << 16) | (this[t + 2] << 8) | this[t + 3]
      );
    }),
    (l.prototype.readFloatLE = function (t, e) {
      return e || k(t, 4, this.length), i.read(this, t, !0, 23, 4);
    }),
    (l.prototype.readFloatBE = function (t, e) {
      return e || k(t, 4, this.length), i.read(this, t, !1, 23, 4);
    }),
    (l.prototype.readDoubleLE = function (t, e) {
      return e || k(t, 8, this.length), i.read(this, t, !0, 52, 8);
    }),
    (l.prototype.readDoubleBE = function (t, e) {
      return e || k(t, 8, this.length), i.read(this, t, !1, 52, 8);
    }),
    (l.prototype.writeUIntLE = function (t, e, n, r) {
      ((t = +t), (e |= 0), (n |= 0), r) || O(this, t, e, n, Math.pow(2, 8 * n) - 1, 0);
      var i = 1,
        o = 0;
      for (this[e] = 255 & t; ++o < n && (i *= 256); ) this[e + o] = (t / i) & 255;
      return e + n;
    }),
    (l.prototype.writeUIntBE = function (t, e, n, r) {
      ((t = +t), (e |= 0), (n |= 0), r) || O(this, t, e, n, Math.pow(2, 8 * n) - 1, 0);
      var i = n - 1,
        o = 1;
      for (this[e + i] = 255 & t; --i >= 0 && (o *= 256); ) this[e + i] = (t / o) & 255;
      return e + n;
    }),
    (l.prototype.writeUInt8 = function (t, e, n) {
      return (
        (t = +t),
        (e |= 0),
        n || O(this, t, e, 1, 255, 0),
        l.TYPED_ARRAY_SUPPORT || (t = Math.floor(t)),
        (this[e] = 255 & t),
        e + 1
      );
    }),
    (l.prototype.writeUInt16LE = function (t, e, n) {
      return (
        (t = +t),
        (e |= 0),
        n || O(this, t, e, 2, 65535, 0),
        l.TYPED_ARRAY_SUPPORT ? ((this[e] = 255 & t), (this[e + 1] = t >>> 8)) : D(this, t, e, !0),
        e + 2
      );
    }),
    (l.prototype.writeUInt16BE = function (t, e, n) {
      return (
        (t = +t),
        (e |= 0),
        n || O(this, t, e, 2, 65535, 0),
        l.TYPED_ARRAY_SUPPORT ? ((this[e] = t >>> 8), (this[e + 1] = 255 & t)) : D(this, t, e, !1),
        e + 2
      );
    }),
    (l.prototype.writeUInt32LE = function (t, e, n) {
      return (
        (t = +t),
        (e |= 0),
        n || O(this, t, e, 4, 4294967295, 0),
        l.TYPED_ARRAY_SUPPORT
          ? ((this[e + 3] = t >>> 24),
            (this[e + 2] = t >>> 16),
            (this[e + 1] = t >>> 8),
            (this[e] = 255 & t))
          : I(this, t, e, !0),
        e + 4
      );
    }),
    (l.prototype.writeUInt32BE = function (t, e, n) {
      return (
        (t = +t),
        (e |= 0),
        n || O(this, t, e, 4, 4294967295, 0),
        l.TYPED_ARRAY_SUPPORT
          ? ((this[e] = t >>> 24),
            (this[e + 1] = t >>> 16),
            (this[e + 2] = t >>> 8),
            (this[e + 3] = 255 & t))
          : I(this, t, e, !1),
        e + 4
      );
    }),
    (l.prototype.writeIntLE = function (t, e, n, r) {
      if (((t = +t), (e |= 0), !r)) {
        var i = Math.pow(2, 8 * n - 1);
        O(this, t, e, n, i - 1, -i);
      }
      var o = 0,
        s = 1,
        a = 0;
      for (this[e] = 255 & t; ++o < n && (s *= 256); )
        t < 0 && 0 === a && 0 !== this[e + o - 1] && (a = 1),
          (this[e + o] = (((t / s) >> 0) - a) & 255);
      return e + n;
    }),
    (l.prototype.writeIntBE = function (t, e, n, r) {
      if (((t = +t), (e |= 0), !r)) {
        var i = Math.pow(2, 8 * n - 1);
        O(this, t, e, n, i - 1, -i);
      }
      var o = n - 1,
        s = 1,
        a = 0;
      for (this[e + o] = 255 & t; --o >= 0 && (s *= 256); )
        t < 0 && 0 === a && 0 !== this[e + o + 1] && (a = 1),
          (this[e + o] = (((t / s) >> 0) - a) & 255);
      return e + n;
    }),
    (l.prototype.writeInt8 = function (t, e, n) {
      return (
        (t = +t),
        (e |= 0),
        n || O(this, t, e, 1, 127, -128),
        l.TYPED_ARRAY_SUPPORT || (t = Math.floor(t)),
        t < 0 && (t = 255 + t + 1),
        (this[e] = 255 & t),
        e + 1
      );
    }),
    (l.prototype.writeInt16LE = function (t, e, n) {
      return (
        (t = +t),
        (e |= 0),
        n || O(this, t, e, 2, 32767, -32768),
        l.TYPED_ARRAY_SUPPORT ? ((this[e] = 255 & t), (this[e + 1] = t >>> 8)) : D(this, t, e, !0),
        e + 2
      );
    }),
    (l.prototype.writeInt16BE = function (t, e, n) {
      return (
        (t = +t),
        (e |= 0),
        n || O(this, t, e, 2, 32767, -32768),
        l.TYPED_ARRAY_SUPPORT ? ((this[e] = t >>> 8), (this[e + 1] = 255 & t)) : D(this, t, e, !1),
        e + 2
      );
    }),
    (l.prototype.writeInt32LE = function (t, e, n) {
      return (
        (t = +t),
        (e |= 0),
        n || O(this, t, e, 4, 2147483647, -2147483648),
        l.TYPED_ARRAY_SUPPORT
          ? ((this[e] = 255 & t),
            (this[e + 1] = t >>> 8),
            (this[e + 2] = t >>> 16),
            (this[e + 3] = t >>> 24))
          : I(this, t, e, !0),
        e + 4
      );
    }),
    (l.prototype.writeInt32BE = function (t, e, n) {
      return (
        (t = +t),
        (e |= 0),
        n || O(this, t, e, 4, 2147483647, -2147483648),
        t < 0 && (t = 4294967295 + t + 1),
        l.TYPED_ARRAY_SUPPORT
          ? ((this[e] = t >>> 24),
            (this[e + 1] = t >>> 16),
            (this[e + 2] = t >>> 8),
            (this[e + 3] = 255 & t))
          : I(this, t, e, !1),
        e + 4
      );
    }),
    (l.prototype.writeFloatLE = function (t, e, n) {
      return F(this, t, e, !0, n);
    }),
    (l.prototype.writeFloatBE = function (t, e, n) {
      return F(this, t, e, !1, n);
    }),
    (l.prototype.writeDoubleLE = function (t, e, n) {
      return N(this, t, e, !0, n);
    }),
    (l.prototype.writeDoubleBE = function (t, e, n) {
      return N(this, t, e, !1, n);
    }),
    (l.prototype.copy = function (t, e, n, r) {
      if (
        (n || (n = 0),
        r || 0 === r || (r = this.length),
        e >= t.length && (e = t.length),
        e || (e = 0),
        r > 0 && r < n && (r = n),
        r === n)
      )
        return 0;
      if (0 === t.length || 0 === this.length) return 0;
      if (e < 0) throw new RangeError("targetStart out of bounds");
      if (n < 0 || n >= this.length) throw new RangeError("sourceStart out of bounds");
      if (r < 0) throw new RangeError("sourceEnd out of bounds");
      r > this.length && (r = this.length), t.length - e < r - n && (r = t.length - e + n);
      var i,
        o = r - n;
      if (this === t && n < e && e < r) for (i = o - 1; i >= 0; --i) t[i + e] = this[i + n];
      else if (o < 1e3 || !l.TYPED_ARRAY_SUPPORT) for (i = 0; i < o; ++i) t[i + e] = this[i + n];
      else Uint8Array.prototype.set.call(t, this.subarray(n, n + o), e);
      return o;
    }),
    (l.prototype.fill = function (t, e, n, r) {
      if ("string" == typeof t) {
        if (
          ("string" == typeof e
            ? ((r = e), (e = 0), (n = this.length))
            : "string" == typeof n && ((r = n), (n = this.length)),
          1 === t.length)
        ) {
          var i = t.charCodeAt(0);
          i < 256 && (t = i);
        }
        if (void 0 !== r && "string" != typeof r) throw new TypeError("encoding must be a string");
        if ("string" == typeof r && !l.isEncoding(r)) throw new TypeError("Unknown encoding: " + r);
      } else "number" == typeof t && (t &= 255);
      if (e < 0 || this.length < e || this.length < n) throw new RangeError("Out of range index");
      if (n <= e) return this;
      var o;
      if (
        ((e >>>= 0), (n = void 0 === n ? this.length : n >>> 0), t || (t = 0), "number" == typeof t)
      )
        for (o = e; o < n; ++o) this[o] = t;
      else {
        var s = l.isBuffer(t) ? t : z(new l(t, r).toString()),
          a = s.length;
        for (o = 0; o < n - e; ++o) this[o + e] = s[o % a];
      }
      return this;
    });
  var B = /[^+\/0-9A-Za-z-_]/g;
  function V(t) {
    return t < 16 ? "0" + t.toString(16) : t.toString(16);
  }
  function z(t, e) {
    var n;
    e = e || 1 / 0;
    for (var r = t.length, i = null, o = [], s = 0; s < r; ++s) {
      if ((n = t.charCodeAt(s)) > 55295 && n < 57344) {
        if (!i) {
          if (n > 56319) {
            (e -= 3) > -1 && o.push(239, 191, 189);
            continue;
          }
          if (s + 1 === r) {
            (e -= 3) > -1 && o.push(239, 191, 189);
            continue;
          }
          i = n;
          continue;
        }
        if (n < 56320) {
          (e -= 3) > -1 && o.push(239, 191, 189), (i = n);
          continue;
        }
        n = 65536 + (((i - 55296) << 10) | (n - 56320));
      } else i && (e -= 3) > -1 && o.push(239, 191, 189);
      if (((i = null), n < 128)) {
        if ((e -= 1) < 0) break;
        o.push(n);
      } else if (n < 2048) {
        if ((e -= 2) < 0) break;
        o.push((n >> 6) | 192, (63 & n) | 128);
      } else if (n < 65536) {
        if ((e -= 3) < 0) break;
        o.push((n >> 12) | 224, ((n >> 6) & 63) | 128, (63 & n) | 128);
      } else {
        if (!(n < 1114112)) throw new Error("Invalid code point");
        if ((e -= 4) < 0) break;
        o.push((n >> 18) | 240, ((n >> 12) & 63) | 128, ((n >> 6) & 63) | 128, (63 & n) | 128);
      }
    }
    return o;
  }
  function G(t) {
    return r.toByteArray(
      (function (t) {
        if (
          (t = (function (t) {
            return t.trim ? t.trim() : t.replace(/^\s+|\s+$/g, "");
          })(t).replace(B, "")).length < 2
        )
          return "";
        for (; t.length % 4 != 0; ) t += "=";
        return t;
      })(t),
    );
  }
  function H(t, e, n, r) {
    for (var i = 0; i < r && !(i + n >= e.length || i >= t.length); ++i) e[i + n] = t[i];
    return i;
  }
};
