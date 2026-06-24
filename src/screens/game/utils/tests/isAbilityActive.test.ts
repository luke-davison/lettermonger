import { isAbilityActive } from "../isAbilityActive";

describe("isAbilityActive", () => {
  describe("Club", () => {
    it("should always be true", () => {
      const result = isAbilityActive(
        [
          {
            id: "1",
            character: "a",
            price: 1,
            points: 1,
            ability: "Club"
          }
        ],
        0
      );
      expect(result).toBe(true);
    });
  });

  describe("Funding1", () => {
    it("should always be true", () => {
      const result = isAbilityActive(
        [
          {
            id: "1",
            character: "a",
            price: 1,
            points: 1,
            ability: "Funding1"
          }
        ],
        0
      );
      expect(result).toBe(true);
    });
  });

  describe("Funding2", () => {
    it("should always be true", () => {
      const result = isAbilityActive(
        [
          {
            id: "1",
            character: "a",
            price: 1,
            points: 1,
            ability: "Funding2"
          }
        ],
        0
      );
      expect(result).toBe(true);
    });
  });

  describe("InPosition1", () => {
    it("should be true if in the first position", () => {
      const result = isAbilityActive(
        [
          {
            id: "1",
            character: "a",
            price: 1,
            points: 1,
            ability: "InPosition1"
          }
        ],
        0
      );
      expect(result).toBe(true);
    });

    it("should be false if in a different position", () => {
      const result = isAbilityActive(
        [
          { id: "1", character: "a", price: 1, points: 1 },
          {
            id: "2",
            character: "t",
            price: 1,
            points: 1,
            ability: "InPosition1"
          }
        ],
        1
      );
      expect(result).toBe(false);
    });
  });

  describe("InPosition2", () => {
    it("should be true if in the seond position", () => {
      const result = isAbilityActive(
        [
          { id: "1", character: "a", price: 1, points: 1 },
          {
            id: "2",
            character: "t",
            price: 1,
            points: 1,
            ability: "InPosition2"
          }
        ],
        1
      );
      expect(result).toBe(true);
    });

    it("should be false if in a different position", () => {
      const result = isAbilityActive(
        [
          {
            id: "1",
            character: "a",
            price: 1,
            points: 1,
            ability: "InPosition2"
          },
          { id: "2", character: "t", price: 1, points: 1 }
        ],
        0
      );
      expect(result).toBe(false);
    });
  });

  describe("InPosition3", () => {
    it("should be true if in the third position", () => {
      const result = isAbilityActive(
        [
          { id: "1", character: "a", price: 1, points: 1 },
          { id: "2", character: "n", price: 1, points: 1 },
          {
            id: "3",
            character: "d",
            price: 1,
            points: 1,
            ability: "InPosition3"
          }
        ],
        2
      );
      expect(result).toBe(true);
    });

    it("should be false if in a different position", () => {
      const result = isAbilityActive(
        [
          { id: "1", character: "a", price: 1, points: 1 },
          {
            id: "2",
            character: "n",
            price: 1,
            points: 1,
            ability: "InPosition3"
          },
          { id: "3", character: "d", price: 1, points: 1 }
        ],
        1
      );
      expect(result).toBe(false);
    });
  });

  describe("InPosition4", () => {
    it("should be true if in the fourth position", () => {
      const result = isAbilityActive(
        [
          { id: "4", character: "s", price: 1, points: 1 },
          { id: "1", character: "a", price: 1, points: 1 },
          { id: "2", character: "n", price: 1, points: 1 },
          {
            id: "3",
            character: "d",
            price: 1,
            points: 1,
            ability: "InPosition4"
          }
        ],
        3
      );
      expect(result).toBe(true);
    });

    it("should be false if in a different position", () => {
      const result = isAbilityActive(
        [
          { id: "4", character: "s", price: 1, points: 1 },
          { id: "1", character: "a", price: 1, points: 1 },
          {
            id: "2",
            character: "n",
            price: 1,
            points: 1,
            ability: "InPosition4"
          },
          { id: "3", character: "d", price: 1, points: 1 }
        ],
        2
      );
      expect(result).toBe(false);
    });
  });

  describe("InPositionLast", () => {
    it("should be true if in the last position", () => {
      const result = isAbilityActive(
        [
          { id: "4", character: "s", price: 1, points: 1 },
          { id: "1", character: "a", price: 1, points: 1 },
          { id: "2", character: "n", price: 1, points: 1 },
          {
            id: "3",
            character: "d",
            price: 1,
            points: 1,
            ability: "InPositionLast"
          }
        ],
        3
      );
      expect(result).toBe(true);
    });

    it("should be false if in a different position", () => {
      const result = isAbilityActive(
        [
          { id: "4", character: "s", price: 1, points: 1 },
          {
            id: "1",
            character: "a",
            price: 1,
            points: 1,
            ability: "InPositionLast"
          },
          { id: "2", character: "d", price: 1, points: 1 }
        ],
        2
      );
      expect(result).toBe(false);
    });
  });

  describe("MaxWordLength4", () => {
    it("should be true if the word is fewer letters long", () => {
      const result = isAbilityActive(
        [
          {
            id: "4",
            character: "s",
            price: 1,
            points: 1,
            ability: "MaxWordLength4"
          },
          { id: "1", character: "a", price: 1, points: 1 },
          { id: "2", character: "d", price: 1, points: 1 }
        ],
        0
      );
      expect(result).toBe(true);
    });

    it("should be true if the word is four letters long", () => {
      const result = isAbilityActive(
        [
          {
            id: "4",
            character: "s",
            price: 1,
            points: 1,
            ability: "MaxWordLength4"
          },
          { id: "1", character: "a", price: 1, points: 1 },
          { id: "3", character: "n", price: 1, points: 1 },
          { id: "2", character: "d", price: 1, points: 1 }
        ],
        0
      );
      expect(result).toBe(true);
    });

    it("should be false if the word is greater letters long", () => {
      const result = isAbilityActive(
        [
          {
            id: "4",
            character: "s",
            price: 1,
            points: 1,
            ability: "MaxWordLength4"
          },
          { id: "5", character: "t", price: 1, points: 1 },
          { id: "1", character: "a", price: 1, points: 1 },
          { id: "3", character: "n", price: 1, points: 1 },
          { id: "2", character: "d", price: 1, points: 1 }
        ],
        0
      );
      expect(result).toBe(false);
    });
  });

  describe("MaxWordLength5", () => {
    it("should be true if the word is fewer letters long", () => {
      const result = isAbilityActive(
        [
          {
            id: "4",
            character: "s",
            price: 1,
            points: 1,
            ability: "MaxWordLength5"
          },
          { id: "1", character: "a", price: 1, points: 1 },
          { id: "3", character: "n", price: 1, points: 1 },
          { id: "2", character: "d", price: 1, points: 1 }
        ],
        0
      );
      expect(result).toBe(true);
    });

    it("should be true if the word is five letters long", () => {
      const result = isAbilityActive(
        [
          {
            id: "4",
            character: "s",
            price: 1,
            points: 1,
            ability: "MaxWordLength5"
          },
          { id: "5", character: "t", price: 1, points: 1 },
          { id: "1", character: "a", price: 1, points: 1 },
          { id: "3", character: "n", price: 1, points: 1 },
          { id: "2", character: "d", price: 1, points: 1 }
        ],
        0
      );
      expect(result).toBe(true);
    });

    it("should be false if the word is greater letters long", () => {
      const result = isAbilityActive(
        [
          {
            id: "4",
            character: "s",
            price: 1,
            points: 1,
            ability: "MaxWordLength5"
          },
          { id: "5", character: "t", price: 1, points: 1 },
          { id: "1", character: "a", price: 1, points: 1 },
          { id: "3", character: "n", price: 1, points: 1 },
          { id: "2", character: "d", price: 1, points: 1 },
          { id: "4", character: "s", price: 1, points: 1 }
        ],
        0
      );
      expect(result).toBe(false);
    });
  });

  describe("MaxWordLength6", () => {
    it("should be true if the word is fewer letters long", () => {
      const result = isAbilityActive(
        [
          {
            id: "4",
            character: "s",
            price: 1,
            points: 1,
            ability: "MaxWordLength6"
          },
          { id: "5", character: "t", price: 1, points: 1 },
          { id: "1", character: "a", price: 1, points: 1 },
          { id: "3", character: "n", price: 1, points: 1 },
          { id: "2", character: "d", price: 1, points: 1 }
        ],
        0
      );
      expect(result).toBe(true);
    });

    it("should be true if the word is six letters long", () => {
      const result = isAbilityActive(
        [
          {
            id: "4",
            character: "s",
            price: 1,
            points: 1,
            ability: "MaxWordLength6"
          },
          { id: "5", character: "t", price: 1, points: 1 },
          { id: "1", character: "a", price: 1, points: 1 },
          { id: "3", character: "n", price: 1, points: 1 },
          { id: "2", character: "d", price: 1, points: 1 },
          { id: "4", character: "s", price: 1, points: 1 }
        ],
        0
      );
      expect(result).toBe(true);
    });

    it("should be false if the word is greater letters long", () => {
      const result = isAbilityActive(
        [
          {
            id: "4",
            character: "s",
            price: 1,
            points: 1,
            ability: "MaxWordLength6"
          },
          { id: "5", character: "t", price: 1, points: 1 },
          { id: "1", character: "a", price: 1, points: 1 },
          { id: "3", character: "n", price: 1, points: 1 },
          { id: "2", character: "d", price: 1, points: 1 },
          { id: "6", character: "e", price: 1, points: 1 },
          { id: "6", character: "e", price: 1, points: 1 }
        ],
        0
      );
      expect(result).toBe(false);
    });
  });

  describe("MaxWordLength7", () => {
    it("should be true if the word is fewer letters long", () => {
      const result = isAbilityActive(
        [
          {
            id: "4",
            character: "s",
            price: 1,
            points: 1,
            ability: "MaxWordLength7"
          },
          { id: "5", character: "t", price: 1, points: 1 },
          { id: "1", character: "a", price: 1, points: 1 },
          { id: "3", character: "n", price: 1, points: 1 },
          { id: "2", character: "d", price: 1, points: 1 },
          { id: "4", character: "s", price: 1, points: 1 }
        ],
        0
      );
      expect(result).toBe(true);
    });

    it("should be true if the word is seven letters long", () => {
      const result = isAbilityActive(
        [
          {
            id: "4",
            character: "s",
            price: 1,
            points: 1,
            ability: "MaxWordLength7"
          },
          { id: "5", character: "t", price: 1, points: 1 },
          { id: "1", character: "a", price: 1, points: 1 },
          { id: "3", character: "n", price: 1, points: 1 },
          { id: "2", character: "d", price: 1, points: 1 },
          { id: "6", character: "e", price: 1, points: 1 },
          { id: "6", character: "e", price: 1, points: 1 }
        ],
        0
      );
      expect(result).toBe(true);
    });

    it("should be false if the word is greater letters long", () => {
      const result = isAbilityActive(
        [
          {
            id: "4",
            character: "s",
            price: 1,
            points: 1,
            ability: "MaxWordLength7"
          },
          { id: "5", character: "t", price: 1, points: 1 },
          { id: "1", character: "a", price: 1, points: 1 },
          { id: "3", character: "n", price: 1, points: 1 },
          { id: "2", character: "d", price: 1, points: 1 },
          { id: "6", character: "e", price: 1, points: 1 },
          { id: "6", character: "e", price: 1, points: 1 },
          { id: "4", character: "s", price: 1, points: 1 }
        ],
        0
      );
      expect(result).toBe(false);
    });
  });

  describe("MinWordLength4", () => {
    it("should be true if the word is greater letters long", () => {
      const result = isAbilityActive(
        [
          {
            id: "4",
            character: "s",
            price: 1,
            points: 1,
            ability: "MinWordLength4"
          },
          { id: "5", character: "t", price: 1, points: 1 },
          { id: "1", character: "a", price: 1, points: 1 },
          { id: "3", character: "n", price: 1, points: 1 },
          { id: "2", character: "d", price: 1, points: 1 }
        ],
        0
      );
      expect(result).toBe(true);
    });

    it("should be true if the word is four letters long", () => {
      const result = isAbilityActive(
        [
          {
            id: "4",
            character: "s",
            price: 1,
            points: 1,
            ability: "MinWordLength4"
          },
          { id: "1", character: "a", price: 1, points: 1 },
          { id: "3", character: "n", price: 1, points: 1 },
          { id: "2", character: "d", price: 1, points: 1 }
        ],
        0
      );
      expect(result).toBe(true);
    });

    it("should be false if the word is fewer letters long", () => {
      const result = isAbilityActive(
        [
          {
            id: "4",
            character: "s",
            price: 1,
            points: 1,
            ability: "MinWordLength4"
          },
          { id: "1", character: "a", price: 1, points: 1 },
          { id: "2", character: "d", price: 1, points: 1 }
        ],
        0
      );
      expect(result).toBe(false);
    });
  });

  describe("MinWordLength5", () => {
    it("should be true if the word is greater letters long", () => {
      const result = isAbilityActive(
        [
          {
            id: "4",
            character: "s",
            price: 1,
            points: 1,
            ability: "MinWordLength5"
          },
          { id: "5", character: "t", price: 1, points: 1 },
          { id: "1", character: "a", price: 1, points: 1 },
          { id: "3", character: "n", price: 1, points: 1 },
          { id: "2", character: "d", price: 1, points: 1 },
          { id: "4", character: "s", price: 1, points: 1 }
        ],
        0
      );
      expect(result).toBe(true);
    });

    it("should be true if the word is five letters long", () => {
      const result = isAbilityActive(
        [
          {
            id: "4",
            character: "s",
            price: 1,
            points: 1,
            ability: "MinWordLength5"
          },
          { id: "5", character: "t", price: 1, points: 1 },
          { id: "1", character: "a", price: 1, points: 1 },
          { id: "3", character: "n", price: 1, points: 1 },
          { id: "2", character: "d", price: 1, points: 1 }
        ],
        0
      );
      expect(result).toBe(true);
    });

    it("should be false if the word is fewer letters long", () => {
      const result = isAbilityActive(
        [
          {
            id: "4",
            character: "s",
            price: 1,
            points: 1,
            ability: "MinWordLength5"
          },
          { id: "1", character: "a", price: 1, points: 1 },
          { id: "3", character: "n", price: 1, points: 1 },
          { id: "2", character: "d", price: 1, points: 1 }
        ],
        0
      );
      expect(result).toBe(false);
    });
  });

  describe("MinWordLength6", () => {
    it("should be true if the word is greater letters long", () => {
      const result = isAbilityActive(
        [
          {
            id: "4",
            character: "s",
            price: 1,
            points: 1,
            ability: "MinWordLength6"
          },
          { id: "5", character: "t", price: 1, points: 1 },
          { id: "1", character: "a", price: 1, points: 1 },
          { id: "3", character: "n", price: 1, points: 1 },
          { id: "2", character: "d", price: 1, points: 1 },
          { id: "6", character: "e", price: 1, points: 1 },
          { id: "6", character: "e", price: 1, points: 1 }
        ],
        0
      );
      expect(result).toBe(true);
    });

    it("should be true if the word is six letters long", () => {
      const result = isAbilityActive(
        [
          {
            id: "4",
            character: "s",
            price: 1,
            points: 1,
            ability: "MinWordLength6"
          },
          { id: "5", character: "t", price: 1, points: 1 },
          { id: "1", character: "a", price: 1, points: 1 },
          { id: "3", character: "n", price: 1, points: 1 },
          { id: "2", character: "d", price: 1, points: 1 },
          { id: "4", character: "s", price: 1, points: 1 }
        ],
        0
      );
      expect(result).toBe(true);
    });

    it("should be false if the word is fewer letters long", () => {
      const result = isAbilityActive(
        [
          {
            id: "4",
            character: "s",
            price: 1,
            points: 1,
            ability: "MinWordLength6"
          },
          { id: "5", character: "t", price: 1, points: 1 },
          { id: "1", character: "a", price: 1, points: 1 },
          { id: "3", character: "n", price: 1, points: 1 },
          { id: "2", character: "d", price: 1, points: 1 }
        ],
        0
      );
      expect(result).toBe(false);
    });
  });

  describe("MinWordLength7", () => {
    it("should be true if the word is greater letters long", () => {
      const result = isAbilityActive(
        [
          {
            id: "4",
            character: "s",
            price: 1,
            points: 1,
            ability: "MinWordLength7"
          },
          { id: "5", character: "t", price: 1, points: 1 },
          { id: "1", character: "a", price: 1, points: 1 },
          { id: "3", character: "n", price: 1, points: 1 },
          { id: "2", character: "d", price: 1, points: 1 },
          { id: "6", character: "e", price: 1, points: 1 },
          { id: "6", character: "e", price: 1, points: 1 },
          { id: "4", character: "s", price: 1, points: 1 }
        ],
        0
      );
      expect(result).toBe(true);
    });

    it("should be true if the word is seven letters long", () => {
      const result = isAbilityActive(
        [
          {
            id: "4",
            character: "s",
            price: 1,
            points: 1,
            ability: "MinWordLength7"
          },
          { id: "5", character: "t", price: 1, points: 1 },
          { id: "1", character: "a", price: 1, points: 1 },
          { id: "3", character: "n", price: 1, points: 1 },
          { id: "2", character: "d", price: 1, points: 1 },
          { id: "6", character: "e", price: 1, points: 1 },
          { id: "6", character: "e", price: 1, points: 1 }
        ],
        0
      );
      expect(result).toBe(true);
    });

    it("should be false if the word is fewer letters long", () => {
      const result = isAbilityActive(
        [
          {
            id: "4",
            character: "s",
            price: 1,
            points: 1,
            ability: "MinWordLength7"
          },
          { id: "5", character: "t", price: 1, points: 1 },
          { id: "1", character: "a", price: 1, points: 1 },
          { id: "3", character: "n", price: 1, points: 1 },
          { id: "2", character: "d", price: 1, points: 1 },
          { id: "4", character: "s", price: 1, points: 1 }
        ],
        0
      );
      expect(result).toBe(false);
    });
  });

  // todo
});
