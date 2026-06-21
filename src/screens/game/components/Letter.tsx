import { useDraggable } from "@dnd-kit/react";
import type { Letter as LetterType } from "../../../types/Game";
import "./Letter.css";

interface LetterProps {
  letter: LetterType;
}

export const Letter = ({ letter }: LetterProps) => {
  const { ref } = useDraggable({ id: letter.dndId ?? "" });

  return (
    <div ref={ref} className={"letter color-" + letter.color}>
      <div className="letter-inner">{letter.character}</div>
      {letter.points ? (
        <div className="letter-score">{letter.points}</div>
      ) : undefined}
    </div>
  );
};
