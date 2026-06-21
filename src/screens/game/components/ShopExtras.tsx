import { getWild } from "../utils/getWild";
import { Letter } from "./Letter";
import "./ShopExtras.css";

export const ShopExtras = () => {
  const wild = getWild();

  return (
    <div className="shop-extras">
      <div className="shop-letter">
        <div className="letter-price">${wild.price}</div>
        <Letter letter={wild} />
      </div>
    </div>
  );
};
