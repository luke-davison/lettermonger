import { getAbilityPoints } from "../getAbilityPoints";

describe("getAbilityPoints", () => {
  describe("CopyAbilityInPosition1", () => {
    it("copies inPosition abilities correctly - is in position", () => {
      const result = getAbilityPoints(
        [
          {
            id: "1",
            character: "a",
            price: 1,
            points: 1,
            ability: "InPosition2",
            abilityPoints: 3
          },
          {
            id: "2",
            character: "t",
            price: 1,
            points: 1,
            ability: "CopyAbilityInPosition1"
          }
        ],
        1
      );
      expect(result).toBe(3);
    });

    it("copies inPosition abilities correctly - is not in position", () => {
      const result = getAbilityPoints(
        [
          {
            id: "1",
            character: "a",
            price: 1,
            points: 1,
            ability: "InPosition3",
            abilityPoints: 3
          },
          {
            id: "2",
            character: "t",
            price: 1,
            points: 1,
            ability: "CopyAbilityInPosition1"
          }
        ],
        1
      );
      expect(result).toBe(0);
    });

    it("copies otherInPosition abilities correctly - 1", () => {
      const result = getAbilityPoints(
        [
          {
            id: "1",
            character: "a",
            price: 1,
            points: 4,
            ability: "OtherInPosition2"
          },
          {
            id: "2",
            character: "t",
            price: 1,
            points: 3,
            ability: "CopyAbilityInPosition1"
          }
        ],
        1
      );
      expect(result).toBe(3);
    });

    it("copies otherInPosition abilities correctly - 2", () => {
      const result = getAbilityPoints(
        [
          {
            id: "1",
            character: "a",
            price: 1,
            points: 4,
            ability: "OtherInPosition1"
          },
          {
            id: "2",
            character: "t",
            price: 1,
            points: 3,
            ability: "CopyAbilityInPosition1"
          }
        ],
        1
      );
      expect(result).toBe(4);
    });

    it("copies nextToVowel abilities correctly - 1", () => {
      const result = getAbilityPoints(
        [
          {
            id: "1",
            character: "a",
            price: 1,
            points: 4,
            ability: "NextToVowel",
            abilityPoints: 2
          },
          {
            id: "2",
            character: "t",
            price: 1,
            points: 3,
            ability: "CopyAbilityInPosition1"
          }
        ],
        1
      );
      expect(result).toBe(2);
    });

    it("copies nextToVowel abilities correctly - 2", () => {
      const result = getAbilityPoints(
        [
          {
            id: "1",
            character: "t",
            price: 1,
            points: 4,
            ability: "NextToVowel",
            abilityPoints: 2
          },
          {
            id: "2",
            character: "a",
            price: 1,
            points: 3,
            ability: "CopyAbilityInPosition1"
          }
        ],
        1
      );
      expect(result).toBe(0);
    });
  });
});
