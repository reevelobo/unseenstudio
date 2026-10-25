// source: 3329.js lines 5002-5093
var Bt = {
    fade: {
      name: "fade",
      extendTimeline: !0,
      effect: (e, t) => l.ZP.from(e, t),
      defaults: { autoAlpha: 0, duration: 1.5, ease: "expo.out", clearProps: "all" },
    },
    fadeUp: {
      name: "fadeUp",
      extendTimeline: !0,
      effect: (e, t) => l.ZP.from(e, t),
      defaults: {
        autoAlpha: 0,
        y: 30,
        duration: 1.5,
        ease: "expo.out",
        clearProps: "all",
        force3D: !0,
      },
    },
    webglTextReveal: Ft,
    webglPeelEffect: Gt,
    webglParallaxEffect: Nt,
    mobileWithText: {
      name: "mobileWithText",
      effect: (e, t) => {
        const i = e[0],
          o = f('[dom2webgl="c:PhoneModel"]', i),
          n = p('[dom2webgl="c:TextReveal"]', i),
          r = o.getBoundingClientRect(),
          a = n[n.length - 1].getBoundingClientRect();
        (n[0]._glProps = { uniforms: { u_progress: 0 } }),
          (n[1]._glProps = { uniforms: { u_progress: 0 } }),
          l.ZP.timeline({
            scrollTrigger: { trigger: n[0], scrub: 0.5, start: "top bottom", end: "bottom top" },
            defaults: { ease: "none" },
          })
            .to(n[0], { glProps: { uniforms: { u_progress: 1 } } })
            .to(n[0], { glProps: { uniforms: { u_progress: 0 } } }),
          l.ZP.timeline({
            scrollTrigger: { trigger: n[1], scrub: 0.5, start: "top bottom", end: "bottom top" },
            defaults: { ease: "none" },
          })
            .to(n[1], { glProps: { uniforms: { u_progress: 1 } } })
            .to(n[1], { glProps: { uniforms: { u_progress: 0 } } }),
          (o._glProps = {
            "position.x": 0,
            "position.y": 0,
            "rotation.y": s.M8C.degToRad(30),
            "rotation.z": s.M8C.degToRad(10),
          });
        const c = l.ZP.timeline({
          scrollTrigger: {
            scrub: 0.5,
            trigger: o,
            endTrigger: n[n.length - 1],
            start: "center center-=15%",
            end: "center center",
          },
        })
          .to(
            o,
            {
              duration: 1,
              glProps: {
                "position.x": a.right - r.left,
                "position.y": a.top - r.top - r.height / 2 + a.height / 2,
                "rotation.y": s.M8C.degToRad(-390),
                "rotation.z": s.M8C.degToRad(-10),
              },
            },
            0,
          )
          .call(
            () => {
              o._webGLItem.textures.length > 1 &&
                (o._webGLItem.screen.material.map.image instanceof HTMLVideoElement &&
                  o._webGLItem.screen.material.map.image.pause(),
                c.scrollTrigger.direction > 0
                  ? (o._webGLItem.screen.material.map = o._webGLItem.textures[1].texture)
                  : (o._webGLItem.screen.material.map = o._webGLItem.textures[0].texture),
                o._webGLItem.screen.material.map.image instanceof HTMLVideoElement &&
                  o._webGLItem.screen.material.map.image.play());
            },
            null,
            0.4,
          );
        return c;
      },
      defaults: { ease: "none" },
    },
  };
