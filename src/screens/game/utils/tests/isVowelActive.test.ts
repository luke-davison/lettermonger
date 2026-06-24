import { isVowelActive } from "../isVowelActive";

describe("getVowelsActive", () => {
  it("returns false if word is empty", () => {
    const result = isVowelActive([]);
    expect(result).toBe(false);
  });

  it("returns false if word contains no vowels", () => {
    const result = isVowelActive([
      { id: "1", character: "b", price: 1, points: 1 },
      { id: "1", character: "y", price: 1, points: 1, ability: "Retain" }
    ]);
    expect(result).toBe(false);
  });

  it("returns true if word contains vowels", () => {
    const result = isVowelActive([
      { id: "1", character: "b", price: 1, points: 1 },
      { id: "1", character: "e", price: 1, points: 1, ability: "Retain" }
    ]);
    expect(result).toBe(true);
  });
});
