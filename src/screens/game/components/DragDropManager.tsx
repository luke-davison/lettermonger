import { DragDropProvider } from "@dnd-kit/react";
import { useState, type PropsWithChildren } from "react";
import { useShopRow } from "../context/ShopRowContext";
import { useWordRow } from "../context/WordRowContext";
import { generateId } from "../utils/generateId";

export const DragDropManager = (props: PropsWithChildren) => {
  const [dndId, setDndId] = useState<string | undefined>();
  const [shopRow, setShopRow] = useShopRow();
  const [wordRow, setWordRow] = useWordRow();

  const onDrop = (place: number | undefined) => {
    if (!dndId) return;
    const letter =
      shopRow.find((letter) => letter.dndId === dndId) ??
      wordRow.find((letter) => letter?.dndId === dndId);

    if (letter) {
      if (place === undefined) {
        setWordRow(
          wordRow.map((wordLetter) =>
            wordLetter?.dndId === dndId ? undefined : wordLetter
          )
        );
        setShopRow(
          shopRow.map((shopLetter) =>
            shopLetter.id === letter.id ? { ...shopLetter, dndId } : shopLetter
          )
        );
      } else {
        const newWordRow = Array.from(wordRow).map((wordLetter) =>
          wordLetter?.dndId === dndId ? undefined : wordLetter
        );

        while (newWordRow.length <= place) {
          newWordRow.push(undefined);
        }
        newWordRow[place] = letter;
        setWordRow(newWordRow);
        setShopRow(
          shopRow.map((shopLetter) =>
            shopLetter.dndId === dndId
              ? {
                  ...shopLetter,
                  dndId: generateId()
                }
              : shopLetter
          )
        );
      }
    }

    setDndId(undefined);
  };

  return (
    <DragDropProvider
      onDragStart={(event) => {
        setDndId(String(event.operation.source?.id));
      }}
      onDragEnd={(event) => {
        onDrop(
          event.operation.target?.id === undefined
            ? undefined
            : Number(event.operation.target?.id)
        );
      }}
    >
      {props.children}
    </DragDropProvider>
  );
};
