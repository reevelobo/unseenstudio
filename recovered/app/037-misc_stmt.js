// source: 3329.js lines 4801-5001
i(6337);

function Et(e, t, i) {
    return (
      t in e
        ? Object.defineProperty(e, t, { value: i, enumerable: !0, configurable: !0, writable: !0 })
        : (e[t] = i),
      e
    );
  }

class Ot extends IntersectionObserver {
    constructor(e = {}, t, i) {
      super((...e) => this.handler(...e), e),
        Et(this, "handler", (e, t) => {
          for (let t = 0; t < e.length; t++)
            for (let i = 0; i < this.els.length; i++)
              this.els[i].el === e[t].target &&
                ((this.els[i].bcr = e[t].boundingClientRect),
                this.eventName && n.emit(this.eventName, this.els[i]),
                e[t].isIntersecting
                  ? (this.els[i].enter &&
                      this.els[i].enter(this.els[i].el, this.els[i].params || null),
                    (this.visibleEls[i] = this.els[i]))
                  : (this.els[i].leave &&
                      this.els[i].leave(this.els[i].el, this.els[i].params || null),
                    (this.visibleEls[i] = !1)));
          this.fireFirstObservation &&
            ((this.firstObservationFired = !0), n.emit("firstObservation", this.els));
        }),
        Et(this, "reset", () => {
          this.disconnect(),
            (this.els = []),
            (this.visibleEls = []),
            (this.firstObservationFired = !1);
        }),
        (this.eventName = t),
        (this.fireFirstObservation = i),
        (this.firstObservationFired = !1),
        (this.els = []),
        (this.visibleEls = []);
    }
  }

var Rt = i(7082);

function kt(e, t) {
    var i = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
      var s = Object.getOwnPropertySymbols(e);
      t &&
        (s = s.filter(function (t) {
          return Object.getOwnPropertyDescriptor(e, t).enumerable;
        })),
        i.push.apply(i, s);
    }
    return i;
  }

function It(e, t, i) {
    return (
      t in e
        ? Object.defineProperty(e, t, { value: i, enumerable: !0, configurable: !0, writable: !0 })
        : (e[t] = i),
      e
    );
  }

var Ft = {
    name: "webglTextReveal",
    extendTimeline: !0,
    effect: (e, t) => (
      t.glProps && delete t.glProps,
      (e[0]._glProps.uniforms.u_progress = 0),
      l.ZP.to(
        e[0],
        (function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var i = null != arguments[t] ? arguments[t] : {};
            t % 2
              ? kt(Object(i), !0).forEach(function (t) {
                  It(e, t, i[t]);
                })
              : Object.getOwnPropertyDescriptors
                ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(i))
                : kt(Object(i)).forEach(function (t) {
                    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(i, t));
                  });
          }
          return e;
        })(
          {
            glProps: { uniforms: { u_progress: 1 } },
            onComplete() {
              e[0]._webGLItem.visible = !1;
            },
          },
          t,
        ),
      )
    ),
    defaults: { duration: 3.5, ease: "power2.out" },
  };

function Dt(e, t) {
    var i = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
      var s = Object.getOwnPropertySymbols(e);
      t &&
        (s = s.filter(function (t) {
          return Object.getOwnPropertyDescriptor(e, t).enumerable;
        })),
        i.push.apply(i, s);
    }
    return i;
  }

function zt(e, t, i) {
    return (
      t in e
        ? Object.defineProperty(e, t, { value: i, enumerable: !0, configurable: !0, writable: !0 })
        : (e[t] = i),
      e
    );
  }

var Gt = {
    name: "webglPeelEffect",
    extendTimeline: !0,
    effect: (e, t) => (
      t.glProps && delete t.glProps,
      o.mq.sm.matches && (e[0]._glProps.uniforms.u_enableBend = !0),
      (e[0]._glProps.uniforms.u_progress = 0),
      l.ZP.to(
        e[0],
        (function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var i = null != arguments[t] ? arguments[t] : {};
            t % 2
              ? Dt(Object(i), !0).forEach(function (t) {
                  zt(e, t, i[t]);
                })
              : Object.getOwnPropertyDescriptors
                ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(i))
                : Dt(Object(i)).forEach(function (t) {
                    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(i, t));
                  });
          }
          return e;
        })({ glProps: { uniforms: { u_progress: 1.5 } } }, t),
        0,
      )
    ),
    defaults: {
      ease: "sine.out",
      scrollTrigger: { scrub: !0, once: !1, start: "top bottom", end: "bottom 70%" },
    },
  };

function Ut(e, t) {
    var i = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
      var s = Object.getOwnPropertySymbols(e);
      t &&
        (s = s.filter(function (t) {
          return Object.getOwnPropertyDescriptor(e, t).enumerable;
        })),
        i.push.apply(i, s);
    }
    return i;
  }

function Ht(e, t, i) {
    return (
      t in e
        ? Object.defineProperty(e, t, { value: i, enumerable: !0, configurable: !0, writable: !0 })
        : (e[t] = i),
      e
    );
  }

var Nt = {
    name: "webglParallaxEffect",
    extendTimeline: !0,
    effect: (e, t) => (
      t.glProps && delete t.glProps,
      (e[0]._glProps.uniforms.u_innerY = -0.2),
      (e[0]._glProps.uniforms.u_innerScale = 1.2),
      l.ZP.to(
        e[0],
        (function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var i = null != arguments[t] ? arguments[t] : {};
            t % 2
              ? Ut(Object(i), !0).forEach(function (t) {
                  Ht(e, t, i[t]);
                })
              : Object.getOwnPropertyDescriptors
                ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(i))
                : Ut(Object(i)).forEach(function (t) {
                    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(i, t));
                  });
          }
          return e;
        })({ glProps: { uniforms: { u_innerY: 0.1, u_innerScale: 1 } } }, t),
        0,
      )
    ),
    defaults: {
      ease: "none",
      scrollTrigger: { scrub: !0, once: !1, start: "top bottom", end: "bottom top" },
    },
  };
