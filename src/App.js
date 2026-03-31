import React, { useState } from "react";
import LandingPage from "./Pages/Landingpage";
import GamePage from "./Game/GamePage";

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