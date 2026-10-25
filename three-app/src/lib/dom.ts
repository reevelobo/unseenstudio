/** `querySelector` for markup that must be there (the captured pages' own elements): a miss is a loud error, not a null. */
export function qs<T extends Element = HTMLElement>(selector: string, root: ParentNode = document): T {
  const el = root.querySelector<T>(selector);
  if (!el) throw new Error(`Missing element: ${selector}`);
  return el;
}

/** `querySelectorAll` as a real array of elements. */
export function qsa<T extends Element = HTMLElement>(selector: string, root: ParentNode = document): T[] {
  return [...root.querySelectorAll<T>(selector)];
}

/** Splits the text nodes directly under `el` into one inline-block span per character, leaving child elements alone. */
export function splitChars(el: Element, charsClass: string): void {
  for (const node of [...el.childNodes]) {
    if (node.nodeType !== Node.TEXT_NODE) continue;
    const text = node.textContent?.trim();
    if (!text) continue;
    const fragment = document.createDocumentFragment();
    for (const char of text) {
      const span = document.createElement("span");
      span.className = charsClass;
      span.style.display = "inline-block";
      span.textContent = char === " " ? " " : char;
      fragment.append(span);
    }
    node.replaceWith(fragment);
  }
}
