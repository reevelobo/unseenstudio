// source: 3329.js lines 55-164
class c {
    constructor() {
      n.bindAll(this, ["addTouchEvents", "onPointerMove", "onPointerUp", "onPointerDown", "onRaf"]),
        (o.events = {
          RAF: "GRAF",
          MOUSEMOVE: "GMouseMove",
          MOUSEDRAG: "GMouseDrag",
          MOUSEDOWN: "GMouseDown",
          MOUSEUP: "GMouseUp",
          RESIZE: "GResize",
          TOUCHDETECTED: "TouchDetected",
          WHEEL: "GWheel",
        }),
        (this.mousePos = { x: 0, y: 0 }),
        (this.prevMousePos = { x: 0, y: 0 }),
        "ontouchstart" in document.documentElement &&
          ((o.isTouch = !0), o.body.classList.add("is-touch"), this.detectMouse()),
        o.isTouch ? this.addTouchEvents() : this.addMouseEvents(),
        this.onResize(),
        l.ZP.ticker.add(this.onRaf);
    }
    onRaf(e) {
      o.Gui && o.Gui.fps.begin(), n.emit(o.events.RAF, e), o.Gui && o.Gui.fps.end();
    }
    onResize() {
      document.documentElement.style.setProperty("--screen-height", `${window.innerHeight}px`),
        document.documentElement.style.setProperty("--vh", 0.01 * o.window.h + "px"),
        (o.window.fullHeight = document.querySelector(".height-div").clientHeight),
        window.addEventListener(
          "resize",
          a()(() => {
            document.documentElement.style.setProperty("--vh", 0.01 * o.window.h + "px"),
              (o.isTouch && o.window.w === window.innerWidth) ||
                ((o.window.w = window.innerWidth),
                (o.window.h = window.innerHeight),
                (o.window.fullHeight = document.querySelector(".height-div").clientHeight),
                o.ASScroll.resize({ width: o.window.w, height: o.window.h }),
                n.emit(o.events.RESIZE));
          }, 150),
        );
    }
    addMouseEvents() {
      window.addEventListener("mousemove", this.onPointerMove, { passive: !0 }),
        window.addEventListener("mousedown", this.onPointerDown),
        window.addEventListener("mouseup", this.onPointerUp),
        window.addEventListener("dragend", this.onPointerUp),
        window.addEventListener("contextmenu", this.onPointerUp);
    }
    addTouchEvents() {
      window.addEventListener("touchmove", this.onPointerMove),
        window.addEventListener("touchstart", this.onPointerDown),
        window.addEventListener("touchend", this.onPointerUp);
    }
    onPointerMove(e) {
      (this.mousePos = {
        x: e.changedTouches ? e.changedTouches[0].clientX : e.clientX,
        y: e.changedTouches ? e.changedTouches[0].clientY : e.clientY,
      }),
        (o.mouse.x = this.mousePos.x),
        (o.mouse.y = this.mousePos.y),
        o.mouse.gl.set(this.mousePos.x - o.window.w / 2, -this.mousePos.y + o.window.h / 2),
        o.mouse.glNormalized.set(
          (this.mousePos.x / o.window.w) * 2 - 1,
          (-this.mousePos.y / o.window.h) * 2 + 1,
        ),
        o.mouse.glScreenSpace.set(this.mousePos.x / o.window.w, 1 - this.mousePos.y / o.window.h),
        n.emit(o.events.MOUSEMOVE, { mousePos: this.mousePos, event: e }),
        this.dragging &&
          (n.emit(o.events.MOUSEDRAG, {
            ox: this.origMousePos.x,
            px: this.prevMousePos.x,
            x: this.mousePos.x,
            oy: this.origMousePos.y,
            py: this.prevMousePos.y,
            y: this.mousePos.y,
            event: e,
          }),
          (this.prevMousePos = { x: this.mousePos.x, y: this.mousePos.y }));
    }
    onPointerDown(e) {
      (o.Gui && o.Gui.element.contains(e.target)) ||
        ((this.mousePos =
          this.origMousePos =
          this.prevMousePos =
            {
              x: e.changedTouches ? e.changedTouches[0].clientX : e.clientX,
              y: e.changedTouches ? e.changedTouches[0].clientY : e.clientY,
            }),
        (o.mouse.x = this.mousePos.x),
        (o.mouse.y = this.mousePos.y),
        o.mouse.gl.set(this.mousePos.x - o.window.w / 2, -this.mousePos.y + o.window.h / 2),
        o.mouse.glNormalized.set(
          (this.mousePos.x / o.window.w) * 2 - 1,
          (-this.mousePos.y / o.window.h) * 2 + 1,
        ),
        o.mouse.glScreenSpace.set(this.mousePos.x / o.window.w, 1 - this.mousePos.y / o.window.h),
        n.emit(o.events.MOUSEDOWN, { mousePos: this.mousePos, event: e }),
        (this.dragging = !0));
    }
    onPointerUp(e) {
      (o.Gui && o.Gui.element.contains(e.target)) ||
        (n.emit(o.events.MOUSEUP, { event: e }), (this.dragging = !1));
    }
    detectMouse() {
      window.addEventListener("mousemove", function (e) {
        (Math.abs(e.movementX) > 0 || Math.abs(e.movementY) > 0) &&
          ((o.isTouch = !1), o.body.classList.remove("is-touch"), n.emit(o.events.TOUCHMOUSE));
      });
    }
  }
