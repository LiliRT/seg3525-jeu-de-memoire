import React from "react";
import "../style/Card.css";

export default function Card({ card, onClick }) {
  let stateClass = "hidden";

  if (card.matched) {
    stateClass = card.justMatched
      ? "matched-anim"
      : "matched";
  } else if (card.flipped) {
    stateClass = "flipped";
  }

  return (
    <div
      className={`card ${stateClass}`}
      onClick={() => onClick(card)}
      style={
        (card.flipped || card.matched)
          ? { backgroundColor: card.color }
          : undefined
      }
    >
      {(card.flipped || card.matched) ? card.symbol : "❓"}
    </div>
  );
}