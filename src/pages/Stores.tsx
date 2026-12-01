import { useState } from "react";
import { Link } from "react-router-dom";
import Fuse from "fuse.js";
import type { Store, StoreCategory } from "../types";
import storesData from "../data/stores.json";
import itemsData from "../data/items.json";
import type { Item } from "../types";
import { StoreMap } from "../components/StoreMap";

const stores = storesData as Store[];
const items = itemsData as Item[];

const CATEGORIES: { value: StoreCategory | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "casual-street", label: "Casual" },
  { value: "sportswear", label: "Sport" },
  { value: "formal", label: "Formal" },
  { value: "souvenir-swim", label: "Swim" },
  { value: "thrift", label: "Thrift" },
  { value: "footwear", label: "Footwear" },
];

const CATEGORY_COLORS: Record<string, string> = {
  "casual-street": "#ff2d78",
  sportswear: "#00f5ff",
  formal: "#c8b89a",
  "souvenir-swim": "#f5e642",
  thrift: "#a78bfa",
  footwear: "#34d399",
};

export function Stores() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<StoreCategory | "all">("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const fuse = new Fuse(stores, { keys: ["name", "area", "county"], threshold: 0.35 });

  let visible = query ? fuse.search(query).map((r) => r.item) : stores;
  if (category !== "all") visible = visible.filter((s) => s.category === category);

  const itemCountFor = (storeId: string) => items.filter((i) => i.storeIds.includes(storeId)).length;

  return (
    <div className="max-w-4xl mx-auto px-3 py-4 space-y-4">
      <div>
        <h1 className="text-2xl font-black tracking-widest uppercase" style={{ color: "#ff2d78", textShadow: "0 0 12px #ff2d7866" }}>
          Stores
        </h1>
        <p className="text-xs mt-0.5" style={{ color: "#6b7280" }}>
          All known clothing stores in Vice City, Leonida
        </p>
      </div>

      {/* Search + category */}
      <div className="space-y-2">
        <div className="flex items-center gap-2 rounded-lg border px-3 py-2" style={{ borderColor: "#252f45", background: "#0d1117" }}>
          <span style={{ color: "#6b7280" }}>🔍</span>
          <input
            type="text"
            placeholder="Search stores…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 bg-transparent outline-none text-sm"
            style={{ color: "#e2e8f0" }}
          />
          {query && <button onClick={() => setQuery("")} style={{ color: "#6b7280" }}>✕</button>}
        </div>
        <div className="flex gap-1.5 overflow-x-auto pb-1">
          {CATEGORIES.map((c) => (
            <button
              key={c.value}
              onClick={() => setCategory(c.value)}
              className="px-3 py-1 rounded-full text-xs border whitespace-nowrap flex-shrink-0 transition-all"
              style={{
                borderColor: category === c.value ? "#ff2d78" : "#252f45",
                background: category === c.value ? "#ff2d7822" : "transparent",
                color: category === c.value ? "#ff2d78" : "#6b7280",
              }}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      {/* Map */}
      <StoreMap stores={visible} highlightId={selectedId ?? undefined} onSelect={(s) => setSelectedId(s.id === selectedId ? null : s.id)} />

      {/* Store list */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {visible.length === 0 ? (
          <p className="col-span-2 text-center py-8 text-sm" style={{ color: "#4b5563" }}>No stores found.</p>
        ) : (
          visible.map((store) => {
            const color = CATEGORY_COLORS[store.category] ?? "#6b7280";
            const count = itemCountFor(store.id);
            const isSelected = selectedId === store.id;
            return (
              <Link
                key={store.id}
                to={`/stores/${store.id}`}
                onClick={() => setSelectedId(store.id)}
                className="block rounded-xl border p-4 transition-all"
                style={{
                  borderColor: isSelected ? color : "#252f45",
                  background: isSelected ? `${color}11` : "#0d1117",
                  boxShadow: isSelected ? `0 0 10px ${color}44` : undefined,
                }}
              >
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-bold text-sm" style={{ color: "#e2e8f0" }}>{store.name}</h3>
                  <span
                    className="text-xs px-1.5 py-0.5 rounded-full whitespace-nowrap flex-shrink-0"
                    style={{ background: `${color}22`, color, border: `1px solid ${color}44` }}
                  >
                    {store.category.replace(/-/g, " ")}
                  </span>
                </div>
                <p className="text-xs mt-1" style={{ color: "#6b7280" }}>
                  📍 {store.area}, {store.county}
                </p>
                <p className="text-xs mt-1" style={{ color: "#374151" }}>
                  {count} item{count !== 1 ? "s" : ""} available
                </p>
              </Link>
            );
          })
        )}
      </div>
    </div>
  );
}
