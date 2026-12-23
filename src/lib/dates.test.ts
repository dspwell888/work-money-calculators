import { describe, expect, it } from "vitest";

import { currentWeekDays, currentYearSpan, isoDate } from "./dates";

describe("date defaults", () => {
  it("uses the local calendar day, even late in the evening", () => {
    expect(isoDate(new Date(2026, 11, 22, 23, 59))).toBe("2026-12-22");
  });

  it("returns Monday to Friday of the current week across a year end", () => {
    expect(currentWeekDays(new Date(2026, 11, 31), 1, 5)).toEqual([
      "2026-12-28",
      "2026-12-29",
      "2026-12-30",
      "2026-12-31",
      "2027-01-01",
    ]);
  });

  it("treats Sunday as the first day of its own week", () => {
    expect(currentWeekDays(new Date(2026, 2, 1), 0, 1)).toEqual(["2026-03-01"]);
  });

  it("spans the calendar year", () => {
    expect(currentYearSpan(new Date(2027, 0, 1))).toEqual({
      start: "2027-01-01",
      end: "2027-12-31",
    });
  });
});
