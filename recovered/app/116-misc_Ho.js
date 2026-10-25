// source: 3329.js lines 14547-14619
class Ho {
    static toEyes() {
      p("link[rel*='icon']").forEach((e) => {
        e.href =
          "/wp-content/themes/unseen/resources/assets/images/eyes-" +
          e.sizes +
          ".png?=" +
          Math.random();
      });
    }
    static toDefault() {
      p("link[rel*='icon']").forEach((e) => {
        e.href =
          "/wp-content/themes/unseen/public/favicon/favicon-" + e.sizes + ".png?=" + Math.random();
      });
    }
  }

function No(e, t) {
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

function Bo(e, t, i) {
    return (
      t in e
        ? Object.defineProperty(e, t, { value: i, enumerable: !0, configurable: !0, writable: !0 })
        : (e[t] = i),
      e
    );
  }

class Wo {
    static init() {
      "scrollRestoration" in window.history && (window.history.scrollRestoration = "manual"),
        n.on("DOMContentLoaded", window, Wo.onDOMContentLoaded),
        this.handleFavicon();
    }
    static onDOMContentLoaded() {
      Object.assign(
        o,
        (function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var i = null != arguments[t] ? arguments[t] : {};
            t % 2
              ? No(Object(i), !0).forEach(function (t) {
                  Bo(e, t, i[t]);
                })
              : Object.getOwnPropertyDescriptors
                ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(i))
                : No(Object(i)).forEach(function (t) {
                    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(i, t));
                  });
          }
          return e;
        })({}, window.globalData),
      ),
        (o.GlobalEvents = new c()),
        (o.Highway = new Uo()),
        (window.store = o);
    }
    static handleFavicon() {
      document.addEventListener("visibilitychange", () => {
        document.hidden ? Ho.toEyes() : Ho.toDefault();
      });
    }
  }

Wo.init();
