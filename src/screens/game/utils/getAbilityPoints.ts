import type { Ability } from "../../../types/Ability";
import type { Letter } from "../../../types/Game";
import type { Player } from "../../../types/Player";
import { isAbilityActive } from "./isAbilityActive";
import { isCharacterVowel } from "./isCharacterVowel";

const copyAbilities: Ability[] = [
  "CopyAbilityInPosition1",
  "CopyAbilityInPosition2",
  "CopyAbilityInPosition3",
  "CopyAbilityInPosition4",
  "CopyAbilityInPosition5"
];

export const getAbilityPoints = (
  word: Array<Letter | undefined>,
  position: number,
  player?: Player
): number => {
  const letter = word[position];
  if (!letter) {
    return 0;
  }

  const isActive = isAbilityActive(word, position, player);

  if (!isActive) return 0;

  switch (letter.ability) {
    case "OtherInPosition1":
      return word[0]?.points || 0;
    case "OtherInPosition2":
      return word[1]?.points || 0;
    case "OtherInPosition3":
      return word[2]?.points || 0;
    case "OtherInPosition4":
      return word[3]?.points || 0;
    case "OtherInPosition5":
      return word[4]?.points || 0;
  }

  switch (letter.ability) {
    case "Vowels":
      return word.reduce(
        (sum, otherLetter) =>
          otherLetter && isCharacterVowel(otherLetter.character)
            ? sum + (letter.abilityPoints || 0)
            : sum,
        0
      );
    case "Wilds":
      return word.reduce(
        (sum, otherLetter) =>
          otherLetter?.ability === "Wild"
            ? sum + (letter.abilityPoints || 0)
            : sum,
        0
      );
  }

  if (copyAbilities.some((ability) => ability === letter.ability)) {
    const modifiedWord = Array.from(word);
    let positionToCopy = 0;
    switch (letter.ability) {
      case "CopyAbilityInPosition1":
        positionToCopy = 0;
        break;
      case "CopyAbilityInPosition2":
        positionToCopy = 1;
        break;
      case "CopyAbilityInPosition3":
        positionToCopy = 2;
        break;
      case "CopyAbilityInPosition4":
        positionToCopy = 3;
        break;
      case "CopyAbilityInPosition5":
        positionToCopy = 4;
        break;
    }

    const letterToUpdate = word[position];
    const updatedLetter = letterToUpdate
      ? {
          ...letterToUpdate,
          ability: word[positionToCopy]?.ability,
          abilityPoints: word[positionToCopy]?.abilityPoints
        }
      : undefined;

    modifiedWord[position] = updatedLetter;

    return getAbilityPoints(modifiedWord, position, player);
  }

  return letter.abilityPoints || 0;
};
