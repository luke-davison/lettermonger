import type { Letter } from "../../../types/Game";

export const isWildsActive = (word: Array<Letter | undefined>): boolean => {
  return word.some((letter) => letter?.ability === "Wild");
};
