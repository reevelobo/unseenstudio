import { describe, expect, it } from "vitest";
import { parseAttr } from "../../src/lib/attrs.js";

const mq = { sm: { matches: true }, md: { matches: false } };

describe("parseAttr", () => {
  it("parses flat key/value lists", () => {
    expect(parseAttr("preset: 'webglTextReveal'\nautoAlpha: 0, stagger: 0.1, delay: 0.6, ease: 'sine.out'", mq)).toEqual({
      preset: "webglTextReveal", autoAlpha: 0, stagger: 0.1, delay: 0.6, ease: "sine.out",
    });
  });

  it("handles negatives, exponents, booleans, null and double quotes", () => {
    expect(parseAttr(`a: -2, b: 1.5e2, c: true, d: false, e: null, f: "x"`, mq)).toEqual({ a: -2, b: 150, c: true, d: false, e: null, f: "x" });
  });

  it("parses nested objects", () => {
    expect(parseAttr("scrollTrigger: { scrub: 0.5, once: false }, y: 10", mq)).toEqual({ scrollTrigger: { scrub: 0.5, once: false }, y: 10 });
  });

  it("evaluates the media-query function shape against the viewport", () => {
    const src = "y: function() { return store.mq.sm.matches ? '0%' : 0 }, x: function() { return store.mq.md.matches ? 5 : 7 }";
    expect(parseAttr(src, mq)).toEqual({ y: "0%", x: 7 });
  });

  it("rejects anything it does not understand instead of evaluating it", () => {
    expect(() => parseAttr("a: alert(1)", mq)).toThrow(SyntaxError);
    expect(() => parseAttr("a: function() { return 1 }", mq)).toThrow(SyntaxError);
    expect(() => parseAttr("a: 'unterminated", mq)).toThrow(SyntaxError);
  });

  it("returns an empty object for empty input", () => {
    expect(parseAttr("   ", mq)).toEqual({});
  });
});
