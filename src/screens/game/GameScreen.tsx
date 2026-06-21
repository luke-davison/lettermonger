import { useState } from "react";
import type { Game, Letter, WordRowLetter } from "../../types/Game";
import { ScoringPanels } from "./components/ScoringPanels";
import { ShopExtras } from "./components/ShopExtras";
import { ShopRow } from "./components/ShopRow";
import { WordRow } from "./components/WordRow";
import { WordRowContext } from "./context/WordRowContext";
import { ShopRowContext } from "./context/ShopRowContext";
import { DragDropManager } from "./components/DragDropManager";
import "./GameScreen.css";

interface GameScreenProps {
  game: Game;
}

export const GameScreen = ({ game }: GameScreenProps) => {
  const shopRowState = useState<Letter[]>(game.letters);
  const wordRowState = useState<WordRowLetter[]>([]);

  return (
    <ShopRowContext.Provider value={shopRowState}>
      <WordRowContext.Provider value={wordRowState}>
        <DragDropManager>
          <div className="main">
            <ShopRow />
            <ShopExtras />
            <WordRow />
            <ScoringPanels />
          </div>
        </DragDropManager>
      </WordRowContext.Provider>
    </ShopRowContext.Provider>
  );
};
