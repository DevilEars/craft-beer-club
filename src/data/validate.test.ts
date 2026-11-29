import { describe, expect, it } from "vitest";
import { averageRating, isValidDate, parseBrew, parseTasting } from "./validate";

describe("validation", () => {
  it("checks dates", () => {
    expect(isValidDate("2027-03-17")).toBe(true);
    expect(isValidDate("2027-02-30")).toBe(false);
    expect(isValidDate("17/03/2027")).toBe(false);
  });
  it("parses a brew", () => {
    const r = parseBrew({ name: " Stout ", style: "", abv: "4,25", brewDate: "2027-03-17", notes: "" });
    expect(r).toEqual({ ok: true, value: { name: "Stout", style: "", abv: 4.3, brewDate: "2027-03-17", notes: "" } });
    expect(parseBrew({ name: "", style: "", abv: "4", brewDate: "2027-03-17", notes: "" }).ok).toBe(false);
  });
  it("needs a taster and a 1-5 rating", () => {
    expect(parseTasting({ brewId: 1, memberId: null, rating: 3, notes: "" }).ok).toBe(false);
    expect(parseTasting({ brewId: 1, memberId: 2, rating: 6, notes: "" }).ok).toBe(false);
    expect(parseTasting({ brewId: 1, memberId: 2, rating: 5, notes: "" }).ok).toBe(true);
  });
  it("averages ratings", () => {
    expect(averageRating([])).toBeNull();
    expect(averageRating([4, 5, 3])).toBe(4);
  });
});
