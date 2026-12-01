import { Link } from "react-router-dom";
import type { Store } from "../types";
import storesData from "../data/stores.json";
import { useWardrobe } from "../store/useWardrobe";

const stores = storesData as Store[];

export function BagDrawer() {
  const { bag, bagOpen, toggleBag, removeFromBag, bagTotal, reset } = useWardrobe();

  if (!bagOpen) return null;

  // Group bag items by store for shopping route
  const routeMap = new Map<string, { store: Store; itemNames: string[] }>();
  for (const item of bag) {
    for (const storeId of item.storeIds) {
      const store = stores.find((s) => s.id === storeId);
      if (!store) continue;
      if (!routeMap.has(storeId)) routeMap.set(storeId, { store, itemNames: [] });
      routeMap.get(storeId)!.itemNames.push(item.name);
    }
  }
  const route = [...routeMap.values()];

  return (
    <div className="fixed inset-0 z-[60] flex justify-end">
      <div
        className="absolute inset-0"
        style={{ background: "#00000088" }}
        onClick={toggleBag}
      />

      <div
        className="relative z-[61] w-full max-w-xs flex flex-col border-l"
        style={{ background: "#0d1117", borderColor: "#ff2d7833" }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b flex-shrink-0" style={{ borderColor: "#252f45" }}>
          <h2 className="font-bold text-base" style={{ color: "#ff2d78" }}>🛍 Shopping Bag</h2>
          <button onClick={toggleBag} className="text-sm" style={{ color: "#6b7280" }}>✕ Close</button>
        </div>

        <div className="flex-1 overflow-y-auto">
          {/* Items */}
          <div className="p-3 space-y-2">
            {bag.length === 0 ? (
              <p className="text-center py-8 text-sm" style={{ color: "#374151" }}>
                Your bag is empty.<br />Hit BUY on any item.
              </p>
            ) : (
              bag.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-3 rounded-lg p-2.5 border"
                  style={{ background: "#111827", borderColor: "#252f45" }}
                >
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate" style={{ color: "#e2e8f0" }}>{item.name}</p>
                    <p className="text-xs" style={{ color: "#6b7280" }}>{item.slot}</p>
                  </div>
                  <span className="font-bold text-sm flex-shrink-0" style={{ color: "#f5e642" }}>
                    ${item.price.toLocaleString()}
                  </span>
                  <button
                    onClick={() => removeFromBag(item.id)}
                    className="text-xs w-5 h-5 flex items-center justify-center flex-shrink-0"
                    style={{ color: "#6b7280" }}
                  >✕</button>
                </div>
              ))
            )}
          </div>

          {/* Shopping Route */}
          {route.length > 0 && (
            <div className="px-3 pb-3">
              <p className="text-xs uppercase tracking-widest mb-2" style={{ color: "#6b7280" }}>Shopping Route</p>
              <div className="space-y-2">
                {route.map(({ store, itemNames }) => (
                  <Link
                    key={store.id}
                    to={`/stores/${store.id}`}
                    onClick={toggleBag}
                    className="block rounded-lg border p-2.5 transition-all hover:border-[#ff2d7866]"
                    style={{ background: "#111827", borderColor: "#252f45" }}
                  >
                    <p className="text-sm font-semibold" style={{ color: "#e2e8f0" }}>{store.name}</p>
                    <p className="text-xs mt-0.5" style={{ color: "#6b7280" }}>
                      {store.area} · {itemNames.join(", ")}
                    </p>
                    <p className="text-xs mt-1" style={{ color: "#00f5ff" }}>
                      {store.howToFind.slice(0, 60)}…
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        {bag.length > 0 && (
          <div className="px-4 py-3 border-t space-y-3 flex-shrink-0" style={{ borderColor: "#252f45" }}>
            <div className="flex justify-between items-center">
              <span className="text-sm" style={{ color: "#9ca3af" }}>
                {bag.length} item{bag.length !== 1 ? "s" : ""}
              </span>
              <span className="font-black text-lg" style={{ color: "#f5e642" }}>
                ${bagTotal().toLocaleString()}
              </span>
            </div>
            <button
              className="w-full py-2.5 rounded font-bold text-sm"
              style={{ background: "#ff2d78", color: "#060810", boxShadow: "0 0 12px #ff2d7866" }}
            >
              Checkout 🛒
            </button>
            <button
              onClick={reset}
              className="w-full py-1.5 rounded text-xs border"
              style={{ borderColor: "#252f45", color: "#6b7280" }}
            >
              Reset outfit + bag
            </button>
          </div>
        )}

        <p className="text-center text-xs py-3 flex-shrink-0" style={{ color: "#374151" }}>
          Fan-made — not affiliated with Rockstar Games
        </p>
      </div>
    </div>
  );
}
