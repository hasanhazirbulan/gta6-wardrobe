import { useRef } from "react";
import type { ItemSlot } from "../types";
import { useWardrobe, HAIR_COLORS } from "../store/useWardrobe";

const SLOT_ORDER: ItemSlot[] = ["hat", "glasses", "jacket", "top", "accessory", "bottom", "shoes"];

const SLOT_ICONS: Record<ItemSlot, string> = {
  hat: "🧢", glasses: "🕶", top: "👕", jacket: "🧥",
  bottom: "👖", shoes: "👟", accessory: "💍",
};

const SLOT_LABELS: Record<ItemSlot, string> = {
  hat: "Hat", glasses: "Glasses", top: "Top", jacket: "Jacket",
  bottom: "Bottom", shoes: "Shoes", accessory: "Accessory",
};

// Visual body-region colors for each slot
const SLOT_REGION: Record<ItemSlot, { top: string; height: string; label: string }> = {
  hat:       { top: "0%",   height: "10%", label: "HEAD" },
  glasses:   { top: "8%",   height: "6%",  label: "EYES" },
  jacket:    { top: "22%",  height: "22%", label: "JACKET" },
  top:       { top: "22%",  height: "22%", label: "TOP" },
  accessory: { top: "30%",  height: "10%", label: "ACC" },
  bottom:    { top: "50%",  height: "26%", label: "BOTTOM" },
  shoes:     { top: "80%",  height: "16%", label: "SHOES" },
};

export function Mannequin() {
  const { equipped, unequip, setActiveSlot, hairColor, setHairColor, setSnapshotOpen } = useWardrobe();
  const mannequinRef = useRef<HTMLDivElement>(null);

  const outfitValue = Object.values(equipped).reduce((sum, i) => sum + i.price, 0);

  return (
    <div className="flex flex-col gap-3">
      {/* Visual mannequin */}
      <div
        ref={mannequinRef}
        id="mannequin-capture"
        className="rounded-xl border overflow-hidden relative"
        style={{ borderColor: "#252f45", background: "#0a0e1a", minHeight: 280 }}
      >
        {/* Background grid */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: "linear-gradient(#ff2d7820 1px, transparent 1px), linear-gradient(90deg, #ff2d7820 1px, transparent 1px)",
            backgroundSize: "20px 20px",
          }}
        />

        {/* Hair color indicator */}
        <div className="absolute top-2 left-2 right-2 flex items-center gap-1.5 z-10">
          <div
            className="w-4 h-4 rounded-full border border-white/20"
            style={{ background: hairColor }}
          />
          <span className="text-xs" style={{ color: "#6b7280" }}>Hair</span>
        </div>

        {/* Figure */}
        <div className="relative mx-auto" style={{ width: 90, height: 280, marginTop: 8 }}>
          {/* Head */}
          <div
            className="absolute rounded-full border-2"
            style={{
              width: 36, height: 36, left: 27, top: 16,
              background: "#1e2535",
              borderColor: "#334155",
            }}
          >
            {/* Hair overlay */}
            <div
              className="absolute inset-0 rounded-full opacity-70"
              style={{
                background: hairColor,
                clipPath: "ellipse(50% 40% at 50% 20%)",
              }}
            />
          </div>

          {/* Body */}
          <div
            className="absolute rounded-sm"
            style={{ width: 44, height: 68, left: 23, top: 56, background: "#1e2535", border: "1px solid #334155" }}
          />

          {/* Arms */}
          <div className="absolute rounded-sm" style={{ width: 14, height: 54, left: 6, top: 60, background: "#1e2535", border: "1px solid #334155" }} />
          <div className="absolute rounded-sm" style={{ width: 14, height: 54, left: 70, top: 60, background: "#1e2535", border: "1px solid #334155" }} />

          {/* Legs */}
          <div className="absolute rounded-sm" style={{ width: 18, height: 72, left: 23, top: 128, background: "#1e2535", border: "1px solid #334155" }} />
          <div className="absolute rounded-sm" style={{ width: 18, height: 72, left: 49, top: 128, background: "#1e2535", border: "1px solid #334155" }} />

          {/* Feet */}
          <div className="absolute rounded-sm" style={{ width: 22, height: 10, left: 20, top: 199, background: "#1e2535", border: "1px solid #334155" }} />
          <div className="absolute rounded-sm" style={{ width: 22, height: 10, left: 48, top: 199, background: "#1e2535", border: "1px solid #334155" }} />

          {/* Clothing overlays — rendered by z-index (layer) */}
          {(["hat","glasses","jacket","top","accessory","bottom","shoes"] as ItemSlot[])
            .filter((slot) => equipped[slot])
            .sort((a, b) => (equipped[a]?.layer ?? 0) - (equipped[b]?.layer ?? 0))
            .map((slot) => {
              const item = equipped[slot]!;
              const region = SLOT_REGION[slot];
              const color = item.colors?.[0] ?? "#334155";
              return (
                <div
                  key={slot}
                  className="absolute flex items-center justify-center rounded-sm"
                  style={{
                    top: region.top,
                    height: region.height,
                    left: 0,
                    right: 0,
                    background: `${color}99`,
                    border: `1px solid ${color}`,
                    backdropFilter: "blur(2px)",
                  }}
                >
                  <span className="text-xs font-bold tracking-widest opacity-80" style={{ color: "#fff", fontSize: 8 }}>
                    {region.label}
                  </span>
                </div>
              );
            })}
        </div>

        {/* Snapshot button */}
        <button
          onClick={() => setSnapshotOpen(true)}
          className="absolute bottom-2 right-2 text-xs px-2 py-1 rounded border transition-all"
          style={{ borderColor: "#252f45", color: "#6b7280" }}
        >
          📸 Save
        </button>
      </div>

      {/* Hair color picker */}
      <div className="rounded-lg border p-3" style={{ borderColor: "#252f45", background: "#0d1117" }}>
        <p className="text-xs uppercase tracking-widest mb-2" style={{ color: "#6b7280" }}>Hair Color</p>
        <div className="flex gap-2 flex-wrap">
          {HAIR_COLORS.map((hc) => (
            <button
              key={hc.value}
              onClick={() => setHairColor(hc.value)}
              title={hc.label}
              className="w-6 h-6 rounded-full border-2 transition-all"
              style={{
                background: hc.value,
                borderColor: hairColor === hc.value ? "#ff2d78" : "#252f45",
                boxShadow: hairColor === hc.value ? "0 0 6px #ff2d78" : undefined,
              }}
            />
          ))}
        </div>
      </div>

      {/* Slot badges */}
      <div className="rounded-lg border p-3" style={{ borderColor: "#252f45", background: "#0d1117" }}>
        <p className="text-xs uppercase tracking-widest mb-2" style={{ color: "#6b7280" }}>Outfit</p>
        <div className="flex flex-col gap-1.5">
          {SLOT_ORDER.map((slot) => {
            const item = equipped[slot];
            const color = item?.colors?.[0];
            return (
              <div
                key={slot}
                className="flex items-center gap-2 rounded px-2 py-1.5 cursor-pointer transition-all"
                style={{
                  background: item ? `${color ?? "#ff2d78"}11` : "#111827",
                  border: `1px solid ${item ? (color ?? "#ff2d78") + "44" : "#1a2235"}`,
                }}
                onClick={() => setActiveSlot(slot)}
              >
                <span className="text-base w-6 text-center flex-shrink-0">{SLOT_ICONS[slot]}</span>
                <div className="flex-1 min-w-0">
                  {item ? (
                    <p className="text-xs font-medium truncate" style={{ color: "#e2e8f0" }}>{item.name}</p>
                  ) : (
                    <p className="text-xs" style={{ color: "#374151" }}>{SLOT_LABELS[slot]}</p>
                  )}
                </div>
                {item && (
                  <button
                    onClick={(e) => { e.stopPropagation(); unequip(slot); }}
                    className="text-xs w-5 h-5 flex items-center justify-center rounded flex-shrink-0 hover:text-red-400 transition-colors"
                    style={{ color: "#6b7280" }}
                    title="Remove"
                  >
                    ✕
                  </button>
                )}
              </div>
            );
          })}
        </div>

        {outfitValue > 0 && (
          <div className="mt-2 rounded px-2 py-1.5 flex items-center justify-between text-xs" style={{ background: "#111827", border: "1px solid #252f45" }}>
            <span style={{ color: "#6b7280" }}>Outfit value</span>
            <span className="font-bold" style={{ color: "#f5e642" }}>${outfitValue.toLocaleString()}</span>
          </div>
        )}
      </div>
    </div>
  );
}
