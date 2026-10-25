// webpack module 634
const __module = function (t, e, n) {
  "use strict";
  n.d(e, {
    a: function () {
      return o;
    },
  });
  class r {
    constructor(t, e, n) {
      const r = this;
      let i,
        o = !1,
        s = 0,
        a = 0;
      const l = [];
      (this.onStart = void 0),
        (this.onLoad = t),
        (this.onProgress = e),
        (this.onError = n),
        (this.itemStart = function (t) {
          a++, !1 === o && void 0 !== r.onStart && r.onStart(t, s, a), (o = !0);
        }),
        (this.itemEnd = function (t) {
          s++,
            void 0 !== r.onProgress && r.onProgress(t, s, a),
            s === a && ((o = !1), void 0 !== r.onLoad && r.onLoad());
        }),
        (this.itemError = function (t) {
          void 0 !== r.onError && r.onError(t);
        }),
        (this.resolveURL = function (t) {
          return i ? i(t) : t;
        }),
        (this.setURLModifier = function (t) {
          return (i = t), this;
        }),
        (this.addHandler = function (t, e) {
          return l.push(t, e), this;
        }),
        (this.removeHandler = function (t) {
          const e = l.indexOf(t);
          return -1 !== e && l.splice(e, 2), this;
        }),
        (this.getHandler = function (t) {
          for (let e = 0, n = l.length; e < n; e += 2) {
            const n = l[e],
              r = l[e + 1];
            if ((n.global && (n.lastIndex = 0), n.test(t))) return r;
          }
          return null;
        });
    }
  }
  const i = new r();
  class o {
    constructor(t) {
      (this.manager = void 0 !== t ? t : i),
        (this.crossOrigin = "anonymous"),
        (this.withCredentials = !1),
        (this.path = ""),
        (this.resourcePath = ""),
        (this.requestHeader = {});
    }
    load() {}
    loadAsync(t, e) {
      const n = this;
      return new Promise(function (r, i) {
        n.load(t, r, e, i);
      });
    }
    parse() {}
    setCrossOrigin(t) {
      return (this.crossOrigin = t), this;
    }
    setWithCredentials(t) {
      return (this.withCredentials = t), this;
    }
    setPath(t) {
      return (this.path = t), this;
    }
    setResourcePath(t) {
      return (this.resourcePath = t), this;
    }
    setRequestHeader(t) {
      return (this.requestHeader = t), this;
    }
  }
};
