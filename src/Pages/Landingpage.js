import React, { useState, useEffect } from "react";
import "../Pages/Landingpage.css";

export default function LandingPage({ onStart, lastScores }) {
  // lastScores expected: array of { name, score }
  const [leaderboard, setLeaderboard] = useState([]);
  const [currentPlayers, setCurrentPlayers] = useState([
    { name: "Player 1", score: 0 },
    { name: "Player 2", score: 0 },
    { name: "Player 3", score: 0 },
    { name: "Player 4", score: 0 },
    { name: "Player 5", score: 0 },
  ]);

  // ⚡ Update leaderboard when lastScores change
  useEffect(() => {
    if (lastScores && lastScores.length > 0) {
      const updated = [...leaderboard, ...lastScores];
      updated.sort((a, b) => b.score - a.score);
      setLeaderboard(updated.slice(0, 5));
    }
  }, [lastScores]);

  return (
    <div className="landing-container">
      <h1 className="title">Hand Betting Game 🀄</h1>

      <button className="start-button" onClick={onStart}>
        New Game
      </button>

      {/* --- Current Players --- */}
      <h2 className="leaderboard-heading">Top 5 Leaderboard</h2>
      <ul className="leaderboard-list">
        {currentPlayers.map((p, idx) => (
          <li key={idx} className="leaderboard-item">
            {p.name} - {p.score}
          </li>
        ))}
      </ul>

      {/* --- Top 5 Leaderboard --- */}
      {/* <h2 className="leaderboard-heading">Top 5 Leaderboard</h2>
      <ul className="leaderboard-list">
        {leaderboard.length === 0 ? (
          <li className="leaderboard-item">No scores yet!</li>
        ) : (
          leaderboard.map((item, index) => (
            <li key={index} className="leaderboard-item">
              {item.name} - {item.score}
            </li>
          ))
        )}
      </ul> */}
    </div>
  );
}