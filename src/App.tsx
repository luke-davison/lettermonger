import { GameScreen } from "./screens/game/GameScreen";
import { TitleBlock } from "./components/TitleBlock";
import "./App.css";
import { dummyGame } from "./testData/dummyGame";

function App() {
  return (
    <div className="app">
      <TitleBlock />
      <GameScreen game={dummyGame} />
    </div>
  );
}

export default App;
