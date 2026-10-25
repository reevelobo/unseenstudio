// source: 3329.js lines 7937-7991
class ts extends s.ZAu {
    constructor(e, t, i, n) {
      super(),
        (this.mesh = new s.Kj0(e, t)),
        this.add(this.mesh),
        (this.navType = i),
        (this._dragPos = new s.Pa4()),
        (this.rotating = !1),
        "prev" === this.navType
          ? (this.mesh.rotation.set(s.M8C.degToRad(180), s.M8C.degToRad(0), s.M8C.degToRad(90)),
            (this.position.x = -n))
          : "next" === this.navType &&
            (this.mesh.rotation.set(s.M8C.degToRad(0), s.M8C.degToRad(0), s.M8C.degToRad(-90)),
            (this.position.x = n)),
        o.mq.sm.matches ||
          ((this.position.y = -525), (this.position.x = "prev" === this.navType ? -100 : 100)),
        (this.originalPosition = this.position.clone()),
        (this.originalRotation = this.mesh.rotation.clone()),
        this.mesh.scale.setScalar(20),
        (this.originalScale = this.mesh.scale.clone()),
        (this.spinCount = 0),
        (this.bbox = new s.ZzF().setFromObject(this)),
        this.bbox.expandByScalar(75),
        (this.originalBbox = this.bbox.clone()),
        (this.position.x = 0);
    }
    updateBox3(e) {
      this._dragPos.copy(e).setZ(290), this.bbox.copy(this.originalBbox).translate(this._dragPos);
    }
    updateHoverRotation(e) {
      l.ZP.killTweensOf(this.rotation),
        (this.rotation.x = s.M8C.lerp(this.rotation.x, 3 * e.y, 0.1)),
        (this.rotation.y = s.M8C.lerp(this.rotation.y, -2 * e.x, 0.1));
    }
    onHover() {
      o.isTouch ||
        l.ZP.to(this.mesh.scale, {
          x: this.originalScale.x + 10,
          y: this.originalScale.y + 10,
          z: this.originalScale.z + 10,
          duration: 1,
          ease: "expo.out",
        });
    }
    reset() {
      l.ZP.to(this.rotation, { x: 0, y: 0, z: 0, duration: 1, ease: "expo.out" }),
        l.ZP.to(this.mesh.scale, {
          x: this.originalScale.x,
          y: this.originalScale.y,
          z: this.originalScale.z,
          duration: 1,
          ease: "expo.out",
        });
    }
  }
