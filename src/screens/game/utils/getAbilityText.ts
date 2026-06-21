import type { Ability } from "../../../types/Ability";

export const getAbilityText = (ability: Ability): string => {
  switch (ability) {
    case "CopyAbilityInPosition1":
      return "Copy ability in position one";
    case "CopyAbilityInPosition2":
      return "Copy ability in position two";
    case "CopyAbilityInPosition3":
      return "Copy ability in position three";
    case "CopyAbilityInPosition4":
      return "Copy ability in position four";
    case "Club":
      return "Join the club";
    case "Funding1":
      return "Increase funding by one";
    case "Funding2":
      return "Increase funding by two";
    case "InPosition1":
      return "In position one";
    case "InPosition2":
      return "In position two";
    case "InPosition3":
      return "In position three";
    case "InPosition4":
      return "In position four";
    case "InPositionLast":
      return "In last position";
    case "MaxWordLength4":
      return "Word is four or fewer letters";
    case "MaxWordLength5":
      return "Word is five or fewer letters";
    case "MaxWordLength6":
      return "Word is six or fewer letters";
    case "MaxWordLength7":
      return "Word is seven or fewer letters";
    case "MinWordLength4":
      return "Word is four or more letters";
    case "MinWordLength5":
      return "Word is five or more letters";
    case "MinWordLength6":
      return "Word is six or more letters";
    case "MinWordLength7":
      return "Word is seven or more letters";
    case "NextToVowel":
      return "Next to a vowel";
    case "NextToWild":
      return "Next to a wild";
    case "NotNextToVowel":
      return "Not next to a vowel";
    case "NotNextToWild":
      return "Not next to a wild";
    case "OtherInPosition1":
      return "Re-score position one";
    case "OtherInPosition2":
      return "Re-score position two";
    case "OtherInPosition3":
      return "Re-score position three";
    case "OtherInPosition4":
      return "Re-score position four";
    case "OtherInPosition5":
      return "Re-score position five";
    case "Retain":
      return "Retain this letter";
    case "RetainLeft":
      return "Retain the letter to the left";
    case "RetainRight":
      return "Retain the letter to the right";
    case "Vowels":
      return "One point for every vowel";
    case "Wild":
      return "Wild";
    case "Wilds":
      return "One point for every wild";
    case "WordLength4":
      return "Word is exactly four letters";
    case "WordLength5":
      return "Word is exactly five letters";
    case "WordLength6":
      return "Word is exactly six letters";
    case "WordLength7":
      return "Word is exactly seven letters";
  }

  return "";
};
