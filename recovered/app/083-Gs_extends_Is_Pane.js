// source: 3329.js lines 11398-11622
class Gs extends Is.Pane {
    constructor() {
      super({ expanded: !0 }),
        (this.containerElem_.style.position = "fixed"),
        (this.containerElem_.style.top = "auto"),
        (this.containerElem_.style.bottom = "8px"),
        (this.containerElem_.style.width = "350px"),
        (this.containerElem_.style.zIndex = 99999),
        this.registerPlugin(Fs),
        this.registerPlugin(Ds),
        (this.options = {}),
        (this.materials = []),
        this.init(),
        this.initScreenFx(),
        this.initHomeContact(),
        this.initProjectMenu(),
        this.initProject(),
        this.initWorld();
    }
    init() {
      this.fps = this.addBlade({ view: "fpsgraph" });
    }
    initScreenFx() {
      const e = this.addFolder({ title: "Screen FX" });
      e.addInput(o.Gl.screenFxPass.uniforms.u_maxDistort, "value", {
        label: "max distort",
        min: 0,
        max: 10,
        step: 0.001,
      }),
        e.addInput(o.Gl.screenFxPass.uniforms.u_bendAmount, "value", {
          label: "bend amount",
          min: -4,
          max: 0,
          step: 0.001,
        }),
        e.addInput(o.Gl.screenFxPass.uniforms.u_vignetteStrength, "value", {
          label: "vignette strength",
          min: 0,
          max: 1,
          step: 0.001,
        });
    }
    initHomeContact() {
      if ("homeContact" !== o.Highway.properties.slug) return;
      const e = this.addFolder({ title: "Home/Contact" }),
        t = {
          skyboxScaleX: 6,
          skyboxScaleY: 1,
          skyboxPosX: 0,
          skyboxPosY: 0,
          transitionProgress: o.HomeContact.transitionPass.uniforms.u_progress.value,
        },
        i = {
          room1: { image: new Image(), firstUpdate: !0 },
          room2: { image: new Image(), firstUpdate: !0 },
          skybox: { image: new Image(), firstUpdate: !0 },
        };
      e.addInput(i.room1, "image", { label: "Room 1", view: "input-image" }).on("change", (e) => {
        i.room1.firstUpdate
          ? (i.room1.firstUpdate = !1)
          : ((o.HomeContact.homeRoom.material.map = o.Gl.generateTexture(e.value, { flipY: !1 })),
            (o.HomeContact.homeRoom.material.map.needsUpdate = !0));
      }),
        e.addInput(i.room2, "image", { label: "Room 2", view: "input-image" }).on("change", (e) => {
          i.room2.firstUpdate
            ? (i.room2.firstUpdate = !1)
            : ((o.HomeContact.contactRoom.material.map = o.Gl.generateTexture(e.value, {
                flipY: !1,
              })),
              (o.HomeContact.contactRoom.material.map.needsUpdate = !0));
        }),
        e
          .addInput(i.skybox, "image", { label: "Skybox", view: "input-image" })
          .on("change", (e) => {
            i.skybox.firstUpdate
              ? (i.skybox.firstUpdate = !1)
              : ((o.HomeContact.world.material.map = o.Gl.generateTexture(e.value, {
                  wrapping: zs.rpg,
                })),
                (o.HomeContact.world.material.map.needsUpdate = !0));
          }),
        e.addInput(t, "skyboxScaleX", { min: 0, max: 20, step: 0.01 }).on("change", (e) => {
          o.HomeContact.world.material.map.repeat.set(t.skyboxScaleX, t.skyboxScaleY),
            (o.HomeContact.world.material.map.needsUpdate = !0);
        }),
        e.addInput(t, "skyboxScaleY", { min: 0, max: 20, step: 0.01 }).on("change", (e) => {
          o.HomeContact.world.material.map.repeat.set(t.skyboxScaleX, t.skyboxScaleY),
            (o.HomeContact.world.material.map.needsUpdate = !0);
        }),
        e.addInput(t, "skyboxPosX", { min: -20, max: 20, step: 0.01 }).on("change", (e) => {
          o.HomeContact.world.material.map.offset.set(t.skyboxPosX, t.skyboxPosY),
            (o.HomeContact.world.material.map.needsUpdate = !0);
        }),
        e.addInput(t, "skyboxPosY", { min: -10, max: 10, step: 0.001 }).on("change", (e) => {
          o.HomeContact.world.material.map.offset.set(t.skyboxPosX, t.skyboxPosY),
            (o.HomeContact.world.material.map.needsUpdate = !0);
        });
      const s = {
        color1: "#" + o.HomeContact.grass.material.uniforms.u_color1.value.getHexString(),
        color2: "#" + o.HomeContact.grass.material.uniforms.u_color2.value.getHexString(),
        landColor: "#" + o.HomeContact.land.material.uniforms.u_baseColor.value.getHexString(),
        textColor1:
          "#" + o.HomeContact.homeTextMesh.material.uniforms.uTextColor1.value.getHexString(),
        textColor2:
          "#" + o.HomeContact.homeTextMesh.material.uniforms.uTextColor2.value.getHexString(),
        textColor3:
          "#" + o.HomeContact.homeTextMesh.material.uniforms.uTextColor3.value.getHexString(),
        textColor4:
          "#" + o.HomeContact.homeTextMesh.material.uniforms.uTextColor4.value.getHexString(),
      };
      e.addInput(s, "color1", { label: "grass color 1", picker: "inline" }).on("change", (e) => {
        o.HomeContact.grass.material.uniforms.u_color1.value.set(e.value);
      }),
        e.addInput(s, "color2", { label: "grass color 2", picker: "inline" }).on("change", (e) => {
          o.HomeContact.grass.material.uniforms.u_color2.value.set(e.value);
        }),
        e.addInput(s, "landColor", { picker: "inline" }).on("change", (e) => {
          o.HomeContact.land.material.uniforms.u_baseColor.value.set(e.value);
        }),
        e.addInput(s, "textColor1", { picker: "inline" }).on("change", (e) => {
          o.HomeContact.homeTextMesh.material.uniforms.uTextColor1.value.set(e.value);
        }),
        e.addInput(s, "textColor2", { picker: "inline" }).on("change", (e) => {
          o.HomeContact.homeTextMesh.material.uniforms.uTextColor2.value.set(e.value);
        }),
        e.addInput(s, "textColor3", { picker: "inline" }).on("change", (e) => {
          o.HomeContact.homeTextMesh.material.uniforms.uTextColor3.value.set(e.value);
        }),
        e.addInput(s, "textColor4", { picker: "inline" }).on("change", (e) => {
          o.HomeContact.homeTextMesh.material.uniforms.uTextColor4.value.set(e.value);
        });
    }
    initProjectMenu() {
      if ("projects" !== o.Highway.properties.slug) return;
      const e = this.addFolder({ title: "Project Menu" }).addFolder({ title: "godrays" });
      e.addInput(o.ProjectMenu.godrays.material.uniforms.uDirection, "value", {
        label: "origin",
        picker: "inline",
        x: { step: 0.1, min: -350, max: 350 },
        y: { step: 0.1, min: -350, max: 0 },
      }),
        e.addInput(o.ProjectMenu.godrays.material.uniforms.uStrength, "value", {
          label: "strength",
          min: 0,
          max: 2,
          step: 0.01,
        }),
        e.addInput(o.ProjectMenu.godrays.material.uniforms.uLength, "value", {
          label: "length",
          min: 0,
          max: 2,
          step: 0.01,
        }),
        e.addInput(o.ProjectMenu.godrays.material.uniforms.uFadeSmoothness, "value", {
          label: "fadeSmoothness",
          min: 0,
          max: 2,
          step: 0.01,
        }),
        e.addInput(o.ProjectMenu.godrays.material.uniforms.uScale, "value", {
          label: "scale",
          min: 0,
          max: 2,
          step: 0.01,
        }),
        e.addInput(o.ProjectMenu.godrays.material.uniforms.uSpeed, "value", {
          label: "speed",
          min: 0,
          max: 2,
          step: 0.01,
        }),
        (o.ProjectMenu.godrays.material.uniforms.uLightColor.guiValue =
          "#" + o.ProjectMenu.godrays.material.uniforms.uLightColor.value.getHexString()),
        e
          .addInput(o.ProjectMenu.godrays.material.uniforms.uLightColor, "guiValue", {
            label: "color",
            picker: "inline",
          })
          .on("change", (e) => {
            o.ProjectMenu.godrays.material.uniforms.uLightColor.value.set(e.value);
          });
    }
    initProject() {
      if ("project" !== o.Highway.properties.slug) return;
      const e = this.addFolder({ title: "Project" });
      e.addInput(o.Project.fluidPass.uniforms.uOpacity, "value", {
        label: "fluid opacity",
        min: 0,
        max: 1,
        step: 0.001,
      }),
        e.addInput(o.Project.fluidPass.uniforms.uRamp, "value", {
          label: "fluid opacity ramp",
          x: { min: 0, max: 1, step: 0.001 },
          y: { min: 0, max: 1, step: 0.001 },
        }),
        e.addInput(o.Project.fluidPass.uniforms.uImageDistortion, "value", {
          label: "fluid distortion",
          min: 0,
          max: 0.01,
          step: 1e-4,
        });
      const t = e.addFolder({ title: "Model Material" });
      t.addInput(o.Project.currentModel.item.children[0].material, "opacity", {
        min: 0,
        max: 1,
        step: 0.001,
      }),
        t
          .addInput(o.Project.currentModel.item.children[0].material.matcap, "image", {
            label: "Matcap",
            view: "input-image",
          })
          .on("change", (e) => {
            o.Project.currentModel.item.children[0].material.matcap.needsUpdate = !0;
          });
    }
    initWorld() {
      if ("world" !== o.Highway.properties.slug) return;
      const e = this.addFolder({ title: "World" });
      e.addInput(o.World.params, "trailDrag", { min: 0, max: 1, step: 0.001 }),
        e.addInput(o.World.params, "trailVelocity", { min: 0, max: 0.25, step: 0.001 });
    }
  }
