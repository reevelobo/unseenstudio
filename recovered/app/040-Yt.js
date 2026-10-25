// source: 3329.js lines 5132-5277
class Yt {
    constructor() {
      (this.fromAttr = "animate-from"),
        (this.toAttr = "animate-to"),
        (this.mirrorGlProps = {
          x: "position.x",
          y: "position.y",
          z: "position.z",
          rotationX: "rotation.x",
          rotationY: "rotation.y",
          rotationZ: "rotation.z",
        }),
        this.registerGsapPlugins(),
        this.registerGsapEffects();
    }
    build() {
      this.els = [];
      const e = document.querySelectorAll(`[${this.fromAttr}], [${this.toAttr}]`),
        t = e.length;
      for (let i = 0; i < t; i++) {
        if (
          e[i].attributes[this.fromAttr] &&
          "" === e[i].attributes[this.fromAttr].value &&
          e[i].attributes[this.toAttr] &&
          "" === e[i].attributes[this.toAttr].value
        )
          continue;
        let t = { uniforms: {} };
        const s = {
            ease: "none",
            duration: 1.5,
            scrollTrigger: { trigger: e[i], horizontal: o.ASScroll.isHorizontal, once: !0 },
          },
          n = e[i].getBoundingClientRect();
        let r,
          a = e[i],
          c = !1,
          h = !1;
        if (
          e[i].attributes[this.fromAttr] &&
          ((c = Wt(`{${e[i].attributes[this.fromAttr].value}}`)), e[i].hasAttribute("dom2webgl"))
        ) {
          const e = this.parseGlPropsFrom(c, t, n);
          (c = e.from), (t = e.glProps);
        }
        if (!c.preset || Bt[c.preset]) {
          if (
            (e[i].attributes[this.toAttr] &&
              ((h = qt(qt({}, s), Wt(`{${e[i].attributes[this.toAttr].value}}`))),
              e[i].hasAttribute("dom2webgl") && (h = this.parseGlPropsTo(h, n))),
            (h.stagger || c.stagger) && (a = e[i].children),
            (s.scrollTrigger = Object.assign(s.scrollTrigger, c.scrollTrigger)),
            delete c.scrollTrigger,
            !a.length &&
              a.hasAttribute("dom2webgl") &&
              (a._glProps || (a._glProps = t),
              s.scrollTrigger.pin &&
                (this.updateGlPropsPinPos(s, a),
                (s.scrollTrigger.onUpdate = () => {
                  this.updateGlPropsPinPos(s, a);
                }))),
            c && c.preset)
          ) {
            const e = c.preset;
            delete c.preset,
              Bt[e].defaults.scrollTrigger &&
                (s.scrollTrigger = Object.assign(s.scrollTrigger, Bt[e].defaults.scrollTrigger)),
              (c.scrollTrigger = s.scrollTrigger),
              (r = l.ZP.effects[e](a, c));
          } else
            c && h
              ? ((h = Object.assign(s, h)), (r = l.ZP.fromTo(a, c, h)))
              : !h && c
                ? ((c = Object.assign(s, c)), (r = l.ZP.from(a, c)))
                : ((h = Object.assign(s, h)), (r = l.ZP.to(a, h)));
          r.scrollTrigger && r.scrollTrigger.disable(),
            r.pause(),
            this.els.push({ el: e[i], tween: r });
        }
      }
    }
    enable() {
      for (let e = 0; e < this.els.length; e++)
        this.els[e].tween.scrollTrigger &&
          (this.els[e].tween.scrollTrigger.enable(),
          this.els[e].tween.scrollTrigger.isActive &&
            !this.els[e].tween.scrollTrigger.vars.scrub &&
            this.els[e].tween.restart(!0));
    }
    parseGlPropsFrom(e, t, i) {
      (e.glProps = {}),
        Object.prototype.hasOwnProperty.call(e, "uniforms") &&
          ((e.glProps.uniforms = qt({}, e.uniforms)),
          (t.uniforms = qt({}, e.uniforms)),
          delete e.uniforms);
      for (const s in e)
        if (Object.prototype.hasOwnProperty.call(this.mirrorGlProps, s)) {
          const o = this.parseMirroredValue(s, e[s], i);
          (e.glProps[this.mirrorGlProps[s]] = o), (t[this.mirrorGlProps[s]] = o);
        }
      return { from: e, glProps: t };
    }
    parseGlPropsTo(e, t) {
      (e.glProps = {}),
        Object.prototype.hasOwnProperty.call(e, "uniforms") &&
          ((e.glProps.uniforms = qt({}, e.uniforms)), delete e.uniforms);
      for (const i in e)
        if (Object.prototype.hasOwnProperty.call(this.mirrorGlProps, i)) {
          const s = this.parseMirroredValue(i, e[i], t);
          e.glProps[this.mirrorGlProps[i]] = s;
        }
      return e;
    }
    parseMirroredValue(e, t, i) {
      if (("function" == typeof t && (t = t()), "string" == typeof t && t.includes("%"))) {
        t = ("x" === e ? i.width : i.height) * parseFloat(t) * 0.01;
      }
      return e.includes("rotation") && (t = s.M8C.degToRad(t)), t;
    }
    updateGlPropsPinPos(e, t) {
      e.scrollTrigger.horizontal
        ? (t._glProps["position.x"] = l.ZP.getProperty(t, "x"))
        : (t._glProps["position.y"] = l.ZP.getProperty(t, "y"));
    }
    registerGsapEffects() {
      for (const e in Bt) l.ZP.registerEffect(Bt[e]);
    }
    registerGsapPlugins() {
      l.ZP.registerPlugin(Rt.Z),
        l.ZP.registerPlugin({
          name: "glProps",
          init(e, t) {
            for (const i in t)
              if ("object" != typeof t[i]) this.add(e._glProps, i, e._glProps[i], t[i]);
              else
                for (const s in t[i])
                  this.add(e._glProps[i], s, e._glProps[i][s], t[i][s]), this._props.push(s);
          },
        });
    }
    destroy() {
      for (let e = 0; e < this.els.length; e++)
        this.els[e].tween && this.els[e].tween.kill(),
          this.els[e].tween.scrollTrigger && this.els[e].tween.scrollTrigger.kill(!1);
    }
  }
