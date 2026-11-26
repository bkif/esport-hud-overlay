interface HudWidgetProps {
  accentColor: string;
  chamferPx: number;
}

export function RadarMinimap({ accentColor, chamferPx }: HudWidgetProps) {
  return (
    <div
      style={{
        borderColor: accentColor,
        clipPath: `polygon(${chamferPx}px 0, 100% 0, 100% calc(100% - ${chamferPx}px), calc(100% - ${chamferPx}px) 100%, 0 100%, 0 ${chamferPx}px)`,
      }}
      className="h-36 w-36 border bg-slate-900/80 p-3 backdrop-blur-md"
    >
      <div className="text-[10px] font-bold tracking-widest text-slate-400 uppercase">
        Radar // Sector B
      </div>
      <div className="relative mt-2 h-24 w-full rounded border border-white/10 bg-slate-950/70">
        <span
          style={{ backgroundColor: accentColor }}
          className="absolute top-1/2 left-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full"
        />
        <span className="absolute top-4 right-5 h-2 w-2 rounded-full bg-rose-500" />
        <span className="absolute bottom-5 left-6 h-2 w-2 rounded-full bg-emerald-400" />
      </div>
    </div>
  );
}

export function KillfeedTicker({ accentColor }: { accentColor: string }) {
  const events = [
    { killer: "Vortex", weapon: "AWP", victim: "Kestrel" },
    { killer: "Nyx", weapon: "AK-47", victim: "Rift" },
  ];
  return (
    <div className="space-y-1.5">
      {events.map((ev, idx) => (
        <div
          key={idx}
          style={{ borderLeftColor: accentColor }}
          className="border-l-2 bg-slate-900/85 px-3 py-1 text-xs backdrop-blur-md"
        >
          <span className="font-semibold text-white">{ev.killer}</span>{" "}
          <span className="text-slate-400">[{ev.weapon}]</span>{" "}
          <span className="font-semibold text-rose-400">{ev.victim}</span>
        </div>
      ))}
    </div>
  );
}

export function TelemetryBar() {
  return (
    <div className="inline-flex gap-4 rounded border border-white/10 bg-slate-900/80 px-3 py-1 font-mono text-xs text-emerald-400">
      <span>FPS: 240</span>
      <span>PING: 14ms</span>
      <span>LOSS: 0%</span>
    </div>
  );
}

export function VitalsBar({ accentColor, chamferPx }: HudWidgetProps) {
  return (
    <div
      style={{
        clipPath: `polygon(${chamferPx}px 0, 100% 0, 100% calc(100% - ${chamferPx}px), calc(100% - ${chamferPx}px) 100%, 0 100%, 0 ${chamferPx}px)`,
      }}
      className="flex items-center gap-6 border border-white/15 bg-slate-900/85 px-5 py-3 backdrop-blur-md"
    >
      <div>
        <div className="text-[10px] text-slate-400 uppercase">Health</div>
        <div className="font-mono text-2xl font-bold text-white">100</div>
      </div>
      <div>
        <div className="text-[10px] text-slate-400 uppercase">Armor</div>
        <div style={{ color: accentColor }} className="font-mono text-2xl font-bold">
          85
        </div>
      </div>
      <div>
        <div className="text-[10px] text-slate-400 uppercase">Ammo</div>
        <div className="font-mono text-2xl font-bold text-amber-300">28 / 90</div>
      </div>
    </div>
  );
}
