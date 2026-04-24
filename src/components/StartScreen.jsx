import "../styles/StartScreen.css";

export function StartScreen({ onPlay }) {
  return (
    <div className="mm-start">
      <div className="mm-grid-bg" />
      <div className="mm-vignette" />
      <div className="mm-orb mm-orb-1" />
      <div className="mm-orb mm-orb-2" />

      <div className="mm-start-inner">
        <div className="mm-badge">WebGL Edition</div>

        <div className="mm-logo-wrap">
          <div className="mm-logo">
            Maxim<span>Man</span>
          </div>
          <div className="mm-tagline">Survive. Collect. Dominate.</div>
        </div>

        <div className="mm-stats-row">
          <div className="mm-stat">
            <div className="mm-stat-value">10K+</div>
            <div className="mm-stat-label">Players</div>
          </div>
          <div className="mm-stat">
            <div className="mm-stat-value">3840</div>
            <div className="mm-stat-label">Top Score</div>
          </div>
          <div className="mm-stat">
            <div className="mm-stat-value">∞</div>
            <div className="mm-stat-label">Levels</div>
          </div>
        </div>

        <button className="mm-play-btn" onClick={onPlay}>
          Play Now
        </button>

        <div className="mm-how-to">
          <div className="mm-how-title">Controls</div>
          <div className="mm-controls">
            {[
              ["W", "Forward"],
              ["A", "Left"],
              ["S", "Back"],
              ["D", "Right"],
            ].map(([k, l]) => (
              <div className="mm-ctrl" key={k}>
                <div className="mm-key">{k}</div>
                <div className="mm-ctrl-label">{l}</div>
              </div>
            ))}
            <div className="mm-ctrl">
              <div className="mm-key" style={{ width: 60, fontSize: 11 }}>
                SPC
              </div>
              <div className="mm-ctrl-label">Jump</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
