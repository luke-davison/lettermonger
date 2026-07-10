import { DragDropProvider } from "@dnd-kit/react";
import { useState, type PropsWithChildren } from "react";
import { useShopRow } from "../context/ShopRowContext";
import { useWordRow } from "../context/WordRowContext";
import { generateId } from "../utils/generateId";

export const DragDropManager = (props: PropsWithChildren) => {
  const [dndId, setDndId] = useState<string | undefined>();
  const { shopRow, setShopRow } = useShopRow();
  const { wordRow, addToWordRow, removeFromWordRow } = useWordRow();

  const onDrop = (position: number | undefined) => {
    console.log(dndId, position);
    if (!dndId) return;
    const letter =
      shopRow.find((letter) => letter.dndId === dndId) ??
      wordRow.find((letter) => letter?.dndId === dndId);

    if (letter) {
      if (position === undefined) {
        removeFromWordRow(letter);
        setShopRow(
          shopRow.map((shopLetter) =>
            shopLetter.id === letter.id
              ? { ...shopLetter, dndId, isPlaced: false }
              : shopLetter
          )
        );
      } else {
        addToWordRow(letter, position);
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
