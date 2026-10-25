/**
 * Smooth page scrolling in the style of the site's ASScroll: the page scrolls natively (so scrollbars, keyboard and touch
 * all work) while the content container is a fixed layer translated by an eased copy of the scroll position. WebGL items
 * read `currentPos`, so they stay locked to the DOM.
 */
export class SmoothScroll {
  constructor(container, { ease = 0.1 } = {}) {
    this.container = container;
    this.ease = ease;
    this.currentPos = 0;
    this.targetPos = 0;
    this.maxScroll = 0;

    Object.assign(container.style, { position: "fixed", top: "0", left: "0", width: "100%", willChange: "transform" });
    this.onScroll = () => { this.targetPos = scrollY; };
    addEventListener("scroll", this.onScroll, { passive: true });

    // Images and fonts change the content height after load, so watch the container itself.
    this.resizeObserver = new ResizeObserver(() => this.resize());
    this.resizeObserver.observe(container);
    this.resize();
  }

  resize() {
    const height = this.container.offsetHeight;
    document.body.style.height = `${height}px`;
    this.maxScroll = Math.max(0, height - innerHeight);
    this.onResize?.();
  }

  /** Moves to `y` immediately (page and eased position together), for callers that need the position to be exact now. */
  jumpTo(y) {
    scrollTo(0, y);
    this.targetPos = this.currentPos = y;
    this.container.style.transform = `translate3d(0, ${-y}px, 0)`;
  }

  /** @param {number} dt seconds since the previous frame (keeps the easing frame-rate independent) */
  update(dt) {
    this.targetPos = scrollY;
    this.currentPos += (this.targetPos - this.currentPos) * (1 - (1 - this.ease) ** (dt * 60));
    if (Math.abs(this.targetPos - this.currentPos) < 0.05) this.currentPos = this.targetPos;
    this.container.style.transform = `translate3d(0, ${-this.currentPos}px, 0)`;
  }

  dispose() {
    removeEventListener("scroll", this.onScroll);
    this.resizeObserver.disconnect();
    document.body.style.height = "";
  }
}
