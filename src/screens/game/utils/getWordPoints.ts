import type { Letter } from "../../../types/Game";

export const getWordPoints = (word: Letter[]): number => {
  return word.reduce((sum, letter, position) => {
    return sum + letter.points + getAbilityPoints(word, position);
  }, 0);
};
