/**
 * Parser for the `animate-from` / `animate-to` attribute syntax used in the page markup, e.g.
 *   preset: 'webglTextReveal'
 *   autoAlpha: 0, stagger: 0.1, delay: 0.6, ease: 'sine.out'
 *   y: function() { return store.mq.sm.matches ? '0%' : 0 }, rotationY: 30, scrollTrigger: { scrub: 0.5, once: false }
 *
 * The site evaluates these as JavaScript. They come from captured pages, so they are parsed instead: object literals with
 * numbers, strings, booleans and nested objects, plus the one function shape the pages use (a media-query ternary).
 */
export type AttrValue = number | string | boolean | null | AttrObject;
export interface AttrObject { [key: string]: AttrValue }
/** The media queries the attribute syntax can name (`store.mq.sm.matches`). */
export type MediaQueries = Record<string, { matches: boolean }>;

export function parseAttr(source: string, mq: MediaQueries): AttrObject {
  let i = 0;
  const text = source.trim();

  const ws = () => { while (i < text.length && /\s/.test(text[i])) i++; };
  function fail(msg: string): never { throw new SyntaxError(`${msg} at ${i} in "${text}"`); }

  function parseValue(): AttrValue {
    ws();
    const c = text[i];
    if (c === "'" || c === '"') return parseString(c);
    if (c === "{") return parseObject(true);
    if (/[-\d.]/.test(c)) {
      const m = /^-?\d*\.?\d+(?:e[-+]?\d+)?/i.exec(text.slice(i));
      if (!m) fail("bad number");
      i += m[0].length;
      return parseFloat(m[0]);
    }
    const word = /^[A-Za-z_]+/.exec(text.slice(i))?.[0];
    if (word === "true" || word === "false" || word === "null") { i += word.length; return word === "true" ? true : word === "false" ? false : null; }
    if (word === "function") return parseMediaQueryFunction();
    return fail("unsupported value");
  }

  function parseString(quote: string): string {
    let out = "";
    i++;
    while (i < text.length && text[i] !== quote) {
      if (text[i] === "\\") i++;
      out += text[i++];
    }
    if (text[i] !== quote) fail("unterminated string");
    i++;
    return out;
  }

  // function() { return store.mq.sm.matches ? 'a' : 0 }  -> evaluated once, against the current viewport
  function parseMediaQueryFunction(): AttrValue {
    const m = /^function\s*\(\s*\)\s*\{\s*return\s+store\.mq\.(\w+)\.matches\s*\?/.exec(text.slice(i));
    if (!m) fail("unsupported function");
    i += m[0].length;
    const whenTrue = parseValue();
    ws();
    if (text[i] !== ":") fail("expected ':'");
    i++;
    const whenFalse = parseValue();
    ws();
    if (text[i] === ";") i++;
    ws();
    if (text[i] !== "}") fail("expected '}'");
    i++;
    return mq[m[1]]?.matches ? whenTrue : whenFalse;
  }

  function parseObject(braced: boolean): AttrObject {
    const out: AttrObject = {};
    if (braced) { i++; }
    for (;;) {
      ws();
      if (braced && text[i] === "}") { i++; return out; }
      if (!braced && i >= text.length) return out;
      const key = /^[A-Za-z_$][\w$]*/.exec(text.slice(i))?.[0] ?? fail("expected key");
      i += key.length;
      ws();
      if (text[i] !== ":") fail("expected ':'");
      i++;
      out[key] = parseValue();
      ws();
      if (text[i] === ",") i++;
    }
  }

  return parseObject(false);
}
