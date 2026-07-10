import React, { useContext } from "react";

import type { Letter, WordRowLetter } from "../../../types/Game";

export const WordRowContext = React.createContext<
  [WordRowLetter[], (letters: WordRowLetter[]) => void]
>([[], () => undefined]);

export const useWordRow = () => {
  const [wordRow, setWordRow] = useContext(WordRowContext);

  const setWildChar = (letter: Letter, char: string) => {
    const newLetter: Letter = { ...letter, character: char };
    setWordRow(
      wordRow.map((wordLetter) =>
        wordLetter?.dndId === newLetter.dndId ? newLetter : wordLetter
      )
    );
  };

  const addToWordRow = (letter: Letter, position: number) => {
    console.log("adding to word row", letter);
    const newWordRow = wordRow.map((wordLetter) =>
      wordLetter?.dndId === letter.dndId ? undefined : wordLetter
    );

    while (newWordRow.length <= position) {
      newWordRow.push(undefined);
    }

    newWordRow[position] = { ...letter, isPlaced: true };
    setWordRow(newWordRow);
  };

  const removeFromWordRow = (letter: Letter) => {
    console.log("removing from word row", letter);
    const newWordRow = wordRow.map((wordLetter) =>
      wordLetter?.dndId === letter.dndId ? undefined : wordLetter
    );
    setWordRow(newWordRow);
  };

  return {
    wordRow,
    setWildChar,
    addToWordRow,
    removeFromWordRow
  };
};
