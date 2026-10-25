import gsap from "gsap";

/** Splits every text node under `el` (links included) into overflow-hidden words of single-letter spans. */
function splitWords(el, { wordClass, charClass }) {
  const words = [];
  const chars = [];
  const walk = (node) => {
    for (const child of [...node.childNodes]) {
      if (child.nodeType === Node.ELEMENT_NODE) { if (child.tagName !== "BR") walk(child); continue; }
      if (child.nodeType !== Node.TEXT_NODE || !child.textContent.trim()) continue;
      const fragment = document.createDocumentFragment();
      for (const part of child.textContent.split(/(\s+)/)) {
        if (!part) continue;
        if (/^\s+$/.test(part)) { fragment.append(part.includes(" ") ? " " : " "); continue; }
        // divs, like SplitText's default: the theme styles nested spans inside .arrow-link
        const word = document.createElement("div");
        word.className = wordClass;
        Object.assign(word.style, { display: "inline-block", overflow: "hidden", verticalAlign: "top" });
        for (const char of part) {
          const span = document.createElement("div");
          span.className = charClass;
          span.style.display = "inline-block";
          span.textContent = char;
          word.append(span);
          chars.push(span);
        }
        words.push(word);
        fragment.append(word);
      }
      child.replaceWith(fragment);
    }
  };
  walk(el);
  return { words, chars };
}

/**
 * The contact block's switch between "New Business" and "General": one section of text is shown at a time and its
 * letters slide up into place; the other slides back down. Ported from the original.
 */
export class ContentToggle {
  constructor(root = document) {
    const el = root.querySelector(".js-content-toggle");
    this.activeButton = null;
    if (!el) return;
    this.sections = [...el.querySelectorAll(".js-content-toggle-section")];
    this.timelines = [];
    for (const section of this.sections) {
      const { words, chars } = splitWords(section, { wordClass: "js-content-toggle-words", charClass: "js-content-toggle-chars" });
      gsap.set(chars, { yPercent: 120 });
      const tl = gsap.timeline({ paused: true, defaults: { ease: "expo.inOut", duration: 0.9 } });
      for (const word of words) tl.to(word.querySelectorAll(".js-content-toggle-chars"), { yPercent: 0, stagger: { each: 0.014 } }, "<");
      this.timelines.push(tl);
    }
  }

  get busy() {
    return this.timelines?.some((tl) => tl.isActive());
  }

  updateContent(animated) {
    const wanted = this.activeButton.el.dataset.togglecontent;
    this.sections.forEach((section, i) => {
      if (section.dataset.content === wanted) {
        setTimeout(() => { this.timelines[i].play(); section.style.zIndex = "10"; }, animated ? 400 : 0);
      } else {
        this.timelines[i].reverse();
        section.style.zIndex = "-1";
      }
    });
  }
}
