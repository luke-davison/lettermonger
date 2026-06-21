import { generateId } from "../screens/game/utils/generateId";
import type { Game } from "../types/Game";

export const dummyGame: Game = {
  id: "2026-06-20",
  date: "2026-06-20",
  letters: [
    {
      id: generateId(),
      dndId: generateId(),
      character: "A",
      price: 4,
      points: 4,
      ability: "NextToWild",
      abilityPoints: 3,
      color: 7
    },
    {
      id: generateId(),
      dndId: generateId(),
      character: "L",
      price: 4,
      points: 4,
      ability: "InPositionLast",
      abilityPoints: 3,
      color: 2
    },
    {
      id: generateId(),
      dndId: generateId(),
      character: "U",
      price: 4,
      points: 4,
      ability: "MaxWordLength6",
      abilityPoints: 4,
      color: 3
    },
    {
      id: generateId(),
      dndId: generateId(),
      character: "M",
      price: 4,
      points: 4,
      ability: "WordLength7",
      abilityPoints: 3,
      color: 4
    },
    {
      id: generateId(),
      dndId: generateId(),
      character: "N",
      price: 3,
      points: 3,
      ability: "Vowels",
      abilityPoints: 3,
      color: 5
    },
    {
      id: generateId(),
      dndId: generateId(),
      character: "U",
      price: 1,
      points: 2,
      color: 0
    },
    {
      id: generateId(),
      dndId: generateId(),
      character: "S",
      price: 4,
      points: 4,
      ability: "NotNextToVowel",
      abilityPoints: 4,
      color: 6
    }
  ]
};
