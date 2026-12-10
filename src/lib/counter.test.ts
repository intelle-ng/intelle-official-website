import { describe, expect, it } from "vitest";
import { counterText, hasCounter } from "@/lib/counter";

describe("counterText", () => {
  it("shows every number at zero at the start", () => {
    expect(counterText("36 + FCT", 0)).toBe("0 + FCT");
    expect(counterText("90/60/30", 0)).toBe("0/0/0");
  });

  it("scales every number by the progress, rounding to whole numbers", () => {
    expect(counterText("90/60/30", 0.5)).toBe("45/30/15");
    expect(counterText("36 + FCT", 0.51)).toBe("18 + FCT");
  });

  it("shows the exact value when finished", () => {
    expect(counterText("36 + FCT", 1)).toBe("36 + FCT");
    expect(counterText("90/60/30", 1)).toBe("90/60/30");
  });

  it("clamps progress outside 0 to 1", () => {
    expect(counterText("1", -0.4)).toBe("0");
    expect(counterText("1", 1.7)).toBe("1");
  });

  it("leaves text without numbers unchanged", () => {
    expect(counterText("NIPOST", 0)).toBe("NIPOST");
  });
});

describe("hasCounter", () => {
  it("is true only when the value contains a number", () => {
    expect(hasCounter("36 + FCT")).toBe(true);
    expect(hasCounter("NIPOST")).toBe(false);
  });
});
