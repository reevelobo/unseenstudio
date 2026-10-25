// source: 3329.js lines 3995-4148
class pt {
    constructor(e = {}) {
      const t = this;
      let i, s, o, r;
      t.cache = { camera: { fov: 0, style: "" }, objects: new WeakMap() };
      const a = void 0 !== e.element ? e.element : document.createElement("div");
      (a.style.overflow = "hidden"), (this.domElement = a);
      const l = document.createElement("div");
      function c(e) {
        return Math.abs(e) < 1e-10 ? 0 : e;
      }
      function h(e) {
        const t = e.elements;
        return (
          "matrix3d(" +
          c(t[0]) +
          "," +
          c(-t[1]) +
          "," +
          c(t[2]) +
          "," +
          c(t[3]) +
          "," +
          c(t[4]) +
          "," +
          c(-t[5]) +
          "," +
          c(t[6]) +
          "," +
          c(t[7]) +
          "," +
          c(t[8]) +
          "," +
          c(-t[9]) +
          "," +
          c(t[10]) +
          "," +
          c(t[11]) +
          "," +
          c(t[12]) +
          "," +
          c(-t[13]) +
          "," +
          c(t[14]) +
          "," +
          c(t[15]) +
          ")"
        );
      }
      function u(e) {
        const t = e.elements;
        return (
          "translate(-50%,-50%)" +
          ("matrix3d(" +
            c(t[0]) +
            "," +
            c(t[1]) +
            "," +
            c(t[2]) +
            "," +
            c(t[3]) +
            "," +
            c(-t[4]) +
            "," +
            c(-t[5]) +
            "," +
            c(-t[6]) +
            "," +
            c(-t[7]) +
            "," +
            c(t[8]) +
            "," +
            c(t[9]) +
            "," +
            c(t[10]) +
            "," +
            c(t[11]) +
            "," +
            c(t[12]) +
            "," +
            c(t[13]) +
            "," +
            c(t[14]) +
            "," +
            c(t[15]) +
            ")")
        );
      }
      function d(e, i, s, o) {
        if (e.isCSS3DObject) {
          const o = !0 === e.visible && !0 === e.layers.test(s.layers);
          if (((e.element.style.display = !0 === o ? "" : "none"), !0 === o)) {
            let o;
            e.onBeforeRender(t, i, s),
              e.isCSS3DSprite
                ? (dt.copy(s.matrixWorldInverse),
                  dt.transpose(),
                  0 !== e.rotation2D && dt.multiply(mt.makeRotationZ(e.rotation2D)),
                  e.matrixWorld.decompose(lt, ct, ht),
                  dt.setPosition(lt),
                  dt.scale(ht),
                  (dt.elements[3] = 0),
                  (dt.elements[7] = 0),
                  (dt.elements[11] = 0),
                  (dt.elements[15] = 1),
                  (o = u(dt)))
                : (o = u(e.matrixWorld));
            const n = e.element,
              r = t.cache.objects.get(e);
            if (void 0 === r || r.style !== o) {
              n.style.transform = o;
              const i = { style: o };
              t.cache.objects.set(e, i);
            }
            n.parentNode !== l && l.appendChild(n), e.onAfterRender(t, i, s);
          }
        }
        for (let t = 0, n = e.children.length; t < n; t++) d(e.children[t], i, s, o);
      }
      (l.style.transformStyle = "preserve-3d"),
        (l.style.pointerEvents = "none"),
        a.appendChild(l),
        (this.getSize = function () {
          return { width: i, height: s };
        }),
        (this.render = function (e, i) {
          const s = i.projectionMatrix.elements[5] * r;
          let u, m;
          t.cache.camera.fov !== s &&
            ((a.style.perspective = i.isPerspectiveCamera ? s + "px" : ""),
            (t.cache.camera.fov = s),
            n.emit("cssrenderer:cacheUpdated")),
            !0 === e.autoUpdate && e.updateMatrixWorld(),
            null === i.parent && i.updateMatrixWorld(),
            i.isOrthographicCamera && ((u = -(i.right + i.left) / 2), (m = (i.top + i.bottom) / 2));
          const p = i.isOrthographicCamera
              ? "scale(" + s + ")translate(" + c(u) + "px," + c(m) + "px)" + h(i.matrixWorldInverse)
              : "translateZ(" + s + "px)" + h(i.matrixWorldInverse),
            f = p + "translate(" + o + "px," + r + "px)";
          t.cache.camera.style !== f && ((l.style.transform = f), (t.cache.camera.style = f)),
            d(e, e, i, p);
        }),
        (this.setSize = function (e, t) {
          (i = e),
            (s = t),
            (o = i / 2),
            (r = s / 2),
            (a.style.width = e + "px"),
            (a.style.height = t + "px"),
            (l.style.width = e + "px"),
            (l.style.height = t + "px");
        });
    }
  }
