// import React from "react";

// export default function Navbar({
//   onHome,
//   onRestart,
//   toggleTimer,
//   settings,
//   showTimer,
//   togglePause,
//   isPaused,
//   darkMode,
//   toggleDarkMode
// }) {
//   return (
//     <div className="navbar">
//       <button onClick={onHome}>
//         <i className="bi bi-house"></i> Accueil
//       </button>

//       <button onClick={onRestart}>
//         <i className="bi bi-arrow-clockwise"></i> Recommencer
//       </button>

//       <button onClick={togglePause}>
//         <i className={`bi ${isPaused ? "bi-play-fill" : "bi-pause-fill"}`}></i>
//         {isPaused ? " Reprendre" : " Pause"}
//       </button>

//       <button onClick={toggleTimer}>
//         <i className="bi bi-stopwatch"></i>

//         {showTimer ? " Masquer " : " Afficher "}

//         {settings.timerType === "stopwatch" ? "le chronomètre" : "la minuterie"}
//       </button>

//       <button onClick={toggleDarkMode}>
//         <i className={`bi ${darkMode ? "bi-sun" : "bi-moon"}`}></i>
//       </button>
//     </div>
//   );
// }

import React from "react";
import logo from '../data/logo.png'

export default function Navbar({
  darkMode,
  toggleDarkMode
}) {
  return (
    <header className="app-header">
      <div className="header-brand">
        <img className="logo" src={logo} alt="logo"/>

        <h1>Mémoire à la carte</h1>
      </div>

      <button onClick={toggleDarkMode}>
        <i className={`bi ${darkMode ? "bi-sun-fill" : "bi-moon-fill"}`}/>
      </button>
    </header>
  );
}