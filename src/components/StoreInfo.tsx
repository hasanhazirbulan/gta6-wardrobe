import type { Store } from "../types";

const CATEGORY_LABELS: Record<string, string> = {
  "casual-street": "Casual / Street",
  sportswear: "Sportswear",
  formal: "Formal",
  "souvenir-swim": "Souvenir / Swim",
  thrift: "Thrift",
  footwear: "Footwear",
};

const CATEGORY_COLORS: Record<string, string> = {
  "casual-street": "#ff2d78",
  sportswear: "#00f5ff",
  formal: "#c8b89a",
  "souvenir-swim": "#f5e642",
  thrift: "#a78bfa",
  footwear: "#34d399",
};

interface Props {
  store: Store;
}

export function StoreInfo({ store }: Props) {
  const color = CATEGORY_COLORS[store.category] ?? "#6b7280";

  return (
    <div
      className="rounded-lg border p-4"
      style={{ borderColor: `${color}44`, background: "#0d1117" }}
    >
      <div className="flex items-start justify-between gap-2 mb-3">
        <h3 className="font-bold text-base leading-tight" style={{ color: "#e2e8f0" }}>
          {store.name}
        </h3>
        <span
          className="text-xs px-2 py-0.5 rounded-full whitespace-nowrap flex-shrink-0"
          style={{ background: `${color}22`, color, border: `1px solid ${color}55` }}
        >
          {CATEGORY_LABELS[store.category]}
        </span>
      </div>

      <div className="space-y-2 text-sm">
        <div className="flex gap-2">
          <span style={{ color: "#6b7280" }}>📍</span>
          <span style={{ color: "#9ca3af" }}>
            {store.area}, {store.county}
          </span>
        </div>

        <div className="flex gap-2">
          <span style={{ color: "#6b7280" }}>🗺</span>
          <span style={{ color: "#9ca3af" }}>{store.howToFind}</span>
        </div>

        {store.editionLocked && (
          <div className="flex gap-2">
            <span>🔒</span>
            <span style={{ color: "#f5e642" }}>Special Edition</span>
          </div>
        )}
      </div>
    </div>
  );
}
