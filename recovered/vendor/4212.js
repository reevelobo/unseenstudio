// webpack module 4212
const __module = function (t) {
  var e;
  self,
    (e = function () {
      return (function () {
        var t = {
            672: function (t) {
              const e = {
                html: document.documentElement,
                body: document.body,
                window: { w: window.innerWidth, h: window.innerHeight },
              };
              t.exports = e;
            },
            336: function (t) {
              t.exports = function (t, e) {
                let n = null;
                return function () {
                  clearTimeout(n);
                  const r = arguments,
                    i = this;
                  n = setTimeout(function () {
                    t.apply(i, r);
                  }, e);
                };
              };
            },
          },
          e = {};
        function n(r) {
          var i = e[r];
          if (void 0 !== i) return i.exports;
          var o = (e[r] = { exports: {} });
          return t[r](o, o.exports, n), o.exports;
        }
        (n.n = function (t) {
          var e =
            t && t.__esModule
              ? function () {
                  return t.default;
                }
              : function () {
                  return t;
                };
          return n.d(e, { a: e }), e;
        }),
          (n.d = function (t, e) {
            for (var r in e)
              n.o(e, r) && !n.o(t, r) && Object.defineProperty(t, r, { enumerable: !0, get: e[r] });
          }),
          (n.o = function (t, e) {
            return Object.prototype.hasOwnProperty.call(t, e);
          });
        var r = {};
        return (
          (function () {
            "use strict";
            n.d(r, {
              default: function () {
                return O;
              },
            });
            var t = n(336),
              e = n.n(t),
              i = n(672),
              o = n.n(i);
            function s() {
              if (!(this instanceof s)) return new s();
              (this.size = 0),
                (this.uid = 0),
                (this.selectors = []),
                (this.selectorObjects = {}),
                (this.indexes = Object.create(this.indexes)),
                (this.activeIndexes = []);
            }
            var a = window.document.documentElement,
              l =
                a.matches ||
                a.webkitMatchesSelector ||
                a.mozMatchesSelector ||
                a.oMatchesSelector ||
                a.msMatchesSelector;
            (s.prototype.matchesSelector = function (t, e) {
              return l.call(t, e);
            }),
              (s.prototype.querySelectorAll = function (t, e) {
                return e.querySelectorAll(t);
              }),
              (s.prototype.indexes = []);
            var u = /^#((?:[\w\u00c0-\uFFFF\-]|\\.)+)/g;
            s.prototype.indexes.push({
              name: "ID",
              selector: function (t) {
                var e;
                if ((e = t.match(u))) return e[0].slice(1);
              },
              element: function (t) {
                if (t.id) return [t.id];
              },
            });
            var c = /^\.((?:[\w\u00c0-\uFFFF\-]|\\.)+)/g;
            s.prototype.indexes.push({
              name: "CLASS",
              selector: function (t) {
                var e;
                if ((e = t.match(c))) return e[0].slice(1);
              },
              element: function (t) {
                var e = t.className;
                if (e) {
                  if ("string" == typeof e) return e.split(/\s/);
                  if ("object" == typeof e && "baseVal" in e) return e.baseVal.split(/\s/);
                }
              },
            });
            var h,
              d = /^((?:[\w\u00c0-\uFFFF\-]|\\.)+)/g;
            s.prototype.indexes.push({
              name: "TAG",
              selector: function (t) {
                var e;
                if ((e = t.match(d))) return e[0].toUpperCase();
              },
              element: function (t) {
                return [t.nodeName.toUpperCase()];
              },
            }),
              (s.prototype.indexes.default = {
                name: "UNIVERSAL",
                selector: function () {
                  return !0;
                },
                element: function () {
                  return [!0];
                },
              }),
              (h =
                "function" == typeof window.Map
                  ? window.Map
                  : (function () {
                      function t() {
                        this.map = {};
                      }
                      return (
                        (t.prototype.get = function (t) {
                          return this.map[t + " "];
                        }),
                        (t.prototype.set = function (t, e) {
                          this.map[t + " "] = e;
                        }),
                        t
                      );
                    })());
            var p =
              /((?:\((?:\([^()]+\)|[^()]+)+\)|\[(?:\[[^\[\]]*\]|['"][^'"]*['"]|[^\[\]'"]+)+\]|\\.|[^ >+~,(\[\\]+)+|[>+~])(\s*,\s*)?((?:.|\r|\n)*)/g;
            function f(t, e) {
              var n,
                r,
                i,
                o,
                s,
                a,
                l = (t = t.slice(0).concat(t.default)).length,
                u = e,
                c = [];
              do {
                if ((p.exec(""), (i = p.exec(u)) && ((u = i[3]), i[2] || !u)))
                  for (n = 0; n < l; n++)
                    if ((s = (a = t[n]).selector(i[1]))) {
                      for (r = c.length, o = !1; r--; )
                        if (c[r].index === a && c[r].key === s) {
                          o = !0;
                          break;
                        }
                      o || c.push({ index: a, key: s });
                      break;
                    }
              } while (i);
              return c;
            }
            function m(t, e) {
              var n, r, i;
              for (n = 0, r = t.length; n < r; n++) if (((i = t[n]), e.isPrototypeOf(i))) return i;
            }
            function v(t, e) {
              return t.id - e.id;
            }
            (s.prototype.logDefaultIndexUsed = function () {}),
              (s.prototype.add = function (t, e) {
                var n,
                  r,
                  i,
                  o,
                  s,
                  a,
                  l,
                  u,
                  c = this.activeIndexes,
                  d = this.selectors,
                  p = this.selectorObjects;
                if ("string" == typeof t) {
                  for (
                    p[(n = { id: this.uid++, selector: t, data: e }).id] = n,
                      l = f(this.indexes, t),
                      r = 0;
                    r < l.length;
                    r++
                  )
                    (o = (u = l[r]).key),
                      (s = m(c, (i = u.index))) ||
                        (((s = Object.create(i)).map = new h()), c.push(s)),
                      i === this.indexes.default && this.logDefaultIndexUsed(n),
                      (a = s.map.get(o)) || ((a = []), s.map.set(o, a)),
                      a.push(n);
                  this.size++, d.push(t);
                }
              }),
              (s.prototype.remove = function (t, e) {
                if ("string" == typeof t) {
                  var n,
                    r,
                    i,
                    o,
                    s,
                    a,
                    l,
                    u,
                    c = this.activeIndexes,
                    h = (this.selectors = []),
                    d = this.selectorObjects,
                    p = {},
                    m = 1 === arguments.length;
                  for (n = f(this.indexes, t), i = 0; i < n.length; i++)
                    for (r = n[i], o = c.length; o--; )
                      if (((a = c[o]), r.index.isPrototypeOf(a))) {
                        if ((l = a.map.get(r.key)))
                          for (s = l.length; s--; )
                            (u = l[s]).selector !== t ||
                              (!m && u.data !== e) ||
                              (l.splice(s, 1), (p[u.id] = !0));
                        break;
                      }
                  for (i in p) delete d[i], this.size--;
                  for (i in d) h.push(d[i].selector);
                }
              }),
              (s.prototype.queryAll = function (t) {
                if (!this.selectors.length) return [];
                var e,
                  n,
                  r,
                  i,
                  o,
                  s,
                  a,
                  l,
                  u = {},
                  c = [],
                  h = this.querySelectorAll(this.selectors.join(", "), t);
                for (e = 0, r = h.length; e < r; e++)
                  for (o = h[e], n = 0, i = (s = this.matches(o)).length; n < i; n++)
                    u[(l = s[n]).id]
                      ? (a = u[l.id])
                      : ((a = { id: l.id, selector: l.selector, data: l.data, elements: [] }),
                        (u[l.id] = a),
                        c.push(a)),
                      a.elements.push(o);
                return c.sort(v);
              }),
              (s.prototype.matches = function (t) {
                if (!t) return [];
                var e,
                  n,
                  r,
                  i,
                  o,
                  s,
                  a,
                  l,
                  u,
                  c,
                  h,
                  d = this.activeIndexes,
                  p = {},
                  f = [];
                for (e = 0, i = d.length; e < i; e++)
                  if ((l = (a = d[e]).element(t)))
                    for (n = 0, o = l.length; n < o; n++)
                      if ((u = a.map.get(l[n])))
                        for (r = 0, s = u.length; r < s; r++)
                          !p[(h = (c = u[r]).id)] &&
                            this.matchesSelector(t, c.selector) &&
                            ((p[h] = !0), f.push(c));
                return f.sort(v);
              });
            const g = {},
              _ = {},
              b = ["mouseenter", "mouseleave", "pointerenter", "pointerleave"];
            function y(t) {
              void 0 === _[t] && (_[t] = []);
            }
            function x(t) {
              return "string" == typeof t ? document.querySelectorAll(t) : t;
            }
            function w(t) {
              let e = (function (t, e) {
                const n = [];
                let r = e;
                do {
                  if (1 !== r.nodeType) break;
                  const e = t.matches(r);
                  e.length && n.push({ delegatedTarget: r, stack: e });
                } while ((r = r.parentElement));
                return n;
              })(g[t.type], t.target);
              if (e.length)
                for (let n = 0; n < e.length; n++)
                  for (let r = 0; r < e[n].stack.length; r++)
                    -1 !== b.indexOf(t.type)
                      ? (S(t, e[n].delegatedTarget),
                        t.target === e[n].delegatedTarget && e[n].stack[r].data(t))
                      : (S(t, e[n].delegatedTarget), e[n].stack[r].data(t));
            }
            function S(t, e) {
              Object.defineProperty(t, "currentTarget", {
                configurable: !0,
                enumerable: !0,
                get: () => e,
              });
            }
            function M(t) {
              return JSON.parse(JSON.stringify(t));
            }
            var T = new (class {
              bindAll(t, e) {
                e || (e = Object.getOwnPropertyNames(Object.getPrototypeOf(t)));
                for (let n = 0; n < e.length; n++) t[e[n]] = t[e[n]].bind(t);
              }
              on(t, e, n, r) {
                const i = t.split(" ");
                for (let t = 0; t < i.length; t++)
                  if ("function" != typeof e || void 0 !== n)
                    if ((e.nodeType && 1 === e.nodeType) || e === window || e === document)
                      e.addEventListener(i[t], n, r);
                    else {
                      e = x(e);
                      for (let o = 0; o < e.length; o++) e[o].addEventListener(i[t], n, r);
                    }
                  else y(i[t]), _[i[t]].push(e);
              }
              delegate(t, e, n) {
                const r = t.split(" ");
                for (let t = 0; t < r.length; t++) {
                  let i = g[r[t]];
                  void 0 === i &&
                    ((i = new s()),
                    (g[r[t]] = i),
                    -1 !== b.indexOf(r[t])
                      ? document.addEventListener(r[t], w, !0)
                      : document.addEventListener(r[t], w)),
                    i.add(e, n);
                }
              }
              off(t, e, n, r) {
                const i = t.split(" ");
                for (let t = 0; t < i.length; t++) {
                  if (void 0 === e) {
                    _[i[t]] = [];
                    continue;
                  }
                  if ("function" == typeof e) {
                    y(i[t]);
                    for (let n = 0; n < _[i[t]].length; n++)
                      _[i[t]][n] === e && _[i[t]].splice(n, 1);
                    continue;
                  }
                  const o = g[i[t]];
                  if (void 0 === o || (o.remove(e, n), 0 !== o.size))
                    if (void 0 === e.removeEventListener) {
                      e = x(e);
                      for (let o = 0; o < e.length; o++) e[o].removeEventListener(i[t], n, r);
                    } else e.removeEventListener(i[t], n, r);
                  else
                    delete g[i[t]],
                      -1 !== b.indexOf(i[t])
                        ? document.removeEventListener(i[t], w, !0)
                        : document.removeEventListener(i[t], w);
                }
              }
              emit(t, ...e) {
                !(function (t, e) {
                  if (_[t]) for (let n = 0; n < _[t].length; n++) _[t][n](...e);
                })(t, e);
              }
              debugDelegated() {
                return M(g);
              }
              debugBus() {
                return M(_);
              }
            })();
            function E(t, e, n) {
              return (
                e in t
                  ? Object.defineProperty(t, e, {
                      value: n,
                      enumerable: !0,
                      configurable: !0,
                      writable: !0,
                    })
                  : (t[e] = n),
                t
              );
            }
            class A {
              constructor(t = {}) {
                E(this, "onRaf", () => {
                  T.emit(A.INTERNALRAF),
                    this.options.disableRaf || requestAnimationFrame(this.onRaf);
                }),
                  (this.options = t),
                  this.addEvents();
              }
              addEvents() {
                this.options.disableRaf || requestAnimationFrame(this.onRaf),
                  this.options.disableResize ||
                    T.on(
                      "resize",
                      window,
                      e()(() => {
                        this.onResize();
                      }, 150),
                    ),
                  this.onScroll(),
                  "ontouchstart" in document.documentElement &&
                    ((o().isTouch = !0), this.detectMouse());
              }
              onScroll() {
                T.on(
                  "wheel",
                  window,
                  (t) => {
                    T.emit(A.WHEEL, { event: t });
                  },
                  { passive: !1 },
                ),
                  T.on(
                    "scroll",
                    window,
                    (t) => {
                      T.emit(A.INTERNALSCROLL, { event: t });
                    },
                    { passive: !0 },
                  );
              }
              onResize({ width: t, height: e } = {}) {
                (o().window.w = t || window.innerWidth),
                  (o().window.h = e || window.innerHeight),
                  T.emit(A.RESIZE);
              }
              detectMouse() {
                window.addEventListener("mousemove", function t(e) {
                  (Math.abs(e.movementX) > 0 || Math.abs(e.movementY) > 0) &&
                    ((o().isTouch = !1),
                    T.emit(A.MOUSEDETECTED),
                    window.removeEventListener("mousemove", t));
                });
              }
            }
            function C(t, e, n) {
              return (
                e in t
                  ? Object.defineProperty(t, e, {
                      value: n,
                      enumerable: !0,
                      configurable: !0,
                      writable: !0,
                    })
                  : (t[e] = n),
                t
              );
            }
            E(A, "INTERNALRAF", "raf:internal"),
              E(A, "EXTERNALRAF", "raf:external"),
              E(A, "WHEEL", "wheel"),
              E(A, "INTERNALSCROLL", "scroll:internal"),
              E(A, "EXTERNALSCROLL", "scroll:external"),
              E(A, "RESIZE", "resize"),
              E(A, "MOUSEDETECTED", "mouseDetected"),
              E(A, "SCROLLEND", "scrollEnd");
            class P {
              constructor(t) {
                C(this, "onMouseMove", (t) => {
                  this.mouseDown &&
                    ((this.mousePos = t.clientY),
                    (this.position -= this.prevMousePos - this.mousePos),
                    (this.position = Math.min(Math.max(this.position, 0), this.maxY)),
                    (this.prevMousePos = this.mousePos),
                    (this.controller.targetPos =
                      (this.position / this.maxY) * this.controller.maxScroll),
                    this.controller.clamp(),
                    (this.controller.syncScroll = !0),
                    this.transform(),
                    T.emit(A.EXTERNALSCROLL, -this.controller.targetPos));
                }),
                  C(this, "onMouseDown", (t) => {
                    (this.mousePos = this.prevMousePos = t.clientY),
                      (this.mouseDown = !0),
                      (o().body.style.userSelect = "none"),
                      this.el.classList.add("active");
                  }),
                  C(this, "onMouseUp", () => {
                    (this.mouseDown = !1),
                      o().body.style.removeProperty("user-select"),
                      this.el.classList.remove("active");
                  }),
                  (this.controller = t),
                  this.addHTML(),
                  (this.el = document.querySelector(this.controller.options.scrollbarEl)),
                  (this.handle = document.querySelector(this.controller.options.scrollbarHandleEl)),
                  (this.position = 0),
                  (this.mousePos = 0),
                  (this.prevMousePos = 0),
                  this.addStyles(),
                  this.addEvents();
              }
              transform() {
                let t;
                this.mouseDown
                  ? (t = this.position)
                  : ((t =
                      (-this.controller.targetPos / -this.controller.maxScroll) *
                      (o().window.h - this.handleHeight)),
                    (this.position = t)),
                  (this.handle.style.transform = `translate3d(0, ${t}px, 0)`);
              }
              show() {
                this.el.classList.add("show");
              }
              hide() {
                this.el.classList.remove("show");
              }
              addEvents() {
                T.on("mousedown", this.handle, this.onMouseDown),
                  T.on("mousemove", window, this.onMouseMove),
                  T.on("mouseup", window, this.onMouseUp);
              }
              onResize() {
                (this.scale = (-this.controller.maxScroll + o().window.h) / o().window.h),
                  this.scale <= 1
                    ? (this.handle.style.height = 0)
                    : ((this.trueSize = o().window.h / this.scale),
                      (this.handleHeight = Math.max(this.trueSize, 40)),
                      (this.handle.style.height = `${this.handleHeight}px`),
                      (this.maxY = o().window.h - this.handleHeight));
              }
              addHTML() {
                if (document.querySelector(this.controller.options.scrollbarEl)) return;
                const t = document.createElement("div");
                t.classList.add(this.controller.options.scrollbarEl.substring(1)),
                  (t.innerHTML = `<div class="${this.controller.options.scrollbarHandleEl.substring(1)}"><div></div></div>`),
                  document.body.appendChild(t);
              }
              addStyles() {
                if (
                  !this.controller.options.disableNativeScrollbar &&
                  !this.controller.options.scrollbarStyles
                )
                  return;
                let t = "";
                this.controller.options.disableNativeScrollbar &&
                  (t +=
                    "html{scrollbar-width:none;}body{-ms-overflow-style:none;}body::-webkit-scrollbar{width:0;height:0;}"),
                  this.controller.options.scrollbarStyles &&
                    (t += `${this.controller.options.scrollbarEl} {position:fixed;top:0;right:0;width:20px;height:100%;z-index:900;}.is-touch ${this.controller.options.scrollbarEl} {display:none;}${this.controller.options.scrollbarEl} > div {padding:6px 0;width:10px;height:0;margin:0 auto;visibility:hidden;}${this.controller.options.scrollbarEl} > div > div {width:100%;height:100%;border-radius:10px;opacity:0.3;background-color:#000;}${this.controller.options.scrollbarEl} > div > div:hover {opacity:0.9;}${this.controller.options.scrollbarEl}:hover > div, ${this.controller.options.scrollbarEl}.show > div, ${this.controller.options.scrollbarEl}.active > div {visibility:visible;}${this.controller.options.scrollbarEl}.active > div > div {opacity:0.9;}`);
                const e = document.createElement("style");
                e.styleSheet
                  ? (e.styleSheet.cssText = t)
                  : e.appendChild(document.createTextNode(t)),
                  document.getElementsByTagName("head")[0].appendChild(e);
              }
              destroy() {
                T.off("mousedown", this.handle, this.onMouseDown),
                  T.off("mousemove", window, this.onMouseMove),
                  T.off("mouseup", window, this.onMouseUp);
              }
            }
            function R(t, e, n) {
              return (
                e in t
                  ? Object.defineProperty(t, e, {
                      value: n,
                      enumerable: !0,
                      configurable: !0,
                      writable: !0,
                    })
                  : (t[e] = n),
                t
              );
            }
            class L {
              constructor(t = {}) {
                R(this, "onScroll", ({ event: t }) => {
                  this.scrolling || (this.toggleIframes(), (this.scrolling = !0));
                  const e = this.targetPos;
                  if (o().isTouch || "wheel" !== t.type) {
                    if (this.preventResizeScroll) return void (this.preventResizeScroll = !1);
                    if (this.wheeling) return;
                    o().isTouch && "scrollTop" === this.options.touchScrollType
                      ? (this.targetPos = this.horizontalScroll
                          ? -this.containerElement.scrollLeft
                          : -this.containerElement.scrollTop)
                      : o().isTouch &&
                          "transform" === this.options.touchScrollType &&
                          this.options.lockIOSBrowserUI
                        ? (this.targetPos = this.horizontalScroll
                            ? -document.body.scrollLeft
                            : -document.body.scrollTop)
                        : (this.targetPos = -window.scrollY),
                      o().isTouch &&
                        "transform" !== this.options.touchScrollType &&
                        (this.currentPos = this.targetPos);
                  } else
                    t.preventDefault(),
                      (this.syncScroll = !0),
                      (this.wheeling = !0),
                      (this.targetPos += -1 * t.deltaY);
                  this.clamp(),
                    e !== this.targetPos &&
                      (T.emit(A.EXTERNALSCROLL, -this.targetPos),
                      this.options.customScrollbar && this.scrollbar.show()),
                    this.options.customScrollbar && this.scrollbar.transform();
                }),
                  R(this, "onRAF", () => {
                    if (
                      (this.testFps &&
                        this.options.limitLerpRate &&
                        ((this.time = 0.001 * performance.now()),
                        (this.delta = Math.min(60 * (this.time - this.startTime), 1)),
                        (this.startTime = this.time)),
                      !this.render)
                    )
                      return;
                    Math.abs(this.targetPos - this.currentPos) < 0.5
                      ? ((this.currentPos = this.targetPos),
                        this.scrolling &&
                          !this.syncScroll &&
                          ((this.scrolling = !1),
                          this.options.customScrollbar && this.scrollbar.hide(),
                          this.toggleIframes(!0),
                          T.emit(A.SCROLLEND, -this.targetPos)),
                        this.syncScroll &&
                          (window.scrollTo(0, -this.targetPos),
                          (this.syncScroll = !1),
                          (this.wheeling = !1)))
                      : (this.currentPos +=
                          (this.targetPos - this.currentPos) * this.ease * this.delta);
                    const t = this.horizontalScroll ? this.currentPos : 0,
                      e = this.horizontalScroll ? 0 : this.currentPos;
                    this.applyTransform(t, e),
                      T.emit(A.EXTERNALRAF, {
                        targetPos: -this.targetPos,
                        currentPos: -this.currentPos,
                      });
                  }),
                  R(this, "onResize", () => {
                    if (this.scrollElementsLength > 1) {
                      const t = this.scrollElements[this.scrollElementsLength - 1],
                        e = window.getComputedStyle(t),
                        n = parseFloat(this.horizontalScroll ? e.marginRight : e.marginBottom),
                        r = t.getBoundingClientRect(),
                        i = this.horizontalScroll ? r.right : r.bottom;
                      this.scrollLength = i + n - this.currentPos;
                    } else
                      this.scrollLength = this.horizontalScroll
                        ? this.scrollElements[0].scrollWidth
                        : this.scrollElements[0].scrollHeight;
                    const t = this.horizontalScroll ? o().window.w : o().window.h;
                    (this.maxScroll = this.scrollLength > t ? -(this.scrollLength - t) : 0),
                      this.clamp(),
                      this.firstResize || (this.preventResizeScroll = !0),
                      o().isTouch && this.options.lockIOSBrowserUI
                        ? (this.containerElement.style.height = this.scrollLength + "px")
                        : (o().body.style.height = this.scrollLength + "px"),
                      this.options.customScrollbar && this.scrollbar.onResize(),
                      (this.firstResize = !1);
                  }),
                  R(this, "toggleFixedContainer", () => {
                    this.containerElement.style.position = "static";
                    const t = this.currentPos;
                    this.applyTransform(0, 0),
                      requestAnimationFrame(() => {
                        this.containerElement.style.position = "fixed";
                        const e = this.horizontalScroll ? t : 0,
                          n = this.horizontalScroll ? 0 : t;
                        this.applyTransform(e, n);
                      });
                  }),
                  (this.options = t),
                  (this.targetPos = this.currentPos = this.prevScrollPos = this.maxScroll = 0),
                  (this.enabled = !1),
                  (this.render = !1),
                  (this.scrolling = !1),
                  (this.wheeling = !1),
                  (this.syncScroll = !1),
                  (this.horizontalScroll = !1),
                  (this.firstResize = !0),
                  (this.preventResizeScroll = !1),
                  (this.nativeScroll = !0),
                  (this.ease = o().isTouch ? this.options.touchEase : this.options.ease),
                  (this.originalScrollbarSetting = this.options.customScrollbar),
                  (this.testFps = !0),
                  (this.delta = 1),
                  (this.time = this.startTime = performance.now()),
                  this.setElements(),
                  o().isTouch
                    ? ((this.options.customScrollbar = !1),
                      "transform" === this.options.touchScrollType
                        ? this.setupSmoothScroll()
                        : "scrollTop" === this.options.touchScrollType &&
                          (document.documentElement.classList.add("asscroll-touch"),
                          this.addTouchStyles(),
                          T.on(
                            "scroll",
                            this.containerElement,
                            (t) => {
                              T.emit(A.INTERNALSCROLL, { event: t });
                            },
                            { passive: !0 },
                          )))
                    : this.setupSmoothScroll(),
                  this.addEvents();
              }
              setElements() {
                (this.containerElement =
                  "string" == typeof this.options.containerElement
                    ? document.querySelector(this.options.containerElement)
                    : this.options.containerElement),
                  null === this.containerElement &&
                    console.error("ASScroll: could not find container element"),
                  this.containerElement.setAttribute("asscroll-container", ""),
                  (this.scrollElements =
                    "string" == typeof this.options.scrollElements
                      ? document.querySelectorAll(this.options.scrollElements)
                      : this.options.scrollElements),
                  this.scrollElements.length && (this.scrollElements = [...this.scrollElements]),
                  (this.scrollElements = this.scrollElements.length
                    ? this.scrollElements
                    : [this.containerElement.firstElementChild]),
                  (this.scrollElementsLength = this.scrollElements.length),
                  this.scrollElements.forEach((t) => t.setAttribute("asscroll", ""));
              }
              setupSmoothScroll() {
                (this.nativeScroll = !1),
                  o().isTouch && this.options.lockIOSBrowserUI
                    ? (Object.assign(document.body.style, {
                        position: "fixed",
                        width: "100%",
                        height: "100%",
                        overflowY: "auto",
                      }),
                      (o().html.style.overflow = "hidden"),
                      this.scrollElements.forEach((t) => {
                        t.style.position = "fixed";
                      }),
                      T.on("scroll", document.body, (t) => {
                        T.emit(A.INTERNALSCROLL, { event: t });
                      }))
                    : Object.assign(this.containerElement.style, {
                        position: "fixed",
                        top: "0px",
                        left: "0px",
                        width: "100%",
                        height: "100%",
                        contain: "content",
                      }),
                  this.options.customScrollbar && (this.scrollbar = new P(this)),
                  T.on(A.INTERNALRAF, this.onRAF),
                  T.on(A.RESIZE, this.onResize),
                  this.options.limitLerpRate &&
                    setTimeout(() => {
                      (this.testFps = !1), (this.delta = 0.1 * Math.round(10 * this.delta));
                    }, 2e3);
              }
              applyTransform(t, e) {
                for (let n = 0; n < this.scrollElementsLength; n++)
                  this.scrollElements[n].style.transform = `translate3d(${t}px, ${e}px, 0px)`;
              }
              enable({
                newScrollElements: t = !1,
                reset: e = !1,
                restore: n = !1,
                horizontalScroll: r = !1,
              } = {}) {
                this.enabled ||
                  ((this.enabled = !0),
                  (this.render = !0),
                  (this.horizontalScroll = r),
                  t &&
                    ((this.scrollElements = t.length ? [...t] : [t]),
                    (this.scrollElementsLength = this.scrollElements.length),
                    this.scrollElements.forEach((t) => t.setAttribute("asscroll", "")),
                    o().isTouch &&
                      "transform" === this.options.touchScrollType &&
                      this.options.lockIOSBrowserUI &&
                      this.scrollElements.forEach((t) => {
                        t.style.position = "fixed";
                      })),
                  (this.iframes = this.containerElement.querySelectorAll("iframe")),
                  o().isTouch && "transform" !== this.options.touchScrollType
                    ? ("scrollTop" === this.options.touchScrollType &&
                        this.containerElement.style.removeProperty("overflow"),
                      (this.maxScroll = -this.containerElement.scrollHeight),
                      e && ((this.targetPos = this.currentPos = 0), this.scrollTo(0, !1)))
                    : ((this.firstResize = !0),
                      e && ((this.targetPos = this.currentPos = 0), this.applyTransform(0, 0)),
                      this.onResize()),
                  o().isTouch &&
                    "transform" === this.options.touchScrollType &&
                    this.options.lockIOSBrowserUI &&
                    ((o().body.style.overflowY = "auto"), e && document.body.scrollTo(0, 0)),
                  n && this.scrollTo(this.prevScrollPos, !1),
                  T.on(A.WHEEL, this.onScroll),
                  T.on(A.INTERNALSCROLL, this.onScroll));
              }
              disable({ inputOnly: t = !1 } = {}) {
                this.enabled &&
                  ((this.enabled = !1),
                  t || (this.render = !1),
                  T.off(A.WHEEL, this.onScroll),
                  T.off(A.INTERNALSCROLL, this.onScroll),
                  (this.prevScrollPos = this.targetPos),
                  o().isTouch
                    ? "scrollTop" === this.options.touchScrollType
                      ? (this.containerElement.style.overflow = "hidden")
                      : "transform" === this.options.touchScrollType &&
                        this.options.lockIOSBrowserUI &&
                        (o().body.style.overflowY = "hidden")
                    : (o().body.style.height = "0px"));
              }
              clamp() {
                this.targetPos = Math.max(Math.min(this.targetPos, 0), this.maxScroll);
              }
              scrollTo(t, e = !0) {
                (this.targetPos = t),
                  o().isTouch &&
                    "transform" !== this.options.touchScrollType &&
                    ("scrollTop" === this.options.touchScrollType
                      ? this.horizontalScroll
                        ? this.containerElement.scrollTo(-this.targetPos, 0)
                        : this.containerElement.scrollTo(0, -this.targetPos)
                      : window.scrollTo(0, -this.targetPos)),
                  this.clamp(),
                  (this.syncScroll = !0),
                  e && T.emit(A.EXTERNALSCROLL, -this.targetPos);
              }
              toggleIframes(t) {
                for (let e = 0; e < this.iframes.length; e++)
                  this.iframes[e].style.pointerEvents = t ? "auto" : "none";
              }
              blockScrollEvent(t) {
                t.stopPropagation();
              }
              addEvents() {
                T.on(A.MOUSEDETECTED, () => {
                  "transform" !== this.options.touchScrollType &&
                    ((this.options.customScrollbar = this.originalScrollbarSetting),
                    (this.ease = this.options.ease),
                    this.setupSmoothScroll(),
                    this.onResize());
                }),
                  o().isTouch ||
                    (T.on("mouseleave", document, () => {
                      window.scrollTo(0, -this.targetPos);
                    }),
                    T.on("keydown", window, (t) => {
                      ("ArrowUp" !== t.key &&
                        "ArrowDown" !== t.key &&
                        "PageUp" !== t.key &&
                        "PageDown" !== t.key &&
                        "Home" !== t.key &&
                        "End" !== t.key &&
                        "Tab" !== t.key) ||
                        window.scrollTo(0, -this.targetPos),
                        "Tab" === t.key && this.toggleFixedContainer();
                    }),
                    T.delegate("click", 'a[href^="#"]', this.toggleFixedContainer),
                    T.delegate("wheel", this.options.blockScrollClass, this.blockScrollEvent));
              }
              addTouchStyles() {
                const t =
                    ".asscroll-touch [asscroll-container] {position:absolute;top:0;left:0;right:0;bottom:-0.1px;overflow-y: auto;} .asscroll-touch [asscroll] {margin-bottom:0.1px;}",
                  e = document.createElement("style");
                e.styleSheet
                  ? (e.styleSheet.cssText = t)
                  : e.appendChild(document.createTextNode(t)),
                  document.getElementsByTagName("head")[0].appendChild(e);
              }
            }
            function k(t, e, n) {
              return (
                e in t
                  ? Object.defineProperty(t, e, {
                      value: n,
                      enumerable: !0,
                      configurable: !0,
                      writable: !0,
                    })
                  : (t[e] = n),
                t
              );
            }
            var O = class {
              constructor(t = {}) {
                k(this, "update", () => {
                  this.events.onRaf();
                }),
                  k(this, "resize", (t) => {
                    this.events.onResize(t);
                  });
                const {
                  containerElement: e = "[asscroll-container]",
                  scrollElements: n = "[asscroll]",
                  ease: r = 0.075,
                  touchEase: i = 1,
                  touchScrollType: o = "none",
                  lockIOSBrowserUI: s = !1,
                  scrollbarEl: a = ".asscrollbar",
                  scrollbarHandleEl: l = ".asscrollbar__handle",
                  customScrollbar: u = !0,
                  scrollbarStyles: c = !0,
                  disableNativeScrollbar: h = !0,
                  disableRaf: d = !1,
                  disableResize: p = !1,
                  limitLerpRate: f = !0,
                  blockScrollClass: m = ".asscroll-block",
                } = t;
                (this.events = new A({ disableRaf: d, disableResize: p })),
                  (this.controller = new L({
                    containerElement: e,
                    scrollElements: n,
                    ease: r,
                    touchEase: i,
                    customScrollbar: u,
                    lockIOSBrowserUI: s,
                    scrollbarEl: a,
                    scrollbarHandleEl: l,
                    scrollbarStyles: c,
                    disableNativeScrollbar: h,
                    touchScrollType: o,
                    limitLerpRate: f,
                    blockScrollClass: m,
                  }));
              }
              enable(t) {
                void 0 !== t &&
                  "object" != typeof t &&
                  console.warn("ASScroll: Please pass an object with your parameters. Since 2.0"),
                  this.controller.enable(t);
              }
              disable(t) {
                void 0 !== t &&
                  "object" != typeof t &&
                  console.warn("ASScroll: Please pass an object with your parameters. Since 2.0"),
                  this.controller.disable(t);
              }
              on(t, e) {
                "function" == typeof e
                  ? "scroll" !== t
                    ? "update" !== t
                      ? "scrollEnd" !== t
                        ? console.warn(`ASScroll: "${t}" is not a valid event`)
                        : T.on(A.SCROLLEND, e)
                      : T.on(A.EXTERNALRAF, e)
                    : T.on(A.EXTERNALSCROLL, e)
                  : console.error("ASScroll: Function not provided as second parameter");
              }
              off(t, e) {
                "function" == typeof e
                  ? "scroll" !== t
                    ? "update" !== t
                      ? "scrollEnd" !== t
                        ? console.warn(`ASScroll: "${t}" is not a valid event`)
                        : T.off(A.SCROLLEND, e)
                      : T.off(A.EXTERNALRAF, e)
                    : T.off(A.EXTERNALSCROLL, e)
                  : console.error("ASScroll: Function not provided as second parameter");
              }
              scrollTo(t, e = !0) {
                this.controller.scrollTo(-t, e);
              }
              get targetPos() {
                return -this.controller.targetPos;
              }
              get currentPos() {
                return -this.controller.currentPos;
              }
              set currentPos(t) {
                this.controller.targetPos = this.controller.currentPos = -t;
              }
              get maxScroll() {
                return -this.controller.maxScroll;
              }
              get containerElement() {
                return this.controller.containerElement;
              }
              get scrollElements() {
                return this.controller.scrollElements;
              }
              get isHorizontal() {
                return this.controller.horizontalScroll;
              }
              get isScrollJacking() {
                return !this.controller.nativeScroll && this.controller.enabled;
              }
              get scrollPos() {}
              get smoothScrollPos() {}
              onRaf() {}
              onResize() {}
            };
          })(),
          (r = r.default)
        );
      })();
    }),
    (t.exports = e());
};
