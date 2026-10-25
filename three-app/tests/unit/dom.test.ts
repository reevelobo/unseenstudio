import { describe, expect, it } from "vitest";
import { ContentToggle } from "../../src/lib/contentToggle";
import { NavItems } from "../../src/app/cursor";

describe("ContentToggle", () => {
  it("splits each section's text into words of single-letter divs, keeping links intact", () => {
    document.body.innerHTML = `<div class="js-content-toggle">
      <div class="js-content-toggle-section" data-content="a">hello <a href="/x">big world</a></div>
      <div class="js-content-toggle-section" data-content="b">bye</div></div>`;
    const toggle = new ContentToggle(document);
    expect(toggle.sections).toHaveLength(2);
    const first = toggle.sections[0];
    expect(first.querySelectorAll(".js-content-toggle-words")).toHaveLength(3);
    expect([...first.querySelectorAll(".js-content-toggle-chars")].map((c) => c.textContent).join("")).toBe("hellobigworld");
    expect(first.querySelector("a")?.getAttribute("href")).toBe("/x"); // the link survives the split
    // theme CSS targets nested spans inside links, so the wrappers must be divs
    expect(first.querySelector(".js-content-toggle-chars")?.tagName).toBe("DIV");
    expect(toggle.busy).toBe(false);
  });

  it("is a no-op without the block", () => {
    document.body.innerHTML = "<div></div>";
    expect(() => new ContentToggle(document)).not.toThrow();
  });
});

describe("NavItems", () => {
  it("splits both labels into per-letter spans for the hover roll", () => {
    document.body.innerHTML = `<div class="js-navigation"><nav class="js-nav-inner">
      <a class="js-nav-item"><div class="js-nav-item-text">Index</div><div class="nav-item__text--hover js-nav-item-hover-text">Index</div></a>
      </nav></div>`;
    new NavItems();
    const item = document.querySelector(".js-nav-item") as HTMLElement;
    expect([...item.querySelectorAll(".js-nav-item-chars")].map((c) => c.textContent).join("")).toBe("Index");
    expect(item.querySelectorAll(".js-nav-item-hover-chars")).toHaveLength(5);
    expect(item.querySelector<HTMLElement>(".nav-item__text--hover")?.style.opacity).toBe("1");
  });
});
