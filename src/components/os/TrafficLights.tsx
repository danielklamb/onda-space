"use client";

interface Props {
  onClose: () => void;
  onMinimize: () => void;
  onZoom?: () => void;
}

const glyph = (d: string) => (
  <svg width="7" height="7" viewBox="0 0 8 8" stroke="rgba(0,0,0,0.7)" strokeWidth="1.4" fill="none">
    <path d={d} />
  </svg>
);

export function TrafficLights({ onClose, onMinimize, onZoom }: Props) {
  return (
    <div className="flex items-center gap-2">
      <button
        aria-label="Close window"
        className="traffic-light"
        style={{ background: "#ff5f57" }}
        onClick={onClose}
      >
        {glyph("M1.5 1.5 L6.5 6.5 M6.5 1.5 L1.5 6.5")}
      </button>
      <button
        aria-label="Minimize window"
        className="traffic-light"
        style={{ background: "#febc2e" }}
        onClick={onMinimize}
      >
        {glyph("M1.5 4 L6.5 4")}
      </button>
      <button
        aria-label="Expand window"
        className="traffic-light"
        style={{ background: onZoom ? "#28c840" : "rgba(255,255,255,0.15)" }}
        onClick={onZoom}
        disabled={!onZoom}
      >
        {onZoom && glyph("M2 4.8 L2 2 L4.8 2 M6 3.2 L6 6 L3.2 6")}
      </button>
    </div>
  );
}
