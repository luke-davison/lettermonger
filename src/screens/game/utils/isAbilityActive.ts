import type { Letter } from "../../../types/Game";
import type { Player } from "../../../types/Player";
import { isAbilityCopyable } from "./isAbilityCopyable";
import { isNextToVowel } from "./isNextToVowel";
import { isVowelActive } from "./isVowelActive";
import { isWildsActive } from "./isWildsActive";

export const isAbilityActive = (
  word: Array<Letter | undefined>,
  position: number,
  player?: Player
): boolean => {
  const letter = word[position];
  if (!letter) {
    return false;
  }

  switch (letter.ability) {
    case "Club":
      return !player?.isMember;
    case "CopyAbilityInPosition1":
      return isAbilityCopyable(word, 0);
    case "CopyAbilityInPosition2":
      return isAbilityCopyable(word, 1);
    case "CopyAbilityInPosition3":
      return isAbilityCopyable(word, 2);
    case "CopyAbilityInPosition4":
      return isAbilityCopyable(word, 3);
    case "CopyAbilityInPosition5":
      return isAbilityCopyable(word, 4);
    case "Funding1":
      return true;
    case "Funding2":
      return true;
    case "InPosition1":
      return position === 0;
    case "InPosition2":
      return position === 1;
    case "InPosition3":
      return position === 2;
    case "InPosition4":
      return position === 3;
    case "InPositionLast":
      return position === word.length - 1;
    case "MaxWordLength4":
      return word.length <= 4;
    case "MaxWordLength5":
      return word.length <= 5;
    case "MaxWordLength6":
      return word.length <= 6;
    case "MaxWordLength7":
      return word.length <= 7;
    case "MinWordLength4":
      return word.length >= 4;
    case "MinWordLength5":
      return word.length >= 5;
    case "MinWordLength6":
      return word.length >= 6;
    case "MinWordLength7":
      return word.length >= 7;
    case "NextToVowel":
      return isNextToVowel(word, position);
    case "NextToWild":
      return isNextToVowel(word, position);
    case "NotNextToVowel":
      return !isNextToVowel(word, position);
    case "NotNextToWild":
      return !isNextToVowel(word, position);
    case "OtherInPosition1":
      return word.length >= 1;
    case "OtherInPosition2":
      return word.length >= 2;
    case "OtherInPosition3":
      return word.length >= 3;
    case "OtherInPosition4":
      return word.length >= 4;
    case "OtherInPosition5":
      return word.length >= 5;
    case "Retain":
      return true;
    case "RetainLeft":
      return position > 0;
    case "RetainRight":
      return position < word.length - 1;
    case "Vowels":
      return isVowelActive(word);
    case "Wild":
      return true;
    case "Wilds":
      return isWildsActive(word);
    case "WordLength4":
      return word.length === 4;
    case "WordLength5":
      return word.length === 5;
    case "WordLength6":
      return word.length === 6;
    case "WordLength7":
      return word.length === 7;

    default:
      return false;
  }
};
