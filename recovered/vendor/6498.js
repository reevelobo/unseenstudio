// webpack module 6498
const __module = function (t, e) {
  !(function (t) {
    "use strict";
    class e {
      constructor(t) {
        const [e, n] = t.split("-"),
          r = e.split(".");
        (this.major = parseInt(r[0], 10)),
          (this.minor = parseInt(r[1], 10)),
          (this.patch = parseInt(r[2], 10)),
          (this.prerelease = null != n ? n : null);
      }
      toString() {
        const t = [this.major, this.minor, this.patch].join(".");
        return null !== this.prerelease ? [t, this.prerelease].join("-") : t;
      }
    }
    class n {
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
    class r {
      constructor(t) {
        this.target = t;
      }
    }
    class i extends r {
      constructor(t, e, n, r) {
        super(t), (this.value = e), (this.presetKey = n), (this.last = null == r || r);
      }
    }
    class o extends r {
      constructor(t, e, n) {
        super(t), (this.value = e), (this.presetKey = n);
      }
    }
    class s extends r {
      constructor(t, e) {
        super(t), (this.expanded = e);
      }
    }
    function a(t) {
      return t;
    }
    function l(t) {
      return null == t;
    }
    function u(t, e) {
      if (t.length !== e.length) return !1;
      for (let n = 0; n < t.length; n++) if (t[n] !== e[n]) return !1;
      return !0;
    }
    const c = {
      alreadydisposed: () => "View has been already disposed",
      invalidparams: (t) => `Invalid parameters for '${t.name}'`,
      nomatchingcontroller: (t) => `No matching controller for '${t.key}'`,
      nomatchingview: (t) => `No matching view for '${JSON.stringify(t.params)}'`,
      notbindable: () => "Value is not bindable",
      propertynotfound: (t) => `Property '${t.name}' not found`,
      shouldneverhappen: () => "This error should never happen",
    };
    class h {
      constructor(t) {
        var e;
        (this.message =
          null !== (e = c[t.type](a(t.context))) && void 0 !== e ? e : "Unexpected error"),
          (this.name = this.constructor.name),
          (this.stack = new Error(this.message).stack),
          (this.type = t.type);
      }
      static alreadyDisposed() {
        return new h({ type: "alreadydisposed" });
      }
      static notBindable() {
        return new h({ type: "notbindable" });
      }
      static propertyNotFound(t) {
        return new h({ type: "propertynotfound", context: { name: t } });
      }
      static shouldNeverHappen() {
        return new h({ type: "shouldneverhappen" });
      }
    }
    class d {
      constructor(t, e, n) {
        (this.obj_ = t), (this.key_ = e), (this.presetKey_ = null != n ? n : e);
      }
      static isBindable(t) {
        return null !== t && "object" == typeof t;
      }
      get key() {
        return this.key_;
      }
      get presetKey() {
        return this.presetKey_;
      }
      read() {
        return this.obj_[this.key_];
      }
      write(t) {
        this.obj_[this.key_] = t;
      }
      writeProperty(t, e) {
        const n = this.read();
        if (!d.isBindable(n)) throw h.notBindable();
        if (!(t in n)) throw h.propertyNotFound(t);
        n[t] = e;
      }
    }
    class p extends n {
      get label() {
        return this.controller_.props.get("label");
      }
      set label(t) {
        this.controller_.props.set("label", t);
      }
      get title() {
        var t;
        return null !== (t = this.controller_.valueController.props.get("title")) && void 0 !== t
          ? t
          : "";
      }
      set title(t) {
        this.controller_.valueController.props.set("title", t);
      }
      on(t, e) {
        const n = e.bind(this);
        return (
          this.controller_.valueController.emitter.on(t, () => {
            n(new r(this));
          }),
          this
        );
      }
    }
    class f {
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
    const m = "tp";
    function v(t) {
      return (e, n) => [m, "-", t, "v", e ? `_${e}` : "", n ? `-${n}` : ""].join("");
    }
    function g(t, e) {
      return (n) => e(t(n));
    }
    function _(t) {
      return t.rawValue;
    }
    function b(t, e) {
      t.emitter.on("change", g(_, e)), e(t.rawValue);
    }
    function y(t, e, n) {
      b(t.value(e), n);
    }
    function x(t, e, n) {
      n ? t.classList.add(e) : t.classList.remove(e);
    }
    function w(t, e) {
      return (n) => {
        x(t, e, n);
      };
    }
    function S(t, e) {
      b(t, (t) => {
        e.textContent = null != t ? t : "";
      });
    }
    const M = v("btn");
    class T {
      constructor(t, e) {
        (this.element = t.createElement("div")),
          this.element.classList.add(M()),
          e.viewProps.bindClassModifiers(this.element);
        const n = t.createElement("button");
        n.classList.add(M("b")),
          e.viewProps.bindDisabled(n),
          this.element.appendChild(n),
          (this.buttonElement = n);
        const r = t.createElement("div");
        r.classList.add(M("t")), S(e.props.value("title"), r), this.buttonElement.appendChild(r);
      }
    }
    class E {
      constructor(t, e) {
        (this.emitter = new f()),
          (this.onClick_ = this.onClick_.bind(this)),
          (this.props = e.props),
          (this.viewProps = e.viewProps),
          (this.view = new T(t, { props: this.props, viewProps: this.viewProps })),
          this.view.buttonElement.addEventListener("click", this.onClick_);
      }
      onClick_() {
        this.emitter.emit("click", { sender: this });
      }
    }
    class A {
      constructor(t, e) {
        var n;
        (this.constraint_ = null == e ? void 0 : e.constraint),
          (this.equals_ =
            null !== (n = null == e ? void 0 : e.equals) && void 0 !== n ? n : (t, e) => t === e),
          (this.emitter = new f()),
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
    class C {
      constructor(t) {
        (this.emitter = new f()), (this.value_ = t);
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
    function P(t, e) {
      const n = null == e ? void 0 : e.constraint,
        r = null == e ? void 0 : e.equals;
      return n || r ? new A(t, e) : new C(t);
    }
    class R {
      constructor(t) {
        (this.emitter = new f()), (this.valMap_ = t);
        for (const t in this.valMap_)
          this.valMap_[t].emitter.on("change", () => {
            this.emitter.emit("change", { key: t, sender: this });
          });
      }
      static createCore(t) {
        return Object.keys(t).reduce((e, n) => Object.assign(e, { [n]: P(t[n]) }), {});
      }
      static fromObject(t) {
        const e = this.createCore(t);
        return new R(e);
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
    function L(t, e) {
      return a(
        Object.keys(e).reduce((n, r) => {
          if (void 0 === n) return;
          const i = (0, e[r])(t[r]);
          return i.succeeded ? Object.assign(Object.assign({}, n), { [r]: i.value }) : void 0;
        }, {}),
      );
    }
    function k(t, e) {
      return t.reduce((t, n) => {
        if (void 0 === t) return;
        const r = e(n);
        return r.succeeded && void 0 !== r.value ? [...t, r.value] : void 0;
      }, []);
    }
    function O(t) {
      return null !== t && "object" == typeof t;
    }
    function D(t) {
      return (e) => (n) => {
        if (!e && void 0 === n) return { succeeded: !1, value: void 0 };
        if (e && void 0 === n) return { succeeded: !0, value: void 0 };
        const r = t(n);
        return void 0 !== r ? { succeeded: !0, value: r } : { succeeded: !1, value: void 0 };
      };
    }
    function I(t) {
      return {
        custom: (e) => D(e)(t),
        boolean: D((t) => ("boolean" == typeof t ? t : void 0))(t),
        number: D((t) => ("number" == typeof t ? t : void 0))(t),
        string: D((t) => ("string" == typeof t ? t : void 0))(t),
        function: D((t) => ("function" == typeof t ? t : void 0))(t),
        constant: (e) => D((t) => (t === e ? e : void 0))(t),
        raw: D((t) => t)(t),
        object: (e) =>
          D((t) => {
            if (O(t)) return L(t, e);
          })(t),
        array: (e) =>
          D((t) => {
            if (Array.isArray(t)) return k(t, e);
          })(t),
      };
    }
    const U = { optional: I(!0), required: I(!1) };
    function F(t, e) {
      const n = U.required.object(e)(t);
      return n.succeeded ? n.value : void 0;
    }
    function N(t) {
      return t && t.parentElement && t.parentElement.removeChild(t), null;
    }
    function B() {
      return ["veryfirst", "first", "last", "verylast"];
    }
    const V = v(""),
      z = { veryfirst: "vfst", first: "fst", last: "lst", verylast: "vlst" };
    class G {
      constructor(t) {
        (this.parent_ = null),
          (this.blade = t.blade),
          (this.view = t.view),
          (this.viewProps = t.viewProps);
        const e = this.view.element;
        this.blade.value("positions").emitter.on("change", () => {
          B().forEach((t) => {
            e.classList.remove(V(void 0, z[t]));
          }),
            this.blade.get("positions").forEach((t) => {
              e.classList.add(V(void 0, z[t]));
            });
        }),
          this.viewProps.handleDispose(() => {
            N(e);
          });
      }
      get parent() {
        return this.parent_;
      }
    }
    const H = "http://www.w3.org/2000/svg";
    function j(t) {
      t.offsetHeight;
    }
    function W(t, e) {
      const n = t.style.transition;
      (t.style.transition = "none"), e(), (t.style.transition = n);
    }
    function K(t) {
      return void 0 !== t.ontouchstart;
    }
    function q() {
      return new Function("return this")();
    }
    function X() {
      return a(q()).document;
    }
    function Y() {
      return "document" in q();
    }
    function $(t) {
      return Y() ? t.getContext("2d") : null;
    }
    const Z = {
      check: '<path d="M2 8l4 4l8 -8"/>',
      dropdown: '<path d="M5 7h6l-3 3 z"/>',
      p2dpad: '<path d="M8 4v8"/><path d="M4 8h8"/><circle cx="12" cy="12" r="1.2"/>',
    };
    function J(t, e) {
      const n = t.createElementNS(H, "svg");
      return (n.innerHTML = Z[e]), n;
    }
    function Q(t, e, n) {
      t.insertBefore(e, t.children[n]);
    }
    function tt(t) {
      t.parentElement && t.parentElement.removeChild(t);
    }
    function et(t) {
      for (; t.children.length > 0; ) t.removeChild(t.children[0]);
    }
    function nt(t) {
      for (; t.childNodes.length > 0; ) t.removeChild(t.childNodes[0]);
    }
    function rt(t) {
      return t.relatedTarget
        ? a(t.relatedTarget)
        : "explicitOriginalTarget" in t
          ? t.explicitOriginalTarget
          : null;
    }
    const it = v("lbl");
    function ot(t, e) {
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
    class st {
      constructor(t, e) {
        (this.element = t.createElement("div")),
          this.element.classList.add(it()),
          e.viewProps.bindClassModifiers(this.element);
        const n = t.createElement("div");
        n.classList.add(it("l")),
          y(e.props, "label", (e) => {
            l(e)
              ? this.element.classList.add(it(void 0, "nol"))
              : (this.element.classList.remove(it(void 0, "nol")), nt(n), n.appendChild(ot(t, e)));
          }),
          this.element.appendChild(n),
          (this.labelElement = n);
        const r = t.createElement("div");
        r.classList.add(it("v")), this.element.appendChild(r), (this.valueElement = r);
      }
    }
    class at extends G {
      constructor(t, e) {
        const n = e.valueController.viewProps;
        super(
          Object.assign(Object.assign({}, e), {
            view: new st(t, { props: e.props, viewProps: n }),
            viewProps: n,
          }),
        ),
          (this.props = e.props),
          (this.valueController = e.valueController),
          this.view.valueElement.appendChild(this.valueController.view.element);
      }
    }
    const lt = {
      id: "button",
      type: "blade",
      accept(t) {
        const e = U,
          n = F(t, {
            title: e.required.string,
            view: e.required.constant("button"),
            label: e.optional.string,
          });
        return n ? { params: n } : null;
      },
      controller(t) {
        return new at(t.document, {
          blade: t.blade,
          props: R.fromObject({ label: t.params.label }),
          valueController: new E(t.document, {
            props: R.fromObject({ title: t.params.title }),
            viewProps: t.viewProps,
          }),
        });
      },
      api(t) {
        return t.controller instanceof at && t.controller.valueController instanceof E
          ? new p(t.controller)
          : null;
      },
    };
    class ut extends G {
      constructor(t) {
        super(t), (this.value = t.value);
      }
    }
    function ct() {
      return new R({ positions: P([], { equals: u }) });
    }
    class ht extends R {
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
          n = R.createCore(e);
        return new ht(n);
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
        return this.get("shouldFixHeight") && !l(t) ? `${t}px` : "auto";
      }
      bindExpandedClass(t, e) {
        y(this, "expanded", () => {
          this.styleExpanded ? t.classList.add(e) : t.classList.remove(e);
        });
      }
    }
    function dt(t, e) {
      let n = 0;
      return (
        W(e, () => {
          t.set("expandedHeight", null),
            t.set("temporaryExpanded", !0),
            j(e),
            (n = e.clientHeight),
            t.set("temporaryExpanded", null),
            j(e);
        }),
        n
      );
    }
    function pt(t, e) {
      e.style.height = t.styleHeight;
    }
    function ft(t, e) {
      t.value("expanded").emitter.on("beforechange", () => {
        t.set("completed", !1),
          l(t.get("expandedHeight")) && t.set("expandedHeight", dt(t, e)),
          t.set("shouldFixHeight", !0),
          j(e);
      }),
        t.emitter.on("change", () => {
          pt(t, e);
        }),
        pt(t, e),
        e.addEventListener("transitionend", (e) => {
          "height" === e.propertyName &&
            (t.set("shouldFixHeight", !1), t.set("expandedHeight", null), t.set("completed", !0));
        });
    }
    class mt extends n {
      constructor(t, e) {
        super(t), (this.rackApi_ = e);
      }
    }
    function vt(t, e) {
      return t.addBlade(Object.assign(Object.assign({}, e), { view: "button" }));
    }
    function gt(t, e) {
      return t.addBlade(Object.assign(Object.assign({}, e), { view: "folder" }));
    }
    function _t(t, e) {
      const n = e || {};
      return t.addBlade(Object.assign(Object.assign({}, n), { view: "separator" }));
    }
    function bt(t, e) {
      return t.addBlade(Object.assign(Object.assign({}, e), { view: "tab" }));
    }
    class yt {
      constructor(t) {
        (this.emitter = new f()),
          (this.items_ = []),
          (this.cache_ = new Set()),
          (this.onSubListAdd_ = this.onSubListAdd_.bind(this)),
          (this.onSubListRemove_ = this.onSubListRemove_.bind(this)),
          (this.extract_ = t);
      }
      get items() {
        return this.items_;
      }
      allItems() {
        return Array.from(this.cache_);
      }
      find(t) {
        for (const e of this.allItems()) if (t(e)) return e;
        return null;
      }
      includes(t) {
        return this.cache_.has(t);
      }
      add(t, e) {
        if (this.includes(t)) throw h.shouldNeverHappen();
        const n = void 0 !== e ? e : this.items_.length;
        this.items_.splice(n, 0, t), this.cache_.add(t);
        const r = this.extract_(t);
        r &&
          (r.emitter.on("add", this.onSubListAdd_),
          r.emitter.on("remove", this.onSubListRemove_),
          r.allItems().forEach((t) => {
            this.cache_.add(t);
          })),
          this.emitter.emit("add", { index: n, item: t, root: this, target: this });
      }
      remove(t) {
        const e = this.items_.indexOf(t);
        if (e < 0) return;
        this.items_.splice(e, 1), this.cache_.delete(t);
        const n = this.extract_(t);
        n &&
          (n.emitter.off("add", this.onSubListAdd_),
          n.emitter.off("remove", this.onSubListRemove_)),
          this.emitter.emit("remove", { index: e, item: t, root: this, target: this });
      }
      onSubListAdd_(t) {
        this.cache_.add(t.item),
          this.emitter.emit("add", { index: t.index, item: t.item, root: this, target: t.target });
      }
      onSubListRemove_(t) {
        this.cache_.delete(t.item),
          this.emitter.emit("remove", {
            index: t.index,
            item: t.item,
            root: this,
            target: t.target,
          });
      }
    }
    class xt extends n {
      constructor(t) {
        super(t),
          (this.onBindingChange_ = this.onBindingChange_.bind(this)),
          (this.emitter_ = new f()),
          this.controller_.binding.emitter.on("change", this.onBindingChange_);
      }
      get label() {
        return this.controller_.props.get("label");
      }
      set label(t) {
        this.controller_.props.set("label", t);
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
      refresh() {
        this.controller_.binding.read();
      }
      onBindingChange_(t) {
        const e = t.sender.target.read();
        this.emitter_.emit("change", {
          event: new i(this, a(e), this.controller_.binding.target.presetKey, t.options.last),
        });
      }
    }
    class wt extends at {
      constructor(t, e) {
        super(t, e), (this.binding = e.binding);
      }
    }
    class St extends n {
      constructor(t) {
        super(t),
          (this.onBindingUpdate_ = this.onBindingUpdate_.bind(this)),
          (this.emitter_ = new f()),
          this.controller_.binding.emitter.on("update", this.onBindingUpdate_);
      }
      get label() {
        return this.controller_.props.get("label");
      }
      set label(t) {
        this.controller_.props.set("label", t);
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
      refresh() {
        this.controller_.binding.read();
      }
      onBindingUpdate_(t) {
        const e = t.sender.target.read();
        this.emitter_.emit("update", {
          event: new o(this, a(e), this.controller_.binding.target.presetKey),
        });
      }
    }
    class Mt extends at {
      constructor(t, e) {
        super(t, e),
          (this.binding = e.binding),
          this.viewProps.bindDisabled(this.binding.ticker),
          this.viewProps.handleDispose(() => {
            this.binding.dispose();
          });
      }
    }
    function Tt(t) {
      return t instanceof Ct ? t.apiSet_ : t instanceof mt ? t.rackApi_.apiSet_ : null;
    }
    function Et(t, e) {
      const n = t.find((t) => t.controller_ === e);
      if (!n) throw h.shouldNeverHappen();
      return n;
    }
    function At(t, e, n) {
      if (!d.isBindable(t)) throw h.notBindable();
      return new d(t, e, n);
    }
    class Ct extends n {
      constructor(t, e) {
        super(t),
          (this.onRackAdd_ = this.onRackAdd_.bind(this)),
          (this.onRackRemove_ = this.onRackRemove_.bind(this)),
          (this.onRackInputChange_ = this.onRackInputChange_.bind(this)),
          (this.onRackMonitorUpdate_ = this.onRackMonitorUpdate_.bind(this)),
          (this.emitter_ = new f()),
          (this.apiSet_ = new yt(Tt)),
          (this.pool_ = e);
        const n = this.controller_.rack;
        n.emitter.on("add", this.onRackAdd_),
          n.emitter.on("remove", this.onRackRemove_),
          n.emitter.on("inputchange", this.onRackInputChange_),
          n.emitter.on("monitorupdate", this.onRackMonitorUpdate_),
          n.children.forEach((t) => {
            this.setUpApi_(t);
          });
      }
      get children() {
        return this.controller_.rack.children.map((t) => Et(this.apiSet_, t));
      }
      addInput(t, e, n) {
        const r = n || {},
          i = this.controller_.view.element.ownerDocument,
          o = this.pool_.createInput(i, At(t, e, r.presetKey), r),
          s = new xt(o);
        return this.add(s, r.index);
      }
      addMonitor(t, e, n) {
        const r = n || {},
          i = this.controller_.view.element.ownerDocument,
          o = this.pool_.createMonitor(i, At(t, e), r),
          s = new St(o);
        return a(this.add(s, r.index));
      }
      addFolder(t) {
        return gt(this, t);
      }
      addButton(t) {
        return vt(this, t);
      }
      addSeparator(t) {
        return _t(this, t);
      }
      addTab(t) {
        return bt(this, t);
      }
      add(t, e) {
        this.controller_.rack.add(t.controller_, e);
        const n = this.apiSet_.find((e) => e.controller_ === t.controller_);
        return n && this.apiSet_.remove(n), this.apiSet_.add(t), t;
      }
      remove(t) {
        this.controller_.rack.remove(t.controller_);
      }
      addBlade(t) {
        const e = this.controller_.view.element.ownerDocument,
          n = this.pool_.createBlade(e, t),
          r = this.pool_.createBladeApi(n);
        return this.add(r, t.index);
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
      setUpApi_(t) {
        this.apiSet_.find((e) => e.controller_ === t) ||
          this.apiSet_.add(this.pool_.createBladeApi(t));
      }
      onRackAdd_(t) {
        this.setUpApi_(t.bladeController);
      }
      onRackRemove_(t) {
        if (t.isRoot) {
          const e = Et(this.apiSet_, t.bladeController);
          this.apiSet_.remove(e);
        }
      }
      onRackInputChange_(t) {
        const e = t.bladeController;
        if (e instanceof wt) {
          const n = Et(this.apiSet_, e),
            r = e.binding;
          this.emitter_.emit("change", {
            event: new i(n, a(r.target.read()), r.target.presetKey, t.options.last),
          });
        } else if (e instanceof ut) {
          const n = Et(this.apiSet_, e);
          this.emitter_.emit("change", {
            event: new i(n, e.value.rawValue, void 0, t.options.last),
          });
        }
      }
      onRackMonitorUpdate_(t) {
        if (!(t.bladeController instanceof Mt)) throw h.shouldNeverHappen();
        const e = Et(this.apiSet_, t.bladeController),
          n = t.bladeController.binding;
        this.emitter_.emit("update", { event: new o(e, a(n.target.read()), n.target.presetKey) });
      }
    }
    class Pt extends mt {
      constructor(t, e) {
        super(t, new Ct(t.rackController, e)),
          (this.emitter_ = new f()),
          this.controller_.foldable.value("expanded").emitter.on("change", (t) => {
            this.emitter_.emit("fold", { event: new s(this, t.sender.rawValue) });
          }),
          this.rackApi_.on("change", (t) => {
            this.emitter_.emit("change", { event: t });
          }),
          this.rackApi_.on("update", (t) => {
            this.emitter_.emit("update", { event: t });
          });
      }
      get expanded() {
        return this.controller_.foldable.get("expanded");
      }
      set expanded(t) {
        this.controller_.foldable.set("expanded", t);
      }
      get title() {
        return this.controller_.props.get("title");
      }
      set title(t) {
        this.controller_.props.set("title", t);
      }
      get children() {
        return this.rackApi_.children;
      }
      addInput(t, e, n) {
        return this.rackApi_.addInput(t, e, n);
      }
      addMonitor(t, e, n) {
        return this.rackApi_.addMonitor(t, e, n);
      }
      addFolder(t) {
        return this.rackApi_.addFolder(t);
      }
      addButton(t) {
        return this.rackApi_.addButton(t);
      }
      addSeparator(t) {
        return this.rackApi_.addSeparator(t);
      }
      addTab(t) {
        return this.rackApi_.addTab(t);
      }
      add(t, e) {
        return this.rackApi_.add(t, e);
      }
      remove(t) {
        this.rackApi_.remove(t);
      }
      addBlade(t) {
        return this.rackApi_.addBlade(t);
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
    class Rt extends G {
      constructor(t) {
        super({ blade: t.blade, view: t.view, viewProps: t.rackController.viewProps }),
          (this.rackController = t.rackController);
      }
    }
    class Lt {
      constructor(t, e) {
        const n = v(e.viewName);
        (this.element = t.createElement("div")),
          this.element.classList.add(n()),
          e.viewProps.bindClassModifiers(this.element);
      }
    }
    function kt(t, e) {
      for (let n = 0; n < t.length; n++) {
        const r = t[n];
        if (r instanceof wt && r.binding === e) return r;
      }
      return null;
    }
    function Ot(t, e) {
      for (let n = 0; n < t.length; n++) {
        const r = t[n];
        if (r instanceof Mt && r.binding === e) return r;
      }
      return null;
    }
    function Dt(t, e) {
      for (let n = 0; n < t.length; n++) {
        const r = t[n];
        if (r instanceof ut && r.value === e) return r;
      }
      return null;
    }
    function It(t) {
      return t instanceof Nt ? t.rack : t instanceof Rt ? t.rackController.rack : null;
    }
    function Ut(t) {
      const e = It(t);
      return e ? e.bcSet_ : null;
    }
    class Ft {
      constructor(t) {
        var e;
        (this.onBladePositionsChange_ = this.onBladePositionsChange_.bind(this)),
          (this.onSetAdd_ = this.onSetAdd_.bind(this)),
          (this.onSetRemove_ = this.onSetRemove_.bind(this)),
          (this.onChildDispose_ = this.onChildDispose_.bind(this)),
          (this.onChildPositionsChange_ = this.onChildPositionsChange_.bind(this)),
          (this.onChildInputChange_ = this.onChildInputChange_.bind(this)),
          (this.onChildMonitorUpdate_ = this.onChildMonitorUpdate_.bind(this)),
          (this.onChildValueChange_ = this.onChildValueChange_.bind(this)),
          (this.onChildViewPropsChange_ = this.onChildViewPropsChange_.bind(this)),
          (this.onDescendantLayout_ = this.onDescendantLayout_.bind(this)),
          (this.onDescendantInputChange_ = this.onDescendantInputChange_.bind(this)),
          (this.onDescendantMonitorUpdate_ = this.onDescendantMonitorUpdate_.bind(this)),
          (this.emitter = new f()),
          (this.blade_ = null != t ? t : null),
          null === (e = this.blade_) ||
            void 0 === e ||
            e.value("positions").emitter.on("change", this.onBladePositionsChange_),
          (this.bcSet_ = new yt(Ut)),
          this.bcSet_.emitter.on("add", this.onSetAdd_),
          this.bcSet_.emitter.on("remove", this.onSetRemove_);
      }
      get children() {
        return this.bcSet_.items;
      }
      add(t, e) {
        t.parent && t.parent.remove(t), (t.parent_ = this), this.bcSet_.add(t, e);
      }
      remove(t) {
        (t.parent_ = null), this.bcSet_.remove(t);
      }
      find(t) {
        return a(this.bcSet_.allItems().filter((e) => e instanceof t));
      }
      onSetAdd_(t) {
        this.updatePositions_();
        const e = t.target === t.root;
        if (
          (this.emitter.emit("add", {
            bladeController: t.item,
            index: t.index,
            isRoot: e,
            sender: this,
          }),
          !e)
        )
          return;
        const n = t.item;
        if (
          (n.viewProps.emitter.on("change", this.onChildViewPropsChange_),
          n.blade.value("positions").emitter.on("change", this.onChildPositionsChange_),
          n.viewProps.handleDispose(this.onChildDispose_),
          n instanceof wt)
        )
          n.binding.emitter.on("change", this.onChildInputChange_);
        else if (n instanceof Mt) n.binding.emitter.on("update", this.onChildMonitorUpdate_);
        else if (n instanceof ut) n.value.emitter.on("change", this.onChildValueChange_);
        else {
          const t = It(n);
          if (t) {
            const e = t.emitter;
            e.on("layout", this.onDescendantLayout_),
              e.on("inputchange", this.onDescendantInputChange_),
              e.on("monitorupdate", this.onDescendantMonitorUpdate_);
          }
        }
      }
      onSetRemove_(t) {
        this.updatePositions_();
        const e = t.target === t.root;
        if ((this.emitter.emit("remove", { bladeController: t.item, isRoot: e, sender: this }), !e))
          return;
        const n = t.item;
        if (n instanceof wt) n.binding.emitter.off("change", this.onChildInputChange_);
        else if (n instanceof Mt) n.binding.emitter.off("update", this.onChildMonitorUpdate_);
        else if (n instanceof ut) n.value.emitter.off("change", this.onChildValueChange_);
        else {
          const t = It(n);
          if (t) {
            const e = t.emitter;
            e.off("layout", this.onDescendantLayout_),
              e.off("inputchange", this.onDescendantInputChange_),
              e.off("monitorupdate", this.onDescendantMonitorUpdate_);
          }
        }
      }
      updatePositions_() {
        const t = this.bcSet_.items.filter((t) => !t.viewProps.get("hidden")),
          e = t[0],
          n = t[t.length - 1];
        this.bcSet_.items.forEach((t) => {
          const r = [];
          t === e &&
            (r.push("first"),
            (this.blade_ && !this.blade_.get("positions").includes("veryfirst")) ||
              r.push("veryfirst")),
            t === n &&
              (r.push("last"),
              (this.blade_ && !this.blade_.get("positions").includes("verylast")) ||
                r.push("verylast")),
            t.blade.set("positions", r);
        });
      }
      onChildPositionsChange_() {
        this.updatePositions_(), this.emitter.emit("layout", { sender: this });
      }
      onChildViewPropsChange_(t) {
        this.updatePositions_(), this.emitter.emit("layout", { sender: this });
      }
      onChildDispose_() {
        this.bcSet_.items
          .filter((t) => t.viewProps.get("disposed"))
          .forEach((t) => {
            this.bcSet_.remove(t);
          });
      }
      onChildInputChange_(t) {
        const e = kt(this.find(wt), t.sender);
        if (!e) throw h.shouldNeverHappen();
        this.emitter.emit("inputchange", { bladeController: e, options: t.options, sender: this });
      }
      onChildMonitorUpdate_(t) {
        const e = Ot(this.find(Mt), t.sender);
        if (!e) throw h.shouldNeverHappen();
        this.emitter.emit("monitorupdate", { bladeController: e, sender: this });
      }
      onChildValueChange_(t) {
        const e = Dt(this.find(ut), t.sender);
        if (!e) throw h.shouldNeverHappen();
        this.emitter.emit("inputchange", { bladeController: e, options: t.options, sender: this });
      }
      onDescendantLayout_(t) {
        this.updatePositions_(), this.emitter.emit("layout", { sender: this });
      }
      onDescendantInputChange_(t) {
        this.emitter.emit("inputchange", {
          bladeController: t.bladeController,
          options: t.options,
          sender: this,
        });
      }
      onDescendantMonitorUpdate_(t) {
        this.emitter.emit("monitorupdate", { bladeController: t.bladeController, sender: this });
      }
      onBladePositionsChange_() {
        this.updatePositions_();
      }
    }
    class Nt extends G {
      constructor(t, e) {
        super(
          Object.assign(Object.assign({}, e), {
            view: new Lt(t, { viewName: "brk", viewProps: e.viewProps }),
          }),
        ),
          (this.onRackAdd_ = this.onRackAdd_.bind(this)),
          (this.onRackRemove_ = this.onRackRemove_.bind(this));
        const n = new Ft(e.root ? void 0 : e.blade);
        n.emitter.on("add", this.onRackAdd_),
          n.emitter.on("remove", this.onRackRemove_),
          (this.rack = n),
          this.viewProps.handleDispose(() => {
            for (let t = this.rack.children.length - 1; t >= 0; t--)
              this.rack.children[t].viewProps.set("disposed", !0);
          });
      }
      onRackAdd_(t) {
        t.isRoot && Q(this.view.element, t.bladeController.view.element, t.index);
      }
      onRackRemove_(t) {
        t.isRoot && tt(t.bladeController.view.element);
      }
    }
    const Bt = v("cnt");
    class Vt {
      constructor(t, e) {
        (this.className_ = v(e.viewName || "fld")),
          (this.element = t.createElement("div")),
          this.element.classList.add(this.className_(), Bt()),
          e.viewProps.bindClassModifiers(this.element),
          (this.foldable_ = e.foldable),
          this.foldable_.bindExpandedClass(this.element, this.className_(void 0, "expanded")),
          y(this.foldable_, "completed", w(this.element, this.className_(void 0, "cpl")));
        const n = t.createElement("button");
        n.classList.add(this.className_("b")),
          y(e.props, "title", (t) => {
            l(t)
              ? this.element.classList.add(this.className_(void 0, "not"))
              : this.element.classList.remove(this.className_(void 0, "not"));
          }),
          e.viewProps.bindDisabled(n),
          this.element.appendChild(n),
          (this.buttonElement = n);
        const r = t.createElement("div");
        r.classList.add(this.className_("t")),
          S(e.props.value("title"), r),
          this.buttonElement.appendChild(r),
          (this.titleElement = r);
        const i = t.createElement("div");
        i.classList.add(this.className_("m")), this.buttonElement.appendChild(i);
        const o = e.containerElement;
        o.classList.add(this.className_("c")),
          this.element.appendChild(o),
          (this.containerElement = o);
      }
    }
    class zt extends Rt {
      constructor(t, e) {
        var n;
        const r = ht.create(null === (n = e.expanded) || void 0 === n || n),
          i = new Nt(t, { blade: e.blade, root: e.root, viewProps: e.viewProps });
        super(
          Object.assign(Object.assign({}, e), {
            rackController: i,
            view: new Vt(t, {
              containerElement: i.view.element,
              foldable: r,
              props: e.props,
              viewName: e.root ? "rot" : void 0,
              viewProps: e.viewProps,
            }),
          }),
        ),
          (this.onTitleClick_ = this.onTitleClick_.bind(this)),
          (this.props = e.props),
          (this.foldable = r),
          ft(this.foldable, this.view.containerElement),
          this.view.buttonElement.addEventListener("click", this.onTitleClick_);
      }
      get document() {
        return this.view.element.ownerDocument;
      }
      onTitleClick_() {
        this.foldable.set("expanded", !this.foldable.get("expanded"));
      }
    }
    const Gt = {
      id: "folder",
      type: "blade",
      accept(t) {
        const e = U,
          n = F(t, {
            title: e.required.string,
            view: e.required.constant("folder"),
            expanded: e.optional.boolean,
          });
        return n ? { params: n } : null;
      },
      controller(t) {
        return new zt(t.document, {
          blade: t.blade,
          expanded: t.params.expanded,
          props: R.fromObject({ title: t.params.title }),
          viewProps: t.viewProps,
        });
      },
      api(t) {
        return t.controller instanceof zt ? new Pt(t.controller, t.pool) : null;
      },
    };
    class Ht extends ut {
      constructor(t, e) {
        const n = e.valueController.viewProps;
        super(
          Object.assign(Object.assign({}, e), {
            value: e.valueController.value,
            view: new st(t, { props: e.props, viewProps: n }),
            viewProps: n,
          }),
        ),
          (this.props = e.props),
          (this.valueController = e.valueController),
          this.view.valueElement.appendChild(this.valueController.view.element);
      }
    }
    class jt extends n {}
    const Wt = v("spr");
    class Kt {
      constructor(t, e) {
        (this.element = t.createElement("div")),
          this.element.classList.add(Wt()),
          e.viewProps.bindClassModifiers(this.element);
        const n = t.createElement("hr");
        n.classList.add(Wt("r")), this.element.appendChild(n);
      }
    }
    class qt extends G {
      constructor(t, e) {
        super(Object.assign(Object.assign({}, e), { view: new Kt(t, { viewProps: e.viewProps }) }));
      }
    }
    const Xt = {
        id: "separator",
        type: "blade",
        accept(t) {
          const e = F(t, { view: U.required.constant("separator") });
          return e ? { params: e } : null;
        },
        controller(t) {
          return new qt(t.document, { blade: t.blade, viewProps: t.viewProps });
        },
        api(t) {
          return t.controller instanceof qt ? new jt(t.controller) : null;
        },
      },
      Yt = v("");
    function $t(t, e) {
      return w(t, Yt(void 0, e));
    }
    class Zt extends R {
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
          o = R.createCore(i);
        return new Zt(o);
      }
      bindClassModifiers(t) {
        y(this, "disabled", $t(t, "disabled")), y(this, "hidden", $t(t, "hidden"));
      }
      bindDisabled(t) {
        y(this, "disabled", (e) => {
          t.disabled = e;
        });
      }
      bindTabIndex(t) {
        y(this, "disabled", (e) => {
          t.tabIndex = e ? -1 : 0;
        });
      }
      handleDispose(t) {
        this.value("disposed").emitter.on("change", (e) => {
          e && t();
        });
      }
    }
    const Jt = v("tbi");
    class Qt {
      constructor(t, e) {
        (this.element = t.createElement("div")),
          this.element.classList.add(Jt()),
          e.viewProps.bindClassModifiers(this.element),
          y(e.props, "selected", (t) => {
            t
              ? this.element.classList.add(Jt(void 0, "sel"))
              : this.element.classList.remove(Jt(void 0, "sel"));
          });
        const n = t.createElement("button");
        n.classList.add(Jt("b")),
          e.viewProps.bindDisabled(n),
          this.element.appendChild(n),
          (this.buttonElement = n);
        const r = t.createElement("div");
        r.classList.add(Jt("t")),
          S(e.props.value("title"), r),
          this.buttonElement.appendChild(r),
          (this.titleElement = r);
      }
    }
    class te {
      constructor(t, e) {
        (this.emitter = new f()),
          (this.onClick_ = this.onClick_.bind(this)),
          (this.props = e.props),
          (this.viewProps = e.viewProps),
          (this.view = new Qt(t, { props: e.props, viewProps: e.viewProps })),
          this.view.buttonElement.addEventListener("click", this.onClick_);
      }
      onClick_() {
        this.emitter.emit("click", { sender: this });
      }
    }
    class ee {
      constructor(t, e) {
        (this.onItemClick_ = this.onItemClick_.bind(this)),
          (this.ic_ = new te(t, { props: e.itemProps, viewProps: Zt.create() })),
          this.ic_.emitter.on("click", this.onItemClick_),
          (this.cc_ = new Nt(t, { blade: ct(), viewProps: Zt.create() })),
          (this.props = e.props),
          y(this.props, "selected", (t) => {
            this.itemController.props.set("selected", t),
              this.contentController.viewProps.set("hidden", !t);
          });
      }
      get itemController() {
        return this.ic_;
      }
      get contentController() {
        return this.cc_;
      }
      onItemClick_() {
        this.props.set("selected", !0);
      }
    }
    class ne {
      constructor(t, e) {
        (this.controller_ = t), (this.rackApi_ = e);
      }
      get title() {
        var t;
        return null !== (t = this.controller_.itemController.props.get("title")) && void 0 !== t
          ? t
          : "";
      }
      set title(t) {
        this.controller_.itemController.props.set("title", t);
      }
      get selected() {
        return this.controller_.props.get("selected");
      }
      set selected(t) {
        this.controller_.props.set("selected", t);
      }
      get children() {
        return this.rackApi_.children;
      }
      addButton(t) {
        return this.rackApi_.addButton(t);
      }
      addFolder(t) {
        return this.rackApi_.addFolder(t);
      }
      addSeparator(t) {
        return this.rackApi_.addSeparator(t);
      }
      addTab(t) {
        return this.rackApi_.addTab(t);
      }
      add(t, e) {
        this.rackApi_.add(t, e);
      }
      remove(t) {
        this.rackApi_.remove(t);
      }
      addInput(t, e, n) {
        return this.rackApi_.addInput(t, e, n);
      }
      addMonitor(t, e, n) {
        return this.rackApi_.addMonitor(t, e, n);
      }
      addBlade(t) {
        return this.rackApi_.addBlade(t);
      }
    }
    class re extends mt {
      constructor(t, e) {
        super(t, new Ct(t.rackController, e)),
          (this.onPageAdd_ = this.onPageAdd_.bind(this)),
          (this.onPageRemove_ = this.onPageRemove_.bind(this)),
          (this.emitter_ = new f()),
          (this.pageApiMap_ = new Map()),
          this.rackApi_.on("change", (t) => {
            this.emitter_.emit("change", { event: t });
          }),
          this.rackApi_.on("update", (t) => {
            this.emitter_.emit("update", { event: t });
          }),
          this.controller_.pageSet.emitter.on("add", this.onPageAdd_),
          this.controller_.pageSet.emitter.on("remove", this.onPageRemove_),
          this.controller_.pageSet.items.forEach((t) => {
            this.setUpPageApi_(t);
          });
      }
      get pages() {
        return this.controller_.pageSet.items.map((t) => {
          const e = this.pageApiMap_.get(t);
          if (!e) throw h.shouldNeverHappen();
          return e;
        });
      }
      addPage(t) {
        const e = this.controller_.view.element.ownerDocument,
          n = new ee(e, {
            itemProps: R.fromObject({ selected: !1, title: t.title }),
            props: R.fromObject({ selected: !1 }),
          });
        this.controller_.add(n, t.index);
        const r = this.pageApiMap_.get(n);
        if (!r) throw h.shouldNeverHappen();
        return r;
      }
      removePage(t) {
        this.controller_.remove(t);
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
      setUpPageApi_(t) {
        const e = this.rackApi_.apiSet_.find((e) => e.controller_ === t.contentController);
        if (!e) throw h.shouldNeverHappen();
        const n = new ne(t, e);
        this.pageApiMap_.set(t, n);
      }
      onPageAdd_(t) {
        this.setUpPageApi_(t.item);
      }
      onPageRemove_(t) {
        if (!this.pageApiMap_.get(t.item)) throw h.shouldNeverHappen();
        this.pageApiMap_.delete(t.item);
      }
    }
    const ie = v("tab");
    class oe {
      constructor(t, e) {
        (this.element = t.createElement("div")),
          this.element.classList.add(ie(), Bt()),
          e.viewProps.bindClassModifiers(this.element),
          b(e.empty, w(this.element, ie(void 0, "nop")));
        const n = t.createElement("div");
        n.classList.add(ie("i")), this.element.appendChild(n), (this.itemsElement = n);
        const r = e.contentsElement;
        r.classList.add(ie("c")), this.element.appendChild(r), (this.contentsElement = r);
      }
    }
    class se extends Rt {
      constructor(t, e) {
        const n = new Nt(t, { blade: e.blade, viewProps: e.viewProps }),
          r = P(!0);
        super({
          blade: e.blade,
          rackController: n,
          view: new oe(t, { contentsElement: n.view.element, empty: r, viewProps: e.viewProps }),
        }),
          (this.onPageAdd_ = this.onPageAdd_.bind(this)),
          (this.onPageRemove_ = this.onPageRemove_.bind(this)),
          (this.onPageSelectedChange_ = this.onPageSelectedChange_.bind(this)),
          (this.pageSet_ = new yt(() => null)),
          this.pageSet_.emitter.on("add", this.onPageAdd_),
          this.pageSet_.emitter.on("remove", this.onPageRemove_),
          (this.empty_ = r),
          this.applyPages_();
      }
      get pageSet() {
        return this.pageSet_;
      }
      add(t, e) {
        this.pageSet_.add(t, null != e ? e : this.pageSet_.items.length);
      }
      remove(t) {
        this.pageSet_.remove(this.pageSet_.items[t]);
      }
      applyPages_() {
        this.keepSelection_(), (this.empty_.rawValue = 0 === this.pageSet_.items.length);
      }
      onPageAdd_(t) {
        const e = t.item;
        Q(this.view.itemsElement, e.itemController.view.element, t.index),
          this.rackController.rack.add(e.contentController, t.index),
          e.props.value("selected").emitter.on("change", this.onPageSelectedChange_),
          this.applyPages_();
      }
      onPageRemove_(t) {
        const e = t.item;
        tt(e.itemController.view.element),
          this.rackController.rack.remove(e.contentController),
          e.props.value("selected").emitter.off("change", this.onPageSelectedChange_),
          this.applyPages_();
      }
      keepSelection_() {
        if (0 === this.pageSet_.items.length) return;
        const t = this.pageSet_.items.findIndex((t) => t.props.get("selected"));
        t < 0
          ? this.pageSet_.items.forEach((t, e) => {
              t.props.set("selected", 0 === e);
            })
          : this.pageSet_.items.forEach((e, n) => {
              e.props.set("selected", n === t);
            });
      }
      onPageSelectedChange_(t) {
        if (t.rawValue) {
          const e = this.pageSet_.items.findIndex((e) => e.props.value("selected") === t.sender);
          this.pageSet_.items.forEach((t, n) => {
            t.props.set("selected", n === e);
          });
        } else this.keepSelection_();
      }
    }
    const ae = {
      id: "tab",
      type: "blade",
      accept(t) {
        const e = U,
          n = F(t, {
            pages: e.required.array(e.required.object({ title: e.required.string })),
            view: e.required.constant("tab"),
          });
        return n && 0 !== n.pages.length ? { params: n } : null;
      },
      controller(t) {
        const e = new se(t.document, { blade: t.blade, viewProps: t.viewProps });
        return (
          t.params.pages.forEach((n) => {
            const r = new ee(t.document, {
              itemProps: R.fromObject({ selected: !1, title: n.title }),
              props: R.fromObject({ selected: !1 }),
            });
            e.add(r);
          }),
          e
        );
      },
      api(t) {
        return t.controller instanceof se ? new re(t.controller, t.pool) : null;
      },
    };
    function le(t, e) {
      const n = t.accept(e.params);
      if (!n) return null;
      const r = U.optional.boolean(e.params.disabled).value,
        i = U.optional.boolean(e.params.hidden).value;
      return t.controller({
        blade: ct(),
        document: e.document,
        params: a(Object.assign(Object.assign({}, n.params), { disabled: r, hidden: i })),
        viewProps: Zt.create({ disabled: r, hidden: i }),
      });
    }
    class ue {
      constructor() {
        (this.disabled = !1), (this.emitter = new f());
      }
      dispose() {}
      tick() {
        this.disabled || this.emitter.emit("tick", { sender: this });
      }
    }
    class ce {
      constructor(t, e) {
        (this.disabled_ = !1),
          (this.timerId_ = null),
          (this.onTick_ = this.onTick_.bind(this)),
          (this.doc_ = t),
          (this.emitter = new f()),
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
    class he {
      constructor(t) {
        this.constraints = t;
      }
      constrain(t) {
        return this.constraints.reduce((t, e) => e.constrain(t), t);
      }
    }
    function de(t, e) {
      if (t instanceof e) return t;
      if (t instanceof he) {
        const n = t.constraints.reduce((t, n) => t || (n instanceof e ? n : null), null);
        if (n) return n;
      }
      return null;
    }
    class pe {
      constructor(t) {
        this.options = t;
      }
      constrain(t) {
        const e = this.options;
        return 0 === e.length || e.filter((e) => e.value === t).length > 0 ? t : e[0].value;
      }
    }
    class fe {
      constructor(t) {
        (this.maxValue = t.max), (this.minValue = t.min);
      }
      constrain(t) {
        let e = t;
        return (
          l(this.minValue) || (e = Math.max(e, this.minValue)),
          l(this.maxValue) || (e = Math.min(e, this.maxValue)),
          e
        );
      }
    }
    class me {
      constructor(t) {
        this.step = t;
      }
      constrain(t) {
        return (t < 0 ? -Math.round(-t / this.step) : Math.round(t / this.step)) * this.step;
      }
    }
    const ve = v("lst");
    class ge {
      constructor(t, e) {
        (this.onValueChange_ = this.onValueChange_.bind(this)),
          (this.props_ = e.props),
          (this.element = t.createElement("div")),
          this.element.classList.add(ve()),
          e.viewProps.bindClassModifiers(this.element);
        const n = t.createElement("select");
        n.classList.add(ve("s")),
          y(this.props_, "options", (e) => {
            et(n),
              e.forEach((e, r) => {
                const i = t.createElement("option");
                (i.dataset.index = String(r)),
                  (i.textContent = e.text),
                  (i.value = String(e.value)),
                  n.appendChild(i);
              });
          }),
          e.viewProps.bindDisabled(n),
          this.element.appendChild(n),
          (this.selectElement = n);
        const r = t.createElement("div");
        r.classList.add(ve("m")),
          r.appendChild(J(t, "dropdown")),
          this.element.appendChild(r),
          e.value.emitter.on("change", this.onValueChange_),
          (this.value_ = e.value),
          this.update_();
      }
      update_() {
        this.selectElement.value = String(this.value_.rawValue);
      }
      onValueChange_() {
        this.update_();
      }
    }
    class _e {
      constructor(t, e) {
        (this.onSelectChange_ = this.onSelectChange_.bind(this)),
          (this.props = e.props),
          (this.value = e.value),
          (this.viewProps = e.viewProps),
          (this.view = new ge(t, {
            props: this.props,
            value: this.value,
            viewProps: this.viewProps,
          })),
          this.view.selectElement.addEventListener("change", this.onSelectChange_);
      }
      onSelectChange_(t) {
        const e = a(t.currentTarget).selectedOptions.item(0);
        if (!e) return;
        const n = Number(e.dataset.index);
        this.value.rawValue = this.props.get("options")[n].value;
      }
    }
    const be = v("pop");
    class ye {
      constructor(t, e) {
        (this.element = t.createElement("div")),
          this.element.classList.add(be()),
          e.viewProps.bindClassModifiers(this.element),
          b(e.shows, w(this.element, be(void 0, "v")));
      }
    }
    class xe {
      constructor(t, e) {
        (this.shows = P(!1)),
          (this.viewProps = e.viewProps),
          (this.view = new ye(t, { shows: this.shows, viewProps: this.viewProps }));
      }
    }
    const we = v("txt");
    class Se {
      constructor(t, e) {
        (this.onChange_ = this.onChange_.bind(this)),
          (this.element = t.createElement("div")),
          this.element.classList.add(we()),
          e.viewProps.bindClassModifiers(this.element),
          (this.props_ = e.props),
          this.props_.emitter.on("change", this.onChange_);
        const n = t.createElement("input");
        n.classList.add(we("i")),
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
    class Me {
      constructor(t, e) {
        (this.onInputChange_ = this.onInputChange_.bind(this)),
          (this.parser_ = e.parser),
          (this.props = e.props),
          (this.value = e.value),
          (this.viewProps = e.viewProps),
          (this.view = new Se(t, { props: e.props, value: this.value, viewProps: this.viewProps })),
          this.view.inputElement.addEventListener("change", this.onInputChange_);
      }
      onInputChange_(t) {
        const e = a(t.currentTarget).value,
          n = this.parser_(e);
        l(n) || (this.value.rawValue = n), this.view.refresh();
      }
    }
    function Te(t) {
      return String(t);
    }
    function Ee(t) {
      return "false" !== t && !!t;
    }
    function Ae(t) {
      return Te(t);
    }
    class Ce {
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
    const Pe = {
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
    class Re {
      constructor(t, e, n) {
        (this.left = e), (this.operator = t), (this.right = n);
      }
      evaluate() {
        const t = Pe[this.operator];
        if (!t) throw new Error(`unexpected binary operator: '${this.operator}`);
        return t(this.left.evaluate(), this.right.evaluate());
      }
      toString() {
        return ["b(", this.left.toString(), this.operator, this.right.toString(), ")"].join(" ");
      }
    }
    const Le = { "+": (t) => t, "-": (t) => -t, "~": (t) => ~t };
    class ke {
      constructor(t, e) {
        (this.operator = t), (this.expression = e);
      }
      evaluate() {
        const t = Le[this.operator];
        if (!t) throw new Error(`unexpected unary operator: '${this.operator}`);
        return t(this.expression.evaluate());
      }
      toString() {
        return ["u(", this.operator, this.expression.toString(), ")"].join(" ");
      }
    }
    function Oe(t) {
      return (e, n) => {
        for (let r = 0; r < t.length; r++) {
          const i = t[r](e, n);
          if ("" !== i) return i;
        }
        return "";
      };
    }
    function De(t, e) {
      var n;
      const r = t.substr(e).match(/^\s+/);
      return null !== (n = r && r[0]) && void 0 !== n ? n : "";
    }
    function Ie(t, e) {
      const n = t.substr(e, 1);
      return n.match(/^[1-9]$/) ? n : "";
    }
    function Ue(t, e) {
      var n;
      const r = t.substr(e).match(/^[0-9]+/);
      return null !== (n = r && r[0]) && void 0 !== n ? n : "";
    }
    function Fe(t, e) {
      const n = Ue(t, e);
      if ("" !== n) return n;
      const r = t.substr(e, 1);
      if ("-" !== r && "+" !== r) return "";
      const i = Ue(t, (e += 1));
      return "" === i ? "" : r + i;
    }
    function Ne(t, e) {
      const n = t.substr(e, 1);
      if (((e += 1), "e" !== n.toLowerCase())) return "";
      const r = Fe(t, e);
      return "" === r ? "" : n + r;
    }
    function Be(t, e) {
      const n = t.substr(e, 1);
      if ("0" === n) return n;
      const r = Ie(t, e);
      return (e += r.length), "" === r ? "" : r + Ue(t, e);
    }
    function Ve(t, e) {
      const n = Be(t, e);
      if (((e += n.length), "" === n)) return "";
      const r = t.substr(e, 1);
      if (((e += r.length), "." !== r)) return "";
      const i = Ue(t, e);
      return n + r + i + Ne(t, (e += i.length));
    }
    function ze(t, e) {
      const n = t.substr(e, 1);
      if (((e += n.length), "." !== n)) return "";
      const r = Ue(t, e);
      return (e += r.length), "" === r ? "" : n + r + Ne(t, e);
    }
    function Ge(t, e) {
      const n = Be(t, e);
      return (e += n.length), "" === n ? "" : n + Ne(t, e);
    }
    const He = Oe([Ve, ze, Ge]);
    function je(t, e) {
      var n;
      const r = t.substr(e).match(/^[01]+/);
      return null !== (n = r && r[0]) && void 0 !== n ? n : "";
    }
    function We(t, e) {
      const n = t.substr(e, 2);
      if (((e += n.length), "0b" !== n.toLowerCase())) return "";
      const r = je(t, e);
      return "" === r ? "" : n + r;
    }
    function Ke(t, e) {
      var n;
      const r = t.substr(e).match(/^[0-7]+/);
      return null !== (n = r && r[0]) && void 0 !== n ? n : "";
    }
    function qe(t, e) {
      const n = t.substr(e, 2);
      if (((e += n.length), "0o" !== n.toLowerCase())) return "";
      const r = Ke(t, e);
      return "" === r ? "" : n + r;
    }
    function Xe(t, e) {
      var n;
      const r = t.substr(e).match(/^[0-9a-f]+/i);
      return null !== (n = r && r[0]) && void 0 !== n ? n : "";
    }
    function Ye(t, e) {
      const n = t.substr(e, 2);
      if (((e += n.length), "0x" !== n.toLowerCase())) return "";
      const r = Xe(t, e);
      return "" === r ? "" : n + r;
    }
    const $e = Oe([We, qe, Ye]),
      Ze = Oe([$e, He]);
    function Je(t, e) {
      const n = Ze(t, e);
      return (e += n.length), "" === n ? null : { evaluable: new Ce(n), cursor: e };
    }
    function Qe(t, e) {
      const n = t.substr(e, 1);
      if (((e += n.length), "(" !== n)) return null;
      const r = sn(t, e);
      if (!r) return null;
      (e = r.cursor), (e += De(t, e).length);
      const i = t.substr(e, 1);
      return (e += i.length), ")" !== i ? null : { evaluable: r.evaluable, cursor: e };
    }
    function tn(t, e) {
      return Je(t, e) || Qe(t, e);
    }
    function en(t, e) {
      const n = tn(t, e);
      if (n) return n;
      const r = t.substr(e, 1);
      if (((e += r.length), "+" !== r && "-" !== r && "~" !== r)) return null;
      const i = en(t, e);
      return i ? { cursor: (e = i.cursor), evaluable: new ke(r, i.evaluable) } : null;
    }
    function nn(t, e, n) {
      n += De(e, n).length;
      const r = t.filter((t) => e.startsWith(t, n))[0];
      return r ? ((n += r.length), { cursor: (n += De(e, n).length), operator: r }) : null;
    }
    function rn(t, e) {
      return (n, r) => {
        const i = t(n, r);
        if (!i) return null;
        r = i.cursor;
        let o = i.evaluable;
        for (;;) {
          const i = nn(e, n, r);
          if (!i) break;
          r = i.cursor;
          const s = t(n, r);
          if (!s) return null;
          (r = s.cursor), (o = new Re(i.operator, o, s.evaluable));
        }
        return o ? { cursor: r, evaluable: o } : null;
      };
    }
    const on = [
      ["**"],
      ["*", "/", "%"],
      ["+", "-"],
      ["<<", ">>>", ">>"],
      ["&"],
      ["^"],
      ["|"],
    ].reduce((t, e) => rn(t, e), en);
    function sn(t, e) {
      return (e += De(t, e).length), on(t, e);
    }
    function an(t) {
      const e = sn(t, 0);
      return e ? (e.cursor + De(t, e.cursor).length !== t.length ? null : e.evaluable) : null;
    }
    function ln(t) {
      var e;
      const n = an(t);
      return null !== (e = null == n ? void 0 : n.evaluate()) && void 0 !== e ? e : null;
    }
    function un(t) {
      if ("number" == typeof t) return t;
      if ("string" == typeof t) {
        const e = ln(t);
        if (!l(e)) return e;
      }
      return 0;
    }
    function cn(t) {
      return String(t);
    }
    function hn(t) {
      return (e) => e.toFixed(Math.max(Math.min(t, 20), 0));
    }
    const dn = hn(0);
    function pn(t) {
      return dn(t) + "%";
    }
    function fn(t) {
      return String(t);
    }
    function mn(t) {
      return t;
    }
    function vn(t, e) {
      for (; t.length < e; ) t.push(void 0);
    }
    function gn(t) {
      const e = [];
      return vn(e, t), P(e);
    }
    function _n(t) {
      const e = t.indexOf(void 0);
      return a(e < 0 ? t : t.slice(0, e));
    }
    function bn(t, e) {
      const n = [..._n(t), e];
      return n.length > t.length ? n.splice(0, n.length - t.length) : vn(n, t.length), n;
    }
    function yn({ primary: t, secondary: e, forward: n, backward: r }) {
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
    function xn(t, e) {
      const n = t * (e.altKey ? 0.1 : 1) * (e.shiftKey ? 10 : 1);
      return e.upKey ? +n : e.downKey ? -n : 0;
    }
    function wn(t) {
      return {
        altKey: t.altKey,
        downKey: "ArrowDown" === t.key,
        shiftKey: t.shiftKey,
        upKey: "ArrowUp" === t.key,
      };
    }
    function Sn(t) {
      return {
        altKey: t.altKey,
        downKey: "ArrowLeft" === t.key,
        shiftKey: t.shiftKey,
        upKey: "ArrowRight" === t.key,
      };
    }
    function Mn(t) {
      return "ArrowUp" === t || "ArrowDown" === t;
    }
    function Tn(t) {
      return Mn(t) || "ArrowLeft" === t || "ArrowRight" === t;
    }
    function En(t, e) {
      const n = e.ownerDocument.defaultView,
        r = e.getBoundingClientRect();
      return {
        x: t.pageX - (((n && n.scrollX) || 0) + r.left),
        y: t.pageY - (((n && n.scrollY) || 0) + r.top),
      };
    }
    class An {
      constructor(t) {
        (this.lastTouch_ = null),
          (this.onDocumentMouseMove_ = this.onDocumentMouseMove_.bind(this)),
          (this.onDocumentMouseUp_ = this.onDocumentMouseUp_.bind(this)),
          (this.onMouseDown_ = this.onMouseDown_.bind(this)),
          (this.onTouchEnd_ = this.onTouchEnd_.bind(this)),
          (this.onTouchMove_ = this.onTouchMove_.bind(this)),
          (this.onTouchStart_ = this.onTouchStart_.bind(this)),
          (this.elem_ = t),
          (this.emitter = new f()),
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
            data: this.computePosition_(En(t, this.elem_)),
            sender: this,
            shiftKey: t.shiftKey,
          });
      }
      onDocumentMouseMove_(t) {
        this.emitter.emit("move", {
          altKey: t.altKey,
          data: this.computePosition_(En(t, this.elem_)),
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
            data: this.computePosition_(En(t, this.elem_)),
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
    function Cn(t, e, n, r, i) {
      return r + ((t - e) / (n - e)) * (i - r);
    }
    function Pn(t) {
      return String(t.toFixed(10)).split(".")[1].replace(/0+$/, "").length;
    }
    function Rn(t, e, n) {
      return Math.min(Math.max(t, e), n);
    }
    function Ln(t, e) {
      return ((t % e) + e) % e;
    }
    const kn = v("txt");
    class On {
      constructor(t, e) {
        (this.onChange_ = this.onChange_.bind(this)),
          (this.props_ = e.props),
          this.props_.emitter.on("change", this.onChange_),
          (this.element = t.createElement("div")),
          this.element.classList.add(kn(), kn(void 0, "num")),
          e.arrayPosition && this.element.classList.add(kn(void 0, e.arrayPosition)),
          e.viewProps.bindClassModifiers(this.element);
        const n = t.createElement("input");
        n.classList.add(kn("i")),
          (n.type = "text"),
          e.viewProps.bindDisabled(n),
          this.element.appendChild(n),
          (this.inputElement = n),
          (this.onDraggingChange_ = this.onDraggingChange_.bind(this)),
          (this.dragging_ = e.dragging),
          this.dragging_.emitter.on("change", this.onDraggingChange_),
          this.element.classList.add(kn()),
          this.inputElement.classList.add(kn("i"));
        const r = t.createElement("div");
        r.classList.add(kn("k")), this.element.appendChild(r), (this.knobElement = r);
        const i = t.createElementNS(H, "svg");
        i.classList.add(kn("g")), this.knobElement.appendChild(i);
        const o = t.createElementNS(H, "path");
        o.classList.add(kn("gb")), i.appendChild(o), (this.guideBodyElem_ = o);
        const s = t.createElementNS(H, "path");
        s.classList.add(kn("gh")), i.appendChild(s), (this.guideHeadElem_ = s);
        const a = t.createElement("div");
        a.classList.add(v("tt")()),
          this.knobElement.appendChild(a),
          (this.tooltipElem_ = a),
          e.value.emitter.on("change", this.onChange_),
          (this.value = e.value),
          this.refresh();
      }
      onDraggingChange_(t) {
        if (null === t.rawValue) return void this.element.classList.remove(kn(void 0, "drg"));
        this.element.classList.add(kn(void 0, "drg"));
        const e = t.rawValue / this.props_.get("draggingScale"),
          n = e + (e > 0 ? -1 : e < 0 ? 1 : 0),
          r = Rn(-n, -4, 4);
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
    class Dn {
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
          (this.dragging_ = P(null)),
          (this.view = new On(t, {
            arrayPosition: e.arrayPosition,
            dragging: this.dragging_,
            props: this.props,
            value: this.value,
            viewProps: this.viewProps,
          })),
          this.view.inputElement.addEventListener("change", this.onInputChange_),
          this.view.inputElement.addEventListener("keydown", this.onInputKeyDown_),
          this.view.inputElement.addEventListener("keyup", this.onInputKeyUp_);
        const n = new An(this.view.knobElement);
        n.emitter.on("down", this.onPointerDown_),
          n.emitter.on("move", this.onPointerMove_),
          n.emitter.on("up", this.onPointerUp_);
      }
      onInputChange_(t) {
        const e = a(t.currentTarget).value,
          n = this.parser_(e);
        l(n) || (this.value.rawValue = n), this.view.refresh();
      }
      onInputKeyDown_(t) {
        const e = xn(this.baseStep_, wn(t));
        0 !== e && this.value.setRawValue(this.value.rawValue + e, { forceEmit: !1, last: !1 });
      }
      onInputKeyUp_(t) {
        0 !== xn(this.baseStep_, wn(t)) &&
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
    const In = v("sld");
    class Un {
      constructor(t, e) {
        (this.onChange_ = this.onChange_.bind(this)),
          (this.props_ = e.props),
          this.props_.emitter.on("change", this.onChange_),
          (this.element = t.createElement("div")),
          this.element.classList.add(In()),
          e.viewProps.bindClassModifiers(this.element);
        const n = t.createElement("div");
        n.classList.add(In("t")),
          e.viewProps.bindTabIndex(n),
          this.element.appendChild(n),
          (this.trackElement = n);
        const r = t.createElement("div");
        r.classList.add(In("k")),
          this.trackElement.appendChild(r),
          (this.knobElement = r),
          e.value.emitter.on("change", this.onChange_),
          (this.value = e.value),
          this.update_();
      }
      update_() {
        const t = Rn(
          Cn(this.value.rawValue, this.props_.get("minValue"), this.props_.get("maxValue"), 0, 100),
          0,
          100,
        );
        this.knobElement.style.width = `${t}%`;
      }
      onChange_() {
        this.update_();
      }
    }
    class Fn {
      constructor(t, e) {
        (this.onKeyDown_ = this.onKeyDown_.bind(this)),
          (this.onKeyUp_ = this.onKeyUp_.bind(this)),
          (this.onPointerDownOrMove_ = this.onPointerDownOrMove_.bind(this)),
          (this.onPointerUp_ = this.onPointerUp_.bind(this)),
          (this.baseStep_ = e.baseStep),
          (this.value = e.value),
          (this.viewProps = e.viewProps),
          (this.props = e.props),
          (this.view = new Un(t, {
            props: this.props,
            value: this.value,
            viewProps: this.viewProps,
          })),
          (this.ptHandler_ = new An(this.view.trackElement)),
          this.ptHandler_.emitter.on("down", this.onPointerDownOrMove_),
          this.ptHandler_.emitter.on("move", this.onPointerDownOrMove_),
          this.ptHandler_.emitter.on("up", this.onPointerUp_),
          this.view.trackElement.addEventListener("keydown", this.onKeyDown_),
          this.view.trackElement.addEventListener("keyup", this.onKeyUp_);
      }
      handlePointerEvent_(t, e) {
        t.point &&
          this.value.setRawValue(
            Cn(
              Rn(t.point.x, 0, t.bounds.width),
              0,
              t.bounds.width,
              this.props.get("minValue"),
              this.props.get("maxValue"),
            ),
            e,
          );
      }
      onPointerDownOrMove_(t) {
        this.handlePointerEvent_(t.data, { forceEmit: !1, last: !1 });
      }
      onPointerUp_(t) {
        this.handlePointerEvent_(t.data, { forceEmit: !0, last: !0 });
      }
      onKeyDown_(t) {
        const e = xn(this.baseStep_, Sn(t));
        0 !== e && this.value.setRawValue(this.value.rawValue + e, { forceEmit: !1, last: !1 });
      }
      onKeyUp_(t) {
        0 !== xn(this.baseStep_, Sn(t)) &&
          this.value.setRawValue(this.value.rawValue, { forceEmit: !0, last: !0 });
      }
    }
    const Nn = v("sldtxt");
    class Bn {
      constructor(t, e) {
        (this.element = t.createElement("div")), this.element.classList.add(Nn());
        const n = t.createElement("div");
        n.classList.add(Nn("s")),
          (this.sliderView_ = e.sliderView),
          n.appendChild(this.sliderView_.element),
          this.element.appendChild(n);
        const r = t.createElement("div");
        r.classList.add(Nn("t")),
          (this.textView_ = e.textView),
          r.appendChild(this.textView_.element),
          this.element.appendChild(r);
      }
    }
    class Vn {
      constructor(t, e) {
        (this.value = e.value),
          (this.viewProps = e.viewProps),
          (this.sliderC_ = new Fn(t, {
            baseStep: e.baseStep,
            props: e.sliderProps,
            value: e.value,
            viewProps: this.viewProps,
          })),
          (this.textC_ = new Dn(t, {
            baseStep: e.baseStep,
            parser: e.parser,
            props: e.textProps,
            value: e.value,
            viewProps: e.viewProps,
          })),
          (this.view = new Bn(t, { sliderView: this.sliderC_.view, textView: this.textC_.view }));
      }
      get sliderController() {
        return this.sliderC_;
      }
      get textController() {
        return this.textC_;
      }
    }
    function zn(t, e) {
      t.write(e);
    }
    function Gn(t) {
      const e = U;
      return Array.isArray(t)
        ? e.required.array(e.required.object({ text: e.required.string, value: e.required.raw }))(t)
            .value
        : "object" == typeof t
          ? e.required.raw(t).value
          : void 0;
    }
    function Hn(t) {
      if ("inline" === t || "popup" === t) return t;
    }
    function jn(t) {
      const e = U;
      return e.required.object({
        max: e.optional.number,
        min: e.optional.number,
        step: e.optional.number,
      })(t).value;
    }
    function Wn(t) {
      if (Array.isArray(t)) return t;
      const e = [];
      return (
        Object.keys(t).forEach((n) => {
          e.push({ text: n, value: t[n] });
        }),
        e
      );
    }
    function Kn(t) {
      return l(t) ? null : new pe(Wn(a(t)));
    }
    function qn(t) {
      const e = t ? de(t, pe) : null;
      return e ? e.options : null;
    }
    function Xn(t) {
      const e = t ? de(t, me) : null;
      return e ? e.step : null;
    }
    function Yn(t, e) {
      const n = t && de(t, me);
      return n ? Pn(n.step) : Math.max(Pn(e), 2);
    }
    function $n(t) {
      const e = Xn(t);
      return null != e ? e : 1;
    }
    function Zn(t, e) {
      var n;
      const r = t && de(t, me),
        i = Math.abs(null !== (n = null == r ? void 0 : r.step) && void 0 !== n ? n : e);
      return 0 === i ? 0.1 : Math.pow(10, Math.floor(Math.log10(i)) - 1);
    }
    const Jn = v("ckb");
    class Qn {
      constructor(t, e) {
        (this.onValueChange_ = this.onValueChange_.bind(this)),
          (this.element = t.createElement("div")),
          this.element.classList.add(Jn()),
          e.viewProps.bindClassModifiers(this.element);
        const n = t.createElement("label");
        n.classList.add(Jn("l")), this.element.appendChild(n);
        const r = t.createElement("input");
        r.classList.add(Jn("i")),
          (r.type = "checkbox"),
          n.appendChild(r),
          (this.inputElement = r),
          e.viewProps.bindDisabled(this.inputElement);
        const i = t.createElement("div");
        i.classList.add(Jn("w")), n.appendChild(i);
        const o = J(t, "check");
        i.appendChild(o),
          e.value.emitter.on("change", this.onValueChange_),
          (this.value = e.value),
          this.update_();
      }
      update_() {
        this.inputElement.checked = this.value.rawValue;
      }
      onValueChange_() {
        this.update_();
      }
    }
    class tr {
      constructor(t, e) {
        (this.onInputChange_ = this.onInputChange_.bind(this)),
          (this.value = e.value),
          (this.viewProps = e.viewProps),
          (this.view = new Qn(t, { value: this.value, viewProps: this.viewProps })),
          this.view.inputElement.addEventListener("change", this.onInputChange_);
      }
      onInputChange_(t) {
        const e = a(t.currentTarget);
        this.value.rawValue = e.checked;
      }
    }
    function er(t) {
      const e = [],
        n = Kn(t.options);
      return n && e.push(n), new he(e);
    }
    const nr = {
        id: "input-bool",
        type: "input",
        accept: (t, e) => {
          if ("boolean" != typeof t) return null;
          const n = F(e, { options: U.optional.custom(Gn) });
          return n ? { initialValue: t, params: n } : null;
        },
        binding: { reader: (t) => Ee, constraint: (t) => er(t.params), writer: (t) => zn },
        controller: (t) => {
          var e;
          const n = t.document,
            r = t.value,
            i = t.constraint;
          return i && de(i, pe)
            ? new _e(n, {
                props: R.fromObject({ options: null !== (e = qn(i)) && void 0 !== e ? e : [] }),
                value: r,
                viewProps: t.viewProps,
              })
            : new tr(n, { value: r, viewProps: t.viewProps });
        },
      },
      rr = v("col");
    class ir {
      constructor(t, e) {
        (this.element = t.createElement("div")),
          this.element.classList.add(rr()),
          e.foldable.bindExpandedClass(this.element, rr(void 0, "expanded")),
          y(e.foldable, "completed", w(this.element, rr(void 0, "cpl")));
        const n = t.createElement("div");
        n.classList.add(rr("h")), this.element.appendChild(n);
        const r = t.createElement("div");
        r.classList.add(rr("s")), n.appendChild(r), (this.swatchElement = r);
        const i = t.createElement("div");
        if (
          (i.classList.add(rr("t")),
          n.appendChild(i),
          (this.textElement = i),
          "inline" === e.pickerLayout)
        ) {
          const e = t.createElement("div");
          e.classList.add(rr("p")), this.element.appendChild(e), (this.pickerElement = e);
        } else this.pickerElement = null;
      }
    }
    function or(t, e, n) {
      const r = Rn(t / 255, 0, 1),
        i = Rn(e / 255, 0, 1),
        o = Rn(n / 255, 0, 1),
        s = Math.max(r, i, o),
        a = Math.min(r, i, o),
        l = s - a;
      let u = 0,
        c = 0;
      const h = (a + s) / 2;
      return (
        0 !== l &&
          ((c = l / (1 - Math.abs(s + a - 1))),
          (u = r === s ? (i - o) / l : i === s ? 2 + (o - r) / l : 4 + (r - i) / l),
          (u = u / 6 + (u < 0 ? 1 : 0))),
        [360 * u, 100 * c, 100 * h]
      );
    }
    function sr(t, e, n) {
      const r = ((t % 360) + 360) % 360,
        i = Rn(e / 100, 0, 1),
        o = Rn(n / 100, 0, 1),
        s = (1 - Math.abs(2 * o - 1)) * i,
        a = s * (1 - Math.abs(((r / 60) % 2) - 1)),
        l = o - s / 2;
      let u, c, h;
      return (
        ([u, c, h] =
          r >= 0 && r < 60
            ? [s, a, 0]
            : r >= 60 && r < 120
              ? [a, s, 0]
              : r >= 120 && r < 180
                ? [0, s, a]
                : r >= 180 && r < 240
                  ? [0, a, s]
                  : r >= 240 && r < 300
                    ? [a, 0, s]
                    : [s, 0, a]),
        [255 * (u + l), 255 * (c + l), 255 * (h + l)]
      );
    }
    function ar(t, e, n) {
      const r = Rn(t / 255, 0, 1),
        i = Rn(e / 255, 0, 1),
        o = Rn(n / 255, 0, 1),
        s = Math.max(r, i, o),
        a = s - Math.min(r, i, o);
      let l;
      return (
        (l =
          0 === a
            ? 0
            : s === r
              ? (((((i - o) / a) % 6) + 6) % 6) * 60
              : s === i
                ? 60 * ((o - r) / a + 2)
                : 60 * ((r - i) / a + 4)),
        [l, 100 * (0 === s ? 0 : a / s), 100 * s]
      );
    }
    function lr(t, e, n) {
      const r = Ln(t, 360),
        i = Rn(e / 100, 0, 1),
        o = Rn(n / 100, 0, 1),
        s = o * i,
        a = s * (1 - Math.abs(((r / 60) % 2) - 1)),
        l = o - s;
      let u, c, h;
      return (
        ([u, c, h] =
          r >= 0 && r < 60
            ? [s, a, 0]
            : r >= 60 && r < 120
              ? [a, s, 0]
              : r >= 120 && r < 180
                ? [0, s, a]
                : r >= 180 && r < 240
                  ? [0, a, s]
                  : r >= 240 && r < 300
                    ? [a, 0, s]
                    : [s, 0, a]),
        [255 * (u + l), 255 * (c + l), 255 * (h + l)]
      );
    }
    function ur(t, e, n) {
      const r = n + (e * (100 - Math.abs(2 * n - 100))) / 200;
      return [
        t,
        0 !== r ? (e * (100 - Math.abs(2 * n - 100))) / r : 0,
        n + (e * (100 - Math.abs(2 * n - 100))) / 200,
      ];
    }
    function cr(t, e, n) {
      const r = 100 - Math.abs((n * (200 - e)) / 100 - 100);
      return [t, 0 !== r ? (e * n) / r : 0, (n * (200 - e)) / 200];
    }
    function hr(t) {
      return [t[0], t[1], t[2]];
    }
    function dr(t, e) {
      return [t[0], t[1], t[2], e];
    }
    const pr = {
      hsl: { hsl: (t, e, n) => [t, e, n], hsv: ur, rgb: sr },
      hsv: { hsl: cr, hsv: (t, e, n) => [t, e, n], rgb: lr },
      rgb: { hsl: or, hsv: ar, rgb: (t, e, n) => [t, e, n] },
    };
    function fr(t, e, n) {
      return pr[e][n](...t);
    }
    const mr = {
      hsl: (t) => {
        var e;
        return [
          Ln(t[0], 360),
          Rn(t[1], 0, 100),
          Rn(t[2], 0, 100),
          Rn(null !== (e = t[3]) && void 0 !== e ? e : 1, 0, 1),
        ];
      },
      hsv: (t) => {
        var e;
        return [
          Ln(t[0], 360),
          Rn(t[1], 0, 100),
          Rn(t[2], 0, 100),
          Rn(null !== (e = t[3]) && void 0 !== e ? e : 1, 0, 1),
        ];
      },
      rgb: (t) => {
        var e;
        return [
          Rn(t[0], 0, 255),
          Rn(t[1], 0, 255),
          Rn(t[2], 0, 255),
          Rn(null !== (e = t[3]) && void 0 !== e ? e : 1, 0, 1),
        ];
      },
    };
    function vr(t, e) {
      return "object" == typeof t && !l(t) && e in t && "number" == typeof t[e];
    }
    class gr {
      constructor(t, e) {
        (this.mode_ = e), (this.comps_ = mr[e](t));
      }
      static black() {
        return new gr([0, 0, 0], "rgb");
      }
      static fromObject(t) {
        const e = "a" in t ? [t.r, t.g, t.b, t.a] : [t.r, t.g, t.b];
        return new gr(e, "rgb");
      }
      static toRgbaObject(t) {
        return t.toRgbaObject();
      }
      static isRgbColorObject(t) {
        return vr(t, "r") && vr(t, "g") && vr(t, "b");
      }
      static isRgbaColorObject(t) {
        return this.isRgbColorObject(t) && vr(t, "a");
      }
      static isColorObject(t) {
        return this.isRgbColorObject(t);
      }
      static equals(t, e) {
        if (t.mode_ !== e.mode_) return !1;
        const n = t.comps_,
          r = e.comps_;
        for (let t = 0; t < n.length; t++) if (n[t] !== r[t]) return !1;
        return !0;
      }
      get mode() {
        return this.mode_;
      }
      getComponents(t) {
        return dr(fr(hr(this.comps_), this.mode_, t || this.mode_), this.comps_[3]);
      }
      toRgbaObject() {
        const t = this.getComponents("rgb");
        return { r: t[0], g: t[1], b: t[2], a: t[3] };
      }
    }
    const _r = v("colp");
    class br {
      constructor(t, e) {
        (this.alphaViews_ = null),
          (this.element = t.createElement("div")),
          this.element.classList.add(_r());
        const n = t.createElement("div");
        n.classList.add(_r("hsv"));
        const r = t.createElement("div");
        r.classList.add(_r("sv")),
          (this.svPaletteView_ = e.svPaletteView),
          r.appendChild(this.svPaletteView_.element),
          n.appendChild(r);
        const i = t.createElement("div");
        i.classList.add(_r("h")),
          (this.hPaletteView_ = e.hPaletteView),
          i.appendChild(this.hPaletteView_.element),
          n.appendChild(i),
          this.element.appendChild(n);
        const o = t.createElement("div");
        if (
          (o.classList.add(_r("rgb")),
          (this.textView_ = e.textView),
          o.appendChild(this.textView_.element),
          this.element.appendChild(o),
          e.alphaViews)
        ) {
          this.alphaViews_ = { palette: e.alphaViews.palette, text: e.alphaViews.text };
          const n = t.createElement("div");
          n.classList.add(_r("a"));
          const r = t.createElement("div");
          r.classList.add(_r("ap")),
            r.appendChild(this.alphaViews_.palette.element),
            n.appendChild(r);
          const i = t.createElement("div");
          i.classList.add(_r("at")),
            i.appendChild(this.alphaViews_.text.element),
            n.appendChild(i),
            this.element.appendChild(n);
        }
      }
      get allFocusableElements() {
        const t = [
          this.svPaletteView_.element,
          this.hPaletteView_.element,
          this.textView_.modeSelectElement,
          ...this.textView_.textViews.map((t) => t.inputElement),
        ];
        return (
          this.alphaViews_ &&
            t.push(this.alphaViews_.palette.element, this.alphaViews_.text.inputElement),
          t
        );
      }
    }
    function yr(t) {
      const e = U;
      return F(t, {
        alpha: e.optional.boolean,
        expanded: e.optional.boolean,
        picker: e.optional.custom(Hn),
      });
    }
    function xr(t) {
      return t ? 0.1 : 1;
    }
    function wr(t, e) {
      const n = t.match(/^(.+)%$/);
      return n ? Math.min(0.01 * parseFloat(n[1]) * e, e) : Math.min(parseFloat(t), e);
    }
    const Sr = {
      deg: (t) => t,
      grad: (t) => (360 * t) / 400,
      rad: (t) => (360 * t) / (2 * Math.PI),
      turn: (t) => 360 * t,
    };
    function Mr(t) {
      const e = t.match(/^([0-9.]+?)(deg|grad|rad|turn)$/);
      if (!e) return parseFloat(t);
      const n = parseFloat(e[1]),
        r = e[2];
      return Sr[r](n);
    }
    const Tr = {
      "func.rgb": (t) => {
        const e = t.match(
          /^rgb\(\s*([0-9A-Fa-f.]+%?)\s*,\s*([0-9A-Fa-f.]+%?)\s*,\s*([0-9A-Fa-f.]+%?)\s*\)$/,
        );
        if (!e) return null;
        const n = [wr(e[1], 255), wr(e[2], 255), wr(e[3], 255)];
        return isNaN(n[0]) || isNaN(n[1]) || isNaN(n[2]) ? null : new gr(n, "rgb");
      },
      "func.rgba": (t) => {
        const e = t.match(
          /^rgba\(\s*([0-9A-Fa-f.]+%?)\s*,\s*([0-9A-Fa-f.]+%?)\s*,\s*([0-9A-Fa-f.]+%?)\s*,\s*([0-9A-Fa-f.]+%?)\s*\)$/,
        );
        if (!e) return null;
        const n = [wr(e[1], 255), wr(e[2], 255), wr(e[3], 255), wr(e[4], 1)];
        return isNaN(n[0]) || isNaN(n[1]) || isNaN(n[2]) || isNaN(n[3]) ? null : new gr(n, "rgb");
      },
      "func.hsl": (t) => {
        const e = t.match(
          /^hsl\(\s*([0-9A-Fa-f.]+(?:deg|grad|rad|turn)?)\s*,\s*([0-9A-Fa-f.]+%?)\s*,\s*([0-9A-Fa-f.]+%?)\s*\)$/,
        );
        if (!e) return null;
        const n = [Mr(e[1]), wr(e[2], 100), wr(e[3], 100)];
        return isNaN(n[0]) || isNaN(n[1]) || isNaN(n[2]) ? null : new gr(n, "hsl");
      },
      "func.hsla": (t) => {
        const e = t.match(
          /^hsla\(\s*([0-9A-Fa-f.]+(?:deg|grad|rad|turn)?)\s*,\s*([0-9A-Fa-f.]+%?)\s*,\s*([0-9A-Fa-f.]+%?)\s*,\s*([0-9A-Fa-f.]+%?)\s*\)$/,
        );
        if (!e) return null;
        const n = [Mr(e[1]), wr(e[2], 100), wr(e[3], 100), wr(e[4], 1)];
        return isNaN(n[0]) || isNaN(n[1]) || isNaN(n[2]) || isNaN(n[3]) ? null : new gr(n, "hsl");
      },
      "hex.rgb": (t) => {
        const e = t.match(/^#([0-9A-Fa-f])([0-9A-Fa-f])([0-9A-Fa-f])$/);
        if (e)
          return new gr(
            [parseInt(e[1] + e[1], 16), parseInt(e[2] + e[2], 16), parseInt(e[3] + e[3], 16)],
            "rgb",
          );
        const n = t.match(/^(?:#|0x)([0-9A-Fa-f]{2})([0-9A-Fa-f]{2})([0-9A-Fa-f]{2})$/);
        return n
          ? new gr([parseInt(n[1], 16), parseInt(n[2], 16), parseInt(n[3], 16)], "rgb")
          : null;
      },
      "hex.rgba": (t) => {
        const e = t.match(/^#?([0-9A-Fa-f])([0-9A-Fa-f])([0-9A-Fa-f])([0-9A-Fa-f])$/);
        if (e)
          return new gr(
            [
              parseInt(e[1] + e[1], 16),
              parseInt(e[2] + e[2], 16),
              parseInt(e[3] + e[3], 16),
              Cn(parseInt(e[4] + e[4], 16), 0, 255, 0, 1),
            ],
            "rgb",
          );
        const n = t.match(
          /^(?:#|0x)?([0-9A-Fa-f]{2})([0-9A-Fa-f]{2})([0-9A-Fa-f]{2})([0-9A-Fa-f]{2})$/,
        );
        return n
          ? new gr(
              [
                parseInt(n[1], 16),
                parseInt(n[2], 16),
                parseInt(n[3], 16),
                Cn(parseInt(n[4], 16), 0, 255, 0, 1),
              ],
              "rgb",
            )
          : null;
      },
    };
    function Er(t) {
      return Object.keys(Tr).reduce((e, n) => e || ((0, Tr[n])(t) ? n : null), null);
    }
    const Ar = (t) => {
      const e = Er(t);
      return e ? Tr[e](t) : null;
    };
    function Cr(t) {
      return "func.hsla" === t || "func.rgba" === t || "hex.rgba" === t;
    }
    function Pr(t) {
      if ("string" == typeof t) {
        const e = Ar(t);
        if (e) return e;
      }
      return gr.black();
    }
    function Rr(t) {
      const e = Rn(Math.floor(t), 0, 255).toString(16);
      return 1 === e.length ? `0${e}` : e;
    }
    function Lr(t, e = "#") {
      return `${e}${hr(t.getComponents("rgb")).map(Rr).join("")}`;
    }
    function kr(t, e = "#") {
      const n = t.getComponents("rgb");
      return `${e}${[n[0], n[1], n[2], 255 * n[3]].map(Rr).join("")}`;
    }
    function Or(t) {
      const e = hn(0);
      return `rgb(${hr(t.getComponents("rgb"))
        .map((t) => e(t))
        .join(", ")})`;
    }
    function Dr(t) {
      const e = hn(2),
        n = hn(0);
      return `rgba(${t
        .getComponents("rgb")
        .map((t, r) => (3 === r ? e : n)(t))
        .join(", ")})`;
    }
    function Ir(t) {
      const e = [hn(0), pn, pn];
      return `hsl(${hr(t.getComponents("hsl"))
        .map((t, n) => e[n](t))
        .join(", ")})`;
    }
    function Ur(t) {
      const e = [hn(0), pn, pn, hn(2)];
      return `hsla(${t
        .getComponents("hsl")
        .map((t, n) => e[n](t))
        .join(", ")})`;
    }
    const Fr = {
      "func.hsl": Ir,
      "func.hsla": Ur,
      "func.rgb": Or,
      "func.rgba": Dr,
      "hex.rgb": Lr,
      "hex.rgba": kr,
    };
    function Nr(t) {
      return Fr[t];
    }
    const Br = v("apl");
    class Vr {
      constructor(t, e) {
        (this.onValueChange_ = this.onValueChange_.bind(this)),
          (this.value = e.value),
          this.value.emitter.on("change", this.onValueChange_),
          (this.element = t.createElement("div")),
          this.element.classList.add(Br()),
          e.viewProps.bindTabIndex(this.element);
        const n = t.createElement("div");
        n.classList.add(Br("b")), this.element.appendChild(n);
        const r = t.createElement("div");
        r.classList.add(Br("c")), n.appendChild(r), (this.colorElem_ = r);
        const i = t.createElement("div");
        i.classList.add(Br("m")), this.element.appendChild(i), (this.markerElem_ = i);
        const o = t.createElement("div");
        o.classList.add(Br("p")),
          this.markerElem_.appendChild(o),
          (this.previewElem_ = o),
          this.update_();
      }
      update_() {
        const t = this.value.rawValue,
          e = t.getComponents("rgb"),
          n = new gr([e[0], e[1], e[2], 0], "rgb"),
          r = new gr([e[0], e[1], e[2], 255], "rgb"),
          i = ["to right", Dr(n), Dr(r)];
        (this.colorElem_.style.background = `linear-gradient(${i.join(",")})`),
          (this.previewElem_.style.backgroundColor = Dr(t));
        const o = Cn(e[3], 0, 1, 0, 100);
        this.markerElem_.style.left = `${o}%`;
      }
      onValueChange_() {
        this.update_();
      }
    }
    class zr {
      constructor(t, e) {
        (this.onKeyDown_ = this.onKeyDown_.bind(this)),
          (this.onKeyUp_ = this.onKeyUp_.bind(this)),
          (this.onPointerDown_ = this.onPointerDown_.bind(this)),
          (this.onPointerMove_ = this.onPointerMove_.bind(this)),
          (this.onPointerUp_ = this.onPointerUp_.bind(this)),
          (this.value = e.value),
          (this.viewProps = e.viewProps),
          (this.view = new Vr(t, { value: this.value, viewProps: this.viewProps })),
          (this.ptHandler_ = new An(this.view.element)),
          this.ptHandler_.emitter.on("down", this.onPointerDown_),
          this.ptHandler_.emitter.on("move", this.onPointerMove_),
          this.ptHandler_.emitter.on("up", this.onPointerUp_),
          this.view.element.addEventListener("keydown", this.onKeyDown_),
          this.view.element.addEventListener("keyup", this.onKeyUp_);
      }
      handlePointerEvent_(t, e) {
        if (!t.point) return;
        const n = t.point.x / t.bounds.width,
          r = this.value.rawValue,
          [i, o, s] = r.getComponents("hsv");
        this.value.setRawValue(new gr([i, o, s, n], "hsv"), e);
      }
      onPointerDown_(t) {
        this.handlePointerEvent_(t.data, { forceEmit: !1, last: !1 });
      }
      onPointerMove_(t) {
        this.handlePointerEvent_(t.data, { forceEmit: !1, last: !1 });
      }
      onPointerUp_(t) {
        this.handlePointerEvent_(t.data, { forceEmit: !0, last: !0 });
      }
      onKeyDown_(t) {
        const e = xn(xr(!0), Sn(t));
        if (0 === e) return;
        const n = this.value.rawValue,
          [r, i, o, s] = n.getComponents("hsv");
        this.value.setRawValue(new gr([r, i, o, s + e], "hsv"), { forceEmit: !1, last: !1 });
      }
      onKeyUp_(t) {
        0 !== xn(xr(!0), Sn(t)) &&
          this.value.setRawValue(this.value.rawValue, { forceEmit: !0, last: !0 });
      }
    }
    const Gr = v("coltxt");
    function Hr(t) {
      const e = t.createElement("select"),
        n = [
          { text: "RGB", value: "rgb" },
          { text: "HSL", value: "hsl" },
          { text: "HSV", value: "hsv" },
        ];
      return (
        e.appendChild(
          n.reduce((e, n) => {
            const r = t.createElement("option");
            return (r.textContent = n.text), (r.value = n.value), e.appendChild(r), e;
          }, t.createDocumentFragment()),
        ),
        e
      );
    }
    class jr {
      constructor(t, e) {
        (this.element = t.createElement("div")), this.element.classList.add(Gr());
        const n = t.createElement("div");
        n.classList.add(Gr("m")),
          (this.modeElem_ = Hr(t)),
          this.modeElem_.classList.add(Gr("ms")),
          n.appendChild(this.modeSelectElement);
        const r = t.createElement("div");
        r.classList.add(Gr("mm")),
          r.appendChild(J(t, "dropdown")),
          n.appendChild(r),
          this.element.appendChild(n);
        const i = t.createElement("div");
        i.classList.add(Gr("w")),
          this.element.appendChild(i),
          (this.textsElem_ = i),
          (this.textViews_ = e.textViews),
          this.applyTextViews_(),
          b(e.colorMode, (t) => {
            this.modeElem_.value = t;
          });
      }
      get modeSelectElement() {
        return this.modeElem_;
      }
      get textViews() {
        return this.textViews_;
      }
      set textViews(t) {
        (this.textViews_ = t), this.applyTextViews_();
      }
      applyTextViews_() {
        et(this.textsElem_);
        const t = this.element.ownerDocument;
        this.textViews_.forEach((e) => {
          const n = t.createElement("div");
          n.classList.add(Gr("c")), n.appendChild(e.element), this.textsElem_.appendChild(n);
        });
      }
    }
    const Wr = hn(0),
      Kr = {
        rgb: () => new fe({ min: 0, max: 255 }),
        hsl: (t) => new fe(0 === t ? { min: 0, max: 360 } : { min: 0, max: 100 }),
        hsv: (t) => new fe(0 === t ? { min: 0, max: 360 } : { min: 0, max: 100 }),
      };
    function qr(t, e, n) {
      return new Dn(t, {
        arrayPosition: 0 === n ? "fst" : 2 === n ? "lst" : "mid",
        baseStep: xr(!1),
        parser: e.parser,
        props: R.fromObject({ draggingScale: 1, formatter: Wr }),
        value: P(0, { constraint: Kr[e.colorMode](n) }),
        viewProps: e.viewProps,
      });
    }
    class Xr {
      constructor(t, e) {
        (this.onModeSelectChange_ = this.onModeSelectChange_.bind(this)),
          (this.parser_ = e.parser),
          (this.value = e.value),
          (this.viewProps = e.viewProps),
          (this.colorMode = P(this.value.rawValue.mode)),
          (this.ccs_ = this.createComponentControllers_(t)),
          (this.view = new jr(t, {
            colorMode: this.colorMode,
            textViews: [this.ccs_[0].view, this.ccs_[1].view, this.ccs_[2].view],
          })),
          this.view.modeSelectElement.addEventListener("change", this.onModeSelectChange_);
      }
      createComponentControllers_(t) {
        const e = {
            colorMode: this.colorMode.rawValue,
            parser: this.parser_,
            viewProps: this.viewProps,
          },
          n = [qr(t, e, 0), qr(t, e, 1), qr(t, e, 2)];
        return (
          n.forEach((t, e) => {
            yn({
              primary: this.value,
              secondary: t.value,
              forward: (t) => t.rawValue.getComponents(this.colorMode.rawValue)[e],
              backward: (t, n) => {
                const r = this.colorMode.rawValue,
                  i = t.rawValue.getComponents(r);
                return (i[e] = n.rawValue), new gr(dr(hr(i), i[3]), r);
              },
            });
          }),
          n
        );
      }
      onModeSelectChange_(t) {
        const e = t.currentTarget;
        (this.colorMode.rawValue = e.value),
          (this.ccs_ = this.createComponentControllers_(this.view.element.ownerDocument)),
          (this.view.textViews = [this.ccs_[0].view, this.ccs_[1].view, this.ccs_[2].view]);
      }
    }
    const Yr = v("hpl");
    class $r {
      constructor(t, e) {
        (this.onValueChange_ = this.onValueChange_.bind(this)),
          (this.value = e.value),
          this.value.emitter.on("change", this.onValueChange_),
          (this.element = t.createElement("div")),
          this.element.classList.add(Yr()),
          e.viewProps.bindTabIndex(this.element);
        const n = t.createElement("div");
        n.classList.add(Yr("c")), this.element.appendChild(n);
        const r = t.createElement("div");
        r.classList.add(Yr("m")),
          this.element.appendChild(r),
          (this.markerElem_ = r),
          this.update_();
      }
      update_() {
        const t = this.value.rawValue,
          [e] = t.getComponents("hsv");
        this.markerElem_.style.backgroundColor = Or(new gr([e, 100, 100], "hsv"));
        const n = Cn(e, 0, 360, 0, 100);
        this.markerElem_.style.left = `${n}%`;
      }
      onValueChange_() {
        this.update_();
      }
    }
    class Zr {
      constructor(t, e) {
        (this.onKeyDown_ = this.onKeyDown_.bind(this)),
          (this.onKeyUp_ = this.onKeyUp_.bind(this)),
          (this.onPointerDown_ = this.onPointerDown_.bind(this)),
          (this.onPointerMove_ = this.onPointerMove_.bind(this)),
          (this.onPointerUp_ = this.onPointerUp_.bind(this)),
          (this.value = e.value),
          (this.viewProps = e.viewProps),
          (this.view = new $r(t, { value: this.value, viewProps: this.viewProps })),
          (this.ptHandler_ = new An(this.view.element)),
          this.ptHandler_.emitter.on("down", this.onPointerDown_),
          this.ptHandler_.emitter.on("move", this.onPointerMove_),
          this.ptHandler_.emitter.on("up", this.onPointerUp_),
          this.view.element.addEventListener("keydown", this.onKeyDown_),
          this.view.element.addEventListener("keyup", this.onKeyUp_);
      }
      handlePointerEvent_(t, e) {
        if (!t.point) return;
        const n = Cn(t.point.x, 0, t.bounds.width, 0, 360),
          r = this.value.rawValue,
          [, i, o, s] = r.getComponents("hsv");
        this.value.setRawValue(new gr([n, i, o, s], "hsv"), e);
      }
      onPointerDown_(t) {
        this.handlePointerEvent_(t.data, { forceEmit: !1, last: !1 });
      }
      onPointerMove_(t) {
        this.handlePointerEvent_(t.data, { forceEmit: !1, last: !1 });
      }
      onPointerUp_(t) {
        this.handlePointerEvent_(t.data, { forceEmit: !0, last: !0 });
      }
      onKeyDown_(t) {
        const e = xn(xr(!1), Sn(t));
        if (0 === e) return;
        const n = this.value.rawValue,
          [r, i, o, s] = n.getComponents("hsv");
        this.value.setRawValue(new gr([r + e, i, o, s], "hsv"), { forceEmit: !1, last: !1 });
      }
      onKeyUp_(t) {
        0 !== xn(xr(!1), Sn(t)) &&
          this.value.setRawValue(this.value.rawValue, { forceEmit: !0, last: !0 });
      }
    }
    const Jr = v("svp"),
      Qr = 64;
    class ti {
      constructor(t, e) {
        (this.onValueChange_ = this.onValueChange_.bind(this)),
          (this.value = e.value),
          this.value.emitter.on("change", this.onValueChange_),
          (this.element = t.createElement("div")),
          this.element.classList.add(Jr()),
          e.viewProps.bindTabIndex(this.element);
        const n = t.createElement("canvas");
        (n.height = Qr),
          (n.width = Qr),
          n.classList.add(Jr("c")),
          this.element.appendChild(n),
          (this.canvasElement = n);
        const r = t.createElement("div");
        r.classList.add(Jr("m")),
          this.element.appendChild(r),
          (this.markerElem_ = r),
          this.update_();
      }
      update_() {
        const t = $(this.canvasElement);
        if (!t) return;
        const e = this.value.rawValue.getComponents("hsv"),
          n = this.canvasElement.width,
          r = this.canvasElement.height,
          i = t.getImageData(0, 0, n, r),
          o = i.data;
        for (let t = 0; t < r; t++)
          for (let i = 0; i < n; i++) {
            const s = Cn(i, 0, n, 0, 100),
              a = Cn(t, 0, r, 100, 0),
              l = lr(e[0], s, a),
              u = 4 * (t * n + i);
            (o[u] = l[0]), (o[u + 1] = l[1]), (o[u + 2] = l[2]), (o[u + 3] = 255);
          }
        t.putImageData(i, 0, 0);
        const s = Cn(e[1], 0, 100, 0, 100);
        this.markerElem_.style.left = `${s}%`;
        const a = Cn(e[2], 0, 100, 100, 0);
        this.markerElem_.style.top = `${a}%`;
      }
      onValueChange_() {
        this.update_();
      }
    }
    class ei {
      constructor(t, e) {
        (this.onKeyDown_ = this.onKeyDown_.bind(this)),
          (this.onKeyUp_ = this.onKeyUp_.bind(this)),
          (this.onPointerDown_ = this.onPointerDown_.bind(this)),
          (this.onPointerMove_ = this.onPointerMove_.bind(this)),
          (this.onPointerUp_ = this.onPointerUp_.bind(this)),
          (this.value = e.value),
          (this.viewProps = e.viewProps),
          (this.view = new ti(t, { value: this.value, viewProps: this.viewProps })),
          (this.ptHandler_ = new An(this.view.element)),
          this.ptHandler_.emitter.on("down", this.onPointerDown_),
          this.ptHandler_.emitter.on("move", this.onPointerMove_),
          this.ptHandler_.emitter.on("up", this.onPointerUp_),
          this.view.element.addEventListener("keydown", this.onKeyDown_),
          this.view.element.addEventListener("keyup", this.onKeyUp_);
      }
      handlePointerEvent_(t, e) {
        if (!t.point) return;
        const n = Cn(t.point.x, 0, t.bounds.width, 0, 100),
          r = Cn(t.point.y, 0, t.bounds.height, 100, 0),
          [i, , , o] = this.value.rawValue.getComponents("hsv");
        this.value.setRawValue(new gr([i, n, r, o], "hsv"), e);
      }
      onPointerDown_(t) {
        this.handlePointerEvent_(t.data, { forceEmit: !1, last: !1 });
      }
      onPointerMove_(t) {
        this.handlePointerEvent_(t.data, { forceEmit: !1, last: !1 });
      }
      onPointerUp_(t) {
        this.handlePointerEvent_(t.data, { forceEmit: !0, last: !0 });
      }
      onKeyDown_(t) {
        Tn(t.key) && t.preventDefault();
        const [e, n, r, i] = this.value.rawValue.getComponents("hsv"),
          o = xr(!1),
          s = xn(o, Sn(t)),
          a = xn(o, wn(t));
        (0 === s && 0 === a) ||
          this.value.setRawValue(new gr([e, n + s, r + a, i], "hsv"), { forceEmit: !1, last: !1 });
      }
      onKeyUp_(t) {
        const e = xr(!1),
          n = xn(e, Sn(t)),
          r = xn(e, wn(t));
        (0 === n && 0 === r) ||
          this.value.setRawValue(this.value.rawValue, { forceEmit: !0, last: !0 });
      }
    }
    class ni {
      constructor(t, e) {
        (this.value = e.value),
          (this.viewProps = e.viewProps),
          (this.hPaletteC_ = new Zr(t, { value: this.value, viewProps: this.viewProps })),
          (this.svPaletteC_ = new ei(t, { value: this.value, viewProps: this.viewProps })),
          (this.alphaIcs_ = e.supportsAlpha
            ? {
                palette: new zr(t, { value: this.value, viewProps: this.viewProps }),
                text: new Dn(t, {
                  parser: ln,
                  baseStep: 0.1,
                  props: R.fromObject({ draggingScale: 0.01, formatter: hn(2) }),
                  value: P(0, { constraint: new fe({ min: 0, max: 1 }) }),
                  viewProps: this.viewProps,
                }),
              }
            : null),
          this.alphaIcs_ &&
            yn({
              primary: this.value,
              secondary: this.alphaIcs_.text.value,
              forward: (t) => t.rawValue.getComponents()[3],
              backward: (t, e) => {
                const n = t.rawValue.getComponents();
                return (n[3] = e.rawValue), new gr(n, t.rawValue.mode);
              },
            }),
          (this.textC_ = new Xr(t, { parser: ln, value: this.value, viewProps: this.viewProps })),
          (this.view = new br(t, {
            alphaViews: this.alphaIcs_
              ? { palette: this.alphaIcs_.palette.view, text: this.alphaIcs_.text.view }
              : null,
            hPaletteView: this.hPaletteC_.view,
            supportsAlpha: e.supportsAlpha,
            svPaletteView: this.svPaletteC_.view,
            textView: this.textC_.view,
          }));
      }
      get textController() {
        return this.textC_;
      }
    }
    const ri = v("colsw");
    class ii {
      constructor(t, e) {
        (this.onValueChange_ = this.onValueChange_.bind(this)),
          e.value.emitter.on("change", this.onValueChange_),
          (this.value = e.value),
          (this.element = t.createElement("div")),
          this.element.classList.add(ri()),
          e.viewProps.bindClassModifiers(this.element);
        const n = t.createElement("div");
        n.classList.add(ri("sw")), this.element.appendChild(n), (this.swatchElem_ = n);
        const r = t.createElement("button");
        r.classList.add(ri("b")),
          e.viewProps.bindDisabled(r),
          this.element.appendChild(r),
          (this.buttonElement = r),
          this.update_();
      }
      update_() {
        const t = this.value.rawValue;
        this.swatchElem_.style.backgroundColor = kr(t);
      }
      onValueChange_() {
        this.update_();
      }
    }
    class oi {
      constructor(t, e) {
        (this.value = e.value),
          (this.viewProps = e.viewProps),
          (this.view = new ii(t, { value: this.value, viewProps: this.viewProps }));
      }
    }
    class si {
      constructor(t, e) {
        (this.onButtonBlur_ = this.onButtonBlur_.bind(this)),
          (this.onButtonClick_ = this.onButtonClick_.bind(this)),
          (this.onPopupChildBlur_ = this.onPopupChildBlur_.bind(this)),
          (this.onPopupChildKeydown_ = this.onPopupChildKeydown_.bind(this)),
          (this.value = e.value),
          (this.viewProps = e.viewProps),
          (this.foldable_ = ht.create(e.expanded)),
          (this.swatchC_ = new oi(t, { value: this.value, viewProps: this.viewProps }));
        const n = this.swatchC_.view.buttonElement;
        n.addEventListener("blur", this.onButtonBlur_),
          n.addEventListener("click", this.onButtonClick_),
          (this.textC_ = new Me(t, {
            parser: e.parser,
            props: R.fromObject({ formatter: e.formatter }),
            value: this.value,
            viewProps: this.viewProps,
          })),
          (this.view = new ir(t, { foldable: this.foldable_, pickerLayout: e.pickerLayout })),
          this.view.swatchElement.appendChild(this.swatchC_.view.element),
          this.view.textElement.appendChild(this.textC_.view.element),
          (this.popC_ =
            "popup" === e.pickerLayout ? new xe(t, { viewProps: this.viewProps }) : null);
        const r = new ni(t, {
          supportsAlpha: e.supportsAlpha,
          value: this.value,
          viewProps: this.viewProps,
        });
        r.view.allFocusableElements.forEach((t) => {
          t.addEventListener("blur", this.onPopupChildBlur_),
            t.addEventListener("keydown", this.onPopupChildKeydown_);
        }),
          (this.pickerC_ = r),
          this.popC_
            ? (this.view.element.appendChild(this.popC_.view.element),
              this.popC_.view.element.appendChild(r.view.element),
              yn({
                primary: this.foldable_.value("expanded"),
                secondary: this.popC_.shows,
                forward: (t) => t.rawValue,
                backward: (t, e) => e.rawValue,
              }))
            : this.view.pickerElement &&
              (this.view.pickerElement.appendChild(this.pickerC_.view.element),
              ft(this.foldable_, this.view.pickerElement));
      }
      get textController() {
        return this.textC_;
      }
      onButtonBlur_(t) {
        if (!this.popC_) return;
        const e = this.view.element,
          n = a(t.relatedTarget);
        (n && e.contains(n)) || (this.popC_.shows.rawValue = !1);
      }
      onButtonClick_() {
        this.foldable_.set("expanded", !this.foldable_.get("expanded")),
          this.foldable_.get("expanded") && this.pickerC_.view.allFocusableElements[0].focus();
      }
      onPopupChildBlur_(t) {
        if (!this.popC_) return;
        const e = this.popC_.view.element,
          n = rt(t);
        (n && e.contains(n)) ||
          (n && n === this.swatchC_.view.buttonElement && !K(e.ownerDocument)) ||
          (this.popC_.shows.rawValue = !1);
      }
      onPopupChildKeydown_(t) {
        this.popC_
          ? "Escape" === t.key && (this.popC_.shows.rawValue = !1)
          : this.view.pickerElement &&
            "Escape" === t.key &&
            this.swatchC_.view.buttonElement.focus();
      }
    }
    function ai(t) {
      return gr.isColorObject(t) ? gr.fromObject(t) : gr.black();
    }
    function li(t) {
      return hr(t.getComponents("rgb")).reduce((t, e) => (t << 8) | (255 & Math.floor(e)), 0);
    }
    function ui(t) {
      return (
        t
          .getComponents("rgb")
          .reduce((t, e, n) => (t << 8) | (255 & Math.floor(3 === n ? 255 * e : e)), 0) >>> 0
      );
    }
    function ci(t) {
      return new gr([(t >> 16) & 255, (t >> 8) & 255, 255 & t], "rgb");
    }
    function hi(t) {
      return new gr(
        [(t >> 24) & 255, (t >> 16) & 255, (t >> 8) & 255, Cn(255 & t, 0, 255, 0, 1)],
        "rgb",
      );
    }
    function di(t) {
      return "number" != typeof t ? gr.black() : ci(t);
    }
    function pi(t) {
      return "number" != typeof t ? gr.black() : hi(t);
    }
    function fi(t) {
      const e = Nr(t);
      return (t, n) => {
        zn(t, e(n));
      };
    }
    function mi(t) {
      const e = t ? ui : li;
      return (t, n) => {
        zn(t, e(n));
      };
    }
    function vi(t, e) {
      const n = e.toRgbaObject();
      t.writeProperty("r", n.r),
        t.writeProperty("g", n.g),
        t.writeProperty("b", n.b),
        t.writeProperty("a", n.a);
    }
    function gi(t, e) {
      const n = e.toRgbaObject();
      t.writeProperty("r", n.r), t.writeProperty("g", n.g), t.writeProperty("b", n.b);
    }
    function _i(t) {
      return t ? vi : gi;
    }
    function bi(t) {
      return "alpha" in t && !0 === t.alpha;
    }
    function yi(t) {
      return t ? (t) => kr(t, "0x") : (t) => Lr(t, "0x");
    }
    const xi = {
      id: "input-color-number",
      type: "input",
      accept: (t, e) => {
        if ("number" != typeof t) return null;
        if (!("view" in e)) return null;
        if ("color" !== e.view) return null;
        const n = yr(e);
        return n ? { initialValue: t, params: n } : null;
      },
      binding: {
        reader: (t) => (bi(t.params) ? pi : di),
        equals: gr.equals,
        writer: (t) => mi(bi(t.params)),
      },
      controller: (t) => {
        const e = bi(t.params),
          n = "expanded" in t.params ? t.params.expanded : void 0,
          r = "picker" in t.params ? t.params.picker : void 0;
        return new si(t.document, {
          expanded: null != n && n,
          formatter: yi(e),
          parser: Ar,
          pickerLayout: null != r ? r : "popup",
          supportsAlpha: e,
          value: t.value,
          viewProps: t.viewProps,
        });
      },
    };
    function wi(t) {
      return gr.isRgbaColorObject(t);
    }
    const Si = {
        id: "input-color-object",
        type: "input",
        accept: (t, e) => {
          if (!gr.isColorObject(t)) return null;
          const n = yr(e);
          return n ? { initialValue: t, params: n } : null;
        },
        binding: { reader: (t) => ai, equals: gr.equals, writer: (t) => _i(wi(t.initialValue)) },
        controller: (t) => {
          const e = gr.isRgbaColorObject(t.initialValue),
            n = "expanded" in t.params ? t.params.expanded : void 0,
            r = "picker" in t.params ? t.params.picker : void 0,
            i = e ? kr : Lr;
          return new si(t.document, {
            expanded: null != n && n,
            formatter: i,
            parser: Ar,
            pickerLayout: null != r ? r : "popup",
            supportsAlpha: e,
            value: t.value,
            viewProps: t.viewProps,
          });
        },
      },
      Mi = {
        id: "input-color-string",
        type: "input",
        accept: (t, e) => {
          if ("string" != typeof t) return null;
          if ("view" in e && "text" === e.view) return null;
          if (!Er(t)) return null;
          const n = yr(e);
          return n ? { initialValue: t, params: n } : null;
        },
        binding: {
          reader: (t) => Pr,
          equals: gr.equals,
          writer: (t) => {
            const e = Er(t.initialValue);
            if (!e) throw h.shouldNeverHappen();
            return fi(e);
          },
        },
        controller: (t) => {
          const e = Er(t.initialValue);
          if (!e) throw h.shouldNeverHappen();
          const n = Nr(e),
            r = "expanded" in t.params ? t.params.expanded : void 0,
            i = "picker" in t.params ? t.params.picker : void 0;
          return new si(t.document, {
            expanded: null != r && r,
            formatter: n,
            parser: Ar,
            pickerLayout: null != i ? i : "popup",
            supportsAlpha: Cr(e),
            value: t.value,
            viewProps: t.viewProps,
          });
        },
      };
    class Ti {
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
    const Ei = v("pndtxt");
    class Ai {
      constructor(t, e) {
        (this.textViews = e.textViews),
          (this.element = t.createElement("div")),
          this.element.classList.add(Ei()),
          this.textViews.forEach((e) => {
            const n = t.createElement("div");
            n.classList.add(Ei("a")), n.appendChild(e.element), this.element.appendChild(n);
          });
      }
    }
    function Ci(t, e, n) {
      return new Dn(t, {
        arrayPosition: 0 === n ? "fst" : n === e.axes.length - 1 ? "lst" : "mid",
        baseStep: e.axes[n].baseStep,
        parser: e.parser,
        props: e.axes[n].textProps,
        value: P(0, { constraint: e.axes[n].constraint }),
        viewProps: e.viewProps,
      });
    }
    class Pi {
      constructor(t, e) {
        (this.value = e.value),
          (this.viewProps = e.viewProps),
          (this.acs_ = e.axes.map((n, r) => Ci(t, e, r))),
          this.acs_.forEach((t, n) => {
            yn({
              primary: this.value,
              secondary: t.value,
              forward: (t) => e.assembly.toComponents(t.rawValue)[n],
              backward: (t, r) => {
                const i = e.assembly.toComponents(t.rawValue);
                return (i[n] = r.rawValue), e.assembly.fromComponents(i);
              },
            });
          }),
          (this.view = new Ai(t, { textViews: this.acs_.map((t) => t.view) }));
      }
    }
    function Ri(t) {
      return "step" in t && !l(t.step) ? new me(t.step) : null;
    }
    function Li(t) {
      return ("max" in t && !l(t.max)) || ("min" in t && !l(t.min))
        ? new fe({ max: t.max, min: t.min })
        : null;
    }
    function ki(t) {
      const e = [],
        n = Ri(t);
      n && e.push(n);
      const r = Li(t);
      r && e.push(r);
      const i = Kn(t.options);
      return i && e.push(i), new he(e);
    }
    function Oi(t) {
      const e = t ? de(t, fe) : null;
      return e ? [e.minValue, e.maxValue] : [void 0, void 0];
    }
    function Di(t) {
      const [e, n] = Oi(t);
      return [null != e ? e : 0, null != n ? n : 100];
    }
    const Ii = {
      id: "input-number",
      type: "input",
      accept: (t, e) => {
        if ("number" != typeof t) return null;
        const n = U,
          r = F(e, {
            format: n.optional.function,
            max: n.optional.number,
            min: n.optional.number,
            options: n.optional.custom(Gn),
            step: n.optional.number,
          });
        return r ? { initialValue: t, params: r } : null;
      },
      binding: { reader: (t) => un, constraint: (t) => ki(t.params), writer: (t) => zn },
      controller: (t) => {
        var e, n;
        const r = t.value,
          i = t.constraint;
        if (i && de(i, pe))
          return new _e(t.document, {
            props: R.fromObject({ options: null !== (e = qn(i)) && void 0 !== e ? e : [] }),
            value: r,
            viewProps: t.viewProps,
          });
        const o =
          null !== (n = "format" in t.params ? t.params.format : void 0) && void 0 !== n
            ? n
            : hn(Yn(i, r.rawValue));
        if (i && de(i, fe)) {
          const [e, n] = Di(i);
          return new Vn(t.document, {
            baseStep: $n(i),
            parser: ln,
            sliderProps: R.fromObject({ maxValue: n, minValue: e }),
            textProps: R.fromObject({ draggingScale: Zn(i, r.rawValue), formatter: o }),
            value: r,
            viewProps: t.viewProps,
          });
        }
        return new Dn(t.document, {
          baseStep: $n(i),
          parser: ln,
          props: R.fromObject({ draggingScale: Zn(i, r.rawValue), formatter: o }),
          value: r,
          viewProps: t.viewProps,
        });
      },
    };
    class Ui {
      constructor(t = 0, e = 0) {
        (this.x = t), (this.y = e);
      }
      getComponents() {
        return [this.x, this.y];
      }
      static isObject(t) {
        if (l(t)) return !1;
        const e = t.x,
          n = t.y;
        return "number" == typeof e && "number" == typeof n;
      }
      static equals(t, e) {
        return t.x === e.x && t.y === e.y;
      }
      toObject() {
        return { x: this.x, y: this.y };
      }
    }
    const Fi = { toComponents: (t) => t.getComponents(), fromComponents: (t) => new Ui(...t) },
      Ni = v("p2d");
    class Bi {
      constructor(t, e) {
        (this.element = t.createElement("div")),
          this.element.classList.add(Ni()),
          e.viewProps.bindClassModifiers(this.element),
          b(e.expanded, w(this.element, Ni(void 0, "expanded")));
        const n = t.createElement("div");
        n.classList.add(Ni("h")), this.element.appendChild(n);
        const r = t.createElement("button");
        r.classList.add(Ni("b")),
          r.appendChild(J(t, "p2dpad")),
          e.viewProps.bindDisabled(r),
          n.appendChild(r),
          (this.buttonElement = r);
        const i = t.createElement("div");
        if (
          (i.classList.add(Ni("t")),
          n.appendChild(i),
          (this.textElement = i),
          "inline" === e.pickerLayout)
        ) {
          const e = t.createElement("div");
          e.classList.add(Ni("p")), this.element.appendChild(e), (this.pickerElement = e);
        } else this.pickerElement = null;
      }
    }
    const Vi = v("p2dp");
    class zi {
      constructor(t, e) {
        (this.onFoldableChange_ = this.onFoldableChange_.bind(this)),
          (this.onValueChange_ = this.onValueChange_.bind(this)),
          (this.invertsY_ = e.invertsY),
          (this.maxValue_ = e.maxValue),
          (this.element = t.createElement("div")),
          this.element.classList.add(Vi()),
          "popup" === e.layout && this.element.classList.add(Vi(void 0, "p"));
        const n = t.createElement("div");
        n.classList.add(Vi("p")),
          e.viewProps.bindTabIndex(n),
          this.element.appendChild(n),
          (this.padElement = n);
        const r = t.createElementNS(H, "svg");
        r.classList.add(Vi("g")), this.padElement.appendChild(r), (this.svgElem_ = r);
        const i = t.createElementNS(H, "line");
        i.classList.add(Vi("ax")),
          i.setAttributeNS(null, "x1", "0"),
          i.setAttributeNS(null, "y1", "50%"),
          i.setAttributeNS(null, "x2", "100%"),
          i.setAttributeNS(null, "y2", "50%"),
          this.svgElem_.appendChild(i);
        const o = t.createElementNS(H, "line");
        o.classList.add(Vi("ax")),
          o.setAttributeNS(null, "x1", "50%"),
          o.setAttributeNS(null, "y1", "0"),
          o.setAttributeNS(null, "x2", "50%"),
          o.setAttributeNS(null, "y2", "100%"),
          this.svgElem_.appendChild(o);
        const s = t.createElementNS(H, "line");
        s.classList.add(Vi("l")),
          s.setAttributeNS(null, "x1", "50%"),
          s.setAttributeNS(null, "y1", "50%"),
          this.svgElem_.appendChild(s),
          (this.lineElem_ = s);
        const a = t.createElement("div");
        a.classList.add(Vi("m")),
          this.padElement.appendChild(a),
          (this.markerElem_ = a),
          e.value.emitter.on("change", this.onValueChange_),
          (this.value = e.value),
          this.update_();
      }
      get allFocusableElements() {
        return [this.padElement];
      }
      update_() {
        const [t, e] = this.value.rawValue.getComponents(),
          n = this.maxValue_,
          r = Cn(t, -n, +n, 0, 100),
          i = Cn(e, -n, +n, 0, 100),
          o = this.invertsY_ ? 100 - i : i;
        this.lineElem_.setAttributeNS(null, "x2", `${r}%`),
          this.lineElem_.setAttributeNS(null, "y2", `${o}%`),
          (this.markerElem_.style.left = `${r}%`),
          (this.markerElem_.style.top = `${o}%`);
      }
      onValueChange_() {
        this.update_();
      }
      onFoldableChange_() {
        this.update_();
      }
    }
    function Gi(t, e, n) {
      return [xn(e[0], Sn(t)), xn(e[1], wn(t)) * (n ? 1 : -1)];
    }
    class Hi {
      constructor(t, e) {
        (this.onPadKeyDown_ = this.onPadKeyDown_.bind(this)),
          (this.onPadKeyUp_ = this.onPadKeyUp_.bind(this)),
          (this.onPointerDown_ = this.onPointerDown_.bind(this)),
          (this.onPointerMove_ = this.onPointerMove_.bind(this)),
          (this.onPointerUp_ = this.onPointerUp_.bind(this)),
          (this.value = e.value),
          (this.viewProps = e.viewProps),
          (this.baseSteps_ = e.baseSteps),
          (this.maxValue_ = e.maxValue),
          (this.invertsY_ = e.invertsY),
          (this.view = new zi(t, {
            invertsY: this.invertsY_,
            layout: e.layout,
            maxValue: this.maxValue_,
            value: this.value,
            viewProps: this.viewProps,
          })),
          (this.ptHandler_ = new An(this.view.padElement)),
          this.ptHandler_.emitter.on("down", this.onPointerDown_),
          this.ptHandler_.emitter.on("move", this.onPointerMove_),
          this.ptHandler_.emitter.on("up", this.onPointerUp_),
          this.view.padElement.addEventListener("keydown", this.onPadKeyDown_),
          this.view.padElement.addEventListener("keyup", this.onPadKeyUp_);
      }
      handlePointerEvent_(t, e) {
        if (!t.point) return;
        const n = this.maxValue_,
          r = Cn(t.point.x, 0, t.bounds.width, -n, +n),
          i = Cn(
            this.invertsY_ ? t.bounds.height - t.point.y : t.point.y,
            0,
            t.bounds.height,
            -n,
            +n,
          );
        this.value.setRawValue(new Ui(r, i), e);
      }
      onPointerDown_(t) {
        this.handlePointerEvent_(t.data, { forceEmit: !1, last: !1 });
      }
      onPointerMove_(t) {
        this.handlePointerEvent_(t.data, { forceEmit: !1, last: !1 });
      }
      onPointerUp_(t) {
        this.handlePointerEvent_(t.data, { forceEmit: !0, last: !0 });
      }
      onPadKeyDown_(t) {
        Tn(t.key) && t.preventDefault();
        const [e, n] = Gi(t, this.baseSteps_, this.invertsY_);
        (0 === e && 0 === n) ||
          this.value.setRawValue(new Ui(this.value.rawValue.x + e, this.value.rawValue.y + n), {
            forceEmit: !1,
            last: !1,
          });
      }
      onPadKeyUp_(t) {
        const [e, n] = Gi(t, this.baseSteps_, this.invertsY_);
        (0 === e && 0 === n) ||
          this.value.setRawValue(this.value.rawValue, { forceEmit: !0, last: !0 });
      }
    }
    class ji {
      constructor(t, e) {
        var n, r;
        (this.onPopupChildBlur_ = this.onPopupChildBlur_.bind(this)),
          (this.onPopupChildKeydown_ = this.onPopupChildKeydown_.bind(this)),
          (this.onPadButtonBlur_ = this.onPadButtonBlur_.bind(this)),
          (this.onPadButtonClick_ = this.onPadButtonClick_.bind(this)),
          (this.value = e.value),
          (this.viewProps = e.viewProps),
          (this.foldable_ = ht.create(e.expanded)),
          (this.popC_ =
            "popup" === e.pickerLayout ? new xe(t, { viewProps: this.viewProps }) : null);
        const i = new Hi(t, {
          baseSteps: [e.axes[0].baseStep, e.axes[1].baseStep],
          invertsY: e.invertsY,
          layout: e.pickerLayout,
          maxValue: e.maxValue,
          value: this.value,
          viewProps: this.viewProps,
        });
        i.view.allFocusableElements.forEach((t) => {
          t.addEventListener("blur", this.onPopupChildBlur_),
            t.addEventListener("keydown", this.onPopupChildKeydown_);
        }),
          (this.pickerC_ = i),
          (this.textC_ = new Pi(t, {
            assembly: Fi,
            axes: e.axes,
            parser: e.parser,
            value: this.value,
            viewProps: this.viewProps,
          })),
          (this.view = new Bi(t, {
            expanded: this.foldable_.value("expanded"),
            pickerLayout: e.pickerLayout,
            viewProps: this.viewProps,
          })),
          this.view.textElement.appendChild(this.textC_.view.element),
          null === (n = this.view.buttonElement) ||
            void 0 === n ||
            n.addEventListener("blur", this.onPadButtonBlur_),
          null === (r = this.view.buttonElement) ||
            void 0 === r ||
            r.addEventListener("click", this.onPadButtonClick_),
          this.popC_
            ? (this.view.element.appendChild(this.popC_.view.element),
              this.popC_.view.element.appendChild(this.pickerC_.view.element),
              yn({
                primary: this.foldable_.value("expanded"),
                secondary: this.popC_.shows,
                forward: (t) => t.rawValue,
                backward: (t, e) => e.rawValue,
              }))
            : this.view.pickerElement &&
              (this.view.pickerElement.appendChild(this.pickerC_.view.element),
              ft(this.foldable_, this.view.pickerElement));
      }
      onPadButtonBlur_(t) {
        if (!this.popC_) return;
        const e = this.view.element,
          n = a(t.relatedTarget);
        (n && e.contains(n)) || (this.popC_.shows.rawValue = !1);
      }
      onPadButtonClick_() {
        this.foldable_.set("expanded", !this.foldable_.get("expanded")),
          this.foldable_.get("expanded") && this.pickerC_.view.allFocusableElements[0].focus();
      }
      onPopupChildBlur_(t) {
        if (!this.popC_) return;
        const e = this.popC_.view.element,
          n = rt(t);
        (n && e.contains(n)) ||
          (n && n === this.view.buttonElement && !K(e.ownerDocument)) ||
          (this.popC_.shows.rawValue = !1);
      }
      onPopupChildKeydown_(t) {
        this.popC_
          ? "Escape" === t.key && (this.popC_.shows.rawValue = !1)
          : this.view.pickerElement && "Escape" === t.key && this.view.buttonElement.focus();
      }
    }
    function Wi(t) {
      return Ui.isObject(t) ? new Ui(t.x, t.y) : new Ui();
    }
    function Ki(t, e) {
      t.writeProperty("x", e.x), t.writeProperty("y", e.y);
    }
    function qi(t) {
      if (!t) return;
      const e = [];
      return (
        l(t.step) || e.push(new me(t.step)),
        (l(t.max) && l(t.min)) || e.push(new fe({ max: t.max, min: t.min })),
        new he(e)
      );
    }
    function Xi(t) {
      return new Ti({
        assembly: Fi,
        components: [qi("x" in t ? t.x : void 0), qi("y" in t ? t.y : void 0)],
      });
    }
    function Yi(t, e) {
      const n = t && de(t, fe);
      if (n) return Math.max(Math.abs(n.minValue || 0), Math.abs(n.maxValue || 0));
      const r = $n(t);
      return Math.max(10 * Math.abs(r), 10 * Math.abs(e));
    }
    function $i(t, e) {
      const n = e instanceof Ti ? e.components[0] : void 0,
        r = e instanceof Ti ? e.components[1] : void 0,
        i = Yi(n, t.x),
        o = Yi(r, t.y);
      return Math.max(i, o);
    }
    function Zi(t, e) {
      return {
        baseStep: $n(e),
        constraint: e,
        textProps: R.fromObject({ draggingScale: Zn(e, t), formatter: hn(Yn(e, t)) }),
      };
    }
    function Ji(t) {
      if (!("y" in t)) return !1;
      const e = t.y;
      return !!e && "inverted" in e && !!e.inverted;
    }
    const Qi = {
      id: "input-point2d",
      type: "input",
      accept: (t, e) => {
        if (!Ui.isObject(t)) return null;
        const n = U,
          r = F(e, {
            expanded: n.optional.boolean,
            picker: n.optional.custom(Hn),
            x: n.optional.custom(jn),
            y: n.optional.object({
              inverted: n.optional.boolean,
              max: n.optional.number,
              min: n.optional.number,
              step: n.optional.number,
            }),
          });
        return r ? { initialValue: t, params: r } : null;
      },
      binding: {
        reader: (t) => Wi,
        constraint: (t) => Xi(t.params),
        equals: Ui.equals,
        writer: (t) => Ki,
      },
      controller: (t) => {
        const e = t.document,
          n = t.value,
          r = t.constraint;
        if (!(r instanceof Ti)) throw h.shouldNeverHappen();
        const i = "expanded" in t.params ? t.params.expanded : void 0,
          o = "picker" in t.params ? t.params.picker : void 0;
        return new ji(e, {
          axes: [Zi(n.rawValue.x, r.components[0]), Zi(n.rawValue.y, r.components[1])],
          expanded: null != i && i,
          invertsY: Ji(t.params),
          maxValue: $i(n.rawValue, r),
          parser: ln,
          pickerLayout: null != o ? o : "popup",
          value: n,
          viewProps: t.viewProps,
        });
      },
    };
    class to {
      constructor(t = 0, e = 0, n = 0) {
        (this.x = t), (this.y = e), (this.z = n);
      }
      getComponents() {
        return [this.x, this.y, this.z];
      }
      static isObject(t) {
        if (l(t)) return !1;
        const e = t.x,
          n = t.y,
          r = t.z;
        return "number" == typeof e && "number" == typeof n && "number" == typeof r;
      }
      static equals(t, e) {
        return t.x === e.x && t.y === e.y && t.z === e.z;
      }
      toObject() {
        return { x: this.x, y: this.y, z: this.z };
      }
    }
    const eo = { toComponents: (t) => t.getComponents(), fromComponents: (t) => new to(...t) };
    function no(t) {
      return to.isObject(t) ? new to(t.x, t.y, t.z) : new to();
    }
    function ro(t, e) {
      t.writeProperty("x", e.x), t.writeProperty("y", e.y), t.writeProperty("z", e.z);
    }
    function io(t) {
      if (!t) return;
      const e = [];
      return (
        l(t.step) || e.push(new me(t.step)),
        (l(t.max) && l(t.min)) || e.push(new fe({ max: t.max, min: t.min })),
        new he(e)
      );
    }
    function oo(t) {
      return new Ti({
        assembly: eo,
        components: [
          io("x" in t ? t.x : void 0),
          io("y" in t ? t.y : void 0),
          io("z" in t ? t.z : void 0),
        ],
      });
    }
    function so(t, e) {
      return {
        baseStep: $n(e),
        constraint: e,
        textProps: R.fromObject({ draggingScale: Zn(e, t), formatter: hn(Yn(e, t)) }),
      };
    }
    const ao = {
      id: "input-point3d",
      type: "input",
      accept: (t, e) => {
        if (!to.isObject(t)) return null;
        const n = U,
          r = F(e, {
            x: n.optional.custom(jn),
            y: n.optional.custom(jn),
            z: n.optional.custom(jn),
          });
        return r ? { initialValue: t, params: r } : null;
      },
      binding: {
        reader: (t) => no,
        constraint: (t) => oo(t.params),
        equals: to.equals,
        writer: (t) => ro,
      },
      controller: (t) => {
        const e = t.value,
          n = t.constraint;
        if (!(n instanceof Ti)) throw h.shouldNeverHappen();
        return new Pi(t.document, {
          assembly: eo,
          axes: [
            so(e.rawValue.x, n.components[0]),
            so(e.rawValue.y, n.components[1]),
            so(e.rawValue.z, n.components[2]),
          ],
          parser: ln,
          value: e,
          viewProps: t.viewProps,
        });
      },
    };
    class lo {
      constructor(t = 0, e = 0, n = 0, r = 0) {
        (this.x = t), (this.y = e), (this.z = n), (this.w = r);
      }
      getComponents() {
        return [this.x, this.y, this.z, this.w];
      }
      static isObject(t) {
        if (l(t)) return !1;
        const e = t.x,
          n = t.y,
          r = t.z,
          i = t.w;
        return (
          "number" == typeof e &&
          "number" == typeof n &&
          "number" == typeof r &&
          "number" == typeof i
        );
      }
      static equals(t, e) {
        return t.x === e.x && t.y === e.y && t.z === e.z && t.w === e.w;
      }
      toObject() {
        return { x: this.x, y: this.y, z: this.z, w: this.w };
      }
    }
    const uo = { toComponents: (t) => t.getComponents(), fromComponents: (t) => new lo(...t) };
    function co(t) {
      return lo.isObject(t) ? new lo(t.x, t.y, t.z, t.w) : new lo();
    }
    function ho(t, e) {
      t.writeProperty("x", e.x),
        t.writeProperty("y", e.y),
        t.writeProperty("z", e.z),
        t.writeProperty("w", e.w);
    }
    function po(t) {
      if (!t) return;
      const e = [];
      return (
        l(t.step) || e.push(new me(t.step)),
        (l(t.max) && l(t.min)) || e.push(new fe({ max: t.max, min: t.min })),
        new he(e)
      );
    }
    function fo(t) {
      return new Ti({
        assembly: uo,
        components: [
          po("x" in t ? t.x : void 0),
          po("y" in t ? t.y : void 0),
          po("z" in t ? t.z : void 0),
          po("w" in t ? t.w : void 0),
        ],
      });
    }
    function mo(t, e) {
      return {
        baseStep: $n(e),
        constraint: e,
        textProps: R.fromObject({ draggingScale: Zn(e, t), formatter: hn(Yn(e, t)) }),
      };
    }
    const vo = {
      id: "input-point4d",
      type: "input",
      accept: (t, e) => {
        if (!lo.isObject(t)) return null;
        const n = U,
          r = F(e, {
            x: n.optional.custom(jn),
            y: n.optional.custom(jn),
            z: n.optional.custom(jn),
            w: n.optional.custom(jn),
          });
        return r ? { initialValue: t, params: r } : null;
      },
      binding: {
        reader: (t) => co,
        constraint: (t) => fo(t.params),
        equals: lo.equals,
        writer: (t) => ho,
      },
      controller: (t) => {
        const e = t.value,
          n = t.constraint;
        if (!(n instanceof Ti)) throw h.shouldNeverHappen();
        return new Pi(t.document, {
          assembly: uo,
          axes: e.rawValue.getComponents().map((t, e) => mo(t, n.components[e])),
          parser: ln,
          value: e,
          viewProps: t.viewProps,
        });
      },
    };
    function go(t) {
      const e = [],
        n = Kn(t.options);
      return n && e.push(n), new he(e);
    }
    const _o = {
        id: "input-string",
        type: "input",
        accept: (t, e) => {
          if ("string" != typeof t) return null;
          const n = F(e, { options: U.optional.custom(Gn) });
          return n ? { initialValue: t, params: n } : null;
        },
        binding: { reader: (t) => fn, constraint: (t) => go(t.params), writer: (t) => zn },
        controller: (t) => {
          var e;
          const n = t.document,
            r = t.value,
            i = t.constraint;
          return i && de(i, pe)
            ? new _e(n, {
                props: R.fromObject({ options: null !== (e = qn(i)) && void 0 !== e ? e : [] }),
                value: r,
                viewProps: t.viewProps,
              })
            : new Me(n, {
                parser: (t) => t,
                props: R.fromObject({ formatter: mn }),
                value: r,
                viewProps: t.viewProps,
              });
        },
      },
      bo = { monitor: { defaultInterval: 200, defaultLineCount: 3 } },
      yo = v("mll");
    class xo {
      constructor(t, e) {
        (this.onValueUpdate_ = this.onValueUpdate_.bind(this)),
          (this.formatter_ = e.formatter),
          (this.element = t.createElement("div")),
          this.element.classList.add(yo()),
          e.viewProps.bindClassModifiers(this.element);
        const n = t.createElement("textarea");
        n.classList.add(yo("i")),
          (n.style.height = `calc(var(--bld-us) * ${e.lineCount})`),
          (n.readOnly = !0),
          e.viewProps.bindDisabled(n),
          this.element.appendChild(n),
          (this.textareaElem_ = n),
          e.value.emitter.on("change", this.onValueUpdate_),
          (this.value = e.value),
          this.update_();
      }
      update_() {
        const t = this.textareaElem_,
          e = t.scrollTop === t.scrollHeight - t.clientHeight,
          n = [];
        this.value.rawValue.forEach((t) => {
          void 0 !== t && n.push(this.formatter_(t));
        }),
          (t.textContent = n.join("\n")),
          e && (t.scrollTop = t.scrollHeight);
      }
      onValueUpdate_() {
        this.update_();
      }
    }
    class wo {
      constructor(t, e) {
        (this.value = e.value),
          (this.viewProps = e.viewProps),
          (this.view = new xo(t, {
            formatter: e.formatter,
            lineCount: e.lineCount,
            value: this.value,
            viewProps: this.viewProps,
          }));
      }
    }
    const So = v("sgl");
    class Mo {
      constructor(t, e) {
        (this.onValueUpdate_ = this.onValueUpdate_.bind(this)),
          (this.formatter_ = e.formatter),
          (this.element = t.createElement("div")),
          this.element.classList.add(So()),
          e.viewProps.bindClassModifiers(this.element);
        const n = t.createElement("input");
        n.classList.add(So("i")),
          (n.readOnly = !0),
          (n.type = "text"),
          e.viewProps.bindDisabled(n),
          this.element.appendChild(n),
          (this.inputElement = n),
          e.value.emitter.on("change", this.onValueUpdate_),
          (this.value = e.value),
          this.update_();
      }
      update_() {
        const t = this.value.rawValue,
          e = t[t.length - 1];
        this.inputElement.value = void 0 !== e ? this.formatter_(e) : "";
      }
      onValueUpdate_() {
        this.update_();
      }
    }
    class To {
      constructor(t, e) {
        (this.value = e.value),
          (this.viewProps = e.viewProps),
          (this.view = new Mo(t, {
            formatter: e.formatter,
            value: this.value,
            viewProps: this.viewProps,
          }));
      }
    }
    const Eo = {
      id: "monitor-bool",
      type: "monitor",
      accept: (t, e) => {
        if ("boolean" != typeof t) return null;
        const n = F(e, { lineCount: U.optional.number });
        return n ? { initialValue: t, params: n } : null;
      },
      binding: { reader: (t) => Ee },
      controller: (t) => {
        var e;
        return 1 === t.value.rawValue.length
          ? new To(t.document, { formatter: Ae, value: t.value, viewProps: t.viewProps })
          : new wo(t.document, {
              formatter: Ae,
              lineCount:
                null !== (e = t.params.lineCount) && void 0 !== e ? e : bo.monitor.defaultLineCount,
              value: t.value,
              viewProps: t.viewProps,
            });
      },
    };
    class Ao {
      constructor() {
        (this.emitter = new f()), (this.index_ = -1);
      }
      get index() {
        return this.index_;
      }
      set index(t) {
        this.index_ !== t &&
          ((this.index_ = t), this.emitter.emit("change", { index: t, sender: this }));
      }
    }
    const Co = v("grl");
    class Po {
      constructor(t, e) {
        (this.onCursorChange_ = this.onCursorChange_.bind(this)),
          (this.onValueUpdate_ = this.onValueUpdate_.bind(this)),
          (this.element = t.createElement("div")),
          this.element.classList.add(Co()),
          e.viewProps.bindClassModifiers(this.element),
          (this.formatter_ = e.formatter),
          (this.minValue_ = e.minValue),
          (this.maxValue_ = e.maxValue),
          (this.cursor_ = e.cursor),
          this.cursor_.emitter.on("change", this.onCursorChange_);
        const n = t.createElementNS(H, "svg");
        n.classList.add(Co("g")),
          (n.style.height = `calc(var(--bld-us) * ${e.lineCount})`),
          this.element.appendChild(n),
          (this.svgElem_ = n);
        const r = t.createElementNS(H, "polyline");
        this.svgElem_.appendChild(r), (this.lineElem_ = r);
        const i = t.createElement("div");
        i.classList.add(Co("t"), v("tt")()),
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
          const a = Cn(s, 0, e, 0, t.width),
            l = Cn(o, n, r, t.height, 0);
          i.push([a, l].join(","));
        }),
          this.lineElem_.setAttributeNS(null, "points", i.join(" "));
        const o = this.tooltipElem_,
          s = this.value.rawValue[this.cursor_.index];
        if (void 0 === s) return void o.classList.remove(Co("t", "a"));
        const a = Cn(this.cursor_.index, 0, e, 0, t.width),
          l = Cn(s, n, r, t.height, 0);
        (o.style.left = `${a}px`),
          (o.style.top = `${l}px`),
          (o.textContent = `${this.formatter_(s)}`),
          o.classList.contains(Co("t", "a")) ||
            (o.classList.add(Co("t", "a"), Co("t", "in")), j(o), o.classList.remove(Co("t", "in")));
      }
      onValueUpdate_() {
        this.update_();
      }
      onCursorChange_() {
        this.update_();
      }
    }
    class Ro {
      constructor(t, e) {
        if (
          ((this.onGraphMouseMove_ = this.onGraphMouseMove_.bind(this)),
          (this.onGraphMouseLeave_ = this.onGraphMouseLeave_.bind(this)),
          (this.onGraphPointerDown_ = this.onGraphPointerDown_.bind(this)),
          (this.onGraphPointerMove_ = this.onGraphPointerMove_.bind(this)),
          (this.onGraphPointerUp_ = this.onGraphPointerUp_.bind(this)),
          (this.value = e.value),
          (this.viewProps = e.viewProps),
          (this.cursor_ = new Ao()),
          (this.view = new Po(t, {
            cursor: this.cursor_,
            formatter: e.formatter,
            lineCount: e.lineCount,
            maxValue: e.maxValue,
            minValue: e.minValue,
            value: this.value,
            viewProps: this.viewProps,
          })),
          K(t))
        ) {
          const t = new An(this.view.element);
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
        this.cursor_.index = Math.floor(Cn(t.offsetX, 0, e.width, 0, this.value.rawValue.length));
      }
      onGraphPointerDown_(t) {
        this.onGraphPointerMove_(t);
      }
      onGraphPointerMove_(t) {
        t.data.point
          ? (this.cursor_.index = Math.floor(
              Cn(t.data.point.x, 0, t.data.bounds.width, 0, this.value.rawValue.length),
            ))
          : (this.cursor_.index = -1);
      }
      onGraphPointerUp_() {
        this.cursor_.index = -1;
      }
    }
    function Lo(t) {
      return "format" in t && !l(t.format) ? t.format : hn(2);
    }
    function ko(t) {
      var e;
      return 1 === t.value.rawValue.length
        ? new To(t.document, { formatter: Lo(t.params), value: t.value, viewProps: t.viewProps })
        : new wo(t.document, {
            formatter: Lo(t.params),
            lineCount:
              null !== (e = t.params.lineCount) && void 0 !== e ? e : bo.monitor.defaultLineCount,
            value: t.value,
            viewProps: t.viewProps,
          });
    }
    function Oo(t) {
      var e, n, r;
      return new Ro(t.document, {
        formatter: Lo(t.params),
        lineCount:
          null !== (e = t.params.lineCount) && void 0 !== e ? e : bo.monitor.defaultLineCount,
        maxValue: null !== (n = "max" in t.params ? t.params.max : null) && void 0 !== n ? n : 100,
        minValue: null !== (r = "min" in t.params ? t.params.min : null) && void 0 !== r ? r : 0,
        value: t.value,
        viewProps: t.viewProps,
      });
    }
    function Do(t) {
      return "view" in t && "graph" === t.view;
    }
    const Io = {
        id: "monitor-number",
        type: "monitor",
        accept: (t, e) => {
          if ("number" != typeof t) return null;
          const n = U,
            r = F(e, {
              format: n.optional.function,
              lineCount: n.optional.number,
              max: n.optional.number,
              min: n.optional.number,
              view: n.optional.string,
            });
          return r ? { initialValue: t, params: r } : null;
        },
        binding: { defaultBufferSize: (t) => (Do(t) ? 64 : 1), reader: (t) => un },
        controller: (t) => (Do(t.params) ? Oo(t) : ko(t)),
      },
      Uo = {
        id: "monitor-string",
        type: "monitor",
        accept: (t, e) => {
          if ("string" != typeof t) return null;
          const n = U,
            r = F(e, { lineCount: n.optional.number, multiline: n.optional.boolean });
          return r ? { initialValue: t, params: r } : null;
        },
        binding: { reader: (t) => fn },
        controller: (t) => {
          var e;
          const n = t.value;
          return n.rawValue.length > 1 || ("multiline" in t.params && t.params.multiline)
            ? new wo(t.document, {
                formatter: mn,
                lineCount:
                  null !== (e = t.params.lineCount) && void 0 !== e
                    ? e
                    : bo.monitor.defaultLineCount,
                value: n,
                viewProps: t.viewProps,
              })
            : new To(t.document, { formatter: mn, value: n, viewProps: t.viewProps });
        },
      };
    class Fo {
      constructor(t) {
        (this.onValueChange_ = this.onValueChange_.bind(this)),
          (this.reader = t.reader),
          (this.writer = t.writer),
          (this.emitter = new f()),
          (this.value = t.value),
          this.value.emitter.on("change", this.onValueChange_),
          (this.target = t.target),
          this.read();
      }
      read() {
        const t = this.target.read();
        void 0 !== t && (this.value.rawValue = this.reader(t));
      }
      write_(t) {
        this.writer(this.target, t);
      }
      onValueChange_(t) {
        this.write_(t.rawValue),
          this.emitter.emit("change", { options: t.options, rawValue: t.rawValue, sender: this });
      }
    }
    function No(t, e) {
      const n = t.accept(e.target.read(), e.params);
      if (l(n)) return null;
      const r = U,
        i = { target: e.target, initialValue: n.initialValue, params: n.params },
        o = t.binding.reader(i),
        s = t.binding.constraint ? t.binding.constraint(i) : void 0,
        a = P(o(n.initialValue), { constraint: s, equals: t.binding.equals }),
        u = new Fo({ reader: o, target: e.target, value: a, writer: t.binding.writer(i) }),
        c = r.optional.boolean(e.params.disabled).value,
        h = r.optional.boolean(e.params.hidden).value,
        d = t.controller({
          constraint: s,
          document: e.document,
          initialValue: n.initialValue,
          params: n.params,
          value: u.value,
          viewProps: Zt.create({ disabled: c, hidden: h }),
        }),
        p = r.optional.string(e.params.label).value;
      return new wt(e.document, {
        binding: u,
        blade: ct(),
        props: R.fromObject({ label: p || e.target.key }),
        valueController: d,
      });
    }
    class Bo {
      constructor(t) {
        (this.onTick_ = this.onTick_.bind(this)),
          (this.reader_ = t.reader),
          (this.target = t.target),
          (this.emitter = new f()),
          (this.value = t.value),
          (this.ticker = t.ticker),
          this.ticker.emitter.on("tick", this.onTick_),
          this.read();
      }
      dispose() {
        this.ticker.dispose();
      }
      read() {
        const t = this.target.read();
        if (void 0 === t) return;
        const e = this.value.rawValue,
          n = this.reader_(t);
        (this.value.rawValue = bn(e, n)),
          this.emitter.emit("update", { rawValue: n, sender: this });
      }
      onTick_(t) {
        this.read();
      }
    }
    function Vo(t, e) {
      return 0 === e ? new ue() : new ce(t, null != e ? e : bo.monitor.defaultInterval);
    }
    function zo(t, e) {
      var n, r, i;
      const o = U,
        s = t.accept(e.target.read(), e.params);
      if (l(s)) return null;
      const a = { target: e.target, initialValue: s.initialValue, params: s.params },
        u = t.binding.reader(a),
        c =
          null !==
            (r =
              null !== (n = o.optional.number(e.params.bufferSize).value) && void 0 !== n
                ? n
                : t.binding.defaultBufferSize && t.binding.defaultBufferSize(s.params)) &&
          void 0 !== r
            ? r
            : 1,
        h = o.optional.number(e.params.interval).value,
        d = new Bo({ reader: u, target: e.target, ticker: Vo(e.document, h), value: gn(c) }),
        p = o.optional.boolean(e.params.disabled).value,
        f = o.optional.boolean(e.params.hidden).value,
        m = t.controller({
          document: e.document,
          params: s.params,
          value: d.value,
          viewProps: Zt.create({ disabled: p, hidden: f }),
        }),
        v =
          null !== (i = o.optional.string(e.params.label).value) && void 0 !== i ? i : e.target.key;
      return new Mt(e.document, {
        binding: d,
        blade: ct(),
        props: R.fromObject({ label: v }),
        valueController: m,
      });
    }
    class Go {
      constructor() {
        this.pluginsMap_ = { blades: [], inputs: [], monitors: [] };
      }
      getAll() {
        return [
          ...this.pluginsMap_.blades,
          ...this.pluginsMap_.inputs,
          ...this.pluginsMap_.monitors,
        ];
      }
      register(t) {
        "blade" === t.type
          ? this.pluginsMap_.blades.unshift(t)
          : "input" === t.type
            ? this.pluginsMap_.inputs.unshift(t)
            : "monitor" === t.type && this.pluginsMap_.monitors.unshift(t);
      }
      createInput(t, e, n) {
        if (l(e.read())) throw new h({ context: { key: e.key }, type: "nomatchingcontroller" });
        const r = this.pluginsMap_.inputs.reduce(
          (r, i) => r || No(i, { document: t, target: e, params: n }),
          null,
        );
        if (r) return r;
        throw new h({ context: { key: e.key }, type: "nomatchingcontroller" });
      }
      createMonitor(t, e, n) {
        const r = this.pluginsMap_.monitors.reduce(
          (r, i) => r || zo(i, { document: t, params: n, target: e }),
          null,
        );
        if (r) return r;
        throw new h({ context: { key: e.key }, type: "nomatchingcontroller" });
      }
      createBlade(t, e) {
        const n = this.pluginsMap_.blades.reduce(
          (n, r) => n || le(r, { document: t, params: e }),
          null,
        );
        if (!n) throw new h({ type: "nomatchingview", context: { params: e } });
        return n;
      }
      createBladeApi(t) {
        if (t instanceof wt) return new xt(t);
        if (t instanceof Mt) return new St(t);
        if (t instanceof Nt) return new Ct(t, this);
        const e = this.pluginsMap_.blades.reduce(
          (e, n) => e || n.api({ controller: t, pool: this }),
          null,
        );
        if (!e) throw h.shouldNeverHappen();
        return e;
      }
    }
    function Ho() {
      const t = new Go();
      return (
        [Qi, ao, vo, _o, Ii, Mi, Si, xi, nr, Eo, Uo, Io, lt, Gt, Xt, ae].forEach((e) => {
          t.register(e);
        }),
        t
      );
    }
    class jo extends n {
      constructor(t) {
        super(t),
          (this.emitter_ = new f()),
          this.controller_.valueController.value.emitter.on("change", (t) => {
            this.emitter_.emit("change", { event: new i(this, t.rawValue) });
          });
      }
      get label() {
        return this.controller_.props.get("label");
      }
      set label(t) {
        this.controller_.props.set("label", t);
      }
      get options() {
        return this.controller_.valueController.props.get("options");
      }
      set options(t) {
        this.controller_.valueController.props.set("options", t);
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
          this.emitter_.on(t, (t) => {
            n(t.event);
          }),
          this
        );
      }
    }
    class Wo extends n {
      constructor(t) {
        super(t),
          (this.emitter_ = new f()),
          this.controller_.valueController.value.emitter.on("change", (t) => {
            this.emitter_.emit("change", { event: new i(this, t.rawValue) });
          });
      }
      get label() {
        return this.controller_.props.get("label");
      }
      set label(t) {
        this.controller_.props.set("label", t);
      }
      get maxValue() {
        return this.controller_.valueController.sliderController.props.get("maxValue");
      }
      set maxValue(t) {
        this.controller_.valueController.sliderController.props.set("maxValue", t);
      }
      get minValue() {
        return this.controller_.valueController.sliderController.props.get("minValue");
      }
      set minValue(t) {
        this.controller_.valueController.sliderController.props.set("minValue", t);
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
          this.emitter_.on(t, (t) => {
            n(t.event);
          }),
          this
        );
      }
    }
    class Ko extends n {
      constructor(t) {
        super(t),
          (this.emitter_ = new f()),
          this.controller_.valueController.value.emitter.on("change", (t) => {
            this.emitter_.emit("change", { event: new i(this, t.rawValue) });
          });
      }
      get label() {
        return this.controller_.props.get("label");
      }
      set label(t) {
        this.controller_.props.set("label", t);
      }
      get formatter() {
        return this.controller_.valueController.props.get("formatter");
      }
      set formatter(t) {
        this.controller_.valueController.props.set("formatter", t);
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
          this.emitter_.on(t, (t) => {
            n(t.event);
          }),
          this
        );
      }
    }
    const qo = {
      id: "list",
      type: "blade",
      accept(t) {
        const e = U,
          n = F(t, {
            options: e.required.custom(Gn),
            value: e.required.raw,
            view: e.required.constant("list"),
            label: e.optional.string,
          });
        return n ? { params: n } : null;
      },
      controller(t) {
        const e = new _e(t.document, {
          props: R.fromObject({ options: Wn(t.params.options) }),
          value: P(t.params.value),
          viewProps: t.viewProps,
        });
        return new Ht(t.document, {
          blade: t.blade,
          props: R.fromObject({ label: t.params.label }),
          valueController: e,
        });
      },
      api(t) {
        return t.controller instanceof Ht && t.controller.valueController instanceof _e
          ? new jo(t.controller)
          : null;
      },
    };
    function Xo(t) {
      return t.reduce((t, e) => Object.assign(t, { [e.presetKey]: e.read() }), {});
    }
    function Yo(t, e) {
      t.forEach((t) => {
        const n = e[t.presetKey];
        void 0 !== n && t.write(n);
      });
    }
    class $o extends Pt {
      constructor(t, e) {
        super(t, e);
      }
      get element() {
        return this.controller_.view.element;
      }
      importPreset(t) {
        Yo(
          this.controller_.rackController.rack.find(wt).map((t) => t.binding.target),
          t,
        ),
          this.refresh();
      }
      exportPreset() {
        return Xo(this.controller_.rackController.rack.find(wt).map((t) => t.binding.target));
      }
      refresh() {
        this.controller_.rackController.rack.find(wt).forEach((t) => {
          t.binding.read();
        }),
          this.controller_.rackController.rack.find(Mt).forEach((t) => {
            t.binding.read();
          });
      }
    }
    class Zo extends zt {
      constructor(t, e) {
        super(t, {
          expanded: e.expanded,
          blade: e.blade,
          props: e.props,
          root: !0,
          viewProps: e.viewProps,
        });
      }
    }
    const Jo = {
        id: "slider",
        type: "blade",
        accept(t) {
          const e = U,
            n = F(t, {
              max: e.required.number,
              min: e.required.number,
              view: e.required.constant("slider"),
              format: e.optional.function,
              label: e.optional.string,
              value: e.optional.number,
            });
          return n ? { params: n } : null;
        },
        controller(t) {
          var e, n;
          const r = null !== (e = t.params.value) && void 0 !== e ? e : 0,
            i = new Vn(t.document, {
              baseStep: 1,
              parser: ln,
              sliderProps: R.fromObject({ maxValue: t.params.max, minValue: t.params.min }),
              textProps: R.fromObject({
                draggingScale: Zn(void 0, r),
                formatter: null !== (n = t.params.format) && void 0 !== n ? n : cn,
              }),
              value: P(r),
              viewProps: t.viewProps,
            });
          return new Ht(t.document, {
            blade: t.blade,
            props: R.fromObject({ label: t.params.label }),
            valueController: i,
          });
        },
        api(t) {
          return t.controller instanceof Ht && t.controller.valueController instanceof Vn
            ? new Wo(t.controller)
            : null;
        },
      },
      Qo = {
        id: "text",
        type: "blade",
        accept(t) {
          const e = U,
            n = F(t, {
              parse: e.required.function,
              value: e.required.raw,
              view: e.required.constant("text"),
              format: e.optional.function,
              label: e.optional.string,
            });
          return n ? { params: n } : null;
        },
        controller(t) {
          var e;
          const n = new Me(t.document, {
            parser: t.params.parse,
            props: R.fromObject({
              formatter: null !== (e = t.params.format) && void 0 !== e ? e : (t) => String(t),
            }),
            value: P(t.params.value),
            viewProps: t.viewProps,
          });
          return new Ht(t.document, {
            blade: t.blade,
            props: R.fromObject({ label: t.params.label }),
            valueController: n,
          });
        },
        api(t) {
          return t.controller instanceof Ht && t.controller.valueController instanceof Me
            ? new Ko(t.controller)
            : null;
        },
      };
    function ts(t) {
      const e = t.createElement("div");
      return e.classList.add(v("dfw")()), t.body && t.body.appendChild(e), e;
    }
    function es(t, e, n) {
      if (t.querySelector(`style[data-tp-style=${e}]`)) return;
      const r = t.createElement("style");
      (r.dataset.tpStyle = e), (r.textContent = n), t.head.appendChild(r);
    }
    class ns extends $o {
      constructor(t) {
        var e;
        const n = t || {},
          r = null !== (e = n.document) && void 0 !== e ? e : X(),
          i = Ho();
        super(
          new Zo(r, {
            expanded: n.expanded,
            blade: ct(),
            props: R.fromObject({ title: n.title }),
            viewProps: Zt.create(),
          }),
          i,
        ),
          (this.pool_ = i),
          (this.containerElem_ = n.container || ts(r)),
          this.containerElem_.appendChild(this.element),
          (this.doc_ = r),
          (this.usesDefaultWrapper_ = !n.container),
          this.setUpDefaultPlugins_();
      }
      get document() {
        if (!this.doc_) throw h.alreadyDisposed();
        return this.doc_;
      }
      dispose() {
        const t = this.containerElem_;
        if (!t) throw h.alreadyDisposed();
        if (this.usesDefaultWrapper_) {
          const e = t.parentElement;
          e && e.removeChild(t);
        }
        (this.containerElem_ = null), (this.doc_ = null), super.dispose();
      }
      registerPlugin(t) {
        ("plugin" in t ? [t.plugin] : "plugins" in t ? t.plugins : []).forEach((t) => {
          this.pool_.register(t), this.embedPluginStyle_(t);
        });
      }
      embedPluginStyle_(t) {
        t.css && es(this.document, `plugin-${t.id}`, t.css);
      }
      setUpDefaultPlugins_() {
        es(
          this.document,
          "default",
          ".tp-lstv_s,.tp-btnv_b,.tp-p2dv_b,.tp-colswv_sw,.tp-p2dpv_p,.tp-txtv_i,.tp-grlv_g,.tp-sglv_i,.tp-mllv_i,.tp-fldv_b,.tp-rotv_b,.tp-ckbv_i,.tp-coltxtv_ms,.tp-tbiv_b{-webkit-appearance:none;-moz-appearance:none;appearance:none;background-color:transparent;border-width:0;font-family:inherit;font-size:inherit;font-weight:inherit;margin:0;outline:none;padding:0}.tp-lstv_s,.tp-btnv_b,.tp-p2dv_b{background-color:var(--btn-bg);border-radius:var(--elm-br);color:var(--btn-fg);cursor:pointer;display:block;font-weight:bold;height:var(--bld-us);line-height:var(--bld-us);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.tp-lstv_s:hover,.tp-btnv_b:hover,.tp-p2dv_b:hover{background-color:var(--btn-bg-h)}.tp-lstv_s:focus,.tp-btnv_b:focus,.tp-p2dv_b:focus{background-color:var(--btn-bg-f)}.tp-lstv_s:active,.tp-btnv_b:active,.tp-p2dv_b:active{background-color:var(--btn-bg-a)}.tp-lstv_s:disabled,.tp-btnv_b:disabled,.tp-p2dv_b:disabled{opacity:0.5}.tp-colswv_sw,.tp-p2dpv_p,.tp-txtv_i{background-color:var(--in-bg);border-radius:var(--elm-br);box-sizing:border-box;color:var(--in-fg);font-family:inherit;height:var(--bld-us);line-height:var(--bld-us);min-width:0;width:100%}.tp-colswv_sw:hover,.tp-p2dpv_p:hover,.tp-txtv_i:hover{background-color:var(--in-bg-h)}.tp-colswv_sw:focus,.tp-p2dpv_p:focus,.tp-txtv_i:focus{background-color:var(--in-bg-f)}.tp-colswv_sw:active,.tp-p2dpv_p:active,.tp-txtv_i:active{background-color:var(--in-bg-a)}.tp-colswv_sw:disabled,.tp-p2dpv_p:disabled,.tp-txtv_i:disabled{opacity:0.5}.tp-grlv_g,.tp-sglv_i,.tp-mllv_i{background-color:var(--mo-bg);border-radius:var(--elm-br);box-sizing:border-box;color:var(--mo-fg);height:var(--bld-us);width:100%}.tp-rotv{--font-family: var(--tp-font-family, Roboto Mono,Source Code Pro,Menlo,Courier,monospace);--bs-br: var(--tp-base-border-radius, 6px);--cnt-h-p: var(--tp-container-horizontal-padding, 4px);--cnt-v-p: var(--tp-container-vertical-padding, 4px);--elm-br: var(--tp-element-border-radius, 2px);--bld-s: var(--tp-blade-spacing, 4px);--bld-us: var(--tp-blade-unit-size, 20px);--bs-bg: var(--tp-base-background-color, #2f3137);--bs-sh: var(--tp-base-shadow-color, rgba(0,0,0,0.2));--btn-bg: var(--tp-button-background-color, #adafb8);--btn-bg-a: var(--tp-button-background-color-active, #d6d7db);--btn-bg-f: var(--tp-button-background-color-focus, #c8cad0);--btn-bg-h: var(--tp-button-background-color-hover, #bbbcc4);--btn-fg: var(--tp-button-foreground-color, #2f3137);--cnt-bg: var(--tp-container-background-color, rgba(187,188,196,0.1));--cnt-bg-a: var(--tp-container-background-color-active, rgba(187,188,196,0.25));--cnt-bg-f: var(--tp-container-background-color-focus, rgba(187,188,196,0.2));--cnt-bg-h: var(--tp-container-background-color-hover, rgba(187,188,196,0.15));--cnt-fg: var(--tp-container-foreground-color, #bbbcc4);--in-bg: var(--tp-input-background-color, rgba(0,0,0,0.2));--in-bg-a: var(--tp-input-background-color-active, rgba(0,0,0,0.35));--in-bg-f: var(--tp-input-background-color-focus, rgba(0,0,0,0.3));--in-bg-h: var(--tp-input-background-color-hover, rgba(0,0,0,0.25));--in-fg: var(--tp-input-foreground-color, #bbbcc4);--lbl-fg: var(--tp-label-foreground-color, rgba(187,188,196,0.7));--mo-bg: var(--tp-monitor-background-color, rgba(0,0,0,0.2));--mo-fg: var(--tp-monitor-foreground-color, rgba(187,188,196,0.7));--grv-fg: var(--tp-groove-foreground-color, rgba(0,0,0,0.2))}.tp-fldv_c>.tp-cntv.tp-v-lst,.tp-tabv_c .tp-brkv>.tp-cntv.tp-v-lst,.tp-rotv_c>.tp-cntv.tp-v-lst{margin-bottom:calc(-1 * var(--cnt-v-p))}.tp-fldv_c>.tp-fldv.tp-v-lst .tp-fldv_c,.tp-tabv_c .tp-brkv>.tp-fldv.tp-v-lst .tp-fldv_c,.tp-rotv_c>.tp-fldv.tp-v-lst .tp-fldv_c{border-bottom-left-radius:0}.tp-fldv_c>.tp-fldv.tp-v-lst .tp-fldv_b,.tp-tabv_c .tp-brkv>.tp-fldv.tp-v-lst .tp-fldv_b,.tp-rotv_c>.tp-fldv.tp-v-lst .tp-fldv_b{border-bottom-left-radius:0}.tp-fldv_c>*:not(.tp-v-fst),.tp-tabv_c .tp-brkv>*:not(.tp-v-fst),.tp-rotv_c>*:not(.tp-v-fst){margin-top:var(--bld-s)}.tp-fldv_c>.tp-sprv:not(.tp-v-fst),.tp-tabv_c .tp-brkv>.tp-sprv:not(.tp-v-fst),.tp-rotv_c>.tp-sprv:not(.tp-v-fst),.tp-fldv_c>.tp-cntv:not(.tp-v-fst),.tp-tabv_c .tp-brkv>.tp-cntv:not(.tp-v-fst),.tp-rotv_c>.tp-cntv:not(.tp-v-fst){margin-top:var(--cnt-v-p)}.tp-fldv_c>.tp-sprv+*:not(.tp-v-hidden),.tp-tabv_c .tp-brkv>.tp-sprv+*:not(.tp-v-hidden),.tp-rotv_c>.tp-sprv+*:not(.tp-v-hidden),.tp-fldv_c>.tp-cntv+*:not(.tp-v-hidden),.tp-tabv_c .tp-brkv>.tp-cntv+*:not(.tp-v-hidden),.tp-rotv_c>.tp-cntv+*:not(.tp-v-hidden){margin-top:var(--cnt-v-p)}.tp-fldv_c>.tp-sprv:not(.tp-v-hidden)+.tp-sprv,.tp-tabv_c .tp-brkv>.tp-sprv:not(.tp-v-hidden)+.tp-sprv,.tp-rotv_c>.tp-sprv:not(.tp-v-hidden)+.tp-sprv,.tp-fldv_c>.tp-cntv:not(.tp-v-hidden)+.tp-cntv,.tp-tabv_c .tp-brkv>.tp-cntv:not(.tp-v-hidden)+.tp-cntv,.tp-rotv_c>.tp-cntv:not(.tp-v-hidden)+.tp-cntv{margin-top:0}.tp-fldv_c>.tp-cntv,.tp-tabv_c .tp-brkv>.tp-cntv{margin-left:4px}.tp-fldv_c>.tp-fldv>.tp-fldv_b,.tp-tabv_c .tp-brkv>.tp-fldv>.tp-fldv_b{border-top-left-radius:var(--elm-br);border-bottom-left-radius:var(--elm-br)}.tp-fldv_c>.tp-fldv.tp-fldv-expanded>.tp-fldv_b,.tp-tabv_c .tp-brkv>.tp-fldv.tp-fldv-expanded>.tp-fldv_b{border-bottom-left-radius:0}.tp-fldv_c .tp-fldv>.tp-fldv_c,.tp-tabv_c .tp-brkv .tp-fldv>.tp-fldv_c{border-bottom-left-radius:var(--elm-br)}.tp-fldv_c>.tp-tabv>.tp-tabv_i,.tp-tabv_c .tp-brkv>.tp-tabv>.tp-tabv_i{border-top-left-radius:var(--elm-br)}.tp-fldv_c .tp-tabv>.tp-tabv_c,.tp-tabv_c .tp-brkv .tp-tabv>.tp-tabv_c{border-bottom-left-radius:var(--elm-br)}.tp-fldv_b,.tp-rotv_b{background-color:var(--cnt-bg);color:var(--cnt-fg);cursor:pointer;display:block;height:calc(var(--bld-us) + 4px);line-height:calc(var(--bld-us) + 4px);overflow:hidden;padding-left:calc(var(--cnt-h-p) + 8px);padding-right:calc(2px * 2 + var(--bld-us) + var(--cnt-h-p));position:relative;text-align:left;text-overflow:ellipsis;white-space:nowrap;width:100%;transition:border-radius .2s ease-in-out .2s}.tp-fldv_b:hover,.tp-rotv_b:hover{background-color:var(--cnt-bg-h)}.tp-fldv_b:focus,.tp-rotv_b:focus{background-color:var(--cnt-bg-f)}.tp-fldv_b:active,.tp-rotv_b:active{background-color:var(--cnt-bg-a)}.tp-fldv_b:disabled,.tp-rotv_b:disabled{opacity:0.5}.tp-fldv_m,.tp-rotv_m{background:linear-gradient(to left, var(--cnt-fg), var(--cnt-fg) 2px, transparent 2px, transparent 4px, var(--cnt-fg) 4px);border-radius:2px;bottom:0;content:'';display:block;height:6px;right:calc(var(--cnt-h-p) + (var(--bld-us) + 4px - 6px) / 2 - 2px);margin:auto;opacity:0.5;position:absolute;top:0;transform:rotate(90deg);transition:transform .2s ease-in-out;width:6px}.tp-fldv.tp-fldv-expanded>.tp-fldv_b>.tp-fldv_m,.tp-rotv.tp-rotv-expanded .tp-rotv_m{transform:none}.tp-fldv_c,.tp-rotv_c{box-sizing:border-box;height:0;opacity:0;overflow:hidden;padding-bottom:0;padding-top:0;position:relative;transition:height .2s ease-in-out,opacity .2s linear,padding .2s ease-in-out}.tp-fldv.tp-fldv-cpl:not(.tp-fldv-expanded)>.tp-fldv_c,.tp-rotv.tp-rotv-cpl:not(.tp-rotv-expanded) .tp-rotv_c{display:none}.tp-fldv.tp-fldv-expanded>.tp-fldv_c,.tp-rotv.tp-rotv-expanded .tp-rotv_c{opacity:1;padding-bottom:var(--cnt-v-p);padding-top:var(--cnt-v-p);transform:none;overflow:visible;transition:height .2s ease-in-out,opacity .2s linear .2s,padding .2s ease-in-out}.tp-coltxtv_m,.tp-lstv{position:relative}.tp-lstv_s{padding:0 20px 0 4px;width:100%}.tp-coltxtv_mm,.tp-lstv_m{bottom:0;margin:auto;pointer-events:none;position:absolute;right:2px;top:0}.tp-coltxtv_mm svg,.tp-lstv_m svg{bottom:0;height:16px;margin:auto;position:absolute;right:0;top:0;width:16px}.tp-coltxtv_mm svg path,.tp-lstv_m svg path{fill:currentColor}.tp-coltxtv_w,.tp-pndtxtv{display:flex}.tp-coltxtv_c,.tp-pndtxtv_a{width:100%}.tp-coltxtv_c+.tp-coltxtv_c,.tp-pndtxtv_a+.tp-coltxtv_c,.tp-coltxtv_c+.tp-pndtxtv_a,.tp-pndtxtv_a+.tp-pndtxtv_a{margin-left:2px}.tp-btnv_b{width:100%}.tp-btnv_t{text-align:center}.tp-ckbv_l{display:block;position:relative}.tp-ckbv_i{left:0;opacity:0;position:absolute;top:0}.tp-ckbv_w{background-color:var(--in-bg);border-radius:var(--elm-br);cursor:pointer;display:block;height:var(--bld-us);position:relative;width:var(--bld-us)}.tp-ckbv_w svg{bottom:0;display:block;height:16px;left:0;margin:auto;opacity:0;position:absolute;right:0;top:0;width:16px}.tp-ckbv_w svg path{fill:none;stroke:var(--in-fg);stroke-width:2}.tp-ckbv_i:hover+.tp-ckbv_w{background-color:var(--in-bg-h)}.tp-ckbv_i:focus+.tp-ckbv_w{background-color:var(--in-bg-f)}.tp-ckbv_i:active+.tp-ckbv_w{background-color:var(--in-bg-a)}.tp-ckbv_i:checked+.tp-ckbv_w svg{opacity:1}.tp-ckbv.tp-v-disabled .tp-ckbv_w{opacity:0.5}.tp-colv{position:relative}.tp-colv_h{display:flex}.tp-colv_s{flex-grow:0;flex-shrink:0;width:var(--bld-us)}.tp-colv_t{flex:1;margin-left:4px}.tp-colv_p{height:0;margin-top:0;opacity:0;overflow:hidden;transition:height .2s ease-in-out,opacity .2s linear,margin .2s ease-in-out}.tp-colv.tp-colv-cpl .tp-colv_p{overflow:visible}.tp-colv.tp-colv-expanded .tp-colv_p{margin-top:var(--bld-s);opacity:1}.tp-colv .tp-popv{left:calc(-1 * var(--cnt-h-p));right:calc(-1 * var(--cnt-h-p));top:var(--bld-us)}.tp-colpv_h,.tp-colpv_ap{margin-left:6px;margin-right:6px}.tp-colpv_h{margin-top:var(--bld-s)}.tp-colpv_rgb{display:flex;margin-top:var(--bld-s);width:100%}.tp-colpv_a{display:flex;margin-top:var(--cnt-v-p);padding-top:calc(var(--cnt-v-p) + 2px);position:relative}.tp-colpv_a:before{background-color:var(--grv-fg);content:'';height:2px;left:calc(-1 * var(--cnt-h-p));position:absolute;right:calc(-1 * var(--cnt-h-p));top:0}.tp-colpv_ap{align-items:center;display:flex;flex:3}.tp-colpv_at{flex:1;margin-left:4px}.tp-svpv{border-radius:var(--elm-br);outline:none;overflow:hidden;position:relative}.tp-svpv_c{cursor:crosshair;display:block;height:calc(var(--bld-us) * 4);width:100%}.tp-svpv_m{border-radius:100%;border:rgba(255,255,255,0.75) solid 2px;box-sizing:border-box;filter:drop-shadow(0 0 1px rgba(0,0,0,0.3));height:12px;margin-left:-6px;margin-top:-6px;pointer-events:none;position:absolute;width:12px}.tp-svpv:focus .tp-svpv_m{border-color:#fff}.tp-hplv{cursor:pointer;height:var(--bld-us);outline:none;position:relative}.tp-hplv_c{background-image:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAAABCAYAAABubagXAAAAQ0lEQVQoU2P8z8Dwn0GCgQEDi2OK/RBgYHjBgIpfovFh8j8YBIgzFGQxuqEgPhaDOT5gOhPkdCxOZeBg+IDFZZiGAgCaSSMYtcRHLgAAAABJRU5ErkJggg==);background-position:left top;background-repeat:no-repeat;background-size:100% 100%;border-radius:2px;display:block;height:4px;left:0;margin-top:-2px;position:absolute;top:50%;width:100%}.tp-hplv_m{border-radius:var(--elm-br);border:rgba(255,255,255,0.75) solid 2px;box-shadow:0 0 2px rgba(0,0,0,0.1);box-sizing:border-box;height:12px;left:50%;margin-left:-6px;margin-top:-6px;pointer-events:none;position:absolute;top:50%;width:12px}.tp-hplv:focus .tp-hplv_m{border-color:#fff}.tp-aplv{cursor:pointer;height:var(--bld-us);outline:none;position:relative;width:100%}.tp-aplv_b{background-color:#fff;background-image:linear-gradient(to top right, #ddd 25%, transparent 25%, transparent 75%, #ddd 75%),linear-gradient(to top right, #ddd 25%, transparent 25%, transparent 75%, #ddd 75%);background-size:4px 4px;background-position:0 0,2px 2px;border-radius:2px;display:block;height:4px;left:0;margin-top:-2px;overflow:hidden;position:absolute;top:50%;width:100%}.tp-aplv_c{bottom:0;left:0;position:absolute;right:0;top:0}.tp-aplv_m{background-color:#fff;background-image:linear-gradient(to top right, #ddd 25%, transparent 25%, transparent 75%, #ddd 75%),linear-gradient(to top right, #ddd 25%, transparent 25%, transparent 75%, #ddd 75%);background-size:12px 12px;background-position:0 0,6px 6px;border-radius:var(--elm-br);box-shadow:0 0 2px rgba(0,0,0,0.1);height:12px;left:50%;margin-left:-6px;margin-top:-6px;overflow:hidden;pointer-events:none;position:absolute;top:50%;width:12px}.tp-aplv_p{border-radius:var(--elm-br);border:rgba(255,255,255,0.75) solid 2px;box-sizing:border-box;bottom:0;left:0;position:absolute;right:0;top:0}.tp-aplv:focus .tp-aplv_p{border-color:#fff}.tp-colswv{background-color:#fff;background-image:linear-gradient(to top right, #ddd 25%, transparent 25%, transparent 75%, #ddd 75%),linear-gradient(to top right, #ddd 25%, transparent 25%, transparent 75%, #ddd 75%);background-size:10px 10px;background-position:0 0,5px 5px;border-radius:var(--elm-br)}.tp-colswv.tp-v-disabled{opacity:0.5}.tp-colswv_b{-webkit-appearance:none;-moz-appearance:none;appearance:none;background-color:transparent;border-width:0;cursor:pointer;display:block;height:var(--bld-us);left:0;margin:0;outline:none;padding:0;position:absolute;top:0;width:var(--bld-us)}.tp-colswv_b:focus::after{border:rgba(255,255,255,0.75) solid 2px;border-radius:var(--elm-br);bottom:0;content:'';display:block;left:0;position:absolute;right:0;top:0}.tp-coltxtv{display:flex;width:100%}.tp-coltxtv_m{margin-right:4px}.tp-coltxtv_ms{border-radius:var(--elm-br);color:var(--lbl-fg);cursor:pointer;height:var(--bld-us);line-height:var(--bld-us);padding:0 18px 0 4px}.tp-coltxtv_ms:hover{background-color:var(--in-bg-h)}.tp-coltxtv_ms:focus{background-color:var(--in-bg-f)}.tp-coltxtv_ms:active{background-color:var(--in-bg-a)}.tp-coltxtv_mm{color:var(--lbl-fg)}.tp-coltxtv_w{flex:1}.tp-dfwv{position:absolute;top:8px;right:8px;width:256px}.tp-fldv.tp-fldv-not .tp-fldv_b{display:none}.tp-fldv_c{border-left:var(--cnt-bg) solid 4px}.tp-fldv_b:hover+.tp-fldv_c{border-left-color:var(--cnt-bg-h)}.tp-fldv_b:focus+.tp-fldv_c{border-left-color:var(--cnt-bg-f)}.tp-fldv_b:active+.tp-fldv_c{border-left-color:var(--cnt-bg-a)}.tp-grlv{position:relative}.tp-grlv_g{display:block;height:calc(var(--bld-us) * 3)}.tp-grlv_g polyline{fill:none;stroke:var(--mo-fg);stroke-linejoin:round}.tp-grlv_t{margin-top:-4px;transition:left 0.05s, top 0.05s;visibility:hidden}.tp-grlv_t.tp-grlv_t-a{visibility:visible}.tp-grlv_t.tp-grlv_t-in{transition:none}.tp-grlv.tp-v-disabled .tp-grlv_g{opacity:0.5}.tp-grlv .tp-ttv{background-color:var(--mo-fg)}.tp-grlv .tp-ttv::before{border-top-color:var(--mo-fg)}.tp-lblv{align-items:center;display:flex;line-height:1.3;padding-left:var(--cnt-h-p);padding-right:var(--cnt-h-p)}.tp-lblv.tp-lblv-nol{display:block}.tp-lblv_l{color:var(--lbl-fg);flex:1;-webkit-hyphens:auto;-ms-hyphens:auto;hyphens:auto;overflow:hidden;padding-left:4px;padding-right:16px}.tp-lblv.tp-v-disabled .tp-lblv_l{opacity:0.5}.tp-lblv.tp-lblv-nol .tp-lblv_l{display:none}.tp-lblv_v{align-self:flex-start;flex-grow:0;flex-shrink:0;width:160px}.tp-lblv.tp-lblv-nol .tp-lblv_v{width:100%}.tp-lstv_s{padding:0 20px 0 4px;width:100%}.tp-lstv_m{color:var(--btn-fg)}.tp-sglv_i{padding:0 4px}.tp-sglv.tp-v-disabled .tp-sglv_i{opacity:0.5}.tp-mllv_i{display:block;height:calc(var(--bld-us) * 3);line-height:var(--bld-us);padding:0 4px;resize:none;white-space:pre}.tp-mllv.tp-v-disabled .tp-mllv_i{opacity:0.5}.tp-p2dv{position:relative}.tp-p2dv_h{display:flex}.tp-p2dv_b{height:var(--bld-us);margin-right:4px;position:relative;width:var(--bld-us)}.tp-p2dv_b svg{display:block;height:16px;left:50%;margin-left:-8px;margin-top:-8px;position:absolute;top:50%;width:16px}.tp-p2dv_b svg path{stroke:currentColor;stroke-width:2}.tp-p2dv_b svg circle{fill:currentColor}.tp-p2dv_t{flex:1}.tp-p2dv_p{height:0;margin-top:0;opacity:0;overflow:hidden;transition:height .2s ease-in-out,opacity .2s linear,margin .2s ease-in-out}.tp-p2dv.tp-p2dv-expanded .tp-p2dv_p{margin-top:var(--bld-s);opacity:1}.tp-p2dv .tp-popv{left:calc(-1 * var(--cnt-h-p));right:calc(-1 * var(--cnt-h-p));top:var(--bld-us)}.tp-p2dpv{padding-left:calc(var(--bld-us) + 4px)}.tp-p2dpv_p{cursor:crosshair;height:0;overflow:hidden;padding-bottom:100%;position:relative}.tp-p2dpv_g{display:block;height:100%;left:0;pointer-events:none;position:absolute;top:0;width:100%}.tp-p2dpv_ax{opacity:0.1;stroke:var(--in-fg);stroke-dasharray:1}.tp-p2dpv_l{opacity:0.5;stroke:var(--in-fg);stroke-dasharray:1}.tp-p2dpv_m{border:var(--in-fg) solid 1px;border-radius:50%;box-sizing:border-box;height:4px;margin-left:-2px;margin-top:-2px;position:absolute;width:4px}.tp-p2dpv_p:focus .tp-p2dpv_m{background-color:var(--in-fg);border-width:0}.tp-popv{background-color:var(--bs-bg);border-radius:6px;box-shadow:0 2px 4px var(--bs-sh);display:none;max-width:168px;padding:var(--cnt-v-p) var(--cnt-h-p);position:absolute;visibility:hidden;z-index:1000}.tp-popv.tp-popv-v{display:block;visibility:visible}.tp-sprv_r{background-color:var(--grv-fg);border-width:0;display:block;height:2px;margin:0;width:100%}.tp-sldv.tp-v-disabled{opacity:0.5}.tp-sldv_t{box-sizing:border-box;cursor:pointer;height:var(--bld-us);margin:0 6px;outline:none;position:relative}.tp-sldv_t::before{background-color:var(--in-bg);border-radius:1px;bottom:0;content:'';display:block;height:2px;left:0;margin:auto;position:absolute;right:0;top:0}.tp-sldv_k{height:100%;left:0;position:absolute;top:0}.tp-sldv_k::before{background-color:var(--in-fg);border-radius:1px;bottom:0;content:'';display:block;height:2px;left:0;margin-bottom:auto;margin-top:auto;position:absolute;right:0;top:0}.tp-sldv_k::after{background-color:var(--btn-bg);border-radius:var(--elm-br);bottom:0;content:'';display:block;height:12px;margin-bottom:auto;margin-top:auto;position:absolute;right:-6px;top:0;width:12px}.tp-sldv_t:hover .tp-sldv_k::after{background-color:var(--btn-bg-h)}.tp-sldv_t:focus .tp-sldv_k::after{background-color:var(--btn-bg-f)}.tp-sldv_t:active .tp-sldv_k::after{background-color:var(--btn-bg-a)}.tp-sldtxtv{display:flex}.tp-sldtxtv_s{flex:2}.tp-sldtxtv_t{flex:1;margin-left:4px}.tp-tabv.tp-v-disabled{opacity:0.5}.tp-tabv_i{align-items:flex-end;display:flex;overflow:hidden}.tp-tabv.tp-tabv-nop .tp-tabv_i{height:calc(var(--bld-us) + 4px);position:relative}.tp-tabv.tp-tabv-nop .tp-tabv_i::before{background-color:var(--cnt-bg);bottom:0;content:'';height:2px;left:0;position:absolute;right:0}.tp-tabv_c{border-left:var(--cnt-bg) solid 4px;padding-bottom:var(--cnt-v-p);padding-top:var(--cnt-v-p)}.tp-tbiv{flex:1;min-width:0;position:relative}.tp-tbiv+.tp-tbiv{margin-left:2px}.tp-tbiv+.tp-tbiv::before{background-color:var(--cnt-bg);bottom:0;content:'';height:2px;left:-2px;position:absolute;width:2px}.tp-tbiv_b{background-color:var(--cnt-bg);display:block;padding-left:calc(var(--cnt-h-p) + 4px);padding-right:calc(var(--cnt-h-p) + 4px);width:100%}.tp-tbiv_b:hover{background-color:var(--cnt-bg-h)}.tp-tbiv_b:focus{background-color:var(--cnt-bg-f)}.tp-tbiv_b:active{background-color:var(--cnt-bg-a)}.tp-tbiv_b:disabled{opacity:0.5}.tp-tbiv_t{color:var(--cnt-fg);height:calc(var(--bld-us) + 4px);line-height:calc(var(--bld-us) + 4px);opacity:0.5;overflow:hidden;text-overflow:ellipsis}.tp-tbiv.tp-tbiv-sel .tp-tbiv_t{opacity:1}.tp-txtv{position:relative}.tp-txtv_i{padding:0 4px}.tp-txtv.tp-txtv-fst .tp-txtv_i{border-bottom-right-radius:0;border-top-right-radius:0}.tp-txtv.tp-txtv-mid .tp-txtv_i{border-radius:0}.tp-txtv.tp-txtv-lst .tp-txtv_i{border-bottom-left-radius:0;border-top-left-radius:0}.tp-txtv.tp-txtv-num .tp-txtv_i{text-align:right}.tp-txtv.tp-txtv-drg .tp-txtv_i{opacity:0.3}.tp-txtv_k{cursor:pointer;height:100%;left:-3px;position:absolute;top:0;width:12px}.tp-txtv_k::before{background-color:var(--in-fg);border-radius:1px;bottom:0;content:'';height:calc(var(--bld-us) - 4px);left:50%;margin-bottom:auto;margin-left:-1px;margin-top:auto;opacity:0.1;position:absolute;top:0;transition:border-radius 0.1s, height 0.1s, transform 0.1s, width 0.1s;width:2px}.tp-txtv_k:hover::before,.tp-txtv.tp-txtv-drg .tp-txtv_k::before{opacity:1}.tp-txtv.tp-txtv-drg .tp-txtv_k::before{border-radius:50%;height:4px;transform:translateX(-1px);width:4px}.tp-txtv_g{bottom:0;display:block;height:8px;left:50%;margin:auto;overflow:visible;pointer-events:none;position:absolute;top:0;visibility:hidden;width:100%}.tp-txtv.tp-txtv-drg .tp-txtv_g{visibility:visible}.tp-txtv_gb{fill:none;stroke:var(--in-fg);stroke-dasharray:1}.tp-txtv_gh{fill:none;stroke:var(--in-fg)}.tp-txtv .tp-ttv{margin-left:6px;visibility:hidden}.tp-txtv.tp-txtv-drg .tp-ttv{visibility:visible}.tp-ttv{background-color:var(--in-fg);border-radius:var(--elm-br);color:var(--bs-bg);padding:2px 4px;pointer-events:none;position:absolute;transform:translate(-50%, -100%)}.tp-ttv::before{border-color:var(--in-fg) transparent transparent transparent;border-style:solid;border-width:2px;box-sizing:border-box;content:'';font-size:0.9em;height:4px;left:50%;margin-left:-2px;position:absolute;top:100%;width:4px}.tp-rotv{background-color:var(--bs-bg);border-radius:var(--bs-br);box-shadow:0 2px 4px var(--bs-sh);font-family:var(--font-family);font-size:11px;font-weight:500;line-height:1;text-align:left}.tp-rotv_b{border-bottom-left-radius:var(--bs-br);border-bottom-right-radius:var(--bs-br);border-top-left-radius:var(--bs-br);border-top-right-radius:var(--bs-br);padding-left:calc(2px * 2 + var(--bld-us) + var(--cnt-h-p));text-align:center}.tp-rotv.tp-rotv-expanded .tp-rotv_b{border-bottom-left-radius:0;border-bottom-right-radius:0}.tp-rotv.tp-rotv-not .tp-rotv_b{display:none}.tp-rotv_c>.tp-fldv.tp-v-lst>.tp-fldv_c,.tp-rotv_c>.tp-tabv.tp-v-lst>.tp-tabv_c{border-bottom-left-radius:var(--bs-br);border-bottom-right-radius:var(--bs-br)}.tp-rotv_c>.tp-fldv.tp-v-lst:not(.tp-fldv-expanded)>.tp-fldv_b{border-bottom-left-radius:var(--bs-br);border-bottom-right-radius:var(--bs-br)}.tp-rotv_c .tp-fldv.tp-v-vlst:not(.tp-fldv-expanded)>.tp-fldv_b{border-bottom-right-radius:var(--bs-br)}.tp-rotv.tp-rotv-not .tp-rotv_c>.tp-fldv.tp-v-fst{margin-top:calc(-1 * var(--cnt-v-p))}.tp-rotv.tp-rotv-not .tp-rotv_c>.tp-fldv.tp-v-fst>.tp-fldv_b{border-top-left-radius:var(--bs-br);border-top-right-radius:var(--bs-br)}.tp-rotv.tp-rotv-not .tp-rotv_c>.tp-tabv.tp-v-fst{margin-top:calc(-1 * var(--cnt-v-p))}.tp-rotv.tp-rotv-not .tp-rotv_c>.tp-tabv.tp-v-fst>.tp-tabv_i{border-top-left-radius:var(--bs-br);border-top-right-radius:var(--bs-br)}.tp-rotv.tp-v-disabled,.tp-rotv .tp-v-disabled{pointer-events:none}.tp-rotv.tp-v-hidden,.tp-rotv .tp-v-hidden{display:none}",
        ),
          this.pool_.getAll().forEach((t) => {
            this.embedPluginStyle_(t);
          }),
          this.registerPlugin({ plugins: [Jo, qo, ae, Qo] });
      }
    }
    const rs = new e("3.0.5");
    (t.BladeApi = n),
      (t.ButtonApi = p),
      (t.FolderApi = Pt),
      (t.InputBindingApi = xt),
      (t.ListApi = jo),
      (t.MonitorBindingApi = St),
      (t.Pane = ns),
      (t.SeparatorApi = jt),
      (t.SliderApi = Wo),
      (t.TabApi = re),
      (t.TabPageApi = ne),
      (t.TextApi = Ko),
      (t.TpChangeEvent = i),
      (t.VERSION = rs),
      Object.defineProperty(t, "__esModule", { value: !0 });
  })(e);
};
