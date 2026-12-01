import { useState } from "react";
import type { Store } from "../types";

const CATEGORY_COLORS: Record<string, string> = {
  "casual-street": "#ff2d78",
  sportswear: "#00f5ff",
  formal: "#c8b89a",
  "souvenir-swim": "#f5e642",
  thrift: "#a78bfa",
  footwear: "#34d399",
};

interface Props {
  stores: Store[];
  highlightId?: string;
  onSelect?: (store: Store) => void;
}

export function StoreMap({ stores, highlightId, onSelect }: Props) {
  const [hovered, setHovered] = useState<string | null>(null);
  const positioned = stores.filter((s) => s.mapX !== undefined && s.mapY !== undefined);
  const active = hovered ?? highlightId;

  return (
    <div className="rounded-xl border overflow-hidden" style={{ borderColor: "#252f45", background: "#0a0e1a" }}>
      {/* Map label */}
      <div className="px-3 py-2 border-b flex items-center justify-between" style={{ borderColor: "#252f45" }}>
        <p className="text-xs uppercase tracking-widest" style={{ color: "#6b7280" }}>Schematic Map — Vice City, Leonida</p>
        <p className="text-xs" style={{ color: "#374151" }}>SAMPLE positions</p>
      </div>

      {/* SVG map */}
      <div className="relative" style={{ paddingBottom: "66%" }}>
        <svg
          viewBox="0 0 400 265"
          className="absolute inset-0 w-full h-full"
          style={{ background: "#0a0e1a" }}
        >
          {/* Grid */}
          <defs>
            <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#ff2d7812" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="400" height="265" fill="url(#grid)" />

          {/* Water areas */}
          <rect x="0" y="0" width="400" height="40" fill="#0d2535" opacity="0.6" />
          <rect x="0" y="225" width="400" height="40" fill="#0d2535" opacity="0.6" />
          <rect x="330" y="0" width="70" height="265" fill="#0d2535" opacity="0.4" />

          {/* Roads — horizontal */}
          {[60, 110, 160, 210].map((y) => (
            <line key={y} x1="0" y1={y} x2="400" y2={y} stroke="#1a2535" strokeWidth="4" />
          ))}
          {/* Roads — vertical */}
          {[80, 160, 240, 320].map((x) => (
            <line key={x} x1={x} y1="0" x2={x} y2="265" stroke="#1a2535" strokeWidth="4" />
          ))}

          {/* Blocks */}
          <rect x="85" y="65" width="70" height="40" rx="2" fill="#111827" />
          <rect x="165" y="65" width="70" height="40" rx="2" fill="#111827" />
          <rect x="245" y="65" width="80" height="40" rx="2" fill="#111827" />
          <rect x="85" y="115" width="70" height="40" rx="2" fill="#111827" />
          <rect x="165" y="115" width="70" height="40" rx="2" fill="#111827" />
          <rect x="245" y="115" width="80" height="40" rx="2" fill="#111827" />
          <rect x="85" y="165" width="70" height="40" rx="2" fill="#111827" />
          <rect x="165" y="165" width="70" height="40" rx="2" fill="#111827" />

          {/* District labels */}
          {[
            { label: "VICE BEACH N", x: 200, y: 30 },
            { label: "DOWNTOWN", x: 155, y: 90 },
            { label: "PORT GALEANO", x: 155, y: 140 },
            { label: "OCEAN DRIVE", x: 285, y: 90 },
            { label: "EL RANCHO", x: 95, y: 185 },
            { label: "SANDY SHORES", x: 285, y: 185 },
          ].map(({ label, x, y }) => (
            <text key={label} x={x} y={y} textAnchor="middle" fill="#374151" fontSize="6" fontFamily="system-ui">
              {label}
            </text>
          ))}

          {/* Store pins */}
          {positioned.map((store) => {
            const cx = (store.mapX ?? 0.5) * 400;
            const cy = (store.mapY ?? 0.5) * 265;
            const color = CATEGORY_COLORS[store.category] ?? "#6b7280";
            const isActive = store.id === active;

            return (
              <g
                key={store.id}
                transform={`translate(${cx},${cy})`}
                style={{ cursor: "pointer" }}
                onClick={() => onSelect?.(store)}
                onMouseEnter={() => setHovered(store.id)}
                onMouseLeave={() => setHovered(null)}
              >
                {isActive && (
                  <circle r="12" fill={color} opacity="0.2">
                    <animate attributeName="r" values="10;14;10" dur="1.5s" repeatCount="indefinite" />
                  </circle>
                )}
                <circle r="5" fill={color} stroke="#060810" strokeWidth="1.5" opacity={isActive ? 1 : 0.8} />
                {isActive && (
                  <text y="-9" textAnchor="middle" fill={color} fontSize="7" fontFamily="system-ui" fontWeight="bold">
                    {store.name}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </div>

      {/* Legend */}
      <div className="px-3 py-2 border-t flex flex-wrap gap-x-3 gap-y-1" style={{ borderColor: "#252f45" }}>
        {Object.entries(CATEGORY_COLORS).map(([cat, color]) => (
          <div key={cat} className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full inline-block" style={{ background: color }} />
            <span className="text-xs" style={{ color: "#6b7280" }}>{cat.replace(/-/g, " ")}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
