import type { Letter } from "../../../types/Game";
import { isCharacterVowel } from "./isCharacterVowel";

export const isNextToVowel = (
  word: Array<Letter | undefined>,
  position: number
): boolean => {
  if (position > 0) {
    const letterBefore = word[position - 1];
    if (letterBefore && isCharacterVowel(letterBefore.character)) {
      return true;
    }
  }

  if (position < word.length - 1) {
    const letterAfter = word[position + 1];
    if (letterAfter && isCharacterVowel(letterAfter.character)) {
      return true;
    }
  }

  return false;
};
