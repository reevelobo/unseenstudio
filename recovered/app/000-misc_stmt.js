// source: 3329.js lines 3-54
i(3948), i(1637);

var s = i(9477);

var o = {
    html: document.documentElement,
    body: document.body,
    window: {
      w: window.innerWidth,
      h: window.innerHeight,
      fullHeight: window.innerHeight,
      dpr: window.devicePixelRatio,
    },
    mouse: {
      x: 0,
      y: 0,
      gl: new s.FM8(),
      glNormalized: new s.FM8(),
      glScreenSpace: new s.FM8(),
      smooth: { glNormalized: new s.FM8() },
    },
    mq: {
      xs: window.matchMedia("(max-width: 415px)"),
      sm: window.matchMedia("(min-width: 768px)"),
      md: window.matchMedia("(min-width: 1024px)"),
      lg: window.matchMedia("(min-width: 1366px)"),
      xlg: window.matchMedia("(min-width: 1921px)"),
    },
    urlParams: new URLSearchParams(window.location.search),
    isTouch: !1,
    isIOS:
      ["iPad Simulator", "iPhone Simulator", "iPod Simulator", "iPad", "iPhone", "iPod"].includes(
        navigator.platform,
      ) ||
      (navigator.userAgent.includes("Mac") && "ontouchend" in document),
    projectToProjectTransition: !1,
    currentProjectMenuId: 0,
    projectLightMode: !1,
    ASScroll: null,
    AssetLoader: null,
    TaskScheduler: null,
    Dom2Webgl: null,
    Gl: null,
    HomeContact: null,
    ProjectMenu: null,
    World: null,
    Audio: null,
    audioMuted: !1,
    debug: new URLSearchParams(window.location.search).has("debug"),
  };

var n = new (i(1613).Z)(),
    r = i(1296),
    a = i.n(r),
    l = i(990);
