import type { Letter } from "../../../types/Game";
import { wordlist } from "./wordList";

export const isValidWord = (letters: (Letter | undefined)[]): boolean => {
  if (letters.some((letter) => !letter?.character)) {
    return false;
  }

  const word = letters.map((letter) => letter?.character).join("");

  return wordlist.includes(word);
};
