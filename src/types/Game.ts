import type { Ability } from "./Ability";

export type Game = {
  id: string;
  date: string;
  letters: Letter[];
};

export type Letter = {
  id: string;
  dndId?: string;
  character: string;
  price: number;
  points: number;
  ability?: Ability;
  abilityPoints?: number;
  color?: number;
  isPlaced?: boolean;
};

export type WordRowLetter = Letter | undefined;
