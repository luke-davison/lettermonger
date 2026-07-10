import { useWordRow } from "../context/WordRowContext";
import { DroppableCell } from "./DroppableCell";
import { Letter } from "./Letter";
import "./WordRow.css";

export const WordRow = () => {
  const { wordRow } = useWordRow();

  return (
    <div className="word-row">
      <div className="word-row-background">
        <DroppableCell id={0} />
        <DroppableCell id={1} />
        <DroppableCell id={2} />
        <DroppableCell id={3} />
        <DroppableCell id={4} />
        <DroppableCell id={5} />
        <DroppableCell id={6} />
      </div>
      <div className="word-row-container">
        {wordRow.map((letter, index) => {
          if (!letter) {
            return <div key={index} className="word-row-empty"></div>;
          }

          return (
            <div key={letter.dndId} className="word-row-letter">
              <Letter letter={letter} />
            </div>
          );
        })}
      </div>
    </div>
  );
};
