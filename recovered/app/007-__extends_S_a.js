// source: 3329.js lines 779-913
class _ extends S.a {
    constructor(e) {
      super(e);
    }
    load(e, t, i, s) {
      void 0 === e && (e = ""),
        void 0 !== this.path && (e = this.path + e),
        (e = this.manager.resolveURL(e));
      const o = this,
        n = b.C.get(e);
      if (void 0 !== n)
        return (
          o.manager.itemStart(e),
          setTimeout(function () {
            t && t(n), o.manager.itemEnd(e);
          }, 0),
          n
        );
      if (void 0 !== T[e]) return void T[e].push({ onLoad: t, onProgress: i, onError: s });
      const r = e.match(/^data:(.*?)(;base64)?,(.*)$/);
      let a;
      if (r) {
        const i = r[1],
          n = !!r[2];
        let a = r[3];
        (a = decodeURIComponent(a)), n && (a = atob(a));
        try {
          let s;
          const n = (this.responseType || "").toLowerCase();
          switch (n) {
            case "arraybuffer":
            case "blob":
              const e = new Uint8Array(a.length);
              for (let t = 0; t < a.length; t++) e[t] = a.charCodeAt(t);
              s = "blob" === n ? new Blob([e.buffer], { type: i }) : e.buffer;
              break;
            case "document":
              const t = new DOMParser();
              s = t.parseFromString(a, i);
              break;
            case "json":
              s = JSON.parse(a);
              break;
            default:
              s = a;
          }
          setTimeout(function () {
            t && t(s), o.manager.itemEnd(e);
          }, 0);
        } catch (t) {
          setTimeout(function () {
            s && s(t), o.manager.itemError(e), o.manager.itemEnd(e);
          }, 0);
        }
      } else {
        (T[e] = []),
          T[e].push({ onLoad: t, onProgress: i, onError: s }),
          (a = new XMLHttpRequest()),
          a.open("GET", e, !0),
          a.addEventListener(
            "load",
            function (t) {
              const i = this.response,
                s = T[e];
              if ((delete T[e], 200 === this.status || 0 === this.status)) {
                0 === this.status && console.warn("THREE.FileLoader: HTTP Status 0 received."),
                  b.C.add(e, i);
                for (let e = 0, t = s.length; e < t; e++) {
                  const t = s[e];
                  t.onLoad && t.onLoad(i);
                }
                o.manager.itemEnd(e);
              } else {
                for (let e = 0, i = s.length; e < i; e++) {
                  const i = s[e];
                  i.onError && i.onError(t);
                }
                o.manager.itemError(e), o.manager.itemEnd(e);
              }
            },
            !1,
          ),
          a.addEventListener(
            "progress",
            function (t) {
              const i = T[e];
              for (let e = 0, s = i.length; e < s; e++) {
                const s = i[e];
                s.onProgress && s.onProgress(t);
              }
            },
            !1,
          ),
          a.addEventListener(
            "error",
            function (t) {
              const i = T[e];
              delete T[e];
              for (let e = 0, s = i.length; e < s; e++) {
                const s = i[e];
                s.onError && s.onError(t);
              }
              o.manager.itemError(e), o.manager.itemEnd(e);
            },
            !1,
          ),
          a.addEventListener(
            "abort",
            function (t) {
              const i = T[e];
              delete T[e];
              for (let e = 0, s = i.length; e < s; e++) {
                const s = i[e];
                s.onError && s.onError(t);
              }
              o.manager.itemError(e), o.manager.itemEnd(e);
            },
            !1,
          ),
          void 0 !== this.responseType && (a.responseType = this.responseType),
          void 0 !== this.withCredentials && (a.withCredentials = this.withCredentials),
          a.overrideMimeType &&
            a.overrideMimeType(void 0 !== this.mimeType ? this.mimeType : "text/plain");
        for (const e in this.requestHeader) a.setRequestHeader(e, this.requestHeader[e]);
        a.send(null);
      }
      return o.manager.itemStart(e), a;
    }
    setResponseType(e) {
      return (this.responseType = e), this;
    }
    setMimeType(e) {
      return (this.mimeType = e), this;
    }
  }
