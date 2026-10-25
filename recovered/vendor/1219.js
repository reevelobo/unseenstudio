// webpack module 1219
const __module = function (t, e) {
  "use strict";
  function n() {}
  n.prototype = {
    on: function (t, e, n) {
      var r = this.e || (this.e = {});
      return (r[t] || (r[t] = [])).push({ fn: e, ctx: n }), this;
    },
    once: function (t, e, n) {
      var r = this;
      function i() {
        r.off(t, i), e.apply(n, arguments);
      }
      return (i._ = e), this.on(t, i, n);
    },
    emit: function (t) {
      for (
        var e = [].slice.call(arguments, 1),
          n = ((this.e || (this.e = {}))[t] || []).slice(),
          r = 0,
          i = n.length;
        r < i;
        r++
      )
        n[r].fn.apply(n[r].ctx, e);
      return this;
    },
    off: function (t, e) {
      var n = this.e || (this.e = {}),
        r = n[t],
        i = [];
      if (r && e)
        for (var o = 0, s = r.length; o < s; o++) r[o].fn !== e && r[o].fn._ !== e && i.push(r[o]);
      return i.length ? (n[t] = i) : delete n[t], this;
    },
  };
  var r = n;
  r.TinyEmitter = n;
  var i = function (t) {
    (this.wrap = document.querySelector("[data-router-wrapper]")),
      (this.properties = t),
      (this.Transition = t.transition
        ? new t.transition.class(this.wrap, t.transition.name)
        : null);
  };
  (i.prototype.setup = function () {
    this.onEnter && this.onEnter(), this.onEnterCompleted && this.onEnterCompleted();
  }),
    (i.prototype.add = function () {
      this.wrap.insertAdjacentHTML("beforeend", this.properties.view.outerHTML);
    }),
    (i.prototype.update = function () {
      document.title = this.properties.page.title;
    }),
    (i.prototype.show = function (t) {
      var e = this;
      return new Promise(function (n) {
        try {
          function r(t) {
            e.onEnterCompleted && e.onEnterCompleted(), n();
          }
          return (
            e.update(),
            e.onEnter && e.onEnter(),
            Promise.resolve(e.Transition ? Promise.resolve(e.Transition.show(t)).then(r) : r())
          );
        } catch (i) {
          return Promise.reject(i);
        }
      });
    }),
    (i.prototype.hide = function (t) {
      var e = this;
      return new Promise(function (n) {
        try {
          function r(t) {
            e.onLeaveCompleted && e.onLeaveCompleted(), n();
          }
          return (
            e.onLeave && e.onLeave(),
            Promise.resolve(e.Transition ? Promise.resolve(e.Transition.hide(t)).then(r) : r())
          );
        } catch (i) {
          return Promise.reject(i);
        }
      });
    });
  var o = new window.DOMParser(),
    s = function (t, e) {
      (this.renderers = t), (this.transitions = e);
    };
  (s.prototype.getOrigin = function (t) {
    var e = t.match(/(https?:\/\/[\w\-.]+)/);
    return e ? e[1].replace(/https?:\/\//, "") : null;
  }),
    (s.prototype.getPathname = function (t) {
      var e = t.match(/https?:\/\/.*?(\/[\w_\-./]+)/);
      return e ? e[1] : "/";
    }),
    (s.prototype.getAnchor = function (t) {
      var e = t.match(/(#.*)$/);
      return e ? e[1] : null;
    }),
    (s.prototype.getParams = function (t) {
      var e = t.match(/\?([\w_\-.=&]+)/);
      if (!e) return null;
      for (var n = e[1].split("&"), r = {}, i = 0; i < n.length; i++) {
        var o = n[i].split("=");
        r[o[0]] = o[1];
      }
      return r;
    }),
    (s.prototype.getDOM = function (t) {
      return "string" == typeof t ? o.parseFromString(t, "text/html") : t;
    }),
    (s.prototype.getView = function (t) {
      return t.querySelector("[data-router-view]");
    }),
    (s.prototype.getSlug = function (t) {
      return t.getAttribute("data-router-view");
    }),
    (s.prototype.getRenderer = function (t) {
      if (!this.renderers) return Promise.resolve(i);
      if (t in this.renderers) {
        var e = this.renderers[t];
        return "function" != typeof e || i.isPrototypeOf(e)
          ? "function" == typeof e.then
            ? Promise.resolve(e).then(function (t) {
                return t.default;
              })
            : Promise.resolve(e)
          : Promise.resolve(e()).then(function (t) {
              return t.default;
            });
      }
      return Promise.resolve(i);
    }),
    (s.prototype.getTransition = function (t) {
      return this.transitions
        ? t in this.transitions
          ? { class: this.transitions[t], name: t }
          : "default" in this.transitions
            ? { class: this.transitions.default, name: "default" }
            : null
        : null;
    }),
    (s.prototype.getProperties = function (t) {
      var e = this.getDOM(t),
        n = this.getView(e),
        r = this.getSlug(n);
      return {
        page: e,
        view: n,
        slug: r,
        renderer: this.getRenderer(r, this.renderers),
        transition: this.getTransition(r, this.transitions),
      };
    }),
    (s.prototype.getLocation = function (t) {
      return {
        href: t,
        anchor: this.getAnchor(t),
        origin: this.getOrigin(t),
        params: this.getParams(t),
        pathname: this.getPathname(t),
      };
    });
  var a = (function (t) {
      function e(e) {
        var n = this;
        void 0 === e && (e = {});
        var r = e.renderers,
          i = e.transitions;
        t.call(this),
          (this.Helpers = new s(r, i)),
          (this.Transitions = i),
          (this.Contextual = !1),
          (this.location = this.Helpers.getLocation(window.location.href)),
          (this.properties = this.Helpers.getProperties(document.cloneNode(!0))),
          (this.popping = !1),
          (this.running = !1),
          (this.trigger = null),
          (this.cache = new Map()),
          this.cache.set(this.location.href, this.properties),
          this.properties.renderer.then(function (t) {
            (n.From = new t(n.properties)), n.From.setup();
          }),
          (this._navigate = this.navigate.bind(this)),
          window.addEventListener("popstate", this.popState.bind(this)),
          (this.links = document.querySelectorAll("a:not([target]):not([data-router-disabled])")),
          this.attach(this.links);
      }
      return (
        t && (e.__proto__ = t),
        ((e.prototype = Object.create(t && t.prototype)).constructor = e),
        (e.prototype.attach = function (t) {
          for (var e = 0, n = t; e < n.length; e += 1)
            n[e].addEventListener("click", this._navigate);
        }),
        (e.prototype.detach = function (t) {
          for (var e = 0, n = t; e < n.length; e += 1)
            n[e].removeEventListener("click", this._navigate);
        }),
        (e.prototype.navigate = function (t) {
          if (!t.metaKey && !t.ctrlKey) {
            t.preventDefault();
            var e =
              !!t.currentTarget.hasAttribute("data-transition") &&
              t.currentTarget.dataset.transition;
            this.redirect(t.currentTarget.href, e, t.currentTarget);
          }
        }),
        (e.prototype.redirect = function (t, e, n) {
          if (
            (void 0 === e && (e = !1),
            void 0 === n && (n = "script"),
            (this.trigger = n),
            !this.running && t !== this.location.href)
          ) {
            var r = this.Helpers.getLocation(t);
            (this.Contextual = !1),
              e &&
                ((this.Contextual = this.Transitions.contextual[e].prototype),
                (this.Contextual.name = e)),
              r.origin !== this.location.origin ||
              (r.anchor && r.pathname === this.location.pathname)
                ? (window.location.href = t)
                : ((this.location = r), this.beforeFetch());
          }
        }),
        (e.prototype.popState = function () {
          (this.trigger = "popstate"), (this.Contextual = !1);
          var t = this.Helpers.getLocation(window.location.href);
          this.location.pathname !== t.pathname || (!this.location.anchor && !t.anchor)
            ? ((this.popping = !0), (this.location = t), this.beforeFetch())
            : (this.location = t);
        }),
        (e.prototype.pushState = function () {
          this.popping || window.history.pushState(this.location, "", this.location.href);
        }),
        (e.prototype.fetch = function () {
          try {
            var t = this;
            return Promise.resolve(
              fetch(t.location.href, {
                mode: "same-origin",
                method: "GET",
                headers: { "X-Requested-With": "Highway" },
                credentials: "same-origin",
              }),
            ).then(function (e) {
              if (e.status >= 200 && e.status < 300) return e.text();
              window.location.href = t.location.href;
            });
          } catch (t) {
            return Promise.reject(t);
          }
        }),
        (e.prototype.beforeFetch = function () {
          try {
            var t = this;
            function r() {
              t.afterFetch();
            }
            t.pushState(),
              (t.running = !0),
              t.emit("NAVIGATE_OUT", {
                from: { page: t.From.properties.page, view: t.From.properties.view },
                trigger: t.trigger,
                location: t.location,
              });
            var e = { trigger: t.trigger, contextual: t.Contextual },
              n = t.cache.has(t.location.href)
                ? Promise.resolve(t.From.hide(e)).then(function () {
                    t.properties = t.cache.get(t.location.href);
                  })
                : Promise.resolve(Promise.all([t.fetch(), t.From.hide(e)])).then(function (e) {
                    (t.properties = t.Helpers.getProperties(e[0])),
                      t.cache.set(t.location.href, t.properties);
                  });
            return Promise.resolve(n && n.then ? n.then(r) : r());
          } catch (t) {
            return Promise.reject(t);
          }
        }),
        (e.prototype.afterFetch = function () {
          try {
            var t = this;
            return Promise.resolve(t.properties.renderer).then(function (e) {
              return (
                (t.To = new e(t.properties)),
                t.To.add(),
                t.emit("NAVIGATE_IN", {
                  to: { page: t.To.properties.page, view: t.To.wrap.lastElementChild },
                  trigger: t.trigger,
                  location: t.location,
                }),
                Promise.resolve(t.To.show({ trigger: t.trigger, contextual: t.Contextual })).then(
                  function () {
                    (t.popping = !1),
                      (t.running = !1),
                      t.detach(t.links),
                      (t.links = document.querySelectorAll(
                        "a:not([target]):not([data-router-disabled])",
                      )),
                      t.attach(t.links),
                      t.emit("NAVIGATE_END", {
                        to: { page: t.To.properties.page, view: t.To.wrap.lastElementChild },
                        from: { page: t.From.properties.page, view: t.From.properties.view },
                        trigger: t.trigger,
                        location: t.location,
                      }),
                      (t.From = t.To),
                      (t.trigger = null);
                  },
                )
              );
            });
          } catch (t) {
            return Promise.reject(t);
          }
        }),
        e
      );
    })(r),
    l = function (t, e) {
      (this.wrap = t), (this.name = e);
    };
  (l.prototype.show = function (t) {
    var e = this,
      n = t.trigger,
      r = t.contextual,
      i = this.wrap.lastElementChild,
      o = this.wrap.firstElementChild;
    return new Promise(function (t) {
      r
        ? (i.setAttribute("data-transition-in", r.name),
          i.removeAttribute("data-transition-out", r.name),
          r.in && r.in({ to: i, from: o, trigger: n, done: t }))
        : (i.setAttribute("data-transition-in", e.name),
          i.removeAttribute("data-transition-out", e.name),
          e.in && e.in({ to: i, from: o, trigger: n, done: t }));
    });
  }),
    (l.prototype.hide = function (t) {
      var e = this,
        n = t.trigger,
        r = t.contextual,
        i = this.wrap.firstElementChild;
      return new Promise(function (t) {
        r
          ? (i.setAttribute("data-transition-out", r.name),
            i.removeAttribute("data-transition-in", r.name),
            r.out && r.out({ from: i, trigger: n, done: t }))
          : (i.setAttribute("data-transition-out", e.name),
            i.removeAttribute("data-transition-in", e.name),
            e.out && e.out({ from: i, trigger: n, done: t }));
      });
    }),
    console.log("Highway v2.2.0"),
    (e.Z = { Core: a, Helpers: s, Renderer: i, Transition: l });
};
