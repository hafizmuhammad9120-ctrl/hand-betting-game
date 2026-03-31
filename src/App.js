import React, { useState } from "react";
import LandingPage from "../src/Pages/Landingpage";
import GamePage from "../src/Game/GamePage";

function App() {
  const [screen, setScreen] = useState("landing");

  return (
    <div>
      {screen === "landing" && (
        <LandingPage onStart={() => setScreen("game")} />
      )}

      {screen === "game" && (
        <GamePage onExit={() => setScreen("landing")} />
      )}
    </div>
  );
}

export default App;