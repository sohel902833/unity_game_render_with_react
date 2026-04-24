import { useState } from "react";
import { StartScreen } from "./components/StartScreen";
import { UnityGame } from "./components/UnityGame";
import { GameOverScreen } from "./components/GameOverScreen";

// SCREEN states: "start" | "game" | "gameover"
export default function App() {
  const [screen, setScreen] = useState("start");
  const [earnedCoins, setEarnedCoins] = useState(0);

  const handlePlay = () => setScreen("game");
  const handleGameOver = (coins) => {
    setEarnedCoins(coins);
    setScreen("gameover");
  };
  const handleRetry = () => setScreen("game");
  const handleMenu = () => setScreen("start");

  return (
    <>
      {screen === "start" && <StartScreen onPlay={handlePlay} />}
      {screen === "game" && <UnityGame onGameOver={handleGameOver} />}
      {screen === "gameover" && (
        <GameOverScreen
          coins={earnedCoins}
          onRetry={handleRetry}
          onMenu={handleMenu}
        />
      )}
    </>
  );
}
