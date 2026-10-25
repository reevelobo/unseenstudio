// source: 3329.js lines 14415-14546
class Uo extends h.Z.Core {
    constructor() {
      super({
        renderers: {
          default: wo,
          homeContact: Eo,
          projects: Po,
          project: Mo,
          world: Co,
          notFound: jo,
          ktxPreview: Go,
        },
        transitions: {
          default: Ao,
          contextual: {
            default: Ao,
            homeToProject: zo,
            toWorld: Lo,
            toHome: Oo,
            toContact: Ro,
            toProjectMenu: ko,
            toProject: Io,
            projectToProject: Do,
          },
        },
      }),
        this.addContextualRoute("/", "/contact/", "toContact"),
        this.addContextualRoute("/", "/world/", "toWorld"),
        this.addContextualRoute("/", "/projects/", "toProjectMenu"),
        this.addContextualRoute("/contact/", "/", "toHome"),
        this.addContextualRoute("/contact/", "/world/", "toWorld"),
        this.addContextualRoute("/contact/", "/projects/", "toProjectMenu"),
        this.addContextualRoute("/world/", "/", "toHome"),
        this.addContextualRoute("/world/", "/contact/", "toContact"),
        this.addContextualRoute("/world/", "/projects/", "toProjectMenu"),
        this.addContextualRoute("/world/", "/projects/.+", "default"),
        this.addContextualRoute("/projects/", "/", "toHome"),
        this.addContextualRoute("/projects/", "/contact/", "toContact"),
        this.addContextualRoute("/projects/", "/world/", "toWorld"),
        this.addContextualRoute("/projects/", "/projects/.+", "toProject"),
        this.addContextualRoute("/projects/.+", "/", "toHome"),
        this.addContextualRoute("/projects/.+", "/contact/", "toContact"),
        this.addContextualRoute("/projects/.+", "/world/", "toWorld"),
        this.addContextualRoute("/projects/.+", "/projects/", "toProjectMenu"),
        this.addContextualRoute("/projects/.+", "/projects/.+", "projectToProject"),
        this.addContextualRoute("/", "/projects/.+", "homeToProject"),
        this.addContextualRoute("/contact/", "/projects/.+", "homeToProject"),
        (this.cached = !1),
        this.on("NAVIGATE_IN", this.onNavigateIn),
        this.on("NAVIGATE_END", this.onNavigateEnd),
        this.onNavigateIn({ to: !1, location: window.location });
    }
    onNavigateIn({ to: e, location: t }) {
      e && (document.body.className = e.page.body.className),
        o.isTouch && document.body.classList.add("is-touch");
    }
    onNavigateEnd({ from: e, to: t, location: i }) {
      "undefined" != typeof gtag &&
        (gtag("js", new Date()),
        gtag("config", "UA-138901605-1", {
          page_path: i.pathname,
          page_title: t.page.title,
          page_location: i.href,
        }));
    }
    addContextualRoute(e, t, i) {
      this.router || (this.router = {}),
        this.router[e] || (this.router[e] = []),
        this.router[e].push({ toPattern: t, transition: i });
    }
    getContextualFromRouter(e, t) {
      if (e !== t)
        for (const i in this.router)
          if (e.match(new RegExp(`^${i}$`))) {
            for (let e = 0; e < this.router[i].length; e++)
              if (t.match(new RegExp(`^${this.router[i][e].toPattern}$`))) {
                const t = this.router[i][e].transition;
                (this.Contextual = this.Transitions.contextual[t].prototype),
                  (this.Contextual.name = t);
                break;
              }
            break;
          }
    }
    popState() {
      if (this.popping) return window.history.pushState(this.location, "", this.location.href), !1;
      (this.trigger = "popstate"), (this.Contextual = !1);
      const e = this.Helpers.getLocation(window.location.href);
      this.getContextualFromRouter(this.location.pathname, e.pathname),
        this.location.pathname !== e.pathname || (!this.location.anchor && !e.anchor)
          ? ((this.popping = !0), (this.location = e), this.beforeFetch())
          : (this.location = e);
    }
    navigate(e) {
      if (!e.metaKey && !e.ctrlKey) {
        e.preventDefault();
        const t =
          !!e.currentTarget.hasAttribute("data-transition") && e.currentTarget.dataset.transition;
        this.redirect(e.currentTarget.href, t, e.currentTarget) && (this.popping = !0);
      }
    }
    redirect(e, t = !1, i = "script") {
      if (((this.trigger = i), this.running || e === this.location.href)) return !1;
      {
        const i = this.Helpers.getLocation(e);
        return (
          (this.Contextual = !1),
          t &&
            ((this.Contextual = this.Transitions.contextual[t].prototype),
            (this.Contextual.name = t)),
          i.origin !== this.location.origin || (i.anchor && i.pathname === this.location.pathname)
            ? (window.location.href = e)
            : ((this.location = i), this.beforeFetch()),
          !0
        );
      }
    }
    async beforeFetch() {
      !1 === this.Contextual &&
        this.getContextualFromRouter(
          this.Helpers.getLocation(window.location.href).pathname,
          this.location.pathname,
        ),
        super.beforeFetch();
    }
    attach() {
      this.links = document.querySelectorAll(
        'a[href]:not([target]):not([href|="#"]):not([data-router-disabled]):not(.sf-dump-toggle)',
      );
      for (const e of this.links) e.addEventListener("click", this._navigate);
    }
  }
