// webpack module 670
const __module = function (t, e) {
  !(function (t) {
    "use strict";
    function e(t) {
      return t;
    }
    const n = "tp";
    function r(t) {
      return (e, r) => [n, "-", t, "v", e ? `_${e}` : "", r ? `-${r}` : ""].join("");
    }
    function i(t, n) {
      return e(
        Object.keys(n).reduce((e, r) => {
          if (void 0 === e) return;
          const i = (0, n[r])(t[r]);
          return i.succeeded ? Object.assign(Object.assign({}, e), { [r]: i.value }) : void 0;
        }, {}),
      );
    }
    function o(t, e) {
      return t.reduce((t, n) => {
        if (void 0 === t) return;
        const r = e(n);
        return r.succeeded && void 0 !== r.value ? [...t, r.value] : void 0;
      }, []);
    }
    function s(t) {
      return null !== t && "object" == typeof t;
    }
    function a(t) {
      return (e) => (n) => {
        if (!e && void 0 === n) return { succeeded: !1, value: void 0 };
        if (e && void 0 === n) return { succeeded: !0, value: void 0 };
        const r = t(n);
        return void 0 !== r ? { succeeded: !0, value: r } : { succeeded: !1, value: void 0 };
      };
    }
    function l(t) {
      return {
        custom: (e) => a(e)(t),
        boolean: a((t) => ("boolean" == typeof t ? t : void 0))(t),
        number: a((t) => ("number" == typeof t ? t : void 0))(t),
        string: a((t) => ("string" == typeof t ? t : void 0))(t),
        function: a((t) => ("function" == typeof t ? t : void 0))(t),
        constant: (e) => a((t) => (t === e ? e : void 0))(t),
        raw: a((t) => t)(t),
        object: (e) =>
          a((t) => {
            if (s(t)) return i(t, e);
          })(t),
        array: (e) =>
          a((t) => {
            if (Array.isArray(t)) return o(t, e);
          })(t),
      };
    }
    const u = { optional: l(!0), required: l(!1) };
    function c(t, e) {
      const n = u.required.object(e)(t);
      return n.succeeded ? n.value : void 0;
    }
    function h(t, e, n, r) {
      function i(t) {
        return t instanceof n
          ? t
          : new n(function (e) {
              e(t);
            });
      }
      return new (n || (n = Promise))(function (n, o) {
        function s(t) {
          try {
            l(r.next(t));
          } catch (t) {
            o(t);
          }
        }
        function a(t) {
          try {
            l(r.throw(t));
          } catch (t) {
            o(t);
          }
        }
        function l(t) {
          t.done ? n(t.value) : i(t.value).then(s, a);
        }
        l((r = r.apply(t, e || [])).next());
      });
    }
    function d() {
      const t = document.createElement("canvas");
      (t.width = 128), (t.height = 64);
      const e = t.getContext("2d");
      return (
        (e.fillStyle = "#222"),
        e.fillRect(0, 0, t.width, t.height),
        (e.fillStyle = "#ddd"),
        (e.font = "monospaced"),
        (e.textAlign = "center"),
        (e.textBaseline = "middle"),
        e.fillText("No image", 0.5 * t.width, 0.5 * t.height),
        new Promise((e) => {
          t.toBlob((t) => {
            const n = new Image();
            (n.src = URL.createObjectURL(t)),
              (n.onload = () => {
                e(n);
              });
          });
        })
      );
    }
    function p(t) {
      return h(this, void 0, void 0, function* () {
        const e = new Image();
        return (
          (e.crossOrigin = "anonymous"),
          new Promise((n) => {
            (e.src = t),
              (e.onload = () => {
                n(e);
              });
          })
        );
      });
    }
    function f(t) {
      const e = document.createElement("canvas");
      (e.width = t.width), (e.height = t.height), e.getContext("2d").drawImage(t, 0, 0);
      const n = new Image();
      return new Promise((t) => {
        e.toBlob((e) => {
          (n.src = URL.createObjectURL(e)),
            (n.onload = () => {
              t(n);
            });
        });
      });
    }
    const m = r("img");
    class v {
      constructor(t, e) {
        (this.element = t.createElement("div")),
          this.element.classList.add(m()),
          e.viewProps.bindClassModifiers(this.element),
          (this.input = t.createElement("input")),
          this.input.classList.add(m("input")),
          this.input.setAttribute("type", "file"),
          this.input.setAttribute("accept", e.extensions.join(",")),
          this.element.appendChild(this.input),
          (this.image_ = t.createElement("img")),
          this.image_.classList.add(m("image")),
          this.image_.classList.add(m(`image_${e.imageFit}`)),
          this.element.classList.add(m("area_root")),
          this.element.appendChild(this.image_);
      }
      changeImage(t) {
        this.image_.src = t;
      }
      changeDraggingState(t) {
        const e = this.element;
        t
          ? null == e || e.classList.add(m("area_dragging"))
          : null == e || e.classList.remove(m("area_dragging"));
      }
    }
    class g {
      constructor(t, e) {
        (this.placeholderImage = null),
          (this.value = e.value),
          (this.viewProps = e.viewProps),
          (this.view = new v(t, {
            viewProps: this.viewProps,
            extensions: e.extensions,
            imageFit: e.imageFit,
          })),
          (this.onFile = this.onFile.bind(this)),
          (this.onDrop = this.onDrop.bind(this)),
          (this.onDragOver = this.onDragOver.bind(this)),
          (this.onDragLeave = this.onDragLeave.bind(this)),
          this.view.input.addEventListener("change", this.onFile),
          this.view.element.addEventListener("drop", this.onDrop),
          this.view.element.addEventListener("dragover", this.onDragOver),
          this.view.element.addEventListener("dragleave", this.onDragLeave),
          this.viewProps.handleDispose(() => {
            this.view.input.removeEventListener("change", this.onFile),
              this.view.input.removeEventListener("drop", this.onDrop),
              this.view.input.removeEventListener("dragover", this.onDragOver),
              this.view.input.removeEventListener("dragleave", this.onDragLeave);
          }),
          this.value.emitter.on("change", this.handleValueChange.bind(this)),
          this.handleValueChange();
      }
      onFile(t) {
        const e = (null == t ? void 0 : t.target).files;
        if (!e || !e.length) return;
        const n = e[0],
          r = URL.createObjectURL(n);
        this.setValue(r), this.updateImage(r);
      }
      onDrop(t) {
        return h(this, void 0, void 0, function* () {
          t.preventDefault();
          try {
            const { dataTransfer: e } = t,
              n = null == e ? void 0 : e.files[0];
            if (n) {
              const t = URL.createObjectURL(n);
              this.updateImage(t), this.setValue(t);
            } else {
              const t = null == e ? void 0 : e.getData("url");
              if (!t) throw new Error("No url");
              p(t).then((t) =>
                h(this, void 0, void 0, function* () {
                  const e = yield f(t);
                  this.updateImage(e.src), this.setValue(e);
                }),
              );
            }
          } catch (t) {
            console.error("Could not parse the dropped image", t);
          } finally {
            this.view.changeDraggingState(!1);
          }
        });
      }
      onDragOver(t) {
        t.preventDefault(), this.view.changeDraggingState(!0);
      }
      onDragLeave() {
        this.view.changeDraggingState(!1);
      }
      handleImage(t) {
        return h(this, void 0, void 0, function* () {
          if (t instanceof HTMLImageElement)
            f(t).then((t) => {
              this.updateImage(t.src);
            });
          else if ("string" == typeof t) {
            let e = "";
            try {
              if ("placeholder" === t) throw new Error("placeholder");
              new URL(t), (e = (yield p(t)).src);
            } catch (t) {
              e = (yield this.handlePlaceholderImage()).src;
            } finally {
              this.updateImage(e), this.setValue(e);
            }
          }
        });
      }
      updateImage(t) {
        this.view.changeImage(t);
      }
      setValue(t) {
        return h(this, void 0, void 0, function* () {
          t instanceof HTMLImageElement
            ? this.value.setRawValue(t)
            : t
              ? this.value.setRawValue(yield p(t))
              : this.value.setRawValue(yield this.handlePlaceholderImage());
        });
      }
      handleValueChange() {
        this.handleImage(this.value.rawValue);
      }
      handlePlaceholderImage() {
        return h(this, void 0, void 0, function* () {
          return (
            this.placeholderImage || (this.placeholderImage = yield d()), this.placeholderImage
          );
        });
      }
    }
    const _ = [".jpg", ".png", ".gif"],
      b = {
        id: "input-image",
        type: "input",
        css: ".tp-imgv{-webkit-appearance:none;-moz-appearance:none;appearance:none;background-color:transparent;border-width:0;font-family:inherit;font-size:inherit;font-weight:inherit;margin:0;outline:none;padding:0}.tp-imgv{background-color:var(--in-bg);border-radius:var(--elm-br);box-sizing:border-box;color:var(--in-fg);font-family:inherit;height:var(--bld-us);line-height:var(--bld-us);min-width:0;width:100%}.tp-imgv:hover{background-color:var(--in-bg-h)}.tp-imgv:focus{background-color:var(--in-bg-f)}.tp-imgv:active{background-color:var(--in-bg-a)}.tp-imgv:disabled{opacity:0.5}:root{--tp-plugin-image-dragging-color: hsla(230, 100%, 66%, 1.00)}.tp-imgv{cursor:pointer;display:grid;height:calc(var(--bld-us) * 3);overflow:hidden;position:relative}.tp-imgv.tp-v-disabled{opacity:0.5}.tp-imgv_input{width:100%;height:100%;opacity:0}.tp-imgv_image{width:100%;height:100%;position:absolute;pointer-events:none;border:0}.tp-imgv_image_contain{-o-object-fit:contain;object-fit:contain}.tp-imgv_image_cover{-o-object-fit:cover;object-fit:cover}.tp-imgv_area_root{transition:opacity 0.16s ease-in-out}.tp-imgv_area_dragging{border:2px dashed var(--tp-plugin-image-dragging-color);border-radius:6px;opacity:0.6}",
        accept(t, e) {
          if (!(t instanceof HTMLImageElement || "string" == typeof t)) return null;
          const n = u,
            r = c(e, {
              view: n.required.constant("input-image"),
              acceptUrl: n.optional.boolean,
              imageFit: n.optional.custom((t) => ("contain" === t || "cover" === t ? t : void 0)),
              extensions: n.optional.array(n.required.string),
            });
          return r ? { initialValue: t, params: r } : null;
        },
        binding: {
          reader(t) {
            return (t) =>
              t instanceof HTMLImageElement
                ? "" === t.src
                  ? "placeholder"
                  : t.src
                : "string" == typeof t
                  ? t
                  : "placeholder";
          },
          writer(t) {
            return (t, e) => {
              t.write(e);
            };
          },
        },
        controller(t) {
          var e, n;
          return new g(t.document, {
            value: t.value,
            imageFit: null !== (e = t.params.imageFit) && void 0 !== e ? e : "cover",
            viewProps: t.viewProps,
            extensions: null !== (n = t.params.extensions) && void 0 !== n ? n : _,
          });
        },
      };
    (t.plugin = b), Object.defineProperty(t, "__esModule", { value: !0 });
  })(e);
};
