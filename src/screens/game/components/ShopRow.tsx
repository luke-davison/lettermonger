import type { Letter as LetterType } from "../../../types/Game";
import { Letter } from "./Letter";
import "./ShopRow.css";

interface ShopRowProps {
  letters: LetterType[];
  isExtras?: boolean;
}

export const ShopRow = ({ letters, isExtras }: ShopRowProps) => {
  return (
    <div className={"shop" + (isExtras ? " shop-extras" : "")}>
      {letters.map((letter) => (
        <div key={letter.dndId} className="shop-letter">
          <div className="letter-price">${letter.price}</div>
          <Letter letter={letter} />
        </div>
      ))}
    </div>
  );
};
