// webpack module 6337
const __module = function () {
  !(function () {
    "use strict";
    if ("object" == typeof window)
      if (
        "IntersectionObserver" in window &&
        "IntersectionObserverEntry" in window &&
        "intersectionRatio" in window.IntersectionObserverEntry.prototype
      )
        "isIntersecting" in window.IntersectionObserverEntry.prototype ||
          Object.defineProperty(window.IntersectionObserverEntry.prototype, "isIntersecting", {
            get: function () {
              return this.intersectionRatio > 0;
            },
          });
      else {
        var t = window.document,
          e = [];
        (r.prototype.THROTTLE_TIMEOUT = 100),
          (r.prototype.POLL_INTERVAL = null),
          (r.prototype.USE_MUTATION_OBSERVER = !0),
          (r.prototype.observe = function (t) {
            if (
              !this._observationTargets.some(function (e) {
                return e.element == t;
              })
            ) {
              if (!t || 1 != t.nodeType) throw new Error("target must be an Element");
              this._registerInstance(),
                this._observationTargets.push({ element: t, entry: null }),
                this._monitorIntersections(),
                this._checkForIntersections();
            }
          }),
          (r.prototype.unobserve = function (t) {
            (this._observationTargets = this._observationTargets.filter(function (e) {
              return e.element != t;
            })),
              this._observationTargets.length ||
                (this._unmonitorIntersections(), this._unregisterInstance());
          }),
          (r.prototype.disconnect = function () {
            (this._observationTargets = []),
              this._unmonitorIntersections(),
              this._unregisterInstance();
          }),
          (r.prototype.takeRecords = function () {
            var t = this._queuedEntries.slice();
            return (this._queuedEntries = []), t;
          }),
          (r.prototype._initThresholds = function (t) {
            var e = t || [0];
            return (
              Array.isArray(e) || (e = [e]),
              e.sort().filter(function (t, e, n) {
                if ("number" != typeof t || isNaN(t) || t < 0 || t > 1)
                  throw new Error("threshold must be a number between 0 and 1 inclusively");
                return t !== n[e - 1];
              })
            );
          }),
          (r.prototype._parseRootMargin = function (t) {
            var e = (t || "0px").split(/\s+/).map(function (t) {
              var e = /^(-?\d*\.?\d+)(px|%)$/.exec(t);
              if (!e) throw new Error("rootMargin must be specified in pixels or percent");
              return { value: parseFloat(e[1]), unit: e[2] };
            });
            return (e[1] = e[1] || e[0]), (e[2] = e[2] || e[0]), (e[3] = e[3] || e[1]), e;
          }),
          (r.prototype._monitorIntersections = function () {
            this._monitoringIntersections ||
              ((this._monitoringIntersections = !0),
              this.POLL_INTERVAL
                ? (this._monitoringInterval = setInterval(
                    this._checkForIntersections,
                    this.POLL_INTERVAL,
                  ))
                : (i(window, "resize", this._checkForIntersections, !0),
                  i(t, "scroll", this._checkForIntersections, !0),
                  this.USE_MUTATION_OBSERVER &&
                    "MutationObserver" in window &&
                    ((this._domObserver = new MutationObserver(this._checkForIntersections)),
                    this._domObserver.observe(t, {
                      attributes: !0,
                      childList: !0,
                      characterData: !0,
                      subtree: !0,
                    }))));
          }),
          (r.prototype._unmonitorIntersections = function () {
            this._monitoringIntersections &&
              ((this._monitoringIntersections = !1),
              clearInterval(this._monitoringInterval),
              (this._monitoringInterval = null),
              o(window, "resize", this._checkForIntersections, !0),
              o(t, "scroll", this._checkForIntersections, !0),
              this._domObserver && (this._domObserver.disconnect(), (this._domObserver = null)));
          }),
          (r.prototype._checkForIntersections = function () {
            var t = this._rootIsInDom(),
              e = t
                ? this._getRootRect()
                : { top: 0, bottom: 0, left: 0, right: 0, width: 0, height: 0 };
            this._observationTargets.forEach(function (r) {
              var i = r.element,
                o = s(i),
                a = this._rootContainsTarget(i),
                l = r.entry,
                u = t && a && this._computeTargetAndRootIntersection(i, e),
                c = (r.entry = new n({
                  time: window.performance && performance.now && performance.now(),
                  target: i,
                  boundingClientRect: o,
                  rootBounds: e,
                  intersectionRect: u,
                }));
              l
                ? t && a
                  ? this._hasCrossedThreshold(l, c) && this._queuedEntries.push(c)
                  : l && l.isIntersecting && this._queuedEntries.push(c)
                : this._queuedEntries.push(c);
            }, this),
              this._queuedEntries.length && this._callback(this.takeRecords(), this);
          }),
          (r.prototype._computeTargetAndRootIntersection = function (e, n) {
            if ("none" != window.getComputedStyle(e).display) {
              for (var r, i, o, a, u, c, h, d, p = s(e), f = l(e), m = !1; !m; ) {
                var v = null,
                  g = 1 == f.nodeType ? window.getComputedStyle(f) : {};
                if ("none" == g.display) return;
                if (
                  (f == this.root || f == t
                    ? ((m = !0), (v = n))
                    : f != t.body &&
                      f != t.documentElement &&
                      "visible" != g.overflow &&
                      (v = s(f)),
                  v &&
                    ((r = v),
                    (i = p),
                    (o = void 0),
                    (a = void 0),
                    (u = void 0),
                    (c = void 0),
                    (h = void 0),
                    (d = void 0),
                    (o = Math.max(r.top, i.top)),
                    (a = Math.min(r.bottom, i.bottom)),
                    (u = Math.max(r.left, i.left)),
                    (c = Math.min(r.right, i.right)),
                    (d = a - o),
                    !(p = (h = c - u) >= 0 &&
                      d >= 0 && { top: o, bottom: a, left: u, right: c, width: h, height: d })))
                )
                  break;
                f = l(f);
              }
              return p;
            }
          }),
          (r.prototype._getRootRect = function () {
            var e;
            if (this.root) e = s(this.root);
            else {
              var n = t.documentElement,
                r = t.body;
              e = {
                top: 0,
                left: 0,
                right: n.clientWidth || r.clientWidth,
                width: n.clientWidth || r.clientWidth,
                bottom: n.clientHeight || r.clientHeight,
                height: n.clientHeight || r.clientHeight,
              };
            }
            return this._expandRectByRootMargin(e);
          }),
          (r.prototype._expandRectByRootMargin = function (t) {
            var e = this._rootMarginValues.map(function (e, n) {
                return "px" == e.unit ? e.value : (e.value * (n % 2 ? t.width : t.height)) / 100;
              }),
              n = {
                top: t.top - e[0],
                right: t.right + e[1],
                bottom: t.bottom + e[2],
                left: t.left - e[3],
              };
            return (n.width = n.right - n.left), (n.height = n.bottom - n.top), n;
          }),
          (r.prototype._hasCrossedThreshold = function (t, e) {
            var n = t && t.isIntersecting ? t.intersectionRatio || 0 : -1,
              r = e.isIntersecting ? e.intersectionRatio || 0 : -1;
            if (n !== r)
              for (var i = 0; i < this.thresholds.length; i++) {
                var o = this.thresholds[i];
                if (o == n || o == r || o < n != o < r) return !0;
              }
          }),
          (r.prototype._rootIsInDom = function () {
            return !this.root || a(t, this.root);
          }),
          (r.prototype._rootContainsTarget = function (e) {
            return a(this.root || t, e);
          }),
          (r.prototype._registerInstance = function () {
            e.indexOf(this) < 0 && e.push(this);
          }),
          (r.prototype._unregisterInstance = function () {
            var t = e.indexOf(this);
            -1 != t && e.splice(t, 1);
          }),
          (window.IntersectionObserver = r),
          (window.IntersectionObserverEntry = n);
      }
    function n(t) {
      (this.time = t.time),
        (this.target = t.target),
        (this.rootBounds = t.rootBounds),
        (this.boundingClientRect = t.boundingClientRect),
        (this.intersectionRect = t.intersectionRect || {
          top: 0,
          bottom: 0,
          left: 0,
          right: 0,
          width: 0,
          height: 0,
        }),
        (this.isIntersecting = !!t.intersectionRect);
      var e = this.boundingClientRect,
        n = e.width * e.height,
        r = this.intersectionRect,
        i = r.width * r.height;
      this.intersectionRatio = n ? Number((i / n).toFixed(4)) : this.isIntersecting ? 1 : 0;
    }
    function r(t, e) {
      var n,
        r,
        i,
        o = e || {};
      if ("function" != typeof t) throw new Error("callback must be a function");
      if (o.root && 1 != o.root.nodeType) throw new Error("root must be an Element");
      (this._checkForIntersections =
        ((n = this._checkForIntersections.bind(this)),
        (r = this.THROTTLE_TIMEOUT),
        (i = null),
        function () {
          i ||
            (i = setTimeout(function () {
              n(), (i = null);
            }, r));
        })),
        (this._callback = t),
        (this._observationTargets = []),
        (this._queuedEntries = []),
        (this._rootMarginValues = this._parseRootMargin(o.rootMargin)),
        (this.thresholds = this._initThresholds(o.threshold)),
        (this.root = o.root || null),
        (this.rootMargin = this._rootMarginValues
          .map(function (t) {
            return t.value + t.unit;
          })
          .join(" "));
    }
    function i(t, e, n, r) {
      "function" == typeof t.addEventListener
        ? t.addEventListener(e, n, r || !1)
        : "function" == typeof t.attachEvent && t.attachEvent("on" + e, n);
    }
    function o(t, e, n, r) {
      "function" == typeof t.removeEventListener
        ? t.removeEventListener(e, n, r || !1)
        : "function" == typeof t.detatchEvent && t.detatchEvent("on" + e, n);
    }
    function s(t) {
      var e;
      try {
        e = t.getBoundingClientRect();
      } catch (t) {}
      return e
        ? ((e.width && e.height) ||
            (e = {
              top: e.top,
              right: e.right,
              bottom: e.bottom,
              left: e.left,
              width: e.right - e.left,
              height: e.bottom - e.top,
            }),
          e)
        : { top: 0, bottom: 0, left: 0, right: 0, width: 0, height: 0 };
    }
    function a(t, e) {
      for (var n = e; n; ) {
        if (n == t) return !0;
        n = l(n);
      }
      return !1;
    }
    function l(t) {
      var e = t.parentNode;
      return e && 11 == e.nodeType && e.host
        ? e.host
        : e && e.assignedSlot
          ? e.assignedSlot.parentNode
          : e;
    }
  })();
};
