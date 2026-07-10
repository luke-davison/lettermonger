import { useShopRow } from "../context/ShopRowContext";
import "./GameScreen.css";
import { ScoringPanels } from "./ScoringPanels";
import { ShopRow } from "./ShopRow";
import { WordRow } from "./WordRow";

export const GameScreenInner = () => {
  const { topRow, extrasRow } = useShopRow();
  return (
    <div className="main">
      <ShopRow letters={topRow} />
      <ShopRow letters={extrasRow} isExtras />
      <WordRow />
      <ScoringPanels />
    </div>
  );
};
