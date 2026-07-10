import type { Letter } from "../../../types/Game";
import { getAbilityText } from "../utils/getAbilityText";
import "./ScoringPanels.css";

interface ScoringPanelProps {
  letter: Letter;
}

export const ScoringPanel = ({ letter }: ScoringPanelProps) => {
  if (!letter.ability) {
    return null;
  }

  return (
    <div className={"scoring-panel color-" + letter.color}>
      <div className="scoring-panel-text">{getAbilityText(letter.ability)}</div>
      {letter.abilityPoints ? (
        <div className="scoring-panel-value">{letter.abilityPoints}</div>
      ) : undefined}
    </div>
  );
};
