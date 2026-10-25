// source: 3329.js lines 7714-7816
class Zi {
    static get selector() {
      return ".js-video";
    }
    constructor(e) {
      var t, i, s;
      (s = () => {
        this.video &&
          ((this.progress = this.video.currentTime / this.video.duration),
          !o.isTouch && this.hovered && n.emit("cursor:progress", this.progress),
          0 === this.progress && ((this.playScale = 1), (this.pauseScale = 0), this.iconToggle()));
      }),
        (i = "onTimeUpdate") in (t = this)
          ? Object.defineProperty(t, i, {
              value: s,
              enumerable: !0,
              configurable: !0,
              writable: !0,
            })
          : (t[i] = s),
        n.bindAll(this);
      const r = e.closest(".js-video-wrapper");
      (this.dom = {
        el: e,
        soundToggle: r.querySelector(".js-mute"),
        videoProgress: r.querySelector(".js-mobile-video-progress"),
        play: r.querySelector(".js-video-play"),
        pause: r.querySelector(".js-video-pause"),
      }),
        (o.targetVideo = null),
        (this.hovered = !1),
        (this.playScale = 1),
        (this.pauseScale = 0),
        o.isTouch
          ? ((this.video = this.dom.el),
            (this.playIcon = this.dom.play),
            (this.pauseIcon = this.dom.pause))
          : ((this.video = o.targetVideo ? o.targetVideo : this.dom.el),
            (this.playIcon = ".js-cursor-video-play"),
            (this.pauseIcon = ".js-cursor-video-pause")),
        this.addEvents(),
        this.isTouch(),
        this.iconToggle();
    }
    addEvents() {
      n.on("click", this.dom.el, this.clickVideo),
        n.on("click", this.dom.soundToggle, this.toggleSound),
        o.isTouch ||
          (n.on("timeupdate", this.dom.el, this.onTimeUpdate),
          n.on("mouseenter", this.dom.el, this.getTargetVideo),
          n.on("mouseleave", this.dom.el, this.removeTargetVideo));
    }
    isTouch() {
      o.isTouch
        ? (this.dom.videoProgress.style.display = "block")
        : (this.dom.videoProgress.style.display = "none");
    }
    getTargetVideo(e) {
      this.dom.el === e.target &&
        ((this.hovered = !0),
        (o.targetVideo = this.dom.el),
        o.targetVideo.paused
          ? ((this.playScale = 1), (this.pauseScale = 0))
          : o.targetVideo.paused || ((this.playScale = 0), (this.pauseScale = 1)),
        (this.video = o.targetVideo ? o.targetVideo : this.dom.el),
        (this.playIcon = ".js-cursor-video-play"),
        (this.pauseIcon = ".js-cursor-video-pause"),
        this.iconToggle(),
        this.onTimeUpdate());
    }
    removeTargetVideo() {
      (this.hovered = !1),
        (o.targetVideo = null),
        (this.playScale = 0),
        (this.pauseScale = 0),
        this.iconToggle();
    }
    clickVideo() {
      o.isTouch &&
        ((this.video = this.dom.el),
        (this.playIcon = this.dom.play),
        (this.pauseIcon = this.dom.pause)),
        this.video.paused ? this.video.play() : this.video.paused || this.video.pause(),
        (this.playScale = 1 === this.playScale ? 0 : 1),
        (this.pauseScale = 1 === this.pauseScale ? 0 : 1),
        this.iconToggle();
    }
    iconToggle() {
      l.ZP.to(this.playIcon, { scale: this.playScale, ease: "power1.out", duration: 0.1 }),
        l.ZP.to(this.pauseIcon, { scale: this.pauseScale, ease: "power1.out", duration: 0.1 });
    }
    toggleSound() {
      this.dom.el.muted ? (this.dom.el.muted = !1) : (this.dom.el.muted = !0);
    }
    destroy() {
      n.off("mouseenter", this.dom.el, this.getTargetVideo),
        n.off("mouseleave", this.dom.el, this.removeTargetVideo),
        n.off("timeupdate", this.dom.el, this.onTimeUpdate),
        n.off("click", this.dom.el, this.clickVideo),
        n.off("click", this.dom.soundToggle, this.toggleSound),
        (o.targetVideo = null);
    }
  }
