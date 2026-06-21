import { useDroppable } from "@dnd-kit/react";

export const DroppableCell = ({ id }: { id: number }) => {
  const { ref } = useDroppable({ id });

  return <div ref={ref} className="background-cell"></div>;
};
