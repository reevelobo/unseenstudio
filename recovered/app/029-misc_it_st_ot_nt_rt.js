// source: 3329.js lines 3943-3994
var it =
      "#define GLSLIFY 1\nvarying vec2 vUv;\n\nvoid main () {\n    vUv = uv;\n    gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1 );\n}",
    st = i(8606),
    ot = i(7531),
    nt = i(9240),
    rt = i(185);

class at {
    constructor(e) {
      (this.array = []), (this.sourceArray = e || []);
    }
    add(e, t) {
      this.array.push({ index: t, item: e }), this.array.sort(this.sort), this.updateSourceArray();
    }
    remove(e) {
      for (let t = 0; t < this.array.length; t++)
        this.array[t].item === e && this.array.splice(t, 1);
      this.updateSourceArray();
    }
    updateSourceArray() {
      this.sourceArray.length = 0;
      for (let e = 0; e < this.array.length; e++) this.sourceArray[e] = this.array[e].item;
    }
    sort(e, t) {
      return e.index > t.index ? 1 : -1;
    }
  }

const lt = new s.Pa4(),
    ct = new s._fP(),
    ht = new s.Pa4();

class ut extends s.Tme {
    constructor(e = document.createElement("div")) {
      super(),
        (this.isCSS3DObject = !0),
        (this.element = e),
        (this.element.style.position = "absolute"),
        (this.element.style.pointerEvents = "auto"),
        (this.element.style.userSelect = "none"),
        this.element.setAttribute("draggable", !1),
        this.addEventListener("removed", function () {
          this.traverse(function (e) {
            e.element instanceof Element &&
              null !== e.element.parentNode &&
              e.element.parentNode.removeChild(e.element);
          });
        });
    }
    copy(e, t) {
      return super.copy(e, t), (this.element = e.element.cloneNode(!0)), this;
    }
  }

const dt = new s.yGw(),
    mt = new s.yGw();
