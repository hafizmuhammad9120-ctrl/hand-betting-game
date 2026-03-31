// 🔹 Game Logic: Tiles, Shuffle, Draw, Update

// --- Create Full Tile Deck ---
function createTiles() {
  const tiles = [];

  // --- Number Tiles: 1–9 for each suit, 3 copies each ---
  const suits = ["Bamboo", "Dot", "Character"];
  suits.forEach((suit) => {
    for (let rank = 1; rank <= 9; rank++) {
      for (let i = 0; i < 3; i++) {
        tiles.push({
          type: "number",
          suit,
          rank,
          name: `${rank} ${suit}`,
          value: rank, // initial value same as rank
        });
      }
    }
  });

  // --- Special Tiles: 5 types, 3 copies each ---
  const specialNames = ["East", "West", "Red", "Green", "White"];
  specialNames.forEach((name) => {
    for (let i = 0; i < 3; i++) {
      tiles.push({
        type: "special",
        name,
        value: 5, // starting value
      });
    }
  });

  return tiles;
}

// --- Shuffle Array ---
function shuffle(array) {
  return array.sort(() => Math.random() - 0.5);
}

// --- Draw Tiles from Deck ---
function drawTile(drawPile, discardPile) {
  if (drawPile.length === 0) {
    const newDeck = shuffle([...discardPile]);
    return {
      drawPile: newDeck,
      discardPile: [],
      drawn: newDeck.pop(),
      reshuffled: true,
    };
  }

  const drawn = drawPile.pop();
  return {
    drawPile,
    discardPile,
    drawn,
    reshuffled: false,
  };
}

// --- Update Tile Value (special tiles only get +1/-1) ---
function updateTileValue(tile, win) {
  if (tile.type !== "special") return tile;

  let newValue = tile.value + (win ? 1 : -1);
  if (newValue < 0) newValue = 0;
  if (newValue > 10) newValue = 10;
  return { ...tile, value: newValue };
}

// --- Export ---
export { createTiles, shuffle, drawTile, updateTileValue };