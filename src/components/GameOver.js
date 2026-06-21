export default function GameOver({
  time,
  onRestart,
  onHome,
  darkMode,
  toggleDarkMode
}) {
  if (!time) return <p>Chargement...</p>;

  function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;

    if (mins > 0) {
      return `${mins}m ${secs.toString().padStart(2, "0")}s`;
    }

    return `${secs}s`;
  }

  return (
    <div className="container">
      <div className="carte">

        <div className="form-title">
          <h1>Partie terminée</h1>
        </div>

        <div className="results-grid">
          
          <div className="result-box">
            <span>{time.mode === "classic" ? "Paires trouvées" : "Trios trouvés"}</span>
            <strong>{time.matchesFound + "/" + time.totalMatches}</strong>
          </div>

          <div className="result-box">
            <span>Coups joués</span>
            <strong>{time.moves}</strong>
          </div>

          <div className="result-box">
            <span>Temps utilisé - {time.timerType === "stopwatch" ? "Chronomètre" : "Minuterie"}</span>
            <div className="time-result">
              <strong>{formatTime(time.time)}</strong>{time.timerType === "countdown" && (<> / {formatTime(time.timeLimit)}</>)}
            </div>
          </div>

          <div className="result-box">
            <span>Performance</span>
            <strong>{" "} {time.moves > 0 ? Math.round((time.matchesFound / time.moves) * 100) : 0}%</strong>
          </div>

        </div>

        <div className="navbar">
          <button onClick={onHome}>
            <i className="bi bi-house"></i> Accueil
          </button>

          <button onClick={onRestart}>
            <i className="bi bi-arrow-clockwise"></i>Rejouer
          </button>

        </div>

      </div>
    </div>
  );
}