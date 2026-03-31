import React, { useEffect, useState } from "react";
import { createTiles, shuffle, updateTileValue } from "../Game/gameLogic";
import "../Game/Gmaepage.css";

// 🔹 Map tile data to Mahjong symbols
const tileSymbols = {
  Red: "🀄",
  Green: "🀅",
  White: "🀆",
  East: "🀀",
  West: "🀁",
  North: "🀂",
  South: "🀃",
  Dot: ["🀙","🀚","🀛","🀜","🀝","🀞","🀟","🀠","🀡"],
  Bamboo: ["🀐","🀑","🀒","🀓","🀔","🀕","🀖","🀗","🀘"],
  Character: ["🀇","🀈","🀉","🀊","🀋","🀌","🀍","🀎","🀏"]
};

const getTileSymbol = (tile) => {
  if (!tile) return "🀆";
  if (tile.type === "special") return tileSymbols[tile.name] || "🀆";
  if (tile.type === "number") {
    if (!tile.suit || !tile.rank) return "🀆";
    return tileSymbols[tile.suit][tile.rank - 1] || "🀆";
  }
  return "🀆";
};

// 🔹 Draw 3 tiles from deck
const drawHand = (drawPile, discardPile) => {
  let reshuffled = false;
  let hand = [];

  if (drawPile.length < 3 && discardPile.length > 0) {
    const newDeck = shuffle([...drawPile, ...discardPile]);
    drawPile = newDeck;
    discardPile = [];
    reshuffled = true;
  }

  for (let i = 0; i < 3; i++) {
    if (drawPile.length === 0) break;
    hand.push(drawPile.pop());
  }

  return { hand, drawPile, discardPile, reshuffled };
};

export default function GamePage({ onExit }) {
  const [drawPile, setDrawPile] = useState([]);
  const [discardPile, setDiscardPile] = useState([]);
  const [currentHand, setCurrentHand] = useState([]);
  const [history, setHistory] = useState([]);
  const [score, setScore] = useState(0);
  const [message, setMessage] = useState("");
  const [gameOver, setGameOver] = useState(false);
  const [reshuffleCount, setReshuffleCount] = useState(0);

  // 🎬 Start game
  useEffect(() => {
    const tiles = shuffle(createTiles());
    const { hand, drawPile: dp } = drawHand(tiles, []);
    setDrawPile(dp);
    setCurrentHand(hand);
    setDiscardPile([]);
    setHistory([]);
    setScore(0);
    setGameOver(false);
    setMessage("");
    setReshuffleCount(0);
  }, []);

  // 🔹 Calculate total value of hand
  const handTotal = (hand) => hand.reduce((sum, t) => sum + t.value, 0);

  // 🔹 Handle betting
  const handleBet = (prediction) => {
    if (gameOver) return;

    const result = drawHand([...drawPile], [...discardPile]);
    const nextHand = result.hand;
    let dp = result.drawPile;
    let dis = result.discardPile;
    let reshuffled = result.reshuffled;

    if (nextHand.length < 3) {
      setMessage("Not enough tiles! Game Over 💀");
      setGameOver(true);
      return;
    }

    const currentTotal = handTotal(currentHand);
    const nextTotal = handTotal(nextHand);

    let isWin =
      (prediction === "higher" && nextTotal > currentTotal) ||
      (prediction === "lower" && nextTotal < currentTotal);

    if (isWin) {
      setScore(score + 10);
      setMessage("You Win 🎉");

      // 🔹 Update special tiles in NEXT hand only
      nextHand.forEach((tile) => {
        if (tile.type === "special") {
          const updated = updateTileValue(tile, true);
          tile.value = updated.value;
        }
      });
    } else {
      setScore(score - 5);
      setMessage("You Lose ❌");

      // 🔹 Decrease special tiles in NEXT hand
      nextHand.forEach((tile) => {
        if (tile.type === "special") {
          const updated = updateTileValue(tile, false);
          tile.value = updated.value;
        }
      });
    }

    // 🔹 Add current hand to history
    setHistory([
      ...history,
      currentHand.map((t) => ({ ...t, symbol: getTileSymbol(t) })),
    ]);

    // 🔹 Game over check (any special tile 0 or 10)
    const allSpecials = [...nextHand, ...currentHand];
    if (allSpecials.some((t) => t.type === "special" && (t.value === 0 || t.value === 10))) {
      setGameOver(true);
      setMessage("Game Over 💀 (Tile limit reached)");
    }

    // 🔹 Check reshuffle count
    if (reshuffled) {
      const count = reshuffleCount + 1;
      setReshuffleCount(count);
      if (count === 3) {
        setGameOver(true);
        setMessage("Game Over 💀 (Deck finished 3 times)");
      }
    }

    // 🔹 Update piles & current hand
    setCurrentHand(nextHand);
    setDrawPile(dp);
    setDiscardPile([...dis, ...currentHand]);
  };

  const handleExit = () => {
    onExit(score);
  };

  return (
    <div className="game-container">
      <h1>Mahjong Bet Game 🎮</h1>
      <button className="exit-btn" onClick={handleExit}>Exit</button>

      {gameOver && <h2 className="final-score">Final Score: {score}</h2>}

      <h2>Current Hand</h2>
      <div className="current-hand">
        {currentHand.map((tile, idx) => (
          <div key={idx} className={`tile-card ${tile.type}`}>
            <div className="tile-symbol">{getTileSymbol(tile)}</div>
            <p className="tile-name">{tile.name}</p>
            <p className="tile-value">{tile.value}</p>
          </div>
        ))}
      </div>

      <div className="score-message">
        <span className="score">Score: {score}</span>
        <span className={`message ${message.includes("Win") ? "win" : "lose"}`}>{message}</span>
      </div>

      {!gameOver && (
        <div className="buttons">
          <button className="bet-button higher" onClick={() => handleBet("higher")}>Bet Higher 📈</button>
          <button className="bet-button lower" onClick={() => handleBet("lower")}>Bet Lower 📉</button>
        </div>
      )}

      <h3>History</h3>
      <div className="history-row">
        {history.map((hand, idx) => (
          <div key={idx} className="history-hand">
            {hand.map((tile, i) => (
              <div key={i} className={`history-tile ${tile.type}`}>
                {tile.symbol} <span className="history-info">{tile.name} ({tile.value})</span>
              </div>
            ))}
          </div>
        ))}
      </div>

      <div className="piles">
        <div className="draw-pile">🎴 Draw Pile: {drawPile.length}</div>
        <div className="discard-pile">🗑️ Discard Pile: {discardPile.length}</div>
      </div>
    </div>
  );
}