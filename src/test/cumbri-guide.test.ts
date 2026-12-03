import { describe, expect, it } from "vitest";

import {
  isSunriseWindowHour,
  SUMMIT_ELEVATION_METERS,
  TEKTOK_HEAT_WARNING_HOUR,
  VISIT_HOURS,
} from "@/lib/cumbri-guide";

describe("Bukit Cumbri visit guidance", () => {
  it("highlights the 03.00–06.00 WIB sunrise window inclusively", () => {
    expect(VISIT_HOURS.filter(isSunriseWindowHour)).toEqual([3, 4, 5, 6]);
  });

  it("keeps the tektok heat warning at 09.00 WIB", () => {
    expect(TEKTOK_HEAT_WARNING_HOUR).toBe(9);
  });

  it("keeps the summit elevation at 638 mdpl", () => {
    expect(SUMMIT_ELEVATION_METERS).toBe(638);
  });
});