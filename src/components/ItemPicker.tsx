import { useState } from "react";
import type { Item, ItemSlot, Store } from "../types";
import { useWardrobe } from "../store/useWardrobe";
import { ItemCard } from "./ItemCard";
import { StoreInfo } from "./StoreInfo";
import { SearchBar } from "./SearchBar";
import { Filters, type FilterState } from "./Filters";

const SLOTS: ItemSlot[] = ["hat", "glasses", "top", "jacket", "bottom", "shoes", "accessory"];

const SLOT_ICONS: Record<ItemSlot, string> = {
  hat: "🧢", glasses: "🕶", top: "👕", jacket: "🧥",
  bottom: "👖", shoes: "👟", accessory: "💍",
};

const SLOT_LABELS: Record<ItemSlot, string> = {
  hat: "Hat", glasses: "Glasses", top: "Top", jacket: "Jacket",
  bottom: "Bottom", shoes: "Shoes", accessory: "Accessory",
};

interface Props {
  items: Item[];
  stores: Store[];
}

const DEFAULT_FILTERS: FilterState = { category: "all", slot: "all", maxPrice: 1000, favoritesOnly: false };

export function ItemPicker({ items, stores }: Props) {
  const { activeSlot, setActiveSlot, isFavorite } = useWardrobe();
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);
  const [showFilters, setShowFilters] = useState(false);

  // Apply filters on top of active slot
  const slotItems = items.filter((i) => {
    if (i.slot !== activeSlot) return false;
    if (filters.maxPrice < i.price) return false;
    if (filters.favoritesOnly && !isFavorite(i.id)) return false;
    if (filters.category !== "all") {
      const itemStores = stores.filter((s) => i.storeIds.includes(s.id));
      if (!itemStores.some((s) => s.category === filters.category)) return false;
    }
    return true;
  });

  const selectedItem = items.find((i) => i.id === selectedItemId);
  const selectedStores = selectedItem ? stores.filter((s) => selectedItem.storeIds.includes(s.id)) : [];

  const activeFiltersCount = [
    filters.category !== "all",
    filters.maxPrice < 1000,
    filters.favoritesOnly,
  ].filter(Boolean).length;

  return (
    <div className="flex flex-col h-full">
      {/* Search */}
      <div className="p-2 border-b" style={{ borderColor: "#252f45" }}>
        <SearchBar items={items} stores={stores} onSelectItem={(item) => { setActiveSlot(item.slot); setSelectedItemId(item.id); }} />
      </div>

      {/* Slot tabs */}
      <div className="flex gap-1 px-2 pt-1 overflow-x-auto border-b flex-shrink-0" style={{ borderColor: "#252f45" }}>
        {SLOTS.map((slot) => {
          const active = slot === activeSlot;
          return (
            <button
              key={slot}
              onClick={() => { setActiveSlot(slot); setSelectedItemId(null); }}
              className="flex flex-col items-center gap-0.5 px-3 py-2 rounded-t text-xs font-medium transition-all whitespace-nowrap flex-shrink-0"
              style={{
                background: active ? "#ff2d7822" : "transparent",
                color: active ? "#ff2d78" : "#6b7280",
                borderBottom: active ? "2px solid #ff2d78" : "2px solid transparent",
              }}
            >
              <span className="text-base">{SLOT_ICONS[slot]}</span>
              <span>{SLOT_LABELS[slot]}</span>
            </button>
          );
        })}
        <button
          onClick={() => setShowFilters((v) => !v)}
          className="flex flex-col items-center gap-0.5 px-3 py-2 rounded-t text-xs font-medium transition-all whitespace-nowrap flex-shrink-0 ml-auto"
          style={{
            color: activeFiltersCount > 0 ? "#f5e642" : "#6b7280",
            borderBottom: activeFiltersCount > 0 ? "2px solid #f5e642" : "2px solid transparent",
          }}
        >
          <span className="text-base">🎚</span>
          <span>Filter{activeFiltersCount > 0 ? ` (${activeFiltersCount})` : ""}</span>
        </button>
      </div>

      {/* Filters panel */}
      {showFilters && (
        <div className="p-2 border-b" style={{ borderColor: "#252f45" }}>
          <Filters filters={filters} onChange={setFilters} />
        </div>
      )}

      {/* Item list */}
      <div className="flex-1 overflow-y-auto p-2 space-y-2">
        {slotItems.length === 0 ? (
          <p className="text-center text-sm py-8" style={{ color: "#4b5563" }}>
            {activeFiltersCount > 0 ? "No items match current filters." : "No items in this slot yet."}
          </p>
        ) : (
          slotItems.map((item) => (
            <ItemCard
              key={item.id}
              item={item}
              stores={stores}
              selected={item.id === selectedItemId}
              onClick={() => setSelectedItemId(item.id === selectedItemId ? null : item.id)}
            />
          ))
        )}

        {/* Store info for selected item */}
        {selectedStores.length > 0 && (
          <div className="mt-3 space-y-2">
            <p className="text-xs uppercase tracking-widest px-1" style={{ color: "#6b7280" }}>Where to buy</p>
            {selectedStores.map((store) => (
              <StoreInfo key={store.id} store={store} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
