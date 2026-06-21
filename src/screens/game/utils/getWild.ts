import type { Letter } from "../../../types/Game";

export const getWild = (): Letter => {
  return {
    id: "wild",
    character: "?",
    price: 1,
    points: 0,
    color: 1,
    ability: "Wild"
  };
};
