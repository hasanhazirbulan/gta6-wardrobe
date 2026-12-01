import type { StoreCategory, ItemSlot } from "../types";

const CATEGORIES: { value: StoreCategory; label: string }[] = [
  { value: "casual-street", label: "Casual" },
  { value: "sportswear", label: "Sport" },
  { value: "formal", label: "Formal" },
  { value: "souvenir-swim", label: "Swim" },
  { value: "thrift", label: "Thrift" },
  { value: "footwear", label: "Footwear" },
];

const SLOTS: { value: ItemSlot; label: string }[] = [
  { value: "hat", label: "Hat" },
  { value: "glasses", label: "Glasses" },
  { value: "top", label: "Top" },
  { value: "jacket", label: "Jacket" },
  { value: "bottom", label: "Bottom" },
  { value: "shoes", label: "Shoes" },
  { value: "accessory", label: "Accessory" },
];

export interface FilterState {
  category: StoreCategory | "all";
  slot: ItemSlot | "all";
  maxPrice: number;
  favoritesOnly: boolean;
}

interface Props {
  filters: FilterState;
  onChange: (f: FilterState) => void;
}

function Chip({
  active, label, onClick,
}: { active: boolean; label: string; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="px-2 py-0.5 rounded-full text-xs border transition-all whitespace-nowrap"
      style={{
        borderColor: active ? "#ff2d78" : "#252f45",
        background: active ? "#ff2d7822" : "transparent",
        color: active ? "#ff2d78" : "#6b7280",
      }}
    >
      {label}
    </button>
  );
}

export function Filters({ filters, onChange }: Props) {
  return (
    <div className="rounded-lg border p-3 space-y-3" style={{ borderColor: "#252f45", background: "#0d1117" }}>
      {/* Category */}
      <div>
        <p className="text-xs uppercase tracking-widest mb-1.5" style={{ color: "#6b7280" }}>Category</p>
        <div className="flex flex-wrap gap-1.5">
          <Chip active={filters.category === "all"} label="All" onClick={() => onChange({ ...filters, category: "all" })} />
          {CATEGORIES.map((c) => (
            <Chip
              key={c.value}
              active={filters.category === c.value}
              label={c.label}
              onClick={() => onChange({ ...filters, category: c.value })}
            />
          ))}
        </div>
      </div>

      {/* Slot */}
      <div>
        <p className="text-xs uppercase tracking-widest mb-1.5" style={{ color: "#6b7280" }}>Slot</p>
        <div className="flex flex-wrap gap-1.5">
          <Chip active={filters.slot === "all"} label="All" onClick={() => onChange({ ...filters, slot: "all" })} />
          {SLOTS.map((s) => (
            <Chip
              key={s.value}
              active={filters.slot === s.value}
              label={s.label}
              onClick={() => onChange({ ...filters, slot: s.value })}
            />
          ))}
        </div>
      </div>

      {/* Price */}
      <div>
        <p className="text-xs uppercase tracking-widest mb-1.5" style={{ color: "#6b7280" }}>
          Max Price: <span style={{ color: "#f5e642" }}>${filters.maxPrice.toLocaleString()}</span>
        </p>
        <input
          type="range"
          min={25}
          max={1000}
          step={25}
          value={filters.maxPrice}
          onChange={(e) => onChange({ ...filters, maxPrice: Number(e.target.value) })}
          className="w-full accent-[#ff2d78]"
        />
      </div>

      {/* Favorites */}
      <label className="flex items-center gap-2 cursor-pointer">
        <input
          type="checkbox"
          checked={filters.favoritesOnly}
          onChange={(e) => onChange({ ...filters, favoritesOnly: e.target.checked })}
          className="accent-[#ff2d78]"
        />
        <span className="text-xs" style={{ color: "#9ca3af" }}>❤ Favorites only</span>
      </label>
    </div>
  );
}
