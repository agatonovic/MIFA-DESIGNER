/** One vehicle or machine, with the load drawings offered as types. */
export type SymbolVariation = { id: string; name: string };

export type SymbolFamily = {
  id: string;
  name: string;
  folder: string;
  variations: SymbolVariation[];
};

export const SYMBOL_FAMILIES: SymbolFamily[] = [
  {
    id: "truck",
    name: "Truck",
    folder: "Material",
    variations: [
      { id: "materials-truck-transfer", name: "Empty" },
      { id: "materials-truck-lv-full", name: "Large volume full" },
      { id: "materials-truck-lv-empty", name: "Large volume empty" },
      { id: "materials-truck-sb-full", name: "Small boxes full" },
      { id: "materials-truck-sb-empty", name: "Small boxes empty" },
      { id: "materials-truck-mixed-full", name: "Mixed full" },
      { id: "materials-truck-mixed-empty", name: "Mixed empty" },
    ],
  },
  {
    id: "forklift",
    name: "Forklift",
    folder: "Material",
    variations: [
      { id: "materials-forklift-transfer", name: "Transfer" },
      { id: "material-big-container-delivered-by-forklift-full", name: "Big container full" },
      { id: "material-big-container-delivered-by-forklift-empty", name: "Big container empty" },
      { id: "materials-forklift-sb-full", name: "Small boxes full" },
      { id: "materials-forklift-sb-empty", name: "Small boxes empty" },
    ],
  },
  {
    id: "tugger-train",
    name: "Tugger train",
    folder: "Material",
    variations: [
      { id: "materials-tugger-train-transfer-shelf-carts", name: "Shelf carts" },
      { id: "material-tugger-train-lv-full", name: "Large volume full" },
      { id: "material-tugger-train-lv-empty", name: "Large volume empty" },
      { id: "material-tugger-train-sb-full", name: "Small boxes full" },
      { id: "material-tugger-train-sb-empty", name: "Small boxes empty" },
      { id: "material-tugger-train-frame", name: "Frame" },
    ],
  },
  {
    id: "tugger-cart",
    name: "Tugger cart",
    folder: "Material",
    variations: [
      { id: "materials-tugger-cart-transfer-br-ro-ro", name: "Transfer" },
      { id: "material-tugger-cart-lv-full", name: "Large volume full" },
      { id: "material-tugger-cart-lv-empty", name: "Large volume empty" },
      { id: "material-tugger-cart-sb-full", name: "Small boxes full" },
      { id: "material-tugger-cart-sb-empty", name: "Small boxes empty" },
      { id: "material-big-container-delivered-by-tuggaer-cart-full", name: "Big container full" },
      { id: "material-big-container-delivered-by-tuggaer-cart-empty", name: "Big container empty" },
    ],
  },
  {
    id: "flat-cart",
    name: "Flat cart",
    folder: "Material",
    variations: [
      { id: "material-flat-cart-lv-full", name: "Large volume full" },
      { id: "material-flat-cart-lv-empty", name: "Large volume empty" },
      { id: "material-flat-cart-sb-full", name: "Small boxes full" },
      { id: "material-flat-cart-sb-empty", name: "Small boxes empty" },
      { id: "material-small-boxes-delivered-by-flat-carts-full", name: "Delivered full" },
      { id: "material-small-boxes-delivered-by-flat-carts-empty", name: "Delivered empty" },
    ],
  },
  {
    id: "cart-train",
    name: "Cart train",
    folder: "Material",
    variations: [
      { id: "material-cart-train-empty", name: "Empty" },
      { id: "material-cart-train-lv-full", name: "Large volume full" },
      { id: "material-cart-train-lv-empty", name: "Large volume empty" },
      { id: "material-cart-train-sb-full", name: "Small boxes full" },
      { id: "material-cart-train-sb-empty", name: "Small boxes empty" },
    ],
  },
  {
    id: "shelf-carts",
    name: "Shelf carts",
    folder: "Material",
    variations: [
      { id: "material-small-boxes-delivered-by-shelf-carts-full", name: "Full" },
      { id: "material-small-boxes-delivered-by-shelf-carts-empty", name: "Empty" },
    ],
  },
  {
    id: "agc",
    name: "AGC",
    folder: "Material",
    variations: [
      { id: "materials-agc-transfer", name: "Transfer" },
      { id: "material-agc-convoy-delivery", name: "Convoy" },
    ],
  },
  {
    id: "manual",
    name: "Manual",
    folder: "Material",
    variations: [
      { id: "materials-man-transfer", name: "Handled" },
      { id: "material-manual-transfert-pallet-jack", name: "Pallet jack" },
      { id: "material-manual-transfert-lifting-table", name: "Lifting table" },
    ],
  },
  {
    id: "production-line",
    name: "Production line",
    folder: "Process",
    variations: [
      { id: "process-production-line-in-sequences", name: "In sequences" },
      { id: "process-production-line-in-batches", name: "In batches" },
    ],
  },
];

const FAMILY_BY_ART = new Map<string, SymbolFamily>();
for (const family of SYMBOL_FAMILIES) {
  for (const variation of family.variations) FAMILY_BY_ART.set(variation.id, family);
}

export function symbolFamily(artId: string | undefined): SymbolFamily | null {
  if (!artId) return null;
  return FAMILY_BY_ART.get(artId) ?? null;
}

/** A line icon keeps a chosen type only while it is still the same vehicle as the flow label. */
export function iconDrawing(labeledId: string, savedArtwork: string | undefined) {
  if (!savedArtwork || savedArtwork === labeledId) return labeledId;
  const saved = symbolFamily(savedArtwork);
  const labeled = symbolFamily(labeledId);
  if (saved && labeled && saved.id === labeled.id) return savedArtwork;
  return labeledId;
}

export type LibraryDrawing = {
  key: string;
  artId: string;
  /** Name shown on the tile. */
  title: string;
  /** Name stored on the symbol when it is placed. */
  name: string;
  folder: string;
  variations: SymbolVariation[] | null;
  /** A built-in shape, when this tile is not a traced drawing. */
  shape?: "it";
};

type NamedArt = { id: string; name: string; folder: string };

/** The symbol grid. A family is one tile until a search asks for a specific type. */
export function libraryDrawings(arts: NamedArt[], folder: string, query: string): LibraryDrawing[] {
  const q = query.trim().toLowerCase();
  const drawings: LibraryDrawing[] = [];
  const collapsed = new Set<string>();
  for (const art of arts) {
    const family = symbolFamily(art.id);
    const haystack = `${art.name} ${art.folder} ${family?.name ?? ""}`.toLowerCase();
    if (q ? !haystack.includes(q) : art.folder !== folder) continue;
    if (family && (!q || family.name.toLowerCase().includes(q))) {
      if (collapsed.has(family.id)) continue;
      collapsed.add(family.id);
      drawings.push({
        key: `family:${family.id}`,
        artId: family.variations[0].id,
        title: family.name,
        name: family.name,
        folder: family.folder,
        variations: family.variations,
      });
      continue;
    }
    drawings.push({ key: `art:${art.id}`, artId: art.id, title: art.name, name: art.name, folder: art.folder, variations: null });
  }
  const it = "it system";
  if ((!q && folder === "Information") || (q.length > 0 && it.includes(q))) {
    drawings.unshift({ key: "shape:it", artId: "", title: "IT", name: "IT", folder: "Information", variations: null, shape: "it" });
  }
  return drawings;
}

/** The types inside one family, in the order they are offered. */
export function familyDrawings(familyId: string, arts: NamedArt[]): LibraryDrawing[] {
  const family = SYMBOL_FAMILIES.find((item) => item.id === familyId);
  if (!family) return [];
  return family.variations.flatMap((variation) => {
    const art = arts.find((item) => item.id === variation.id);
    if (!art) return [];
    return [{ key: `art:${art.id}`, artId: art.id, title: variation.name, name: art.name, folder: art.folder, variations: null }];
  });
}
