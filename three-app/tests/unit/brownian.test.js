import { describe, expect, it } from "vitest";
import { BrownianMotion } from "../../src/lib/brownian.js";

describe("BrownianMotion", () => {
  it("keeps position and rotation within the configured amplitudes", () => {
    const m = new BrownianMotion();
    m.positionAmplitude = 0.026;
    m.rotationAmplitude = 0.0132;
    for (let i = 0; i < 500; i++) {
      m.update(16);
      expect(Math.abs(m.position.x)).toBeLessThanOrEqual(0.026 * (1 / 0.75) + 1e-9);
      expect(Math.abs(m.position.y)).toBeLessThanOrEqual(0.026 * (1 / 0.75) + 1e-9);
      expect(Math.abs(m.rotation.w)).toBeLessThanOrEqual(1.0000001);
    }
  });

  it("composes its matrix from position, rotation and scale", () => {
    const m = new BrownianMotion();
    m.update(16);
    const e = m.matrix.elements;
    expect(e[12]).toBeCloseTo(m.position.x);
    expect(e[13]).toBeCloseTo(m.position.y);
    expect(e[14]).toBeCloseTo(m.position.z);
  });

  it("moves over time and does not move the z rotation axis", () => {
    const m = new BrownianMotion();
    m.update(16);
    const first = m.position.clone();
    for (let i = 0; i < 200; i++) m.update(16);
    expect(m.position.distanceTo(first)).toBeGreaterThan(0);
    expect(m.rotationScale.z).toBe(0);
  });
});
