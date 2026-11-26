import { useState } from "react";
import {
  KillfeedTicker,
  RadarMinimap,
  TelemetryBar,
  VitalsBar,
} from "./components/HudWidgets";

export default function App() {
  const [accentColor, setAccentColor] = useState("#38bdf8");
  const [chamferPx, setChamferPx] = useState(12);
  const [showRadar, setShowRadar] = useState(true);
  const [showKillfeed, setShowKillfeed] = useState(true);

  return (
    <div className="relative flex min-h-screen flex-col justify-between bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-6">
      <div className="flex items-start justify-between gap-4">
        {showRadar ? (
          <RadarMinimap accentColor={accentColor} chamferPx={chamferPx} />
        ) : (
          <div />
        )}
        <div className="flex flex-col items-end gap-2">
          <TelemetryBar />
          {showKillfeed && <KillfeedTicker accentColor={accentColor} />}
        </div>
      </div>

      <div className="mx-auto my-auto w-full max-w-md rounded-xl border border-white/10 bg-slate-900/75 p-4 backdrop-blur-md">
        <h1 className="text-sm font-bold text-white">Esport HUD Customizer</h1>
        <div className="mt-3 space-y-3 text-xs text-slate-300">
          <label className="flex items-center justify-between">
            Accent Color
            <input
              type="color"
              value={accentColor}
              onChange={(e) => setAccentColor(e.target.value)}
            />
          </label>
          <label className="block">
            Corner Chamfer ({chamferPx}px)
            <input
              type="range"
              min={0}
              max={24}
              value={chamferPx}
              onChange={(e) => setChamferPx(Number(e.target.value))}
              className="mt-1 w-full accent-sky-400"
            />
          </label>
          <div className="flex gap-4">
            <label className="flex items-center gap-1.5">
              <input
                type="checkbox"
                checked={showRadar}
                onChange={(e) => setShowRadar(e.target.checked)}
              />
              Radar
            </label>
            <label className="flex items-center gap-1.5">
              <input
                type="checkbox"
                checked={showKillfeed}
                onChange={(e) => setShowKillfeed(e.target.checked)}
              />
              Killfeed
            </label>
          </div>
        </div>
      </div>

      <div className="flex justify-center">
        <VitalsBar accentColor={accentColor} chamferPx={chamferPx} />
      </div>
    </div>
  );
}
