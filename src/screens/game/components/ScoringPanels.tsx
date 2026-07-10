import { useShopRow } from "../context/ShopRowContext";
import { ScoringPanel } from "./ScoringPanel";
import "./ScoringPanels.css";

export const ScoringPanels = () => {
  const { shopRow } = useShopRow();

  return (
    <div className="scoring-panels">
      {shopRow.map((letter) => (
        <ScoringPanel letter={letter} />
      ))}
    </div>
  );
};
