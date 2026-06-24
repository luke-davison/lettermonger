import { isWildsActive } from "../isWildsActive";

describe("getWildsActive", () => {
  it("returns false if word is empty", () => {
    const result = isWildsActive([]);
    expect(result).toBe(false);
  });

  it("returns false if word contains no wilds", () => {
    const result = isWildsActive([
      { id: "1", character: "h", price: 1, points: 1 },
      { id: "1", character: "i", price: 1, points: 1, ability: "Retain" }
    ]);
    expect(result).toBe(false);
  });

  it("returns true if word contains wilds", () => {
    const result = isWildsActive([
      { id: "1", character: "h", price: 1, points: 1 },
      { id: "1", character: "i", price: 1, points: 1, ability: "Wild" }
    ]);
    expect(result).toBe(true);
  });
});
