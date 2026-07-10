import { useDraggable } from "@dnd-kit/react";
import type { Letter as LetterType } from "../../../types/Game";
import "./Letter.css";
import { useState } from "react";
import { WildDialog } from "./WildDialog";
import { useWordRow } from "../context/WordRowContext";

interface LetterProps {
  letter: LetterType;
}

export const Letter = ({ letter }: LetterProps) => {
  const { ref } = useDraggable({ id: letter.dndId ?? "" });
  const [isShowingDialog, setIsShowingDialog] = useState(false);
  const { setWildChar } = useWordRow();

  const hasDialog = letter.isPlaced && letter.ability === "Wild";

  const onClick = () => {
    if (hasDialog) {
      setIsShowingDialog(true);
    }
  };

  const onSelectWild = (char: string) => {
    setWildChar(letter, char);
  };

  return (
    <>
      <div
        id={letter.dndId}
        ref={ref}
        className={"letter color-" + letter.color}
        onClick={onClick}
      >
        <div className="letter-inner">{letter.character}</div>
        {letter.points ? (
          <div className="letter-score">{letter.points}</div>
        ) : undefined}
      </div>
      {hasDialog && (
        <WildDialog
          isOpen={isShowingDialog}
          onSelect={onSelectWild}
          onClose={() => setIsShowingDialog(false)}
        />
      )}
    </>
  );
};
