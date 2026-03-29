import React, { useState } from "react";
import "./App.css";
import GameBoard from "./components/GameBoard";
import LevelSelector from "./components/LevelSelector";
import { levels } from "./levels/levels";
import Header from "./common/Header";
import Footer from "./common/Footer";

function App() {
  const [currentLevel, setCurrentLevel] = useState(0);
  const [code, setCode] = useState(levels[0].initialCode || "");
  const [completedLevels, setCompletedLevels] = useState([]);

  const handleLevelComplete = () => {
    if (!completedLevels.includes(currentLevel)) {
      setCompletedLevels([...completedLevels, currentLevel]);
    }
    if (currentLevel < levels.length - 1) {
      setCurrentLevel(currentLevel + 1);
      setCode(levels[currentLevel + 1].initialCode || "");
    }
  };

  const resetLevel = () => {
    setCode(levels[currentLevel].initialCode || "");
  };

  return (
    <div className="app">
      <Header />

      <div className="game-container">
        <LevelSelector
          levels={levels}
          currentLevel={currentLevel}
          completedLevels={completedLevels}
          setCurrentLevel={setCurrentLevel}
          setCode={setCode}
        />

        <GameBoard
          level={levels[currentLevel]}
          code={code}
          setCode={setCode}
          onLevelComplete={handleLevelComplete}
          resetLevel={resetLevel}
        />
      </div>

      <Footer />
    </div>
  );
}

export default App;
