import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Item, ItemSlot } from "../types";

type EquippedSlots = Partial<Record<ItemSlot, Item>>;

export const HAIR_COLORS = [
  { label: "Black",    value: "#1a1a1a" },
  { label: "Brown",    value: "#6b3a2a" },
  { label: "Blonde",   value: "#c8a060" },
  { label: "Red",      value: "#8b2500" },
  { label: "Platinum", value: "#e8e0d0" },
  { label: "Pink",     value: "#ff2d78" },
  { label: "Cyan",     value: "#00f5ff" },
];

interface WardrobeState {
  equipped: EquippedSlots;
  bag: Item[];
  favorites: string[];
  activeSlot: ItemSlot;
  bagOpen: boolean;
  hairColor: string;
  snapshotOpen: boolean;

  equip: (item: Item) => void;
  unequip: (slot: ItemSlot) => void;
  addToBag: (item: Item) => void;
  removeFromBag: (itemId: string) => void;
  setActiveSlot: (slot: ItemSlot) => void;
  toggleBag: () => void;
  toggleFavorite: (itemId: string) => void;
  setHairColor: (color: string) => void;
  setSnapshotOpen: (open: boolean) => void;
  reset: () => void;

  bagTotal: () => number;
  isBagged: (itemId: string) => boolean;
  isFavorite: (itemId: string) => boolean;
}

export const useWardrobe = create<WardrobeState>()(
  persist(
    (set, get) => ({
      equipped: {},
      bag: [],
      favorites: [],
      activeSlot: "top",
      bagOpen: false,
      hairColor: HAIR_COLORS[0].value,
      snapshotOpen: false,

      equip: (item) =>
        set((s) => ({ equipped: { ...s.equipped, [item.slot]: item } })),

      unequip: (slot) =>
        set((s) => {
          const next = { ...s.equipped };
          delete next[slot];
          return { equipped: next };
        }),

      addToBag: (item) =>
        set((s) =>
          s.bag.find((i) => i.id === item.id) ? s : { bag: [...s.bag, item] }
        ),

      removeFromBag: (itemId) =>
        set((s) => ({ bag: s.bag.filter((i) => i.id !== itemId) })),

      setActiveSlot: (slot) => set({ activeSlot: slot }),

      toggleBag: () => set((s) => ({ bagOpen: !s.bagOpen })),

      toggleFavorite: (itemId) =>
        set((s) => ({
          favorites: s.favorites.includes(itemId)
            ? s.favorites.filter((id) => id !== itemId)
            : [...s.favorites, itemId],
        })),

      setHairColor: (color) => set({ hairColor: color }),

      setSnapshotOpen: (open) => set({ snapshotOpen: open }),

      reset: () => set({ equipped: {}, bag: [], bagOpen: false }),

      bagTotal: () => get().bag.reduce((sum, i) => sum + i.price, 0),
      isBagged: (itemId) => get().bag.some((i) => i.id === itemId),
      isFavorite: (itemId) => get().favorites.includes(itemId),
    }),
    { name: "gta6-wardrobe" }
  )
);
