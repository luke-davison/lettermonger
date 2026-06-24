import type { Letter } from "../../../types/Game";
import { isCharacterVowel } from "./isCharacterVowel";

export const isVowelActive = (word: Array<Letter | undefined>): boolean => {
  return word.some((letter) => letter && isCharacterVowel(letter.character));
};
