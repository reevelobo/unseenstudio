// source: 3329.js lines 9540-9672
class xs extends s.Kj0 {
    constructor(e, t, i) {
      var r, a, l;
      super(e, t),
        (l = () => {
          this.textureSize.set(0.5 * o.window.w, 0.5 * o.window.fullHeight),
            this.mipmapper.resize(this.textureSize, this.renderTarget);
        }),
        (a = "onResize") in (r = this)
          ? Object.defineProperty(r, a, {
              value: l,
              enumerable: !0,
              configurable: !0,
              writable: !0,
            })
          : (r[a] = l),
        (this.name = i),
        (this.ignoreObjects = []),
        (this.renderReflection = !0),
        (this.camera = null),
        (this.scene = null),
        (this.sceneCamera = null),
        (this.reflectorPlane = new s.JOQ()),
        (this.normal = new s.Pa4()),
        (this.reflectorWorldPosition = new s.Pa4()),
        (this.cameraWorldPosition = new s.Pa4()),
        (this.rotationMatrix = new s.yGw()),
        (this.lookAtPosition = new s.Pa4(0, 0, -1)),
        (this.clipPlane = new s.Ltg()),
        (this.view = new s.Pa4()),
        (this.target = new s.Pa4()),
        (this.q = new s.Ltg()),
        (this.textureSize = new s.FM8(0.5 * o.window.w, 0.5 * o.window.fullHeight)),
        (this.textureMatrix = new s.yGw()),
        (this.renderTarget = new s.dd2(this.textureSize.x, this.textureSize.y, {
          minFilter: s.wem,
        })),
        (this.mipmapper = new vs()),
        this.mipmapper.resize(this.textureSize, this.renderTarget),
        (this.material.uniforms.uTextureMatrix = { value: this.textureMatrix }),
        (this.material.uniforms.uTexture = { value: this.renderTarget.texture }),
        (this.material.uniforms.uMipmapTextureSize = { value: this.mipmapper.targetSize }),
        (this.matrixAutoUpdate = !1),
        n.on(o.events.RESIZE, this.onResize);
    }
    onBeforeRender() {
      if (
        (this.reflectorWorldPosition.setFromMatrixPosition(this.matrixWorld),
        this.cameraWorldPosition.setFromMatrixPosition(this.sceneCamera.matrixWorld),
        this.rotationMatrix.extractRotation(this.matrixWorld),
        this.normal.set(0, 0, 1),
        this.normal.applyMatrix4(this.rotationMatrix),
        this.view.subVectors(this.reflectorWorldPosition, this.cameraWorldPosition),
        this.view.dot(this.normal) > 0)
      )
        return;
      this.view.reflect(this.normal).negate(),
        this.view.add(this.reflectorWorldPosition),
        this.rotationMatrix.extractRotation(this.sceneCamera.matrixWorld),
        this.lookAtPosition.set(0, 0, -1),
        this.lookAtPosition.applyMatrix4(this.rotationMatrix),
        this.lookAtPosition.add(this.cameraWorldPosition),
        this.target.subVectors(this.reflectorWorldPosition, this.lookAtPosition),
        this.target.reflect(this.normal).negate(),
        this.target.add(this.reflectorWorldPosition),
        this.camera.position.copy(this.view),
        this.camera.up.set(0, 1, 0),
        this.camera.up.applyMatrix4(this.rotationMatrix),
        this.camera.up.reflect(this.normal),
        this.camera.lookAt(this.target),
        (this.camera.far = this.sceneCamera.far),
        this.camera.updateMatrixWorld(),
        this.camera.projectionMatrix.copy(this.sceneCamera.projectionMatrix),
        this.textureMatrix.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1),
        this.textureMatrix.multiply(this.camera.projectionMatrix),
        this.textureMatrix.multiply(this.camera.matrixWorldInverse),
        this.textureMatrix.multiply(this.matrixWorld),
        this.reflectorPlane.setFromNormalAndCoplanarPoint(this.normal, this.reflectorWorldPosition),
        this.reflectorPlane.applyMatrix4(this.camera.matrixWorldInverse),
        this.clipPlane.set(
          this.reflectorPlane.normal.x,
          this.reflectorPlane.normal.y,
          this.reflectorPlane.normal.z,
          this.reflectorPlane.constant,
        );
      const e = this.camera.projectionMatrix;
      (this.q.x = (Math.sign(this.clipPlane.x) + e.elements[8]) / e.elements[0]),
        (this.q.y = (Math.sign(this.clipPlane.y) + e.elements[9]) / e.elements[5]),
        (this.q.z = -1),
        (this.q.w = (1 + e.elements[10]) / e.elements[14]),
        this.clipPlane.multiplyScalar(2 / this.clipPlane.dot(this.q)),
        (e.elements[2] = this.clipPlane.x),
        (e.elements[6] = this.clipPlane.y),
        (e.elements[10] = this.clipPlane.z + 1 - 0.003),
        (e.elements[14] = this.clipPlane.w),
        (this.visible = !1);
      for (let e = 0; e < this.ignoreObjects.length; e++) this.ignoreObjects[e].visible = !1;
      if (this.renderReflection) {
        const e = o.Gl.renderer.getRenderTarget();
        o.Gl.renderer.setRenderTarget(this.renderTarget),
          o.Gl.renderer.setViewport(
            0,
            0,
            this.textureSize.x / o.Gl.renderer.getPixelRatio(),
            this.textureSize.y / o.Gl.renderer.getPixelRatio(),
          ),
          o.Gl.renderer.setScissor(0, 0, this.textureSize.x, this.textureSize.y),
          o.Gl.renderer.setScissorTest(!0),
          o.Gl.renderer.clear(!0),
          o.Gl.renderer.render(this.scene, this.camera),
          o.Gl.renderer.setRenderTarget(null),
          o.Gl.renderer.setViewport(0, 0, o.window.w, o.window.fullHeight),
          o.Gl.renderer.setScissor(0, 0, o.window.w, o.window.fullHeight),
          o.Gl.renderer.setRenderTarget(e),
          this.mipmapper.update(this.renderTarget.texture, this.renderTarget, o.Gl.renderer);
      }
      this.visible = !0;
      for (let e = 0; e < this.ignoreObjects.length; e++) this.ignoreObjects[e].visible = !0;
    }
    updateCameraScene(e, t) {
      (this.sceneCamera = e), (this.camera = e.clone()), (this.scene = t);
    }
    clearIgnoreObjects() {
      this.ignoreObjects = [];
    }
    destroy() {
      this.renderTarget.dispose(),
        this.geometry.dispose(),
        this.material.dispose(),
        this.mipmapper.dispose(),
        n.off(o.events.RESIZE, this.onResize);
    }
  }
