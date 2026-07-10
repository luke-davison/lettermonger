import type { Letter } from "../../../types/Game";
import { generateId } from "./generateId";

export const getWild = (): Letter => {
  return {
    id: "wild",
    dndId: generateId(),
    character: "",
    price: 1,
    points: 0,
    color: 1,
    ability: "Wild"
  };
};
