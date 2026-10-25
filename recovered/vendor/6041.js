// webpack module 6041
const __module = function (t, e) {
  !(function (t) {
    "use strict";
    class e {
      constructor(t) {
        this.controller_ = t;
      }
      get disabled() {
        return this.controller_.viewProps.get("disabled");
      }
      set disabled(t) {
        this.controller_.viewProps.set("disabled", t);
      }
      get hidden() {
        return this.controller_.viewProps.get("hidden");
      }
      set hidden(t) {
        this.controller_.viewProps.set("hidden", t);
      }
      dispose() {
        this.controller_.viewProps.set("disposed", !0);
      }
    }
    class n {
      constructor(t) {
        this.target = t;
      }
    }
    class r extends n {
      constructor(t, e, n, r) {
        super(t), (this.value = e), (this.presetKey = n), (this.last = null == r || r);
      }
    }
    function i(t) {
      return t;
    }
    function o(t) {
      return null == t;
    }
    const s = {
      alreadydisposed: () => "View has been already disposed",
      invalidparams: (t) => `Invalid parameters for '${t.name}'`,
      nomatchingcontroller: (t) => `No matching controller for '${t.key}'`,
      nomatchingview: (t) => `No matching view for '${JSON.stringify(t.params)}'`,
      notbindable: () => "Value is not bindable",
      propertynotfound: (t) => `Property '${t.name}' not found`,
      shouldneverhappen: () => "This error should never happen",
    };
    class a {
      constructor(t) {
        var e;
        (this.message =
          null !== (e = s[t.type](i(t.context))) && void 0 !== e ? e : "Unexpected error"),
          (this.name = this.constructor.name),
          (this.stack = new Error(this.message).stack),
          (this.type = t.type);
      }
      static alreadyDisposed() {
        return new a({ type: "alreadydisposed" });
      }
      static notBindable() {
        return new a({ type: "notbindable" });
      }
      static propertyNotFound(t) {
        return new a({ type: "propertynotfound", context: { name: t } });
      }
      static shouldNeverHappen() {
        return new a({ type: "shouldneverhappen" });
      }
    }
    class l {
      constructor() {
        this.observers_ = {};
      }
      on(t, e) {
        let n = this.observers_[t];
        return n || (n = this.observers_[t] = []), n.push({ handler: e }), this;
      }
      off(t, e) {
        const n = this.observers_[t];
        return n && (this.observers_[t] = n.filter((t) => t.handler !== e)), this;
      }
      emit(t, e) {
        const n = this.observers_[t];
        n &&
          n.forEach((t) => {
            t.handler(e);
          });
      }
    }
    const u = "tp";
    function c(t) {
      return (e, n) => [u, "-", t, "v", e ? `_${e}` : "", n ? `-${n}` : ""].join("");
    }
    function h(t, e) {
      return (n) => e(t(n));
    }
    function d(t) {
      return t.rawValue;
    }
    function p(t, e) {
      t.emitter.on("change", h(d, e)), e(t.rawValue);
    }
    function f(t, e, n) {
      p(t.value(e), n);
    }
    function m(t, e, n) {
      n ? t.classList.add(e) : t.classList.remove(e);
    }
    function v(t, e) {
      return (n) => {
        m(t, e, n);
      };
    }
    function g(t, e) {
      p(t, (t) => {
        e.textContent = null != t ? t : "";
      });
    }
    const _ = c("btn");
    class b {
      constructor(t, e) {
        (this.element = t.createElement("div")),
          this.element.classList.add(_()),
          e.viewProps.bindClassModifiers(this.element);
        const n = t.createElement("button");
        n.classList.add(_("b")),
          e.viewProps.bindDisabled(n),
          this.element.appendChild(n),
          (this.buttonElement = n);
        const r = t.createElement("div");
        r.classList.add(_("t")), g(e.props.value("title"), r), this.buttonElement.appendChild(r);
      }
    }
    class y {
      constructor(t, e) {
        (this.emitter = new l()),
          (this.onClick_ = this.onClick_.bind(this)),
          (this.props = e.props),
          (this.viewProps = e.viewProps),
          (this.view = new b(t, { props: this.props, viewProps: this.viewProps })),
          this.view.buttonElement.addEventListener("click", this.onClick_);
      }
      onClick_() {
        this.emitter.emit("click", { sender: this });
      }
    }
    class x {
      constructor(t, e) {
        var n;
        (this.constraint_ = null == e ? void 0 : e.constraint),
          (this.equals_ =
            null !== (n = null == e ? void 0 : e.equals) && void 0 !== n ? n : (t, e) => t === e),
          (this.emitter = new l()),
          (this.rawValue_ = t);
      }
      get constraint() {
        return this.constraint_;
      }
      get rawValue() {
        return this.rawValue_;
      }
      set rawValue(t) {
        this.setRawValue(t, { forceEmit: !1, last: !0 });
      }
      setRawValue(t, e) {
        const n = null != e ? e : { forceEmit: !1, last: !0 },
          r = this.constraint_ ? this.constraint_.constrain(t) : t;
        (!this.equals_(this.rawValue_, r) || n.forceEmit) &&
          (this.emitter.emit("beforechange", { sender: this }),
          (this.rawValue_ = r),
          this.emitter.emit("change", { options: n, rawValue: r, sender: this }));
      }
    }
    class w {
      constructor(t) {
        (this.emitter = new l()), (this.value_ = t);
      }
      get rawValue() {
        return this.value_;
      }
      set rawValue(t) {
        this.setRawValue(t, { forceEmit: !1, last: !0 });
      }
      setRawValue(t, e) {
        const n = null != e ? e : { forceEmit: !1, last: !0 };
        (this.value_ !== t || n.forceEmit) &&
          (this.emitter.emit("beforechange", { sender: this }),
          (this.value_ = t),
          this.emitter.emit("change", { options: n, rawValue: this.value_, sender: this }));
      }
    }
    function S(t, e) {
      const n = null == e ? void 0 : e.constraint,
        r = null == e ? void 0 : e.equals;
      return n || r ? new x(t, e) : new w(t);
    }
    class M {
      constructor(t) {
        (this.emitter = new l()), (this.valMap_ = t);
        for (const t in this.valMap_)
          this.valMap_[t].emitter.on("change", () => {
            this.emitter.emit("change", { key: t, sender: this });
          });
      }
      static createCore(t) {
        return Object.keys(t).reduce((e, n) => Object.assign(e, { [n]: S(t[n]) }), {});
      }
      static fromObject(t) {
        const e = this.createCore(t);
        return new M(e);
      }
      get(t) {
        return this.valMap_[t].rawValue;
      }
      set(t, e) {
        this.valMap_[t].rawValue = e;
      }
      value(t) {
        return this.valMap_[t];
      }
    }
    function T(t, e) {
      return i(
        Object.keys(e).reduce((n, r) => {
          if (void 0 === n) return;
          const i = (0, e[r])(t[r]);
          return i.succeeded ? Object.assign(Object.assign({}, n), { [r]: i.value }) : void 0;
        }, {}),
      );
    }
    function E(t, e) {
      return t.reduce((t, n) => {
        if (void 0 === t) return;
        const r = e(n);
        return r.succeeded && void 0 !== r.value ? [...t, r.value] : void 0;
      }, []);
    }
    function A(t) {
      return null !== t && "object" == typeof t;
    }
    function C(t) {
      return (e) => (n) => {
        if (!e && void 0 === n) return { succeeded: !1, value: void 0 };
        if (e && void 0 === n) return { succeeded: !0, value: void 0 };
        const r = t(n);
        return void 0 !== r ? { succeeded: !0, value: r } : { succeeded: !1, value: void 0 };
      };
    }
    function P(t) {
      return {
        custom: (e) => C(e)(t),
        boolean: C((t) => ("boolean" == typeof t ? t : void 0))(t),
        number: C((t) => ("number" == typeof t ? t : void 0))(t),
        string: C((t) => ("string" == typeof t ? t : void 0))(t),
        function: C((t) => ("function" == typeof t ? t : void 0))(t),
        constant: (e) => C((t) => (t === e ? e : void 0))(t),
        raw: C((t) => t)(t),
        object: (e) =>
          C((t) => {
            if (A(t)) return T(t, e);
          })(t),
        array: (e) =>
          C((t) => {
            if (Array.isArray(t)) return E(t, e);
          })(t),
      };
    }
    const R = { optional: P(!0), required: P(!1) };
    function L(t, e) {
      const n = R.required.object(e)(t);
      return n.succeeded ? n.value : void 0;
    }
    function k(t) {
      return t && t.parentElement && t.parentElement.removeChild(t), null;
    }
    function O() {
      return ["veryfirst", "first", "last", "verylast"];
    }
    const D = c(""),
      I = { veryfirst: "vfst", first: "fst", last: "lst", verylast: "vlst" };
    class U {
      constructor(t) {
        (this.parent_ = null),
          (this.blade = t.blade),
          (this.view = t.view),
          (this.viewProps = t.viewProps);
        const e = this.view.element;
        this.blade.value("positions").emitter.on("change", () => {
          O().forEach((t) => {
            e.classList.remove(D(void 0, I[t]));
          }),
            this.blade.get("positions").forEach((t) => {
              e.classList.add(D(void 0, I[t]));
            });
        }),
          this.viewProps.handleDispose(() => {
            k(e);
          });
      }
      get parent() {
        return this.parent_;
      }
    }
    const F = "http://www.w3.org/2000/svg";
    function N(t) {
      t.offsetHeight;
    }
    function B(t, e) {
      const n = t.style.transition;
      (t.style.transition = "none"), e(), (t.style.transition = n);
    }
    function V(t) {
      return void 0 !== t.ontouchstart;
    }
    function z(t) {
      for (; t.childNodes.length > 0; ) t.removeChild(t.childNodes[0]);
    }
    function G(t) {
      return t.relatedTarget
        ? i(t.relatedTarget)
        : "explicitOriginalTarget" in t
          ? t.explicitOriginalTarget
          : null;
    }
    const H = c("lbl");
    function j(t, e) {
      const n = t.createDocumentFragment();
      return (
        e
          .split("\n")
          .map((e) => t.createTextNode(e))
          .forEach((e, r) => {
            r > 0 && n.appendChild(t.createElement("br")), n.appendChild(e);
          }),
        n
      );
    }
    class W {
      constructor(t, e) {
        (this.element = t.createElement("div")),
          this.element.classList.add(H()),
          e.viewProps.bindClassModifiers(this.element);
        const n = t.createElement("div");
        n.classList.add(H("l")),
          f(e.props, "label", (e) => {
            o(e)
              ? this.element.classList.add(H(void 0, "nol"))
              : (this.element.classList.remove(H(void 0, "nol")), z(n), n.appendChild(j(t, e)));
          }),
          this.element.appendChild(n),
          (this.labelElement = n);
        const r = t.createElement("div");
        r.classList.add(H("v")), this.element.appendChild(r), (this.valueElement = r);
      }
    }
    class K extends U {
      constructor(t, e) {
        const n = e.valueController.viewProps;
        super(
          Object.assign(Object.assign({}, e), {
            view: new W(t, { props: e.props, viewProps: n }),
            viewProps: n,
          }),
        ),
          (this.props = e.props),
          (this.valueController = e.valueController),
          this.view.valueElement.appendChild(this.valueController.view.element);
      }
    }
    class q extends U {
      constructor(t) {
        super(t), (this.value = t.value);
      }
    }
    class X extends M {
      constructor(t) {
        super(t);
      }
      static create(t) {
        const e = {
            completed: !0,
            expanded: t,
            expandedHeight: null,
            shouldFixHeight: !1,
            temporaryExpanded: null,
          },
          n = M.createCore(e);
        return new X(n);
      }
      get styleExpanded() {
        var t;
        return null !== (t = this.get("temporaryExpanded")) && void 0 !== t
          ? t
          : this.get("expanded");
      }
      get styleHeight() {
        if (!this.styleExpanded) return "0";
        const t = this.get("expandedHeight");
        return this.get("shouldFixHeight") && !o(t) ? `${t}px` : "auto";
      }
      bindExpandedClass(t, e) {
        f(this, "expanded", () => {
          this.styleExpanded ? t.classList.add(e) : t.classList.remove(e);
        });
      }
    }
    function Y(t) {
      return X.create(t);
    }
    function $(t, e) {
      let n = 0;
      return (
        B(e, () => {
          t.set("expandedHeight", null),
            t.set("temporaryExpanded", !0),
            N(e),
            (n = e.clientHeight),
            t.set("temporaryExpanded", null),
            N(e);
        }),
        n
      );
    }
    function Z(t, e) {
      e.style.height = t.styleHeight;
    }
    function J(t, e) {
      t.value("expanded").emitter.on("beforechange", () => {
        t.set("completed", !1),
          o(t.get("expandedHeight")) && t.set("expandedHeight", $(t, e)),
          t.set("shouldFixHeight", !0),
          N(e);
      }),
        t.emitter.on("change", () => {
          Z(t, e);
        }),
        Z(t, e),
        e.addEventListener("transitionend", (e) => {
          "height" === e.propertyName &&
            (t.set("shouldFixHeight", !1), t.set("expandedHeight", null), t.set("completed", !0));
        });
    }
    class Q {
      constructor(t, e) {
        const n = c(e.viewName);
        (this.element = t.createElement("div")),
          this.element.classList.add(n()),
          e.viewProps.bindClassModifiers(this.element);
      }
    }
    class tt extends q {
      constructor(t, e) {
        const n = e.valueController.viewProps;
        super(
          Object.assign(Object.assign({}, e), {
            value: e.valueController.value,
            view: new W(t, { props: e.props, viewProps: n }),
            viewProps: n,
          }),
        ),
          (this.props = e.props),
          (this.valueController = e.valueController),
          this.view.valueElement.appendChild(this.valueController.view.element);
      }
    }
    const et = c("");
    function nt(t, e) {
      return v(t, et(void 0, e));
    }
    class rt extends M {
      constructor(t) {
        super(t);
      }
      static create(t) {
        var e, n;
        const r = null != t ? t : {},
          i = {
            disabled: null !== (e = r.disabled) && void 0 !== e && e,
            disposed: !1,
            hidden: null !== (n = r.hidden) && void 0 !== n && n,
          },
          o = M.createCore(i);
        return new rt(o);
      }
      bindClassModifiers(t) {
        f(this, "disabled", nt(t, "disabled")), f(this, "hidden", nt(t, "hidden"));
      }
      bindDisabled(t) {
        f(this, "disabled", (e) => {
          t.disabled = e;
        });
      }
      bindTabIndex(t) {
        f(this, "disabled", (e) => {
          t.tabIndex = e ? -1 : 0;
        });
      }
      handleDispose(t) {
        this.value("disposed").emitter.on("change", (e) => {
          e && t();
        });
      }
    }
    class it {
      constructor() {
        (this.disabled = !1), (this.emitter = new l());
      }
      dispose() {}
      tick() {
        this.disabled || this.emitter.emit("tick", { sender: this });
      }
    }
    class ot {
      constructor(t, e) {
        (this.disabled_ = !1),
          (this.timerId_ = null),
          (this.onTick_ = this.onTick_.bind(this)),
          (this.doc_ = t),
          (this.emitter = new l()),
          (this.interval_ = e),
          this.setTimer_();
      }
      get disabled() {
        return this.disabled_;
      }
      set disabled(t) {
        (this.disabled_ = t), this.disabled_ ? this.clearTimer_() : this.setTimer_();
      }
      dispose() {
        this.clearTimer_();
      }
      clearTimer_() {
        if (null === this.timerId_) return;
        const t = this.doc_.defaultView;
        t && t.clearInterval(this.timerId_), (this.timerId_ = null);
      }
      setTimer_() {
        if ((this.clearTimer_(), this.interval_ <= 0)) return;
        const t = this.doc_.defaultView;
        t && (this.timerId_ = t.setInterval(this.onTick_, this.interval_));
      }
      onTick_() {
        this.disabled_ || this.emitter.emit("tick", { sender: this });
      }
    }
    class st {
      constructor(t) {
        this.constraints = t;
      }
      constrain(t) {
        return this.constraints.reduce((t, e) => e.constrain(t), t);
      }
    }
    function at(t, e) {
      if (t instanceof e) return t;
      if (t instanceof st) {
        const n = t.constraints.reduce((t, n) => t || (n instanceof e ? n : null), null);
        if (n) return n;
      }
      return null;
    }
    class lt {
      constructor(t) {
        (this.maxValue = t.max), (this.minValue = t.min);
      }
      constrain(t) {
        let e = t;
        return (
          o(this.minValue) || (e = Math.max(e, this.minValue)),
          o(this.maxValue) || (e = Math.min(e, this.maxValue)),
          e
        );
      }
    }
    class ut {
      constructor(t) {
        this.step = t;
      }
      constrain(t) {
        return (t < 0 ? -Math.round(-t / this.step) : Math.round(t / this.step)) * this.step;
      }
    }
    const ct = c("pop");
    class ht {
      constructor(t, e) {
        (this.element = t.createElement("div")),
          this.element.classList.add(ct()),
          e.viewProps.bindClassModifiers(this.element),
          p(e.shows, v(this.element, ct(void 0, "v")));
      }
    }
    class dt {
      constructor(t, e) {
        (this.shows = S(!1)),
          (this.viewProps = e.viewProps),
          (this.view = new ht(t, { shows: this.shows, viewProps: this.viewProps }));
      }
    }
    const pt = c("txt");
    class ft {
      constructor(t, e) {
        (this.onChange_ = this.onChange_.bind(this)),
          (this.element = t.createElement("div")),
          this.element.classList.add(pt()),
          e.viewProps.bindClassModifiers(this.element),
          (this.props_ = e.props),
          this.props_.emitter.on("change", this.onChange_);
        const n = t.createElement("input");
        n.classList.add(pt("i")),
          (n.type = "text"),
          e.viewProps.bindDisabled(n),
          this.element.appendChild(n),
          (this.inputElement = n),
          e.value.emitter.on("change", this.onChange_),
          (this.value_ = e.value),
          this.refresh();
      }
      refresh() {
        const t = this.props_.get("formatter");
        this.inputElement.value = t(this.value_.rawValue);
      }
      onChange_() {
        this.refresh();
      }
    }
    class mt {
      constructor(t, e) {
        (this.onInputChange_ = this.onInputChange_.bind(this)),
          (this.parser_ = e.parser),
          (this.props = e.props),
          (this.value = e.value),
          (this.viewProps = e.viewProps),
          (this.view = new ft(t, { props: e.props, value: this.value, viewProps: this.viewProps })),
          this.view.inputElement.addEventListener("change", this.onInputChange_);
      }
      onInputChange_(t) {
        const e = i(t.currentTarget).value,
          n = this.parser_(e);
        o(n) || (this.value.rawValue = n), this.view.refresh();
      }
    }
    class vt {
      constructor(t) {
        this.text = t;
      }
      evaluate() {
        return Number(this.text);
      }
      toString() {
        return this.text;
      }
    }
    const gt = {
      "**": (t, e) => Math.pow(t, e),
      "*": (t, e) => t * e,
      "/": (t, e) => t / e,
      "%": (t, e) => t % e,
      "+": (t, e) => t + e,
      "-": (t, e) => t - e,
      "<<": (t, e) => t << e,
      ">>": (t, e) => t >> e,
      ">>>": (t, e) => t >>> e,
      "&": (t, e) => t & e,
      "^": (t, e) => t ^ e,
      "|": (t, e) => t | e,
    };
    class _t {
      constructor(t, e, n) {
        (this.left = e), (this.operator = t), (this.right = n);
      }
      evaluate() {
        const t = gt[this.operator];
        if (!t) throw new Error(`unexpected binary operator: '${this.operator}`);
        return t(this.left.evaluate(), this.right.evaluate());
      }
      toString() {
        return ["b(", this.left.toString(), this.operator, this.right.toString(), ")"].join(" ");
      }
    }
    const bt = { "+": (t) => t, "-": (t) => -t, "~": (t) => ~t };
    class yt {
      constructor(t, e) {
        (this.operator = t), (this.expression = e);
      }
      evaluate() {
        const t = bt[this.operator];
        if (!t) throw new Error(`unexpected unary operator: '${this.operator}`);
        return t(this.expression.evaluate());
      }
      toString() {
        return ["u(", this.operator, this.expression.toString(), ")"].join(" ");
      }
    }
    function xt(t) {
      return (e, n) => {
        for (let r = 0; r < t.length; r++) {
          const i = t[r](e, n);
          if ("" !== i) return i;
        }
        return "";
      };
    }
    function wt(t, e) {
      var n;
      const r = t.substr(e).match(/^\s+/);
      return null !== (n = r && r[0]) && void 0 !== n ? n : "";
    }
    function St(t, e) {
      const n = t.substr(e, 1);
      return n.match(/^[1-9]$/) ? n : "";
    }
    function Mt(t, e) {
      var n;
      const r = t.substr(e).match(/^[0-9]+/);
      return null !== (n = r && r[0]) && void 0 !== n ? n : "";
    }
    function Tt(t, e) {
      const n = Mt(t, e);
      if ("" !== n) return n;
      const r = t.substr(e, 1);
      if ("-" !== r && "+" !== r) return "";
      const i = Mt(t, (e += 1));
      return "" === i ? "" : r + i;
    }
    function Et(t, e) {
      const n = t.substr(e, 1);
      if (((e += 1), "e" !== n.toLowerCase())) return "";
      const r = Tt(t, e);
      return "" === r ? "" : n + r;
    }
    function At(t, e) {
      const n = t.substr(e, 1);
      if ("0" === n) return n;
      const r = St(t, e);
      return (e += r.length), "" === r ? "" : r + Mt(t, e);
    }
    function Ct(t, e) {
      const n = At(t, e);
      if (((e += n.length), "" === n)) return "";
      const r = t.substr(e, 1);
      if (((e += r.length), "." !== r)) return "";
      const i = Mt(t, e);
      return n + r + i + Et(t, (e += i.length));
    }
    function Pt(t, e) {
      const n = t.substr(e, 1);
      if (((e += n.length), "." !== n)) return "";
      const r = Mt(t, e);
      return (e += r.length), "" === r ? "" : n + r + Et(t, e);
    }
    function Rt(t, e) {
      const n = At(t, e);
      return (e += n.length), "" === n ? "" : n + Et(t, e);
    }
    const Lt = xt([Ct, Pt, Rt]);
    function kt(t, e) {
      var n;
      const r = t.substr(e).match(/^[01]+/);
      return null !== (n = r && r[0]) && void 0 !== n ? n : "";
    }
    function Ot(t, e) {
      const n = t.substr(e, 2);
      if (((e += n.length), "0b" !== n.toLowerCase())) return "";
      const r = kt(t, e);
      return "" === r ? "" : n + r;
    }
    function Dt(t, e) {
      var n;
      const r = t.substr(e).match(/^[0-7]+/);
      return null !== (n = r && r[0]) && void 0 !== n ? n : "";
    }
    function It(t, e) {
      const n = t.substr(e, 2);
      if (((e += n.length), "0o" !== n.toLowerCase())) return "";
      const r = Dt(t, e);
      return "" === r ? "" : n + r;
    }
    function Ut(t, e) {
      var n;
      const r = t.substr(e).match(/^[0-9a-f]+/i);
      return null !== (n = r && r[0]) && void 0 !== n ? n : "";
    }
    function Ft(t, e) {
      const n = t.substr(e, 2);
      if (((e += n.length), "0x" !== n.toLowerCase())) return "";
      const r = Ut(t, e);
      return "" === r ? "" : n + r;
    }
    const Nt = xt([Ot, It, Ft]),
      Bt = xt([Nt, Lt]);
    function Vt(t, e) {
      const n = Bt(t, e);
      return (e += n.length), "" === n ? null : { evaluable: new vt(n), cursor: e };
    }
    function zt(t, e) {
      const n = t.substr(e, 1);
      if (((e += n.length), "(" !== n)) return null;
      const r = qt(t, e);
      if (!r) return null;
      (e = r.cursor), (e += wt(t, e).length);
      const i = t.substr(e, 1);
      return (e += i.length), ")" !== i ? null : { evaluable: r.evaluable, cursor: e };
    }
    function Gt(t, e) {
      return Vt(t, e) || zt(t, e);
    }
    function Ht(t, e) {
      const n = Gt(t, e);
      if (n) return n;
      const r = t.substr(e, 1);
      if (((e += r.length), "+" !== r && "-" !== r && "~" !== r)) return null;
      const i = Ht(t, e);
      return i ? { cursor: (e = i.cursor), evaluable: new yt(r, i.evaluable) } : null;
    }
    function jt(t, e, n) {
      n += wt(e, n).length;
      const r = t.filter((t) => e.startsWith(t, n))[0];
      return r ? ((n += r.length), { cursor: (n += wt(e, n).length), operator: r }) : null;
    }
    function Wt(t, e) {
      return (n, r) => {
        const i = t(n, r);
        if (!i) return null;
        r = i.cursor;
        let o = i.evaluable;
        for (;;) {
          const i = jt(e, n, r);
          if (!i) break;
          r = i.cursor;
          const s = t(n, r);
          if (!s) return null;
          (r = s.cursor), (o = new _t(i.operator, o, s.evaluable));
        }
        return o ? { cursor: r, evaluable: o } : null;
      };
    }
    const Kt = [
      ["**"],
      ["*", "/", "%"],
      ["+", "-"],
      ["<<", ">>>", ">>"],
      ["&"],
      ["^"],
      ["|"],
    ].reduce((t, e) => Wt(t, e), Ht);
    function qt(t, e) {
      return (e += wt(t, e).length), Kt(t, e);
    }
    function Xt(t) {
      const e = qt(t, 0);
      return e ? (e.cursor + wt(t, e.cursor).length !== t.length ? null : e.evaluable) : null;
    }
    function Yt(t) {
      var e;
      const n = Xt(t);
      return null !== (e = null == n ? void 0 : n.evaluate()) && void 0 !== e ? e : null;
    }
    function $t(t) {
      if ("number" == typeof t) return t;
      if ("string" == typeof t) {
        const e = Yt(t);
        if (!o(e)) return e;
      }
      return 0;
    }
    function Zt(t) {
      return (e) => e.toFixed(Math.max(Math.min(t, 20), 0));
    }
    function Jt(t, e) {
      for (; t.length < e; ) t.push(void 0);
    }
    function Qt(t) {
      const e = [];
      return Jt(e, t), S(e);
    }
    function te(t) {
      const e = t.indexOf(void 0);
      return i(e < 0 ? t : t.slice(0, e));
    }
    function ee(t, e) {
      const n = [...te(t), e];
      return n.length > t.length ? n.splice(0, n.length - t.length) : Jt(n, t.length), n;
    }
    function ne({ primary: t, secondary: e, forward: n, backward: r }) {
      let i = !1;
      function o(t) {
        i || ((i = !0), t(), (i = !1));
      }
      t.emitter.on("change", (r) => {
        o(() => {
          e.setRawValue(n(t, e), r.options);
        });
      }),
        e.emitter.on("change", (i) => {
          o(() => {
            t.setRawValue(r(t, e), i.options);
          }),
            o(() => {
              e.setRawValue(n(t, e), i.options);
            });
        }),
        o(() => {
          e.setRawValue(n(t, e), { forceEmit: !1, last: !0 });
        });
    }
    function re(t, e) {
      const n = t * (e.altKey ? 0.1 : 1) * (e.shiftKey ? 10 : 1);
      return e.upKey ? +n : e.downKey ? -n : 0;
    }
    function ie(t) {
      return {
        altKey: t.altKey,
        downKey: "ArrowDown" === t.key,
        shiftKey: t.shiftKey,
        upKey: "ArrowUp" === t.key,
      };
    }
    function oe(t) {
      return {
        altKey: t.altKey,
        downKey: "ArrowLeft" === t.key,
        shiftKey: t.shiftKey,
        upKey: "ArrowRight" === t.key,
      };
    }
    function se(t) {
      return "ArrowUp" === t || "ArrowDown" === t;
    }
    function ae(t) {
      return se(t) || "ArrowLeft" === t || "ArrowRight" === t;
    }
    function le(t, e) {
      const n = e.ownerDocument.defaultView,
        r = e.getBoundingClientRect();
      return {
        x: t.pageX - (((n && n.scrollX) || 0) + r.left),
        y: t.pageY - (((n && n.scrollY) || 0) + r.top),
      };
    }
    class ue {
      constructor(t) {
        (this.lastTouch_ = null),
          (this.onDocumentMouseMove_ = this.onDocumentMouseMove_.bind(this)),
          (this.onDocumentMouseUp_ = this.onDocumentMouseUp_.bind(this)),
          (this.onMouseDown_ = this.onMouseDown_.bind(this)),
          (this.onTouchEnd_ = this.onTouchEnd_.bind(this)),
          (this.onTouchMove_ = this.onTouchMove_.bind(this)),
          (this.onTouchStart_ = this.onTouchStart_.bind(this)),
          (this.elem_ = t),
          (this.emitter = new l()),
          t.addEventListener("touchstart", this.onTouchStart_),
          t.addEventListener("touchmove", this.onTouchMove_),
          t.addEventListener("touchend", this.onTouchEnd_),
          t.addEventListener("mousedown", this.onMouseDown_);
      }
      computePosition_(t) {
        const e = this.elem_.getBoundingClientRect();
        return {
          bounds: { width: e.width, height: e.height },
          point: t ? { x: t.x, y: t.y } : null,
        };
      }
      onMouseDown_(t) {
        var e;
        t.preventDefault(), null === (e = t.currentTarget) || void 0 === e || e.focus();
        const n = this.elem_.ownerDocument;
        n.addEventListener("mousemove", this.onDocumentMouseMove_),
          n.addEventListener("mouseup", this.onDocumentMouseUp_),
          this.emitter.emit("down", {
            altKey: t.altKey,
            data: this.computePosition_(le(t, this.elem_)),
            sender: this,
            shiftKey: t.shiftKey,
          });
      }
      onDocumentMouseMove_(t) {
        this.emitter.emit("move", {
          altKey: t.altKey,
          data: this.computePosition_(le(t, this.elem_)),
          sender: this,
          shiftKey: t.shiftKey,
        });
      }
      onDocumentMouseUp_(t) {
        const e = this.elem_.ownerDocument;
        e.removeEventListener("mousemove", this.onDocumentMouseMove_),
          e.removeEventListener("mouseup", this.onDocumentMouseUp_),
          this.emitter.emit("up", {
            altKey: t.altKey,
            data: this.computePosition_(le(t, this.elem_)),
            sender: this,
            shiftKey: t.shiftKey,
          });
      }
      onTouchStart_(t) {
        t.preventDefault();
        const e = t.targetTouches.item(0),
          n = this.elem_.getBoundingClientRect();
        this.emitter.emit("down", {
          altKey: t.altKey,
          data: this.computePosition_(e ? { x: e.clientX - n.left, y: e.clientY - n.top } : void 0),
          sender: this,
          shiftKey: t.shiftKey,
        }),
          (this.lastTouch_ = e);
      }
      onTouchMove_(t) {
        const e = t.targetTouches.item(0),
          n = this.elem_.getBoundingClientRect();
        this.emitter.emit("move", {
          altKey: t.altKey,
          data: this.computePosition_(e ? { x: e.clientX - n.left, y: e.clientY - n.top } : void 0),
          sender: this,
          shiftKey: t.shiftKey,
        }),
          (this.lastTouch_ = e);
      }
      onTouchEnd_(t) {
        var e;
        const n = null !== (e = t.targetTouches.item(0)) && void 0 !== e ? e : this.lastTouch_,
          r = this.elem_.getBoundingClientRect();
        this.emitter.emit("up", {
          altKey: t.altKey,
          data: this.computePosition_(n ? { x: n.clientX - r.left, y: n.clientY - r.top } : void 0),
          sender: this,
          shiftKey: t.shiftKey,
        });
      }
    }
    function ce(t, e, n, r, i) {
      return r + ((t - e) / (n - e)) * (i - r);
    }
    function he(t) {
      return String(t.toFixed(10)).split(".")[1].replace(/0+$/, "").length;
    }
    function de(t, e, n) {
      return Math.min(Math.max(t, e), n);
    }
    const pe = c("txt");
    class fe {
      constructor(t, e) {
        (this.onChange_ = this.onChange_.bind(this)),
          (this.props_ = e.props),
          this.props_.emitter.on("change", this.onChange_),
          (this.element = t.createElement("div")),
          this.element.classList.add(pe(), pe(void 0, "num")),
          e.arrayPosition && this.element.classList.add(pe(void 0, e.arrayPosition)),
          e.viewProps.bindClassModifiers(this.element);
        const n = t.createElement("input");
        n.classList.add(pe("i")),
          (n.type = "text"),
          e.viewProps.bindDisabled(n),
          this.element.appendChild(n),
          (this.inputElement = n),
          (this.onDraggingChange_ = this.onDraggingChange_.bind(this)),
          (this.dragging_ = e.dragging),
          this.dragging_.emitter.on("change", this.onDraggingChange_),
          this.element.classList.add(pe()),
          this.inputElement.classList.add(pe("i"));
        const r = t.createElement("div");
        r.classList.add(pe("k")), this.element.appendChild(r), (this.knobElement = r);
        const i = t.createElementNS(F, "svg");
        i.classList.add(pe("g")), this.knobElement.appendChild(i);
        const o = t.createElementNS(F, "path");
        o.classList.add(pe("gb")), i.appendChild(o), (this.guideBodyElem_ = o);
        const s = t.createElementNS(F, "path");
        s.classList.add(pe("gh")), i.appendChild(s), (this.guideHeadElem_ = s);
        const a = t.createElement("div");
        a.classList.add(c("tt")()),
          this.knobElement.appendChild(a),
          (this.tooltipElem_ = a),
          e.value.emitter.on("change", this.onChange_),
          (this.value = e.value),
          this.refresh();
      }
      onDraggingChange_(t) {
        if (null === t.rawValue) return void this.element.classList.remove(pe(void 0, "drg"));
        this.element.classList.add(pe(void 0, "drg"));
        const e = t.rawValue / this.props_.get("draggingScale"),
          n = e + (e > 0 ? -1 : e < 0 ? 1 : 0),
          r = de(-n, -4, 4);
        this.guideHeadElem_.setAttributeNS(
          null,
          "d",
          [`M ${n + r},0 L${n},4 L${n + r},8`, `M ${e},-1 L${e},9`].join(" "),
        ),
          this.guideBodyElem_.setAttributeNS(null, "d", `M 0,4 L${e},4`);
        const i = this.props_.get("formatter");
        (this.tooltipElem_.textContent = i(this.value.rawValue)),
          (this.tooltipElem_.style.left = `${e}px`);
      }
      refresh() {
        const t = this.props_.get("formatter");
        this.inputElement.value = t(this.value.rawValue);
      }
      onChange_() {
        this.refresh();
      }
    }
    class me {
      constructor(t, e) {
        (this.originRawValue_ = 0),
          (this.onInputChange_ = this.onInputChange_.bind(this)),
          (this.onInputKeyDown_ = this.onInputKeyDown_.bind(this)),
          (this.onInputKeyUp_ = this.onInputKeyUp_.bind(this)),
          (this.onPointerDown_ = this.onPointerDown_.bind(this)),
          (this.onPointerMove_ = this.onPointerMove_.bind(this)),
          (this.onPointerUp_ = this.onPointerUp_.bind(this)),
          (this.baseStep_ = e.baseStep),
          (this.parser_ = e.parser),
          (this.props = e.props),
          (this.value = e.value),
          (this.viewProps = e.viewProps),
          (this.dragging_ = S(null)),
          (this.view = new fe(t, {
            arrayPosition: e.arrayPosition,
            dragging: this.dragging_,
            props: this.props,
            value: this.value,
            viewProps: this.viewProps,
          })),
          this.view.inputElement.addEventListener("change", this.onInputChange_),
          this.view.inputElement.addEventListener("keydown", this.onInputKeyDown_),
          this.view.inputElement.addEventListener("keyup", this.onInputKeyUp_);
        const n = new ue(this.view.knobElement);
        n.emitter.on("down", this.onPointerDown_),
          n.emitter.on("move", this.onPointerMove_),
          n.emitter.on("up", this.onPointerUp_);
      }
      onInputChange_(t) {
        const e = i(t.currentTarget).value,
          n = this.parser_(e);
        o(n) || (this.value.rawValue = n), this.view.refresh();
      }
      onInputKeyDown_(t) {
        const e = re(this.baseStep_, ie(t));
        0 !== e && this.value.setRawValue(this.value.rawValue + e, { forceEmit: !1, last: !1 });
      }
      onInputKeyUp_(t) {
        0 !== re(this.baseStep_, ie(t)) &&
          this.value.setRawValue(this.value.rawValue, { forceEmit: !0, last: !0 });
      }
      onPointerDown_() {
        (this.originRawValue_ = this.value.rawValue), (this.dragging_.rawValue = 0);
      }
      computeDraggingValue_(t) {
        if (!t.point) return null;
        const e = t.point.x - t.bounds.width / 2;
        return this.originRawValue_ + e * this.props.get("draggingScale");
      }
      onPointerMove_(t) {
        const e = this.computeDraggingValue_(t.data);
        null !== e &&
          (this.value.setRawValue(e, { forceEmit: !1, last: !1 }),
          (this.dragging_.rawValue = this.value.rawValue - this.originRawValue_));
      }
      onPointerUp_(t) {
        const e = this.computeDraggingValue_(t.data);
        null !== e &&
          (this.value.setRawValue(e, { forceEmit: !0, last: !0 }),
          (this.dragging_.rawValue = null));
      }
    }
    function ve(t, e) {
      t.write(e);
    }
    function ge(t) {
      const e = t ? at(t, ut) : null;
      return e ? e.step : null;
    }
    function _e(t, e) {
      const n = t && at(t, ut);
      return n ? he(n.step) : Math.max(he(e), 2);
    }
    function be(t) {
      const e = ge(t);
      return null != e ? e : 1;
    }
    function ye(t, e) {
      var n;
      const r = t && at(t, ut),
        i = Math.abs(null !== (n = null == r ? void 0 : r.step) && void 0 !== n ? n : e);
      return 0 === i ? 0.1 : Math.pow(10, Math.floor(Math.log10(i)) - 1);
    }
    class xe {
      constructor(t) {
        (this.components = t.components), (this.asm_ = t.assembly);
      }
      constrain(t) {
        const e = this.asm_.toComponents(t).map((t, e) => {
          var n, r;
          return null !==
            (r = null === (n = this.components[e]) || void 0 === n ? void 0 : n.constrain(t)) &&
            void 0 !== r
            ? r
            : t;
        });
        return this.asm_.fromComponents(e);
      }
    }
    const we = c("pndtxt");
    class Se {
      constructor(t, e) {
        (this.textViews = e.textViews),
          (this.element = t.createElement("div")),
          this.element.classList.add(we()),
          this.textViews.forEach((e) => {
            const n = t.createElement("div");
            n.classList.add(we("a")), n.appendChild(e.element), this.element.appendChild(n);
          });
      }
    }
    function Me(t, e, n) {
      return new me(t, {
        arrayPosition: 0 === n ? "fst" : n === e.axes.length - 1 ? "lst" : "mid",
        baseStep: e.axes[n].baseStep,
        parser: e.parser,
        props: e.axes[n].textProps,
        value: S(0, { constraint: e.axes[n].constraint }),
        viewProps: e.viewProps,
      });
    }
    class Te {
      constructor(t, e) {
        (this.value = e.value),
          (this.viewProps = e.viewProps),
          (this.acs_ = e.axes.map((n, r) => Me(t, e, r))),
          this.acs_.forEach((t, n) => {
            ne({
              primary: this.value,
              secondary: t.value,
              forward: (t) => e.assembly.toComponents(t.rawValue)[n],
              backward: (t, r) => {
                const i = e.assembly.toComponents(t.rawValue);
                return (i[n] = r.rawValue), e.assembly.fromComponents(i);
              },
            });
          }),
          (this.view = new Se(t, { textViews: this.acs_.map((t) => t.view) }));
      }
    }
    function Ee(t) {
      return "step" in t && !o(t.step) ? new ut(t.step) : null;
    }
    function Ae(t) {
      return ("max" in t && !o(t.max)) || ("min" in t && !o(t.min))
        ? new lt({ max: t.max, min: t.min })
        : null;
    }
    const Ce = { monitor: { defaultInterval: 200, defaultLineCount: 3 } };
    class Pe {
      constructor() {
        (this.emitter = new l()), (this.index_ = -1);
      }
      get index() {
        return this.index_;
      }
      set index(t) {
        this.index_ !== t &&
          ((this.index_ = t), this.emitter.emit("change", { index: t, sender: this }));
      }
    }
    const Re = c("grl");
    class Le {
      constructor(t, e) {
        (this.onCursorChange_ = this.onCursorChange_.bind(this)),
          (this.onValueUpdate_ = this.onValueUpdate_.bind(this)),
          (this.element = t.createElement("div")),
          this.element.classList.add(Re()),
          e.viewProps.bindClassModifiers(this.element),
          (this.formatter_ = e.formatter),
          (this.minValue_ = e.minValue),
          (this.maxValue_ = e.maxValue),
          (this.cursor_ = e.cursor),
          this.cursor_.emitter.on("change", this.onCursorChange_);
        const n = t.createElementNS(F, "svg");
        n.classList.add(Re("g")),
          (n.style.height = `calc(var(--bld-us) * ${e.lineCount})`),
          this.element.appendChild(n),
          (this.svgElem_ = n);
        const r = t.createElementNS(F, "polyline");
        this.svgElem_.appendChild(r), (this.lineElem_ = r);
        const i = t.createElement("div");
        i.classList.add(Re("t"), c("tt")()),
          this.element.appendChild(i),
          (this.tooltipElem_ = i),
          e.value.emitter.on("change", this.onValueUpdate_),
          (this.value = e.value),
          this.update_();
      }
      get graphElement() {
        return this.svgElem_;
      }
      update_() {
        const t = this.svgElem_.getBoundingClientRect(),
          e = this.value.rawValue.length - 1,
          n = this.minValue_,
          r = this.maxValue_,
          i = [];
        this.value.rawValue.forEach((o, s) => {
          if (void 0 === o) return;
          const a = ce(s, 0, e, 0, t.width),
            l = ce(o, n, r, t.height, 0);
          i.push([a, l].join(","));
        }),
          this.lineElem_.setAttributeNS(null, "points", i.join(" "));
        const o = this.tooltipElem_,
          s = this.value.rawValue[this.cursor_.index];
        if (void 0 === s) return void o.classList.remove(Re("t", "a"));
        const a = ce(this.cursor_.index, 0, e, 0, t.width),
          l = ce(s, n, r, t.height, 0);
        (o.style.left = `${a}px`),
          (o.style.top = `${l}px`),
          (o.textContent = `${this.formatter_(s)}`),
          o.classList.contains(Re("t", "a")) ||
            (o.classList.add(Re("t", "a"), Re("t", "in")), N(o), o.classList.remove(Re("t", "in")));
      }
      onValueUpdate_() {
        this.update_();
      }
      onCursorChange_() {
        this.update_();
      }
    }
    class ke {
      constructor(t, e) {
        if (
          ((this.onGraphMouseMove_ = this.onGraphMouseMove_.bind(this)),
          (this.onGraphMouseLeave_ = this.onGraphMouseLeave_.bind(this)),
          (this.onGraphPointerDown_ = this.onGraphPointerDown_.bind(this)),
          (this.onGraphPointerMove_ = this.onGraphPointerMove_.bind(this)),
          (this.onGraphPointerUp_ = this.onGraphPointerUp_.bind(this)),
          (this.value = e.value),
          (this.viewProps = e.viewProps),
          (this.cursor_ = new Pe()),
          (this.view = new Le(t, {
            cursor: this.cursor_,
            formatter: e.formatter,
            lineCount: e.lineCount,
            maxValue: e.maxValue,
            minValue: e.minValue,
            value: this.value,
            viewProps: this.viewProps,
          })),
          V(t))
        ) {
          const t = new ue(this.view.element);
          t.emitter.on("down", this.onGraphPointerDown_),
            t.emitter.on("move", this.onGraphPointerMove_),
            t.emitter.on("up", this.onGraphPointerUp_);
        } else
          this.view.element.addEventListener("mousemove", this.onGraphMouseMove_),
            this.view.element.addEventListener("mouseleave", this.onGraphMouseLeave_);
      }
      onGraphMouseLeave_() {
        this.cursor_.index = -1;
      }
      onGraphMouseMove_(t) {
        const e = this.view.element.getBoundingClientRect();
        this.cursor_.index = Math.floor(ce(t.offsetX, 0, e.width, 0, this.value.rawValue.length));
      }
      onGraphPointerDown_(t) {
        this.onGraphPointerMove_(t);
      }
      onGraphPointerMove_(t) {
        t.data.point
          ? (this.cursor_.index = Math.floor(
              ce(t.data.point.x, 0, t.data.bounds.width, 0, this.value.rawValue.length),
            ))
          : (this.cursor_.index = -1);
      }
      onGraphPointerUp_() {
        this.cursor_.index = -1;
      }
    }
    class Oe {
      constructor(t) {
        this.controller_ = t;
      }
      get disabled() {
        return this.controller_.viewProps.get("disabled");
      }
      set disabled(t) {
        this.controller_.viewProps.set("disabled", t);
      }
      get title() {
        var t;
        return null !== (t = this.controller_.props.get("title")) && void 0 !== t ? t : "";
      }
      set title(t) {
        this.controller_.props.set("title", t);
      }
      on(t, e) {
        const r = e.bind(this);
        return (
          this.controller_.emitter.on(t, () => {
            r(new n(this));
          }),
          this
        );
      }
    }
    class De extends n {
      constructor(t, e, n) {
        super(t), (this.cell = e), (this.index = n);
      }
    }
    class Ie extends e {
      constructor(t) {
        super(t), (this.cellToApiMap_ = new Map()), (this.emitter_ = new l());
        const e = this.controller_.valueController;
        e.cellControllers.forEach((t, n) => {
          const r = new Oe(t);
          this.cellToApiMap_.set(t, r),
            t.emitter.on("click", () => {
              const t = n % e.size[0],
                i = Math.floor(n / e.size[0]);
              this.emitter_.emit("click", { event: new De(this, r, [t, i]) });
            });
        });
      }
      cell(t, e) {
        const n = this.controller_.valueController,
          r = n.cellControllers[e * n.size[0] + t];
        return this.cellToApiMap_.get(r);
      }
      on(t, e) {
        const n = e.bind(this);
        return (
          this.emitter_.on(t, (t) => {
            n(t.event);
          }),
          this
        );
      }
    }
    class Ue {
      constructor(t, e) {
        this.size = e.size;
        const [n, r] = this.size,
          i = [];
        for (let o = 0; o < r; o++)
          for (let r = 0; r < n; r++) {
            const n = new y(t, {
              props: M.fromObject(Object.assign({}, e.cellConfig(r, o))),
              viewProps: rt.create(),
            });
            i.push(n);
          }
        (this.cellCs_ = i),
          (this.viewProps = rt.create()),
          this.viewProps.handleDispose(() => {
            this.cellCs_.forEach((t) => {
              t.viewProps.set("disposed", !0);
            });
          }),
          (this.view = new Q(t, { viewProps: this.viewProps, viewName: "btngrid" })),
          (this.view.element.style.gridTemplateColumns = `repeat(${n}, 1fr)`),
          this.cellCs_.forEach((t) => {
            this.view.element.appendChild(t.view.element);
          });
      }
      get cellControllers() {
        return this.cellCs_;
      }
    }
    const Fe = {
      id: "buttongrid",
      type: "blade",
      css: ".tp-cbzv_b,.tp-rslv_k,.tp-radv_b,.tp-cbzgv{-webkit-appearance:none;-moz-appearance:none;appearance:none;background-color:transparent;border-width:0;font-family:inherit;font-size:inherit;font-weight:inherit;margin:0;outline:none;padding:0}.tp-cbzv_b,.tp-rslv_k,.tp-radv_b{background-color:var(--btn-bg);border-radius:var(--elm-br);color:var(--btn-fg);cursor:pointer;display:block;font-weight:bold;height:var(--bld-us);line-height:var(--bld-us);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.tp-cbzv_b:hover,.tp-rslv_k:hover,.tp-radv_b:hover{background-color:var(--btn-bg-h)}.tp-cbzv_b:focus,.tp-rslv_k:focus,.tp-radv_b:focus{background-color:var(--btn-bg-f)}.tp-cbzv_b:active,.tp-rslv_k:active,.tp-radv_b:active{background-color:var(--btn-bg-a)}.tp-cbzv_b:disabled,.tp-rslv_k:disabled,.tp-radv_b:disabled{opacity:0.5}.tp-cbzgv{background-color:var(--in-bg);border-radius:var(--elm-br);box-sizing:border-box;color:var(--in-fg);font-family:inherit;height:var(--bld-us);line-height:var(--bld-us);min-width:0;width:100%}.tp-cbzgv:hover{background-color:var(--in-bg-h)}.tp-cbzgv:focus{background-color:var(--in-bg-f)}.tp-cbzgv:active{background-color:var(--in-bg-a)}.tp-cbzgv:disabled{opacity:0.5}.tp-btngridv{border-radius:var(--elm-br);display:grid;overflow:hidden;gap:2px}.tp-btngridv.tp-v-disabled{opacity:0.5}.tp-btngridv .tp-btnv_b:disabled{opacity:1}.tp-btngridv .tp-btnv_b:disabled .tp-btnv_t{opacity:0.5}.tp-btngridv .tp-btnv_b{border-radius:0}.tp-cbzv{position:relative}.tp-cbzv_h{display:flex}.tp-cbzv_b{margin-right:4px;position:relative;width:var(--bld-us)}.tp-cbzv_b svg{display:block;height:16px;left:50%;margin-left:-8px;margin-top:-8px;position:absolute;top:50%;width:16px}.tp-cbzv_b svg path{stroke:var(--bs-bg);stroke-width:2}.tp-cbzv_t{flex:1}.tp-cbzv_p{height:0;margin-top:0;opacity:0;overflow:hidden;transition:height .2s ease-in-out,opacity .2s linear,margin .2s ease-in-out}.tp-cbzv.tp-cbzv-expanded .tp-cbzv_p{margin-top:var(--bld-s);opacity:1}.tp-cbzv.tp-cbzv-cpl .tp-cbzv_p{overflow:visible}.tp-cbzv .tp-popv{left:calc(-1 * var(--cnt-h-p));position:absolute;right:calc(-1 * var(--cnt-h-p));top:var(--bld-us)}.tp-cbzpv_t{margin-top:var(--bld-s)}.tp-cbzgv{height:auto;overflow:hidden;position:relative}.tp-cbzgv.tp-v-disabled{opacity:0.5}.tp-cbzgv_p{left:16px;position:absolute;right:16px;top:0}.tp-cbzgv_g{cursor:pointer;display:block;height:calc(var(--bld-us) * 5);width:100%}.tp-cbzgv_u{opacity:0.1;stroke:var(--in-fg);stroke-dasharray:1}.tp-cbzgv_l{fill:transparent;stroke:var(--in-fg)}.tp-cbzgv_v{opacity:0.5;stroke:var(--in-fg);stroke-dasharray:1}.tp-cbzgv_h{border:var(--in-fg) solid 1px;border-radius:50%;box-sizing:border-box;height:4px;margin-left:-2px;margin-top:-2px;pointer-events:none;position:absolute;width:4px}.tp-cbzgv:focus .tp-cbzgv_h-sel{background-color:var(--in-fg);border-width:0}.tp-cbzprvv{cursor:pointer;height:4px;padding:4px 0;position:relative}.tp-cbzprvv_g{display:block;height:100%;overflow:visible;width:100%}.tp-cbzprvv_t{opacity:0.5;stroke:var(--mo-fg)}.tp-cbzprvv_m{background-color:var(--mo-fg);border-radius:50%;height:4px;margin-left:-2px;margin-top:-2px;opacity:0;position:absolute;top:50%;transition:opacity 0.2s ease-out;width:4px}.tp-cbzprvv_m.tp-cbzprvv_m-a{opacity:1}.tp-fpsv{position:relative}.tp-fpsv_l{bottom:4px;color:var(--mo-fg);line-height:1;right:4px;pointer-events:none;position:absolute}.tp-fpsv_u{margin-left:0.2em;opacity:0.7}.tp-rslv{cursor:pointer;padding-left:8px;padding-right:8px}.tp-rslv.tp-v-disabled{opacity:0.5}.tp-rslv_t{height:calc(var(--bld-us));position:relative}.tp-rslv_t::before{background-color:var(--in-bg);border-radius:1px;content:'';height:2px;margin-top:-1px;position:absolute;top:50%;left:-4px;right:-4px}.tp-rslv_b{bottom:0;top:0;position:absolute}.tp-rslv_b::before{background-color:var(--in-fg);content:'';height:2px;margin-top:-1px;position:absolute;top:50%;left:0;right:0}.tp-rslv_k{height:calc(var(--bld-us) - 8px);margin-top:calc((var(--bld-us) - 8px) / -2);position:absolute;top:50%;width:8px}.tp-rslv_k.tp-rslv_k-min{margin-left:-8px}.tp-rslv_k.tp-rslv_k-max{margin-left:0}.tp-rslv.tp-rslv-zero .tp-rslv_k.tp-rslv_k-min{border-bottom-right-radius:0;border-top-right-radius:0}.tp-rslv.tp-rslv-zero .tp-rslv_k.tp-rslv_k-max{border-bottom-left-radius:0;border-top-left-radius:0}.tp-rsltxtv{display:flex}.tp-rsltxtv_s{flex:1}.tp-rsltxtv_t{flex:1;margin-left:4px}.tp-radv_l{display:block;position:relative}.tp-radv_i{left:0;opacity:0;position:absolute;top:0}.tp-radv_b{opacity:0.5}.tp-radv_i:hover+.tp-radv_b{background-color:var(--btn-bg-h)}.tp-radv_i:focus+.tp-radv_b{background-color:var(--btn-bg-f)}.tp-radv_i:active+.tp-radv_b{background-color:var(--btn-bg-a)}.tp-radv_i:checked+.tp-radv_b{opacity:1}.tp-radv_t{bottom:0;color:inherit;left:0;overflow:hidden;position:absolute;right:0;text-align:center;text-overflow:ellipsis;top:0}.tp-radv_i:disabled+.tp-radv_b>.tp-radv_t{opacity:0.5}.tp-radgridv{border-radius:var(--elm-br);display:grid;overflow:hidden;gap:2px}.tp-radgridv.tp-v-disabled{opacity:0.5}.tp-radgridv .tp-radv_b{border-radius:0}",
      accept(t) {
        const e = R,
          n = L(t, {
            cells: e.required.function,
            size: e.required.array(e.required.number),
            view: e.required.constant("buttongrid"),
            label: e.optional.string,
          });
        return n ? { params: n } : null;
      },
      controller(t) {
        return new K(t.document, {
          blade: t.blade,
          props: M.fromObject({ label: t.params.label }),
          valueController: new Ue(t.document, { cellConfig: t.params.cells, size: t.params.size }),
        });
      },
      api(t) {
        return t.controller instanceof K && t.controller.valueController instanceof Ue
          ? new Ie(t.controller)
          : null;
      },
    };
    class Ne extends e {
      get label() {
        return this.controller_.props.get("label");
      }
      set label(t) {
        this.controller_.props.set("label", t);
      }
      get value() {
        return this.controller_.valueController.value.rawValue;
      }
      set value(t) {
        this.controller_.valueController.value.rawValue = t;
      }
      on(t, e) {
        const n = e.bind(this);
        return (
          this.controller_.valueController.value.emitter.on(t, (t) => {
            n(new r(this, t.rawValue, void 0, t.options.last));
          }),
          this
        );
      }
    }
    function Be(t, e, n) {
      return t * (1 - n) + e * n;
    }
    const Ve = 20,
      ze = 0.001,
      Ge = 100;
    function He(t, e) {
      let n = 0.25,
        r = 0.5,
        i = -1;
      for (let o = 0; o < Ve; o++) {
        const [o, s] = t.curve(r);
        if (((r += n * (o < e ? 1 : -1)), (i = s), (n *= 0.5), Math.abs(e - o) < ze)) break;
      }
      return i;
    }
    class je {
      constructor(t = 0, e = 0, n = 1, r = 1) {
        (this.cache_ = []), (this.comps_ = [t, e, n, r]);
      }
      get x1() {
        return this.comps_[0];
      }
      get y1() {
        return this.comps_[1];
      }
      get x2() {
        return this.comps_[2];
      }
      get y2() {
        return this.comps_[3];
      }
      static isObject(t) {
        return (
          !o(t) &&
          !!Array.isArray(t) &&
          "number" == typeof t[0] &&
          "number" == typeof t[1] &&
          "number" == typeof t[2] &&
          "number" == typeof t[3]
        );
      }
      static equals(t, e) {
        return t.x1 === e.x1 && t.y1 === e.y1 && t.x2 === e.x2 && t.y2 === e.y2;
      }
      curve(t) {
        const e = Be(0, this.x1, t),
          n = Be(0, this.y1, t),
          r = Be(this.x1, this.x2, t),
          i = Be(this.y1, this.y2, t),
          o = Be(this.x2, 1, t),
          s = Be(this.y2, 1, t),
          a = Be(e, r, t),
          l = Be(n, i, t),
          u = Be(r, o, t),
          c = Be(i, s, t);
        return [Be(a, u, t), Be(l, c, t)];
      }
      y(t) {
        if (0 === this.cache_.length) {
          const t = [];
          for (let e = 0; e < Ge; e++) t.push(He(this, ce(e, 0, Ge - 1, 0, 1)));
          this.cache_ = t;
        }
        return this.cache_[Math.round(ce(de(t, 0, 1), 0, 1, 0, Ge - 1))];
      }
      toObject() {
        return [this.comps_[0], this.comps_[1], this.comps_[2], this.comps_[3]];
      }
    }
    const We = { toComponents: (t) => t.toObject(), fromComponents: (t) => new je(...t) };
    function Ke(t) {
      const e = Zt(2);
      return `cubic-bezier(${t
        .toObject()
        .map((t) => e(t))
        .join(", ")})`;
    }
    const qe = [0, 0.5, 0.5, 1];
    function Xe(t) {
      const e = t.match(
        /^cubic-bezier\s*\(\s*([0-9.]+)\s*,\s*([0-9.]+)\s*,\s*([0-9.]+)\s*,\s*([0-9.]+)\s*\)$/,
      );
      if (!e) return new je(...qe);
      const n = [e[1], e[2], e[3], e[4]].reduce((t, e) => {
        if (!t) return null;
        const n = Number(e);
        return isNaN(n) ? null : [...t, n];
      }, []);
      return new je(...(null != n ? n : qe));
    }
    const Ye = c("cbz");
    class $e {
      constructor(t, e) {
        (this.element = t.createElement("div")),
          this.element.classList.add(Ye()),
          e.viewProps.bindClassModifiers(this.element),
          e.foldable.bindExpandedClass(this.element, Ye(void 0, "expanded")),
          f(e.foldable, "completed", v(this.element, Ye(void 0, "cpl")));
        const n = t.createElement("div");
        n.classList.add(Ye("h")), this.element.appendChild(n);
        const r = t.createElement("button");
        r.classList.add(Ye("b")), e.viewProps.bindDisabled(r);
        const i = t.createElementNS(F, "svg");
        (i.innerHTML = '<path d="M2 13C8 13 8 3 14 3"/>'),
          r.appendChild(i),
          n.appendChild(r),
          (this.buttonElement = r);
        const o = t.createElement("div");
        if (
          (o.classList.add(Ye("t")),
          n.appendChild(o),
          (this.textElement = o),
          "inline" === e.pickerLayout)
        ) {
          const e = t.createElement("div");
          e.classList.add(Ye("p")), this.element.appendChild(e), (this.pickerElement = e);
        } else this.pickerElement = null;
      }
    }
    const Ze = c("cbzp");
    class Je {
      constructor(t, e) {
        (this.element = t.createElement("div")),
          this.element.classList.add(Ze()),
          e.viewProps.bindClassModifiers(this.element);
        const n = t.createElement("div");
        n.classList.add(Ze("g")), this.element.appendChild(n), (this.graphElement = n);
        const r = t.createElement("div");
        r.classList.add(Ze("t")), this.element.appendChild(r), (this.textElement = r);
      }
    }
    function Qe(t, e) {
      const n = new MutationObserver((t) => {
          for (const r of t)
            "childList" === r.type &&
              r.addedNodes.forEach((t) => {
                t.contains(t) && (e(), n.disconnect());
              });
        }),
        r = t.ownerDocument;
      n.observe(r.body, { attributes: !0, childList: !0, subtree: !0 });
    }
    const tn = c("cbzg");
    function en(t, e) {
      return (n) => e(t(n));
    }
    class nn {
      constructor(t, e) {
        (this.element = t.createElement("div")),
          this.element.classList.add(tn()),
          e.viewProps.bindClassModifiers(this.element),
          e.viewProps.bindTabIndex(this.element);
        const n = t.createElement("div");
        n.classList.add(tn("p")), this.element.appendChild(n), (this.previewElement = n);
        const r = t.createElementNS(F, "svg");
        r.classList.add(tn("g")), this.element.appendChild(r), (this.svgElem_ = r);
        const i = t.createElementNS(F, "path");
        i.classList.add(tn("u")), this.svgElem_.appendChild(i), (this.guideElem_ = i);
        const o = t.createElementNS(F, "polyline");
        o.classList.add(tn("l")),
          this.svgElem_.appendChild(o),
          (this.lineElem_ = o),
          (this.handleElems_ = [t.createElement("div"), t.createElement("div")]),
          this.handleElems_.forEach((t) => {
            t.classList.add(tn("h")), this.element.appendChild(t);
          }),
          (this.vectorElems_ = [t.createElementNS(F, "line"), t.createElementNS(F, "line")]),
          this.vectorElems_.forEach((t) => {
            t.classList.add(tn("v")), this.svgElem_.appendChild(t);
          }),
          (this.value_ = e.value),
          this.value_.emitter.on("change", this.onValueChange_.bind(this)),
          (this.sel_ = e.selection),
          this.handleElems_.forEach((t, e) => {
            p(
              this.sel_,
              en((t) => t === e, v(t, tn("h", "sel"))),
            );
          }),
          Qe(this.element, () => {
            this.refresh();
          });
      }
      getVertMargin_(t) {
        return 0.25 * t;
      }
      valueToPosition(t, e) {
        const n = this.element.getBoundingClientRect(),
          r = n.width,
          i = n.height,
          o = this.getVertMargin_(i);
        return { x: ce(t, 0, 1, 0, r), y: ce(e, 0, 1, i - o, o) };
      }
      positionToValue(t, e) {
        const n = this.element.getBoundingClientRect(),
          r = n.width,
          i = n.height,
          o = this.getVertMargin_(i);
        return { x: de(ce(t, 0, r, 0, 1), 0, 1), y: ce(e, i - o, o, 0, 1) };
      }
      refresh() {
        this.guideElem_.setAttributeNS(
          null,
          "d",
          [0, 1]
            .map((t) => {
              const e = this.valueToPosition(0, t),
                n = this.valueToPosition(1, t);
              return [`M ${e.x},${e.y}`, `L ${n.x},${n.y}`].join(" ");
            })
            .join(" "),
        );
        const t = this.value_.rawValue,
          e = [];
        let n = 0;
        for (;;) {
          const r = this.valueToPosition(...t.curve(n));
          if ((e.push([r.x, r.y].join(",")), n >= 1)) break;
          n = Math.min(n + 0.05, 1);
        }
        this.lineElem_.setAttributeNS(null, "points", e.join(" "));
        const r = t.toObject();
        [0, 1].forEach((t) => {
          const e = this.valueToPosition(t, t),
            n = this.valueToPosition(r[2 * t], r[2 * t + 1]),
            i = this.vectorElems_[t];
          i.setAttributeNS(null, "x1", String(e.x)),
            i.setAttributeNS(null, "y1", String(e.y)),
            i.setAttributeNS(null, "x2", String(n.x)),
            i.setAttributeNS(null, "y2", String(n.y));
          const o = this.handleElems_[t];
          (o.style.left = `${n.x}px`), (o.style.top = `${n.y}px`);
        });
      }
      onValueChange_() {
        this.refresh();
      }
    }
    const rn = 24,
      on = 400,
      sn = 1e3,
      an = c("cbzprv");
    class ln {
      constructor(t, e) {
        (this.stopped_ = !0),
          (this.startTime_ = -1),
          (this.onDispose_ = this.onDispose_.bind(this)),
          (this.onTimer_ = this.onTimer_.bind(this)),
          (this.onValueChange_ = this.onValueChange_.bind(this)),
          (this.element = t.createElement("div")),
          this.element.classList.add(an()),
          e.viewProps.bindClassModifiers(this.element);
        const n = t.createElementNS(F, "svg");
        n.classList.add(an("g")), this.element.appendChild(n), (this.svgElem_ = n);
        const r = t.createElementNS(F, "path");
        r.classList.add(an("t")), this.svgElem_.appendChild(r), (this.ticksElem_ = r);
        const i = t.createElement("div");
        i.classList.add(an("m")),
          this.element.appendChild(i),
          (this.markerElem_ = i),
          (this.value_ = e.value),
          this.value_.emitter.on("change", this.onValueChange_),
          e.viewProps.handleDispose(this.onDispose_),
          Qe(this.element, () => {
            this.refresh();
          });
      }
      play() {
        this.stop(),
          this.updateMarker_(0),
          this.markerElem_.classList.add(an("m", "a")),
          (this.startTime_ = new Date().getTime() + on),
          (this.stopped_ = !1),
          requestAnimationFrame(this.onTimer_);
      }
      stop() {
        (this.stopped_ = !0), this.markerElem_.classList.remove(an("m", "a"));
      }
      onDispose_() {
        this.stop();
      }
      updateMarker_(t) {
        const e = this.value_.rawValue.y(de(t, 0, 1));
        this.markerElem_.style.left = 100 * e + "%";
      }
      refresh() {
        const t = this.svgElem_.getBoundingClientRect(),
          e = t.width,
          n = t.height,
          r = [],
          i = this.value_.rawValue;
        for (let t = 0; t < rn; t++) {
          const o = ce(t, 0, rn - 1, 0, 1),
            s = ce(i.y(o), 0, 1, 0, e);
          r.push(`M ${s},0 v${n}`);
        }
        this.ticksElem_.setAttributeNS(null, "d", r.join(" "));
      }
      onTimer_() {
        if (null === this.startTime_) return;
        const t = new Date().getTime() - this.startTime_,
          e = t / sn;
        this.updateMarker_(e),
          t > sn + on && this.stop(),
          this.stopped_ || requestAnimationFrame(this.onTimer_);
      }
      onValueChange_() {
        this.refresh(), this.play();
      }
    }
    function un(t, e, n, r) {
      const i = n - t,
        o = r - e;
      return Math.sqrt(i * i + o * o);
    }
    function cn(t, e, n, r) {
      const i = un(t, e, n, r),
        o = Math.atan2(r - e, n - t),
        s = (Math.round(o / (Math.PI / 4)) * Math.PI) / 4;
      return { x: t + Math.cos(s) * i, y: e + Math.sin(s) * i };
    }
    class hn {
      constructor(t, e) {
        (this.onKeyDown_ = this.onKeyDown_.bind(this)),
          (this.onKeyUp_ = this.onKeyUp_.bind(this)),
          (this.onPointerDown_ = this.onPointerDown_.bind(this)),
          (this.onPointerMove_ = this.onPointerMove_.bind(this)),
          (this.onPointerUp_ = this.onPointerUp_.bind(this)),
          (this.baseStep_ = e.baseStep),
          (this.value = e.value),
          (this.sel_ = S(0)),
          (this.viewProps = e.viewProps),
          (this.view = new nn(t, {
            selection: this.sel_,
            value: this.value,
            viewProps: this.viewProps,
          })),
          this.view.element.addEventListener("keydown", this.onKeyDown_),
          this.view.element.addEventListener("keyup", this.onKeyUp_),
          (this.prevView_ = new ln(t, { value: this.value, viewProps: this.viewProps })),
          this.prevView_.element.addEventListener("mousedown", (t) => {
            t.stopImmediatePropagation(), t.preventDefault(), this.prevView_.play();
          }),
          this.view.previewElement.appendChild(this.prevView_.element);
        const n = new ue(this.view.element);
        n.emitter.on("down", this.onPointerDown_),
          n.emitter.on("move", this.onPointerMove_),
          n.emitter.on("up", this.onPointerUp_);
      }
      refresh() {
        this.view.refresh(), this.prevView_.refresh(), this.prevView_.play();
      }
      updateValue_(t, e, n) {
        const r = this.sel_.rawValue,
          i = this.value.rawValue.toObject(),
          o = this.view.positionToValue(t.x, t.y),
          s = e ? cn(r, r, o.x, o.y) : o;
        (i[2 * r] = s.x), (i[2 * r + 1] = s.y), this.value.setRawValue(new je(...i), n);
      }
      onPointerDown_(t) {
        const e = t.data;
        if (!e.point) return;
        const n = this.value.rawValue,
          r = this.view.valueToPosition(n.x1, n.y1),
          i = un(e.point.x, e.point.y, r.x, r.y),
          o = this.view.valueToPosition(n.x2, n.y2),
          s = un(e.point.x, e.point.y, o.x, o.y);
        (this.sel_.rawValue = i <= s ? 0 : 1),
          this.updateValue_(e.point, t.shiftKey, { forceEmit: !1, last: !1 });
      }
      onPointerMove_(t) {
        const e = t.data;
        e.point && this.updateValue_(e.point, t.shiftKey, { forceEmit: !1, last: !1 });
      }
      onPointerUp_(t) {
        const e = t.data;
        e.point && this.updateValue_(e.point, t.shiftKey, { forceEmit: !0, last: !0 });
      }
      onKeyDown_(t) {
        ae(t.key) && t.preventDefault();
        const e = this.sel_.rawValue,
          n = this.value.rawValue.toObject();
        (n[2 * e] += re(this.baseStep_, oe(t))),
          (n[2 * e + 1] += re(this.baseStep_, ie(t))),
          this.value.setRawValue(new je(...n), { forceEmit: !1, last: !1 });
      }
      onKeyUp_(t) {
        ae(t.key) && t.preventDefault();
        const e = re(this.baseStep_, oe(t)),
          n = re(this.baseStep_, ie(t));
        (0 === e && 0 === n) ||
          this.value.setRawValue(this.value.rawValue, { forceEmit: !0, last: !0 });
      }
    }
    class dn {
      constructor(t, e) {
        (this.value = e.value),
          (this.viewProps = e.viewProps),
          (this.view = new Je(t, { viewProps: this.viewProps })),
          (this.gc_ = new hn(t, {
            baseStep: e.axis.baseStep,
            value: this.value,
            viewProps: this.viewProps,
          })),
          this.view.graphElement.appendChild(this.gc_.view.element);
        const n = Object.assign(Object.assign({}, e.axis), {
            constraint: new lt({ max: 1, min: 0 }),
          }),
          r = Object.assign(Object.assign({}, e.axis), { constraint: void 0 });
        (this.tc_ = new Te(t, {
          assembly: We,
          axes: [n, r, n, r],
          parser: Yt,
          value: this.value,
          viewProps: this.viewProps,
        })),
          this.view.textElement.appendChild(this.tc_.view.element);
      }
      get allFocusableElements() {
        return [this.gc_.view.element, ...this.tc_.view.textViews.map((t) => t.inputElement)];
      }
      refresh() {
        this.gc_.refresh();
      }
    }
    class pn {
      constructor(t, e) {
        (this.onButtonBlur_ = this.onButtonBlur_.bind(this)),
          (this.onButtonClick_ = this.onButtonClick_.bind(this)),
          (this.onPopupChildBlur_ = this.onPopupChildBlur_.bind(this)),
          (this.onPopupChildKeydown_ = this.onPopupChildKeydown_.bind(this)),
          (this.value = e.value),
          (this.viewProps = e.viewProps),
          (this.foldable_ = Y(e.expanded)),
          (this.view = new $e(t, {
            foldable: this.foldable_,
            pickerLayout: e.pickerLayout,
            viewProps: this.viewProps,
          })),
          this.view.buttonElement.addEventListener("blur", this.onButtonBlur_),
          this.view.buttonElement.addEventListener("click", this.onButtonClick_),
          (this.tc_ = new mt(t, {
            parser: Xe,
            props: M.fromObject({ formatter: Ke }),
            value: this.value,
            viewProps: this.viewProps,
          })),
          this.view.textElement.appendChild(this.tc_.view.element),
          (this.popC_ =
            "popup" === e.pickerLayout ? new dt(t, { viewProps: this.viewProps }) : null);
        const n = new dn(t, { axis: e.axis, value: this.value, viewProps: this.viewProps });
        n.allFocusableElements.forEach((t) => {
          t.addEventListener("blur", this.onPopupChildBlur_),
            t.addEventListener("keydown", this.onPopupChildKeydown_);
        }),
          (this.pickerC_ = n),
          this.popC_
            ? (this.view.element.appendChild(this.popC_.view.element),
              this.popC_.view.element.appendChild(this.pickerC_.view.element),
              p(this.popC_.shows, (t) => {
                t && n.refresh();
              }),
              ne({
                primary: this.foldable_.value("expanded"),
                secondary: this.popC_.shows,
                forward: (t) => t.rawValue,
                backward: (t, e) => e.rawValue,
              }))
            : this.view.pickerElement &&
              (this.view.pickerElement.appendChild(this.pickerC_.view.element),
              J(this.foldable_, this.view.pickerElement));
      }
      onButtonBlur_(t) {
        if (!this.popC_) return;
        const e = i(t.relatedTarget);
        (e && this.popC_.view.element.contains(e)) || (this.popC_.shows.rawValue = !1);
      }
      onButtonClick_() {
        this.foldable_.set("expanded", !this.foldable_.get("expanded")),
          this.foldable_.get("expanded") && this.pickerC_.allFocusableElements[0].focus();
      }
      onPopupChildBlur_(t) {
        if (!this.popC_) return;
        const e = this.popC_.view.element,
          n = G(t);
        (n && e.contains(n)) ||
          (n && n === this.view.buttonElement && !V(e.ownerDocument)) ||
          (this.popC_.shows.rawValue = !1);
      }
      onPopupChildKeydown_(t) {
        this.popC_ && "Escape" === t.key && (this.popC_.shows.rawValue = !1);
      }
    }
    function fn() {
      return new xe({
        assembly: We,
        components: [0, 1, 2, 3].map((t) => (t % 2 == 0 ? new lt({ min: 0, max: 1 }) : void 0)),
      });
    }
    const mn = {
      id: "cubic-bezier",
      type: "blade",
      css: ".tp-cbzv_b,.tp-rslv_k,.tp-radv_b,.tp-cbzgv{-webkit-appearance:none;-moz-appearance:none;appearance:none;background-color:transparent;border-width:0;font-family:inherit;font-size:inherit;font-weight:inherit;margin:0;outline:none;padding:0}.tp-cbzv_b,.tp-rslv_k,.tp-radv_b{background-color:var(--btn-bg);border-radius:var(--elm-br);color:var(--btn-fg);cursor:pointer;display:block;font-weight:bold;height:var(--bld-us);line-height:var(--bld-us);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.tp-cbzv_b:hover,.tp-rslv_k:hover,.tp-radv_b:hover{background-color:var(--btn-bg-h)}.tp-cbzv_b:focus,.tp-rslv_k:focus,.tp-radv_b:focus{background-color:var(--btn-bg-f)}.tp-cbzv_b:active,.tp-rslv_k:active,.tp-radv_b:active{background-color:var(--btn-bg-a)}.tp-cbzv_b:disabled,.tp-rslv_k:disabled,.tp-radv_b:disabled{opacity:0.5}.tp-cbzgv{background-color:var(--in-bg);border-radius:var(--elm-br);box-sizing:border-box;color:var(--in-fg);font-family:inherit;height:var(--bld-us);line-height:var(--bld-us);min-width:0;width:100%}.tp-cbzgv:hover{background-color:var(--in-bg-h)}.tp-cbzgv:focus{background-color:var(--in-bg-f)}.tp-cbzgv:active{background-color:var(--in-bg-a)}.tp-cbzgv:disabled{opacity:0.5}.tp-btngridv{border-radius:var(--elm-br);display:grid;overflow:hidden;gap:2px}.tp-btngridv.tp-v-disabled{opacity:0.5}.tp-btngridv .tp-btnv_b:disabled{opacity:1}.tp-btngridv .tp-btnv_b:disabled .tp-btnv_t{opacity:0.5}.tp-btngridv .tp-btnv_b{border-radius:0}.tp-cbzv{position:relative}.tp-cbzv_h{display:flex}.tp-cbzv_b{margin-right:4px;position:relative;width:var(--bld-us)}.tp-cbzv_b svg{display:block;height:16px;left:50%;margin-left:-8px;margin-top:-8px;position:absolute;top:50%;width:16px}.tp-cbzv_b svg path{stroke:var(--bs-bg);stroke-width:2}.tp-cbzv_t{flex:1}.tp-cbzv_p{height:0;margin-top:0;opacity:0;overflow:hidden;transition:height .2s ease-in-out,opacity .2s linear,margin .2s ease-in-out}.tp-cbzv.tp-cbzv-expanded .tp-cbzv_p{margin-top:var(--bld-s);opacity:1}.tp-cbzv.tp-cbzv-cpl .tp-cbzv_p{overflow:visible}.tp-cbzv .tp-popv{left:calc(-1 * var(--cnt-h-p));position:absolute;right:calc(-1 * var(--cnt-h-p));top:var(--bld-us)}.tp-cbzpv_t{margin-top:var(--bld-s)}.tp-cbzgv{height:auto;overflow:hidden;position:relative}.tp-cbzgv.tp-v-disabled{opacity:0.5}.tp-cbzgv_p{left:16px;position:absolute;right:16px;top:0}.tp-cbzgv_g{cursor:pointer;display:block;height:calc(var(--bld-us) * 5);width:100%}.tp-cbzgv_u{opacity:0.1;stroke:var(--in-fg);stroke-dasharray:1}.tp-cbzgv_l{fill:transparent;stroke:var(--in-fg)}.tp-cbzgv_v{opacity:0.5;stroke:var(--in-fg);stroke-dasharray:1}.tp-cbzgv_h{border:var(--in-fg) solid 1px;border-radius:50%;box-sizing:border-box;height:4px;margin-left:-2px;margin-top:-2px;pointer-events:none;position:absolute;width:4px}.tp-cbzgv:focus .tp-cbzgv_h-sel{background-color:var(--in-fg);border-width:0}.tp-cbzprvv{cursor:pointer;height:4px;padding:4px 0;position:relative}.tp-cbzprvv_g{display:block;height:100%;overflow:visible;width:100%}.tp-cbzprvv_t{opacity:0.5;stroke:var(--mo-fg)}.tp-cbzprvv_m{background-color:var(--mo-fg);border-radius:50%;height:4px;margin-left:-2px;margin-top:-2px;opacity:0;position:absolute;top:50%;transition:opacity 0.2s ease-out;width:4px}.tp-cbzprvv_m.tp-cbzprvv_m-a{opacity:1}.tp-fpsv{position:relative}.tp-fpsv_l{bottom:4px;color:var(--mo-fg);line-height:1;right:4px;pointer-events:none;position:absolute}.tp-fpsv_u{margin-left:0.2em;opacity:0.7}.tp-rslv{cursor:pointer;padding-left:8px;padding-right:8px}.tp-rslv.tp-v-disabled{opacity:0.5}.tp-rslv_t{height:calc(var(--bld-us));position:relative}.tp-rslv_t::before{background-color:var(--in-bg);border-radius:1px;content:'';height:2px;margin-top:-1px;position:absolute;top:50%;left:-4px;right:-4px}.tp-rslv_b{bottom:0;top:0;position:absolute}.tp-rslv_b::before{background-color:var(--in-fg);content:'';height:2px;margin-top:-1px;position:absolute;top:50%;left:0;right:0}.tp-rslv_k{height:calc(var(--bld-us) - 8px);margin-top:calc((var(--bld-us) - 8px) / -2);position:absolute;top:50%;width:8px}.tp-rslv_k.tp-rslv_k-min{margin-left:-8px}.tp-rslv_k.tp-rslv_k-max{margin-left:0}.tp-rslv.tp-rslv-zero .tp-rslv_k.tp-rslv_k-min{border-bottom-right-radius:0;border-top-right-radius:0}.tp-rslv.tp-rslv-zero .tp-rslv_k.tp-rslv_k-max{border-bottom-left-radius:0;border-top-left-radius:0}.tp-rsltxtv{display:flex}.tp-rsltxtv_s{flex:1}.tp-rsltxtv_t{flex:1;margin-left:4px}.tp-radv_l{display:block;position:relative}.tp-radv_i{left:0;opacity:0;position:absolute;top:0}.tp-radv_b{opacity:0.5}.tp-radv_i:hover+.tp-radv_b{background-color:var(--btn-bg-h)}.tp-radv_i:focus+.tp-radv_b{background-color:var(--btn-bg-f)}.tp-radv_i:active+.tp-radv_b{background-color:var(--btn-bg-a)}.tp-radv_i:checked+.tp-radv_b{opacity:1}.tp-radv_t{bottom:0;color:inherit;left:0;overflow:hidden;position:absolute;right:0;text-align:center;text-overflow:ellipsis;top:0}.tp-radv_i:disabled+.tp-radv_b>.tp-radv_t{opacity:0.5}.tp-radgridv{border-radius:var(--elm-br);display:grid;overflow:hidden;gap:2px}.tp-radgridv.tp-v-disabled{opacity:0.5}.tp-radgridv .tp-radv_b{border-radius:0}",
      accept(t) {
        const e = R,
          n = L(t, {
            value: e.required.array(e.required.number),
            view: e.required.constant("cubicbezier"),
            expanded: e.optional.boolean,
            label: e.optional.string,
            picker: e.optional.custom((t) => ("inline" === t || "popup" === t ? t : void 0)),
          });
        return n ? { params: n } : null;
      },
      controller(t) {
        var e, n;
        const r = S(new je(...t.params.value), { constraint: fn(), equals: je.equals }),
          i = new pn(t.document, {
            axis: {
              baseStep: 0.1,
              textProps: M.fromObject({ draggingScale: 0.01, formatter: Zt(2) }),
            },
            expanded: null !== (e = t.params.expanded) && void 0 !== e && e,
            pickerLayout: null !== (n = t.params.picker) && void 0 !== n ? n : "popup",
            value: r,
            viewProps: t.viewProps,
          });
        return new tt(t.document, {
          blade: t.blade,
          props: M.fromObject({ label: t.params.label }),
          valueController: i,
        });
      },
      api(t) {
        return t.controller instanceof tt && t.controller.valueController instanceof pn
          ? new Ne(t.controller)
          : null;
      },
    };
    class vn extends e {
      begin() {
        this.controller_.valueController.begin();
      }
      end() {
        this.controller_.valueController.end();
      }
    }
    const gn = 20;
    class _n {
      constructor() {
        (this.start_ = null),
          (this.duration_ = 0),
          (this.fps_ = null),
          (this.frameCount_ = 0),
          (this.timestamps_ = []);
      }
      get duration() {
        return this.duration_;
      }
      get fps() {
        return this.fps_;
      }
      begin(t) {
        this.start_ = t.getTime();
      }
      calculateFps_(t) {
        if (0 === this.timestamps_.length) return null;
        const e = this.timestamps_[0];
        return (1e3 * (this.frameCount_ - e.frameCount)) / (t - e.time);
      }
      compactTimestamps_() {
        if (this.timestamps_.length <= gn) return;
        const t = this.timestamps_.length - gn;
        this.timestamps_.splice(0, t);
        const e = this.timestamps_[0].frameCount;
        this.timestamps_.forEach((t) => {
          t.frameCount -= e;
        }),
          (this.frameCount_ -= e);
      }
      end(t) {
        if (null === this.start_) return;
        const e = t.getTime();
        (this.duration_ = e - this.start_),
          (this.start_ = null),
          (this.fps_ = this.calculateFps_(e)),
          this.timestamps_.push({ frameCount: this.frameCount_, time: e }),
          ++this.frameCount_,
          this.compactTimestamps_();
      }
    }
    const bn = c("fps");
    class yn {
      constructor(t, e) {
        (this.element = t.createElement("div")),
          this.element.classList.add(bn()),
          e.viewProps.bindClassModifiers(this.element),
          (this.graphElement = t.createElement("div")),
          this.graphElement.classList.add(bn("g")),
          this.element.appendChild(this.graphElement);
        const n = t.createElement("div");
        n.classList.add(bn("l")), this.element.appendChild(n);
        const r = t.createElement("span");
        r.classList.add(bn("v")), (r.textContent = "--"), n.appendChild(r), (this.valueElement = r);
        const i = t.createElement("span");
        i.classList.add(bn("u")), (i.textContent = "FPS"), n.appendChild(i);
      }
    }
    class xn {
      constructor(t, e) {
        (this.stopwatch_ = new _n()),
          (this.onTick_ = this.onTick_.bind(this)),
          (this.ticker_ = e.ticker),
          this.ticker_.emitter.on("tick", this.onTick_),
          (this.value_ = e.value),
          (this.viewProps = e.viewProps),
          (this.view = new yn(t, { viewProps: this.viewProps })),
          (this.graphC_ = new ke(t, {
            formatter: Zt(0),
            lineCount: e.lineCount,
            maxValue: e.maxValue,
            minValue: e.minValue,
            value: this.value_,
            viewProps: this.viewProps,
          })),
          this.view.graphElement.appendChild(this.graphC_.view.element),
          this.viewProps.handleDispose(() => {
            this.graphC_.viewProps.set("disposed", !0), this.ticker_.dispose();
          });
      }
      begin() {
        this.stopwatch_.begin(new Date());
      }
      end() {
        this.stopwatch_.end(new Date());
      }
      onTick_() {
        const t = this.stopwatch_.fps;
        if (null !== t) {
          const e = this.value_.rawValue;
          (this.value_.rawValue = ee(e, t)), (this.view.valueElement.textContent = t.toFixed(0));
        }
      }
    }
    function wn(t, e) {
      return 0 === e ? new it() : new ot(t, null != e ? e : Ce.monitor.defaultInterval);
    }
    const Sn = {
      id: "fpsgraph",
      type: "blade",
      accept(t) {
        const e = R,
          n = L(t, {
            view: e.required.constant("fpsgraph"),
            interval: e.optional.number,
            label: e.optional.string,
            lineCount: e.optional.number,
            max: e.optional.number,
            min: e.optional.number,
          });
        return n ? { params: n } : null;
      },
      controller(t) {
        var e, n, r, i;
        const o = null !== (e = t.params.interval) && void 0 !== e ? e : 500;
        return new K(t.document, {
          blade: t.blade,
          props: M.fromObject({ label: t.params.label }),
          valueController: new xn(t.document, {
            lineCount: null !== (n = t.params.lineCount) && void 0 !== n ? n : 2,
            maxValue: null !== (r = t.params.max) && void 0 !== r ? r : 90,
            minValue: null !== (i = t.params.min) && void 0 !== i ? i : 0,
            ticker: wn(t.document, o),
            value: Qt(80),
            viewProps: t.viewProps,
          }),
        });
      },
      api(t) {
        return t.controller instanceof K && t.controller.valueController instanceof xn
          ? new vn(t.controller)
          : null;
      },
    };
    class Mn {
      constructor(t, e) {
        (this.min = t), (this.max = e);
      }
      static isObject(t) {
        if ("object" != typeof t || null === t) return !1;
        const e = t.min,
          n = t.max;
        return "number" == typeof e && "number" == typeof n;
      }
      static equals(t, e) {
        return t.min === e.min && t.max === e.max;
      }
      get length() {
        return this.max - this.min;
      }
      toObject() {
        return { min: this.min, max: this.max };
      }
    }
    const Tn = { fromComponents: (t) => new Mn(t[0], t[1]), toComponents: (t) => [t.min, t.max] };
    class En {
      constructor(t) {
        this.edge = t;
      }
      constrain(t) {
        var e, n, r, i, o, s, a, l;
        if (t.min <= t.max)
          return new Mn(
            null !== (n = null === (e = this.edge) || void 0 === e ? void 0 : e.constrain(t.min)) &&
            void 0 !== n
              ? n
              : t.min,
            null !== (i = null === (r = this.edge) || void 0 === r ? void 0 : r.constrain(t.max)) &&
            void 0 !== i
              ? i
              : t.max,
          );
        const u = (t.min + t.max) / 2;
        return new Mn(
          null !== (s = null === (o = this.edge) || void 0 === o ? void 0 : o.constrain(u)) &&
          void 0 !== s
            ? s
            : u,
          null !== (l = null === (a = this.edge) || void 0 === a ? void 0 : a.constrain(u)) &&
          void 0 !== l
            ? l
            : u,
        );
      }
    }
    const An = c("rsltxt");
    class Cn {
      constructor(t, e) {
        (this.sliderView_ = e.sliderView),
          (this.textView_ = e.textView),
          (this.element = t.createElement("div")),
          this.element.classList.add(An());
        const n = t.createElement("div");
        n.classList.add(An("s")),
          n.appendChild(this.sliderView_.element),
          this.element.appendChild(n);
        const r = t.createElement("div");
        r.classList.add(An("t")),
          r.appendChild(this.textView_.element),
          this.element.appendChild(r);
      }
    }
    const Pn = c("rsl");
    class Rn {
      constructor(t, e) {
        (this.maxValue_ = e.maxValue),
          (this.minValue_ = e.minValue),
          (this.element = t.createElement("div")),
          this.element.classList.add(Pn()),
          e.viewProps.bindClassModifiers(this.element),
          (this.value_ = e.value),
          this.value_.emitter.on("change", this.onValueChange_.bind(this));
        const n = t.createElement("div");
        n.classList.add(Pn("t")), this.element.appendChild(n), (this.trackElement = n);
        const r = t.createElement("div");
        r.classList.add(Pn("b")), n.appendChild(r), (this.barElement = r);
        const i = ["min", "max"].map((e) => {
          const r = t.createElement("div");
          return r.classList.add(Pn("k"), Pn("k", e)), n.appendChild(r), r;
        });
        (this.knobElements = [i[0], i[1]]), this.update();
      }
      valueToX_(t) {
        return 100 * de(ce(t, this.minValue_, this.maxValue_, 0, 1), 0, 1);
      }
      update() {
        const t = this.value_.rawValue;
        0 === t.length
          ? this.element.classList.add(Pn(void 0, "zero"))
          : this.element.classList.remove(Pn(void 0, "zero"));
        const e = [this.valueToX_(t.min), this.valueToX_(t.max)];
        (this.barElement.style.left = `${e[0]}%`),
          (this.barElement.style.right = 100 - e[1] + "%"),
          this.knobElements.forEach((t, n) => {
            t.style.left = `${e[n]}%`;
          });
      }
      onValueChange_() {
        this.update();
      }
    }
    class Ln {
      constructor(t, e) {
        (this.grabbing_ = null),
          (this.grabOffset_ = 0),
          (this.onPointerDown_ = this.onPointerDown_.bind(this)),
          (this.onPointerMove_ = this.onPointerMove_.bind(this)),
          (this.onPointerUp_ = this.onPointerUp_.bind(this)),
          (this.maxValue_ = e.maxValue),
          (this.minValue_ = e.minValue),
          (this.viewProps = e.viewProps),
          (this.value = e.value),
          (this.view = new Rn(t, {
            maxValue: e.maxValue,
            minValue: e.minValue,
            value: this.value,
            viewProps: e.viewProps,
          }));
        const n = new ue(this.view.trackElement);
        n.emitter.on("down", this.onPointerDown_),
          n.emitter.on("move", this.onPointerMove_),
          n.emitter.on("up", this.onPointerUp_);
      }
      ofs_() {
        return "min" === this.grabbing_
          ? this.view.knobElements[0].getBoundingClientRect().width / 2
          : "max" === this.grabbing_
            ? -this.view.knobElements[1].getBoundingClientRect().width / 2
            : 0;
      }
      valueFromData_(t) {
        return t.point
          ? ce((t.point.x + this.ofs_()) / t.bounds.width, 0, 1, this.minValue_, this.maxValue_)
          : null;
      }
      onPointerDown_(t) {
        if (!t.data.point) return;
        const e = t.data.point.x / t.data.bounds.width,
          n = this.value.rawValue,
          r = ce(n.min, this.minValue_, this.maxValue_, 0, 1),
          i = ce(n.max, this.minValue_, this.maxValue_, 0, 1);
        Math.abs(i - e) <= 0.025
          ? (this.grabbing_ = "max")
          : Math.abs(r - e) <= 0.025
            ? (this.grabbing_ = "min")
            : e >= r && e <= i
              ? ((this.grabbing_ = "length"),
                (this.grabOffset_ = ce(e - r, 0, 1, 0, this.maxValue_ - this.minValue_)))
              : e < r
                ? ((this.grabbing_ = "min"), this.onPointerMove_(t))
                : e > i && ((this.grabbing_ = "max"), this.onPointerMove_(t));
      }
      applyPointToValue_(t, e) {
        const n = this.valueFromData_(t);
        if (null !== n)
          if ("min" === this.grabbing_)
            this.value.setRawValue(new Mn(n, this.value.rawValue.max), e);
          else if ("max" === this.grabbing_)
            this.value.setRawValue(new Mn(this.value.rawValue.min, n), e);
          else if ("length" === this.grabbing_) {
            const t = this.value.rawValue.length;
            let r = n - this.grabOffset_,
              i = r + t;
            r < this.minValue_
              ? ((r = this.minValue_), (i = this.minValue_ + t))
              : i > this.maxValue_ && ((r = this.maxValue_ - t), (i = this.maxValue_)),
              this.value.setRawValue(new Mn(r, i), e);
          }
      }
      onPointerMove_(t) {
        this.applyPointToValue_(t.data, { forceEmit: !1, last: !1 });
      }
      onPointerUp_(t) {
        this.applyPointToValue_(t.data, { forceEmit: !0, last: !0 }), (this.grabbing_ = null);
      }
    }
    class kn {
      constructor(t, e) {
        (this.value = e.value), (this.viewProps = e.viewProps), (this.sc_ = new Ln(t, e));
        const n = {
          baseStep: e.baseStep,
          constraint: e.constraint,
          textProps: M.fromObject({ draggingScale: e.draggingScale, formatter: e.formatter }),
        };
        (this.tc_ = new Te(t, {
          assembly: Tn,
          axes: [n, n],
          parser: e.parser,
          value: this.value,
          viewProps: e.viewProps,
        })),
          (this.view = new Cn(t, { sliderView: this.sc_.view, textView: this.tc_.view }));
      }
      get textController() {
        return this.tc_;
      }
    }
    function On(t) {
      return Mn.isObject(t) ? new Mn(t.min, t.max) : new Mn(0, 0);
    }
    function Dn(t, e) {
      t.writeProperty("max", e.max), t.writeProperty("min", e.min);
    }
    function In(t) {
      const e = [],
        n = Ae(t);
      n && e.push(n);
      const r = Ee(t);
      return r && e.push(r), new En(new st(e));
    }
    const Un = {
      id: "input-interval",
      type: "input",
      css: ".tp-cbzv_b,.tp-rslv_k,.tp-radv_b,.tp-cbzgv{-webkit-appearance:none;-moz-appearance:none;appearance:none;background-color:transparent;border-width:0;font-family:inherit;font-size:inherit;font-weight:inherit;margin:0;outline:none;padding:0}.tp-cbzv_b,.tp-rslv_k,.tp-radv_b{background-color:var(--btn-bg);border-radius:var(--elm-br);color:var(--btn-fg);cursor:pointer;display:block;font-weight:bold;height:var(--bld-us);line-height:var(--bld-us);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.tp-cbzv_b:hover,.tp-rslv_k:hover,.tp-radv_b:hover{background-color:var(--btn-bg-h)}.tp-cbzv_b:focus,.tp-rslv_k:focus,.tp-radv_b:focus{background-color:var(--btn-bg-f)}.tp-cbzv_b:active,.tp-rslv_k:active,.tp-radv_b:active{background-color:var(--btn-bg-a)}.tp-cbzv_b:disabled,.tp-rslv_k:disabled,.tp-radv_b:disabled{opacity:0.5}.tp-cbzgv{background-color:var(--in-bg);border-radius:var(--elm-br);box-sizing:border-box;color:var(--in-fg);font-family:inherit;height:var(--bld-us);line-height:var(--bld-us);min-width:0;width:100%}.tp-cbzgv:hover{background-color:var(--in-bg-h)}.tp-cbzgv:focus{background-color:var(--in-bg-f)}.tp-cbzgv:active{background-color:var(--in-bg-a)}.tp-cbzgv:disabled{opacity:0.5}.tp-btngridv{border-radius:var(--elm-br);display:grid;overflow:hidden;gap:2px}.tp-btngridv.tp-v-disabled{opacity:0.5}.tp-btngridv .tp-btnv_b:disabled{opacity:1}.tp-btngridv .tp-btnv_b:disabled .tp-btnv_t{opacity:0.5}.tp-btngridv .tp-btnv_b{border-radius:0}.tp-cbzv{position:relative}.tp-cbzv_h{display:flex}.tp-cbzv_b{margin-right:4px;position:relative;width:var(--bld-us)}.tp-cbzv_b svg{display:block;height:16px;left:50%;margin-left:-8px;margin-top:-8px;position:absolute;top:50%;width:16px}.tp-cbzv_b svg path{stroke:var(--bs-bg);stroke-width:2}.tp-cbzv_t{flex:1}.tp-cbzv_p{height:0;margin-top:0;opacity:0;overflow:hidden;transition:height .2s ease-in-out,opacity .2s linear,margin .2s ease-in-out}.tp-cbzv.tp-cbzv-expanded .tp-cbzv_p{margin-top:var(--bld-s);opacity:1}.tp-cbzv.tp-cbzv-cpl .tp-cbzv_p{overflow:visible}.tp-cbzv .tp-popv{left:calc(-1 * var(--cnt-h-p));position:absolute;right:calc(-1 * var(--cnt-h-p));top:var(--bld-us)}.tp-cbzpv_t{margin-top:var(--bld-s)}.tp-cbzgv{height:auto;overflow:hidden;position:relative}.tp-cbzgv.tp-v-disabled{opacity:0.5}.tp-cbzgv_p{left:16px;position:absolute;right:16px;top:0}.tp-cbzgv_g{cursor:pointer;display:block;height:calc(var(--bld-us) * 5);width:100%}.tp-cbzgv_u{opacity:0.1;stroke:var(--in-fg);stroke-dasharray:1}.tp-cbzgv_l{fill:transparent;stroke:var(--in-fg)}.tp-cbzgv_v{opacity:0.5;stroke:var(--in-fg);stroke-dasharray:1}.tp-cbzgv_h{border:var(--in-fg) solid 1px;border-radius:50%;box-sizing:border-box;height:4px;margin-left:-2px;margin-top:-2px;pointer-events:none;position:absolute;width:4px}.tp-cbzgv:focus .tp-cbzgv_h-sel{background-color:var(--in-fg);border-width:0}.tp-cbzprvv{cursor:pointer;height:4px;padding:4px 0;position:relative}.tp-cbzprvv_g{display:block;height:100%;overflow:visible;width:100%}.tp-cbzprvv_t{opacity:0.5;stroke:var(--mo-fg)}.tp-cbzprvv_m{background-color:var(--mo-fg);border-radius:50%;height:4px;margin-left:-2px;margin-top:-2px;opacity:0;position:absolute;top:50%;transition:opacity 0.2s ease-out;width:4px}.tp-cbzprvv_m.tp-cbzprvv_m-a{opacity:1}.tp-fpsv{position:relative}.tp-fpsv_l{bottom:4px;color:var(--mo-fg);line-height:1;right:4px;pointer-events:none;position:absolute}.tp-fpsv_u{margin-left:0.2em;opacity:0.7}.tp-rslv{cursor:pointer;padding-left:8px;padding-right:8px}.tp-rslv.tp-v-disabled{opacity:0.5}.tp-rslv_t{height:calc(var(--bld-us));position:relative}.tp-rslv_t::before{background-color:var(--in-bg);border-radius:1px;content:'';height:2px;margin-top:-1px;position:absolute;top:50%;left:-4px;right:-4px}.tp-rslv_b{bottom:0;top:0;position:absolute}.tp-rslv_b::before{background-color:var(--in-fg);content:'';height:2px;margin-top:-1px;position:absolute;top:50%;left:0;right:0}.tp-rslv_k{height:calc(var(--bld-us) - 8px);margin-top:calc((var(--bld-us) - 8px) / -2);position:absolute;top:50%;width:8px}.tp-rslv_k.tp-rslv_k-min{margin-left:-8px}.tp-rslv_k.tp-rslv_k-max{margin-left:0}.tp-rslv.tp-rslv-zero .tp-rslv_k.tp-rslv_k-min{border-bottom-right-radius:0;border-top-right-radius:0}.tp-rslv.tp-rslv-zero .tp-rslv_k.tp-rslv_k-max{border-bottom-left-radius:0;border-top-left-radius:0}.tp-rsltxtv{display:flex}.tp-rsltxtv_s{flex:1}.tp-rsltxtv_t{flex:1;margin-left:4px}.tp-radv_l{display:block;position:relative}.tp-radv_i{left:0;opacity:0;position:absolute;top:0}.tp-radv_b{opacity:0.5}.tp-radv_i:hover+.tp-radv_b{background-color:var(--btn-bg-h)}.tp-radv_i:focus+.tp-radv_b{background-color:var(--btn-bg-f)}.tp-radv_i:active+.tp-radv_b{background-color:var(--btn-bg-a)}.tp-radv_i:checked+.tp-radv_b{opacity:1}.tp-radv_t{bottom:0;color:inherit;left:0;overflow:hidden;position:absolute;right:0;text-align:center;text-overflow:ellipsis;top:0}.tp-radv_i:disabled+.tp-radv_b>.tp-radv_t{opacity:0.5}.tp-radgridv{border-radius:var(--elm-br);display:grid;overflow:hidden;gap:2px}.tp-radgridv.tp-v-disabled{opacity:0.5}.tp-radgridv .tp-radv_b{border-radius:0}",
      accept: (t, e) => {
        if (!Mn.isObject(t)) return null;
        const n = R,
          r = L(e, {
            format: n.optional.function,
            max: n.optional.number,
            min: n.optional.number,
            step: n.optional.number,
          });
        return r ? { initialValue: new Mn(t.min, t.max), params: r } : null;
      },
      binding: {
        reader: (t) => On,
        constraint: (t) => In(t.params),
        equals: Mn.equals,
        writer: (t) => Dn,
      },
      controller(t) {
        var e;
        const n = t.value,
          r = t.constraint;
        if (!(r instanceof En)) throw a.shouldNeverHappen();
        const i = (n.rawValue.min + n.rawValue.max) / 2,
          o = null !== (e = t.params.format) && void 0 !== e ? e : Zt(_e(r.edge, i)),
          s = r.edge && at(r.edge, lt);
        if (
          void 0 !== (null == s ? void 0 : s.minValue) &&
          void 0 !== (null == s ? void 0 : s.maxValue)
        )
          return new kn(t.document, {
            baseStep: be(r.edge),
            constraint: r.edge,
            draggingScale: ye(s, i),
            formatter: o,
            maxValue: s.maxValue,
            minValue: s.minValue,
            parser: Yt,
            value: n,
            viewProps: t.viewProps,
          });
        const l = {
          baseStep: be(r.edge),
          constraint: r.edge,
          textProps: M.fromObject({ draggingScale: i, formatter: o }),
        };
        return new Te(t.document, {
          assembly: Tn,
          axes: [l, l],
          parser: Yt,
          value: n,
          viewProps: t.viewProps,
        });
      },
    };
    class Fn {
      constructor(t) {
        this.controller_ = t;
      }
      get disabled() {
        return this.controller_.viewProps.get("disabled");
      }
      set disabled(t) {
        this.controller_.viewProps.set("disabled", t);
      }
      get title() {
        var t;
        return null !== (t = this.controller_.props.get("title")) && void 0 !== t ? t : "";
      }
      set title(t) {
        this.controller_.props.set("title", t);
      }
    }
    class Nn extends r {
      constructor(t, e, n, r, i) {
        super(t, r, i), (this.cell = e), (this.index = n);
      }
    }
    class Bn extends e {
      constructor(t) {
        super(t),
          (this.cellToApiMap_ = new Map()),
          this.controller_.valueController.cellControllers.forEach((t) => {
            const e = new Fn(t);
            this.cellToApiMap_.set(t, e);
          });
      }
      get value() {
        return this.controller_.value;
      }
      cell(t, e) {
        const n = this.controller_.valueController,
          r = n.cellControllers[e * n.size[0] + t];
        return this.cellToApiMap_.get(r);
      }
      on(t, e) {
        const n = e.bind(this);
        this.controller_.value.emitter.on(t, (t) => {
          const e = this.controller_.valueController,
            r = e.findCellByValue(t.rawValue);
          if (!r) return;
          const i = this.cellToApiMap_.get(r);
          if (!i) return;
          const o = e.cellControllers.indexOf(r);
          n(new Nn(this, i, [o % e.size[0], Math.floor(o / e.size[0])], t.rawValue, void 0));
        });
      }
    }
    const Vn = c("rad");
    class zn {
      constructor(t, e) {
        (this.element = t.createElement("div")),
          this.element.classList.add(Vn()),
          e.viewProps.bindClassModifiers(this.element);
        const n = t.createElement("label");
        n.classList.add(Vn("l")), this.element.appendChild(n);
        const r = t.createElement("input");
        r.classList.add(Vn("i")),
          (r.name = e.name),
          (r.type = "radio"),
          e.viewProps.bindDisabled(r),
          n.appendChild(r),
          (this.inputElement = r);
        const i = t.createElement("div");
        i.classList.add(Vn("b")), n.appendChild(i);
        const o = t.createElement("div");
        o.classList.add(Vn("t")),
          i.appendChild(o),
          f(e.props, "title", (t) => {
            o.textContent = t;
          });
      }
    }
    class Gn {
      constructor(t, e) {
        (this.props = e.props),
          (this.viewProps = e.viewProps),
          (this.view = new zn(t, { name: e.name, props: this.props, viewProps: this.viewProps }));
      }
    }
    class Hn {
      constructor(t, e) {
        (this.cellCs_ = []),
          (this.cellValues_ = []),
          (this.onCellInputChange_ = this.onCellInputChange_.bind(this)),
          (this.size = e.size);
        const [n, r] = this.size;
        for (let i = 0; i < r; i++)
          for (let r = 0; r < n; r++) {
            const n = new Gn(t, {
              name: e.groupName,
              props: M.fromObject(Object.assign({}, e.cellConfig(r, i))),
              viewProps: rt.create(),
            });
            this.cellCs_.push(n), this.cellValues_.push(e.cellConfig(r, i).value);
          }
        (this.value = e.value),
          p(this.value, (t) => {
            const e = this.findCellByValue(t);
            e && (e.view.inputElement.checked = !0);
          }),
          (this.viewProps = rt.create()),
          (this.view = new Q(t, { viewProps: this.viewProps, viewName: "radgrid" })),
          (this.view.element.style.gridTemplateColumns = `repeat(${n}, 1fr)`),
          this.cellCs_.forEach((t) => {
            t.view.inputElement.addEventListener("change", this.onCellInputChange_),
              this.view.element.appendChild(t.view.element);
          });
      }
      get cellControllers() {
        return this.cellCs_;
      }
      findCellByValue(t) {
        const e = this.cellValues_.findIndex((e) => e === t);
        return e < 0 ? null : this.cellCs_[e];
      }
      onCellInputChange_(t) {
        const e = t.currentTarget,
          n = this.cellCs_.findIndex((t) => t.view.inputElement === e);
        n < 0 || (this.value.rawValue = this.cellValues_[n]);
      }
    }
    const jn = {
        id: "radiogrid",
        type: "blade",
        accept(t) {
          const e = R,
            n = L(t, {
              cells: e.required.function,
              groupName: e.required.string,
              size: e.required.array(e.required.number),
              value: e.required.raw,
              view: e.required.constant("radiogrid"),
              label: e.optional.string,
            });
          return n ? { params: n } : null;
        },
        controller(t) {
          return new tt(t.document, {
            blade: t.blade,
            props: M.fromObject({ label: t.params.label }),
            valueController: new Hn(t.document, {
              groupName: t.params.groupName,
              cellConfig: t.params.cells,
              size: t.params.size,
              value: S(t.params.value),
            }),
          });
        },
        api(t) {
          return t.controller instanceof tt && t.controller.valueController instanceof Hn
            ? new Bn(t.controller)
            : null;
        },
      },
      Wn = [
        Fe,
        mn,
        Sn,
        Un,
        jn,
        {
          id: "input-radiogrid",
          type: "input",
          accept(t, e) {
            if ("number" != typeof t) return null;
            const n = R,
              r = L(e, {
                cells: n.required.function,
                groupName: n.required.string,
                size: n.required.array(n.required.number),
                view: n.required.constant("radiogrid"),
              });
            return r ? { initialValue: t, params: r } : null;
          },
          binding: { reader: (t) => $t, writer: (t) => ve },
          controller: (t) =>
            new Hn(t.document, {
              cellConfig: t.params.cells,
              groupName: t.params.groupName,
              size: t.params.size,
              value: t.value,
            }),
        },
      ];
    (t.CubicBezier = je), (t.plugins = Wn), Object.defineProperty(t, "__esModule", { value: !0 });
  })(e);
};
