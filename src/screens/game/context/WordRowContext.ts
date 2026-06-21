import React, { useContext } from "react";

import type { WordRowLetter } from "../../../types/Game";

export const WordRowContext = React.createContext<
  [WordRowLetter[], (letters: WordRowLetter[]) => void]
>([[], () => undefined]);

export const useWordRow = () => {
  return useContext(WordRowContext);
};
