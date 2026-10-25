// source: 3329.js lines 165-242
var h = i(1219),
    u = i(4212),
    d = i.n(u);

class m {
    constructor() {
      var e, t, i;
      (i = (e) => {
        let t = 0;
        const i = this.callbacks.length;
        for (; t < i; t++) this.callbacks[t].cb(e);
      }),
        (t = "fire") in (e = this)
          ? Object.defineProperty(e, t, {
              value: i,
              enumerable: !0,
              configurable: !0,
              writable: !0,
            })
          : (e[t] = i),
        (this.callbacks = []),
        n.on(o.events.RAF, this.fire);
    }
    add(e, t) {
      this.callbacks.push({ index: t, cb: e }), this.callbacks.sort(this.sort);
    }
    remove(e) {
      for (let t = 0; t < this.callbacks.length; t++)
        this.callbacks[t].cb === e && this.callbacks.splice(t, 1);
    }
    sort(e, t) {
      return e.index > t.index ? 1 : -1;
    }
  }

function p(e, t = document) {
    const i = t.querySelectorAll(e);
    return Array.prototype.slice.call(i);
  }

function f(e, t = document) {
    return t.querySelector(e);
  }

class g {
    constructor(e, t) {
      var i, s, o;
      if (
        ((o = []),
        (s = "components") in (i = this)
          ? Object.defineProperty(i, s, {
              value: o,
              enumerable: !0,
              configurable: !0,
              writable: !0,
            })
          : (i[s] = o),
        (this.Component = e),
        (this.parentEl = t || document.body),
        void 0 === e.selector)
      )
        throw new Error(
          `The component "${e.name}" does not implement the selector property, or it is nto available statically`,
        );
      const n = p(e.selector, this.parentEl);
      for (let e = 0; e < n.length; e++) this.components.push(new this.Component(n[e]));
    }
    make(e) {
      this.components.push(new this.Component(e));
    }
    forEach(e) {
      for (let t = 0; t < this.components.length; t++) e(this.components[t]);
    }
    callAll(e, ...t) {
      for (let i = 0; i < this.components.length; i++) this.components[i][e](...t);
    }
    destroy() {
      this.callAll("destroy");
    }
  }

var v = i(5317),
    x = i(5500);
