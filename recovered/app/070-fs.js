// source: 3329.js lines 9384-9435
class fs {
    constructor() {
      n.bindAll(this);
      const e = document.querySelector(".js-content-toggle");
      e &&
        ((this.dom = {
          el: e,
          buttons: e.querySelectorAll(".js-content-toggle-btn"),
          section: e.querySelectorAll(".js-content-toggle-section"),
        }),
        (this.activeButton = !1),
        (this.sections = [...document.querySelectorAll(".js-content-toggle-section")]),
        (this.sectionTl = []),
        this.splitText(),
        this.buildSectionTimelines());
    }
    splitText() {
      (this.splitContent = new zi(this.dom.section, {
        type: "chars, words",
        wordsClass: "js-content-toggle-words",
        charsClass: "js-content-toggle-chars",
      })),
        v.ZP.set(this.splitContent.chars, { yPercent: 120 }),
        v.ZP.set(this.splitContent.words, { overflow: "hidden" });
    }
    updateContent(e) {
      const t = e ? 400 : 0,
        i = this.activeButton.dom.el.dataset.togglecontent;
      for (let e = 0; e < this.dom.section.length; e++) {
        if (i === this.dom.section[e].dataset.content) {
          const i = this.sectionTl[this.sections.indexOf(this.dom.section[e])];
          setTimeout(() => {
            i.play(), (this.dom.section[e].style.zIndex = "10");
          }, t);
        } else {
          this.sectionTl[this.sections.indexOf(this.dom.section[e])].reverse(),
            (this.dom.section[e].style.zIndex = "-1");
        }
      }
    }
    buildSectionTimelines() {
      for (let e = 0; e < this.sections.length; e++) {
        const t = this.sections[e].querySelectorAll(".js-content-toggle-words"),
          i = v.ZP.timeline({ paused: !0, defaults: { ease: "expo.inOut", duration: 0.9 } });
        for (let e = 0; e < t.length; e++) {
          const s = t[e].querySelectorAll(".js-content-toggle-chars");
          i.to(s, { yPercent: 0, stagger: { each: 0.014 } }, "<");
        }
        this.sectionTl.push(i);
      }
    }
  }
