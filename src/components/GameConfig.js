import React, { useState } from "react";

export default function GameConfig({ onStart, themes, darkMode, toggleDarkMode }) {
  const [theme, setTheme] = useState("Animaux");
  const [mode, setMode] = useState("classic");
  const [gridSize, setGridSize] = useState(18);
  const [timerType, setTimerType] = useState("stopwatch"); 
  const [timeLimit, setTimeLimit] = useState(2);
  const [showTimer, setShowTimer] = useState(true);
  const [timeUnit, setTimeUnit] = useState("minutes");
  let timeLimitInSeconds = timeUnit === "minutes" ? timeLimit * 60 : timeLimit;

  return (
    <div className="container">
      <div className="carte">
        <div className="form-group">
          <label><strong>Thème</strong></label>

          <div className="card-options">
            <label className={`option-card ${theme === "Animaux" ? "selected" : ""}`}>
              <input type="radio" name="theme" value="Animaux" checked={theme === "Animaux"} onChange={(e) => setTheme(e.target.value)}/>
              <span>Animaux</span>
            </label>

            <label className={`option-card ${theme === "Formes_geometriques" ? "selected" : ""}`}>
              <input type="radio" name="theme" value="Formes_geometriques" checked={theme === "Formes_geometriques"} onChange={(e) => setTheme(e.target.value)}/>
              <span>Formes géométriques</span>
            </label>

            <label className={`option-card ${theme === "Lettres" ? "selected" : ""}`}>
              <input type="radio" name="theme" value="Lettres" checked={theme === "Lettres"} onChange={(e) => setTheme(e.target.value)}/>
              <span>Lettres</span>
            </label>
          </div>
        </div>

        <div className="form-group">
          <label><strong>Mode</strong></label>

          <div className="card-options">
            <label className={`option-card ${mode === "classic" ? "selected" : ""}`}>
              <input type="radio" name="mode" value="classic" checked={mode === "classic"} onChange={(e) => setMode(e.target.value)}/>
              <span>Classique</span>
            </label>

            <label className={`option-card ${mode === "trio" ? "selected" : ""}`}>
              <input type="radio" name="mode" value="trio" checked={mode === "trio"} onChange={(e) => setMode(e.target.value)}/>
              <span>Trio</span>
            </label>
          </div>
        </div>

        <div className="form-group">
          <label><strong>Grille</strong></label>

          <div className="card-options">
            <label className={`option-card ${gridSize === 18 ? "selected" : ""}`}>
              <input type="radio" name="gridSize" value="18" checked={gridSize === 18} onChange={(e) => setGridSize(Number(e.target.value))}/>
              <span>6x3 - Facile</span>
            </label>

            <label className={`option-card ${gridSize === 24 ? "selected" : ""}`}>
              <input type="radio" name="gridSize" value="24" checked={gridSize === 24} onChange={(e) => setGridSize(Number(e.target.value))}/>
              <span>6x4 - Moyen</span>
            </label>

            <label className={`option-card ${gridSize === 36 ? "selected" : ""}`}>
              <input type="radio" name="gridSize" value="36" checked={gridSize === 36} onChange={(e) => setGridSize(Number(e.target.value))}/>
              <span>6x6 - Difficile</span>
            </label>
          </div>
        </div>

        <div className="form-group">
          <label><strong>Type de temps</strong></label>

          <div className="card-options">
            <label className={`option-card ${timerType === "stopwatch" ? "selected" : ""}`}>
              <input type="radio" name="timer" value="stopwatch" checked={timerType === "stopwatch"} onChange={() => setTimerType("stopwatch")}/>
              <span><i className="bi bi-stopwatch"></i> Chronomètre</span>
            </label>

            <label className={`option-card ${timerType === "countdown" ? "selected" : ""}`}>
              <input type="radio" name="timer" value="countdown" checked={timerType === "countdown"} onChange={() => setTimerType("countdown")}/>
              <span><i className="bi bi-hourglass-split"></i> Minuterie</span>
            </label>
          </div>
        </div>

        {timerType === "countdown" && (
          <div className="timer-settings">
            <label>Durée de la minuterie</label>

            <div className="timer-input-group">
              <input type="number" min="1" value={timeLimit} onChange={(e) => setTimeLimit(Number(e.target.value))}/>

              <select value={timeUnit} onChange={(e) => setTimeUnit(e.target.value)}>
                <option value="seconds">Secondes</option>
                <option value="minutes">Minutes</option>
              </select>
            </div>
          </div>
        )}

        <div className="form-group">
          <label className="switch-container">
            <span><strong>Afficher {timerType === "stopwatch" ? "le chronomètre" : "la minuterie"}</strong></span>

            <input
              type="checkbox"
              checked={showTimer}
              onChange={(e) => setShowTimer(e.target.checked)}
            />

            <span className="switch-slider"></span>
          </label>
        </div>

        <button onClick={() => onStart({theme, mode, gridSize, timerType, timeLimit: timeLimitInSeconds, showTimer})}>
          Jouer
        </button>
      </div>
    </div>
  );
}