import { useState, useMemo } from "react";
import Fuse from "fuse.js";
import type { Item, Store } from "../types";
import { useWardrobe } from "../store/useWardrobe";

interface Props {
  items: Item[];
  stores: Store[];
  onSelectItem?: (item: Item) => void;
}

export function SearchBar({ items, stores, onSelectItem }: Props) {
  const [query, setQuery] = useState("");
  const { equip, addToBag, isBagged } = useWardrobe();

  const fuseItems = useMemo(
    () => new Fuse(items, { keys: ["name", "slot"], threshold: 0.35 }),
    [items]
  );
  const fuseStores = useMemo(
    () => new Fuse(stores, { keys: ["name", "area", "county", "category"], threshold: 0.35 }),
    [stores]
  );

  const q = query.trim();
  const matchedItems = q ? fuseItems.search(q).slice(0, 5).map((r) => r.item) : [];
  const matchedStores = q ? fuseStores.search(q).slice(0, 3).map((r) => r.item) : [];
  const hasResults = matchedItems.length > 0 || matchedStores.length > 0;

  return (
    <div className="relative">
      <div
        className="flex items-center gap-2 rounded-lg border px-3 py-2"
        style={{ borderColor: "#252f45", background: "#0d1117" }}
      >
        <span style={{ color: "#6b7280" }}>🔍</span>
        <input
          type="text"
          placeholder="Search items or stores…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="flex-1 bg-transparent outline-none text-sm"
          style={{ color: "#e2e8f0" }}
        />
        {q && (
          <button onClick={() => setQuery("")} style={{ color: "#6b7280" }}>✕</button>
        )}
      </div>

      {q && (
        <div
          className="absolute left-0 right-0 top-full mt-1 rounded-lg border z-30 overflow-hidden"
          style={{ background: "#0d1117", borderColor: "#252f45" }}
        >
          {!hasResults && (
            <p className="text-sm text-center py-4" style={{ color: "#6b7280" }}>No results</p>
          )}

          {matchedItems.length > 0 && (
            <>
              <p className="text-xs uppercase tracking-widest px-3 py-1.5" style={{ color: "#6b7280", background: "#111827" }}>
                Items
              </p>
              {matchedItems.map((item) => {
                const bagged = isBagged(item.id);
                return (
                  <div
                    key={item.id}
                    className="flex items-center gap-3 px-3 py-2 cursor-pointer hover:bg-[#111827] transition-colors border-b border-[#1a2235]"
                    onClick={() => { onSelectItem?.(item); setQuery(""); }}
                  >
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate" style={{ color: "#e2e8f0" }}>{item.name}</p>
                      <p className="text-xs" style={{ color: "#6b7280" }}>{item.slot} · ${item.price.toLocaleString()}</p>
                    </div>
                    <div className="flex gap-1.5 flex-shrink-0">
                      <button
                        onClick={(e) => { e.stopPropagation(); equip(item); setQuery(""); }}
                        className="text-xs px-1.5 py-0.5 rounded border"
                        style={{ borderColor: "#00f5ff55", color: "#00f5ff" }}
                      >Wear</button>
                      <button
                        onClick={(e) => { e.stopPropagation(); addToBag(item); setQuery(""); }}
                        className="text-xs px-1.5 py-0.5 rounded border"
                        style={{
                          borderColor: bagged ? "#ff2d78" : "#ff2d7855",
                          color: bagged ? "#060810" : "#ff2d78",
                          background: bagged ? "#ff2d78" : "transparent",
                        }}
                      >{bagged ? "✓" : "BUY"}</button>
                    </div>
                  </div>
                );
              })}
            </>
          )}

          {matchedStores.length > 0 && (
            <>
              <p className="text-xs uppercase tracking-widest px-3 py-1.5" style={{ color: "#6b7280", background: "#111827" }}>
                Stores
              </p>
              {matchedStores.map((store) => (
                <a
                  key={store.id}
                  href={`/stores/${store.id}`}
                  className="flex flex-col px-3 py-2 hover:bg-[#111827] transition-colors"
                  onClick={() => setQuery("")}
                >
                  <p className="text-sm font-medium" style={{ color: "#e2e8f0" }}>{store.name}</p>
                  <p className="text-xs" style={{ color: "#6b7280" }}>{store.area} · {store.category}</p>
                </a>
              ))}
            </>
          )}
        </div>
      )}
    </div>
  );
}
