export type StoreCategory =
  | "casual-street"
  | "sportswear"
  | "formal"
  | "souvenir-swim"
  | "thrift"
  | "footwear";

export type Store = {
  id: string;
  name: string;
  category: StoreCategory;
  county: string;
  area: string;
  howToFind: string;
  mapX?: number;
  mapY?: number;
  editionLocked?: boolean;
};

export type ItemSlot =
  | "hat"
  | "glasses"
  | "top"
  | "jacket"
  | "bottom"
  | "shoes"
  | "accessory";

export type Item = {
  id: string;
  name: string;
  slot: ItemSlot;
  storeIds: string[];
  price: number;
  colors?: string[];
  image?: string;
  layer: number;
  offset?: { x: number; y: number };
  verified: boolean;
};
