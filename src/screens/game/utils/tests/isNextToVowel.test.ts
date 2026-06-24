import { isNextToVowel } from "../isNextToVowel";

describe("getNextToWildActive", () => {
  it("returns false if word only has one letter", () => {
    const result = isNextToVowel(
      [
        {
          id: "1",
          character: "a",
          price: 1,
          points: 1,
          ability: "NextToWild"
        }
      ],
      0
    );
    expect(result).toBe(false);
  });

  it("returns false if letter is first and not next to wild", () => {
    const result = isNextToVowel(
      [
        {
          id: "1",
          character: "a",
          price: 1,
          points: 1,
          ability: "NextToWild"
        },
        { id: "2", character: "n", price: 1, points: 1, ability: "Retain" },
        { id: "3", character: "d", price: 1, points: 1 }
      ],
      0
    );
    expect(result).toBe(false);
  });

  it("returns true if letter is first and is next to wild", () => {
    const result = isNextToVowel(
      [
        {
          id: "1",
          character: "a",
          price: 1,
          points: 1,
          ability: "NextToWild"
        },
        { id: "2", character: "n", price: 1, points: 1, ability: "Wild" },
        { id: "3", character: "d", price: 1, points: 1 }
      ],
      0
    );
    expect(result).toBe(true);
  });

  it("returns false if letter is last and not next to wild", () => {
    const result = isNextToVowel(
      [
        { id: "1", character: "a", price: 1, points: 1 },
        { id: "2", character: "n", price: 1, points: 1, ability: "Retain" },
        {
          id: "3",
          character: "d",
          price: 1,
          points: 1,
          ability: "NextToWild"
        }
      ],
      2
    );
    expect(result).toBe(false);
  });

  it("returns true if letter is last and is next to wild", () => {
    const result = isNextToVowel(
      [
        { id: "1", character: "a", price: 1, points: 1 },
        { id: "2", character: "n", price: 1, points: 1, ability: "Wild" },
        {
          id: "3",
          character: "d",
          price: 1,
          points: 1,
          ability: "NextToWild"
        }
      ],
      2
    );
    expect(result).toBe(true);
  });

  it("returns false if letter is in the middle and not next to wild", () => {
    const result = isNextToVowel(
      [
        { id: "1", character: "a", price: 1, points: 1 },
        {
          id: "2",
          character: "n",
          price: 1,
          points: 1,
          ability: "NextToWild"
        },
        { id: "3", character: "d", price: 1, points: 1, ability: "Retain" }
      ],
      1
    );
    expect(result).toBe(false);
  });

  it("returns true if letter is in the middle and next to wild on left", () => {
    const result = isNextToVowel(
      [
        { id: "1", character: "a", price: 1, points: 1, ability: "Wild" },
        {
          id: "2",
          character: "n",
          price: 1,
          points: 1,
          ability: "NextToWild"
        },
        { id: "3", character: "d", price: 1, points: 1 }
      ],
      1
    );
    expect(result).toBe(true);
  });

  it("returns true if letter is in the middle and next to wild on right", () => {
    const result = isNextToVowel(
      [
        { id: "1", character: "a", price: 1, points: 1, ability: "Retain" },
        {
          id: "2",
          character: "n",
          price: 1,
          points: 1,
          ability: "NextToWild"
        },
        { id: "3", character: "d", price: 1, points: 1, ability: "Wild" }
      ],
      1
    );
    expect(result).toBe(true);
  });

  it("returns true if letter is in the middle and next to wild on both sides", () => {
    const result = isNextToVowel(
      [
        { id: "1", character: "a", price: 1, points: 1, ability: "Wild" },
        {
          id: "2",
          character: "n",
          price: 1,
          points: 1,
          ability: "NextToWild"
        },
        { id: "3", character: "d", price: 1, points: 1, ability: "Wild" }
      ],
      1
    );
    expect(result).toBe(true);
  });
});
