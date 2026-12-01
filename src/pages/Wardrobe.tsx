import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import itemsData from "../data/items.json";
import storesData from "../data/stores.json";
import type { Item, Store } from "../types";
import { BagDrawer } from "../components/BagDrawer";
import { ItemPicker } from "../components/ItemPicker";
import { Mannequin } from "../components/Mannequin";
import { SnapshotModal } from "../components/SnapshotModal";
import { useWardrobe } from "../store/useWardrobe";

const items = itemsData as Item[];
const stores = storesData as Store[];

export function Wardrobe() {
  const { equipped, equip } = useWardrobe();
  const [searchParams, setSearchParams] = useSearchParams();

  // On mount: hydrate from URL params (?top=item-id&shoes=item-id…)
  useEffect(() => {
    const slots = ["hat", "glasses", "top", "jacket", "bottom", "shoes", "accessory"] as const;
    for (const slot of slots) {
      const id = searchParams.get(slot);
      if (id) {
        const item = items.find((i) => i.id === id);
        if (item) equip(item);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Keep URL in sync with equipped state
  useEffect(() => {
    const params = new URLSearchParams();
    for (const [slot, item] of Object.entries(equipped)) {
      if (item) params.set(slot, item.id);
    }
    setSearchParams(params, { replace: true });
  }, [equipped, setSearchParams]);

  return (
    <div className="flex flex-col h-full min-h-[calc(100svh-52px)]">
      {/* Sample data notice */}
      <div
        className="text-center text-xs py-1.5 px-4 flex-shrink-0"
        style={{ background: "#f5e64222", color: "#f5e642", borderBottom: "1px solid #f5e64233" }}
      >
        ⚠ SAMPLE DATA — verify locations in-game before trusting
      </div>

      {/* Share URL button */}
      {Object.keys(equipped).length > 0 && (
        <div className="flex justify-end px-3 py-1.5 border-b flex-shrink-0" style={{ borderColor: "#252f45" }}>
          <button
            onClick={() => { navigator.clipboard?.writeText(window.location.href); }}
            className="text-xs px-2 py-1 rounded border transition-all"
            style={{ borderColor: "#252f45", color: "#6b7280" }}
            title="Copy link to this outfit"
          >
            🔗 Share outfit
          </button>
        </div>
      )}

      {/* Main layout */}
      <div className="flex flex-col md:flex-row flex-1 overflow-hidden">
        <aside
          className="md:w-72 lg:w-80 flex-shrink-0 p-3 border-b md:border-b-0 md:border-r overflow-y-auto"
          style={{ borderColor: "#252f45" }}
        >
          <Mannequin />
        </aside>

        <main className="flex-1 overflow-hidden flex flex-col">
          <ItemPicker items={items} stores={stores} />
        </main>
      </div>

      <BagDrawer />
      <SnapshotModal />
    </div>
  );
}
