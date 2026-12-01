import { useParams, Link } from "react-router-dom";
import type { Store, Item } from "../types";
import storesData from "../data/stores.json";
import itemsData from "../data/items.json";
import { ItemCard } from "../components/ItemCard";
import { StoreInfo } from "../components/StoreInfo";
import { StoreMap } from "../components/StoreMap";

const stores = storesData as Store[];
const items = itemsData as Item[];

export function StoreDetail() {
  const { id } = useParams<{ id: string }>();
  const store = stores.find((s) => s.id === id);

  if (!store) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[40vh] gap-4">
        <p className="text-lg font-bold" style={{ color: "#ff2d78" }}>Store not found.</p>
        <Link to="/stores" className="text-sm" style={{ color: "#00f5ff" }}>← Back to Stores</Link>
      </div>
    );
  }

  const storeItems = items.filter((i) => i.storeIds.includes(store.id));

  return (
    <div className="max-w-2xl mx-auto px-3 py-4 space-y-4">
      <Link to="/stores" className="text-xs flex items-center gap-1 w-fit" style={{ color: "#6b7280" }}>
        ← All Stores
      </Link>

      <StoreInfo store={store} />

      <StoreMap stores={stores} highlightId={store.id} />

      <div>
        <p className="text-xs uppercase tracking-widest mb-2" style={{ color: "#6b7280" }}>
          Items sold here ({storeItems.length})
        </p>
        {storeItems.length === 0 ? (
          <p className="text-sm text-center py-6" style={{ color: "#4b5563" }}>
            No items catalogued for this store yet.
          </p>
        ) : (
          <div className="space-y-2">
            {storeItems.map((item) => (
              <ItemCard key={item.id} item={item} stores={stores} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
