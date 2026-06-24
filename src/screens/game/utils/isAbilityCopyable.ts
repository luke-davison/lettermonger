import type { Ability } from "../../../types/Ability";
import type { Letter } from "../../../types/Game";

const abilitiesThatCannotBeCopied: Ability[] = [
  "Club",
  "CopyAbilityInPosition1",
  "CopyAbilityInPosition2",
  "CopyAbilityInPosition3",
  "CopyAbilityInPosition4",
  "CopyAbilityInPosition5",
  "Wild"
];

export const isAbilityCopyable = (
  word: Array<Letter | undefined>,
  otherPosition: number
): boolean => {
  if (word.length <= otherPosition) {
    return false;
  }

  const letterInPosition = word[otherPosition];

  if (!letterInPosition || !letterInPosition.ability) {
    return false;
  }

  if (
    abilitiesThatCannotBeCopied.some(
      (ability) => letterInPosition.ability === ability
    )
  ) {
    return false;
  }

  return true;
};
