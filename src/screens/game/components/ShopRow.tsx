import { useShopRow } from "../context/ShopRowContext";
import { Letter } from "./Letter";
import "./ShopRow.css";

export const ShopRow = () => {
  const [shopRow] = useShopRow();

  return (
    <div className="shop">
      {shopRow.map((letter) => (
        <div key={letter.dndId} className="shop-letter">
          <div className="letter-price">${letter.price}</div>
          <Letter letter={letter} />
        </div>
      ))}
    </div>
  );
};
