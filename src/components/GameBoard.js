import React, { useEffect, useState } from "react";
import Card from "./Card";
import { createCards, checkMatch } from "../utils/gameLogic";
import { themes } from "../data/themes";

export default function GameBoard({
  onHome,
  onRestart,
  settings,
  showTimer,
  isPaused,
  togglePause,
  onGameEnd,
  toggleTimer
}) {
  const [cards, setCards] = useState([]);
  const [selected, setSelected] = useState([]);
  const [time, setTime] = useState(0);
  const [initialTime, setInitialTime] = useState(0);
  const [isChecking, setIsChecking] = useState(false);
  const [moves, setMoves] = useState(0);
  const [matchesFound, setMatchesFound] = useState(0);
  const [gameStarted, setGameStarted] = useState(false);
  const totalMatches =
    settings.mode === "trio"
      ? settings.gridSize / 3
      : settings.gridSize / 2;
  const progress = Math.round( (matchesFound / totalMatches) * 100 );

  /**
   * Création d'une nouvelle partie
   */
  useEffect(() => {
    if (!settings) return;

    const themeCards = themes[settings.theme];

    if (!themeCards) {
      console.error("Thème invalide : ", settings.theme);
      return;
    }

    setCards(
      createCards(
        themeCards,
        settings.mode,
        settings.gridSize
      )
    );

    setSelected([]);
    setMoves(0);
    setMatchesFound(0);
    setIsChecking(false);
    setGameStarted(false);

    const startTime = settings.timerType === "countdown" ? settings.timeLimit: 0;

    setTime(startTime);
    setInitialTime(startTime);
  }, [settings]);

  /**
   * Chronomètre / timer
   */
  useEffect(() => {
    if (
      !settings ||
      !gameStarted ||
      isPaused
    ) {
      return;
    }

    const interval = setInterval(() => {
      setTime((previousTime) => {
        if (settings.timerType === "countdown") {
          if (previousTime <= 1) {
            clearInterval(interval);

            onGameEnd({
              time: initialTime,
              timerType: settings.timerType,
              timeLimit: initialTime,
              moves,
              matchesFound,
              totalMatches,
              mode: settings.mode,
              gridSize: settings.gridSize,
              reason: "timeout"
            });

            return 0;
          }

          return previousTime - 1;
        }

        return previousTime + 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [
    settings,
    initialTime,
    gameStarted,
    isPaused,
    onGameEnd,
    moves,
    matchesFound,
    totalMatches
  ]);

  /**
   * Fin de partie
   */
  useEffect(() => {
    if (cards.length === 0) return;

    const completed = cards.every(card => card.matched);

    function getUsedTime() {
      return settings.timerType === "countdown"
        ? initialTime - time
        : time;
    }


    if (completed) {
      onGameEnd({
        time: getUsedTime(),
        timerType: settings.timerType,
        timeLimit: initialTime,
        moves,
        matchesFound,
        totalMatches,
        mode: settings.mode,
        gridSize: settings.gridSize
      });
    }
  }, [
    cards,
    time,
    initialTime,
    settings.timerType,
    moves,
    matchesFound,
    totalMatches,
    settings.mode,
    settings.gridSize,
    onGameEnd
  ]);

  /**
   * Format du temps
   */
  function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;

    if (mins > 0) {
      return `${mins}m ${secs.toString().padStart(2, "0")}s`;
    }

    return `${secs}s`;
  }

  /**
   * Clic sur une carte
   */
  function handleClick(card) {
    if (
      isPaused ||
      isChecking ||
      card.flipped ||
      card.matched
    ) {
      return;
    }

    if (!gameStarted) {
      setGameStarted(true);
    }

    const needed =
      settings.mode === "trio"
        ? 3
        : 2;

    if (selected.length >= needed) {
      return;
    }

    const updatedCards = cards.map(c =>
      c.uid === card.uid
        ? { ...c, flipped: true }
        : c
    );

    const newSelected = [
      ...selected,
      card
    ];

    setCards(updatedCards);
    setSelected(newSelected);

    if (newSelected.length === needed) {

      setMoves(previous => previous + 1);

      setIsChecking(true);

      setTimeout(() => {
        evaluate(newSelected);
      }, 700);
    }
  }

  /**
   * Vérifie si les cartes sélectionnées correspondent
   */
  function evaluate(selectedCards) {
    const match = checkMatch(selectedCards, settings.mode);

    setCards(prev =>
      prev.map(card => {
        const isSelected = selectedCards.some(
          s => s.uid === card.uid
        );

        if (!isSelected) return card;

        if (match) {
          return {
            ...card,
            matched: true,
            justMatched: true
          };
        }

        return {
          ...card,
          flipped: false
        };
      })
    );

    if (match) {
      setMatchesFound(p => p + 1);

      setTimeout(() => {
        setCards(prev =>
          prev.map(c =>
            c.justMatched
              ? { ...c, justMatched: false }
              : c
          )
        );
      }, 600);
    }

    setSelected([]);
    setIsChecking(false);
  }

  return (
    <div className="game-layout">
      <aside className="game-sidebar">

        <div className="sidebar-card">

          <h3>Contrôles</h3>

          <div className="control-buttons">
            <button onClick={onHome}>
              <i className="bi bi-house"></i> Accueil
            </button>

            <button onClick={onRestart}>
              <i className="bi bi-arrow-clockwise"></i> Recommencer
            </button>

            <button onClick={togglePause}>
              <i className={`bi ${isPaused ? "bi-play-fill" : "bi-pause-fill"}`}></i>
              {isPaused ? " Reprendre" : " Pause"}
            </button>

            <button onClick={toggleTimer}>
              <i className="bi bi-stopwatch"></i>
              {showTimer ? " Masquer " : " Afficher "}{settings.timerType === "stopwatch" ? "le chronomètre" : "la minuterie"}
            </button>
          </div>
        </div>

        <div className="sidebar-card">

          <h3>Statistiques</h3>

          {showTimer && (
            <div className="stats-item">
              <span>{settings.timerType === "stopwatch" ? "Chronomètre" : "Minuterie"}</span>
              <strong>{formatTime(time)}</strong>
            </div>
          )}

          <div className="stats-item">
            <span>Coups</span>
            <strong>{moves}</strong>
          </div>

          <div className="stats-item">
            <span>
              {settings.mode === "trio" ? "Trios" : "Paires"}
            </span>

            <strong>
              {matchesFound}/{totalMatches}
            </strong>
          </div>

          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${progress}%` }}
            />
          </div>

        </div>

      </aside>

      <main className="game-content">
        <div className={`board grid-${settings.gridSize}`}>
          {cards.map(card => (<Card key={card.uid} card={card} onClick={handleClick}/>))}
        </div>
      </main>

      {isPaused && (
        <div className="pause-overlay" onClick={togglePause}>
          <h2><i className="bi-pause-fill"></i>Jeu en pause</h2>
          <button className="btn btn-light">
            <i className="bi-play-fill"></i> Reprendre
          </button>
        </div>
      )}
  </div>
  );
}