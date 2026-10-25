import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

// Howler is mocked so the test can see exactly when the sound player (and with it the AudioContext) gets created.
const created: { src: string[]; onload?: () => void }[] = [];
const howlerMute = vi.fn();
vi.mock("howler", () => ({
  Howl: class {
    constructor(options: { src: string[]; onload?: () => void }) { created.push(options); options.onload?.(); }
    play() { return 1; }
    fade() {} volume() { return 1; } rate() { return 1; } once() {} stop() {}
  },
  Howler: { mute: (...a: unknown[]) => howlerMute(...a), ctx: null },
}));

const { SiteAudio } = await import("../../src/app/audio");

describe("SiteAudio", () => {
  beforeEach(() => { created.length = 0; howlerMute.mockClear(); });
  // Each instance listens on window until the first gesture; fire one so instances from earlier tests go inert.
  afterEach(() => window.dispatchEvent(new Event("pointerdown")));

  it("does not touch Howler until the first user gesture", () => {
    const audio = new SiteAudio();
    expect(created).toHaveLength(0);
    expect(howlerMute).not.toHaveBeenCalled();
    audio.play({ key: "audio.hover" }); // nothing to hear yet: must not throw
    audio.muteAll(true);
    expect(howlerMute).not.toHaveBeenCalled();
  });

  it("creates the sprite once, on the first gesture, and applies the stored mute state", () => {
    const audio = new SiteAudio();
    document.dispatchEvent(new Event("pointerdown", { bubbles: true }));
    window.dispatchEvent(new Event("pointerdown"));
    window.dispatchEvent(new Event("keydown"));
    expect(created).toHaveLength(1);
    expect(created[0].src).toEqual(["/audio/audio.webm", "/audio/audio.mp3"]);
    expect(howlerMute).toHaveBeenCalledWith(true); // muted until the visitor chooses sound
    expect(audio.howl).not.toBeNull();
  });

  it("plays sprite sounds once the player exists", () => {
    const audio = new SiteAudio();
    window.dispatchEvent(new Event("click"));
    audio.play({ key: "audio.hover" });
    expect(audio.active["audio.hover"]).toBe(1);
  });

  it("unmutes through Howler once the player exists, and announces it", () => {
    const audio = new SiteAudio();
    window.dispatchEvent(new Event("pointerdown"));
    const heard = vi.fn();
    addEventListener("audiomute", (e) => heard(e.detail));
    audio.muteAll(false);
    expect(howlerMute).toHaveBeenLastCalledWith(false);
    expect(heard).toHaveBeenCalledWith(false);
  });
});
