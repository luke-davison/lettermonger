import { useState } from "react";
import type { Game, Letter, WordRowLetter } from "../../types/Game";
import { WordRowContext } from "./context/WordRowContext";
import { ShopRowContext } from "./context/ShopRowContext";
import { DragDropManager } from "./components/DragDropManager";
import { getWild } from "./utils/getWild";
import { GameScreenInner } from "./components/GameScreenInner";

interface GameScreenProps {
  game: Game;
}

export const GameScreen = ({ game }: GameScreenProps) => {
  const shopRowState = useState<Letter[]>([...game.letters, getWild()]);
  const wordRowState = useState<WordRowLetter[]>([]);

  return (
    <ShopRowContext.Provider value={shopRowState}>
      <WordRowContext.Provider value={wordRowState}>
        <DragDropManager>
          <GameScreenInner />
        </DragDropManager>
      </WordRowContext.Provider>
    </ShopRowContext.Provider>
  );
};
