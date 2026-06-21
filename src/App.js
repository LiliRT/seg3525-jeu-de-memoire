import { useState, useCallback, useEffect } from "react";
import GameConfig from "./components/GameConfig";
import GameBoard from "./components/GameBoard";
import GameOver from "./components/GameOver";
import Navbar from "./components/Navbar";
import { themes } from "./data/themes";
import "./style/GameBoard.css";
import "./style/GameOver.css";
import "./style/Card.css";
import "./style/App.css";

function App() {
  const [screen, setScreen] = useState("home");
  const [settings, setSettings] = useState(null);
  const [result, setResult] = useState(null);
  const [showTimer, setShowTimer] = useState(true);
  const [gameId, setGameId] = useState(0);
  const handleGameEnd = useCallback((result) => {
    setResult(result);
    setScreen("gameover");
  }, []);
  const [isPaused, setIsPaused] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const toggleDarkMode = () => setDarkMode(d => !d);
  
  useEffect(() => {
    document.documentElement.setAttribute(
      "data-theme",
      darkMode ? "dark" : "light"
    );
  }, [darkMode]);

  function startGame(config) {
    setIsPaused(false);
    setSettings(config);
    setShowTimer(config.showTimer);
    setResult(null);
    setScreen("game");
  }

  function restart() {
    setIsPaused(false);
    setGameId(g => g + 1);
    setScreen("game");
    setResult(null);
  }

  function goHome() {
    setScreen("home");
    setResult(null);
    setSettings(null);
  }

  if (screen === "home") {
    return (
      <div>
        <Navbar
          darkMode={darkMode}
          toggleDarkMode={toggleDarkMode}
        />
        <GameConfig
          onStart={startGame}
          themes={themes}
          darkMode={darkMode}
          toggleDarkMode={toggleDarkMode}
        />
      </div>
    );
  }

  if (screen === "gameover") {
    return (
      <div>
        <Navbar
          darkMode={darkMode}
          toggleDarkMode={toggleDarkMode}
        />
        <GameOver
          time={result}
          onRestart={restart}
          onHome={goHome}
          darkMode={darkMode}
          toggleDarkMode={toggleDarkMode}
        />
      </div>
    );
  }

  return (
    <div>
      <Navbar
        // onHome={goHome}
        // onRestart={restart}
        // settings={settings}
        // toggleTimer={() => setShowTimer(!showTimer)}
        // showTimer={showTimer}
        // togglePause={() => setIsPaused(!isPaused)}
        // isPaused={isPaused}
        darkMode={darkMode}
        toggleDarkMode={toggleDarkMode}
      />

      <GameBoard
        onHome={goHome}
        onRestart={restart}
        key={gameId}
        settings={settings}
        showTimer={showTimer}
        isPaused={isPaused}
        togglePause={() => setIsPaused(p => !p)}
        onGameEnd={handleGameEnd}
        toggleTimer={() => setShowTimer(!showTimer)}
      />
    </div>
  );
}

export default App;