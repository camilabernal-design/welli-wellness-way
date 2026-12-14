import { describe, expect, it } from "vitest";
import { FARMER_MODULE_ORDER, HUNTER_MODULE_ORDER, nextFarmerModule } from "@/lib/trainingModuleOrder";

describe("Clinic registration placement", () => {
  it("continues from how Welli works to registration in Farmer", () => {
    expect(nextFarmerModule(6)).toBe(21);
    expect(nextFarmerModule(21)).toBe(7);
    expect(new Set(FARMER_MODULE_ORDER).size).toBe(23);
  });
  it("places Hunter registration directly before the final quiz", () => {
    expect(HUNTER_MODULE_ORDER.indexOf(8) + 1).toBe(HUNTER_MODULE_ORDER.indexOf(9));
    expect(HUNTER_MODULE_ORDER).toHaveLength(10);
  });
});