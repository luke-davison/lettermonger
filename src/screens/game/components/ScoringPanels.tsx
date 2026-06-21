import { useShopRow } from "../context/ShopRowContext";
import { getAbilityText } from "../utils/getAbilityText";
import { getWild } from "../utils/getWild";
import "./ScoringPanels.css";

export const ScoringPanels = () => {
  const [shopRow] = useShopRow();
  const wild = getWild();

  return (
    <div className="scoring-panels">
      {[...shopRow, wild].map((letter) => {
        if (!letter.ability) return;

        return (
          <div
            key={letter.id}
            className={"scoring-panel color-" + letter.color}
          >
            <div className="scoring-panel-text">
              {getAbilityText(letter.ability)}
            </div>
            {letter.abilityPoints ? (
              <div className="scoring-panel-value">{letter.abilityPoints}</div>
            ) : undefined}
          </div>
        );
      })}
    </div>
  );
};
