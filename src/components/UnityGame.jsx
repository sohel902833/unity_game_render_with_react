import { useEffect, useRef, useState } from "react";
import "../styles/UnityGame.css";

const BUILD_FOLDER = "/Unity";

export function UnityGame({ onGameOver }) {
  const warningRef = useRef(null);
  const unityInstanceRef = useRef(null);
  // Track whether this component is still mounted to avoid setState after unmount
  const isMountedRef = useRef(true);
  const [progress, setProgress] = useState(0);
  const [loaded, setLoaded] = useState(false);

  const showBanner = (msg, type) => {
    if (!warningRef.current) return;
    const el = warningRef.current;
    const div = document.createElement("div");
    div.innerHTML = msg;
    div.style.cssText =
      type === "error"
        ? "background:#6b1a1a;padding:6px 10px;margin-bottom:4px;"
        : "background:#4a4a10;padding:6px 10px;margin-bottom:4px;";
    el.appendChild(div);
    el.style.display = "block";
    if (type !== "error") {
      setTimeout(() => {
        if (el.contains(div)) el.removeChild(div);
        if (!el.children.length) el.style.display = "none";
      }, 5000);
    }
  };

  useEffect(() => {
    isMountedRef.current = true;

    // ── Listen for Unity's game-over event ───────────────────────────
    const handleGameOver = (e) => onGameOver(e.detail.coins);
    window.addEventListener("unityGameOver", handleGameOver);

    // ── Inject loader script ─────────────────────────────────────────
    const script = document.createElement("script");
    script.src = `${BUILD_FOLDER}/Build/MaximmanDesktop.loader.js`;
    script.async = true;

    script.onload = () => {
      if (!isMountedRef.current) return; // unmounted before load finished
      window
        .createUnityInstance(
          document.getElementById("unity-canvas"),
          {
            dataUrl: `${BUILD_FOLDER}/Build/MaximmanDesktop.data.br`,
            frameworkUrl: `${BUILD_FOLDER}/Build/MaximmanDesktop.framework.js.br`,
            codeUrl: `${BUILD_FOLDER}/Build/MaximmanDesktop.wasm.br`,
            streamingAssetsUrl: `${BUILD_FOLDER}/StreamingAssets`,
            companyName: "YourCompany",
            productName: "MaximMan",
            productVersion: "0.1.0",
            showBanner,
          },
          (p) => {
            if (isMountedRef.current) setProgress(Math.round(p * 100));
          },
        )
        .then((instance) => {
          if (!isMountedRef.current) {
            // Component unmounted while Unity was still initialising — quit immediately
            instance.Quit().catch(() => {});
            return;
          }
          unityInstanceRef.current = instance;
          setLoaded(true);
        })
        .catch((msg) => showBanner(msg, "error"));
    };

    document.body.appendChild(script);

    // ── Cleanup — runs when "Play Again" unmounts this component ─────
    //
    // The GLctx crash happens because the old WebGL context is destroyed
    // while Unity's internal JS runtime still holds references to it.
    // Calling instance.Quit() properly tears down the WebGL context and
    // all associated GL objects BEFORE the canvas element is removed from
    // the DOM, preventing the "Cannot read properties of undefined (reading
    // 'GLctx')" error on the next mount.
    return () => {
      isMountedRef.current = false;
      window.removeEventListener("unityGameOver", handleGameOver);

      // Remove loader script
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }

      // Gracefully quit the Unity instance
      if (unityInstanceRef.current) {
        unityInstanceRef.current
          .Quit()
          .catch(() => {
            // Quit() can throw if the context is already gone; swallow it.
          })
          .finally(() => {
            unityInstanceRef.current = null;
          });
      }
    };
  }, []); // empty deps — runs once per mount/unmount cycle

  return (
    <div className="mm-unity-wrap">
      <div className="mm-unity-scanline" />

      <canvas id="unity-canvas" className="mm-unity-canvas" />

      {/* Loading overlay */}
      <div className={`mm-unity-loader${loaded ? " mm-loaded" : ""}`}>
        <div className="mm-loader-title">MaximMan</div>

        <svg className="mm-loader-hex" viewBox="0 0 72 72" fill="none">
          <polygon
            points="36,4 64,20 64,52 36,68 8,52 8,20"
            stroke="#e8ff57"
            strokeWidth="1.5"
            fill="none"
            opacity="0.25"
          />
          <polygon
            points="36,12 56,24 56,48 36,60 16,48 16,24"
            stroke="#e8ff57"
            strokeWidth="1"
            fill="none"
            opacity="0.45"
          />
          <polygon
            points="36,20 48,28 48,44 36,52 24,44 24,28"
            stroke="#e8ff57"
            strokeWidth="1.5"
            fill="rgba(232,255,87,0.06)"
          />
          <circle cx="36" cy="36" r="4" fill="#e8ff57" opacity="0.9" />
        </svg>

        <div className="mm-prog-container">
          <div className="mm-prog-track">
            <div className="mm-prog-fill" style={{ width: `${progress}%` }}>
              {progress > 0 && <div className="mm-prog-dot" />}
            </div>
          </div>
          <div className="mm-prog-meta">
            <span className="mm-prog-label">Loading Assets</span>
            <div className="mm-blink-dots">
              <div className="mm-bdot" />
              <div className="mm-bdot" />
              <div className="mm-bdot" />
            </div>
            <span className="mm-prog-pct">{progress}%</span>
          </div>
        </div>
      </div>

      <div ref={warningRef} className="mm-warning" />

      {loaded && (
        <button
          className="mm-fs-btn"
          onClick={() => unityInstanceRef.current?.SetFullscreen(1)}
          aria-label="Fullscreen"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            stroke="#e8ff57"
            strokeWidth="1.5"
          >
            <path d="M1 4V1h3M10 1h3v3M13 10v3h-3M4 13H1v-3" />
          </svg>
        </button>
      )}
    </div>
  );
}
