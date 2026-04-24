import { LEADERBOARD } from "./leaderboard";
import "../styles/GameOverScreen.css";

function getRankClass(rank) {
  if (rank === 1) return "mm-gold";
  if (rank === 2) return "mm-silver";
  if (rank === 3) return "mm-bronze";
  return "";
}

export function GameOverScreen({ coins, onRetry, onMenu }) {
  const playerName = "YOU";

  const playerEntry = {
    rank: null,
    name: playerName,
    coins,
    country: "🏴",
    isYou: true,
  };

  const merged = [...LEADERBOARD, playerEntry]
    .sort((a, b) => b.coins - a.coins)
    .map((entry, i) => ({ ...entry, rank: i + 1 }));

  const playerRank = merged.find((e) => e.isYou)?.rank ?? "—";
  const displayList = merged.slice(0, 10);

  return (
    <div className="mm-over">
      <div className="mm-over-grid" />
      <div className="mm-over-orb mm-over-orb-1" />

      <div className="mm-over-inner">
        {/* Left panel — result */}
        <div className="mm-panel">
          <div className="mm-panel-title">Round Complete</div>

          <div className="mm-over-title">
            Game
            <br />
            <span>Over</span>
          </div>

          <div className="mm-score-display">
            <div className="mm-score-label">Coins Earned</div>
            <div className="mm-score-value">{coins}</div>
            <div className="mm-score-suffix">coins collected</div>
          </div>

          <div>
            {[
              ["Your Rank", `#${playerRank} of ${merged.length}`],
              [
                "Status",
                coins >= 2000 ? "Elite" : coins >= 1000 ? "Veteran" : "Recruit",
              ],
              [
                "Top Score",
                `${LEADERBOARD[0].coins} by ${LEADERBOARD[0].name}`,
              ],
            ].map(([k, v]) => (
              <div className="mm-result-row" key={k}>
                <span className="mm-result-key">{k}</span>
                <span className="mm-result-val">{v}</span>
              </div>
            ))}
          </div>

          <button className="mm-retry-btn" onClick={onRetry}>
            Play Again
          </button>
          <button className="mm-menu-btn" onClick={onMenu}>
            Main Menu
          </button>
        </div>

        {/* Right panel — leaderboard */}
        <div className="mm-panel">
          <div className="mm-panel-title">Global Leaderboard</div>

          <div className="mm-lb-list">
            {displayList.map((entry) => (
              <div
                key={entry.name}
                className={`mm-lb-row${entry.isYou ? " mm-you" : ""}`}
              >
                <div className={`mm-lb-rank ${getRankClass(entry.rank)}`}>
                  {entry.rank <= 3
                    ? ["●", "●", "●"][entry.rank - 1]
                    : entry.rank}
                </div>
                <div className="mm-lb-avatar">
                  {entry.isYou ? "★" : entry.name.slice(0, 2).toUpperCase()}
                </div>
                <div className="mm-lb-name">
                  {entry.name}
                  {entry.isYou && <span className="mm-you-tag">you</span>}
                </div>
                <div className="mm-lb-flag">{entry.country}</div>
                <div className="mm-lb-coins">{entry.coins}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
