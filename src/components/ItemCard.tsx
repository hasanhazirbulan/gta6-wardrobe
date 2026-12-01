import type { Item, Store } from "../types";
import { useWardrobe } from "../store/useWardrobe";

const SLOT_ICONS: Record<string, string> = {
  hat: "🧢", glasses: "🕶", top: "👕", jacket: "🧥",
  bottom: "👖", shoes: "👟", accessory: "💍",
};

interface Props {
  item: Item;
  stores: Store[];
  onClick?: () => void;
  selected?: boolean;
}

export function ItemCard({ item, stores, onClick, selected }: Props) {
  const { addToBag, removeFromBag, isBagged, equip, equipped, toggleFavorite, isFavorite } = useWardrobe();
  const bagged = isBagged(item.id);
  const favorite = isFavorite(item.id);
  const isEquipped = equipped[item.slot]?.id === item.id;
  const primaryStore = stores.find((s) => item.storeIds.includes(s.id));

  return (
    <div
      onClick={onClick}
      className="rounded-lg border p-3 cursor-pointer transition-all select-none"
      style={{
        borderColor: selected ? "#ff2d78" : isEquipped ? "#00f5ff55" : "#252f45",
        background: selected ? "#ff2d7811" : isEquipped ? "#00f5ff08" : "#0d1117",
        boxShadow: selected ? "0 0 12px #ff2d7844" : undefined,
      }}
    >
      <div className="flex items-start gap-2 mb-2">
        <span className="text-2xl leading-none">{SLOT_ICONS[item.slot]}</span>
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-sm leading-tight truncate" style={{ color: "#e2e8f0" }}>
            {item.name}
          </p>
          {primaryStore && (
            <p className="text-xs mt-0.5 truncate" style={{ color: "#6b7280" }}>{primaryStore.name}</p>
          )}
        </div>
        <button
          onClick={(e) => { e.stopPropagation(); toggleFavorite(item.id); }}
          className="flex-shrink-0 text-sm transition-all"
          style={{ color: favorite ? "#ff2d78" : "#374151" }}
          title={favorite ? "Remove from favorites" : "Add to favorites"}
        >
          {favorite ? "❤" : "♡"}
        </button>
      </div>

      {item.colors && item.colors.length > 0 && (
        <div className="flex gap-1 mb-2">
          {item.colors.map((c) => (
            <span key={c} className="w-3 h-3 rounded-full border border-white/10" style={{ background: c }} />
          ))}
        </div>
      )}

      <div className="flex items-center justify-between gap-2 mt-2">
        <span className="font-bold text-sm" style={{ color: "#f5e642" }}>
          ${item.price.toLocaleString()}
        </span>
        <div className="flex gap-1.5">
          <button
            onClick={(e) => { e.stopPropagation(); equip(item); }}
            className="text-xs px-2 py-0.5 rounded border transition-all"
            style={{
              borderColor: isEquipped ? "#00f5ff" : "#00f5ff55",
              color: isEquipped ? "#060810" : "#00f5ff",
              background: isEquipped ? "#00f5ff" : "transparent",
            }}
          >
            {isEquipped ? "On" : "Wear"}
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); bagged ? removeFromBag(item.id) : addToBag(item); }}
            className="text-xs px-2 py-0.5 rounded border transition-all"
            style={{
              borderColor: bagged ? "#ff2d78" : "#ff2d7855",
              color: bagged ? "#060810" : "#ff2d78",
              background: bagged ? "#ff2d78" : "transparent",
            }}
          >
            {bagged ? "✓" : "BUY"}
          </button>
        </div>
      </div>

      {!item.verified && (
        <p className="text-xs mt-1.5" style={{ color: "#6b7280" }}>⚠ unverified</p>
      )}
    </div>
  );
}
