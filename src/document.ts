import { ART_BY_ID } from "./symbol-art";

export const SYMBOLS = [
  { id: "rectangle", label: "Rectangle" },
  { id: "supplier", label: "Supplier" },
  { id: "dock", label: "Dock" },
  { id: "warehouse", label: "Warehouse" },
  { id: "supermarket", label: "Supermarket" },
  { id: "kitting", label: "Kitting" },
  { id: "sequencing", label: "Sequencing" },
  { id: "production", label: "Production" },
  { id: "stock", label: "Stock" },
  { id: "it", label: "IT system" },
  { id: "empty", label: "Empties" },
] as const;

export type SymbolId = (typeof SYMBOLS)[number]["id"];

export const FLOW_KINDS = [
  { id: "material", label: "Material" },
  { id: "information", label: "Information" },
  { id: "empty", label: "Empty return" },
] as const;

export type FlowKind = (typeof FLOW_KINDS)[number]["id"];

export type NodeKind =
  | "supplier"
  | "dock"
  | "buffer"
  | "warehouse"
  | "kitting"
  | "sequencing"
  | "line"
  | "empties"
  | "emptiesDock"
  | "it";

export type Flow = {
  id: string;
  flowNumber: string;
  building: string;
  packaging: "" | "SB" | "LV";
  supplier: string;
  direct: boolean;
  dock: string;
  transportTruck: string;
  unloadingBuffer: boolean;
  bufferNumber: string;
  transportToWarehouse: string;
  warehouse: string;
  kitting: boolean;
  kitNumber: string;
  transportToKitting: string;
  sequencing: boolean;
  sequencingNumber: string;
  transportToSequencing: string;
  transportKitToLine: string;
  transportSeqToLine: string;
  productionLine: string;
  emptiesFromLine: string;
  emptiesFromSequencing: string;
  emptiesFromKitting: string;
  emptiesStore: string;
  emptiesDock: string;
  trigger: string;
  system: string;
};

export type ProjectInfo = {
  name: string;
  plant: string;
  shop: string;
  scenario: string;
  rate: string;
  shifts: string;
  perDay: string;
  diversity: string;
  updated: string;
};

export type MarkShape = "text" | "rectangle" | "ellipse" | "line";

export type QuarterTurn = 0 | 90 | 180 | 270;

export type TextAlign = "left" | "center" | "right";

export const TEXT_FACES = [
  { id: "sans", label: "Sans", family: "ui-sans-serif, system-ui, sans-serif" },
  { id: "serif", label: "Serif", family: "Georgia, 'Times New Roman', serif" },
  { id: "mono", label: "Mono", family: "ui-monospace, SFMono-Regular, Menlo, monospace" },
] as const;

export type TextFace = (typeof TEXT_FACES)[number]["id"];

/** One stretch of letters that share a style. A line break is a newline inside the text. */
export type TextRun = {
  text: string;
  bold?: boolean;
  color?: string;
  font?: number;
};

export type Mark = {
  id: string;
  name: string;
  symbol: SymbolId;
  x: number;
  y: number;
  width?: number;
  height?: number;
  shape?: MarkShape;
  /** Id of a traced drawing from the symbol folders. */
  artwork?: string;
  /** Mirror left to right. */
  flip?: boolean;
  /** Clockwise quarter turns. */
  turn?: QuarterTurn;
  color?: string;
  align?: TextAlign;
  bold?: boolean;
  /** Type size in pixels. The frame follows the letters. */
  font?: number;
  /** Line height as a multiple of the type size. Omitted is 1.25. */
  leading?: number;
  /** Extra space between letters, in pixels. Omitted is none. */
  tracking?: number;
  /** Typeface. Omitted is Sans. */
  face?: TextFace;
  /** Styled parts of the text. Omitted means the whole label uses the mark's style. */
  runs?: TextRun[];
  /** Shape fill. Omitted is white. "none" leaves the inside empty. */
  fill?: string;
  /** Shape border color. Omitted is black. */
  border?: string;
  /** Shape border thickness in pixels. Omitted is 1. Zero hides the border. */
  weight?: number;
  /** Corner radius of a rectangle, in sheet pixels. Omitted is square. Half the shorter side makes an oval with straight sides. */
  radius?: number;
  /** Dash pattern for a drawn line, as SVG lengths. Omitted is solid. */
  dash?: string;
  /** Arrowheads on a drawn line. Omitted is none. End follows the direction the line was drawn. */
  arrow?: ArrowEnds;
};

export type ArrowEnds = "end" | "start" | "both" | "none";

/** Stored end that puts the arrowhead on the right. A vertical line keeps the end of its path. */
export function arrowTowardScreen(points: { x: number; y: number }[]): "end" | "start" {
  const start = points[0];
  const end = points[points.length - 1];
  if (!start || !end) return "end";
  const dx = end.x - start.x;
  const dy = end.y - start.y;
  if (Math.abs(dx) < Math.abs(dy)) return "end";
  return dx >= 0 ? "end" : "start";
}

/** Toolbar value for a stored arrow, so the highlighted icon matches the head on the sheet. */
export function arrowOnScreen(stored: ArrowEnds, toward: "end" | "start"): ArrowEnds {
  if (stored === "none" || stored === "both" || toward === "end") return stored;
  return stored === "end" ? "start" : "end";
}

export type StrokeStyle = { color: string; dash: string; arrow?: ArrowEnds };

export type DrawnLink = {
  id: string;
  from: string;
  to: string;
  kind: FlowKind;
  label: string;
};

export type BoxSize = { width: number; height: number };

export type LineIcon = {
  x: number;
  y: number;
  width: number;
  height: number;
  flip?: boolean;
  turn?: QuarterTurn;
  /** Black ink in the drawing. Omitted keeps the original black. */
  color?: string;
  /** Dragged off the line. Otherwise it stays centered on the line as the symbols move. */
  placed?: boolean;
  /** A chosen type of the same vehicle. Omitted keeps the drawing that matches the flow label. */
  artwork?: string;
};

export type StackOrder = { back: string[]; front: string[] };

export type MifaDocument = {
  project: ProjectInfo;
  flows: Flow[];
  positions: Record<string, { x: number; y: number }>;
  glyphs?: Record<string, SymbolId>;
  marks?: Mark[];
  sizes?: Record<string, BoxSize>;
  bends?: Record<string, LineBend>;
  strokes?: Record<string, StrokeStyle>;
  links?: DrawnLink[];
  stack?: StackOrder;
  /** Moved or resized transport icons, keyed by the line and the word that produced them. */
  icons?: Record<string, LineIcon>;
  /** Flip, rotation, and ink color for symbols that come from the register. */
  poses?: Record<string, { flip?: boolean; turn?: QuarterTurn; color?: string }>;
  /** Library drawing shown in place of a register symbol, keyed by that symbol's id. */
  faces?: Record<string, string>;
  /** Symbols held at the layout center until they are unlocked. */
  locks?: Record<string, true>;
  /** Held where they are. A locked layer does not move until it is unlocked. */
  fixed?: Record<string, true>;
  /** Page origin and size. The origin moves when the sheet grows to the left or upward. */
  canvas?: SheetBox;
  /** Symbols that move and select as one. A double-click reaches one member. */
  groups?: PieceGroup[];
  /** Which of the layout recipes arranged this sheet. Omitted is the first recipe. */
  layoutVariant?: number;
  /** The register was laid out by the importer, so it can be laid out again. */
  generated?: boolean;
};

export type PieceGroup = { id: string; members: string[] };

export function pieceGroup(doc: MifaDocument, id: string): PieceGroup | undefined {
  return doc.groups?.find((group) => group.members.includes(id));
}

/** Join the picked symbols. A symbol already in a group brings the rest of that group with it. */
export function groupPieces(doc: MifaDocument, ids: string[]): MifaDocument {
  const picked = [...new Set(ids.filter(Boolean))];
  if (picked.length < 2) return doc;
  const members = [...new Set(picked.flatMap((id) => pieceGroup(doc, id)?.members ?? [id]))];
  if (members.length < 2) return doc;
  const already = doc.groups?.some((group) => group.members.length === members.length && members.every((id) => group.members.includes(id)));
  if (already) return doc;
  const covered = new Set(members);
  const rest = (doc.groups ?? []).filter((group) => !group.members.some((id) => covered.has(id)));
  return { ...doc, groups: [...rest, { id: createId("group"), members }] };
}

/** Take the group containing this symbol apart. The symbols stay where they are. */
export function ungroupPieces(doc: MifaDocument, id: string): MifaDocument {
  const hit = pieceGroup(doc, id);
  if (!hit) return doc;
  const groups = (doc.groups ?? []).filter((group) => group.id !== hit.id);
  return { ...doc, ...(groups.length ? { groups } : { groups: undefined }) };
}

export function pruneGroups(groups: PieceGroup[] | undefined, gone: Set<string>): PieceGroup[] | undefined {
  if (!groups) return undefined;
  const next = groups
    .map((group) => ({ ...group, members: group.members.filter((id) => !gone.has(id)) }))
    .filter((group) => group.members.length > 1);
  return next.length ? next : undefined;
}

export type Side = "n" | "e" | "s" | "w";

export type LinePort = { side: Side; at: number };

export type LineBend = {
  x: number;
  y: number;
  from?: LinePort;
  to?: LinePort;
  corners?: { x: number; y: number }[];
  /** Drawn from the stored corners. The automatic router does not add points back. */
  shaped?: boolean;
};

export function paintLayers(ids: string[], stack?: StackOrder) {
  const known = new Set(ids);
  const back = (stack?.back ?? []).filter((id) => known.has(id));
  const pinned = (stack?.front ?? []).filter((id) => known.has(id));
  const placed = new Set([...back, ...pinned]);
  return { back, front: [...ids.filter((id) => !placed.has(id)), ...pinned] };
}

/** Back to front, so a pasted copy keeps the order on the sheet. */
export function orderedIds(ids: string[], paint: string[]) {
  const rank = new Map(paint.map((id, index) => [id, index]));
  return [...ids].sort((a, b) => (rank.get(a) ?? 0) - (rank.get(b) ?? 0));
}

export function arrange(ids: string[], stack: StackOrder | undefined, id: string, where: "front" | "back"): StackOrder {
  const known = new Set(ids);
  const back = (stack?.back ?? []).filter((item) => known.has(item) && item !== id);
  const front = (stack?.front ?? []).filter((item) => known.has(item) && item !== id);
  if (where === "back") return { back: [id, ...back], front };
  return { back, front: [...front, id] };
}

export type SheetNode = {
  id: string;
  kind: NodeKind;
  symbol: SymbolId;
  label: string;
  x: number;
  y: number;
  width: number;
  height: number;
  flowIds: string[];
};

export type SheetEdge = {
  id: string;
  from: string;
  to: string;
  kind: FlowKind;
  label: string;
  flowIds: string[];
  /** Small boxes and large volume each keep their own line when both use the same hop. */
  pack?: "SB" | "LV";
};

/** Small boxes are green, large volume is symbol blue, empties are black, and information is a dashed blue. */
export function flowInk(edge: { kind: FlowKind; pack?: "SB" | "LV" }): { stroke: string; dash: string } {
  if (edge.kind === "information") return { stroke: "#1b4f9c", dash: "5 4" };
  if (edge.kind === "empty") return { stroke: "#202124", dash: "" };
  if (edge.pack === "LV") return { stroke: "#00b0f0", dash: "" };
  if (edge.pack === "SB") return { stroke: "#00ff00", dash: "" };
  return { stroke: "#202124", dash: "" };
}

/** Outline a symbol in its packaging color when every flow through it uses that packaging. An empty store stays black, with the return. */
export function packInk(kind: NodeKind, packs: Array<"" | "SB" | "LV">): string | undefined {
  if (kind === "supplier" || kind === "dock" || kind === "line" || kind === "it" || kind === "empties" || kind === "emptiesDock") return undefined;
  const named = [...new Set(packs.filter((pack) => pack === "SB" || pack === "LV"))];
  if (named.length !== 1) return undefined;
  return named[0] === "LV" ? "#00b0f0" : "#00ff00";
}

export type Sheet = {
  nodes: SheetNode[];
  edges: SheetEdge[];
  x: number;
  y: number;
  width: number;
  height: number;
};

export const SHEET_WIDTH = 2800;
export const SHEET_HEIGHT = 1800;
export const MIN_SHEET_WIDTH = 640;
export const MIN_SHEET_HEIGHT = 480;

export type SheetBox = { x: number; y: number; width: number; height: number };

function drawingBounds(doc: MifaDocument) {
  const sheet = buildSheet(doc);
  const boxes = [
    ...sheet.nodes,
    ...(doc.marks ?? []).map((mark) => ({ x: mark.x, y: mark.y, width: mark.width ?? 96, height: mark.height ?? 28 })),
  ];
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  for (const box of boxes) {
    minX = Math.min(minX, box.x);
    minY = Math.min(minY, box.y);
    maxX = Math.max(maxX, box.x + box.width);
    maxY = Math.max(maxY, box.y + box.height);
  }
  return boxes.length ? { minX, minY, maxX, maxY } : null;
}

/** Size a new page around the generated symbols. */
export function frameSheet(doc: MifaDocument, pad = 80): MifaDocument {
  const bounds = drawingBounds(doc);
  if (!bounds) return doc;
  const x = Math.floor(bounds.minX - pad);
  const y = Math.floor(bounds.minY - pad);
  const width = Math.max(MIN_SHEET_WIDTH, Math.ceil(bounds.maxX + pad) - x);
  const height = Math.max(MIN_SHEET_HEIGHT, Math.ceil(bounds.maxY + pad) - y);
  return { ...doc, canvas: { x, y, width, height } };
}

/** Grow the page until every generated symbol sits on it. A page that already covers them stays as it is. */
export function fitSheetPage(doc: MifaDocument, pad = 96): MifaDocument {
  const bounds = drawingBounds(doc);
  if (!bounds) return doc;
  const page = sheetBox(doc);
  const needsRoom = bounds.minX < page.x + 8 || bounds.minY < page.y + 8 || bounds.maxX > page.x + page.width - 8 || bounds.maxY > page.y + page.height - 8;
  if (!needsRoom) return doc;
  const x = Math.min(page.x, Math.floor(bounds.minX - pad));
  const y = Math.min(page.y, Math.floor(bounds.minY - pad));
  const width = Math.max(page.x + page.width, Math.ceil(bounds.maxX + pad)) - x;
  const height = Math.max(page.y + page.height, Math.ceil(bounds.maxY + pad)) - y;
  return { ...doc, canvas: { x, y, width, height } };
}

/** The page the drawing sits on. Missing means the original sheet. */
export function sheetBox(doc?: { canvas?: Partial<SheetBox> } | null): SheetBox {
  const canvas = doc?.canvas;
  const width = canvas?.width;
  const height = canvas?.height;
  if (typeof width !== "number" || typeof height !== "number" || width < MIN_SHEET_WIDTH || height < MIN_SHEET_HEIGHT) {
    return { x: 0, y: 0, width: SHEET_WIDTH, height: SHEET_HEIGHT };
  }
  return { x: typeof canvas?.x === "number" ? canvas.x : 0, y: typeof canvas?.y === "number" ? canvas.y : 0, width, height };
}

export const SYMBOL_SIZE: Record<SymbolId, { width: number; height: number }> = {
  rectangle: { width: 148, height: 64 },
  supplier: { width: 132, height: 88 },
  dock: { width: 128, height: 76 },
  warehouse: { width: 156, height: 92 },
  supermarket: { width: 156, height: 88 },
  kitting: { width: 132, height: 80 },
  sequencing: { width: 148, height: 80 },
  production: { width: 48, height: 280 },
  stock: { width: 112, height: 88 },
  it: { width: 128, height: 76 },
  empty: { width: 128, height: 76 },
};

const KIND_SYMBOL: Record<NodeKind, SymbolId> = {
  supplier: "supplier",
  dock: "dock",
  buffer: "stock",
  warehouse: "warehouse",
  kitting: "kitting",
  sequencing: "sequencing",
  line: "production",
  empties: "empty",
  emptiesDock: "dock",
  it: "it",
};

const COLUMN: Record<NodeKind, number> = {
  supplier: 0,
  dock: 1,
  buffer: 2,
  warehouse: 3,
  kitting: 4,
  sequencing: 4,
  line: 5,
  empties: 6,
  emptiesDock: 7,
  it: 3,
};

const NODE_FIELD: Record<NodeKind, keyof Flow> = {
  supplier: "supplier",
  dock: "dock",
  buffer: "bufferNumber",
  warehouse: "warehouse",
  kitting: "kitNumber",
  sequencing: "sequencingNumber",
  line: "productionLine",
  empties: "emptiesStore",
  emptiesDock: "emptiesDock",
  it: "system",
};

export function fieldForNode(kind: NodeKind): keyof Flow {
  return NODE_FIELD[kind];
}

const SYMBOL_COLUMN: Partial<Record<keyof Flow, NodeKind>> = {
  supplier: "supplier",
  dock: "dock",
  bufferNumber: "buffer",
  warehouse: "warehouse",
  kitNumber: "kitting",
  sequencingNumber: "sequencing",
  productionLine: "line",
  emptiesStore: "empties",
  emptiesDock: "emptiesDock",
  system: "it",
};

const LINE_COLUMN: Partial<Record<keyof Flow, FlowKind>> = {
  transportTruck: "material",
  transportToWarehouse: "material",
  transportToKitting: "material",
  transportToSequencing: "material",
  transportKitToLine: "material",
  transportSeqToLine: "material",
  emptiesFromLine: "empty",
  emptiesFromSequencing: "empty",
  emptiesFromKitting: "empty",
  trigger: "information",
};

/** A data cell that can be pointed at a symbol, or at a line. */
export function bindTarget(column: keyof Flow): { role: "symbol"; kind: NodeKind } | { role: "line"; kind: FlowKind } | null {
  const symbol = SYMBOL_COLUMN[column];
  if (symbol) return { role: "symbol", kind: symbol };
  const line = LINE_COLUMN[column];
  if (line) return { role: "line", kind: line };
  return null;
}

/** The value a flow cell stores for this symbol. Shared docks and warehouses keep the number only. */
export function symbolValue(node: { id: string; kind: NodeKind; label: string }) {
  const rest = node.id.startsWith(`${node.kind}:`) ? node.id.slice(node.kind.length + 1) : node.label;
  if (node.kind === "buffer" || node.kind === "kitting" || node.kind === "empties") return rest.split(":").pop() || node.label;
  if (node.kind === "supplier" || node.kind === "line" || node.kind === "it") return node.label || rest;
  return rest;
}

/** Point one flow cell at a symbol already on the sheet. Returns nothing when the symbol is the wrong kind. */
export function bindFlowSymbol(doc: MifaDocument, flowId: string, column: keyof Flow, node: { id: string; kind: NodeKind; label: string }): MifaDocument | null {
  if (SYMBOL_COLUMN[column] !== node.kind) return null;
  const value = symbolValue(node);
  return {
    ...doc,
    flows: doc.flows.map((flow) => {
      if (flow.id !== flowId) return flow;
      const next: Flow = { ...flow, [column]: value };
      if (column === "bufferNumber") next.unloadingBuffer = true;
      if (column === "kitNumber" || column === "sequencingNumber") {
        next.direct = false;
        if (column === "kitNumber") next.kitting = true;
        if (column === "sequencingNumber") next.sequencing = true;
      }
      return next;
    }),
  };
}

/** Point one flow cell at a line already on the sheet. The cell keeps that line's name. */
export function bindFlowLine(doc: MifaDocument, flowId: string, column: keyof Flow, edge: { kind: FlowKind; label: string }): MifaDocument | null {
  if (LINE_COLUMN[column] !== edge.kind || !edge.label.trim()) return null;
  return { ...doc, flows: doc.flows.map((flow) => (flow.id === flowId ? { ...flow, [column]: edge.label } : flow)) };
}

export function fieldForConnection(from: NodeKind, to: NodeKind, kind: FlowKind): keyof Flow | null {
  if (kind === "information") return "trigger";
  if (kind === "empty") {
    if (from === "line") return "emptiesFromLine";
    if (from === "kitting") return "emptiesFromKitting";
    if (from === "sequencing") return "emptiesFromSequencing";
    return null;
  }
  if (to === "dock" || to === "buffer") return "transportTruck";
  if (to === "warehouse") return "transportToWarehouse";
  if (to === "kitting") return "transportToKitting";
  if (to === "sequencing") return "transportToSequencing";
  if (to === "line") return from === "sequencing" ? "transportSeqToLine" : "transportKitToLine";
  return null;
}

const TEXT_KEYS = [
  "flowNumber",
  "building",
  "supplier",
  "dock",
  "transportTruck",
  "bufferNumber",
  "transportToWarehouse",
  "warehouse",
  "kitNumber",
  "transportToKitting",
  "sequencingNumber",
  "transportToSequencing",
  "transportKitToLine",
  "transportSeqToLine",
  "productionLine",
  "emptiesFromLine",
  "emptiesFromSequencing",
  "emptiesFromKitting",
  "emptiesStore",
  "emptiesDock",
  "trigger",
  "system",
] as const satisfies readonly (keyof Flow)[];

const BOOL_KEYS = ["direct", "unloadingBuffer", "kitting", "sequencing"] as const satisfies readonly (keyof Flow)[];

export function createId(prefix: string) {
  return `${prefix}-${Math.random().toString(36).slice(2, 8)}`;
}

export function snap(value: number, grid = 8) {
  return Math.round(value / grid) * grid;
}

/** Bounds of a straight line. A short drag returns null so a click can fall back to a default segment. */
export function lineMarkBox(from: { x: number; y: number }, to: { x: number; y: number }) {
  if (Math.hypot(to.x - from.x, to.y - from.y) < 8) return null;
  const x1 = snap(from.x);
  const y1 = snap(from.y);
  const x2 = snap(to.x);
  const y2 = snap(to.y);
  const dx = x2 - x1;
  const dy = y2 - y1;
  if (Math.hypot(dx, dy) < 8) return null;
  const across = dx * dy < 0;
  if (Math.abs(dy) < 8) return { x: Math.min(x1, x2), y: y1 - 1, width: Math.abs(dx), height: 2 };
  if (Math.abs(dx) < 8) return { x: x1 - 1, y: Math.min(y1, y2), width: 2, height: Math.abs(dy) };
  return {
    x: Math.min(x1, x2),
    y: Math.min(y1, y2),
    width: Math.abs(dx),
    height: Math.abs(dy),
    ...(across ? { flip: true as const } : {}),
  };
}

/** Shift keeps a move on one axis: the longer direction from where the drag started. */
export function straightMove(dx: number, dy: number, straight: boolean) {
  if (!straight) return { dx, dy };
  if (Math.abs(dx) >= Math.abs(dy)) return { dx, dy: 0 };
  return { dx: 0, dy };
}

export function nextQuarter(turn: QuarterTurn | undefined): QuarterTurn {
  return (((turn ?? 0) + 90) % 360) as QuarterTurn;
}

/** Resize from a handle. A side handle stretches that side. A corner keeps the drawing's proportions. A circle keeps both sides equal. */
export function resizeBox(
  handle: string,
  origin: { x: number; y: number; width: number; height: number },
  dx: number,
  dy: number,
  options?: { minWidth?: number; minHeight?: number; circle?: boolean; ratio?: number },
) {
  const minW = options?.minWidth ?? 40;
  const minH = options?.circle ? minW : (options?.minHeight ?? 40);
  let { x, y, width, height } = origin;
  if (handle.includes("e")) width = origin.width + dx;
  if (handle.includes("s")) height = origin.height + dy;
  if (handle.includes("w")) {
    width = origin.width - dx;
    x = origin.x + dx;
  }
  if (handle.includes("n")) {
    height = origin.height - dy;
    y = origin.y + dy;
  }
  const side = handle === "n" || handle === "e" || handle === "s" || handle === "w";
  if (options?.ratio && options.ratio > 0 && !options.circle && !side) {
    const ratio = options.ratio;
    const alongWidth = handle === "e" || handle === "w";
    const alongHeight = handle === "n" || handle === "s";
    const widthDriven = alongWidth || (!alongHeight && Math.abs(width - origin.width) >= Math.abs(height - origin.height));
    let nextWidth = Math.max(1, widthDriven ? width : height * ratio);
    let nextHeight = Math.max(1, widthDriven ? nextWidth / ratio : height);
    const longest = Math.max(nextWidth, nextHeight);
    const floor = Math.max(1, Math.min(minW, minH));
    if (longest < floor) {
      const scale = floor / longest;
      nextWidth *= scale;
      nextHeight *= scale;
    }
    const snapTo = Math.max(nextWidth, nextHeight) < 24 ? 1 : 8;
    if (nextWidth >= nextHeight) {
      nextWidth = Math.max(1, snap(nextWidth, snapTo));
      nextHeight = Math.max(1, Math.round(nextWidth / ratio));
    } else {
      nextHeight = Math.max(1, snap(nextHeight, snapTo));
      nextWidth = Math.max(1, Math.round(nextHeight * ratio));
    }
    if (handle.includes("w")) x = origin.x + origin.width - nextWidth;
    else if (alongHeight) x = origin.x + (origin.width - nextWidth) / 2;
    else x = origin.x;
    if (handle.includes("n")) y = origin.y + origin.height - nextHeight;
    else if (alongWidth) y = origin.y + (origin.height - nextHeight) / 2;
    else y = origin.y;
    return { x: snap(x), y: snap(y), width: nextWidth, height: nextHeight };
  }
  if (width < minW) {
    if (handle.includes("w")) x -= minW - width;
    width = minW;
  }
  if (height < minH) {
    if (handle.includes("n")) y -= minH - height;
    height = minH;
  }
  if (options?.circle) {
    const alongWidth = handle === "e" || handle === "w";
    const alongHeight = handle === "n" || handle === "s";
    const size = alongWidth ? width : alongHeight ? height : Math.abs(width - origin.width) >= Math.abs(height - origin.height) ? width : height;
    const side = Math.max(minW, size);
    if (handle.includes("w")) x = origin.x + origin.width - side;
    else if (alongHeight) x = origin.x + (origin.width - side) / 2;
    else x = origin.x;
    if (handle.includes("n")) y = origin.y + origin.height - side;
    else if (alongWidth) y = origin.y + (origin.height - side) / 2;
    else y = origin.y;
    width = side;
    height = side;
  }
  width = Math.max(minW, snap(width));
  height = options?.circle ? width : Math.max(minH, snap(height));
  if (options?.circle && handle.includes("w")) x = origin.x + origin.width - width;
  if (options?.circle && handle.includes("n")) y = origin.y + origin.height - height;
  return { x: snap(x), y: snap(y), width, height };
}

/** Top-left of a pasted group. In place keeps the original spot. Otherwise the group center lands on the point, stepping aside each time it is pasted again. */
export function pasteOrigin(bounds: { x: number; y: number; width: number; height: number }, at: { x: number; y: number } | "place", repeat = 1) {
  if (at === "place") return { x: bounds.x, y: bounds.y };
  const step = Math.max(0, repeat - 1) * 24;
  return { x: at.x - bounds.width / 2 + step, y: at.y - bounds.height / 2 + step };
}

/** One shift for every pasted symbol. Snapping each symbol on its own would change the gaps. */
export function pasteShift(bounds: { x: number; y: number }, fitted: { x: number; y: number }, inPlace: boolean) {
  return {
    dx: (inPlace ? fitted.x : snap(fitted.x)) - bounds.x,
    dy: (inPlace ? fitted.y : snap(fitted.y)) - bounds.y,
  };
}

/** The outline around every selected box. */
export function unionBox(boxes: { x: number; y: number; width: number; height: number }[]) {
  if (!boxes.length) return null;
  const x = Math.min(...boxes.map((box) => box.x));
  const y = Math.min(...boxes.map((box) => box.y));
  const right = Math.max(...boxes.map((box) => box.x + box.width));
  const bottom = Math.max(...boxes.map((box) => box.y + box.height));
  return { x, y, width: Math.max(0, right - x), height: Math.max(0, bottom - y) };
}

/** Move each selected box with the selection outline. A wider outline stretches each box across. A taller outline stretches each box down. */
export function resizeMembers(
  from: { x: number; y: number; width: number; height: number },
  to: { x: number; y: number; width: number; height: number },
  members: Record<string, { x: number; y: number; width: number; height: number }>,
) {
  const sx = from.width > 0 ? to.width / from.width : 1;
  const sy = from.height > 0 ? to.height / from.height : 1;
  const placed: Record<string, { x: number; y: number; width: number; height: number }> = {};
  for (const [id, member] of Object.entries(members)) {
    placed[id] = {
      x: snap(to.x + (member.x - from.x) * sx),
      y: snap(to.y + (member.y - from.y) * sy),
      width: Math.max(8, snap(member.width * sx)),
      height: Math.max(8, snap(member.height * sy)),
    };
  }
  return placed;
}

/** Grow or shrink a box around its center, and keep it on the sheet. Both sides move together, so a wide symbol stays wide. */
export function scaledBox(box: { x: number; y: number; width: number; height: number }, factor: number, page: SheetBox = sheetBox()) {
  return placeScaled(box, scaleToGrid(box.width, box.height, factor), page);
}

/** Grow or shrink a symbol from its drawing's proportions, even when the current box has been stretched. */
export function scaledSymbol(
  box: { x: number; y: number; width: number; height: number },
  naturalWidth: number,
  naturalHeight: number,
  turn: QuarterTurn | undefined,
  factor: number,
  page: SheetBox = sheetBox(),
) {
  const sideways = turn === 90 || turn === 270;
  const width = Math.max(1, sideways ? naturalHeight : naturalWidth);
  const height = Math.max(1, sideways ? naturalWidth : naturalHeight);
  const wide = width >= height;
  const measured = wide ? box.width : box.height;
  const ratio = width / height;
  const fitted = scaleToGrid(wide ? measured : measured * ratio, wide ? measured / ratio : measured, factor);
  return placeScaled(box, fitted, page);
}

function placeScaled(box: { x: number; y: number; width: number; height: number }, fitted: { width: number; height: number }, page: SheetBox) {
  const x = snap(box.x + (box.width - fitted.width) / 2);
  const y = snap(box.y + (box.height - fitted.height) / 2);
  return { ...keepOnSheet(x, y, fitted.width, fitted.height, page), width: fitted.width, height: fitted.height };
}

/** Snap the long side to the grid, then set the short side from the same ratio. The short side may be under one grid step. */
function scaleToGrid(width: number, height: number, factor: number) {
  const safeWidth = Math.max(width, 1);
  const safeHeight = Math.max(height, 1);
  const wide = safeWidth >= safeHeight;
  const ratio = safeWidth / safeHeight;
  const long = wide ? safeWidth : safeHeight;
  let nextLong = snap(long * factor);
  if (Math.abs(nextLong - long) < 1) nextLong = snap(long + (factor >= 1 ? 8 : -8));
  nextLong = Math.min(720, Math.max(8, nextLong));
  const nextShort = Math.max(1, Math.round(wide ? nextLong / ratio : nextLong * ratio));
  return wide ? { width: nextLong, height: nextShort } : { width: nextShort, height: nextLong };
}

type SizeBox = { x: number; y: number; width: number; height: number };

/** Keep a typed font size inside the range the sheet can show. */
export function clampFont(value: number) {
  return Math.min(200, Math.max(8, Math.round(value)));
}

/** Line height as a multiple of the type size. */
export function clampLeading(value: number) {
  return Math.min(3, Math.max(0.5, Math.round(value * 20) / 20));
}

/** Extra space between letters, in pixels. */
export function clampTracking(value: number) {
  return Math.min(24, Math.max(-4, Math.round(value)));
}

export function textFamily(face?: TextFace) {
  return TEXT_FACES.find((item) => item.id === face)?.family ?? TEXT_FACES[0].family;
}

function sameRunStyle(a: TextRun, b: TextRun) {
  return a.bold === b.bold && (a.color ?? "") === (b.color ?? "") && (a.font ?? 0) === (b.font ?? 0);
}

/** Join neighboring letters that look the same. */
export function mergeRuns(runs: TextRun[]) {
  const merged: TextRun[] = [];
  for (const run of runs) {
    if (!run.text) continue;
    const previous = merged[merged.length - 1];
    if (previous && sameRunStyle(previous, run)) previous.text += run.text;
    else merged.push({ text: run.text, ...(run.bold === true ? { bold: true } : run.bold === false ? { bold: false } : {}), ...(run.color ? { color: run.color } : {}), ...(run.font ? { font: run.font } : {}) });
  }
  return merged.length ? merged : [{ text: "" }];
}

/** The letters as they are stored, including line breaks. */
export function textRuns(mark: Pick<Mark, "name" | "bold" | "color" | "font" | "runs">): TextRun[] {
  if (mark.runs?.length) return mergeRuns(mark.runs);
  return [{ text: mark.name, ...(mark.bold ? { bold: true } : {}), ...(mark.color ? { color: mark.color } : {}), ...(mark.font ? { font: mark.font } : {}) }];
}

export function runsText(runs: TextRun[]) {
  return runs.map((run) => run.text).join("");
}

/** Split runs at line breaks. An empty line stays, so a pasted list keeps its rows. */
export function textLines(runs: TextRun[]) {
  const lines: TextRun[][] = [[]];
  for (const run of runs) {
    const parts = run.text.split("\n");
    parts.forEach((part, index) => {
      if (index > 0) lines.push([]);
      if (part) lines[lines.length - 1].push({ ...run, text: part });
    });
  }
  return lines;
}

/** Width and height of the letters. `measure` reports one unwrapped run. */
export function textFrameSize(
  runs: TextRun[],
  baseFont: number,
  measure: (text: string, font: number, bold: boolean) => { width: number; height: number },
) {
  const lines = textLines(runs.length ? runs : [{ text: "" }]);
  let width = 0;
  let height = 0;
  for (const line of lines) {
    if (!line.length) {
      height += measure(" ", baseFont, false).height;
      continue;
    }
    let lineWidth = 0;
    let lineHeight = 0;
    for (const run of line) {
      const font = clampFont(run.font ?? baseFont);
      const box = measure(run.text, font, Boolean(run.bold));
      lineWidth += box.width;
      lineHeight = Math.max(lineHeight, box.height);
    }
    width = Math.max(width, lineWidth);
    height += lineHeight;
  }
  return { width: Math.max(8, Math.ceil(width)), height: Math.max(8, Math.ceil(height)) };
}

/** Put the tight letter box on the frame, keeping the side the person is holding still. */
export function placeTextFrame(
  origin: { x: number; y: number; width: number; height: number },
  size: { width: number; height: number },
  align: TextAlign | undefined,
  handle = "",
) {
  const width = size.width;
  const height = size.height;
  let x = origin.x;
  let y = origin.y + (origin.height - height) / 2;
  if (handle.includes("w")) x = origin.x + origin.width - width;
  else if (handle.includes("e")) x = origin.x;
  else if ((align ?? "center") === "right") x = origin.x + origin.width - width;
  else if ((align ?? "center") === "center") x = origin.x + (origin.width - width) / 2;
  if (handle.includes("n")) y = origin.y + origin.height - height;
  else if (handle.includes("s")) y = origin.y;
  return { x: Math.round(x), y: Math.round(y), width, height };
}

/** Style the characters between start and end. The other characters stay as they are. */
export function styleTextRange(runs: TextRun[], start: number, end: number, patch: { bold?: boolean; color?: string | null; font?: number | null }) {
  const from = Math.max(0, Math.min(start, end));
  const to = Math.max(from, Math.max(start, end));
  const next: TextRun[] = [];
  let cursor = 0;
  for (const run of runs) {
    const runEnd = cursor + run.text.length;
    if (runEnd <= from || cursor >= to || from === to) next.push(run);
    else {
      const left = Math.max(0, from - cursor);
      const right = Math.min(run.text.length, to - cursor);
      if (left > 0) next.push({ ...run, text: run.text.slice(0, left) });
      const styled: TextRun = { ...run, text: run.text.slice(left, right) };
      if (patch.bold !== undefined) styled.bold = patch.bold;
      if (patch.color !== undefined) {
        if (patch.color) styled.color = patch.color;
        else delete styled.color;
      }
      if (patch.font !== undefined) {
        if (patch.font) styled.font = patch.font;
        else delete styled.font;
      }
      next.push(styled);
      if (right < run.text.length) next.push({ ...run, text: run.text.slice(right) });
    }
    cursor = runEnd;
  }
  return mergeRuns(next);
}

/** Grow or shrink the type size of the selected characters, and leave the rest alone. */
export function scaleTextRange(runs: TextRun[], start: number, end: number, baseFont: number, factor: number) {
  const from = Math.max(0, Math.min(start, end));
  const to = Math.max(from, Math.max(start, end));
  if (from === to) return mergeRuns(runs);
  const next: TextRun[] = [];
  let cursor = 0;
  for (const run of runs) {
    const runEnd = cursor + run.text.length;
    if (runEnd <= from || cursor >= to) next.push(run);
    else {
      const left = Math.max(0, from - cursor);
      const right = Math.min(run.text.length, to - cursor);
      if (left > 0) next.push({ ...run, text: run.text.slice(0, left) });
      next.push({ ...run, text: run.text.slice(left, right), font: clampFont((run.font ?? baseFont) * factor) });
      if (right < run.text.length) next.push({ ...run, text: run.text.slice(right) });
    }
    cursor = runEnd;
  }
  return mergeRuns(next);
}

/** True when every selected character is bold. */
export function rangeBold(runs: TextRun[], start: number, end: number) {
  const from = Math.min(start, end);
  const to = Math.max(start, end);
  if (from === to) return false;
  let cursor = 0;
  for (const run of runs) {
    const runEnd = cursor + run.text.length;
    if (runEnd > from && cursor < to && !run.bold) return false;
    cursor = runEnd;
  }
  return true;
}

/** How large a symbol is, compared with its normal width. 100 is unchanged. */
export function symbolPercent(box: { width: number; height: number }, naturalWidth: number, turn?: QuarterTurn) {
  const along = turn === 90 || turn === 270 ? box.height : box.width;
  if (!(naturalWidth > 0)) return 100;
  return Math.round((along / naturalWidth) * 100);
}

/** Resize a symbol so it is the requested percent of its normal width, keeping the drawing's proportions. */
export function boxForPercent(
  box: SizeBox,
  naturalWidth: number,
  turn: QuarterTurn | undefined,
  percent: number,
  page: SheetBox = sheetBox(),
  naturalHeight?: number,
) {
  const size = Math.min(400, Math.max(10, percent));
  const sideways = turn === 90 || turn === 270;
  if (naturalHeight && naturalHeight > 0 && naturalWidth > 0) {
    const width = (sideways ? naturalHeight : naturalWidth) * (size / 100);
    const height = (sideways ? naturalWidth : naturalHeight) * (size / 100);
    return resizeAboutCenter(box, width, height, page);
  }
  const along = sideways ? box.height : box.width;
  const factor = along > 0 ? (naturalWidth * (size / 100)) / along : 1;
  return resizeAboutCenter(box, box.width * factor, box.height * factor, page);
}

function resizeAboutCenter(box: SizeBox, width: number, height: number, page: SheetBox) {
  const fitted = fitLongSide(width, height);
  const x = box.x + (box.width - fitted.width) / 2;
  const y = box.y + (box.height - fitted.height) / 2;
  return { ...keepOnSheet(x, y, fitted.width, fitted.height, page), width: fitted.width, height: fitted.height };
}

/** Keep the requested proportions. The long side stays between 8px and 720px; the short side follows it. */
function fitLongSide(width: number, height: number) {
  let nextWidth = Math.max(width, 1);
  let nextHeight = Math.max(height, 1);
  const longest = Math.max(nextWidth, nextHeight);
  if (longest > 720) {
    const scale = 720 / longest;
    nextWidth *= scale;
    nextHeight *= scale;
  }
  const grown = Math.max(nextWidth, nextHeight);
  if (grown < 8) {
    const scale = 8 / grown;
    nextWidth *= scale;
    nextHeight *= scale;
  }
  const wide = nextWidth >= nextHeight;
  const ratio = nextWidth / nextHeight;
  if (wide) {
    const snapped = Math.round(nextWidth);
    return { width: snapped, height: Math.max(1, Math.round(snapped / ratio)) };
  }
  const snapped = Math.round(nextHeight);
  return { width: Math.max(1, Math.round(snapped * ratio)), height: snapped };
}

/** Swap the box when a quarter turn changes which side is longer. */
export function quarterBox(box: { x: number; y: number; width: number; height: number }, from: QuarterTurn, to: QuarterTurn, page: SheetBox = sheetBox()) {
  const sideways = (turn: QuarterTurn) => turn === 90 || turn === 270;
  if (sideways(from) === sideways(to)) return box;
  const width = box.height;
  const height = box.width;
  const x = snap(box.x + box.width / 2 - width / 2);
  const y = snap(box.y + box.height / 2 - height / 2);
  return { ...keepOnSheet(x, y, width, height, page), width, height };
}

function keepOnSheet(x: number, y: number, width: number, height: number, page: SheetBox) {
  return {
    x: Math.min(Math.max(page.x, x), Math.max(page.x, page.x + page.width - width)),
    y: Math.min(Math.max(page.y, y), Math.max(page.y, page.y + page.height - height)),
  };
}

function snapDown(value: number) {
  return Math.floor(value / 8) * 8;
}

function snapUp(value: number) {
  return Math.ceil(value / 8) * 8;
}

/** Drag one or two edges. West and north move the origin so the new space appears on that side. */
export function resizeSheet(doc: MifaDocument, edge: string, dx: number, dy: number): MifaDocument {
  const page = sheetBox(doc);
  const bounds = contentBounds(doc);
  let x = page.x;
  let y = page.y;
  let width = page.width;
  let height = page.height;
  if (edge.includes("e")) width += dx;
  if (edge.includes("w")) {
    x += dx;
    width -= dx;
  }
  if (edge.includes("s")) height += dy;
  if (edge.includes("n")) {
    y += dy;
    height -= dy;
  }
  x = snap(x);
  y = snap(y);
  width = Math.max(MIN_SHEET_WIDTH, snap(width));
  height = Math.max(MIN_SHEET_HEIGHT, snap(height));
  if (bounds) {
    x = Math.min(x, snapDown(bounds.left));
    y = Math.min(y, snapDown(bounds.top));
    width = Math.max(width, snapUp(bounds.right) - x, MIN_SHEET_WIDTH);
    height = Math.max(height, snapUp(bounds.bottom) - y, MIN_SHEET_HEIGHT);
  }
  const canvas = { x, y, width, height };
  if (canvas.x === page.x && canvas.y === page.y && canvas.width === page.width && canvas.height === page.height) return doc;
  if (canvas.x === 0 && canvas.y === 0 && canvas.width === SHEET_WIDTH && canvas.height === SHEET_HEIGHT) {
    if (!doc.canvas) return doc;
    const next = { ...doc };
    delete next.canvas;
    return next;
  }
  return { ...doc, canvas };
}

function contentBounds(doc: MifaDocument) {
  const laid = buildSheet(doc);
  let left = Infinity;
  let top = Infinity;
  let right = -Infinity;
  let bottom = -Infinity;
  const take = (x: number, y: number, width: number, height: number) => {
    if (x < left) left = x;
    if (y < top) top = y;
    if (x + width > right) right = x + width;
    if (y + height > bottom) bottom = y + height;
  };
  for (const node of laid.nodes) take(node.x, node.y, node.width, node.height);
  for (const mark of doc.marks ?? []) take(mark.x, mark.y, mark.width ?? 40, mark.height ?? 40);
  for (const icon of Object.values(doc.icons ?? {})) take(icon.x, icon.y, icon.width, icon.height);
  for (const bend of Object.values(doc.bends ?? {})) {
    for (const corner of bend.corners ?? []) take(corner.x, corner.y, 0, 0);
  }
  if (!Number.isFinite(left)) return null;
  return { left, top, right, bottom };
}

export function emptyProject(): ProjectInfo {
  return {
    name: "Untitled MIFA",
    plant: "",
    shop: "",
    scenario: "Current",
    rate: "",
    shifts: "",
    perDay: "",
    diversity: "",
    updated: "",
  };
}

export function blankFlow(flowNumber: string): Flow {
  return {
    id: createId("f"),
    flowNumber,
    building: "",
    packaging: "",
    supplier: "",
    direct: false,
    dock: "",
    transportTruck: "",
    unloadingBuffer: false,
    bufferNumber: "",
    transportToWarehouse: "",
    warehouse: "",
    kitting: false,
    kitNumber: "",
    transportToKitting: "",
    sequencing: false,
    sequencingNumber: "",
    transportToSequencing: "",
    transportKitToLine: "",
    transportSeqToLine: "",
    productionLine: "",
    emptiesFromLine: "",
    emptiesFromSequencing: "",
    emptiesFromKitting: "",
    emptiesStore: "",
    emptiesDock: "",
    trigger: "",
    system: "",
  };
}

export function emptyDocument(): MifaDocument {
  return { project: emptyProject(), flows: [], positions: {} };
}

export function exampleDocument(): MifaDocument {
  const lv = blankFlow("1");
  lv.id = "f-lv";
  Object.assign(lv, {
    building: "GA",
    packaging: "LV",
    supplier: "Supplier",
    dock: "1",
    transportTruck: "Truck",
    warehouse: "1",
    transportToWarehouse: "Forklift",
    kitting: true,
    kitNumber: "1",
    transportToKitting: "Forklift",
    transportKitToLine: "Tugger",
    productionLine: "Line",
    emptiesFromLine: "Tugger",
    emptiesStore: "1",
    emptiesDock: "2",
    trigger: "Kanban",
    system: "WMS",
  });
  const sb = blankFlow("2");
  sb.id = "f-sb";
  Object.assign(sb, {
    building: "GA",
    packaging: "SB",
    supplier: "Supplier",
    dock: "1",
    transportTruck: "Truck",
    warehouse: "2",
    transportToWarehouse: "Forklift",
    sequencing: true,
    sequencingNumber: "1",
    transportToSequencing: "Forklift",
    transportSeqToLine: "Tugger",
    productionLine: "Line",
    emptiesFromLine: "Tugger",
    emptiesStore: "2",
    trigger: "Call box",
    system: "WMS",
  });
  return {
    project: {
      name: "Inbound example",
      plant: "Plant",
      shop: "GA",
      scenario: "Current",
      rate: "30",
      shifts: "2",
      perDay: "770",
      diversity: "3 top hats",
      updated: "02/11/2026",
    },
    flows: [lv, sb],
    positions: {},
  };
}

function text(value: string) {
  return value.trim();
}

function laneOf(packaging: Flow["packaging"]) {
  return packaging === "LV" ? 1 : 0;
}

function named(prefix: string, value: string) {
  return new RegExp(`^${prefix}\\b`, "i").test(value) ? value : `${prefix} ${value}`;
}

type DraftNode = {
  id: string;
  kind: NodeKind;
  label: string;
  lanes: Set<number>;
  flowIds: Set<string>;
};

type DraftEdge = {
  id: string;
  from: string;
  to: string;
  kind: FlowKind;
  labels: Set<string>;
  flowIds: Set<string>;
  pack?: "SB" | "LV";
};

function ensureNode(nodes: Map<string, DraftNode>, kind: NodeKind, key: string, label: string, lane: number, flowId: string) {
  const id = `${kind}:${key}`;
  const existing = nodes.get(id);
  if (existing) {
    existing.lanes.add(lane);
    existing.flowIds.add(flowId);
    return id;
  }
  nodes.set(id, { id, kind, label, lanes: new Set([lane]), flowIds: new Set([flowId]) });
  return id;
}

/** Six arrangements of the same columns, colors, and return rules. */
export function layoutFlowOrder(flows: Flow[], variant = 0): Flow[] {
  const recipe = ((variant % 6) + 6) % 6;
  if (recipe !== 1 && recipe !== 5) return flows;
  const groups: Flow[][] = [];
  for (const flow of flows) {
    const hall = flow.building.trim();
    const last = groups[groups.length - 1];
    if (last && last[0].building.trim() === hall) last.push(flow);
    else groups.push([flow]);
  }
  if (recipe === 1) return groups.flatMap((group) => [...group].reverse());
  return groups.flatMap((group) =>
    group
      .map((flow, index) => ({ flow, index }))
      .sort((a, b) => Number(a.flow.packaging === "LV") - Number(b.flow.packaging === "LV") || a.index - b.index)
      .map((item) => item.flow),
  );
}

function ensureEdge(edges: Map<string, DraftEdge>, from: string, to: string, kind: FlowKind, label: string, flowId: string, pack: Flow["packaging"]) {
  if (!from || !to || from === to) return;
  const split = kind === "information" ? "" : pack === "LV" ? "LV" : "SB";
  const id = split ? `${from}>${to}:${kind}:${split}` : `${from}>${to}:${kind}`;
  const existing = edges.get(id);
  if (existing) {
    existing.flowIds.add(flowId);
    if (label) existing.labels.add(label);
    return;
  }
  edges.set(id, { id, from, to, kind, labels: new Set(label ? [label] : []), flowIds: new Set([flowId]), ...(split ? { pack: split } : {}) });
}

export function buildSheet(doc: MifaDocument): Sheet {
  const nodes = new Map<string, DraftNode>();
  const edges = new Map<string, DraftEdge>();

  for (const flow of doc.flows) {
    const lane = laneOf(flow.packaging);
    const supplier = text(flow.supplier);
    const dock = text(flow.dock);
    const buffer = flow.unloadingBuffer ? text(flow.bufferNumber) : "";
    const warehouse = text(flow.warehouse);
    const kit = !flow.direct && flow.kitting ? text(flow.kitNumber) : "";
    const seq = !flow.direct && flow.sequencing ? text(flow.sequencingNumber) : "";
    const line = text(flow.productionLine);
    const empties = text(flow.emptiesStore);
    const emptiesDock = text(flow.emptiesDock);
    const pack = flow.packaging || "X";

    const supplierId = supplier ? ensureNode(nodes, "supplier", supplier, supplier, lane, flow.id) : "";
    const dockId = dock ? ensureNode(nodes, "dock", dock, named("Dock", dock), lane, flow.id) : "";
    const bufferId = buffer ? ensureNode(nodes, "buffer", `${pack}:${buffer}`, named("Buffer", buffer), lane, flow.id) : "";
    const warehouseId = warehouse ? ensureNode(nodes, "warehouse", warehouse, named("WH", warehouse), lane, flow.id) : "";
    const kitId = kit ? ensureNode(nodes, "kitting", kit, named("Kit", kit), lane, flow.id) : "";
    const seqId = seq ? ensureNode(nodes, "sequencing", seq, named("Seq", seq), lane, flow.id) : "";
    const lineId = line ? ensureNode(nodes, "line", line, line, lane, flow.id) : "";
    const emptiesId = empties
      ? ensureNode(nodes, "empties", `${pack}:${empties}`, named("Empties", empties), lane, flow.id)
      : "";
    const emptiesDockId = emptiesDock
      ? ensureNode(nodes, "emptiesDock", emptiesDock, named("Empty dock", emptiesDock), lane, flow.id)
      : "";

    const steps: { id: string; label: string }[] = [];
    if (supplierId) steps.push({ id: supplierId, label: "" });
    if (dockId) steps.push({ id: dockId, label: text(flow.transportTruck) });
    if (bufferId) steps.push({ id: bufferId, label: text(flow.transportTruck) });
    if (warehouseId) steps.push({ id: warehouseId, label: text(flow.transportToWarehouse) });
    for (let i = 1; i < steps.length; i += 1) {
      ensureEdge(edges, steps[i - 1].id, steps[i].id, "material", steps[i].label, flow.id, flow.packaging);
    }
    const upstream = warehouseId || bufferId || dockId || supplierId;
    if (kitId) ensureEdge(edges, upstream, kitId, "material", text(flow.transportToKitting), flow.id, flow.packaging);
    if (seqId) ensureEdge(edges, upstream, seqId, "material", text(flow.transportToSequencing), flow.id, flow.packaging);
    if (kitId && lineId) ensureEdge(edges, kitId, lineId, "material", text(flow.transportKitToLine), flow.id, flow.packaging);
    if (seqId && lineId) ensureEdge(edges, seqId, lineId, "material", text(flow.transportSeqToLine), flow.id, flow.packaging);
    if (!kitId && !seqId && lineId && upstream && upstream !== lineId) {
      ensureEdge(edges, upstream, lineId, "material", text(flow.transportKitToLine) || (flow.direct ? "Direct" : ""), flow.id, flow.packaging);
    }

    if (emptiesId) {
      const returnsUpstream = (text(flow.emptiesFromKitting) && kitId) || (text(flow.emptiesFromSequencing) && seqId);
      if (text(flow.emptiesFromLine) && lineId && !returnsUpstream) ensureEdge(edges, lineId, emptiesId, "empty", text(flow.emptiesFromLine), flow.id, flow.packaging);
      if (text(flow.emptiesFromKitting) && kitId) ensureEdge(edges, kitId, emptiesId, "empty", text(flow.emptiesFromKitting), flow.id, flow.packaging);
      if (text(flow.emptiesFromSequencing) && seqId) ensureEdge(edges, seqId, emptiesId, "empty", text(flow.emptiesFromSequencing), flow.id, flow.packaging);
      if (emptiesDockId) ensureEdge(edges, emptiesId, emptiesDockId, "empty", "", flow.id, flow.packaging);
    }

    if (text(flow.trigger) || text(flow.system)) {
      const system = text(flow.system) || "IT";
      const itId = ensureNode(nodes, "it", system, system, -1, flow.id);
      const target = warehouseId || lineId || dockId;
      if (target) ensureEdge(edges, itId, target, "information", text(flow.trigger), flow.id, flow.packaging);
    }
  }

  const itNodes = [...nodes.values()].filter((node) => node.kind === "it");
  const placed = new Map<string, { x: number; y: number; width: number; height: number }>();
  const GAP = 28;
  let itBottom = 20;
  let itX = 56;
  for (const node of itNodes) {
    const size = boxSize(doc, node.id, "it");
    const saved = savedPlace(doc, node.id);
    const x = saved?.x ?? itX;
    const y = saved?.y ?? 28;
    placed.set(node.id, { x, y, width: size.width, height: size.height });
    if (!saved) itX = x + size.width + GAP;
    itBottom = Math.max(itBottom, y + size.height);
  }
  const top = itBottom + 32;

  const flowNodes = [...nodes.values()].filter(
    (node) => node.kind !== "it" && node.kind !== "line" && node.kind !== "empties" && node.kind !== "emptiesDock",
  );
  const variant = ((doc.layoutVariant ?? 0) % 6 + 6) % 6;
  const ordered = layoutFlowOrder(doc.flows, variant);
  const flowIndex = new Map(ordered.map((flow, index) => [flow.id, index]));
  const rowsOf = (node: DraftNode) => [...node.flowIds].map((id) => flowIndex.get(id) ?? 0).sort((a, b) => a - b);
  const columns = [0, 1, 2, 3, 4].filter((column) => flowNodes.some((node) => COLUMN[node.kind] === column));
  const columnX = new Map<number, number>();
  let cursorX = 56;
  const COLUMN_GAP = variant === 3 ? 400 : 280;
  const lineLead = variant === 3 ? 280 : 200;
  for (const column of columns) {
    columnX.set(column, cursorX);
    const width = Math.max(
      ...flowNodes.filter((node) => COLUMN[node.kind] === column).map((node) => boxSize(doc, node.id, KIND_SYMBOL[node.kind]).width),
    );
    cursorX += width + COLUMN_GAP;
  }
  const rank: Partial<Record<NodeKind, number>> = variant === 2 ? { sequencing: 0, kitting: 1 } : { kitting: 0, sequencing: 1 };
  const byKind = (a: DraftNode, b: DraftNode) => (rank[a.kind] ?? 2) - (rank[b.kind] ?? 2) || a.label.localeCompare(b.label);
  const rowBand = (rows: number[]) => (variant === 4 ? rows[0] ?? 0 : rows[Math.floor((rows.length - 1) / 2)] ?? 0);
  const rowNext = (rows: number[]) => (variant === 4 ? rows[0] ?? 0 : rows[Math.floor(rows.length / 2)] ?? rowBand(rows));
  const rowCount = ordered.length;
  const rowHeight = Array.from({ length: rowCount }, () => 0);
  for (let index = 0; index < rowCount; index += 1) {
    const flow = ordered[index];
    for (const column of columns) {
      const group = flowNodes
        .filter((node) => node.flowIds.has(flow.id) && rowsOf(node).length === 1 && COLUMN[node.kind] === column)
        .sort(byKind);
      if (!group.length) continue;
      const height = group.reduce((sum, node, groupIndex) => sum + boxSize(doc, node.id, KIND_SYMBOL[node.kind]).height + (groupIndex ? GAP : 0), 0);
      rowHeight[index] = Math.max(rowHeight[index], height);
    }
  }
  const sharedGroups: { column: number; rows: number[]; nodes: DraftNode[] }[] = [];
  for (const node of flowNodes) {
    const rows = rowsOf(node);
    if (rows.length < 2) continue;
    const column = COLUMN[node.kind];
    const key = `${column}:${rows.join(",")}`;
    const found = sharedGroups.find((group) => `${group.column}:${group.rows.join(",")}` === key);
    if (found) found.nodes.push(node);
    else sharedGroups.push({ column, rows, nodes: [node] });
  }
  for (const group of sharedGroups) group.nodes.sort(byKind);
  const stackHeight = (group: { nodes: DraftNode[] }) =>
    group.nodes.reduce((sum, node, index) => sum + boxSize(doc, node.id, KIND_SYMBOL[node.kind]).height + (index ? GAP : 0), 0);
  for (const group of sharedGroups) {
    const anchor = rowBand(group.rows);
    const next = rowNext(group.rows);
    if (anchor === next) rowHeight[anchor] = Math.max(rowHeight[anchor], stackHeight(group));
  }
  const ROW_GUTTER = 120;
  const gapAfter = (index: number) => {
    let gap = 0;
    for (const group of sharedGroups) {
      const anchor = rowBand(group.rows);
      const next = rowNext(group.rows);
      if (anchor === index && next === index + 1) gap = Math.max(gap, Math.max(ROW_GUTTER, stackHeight(group) + 32));
    }
    return gap;
  };
  const rowTop: number[] = [];
  let rowCursor = top;
  for (let index = 0; index < rowCount; index += 1) {
    rowTop[index] = rowCursor;
    const between = Math.max(rowHeight[index] > 0 ? ROW_GUTTER : 0, gapAfter(index));
    const hall = text(ordered[index]?.building ?? "");
    const nextHall = text(ordered[index + 1]?.building ?? "");
    const hallGap = hall && nextHall && hall !== nextHall ? 80 : 0;
    rowCursor += rowHeight[index] + between + hallGap;
  }
  const clearY = (x: number, y: number, width: number, height: number) => {
    let next = y;
    for (let guard = 0; guard < 24; guard += 1) {
      const hit = [...placed.values()].find(
        (other) => x < other.x + other.width + 16 && x + width + 16 > other.x && next < other.y + other.height + 16 && next + height + 16 > other.y,
      );
      if (!hit) return next;
      next = hit.y + hit.height + GAP;
    }
    return next;
  };
  const park = (node: DraftNode, x: number, y: number) => {
    const size = boxSize(doc, node.id, KIND_SYMBOL[node.kind]);
    const clear = clearY(x, y, size.width, size.height);
    placed.set(node.id, { x, y: clear, width: size.width, height: size.height });
  };
  for (const node of flowNodes) {
    const saved = savedPlace(doc, node.id);
    if (!saved) continue;
    const size = boxSize(doc, node.id, KIND_SYMBOL[node.kind]);
    placed.set(node.id, { x: saved.x, y: saved.y, width: size.width, height: size.height });
  }
  for (let index = 0; index < rowCount; index += 1) {
    const flow = ordered[index];
    for (const column of columns) {
      const group = flowNodes
        .filter((node) => node.flowIds.has(flow.id) && rowsOf(node).length === 1 && COLUMN[node.kind] === column && !savedPlace(doc, node.id) && !placed.has(node.id))
        .sort(byKind);
      let y = rowTop[index];
      for (const node of group) {
        const size = boxSize(doc, node.id, KIND_SYMBOL[node.kind]);
        park(node, columnX.get(column) ?? 56, y);
        y += size.height + GAP;
      }
    }
  }
  for (const group of sharedGroups) {
    const anchor = rowBand(group.rows);
    const next = rowNext(group.rows);
    const height = stackHeight(group);
    let y =
      anchor === next
        ? rowTop[anchor] + Math.max(0, (rowHeight[anchor] - height) / 2)
        : rowTop[anchor] + rowHeight[anchor] + (gapAfter(anchor) - height) / 2;
    for (const node of group.nodes) {
      if (placed.has(node.id) || savedPlace(doc, node.id)) continue;
      const size = boxSize(doc, node.id, KIND_SYMBOL[node.kind]);
      park(node, columnX.get(group.column) ?? 56, y);
      y += size.height + GAP;
    }
  }

  let contentRight = 56;
  let contentTop = top;
  let contentBottom = top;
  for (const box of placed.values()) {
    contentRight = Math.max(contentRight, box.x + box.width);
    contentTop = Math.min(contentTop, box.y);
    contentBottom = Math.max(contentBottom, box.y + box.height);
  }
  const lineSpan = Math.max(SYMBOL_SIZE.production.height, contentBottom - contentTop);
  const lineNodes = [...nodes.values()].filter((node) => node.kind === "line").sort((a, b) => a.label.localeCompare(b.label));
  lineNodes.forEach((node, index) => {
    const saved = doc.sizes?.[node.id];
    const width = saved?.width ?? SYMBOL_SIZE.production.width;
    const height = saved?.height ?? lineSpan;
    const pos = savedPlace(doc, node.id);
    placed.set(node.id, {
      x: pos?.x ?? contentRight + lineLead,
      y: pos?.y ?? contentTop + index * (height + 24),
      width,
      height,
    });
  });

  const lineAnchor = lineNodes[0] ? placed.get(lineNodes[0].id) : undefined;
  const returns = [...nodes.values()]
    .filter((node) => node.kind === "empties" || node.kind === "emptiesDock")
    .sort((a, b) => {
      const lane = Math.min(...a.lanes) - Math.min(...b.lanes);
      if (lane !== 0) return lane;
      return a.label.localeCompare(b.label);
    });
  const stores = returns.filter((node) => node.kind === "empties");
  const docks = returns.filter((node) => node.kind === "emptiesDock");
  const HOP = 40;
  const GROUP_GAP = 80;
  const returnRight = (lineAnchor?.x ?? contentRight + lineLead) - 32;
  const docksRight = variant === 5;
  const docksByStore = new Map<string, DraftNode[]>();
  for (const edge of edges.values()) {
    if (edge.kind !== "empty") continue;
    const from = nodes.get(edge.from);
    const to = nodes.get(edge.to);
    if (from?.kind !== "empties" || to?.kind !== "emptiesDock") continue;
    const list = docksByStore.get(from.id) ?? [];
    if (!list.some((dock) => dock.id === to.id)) list.push(to);
    docksByStore.set(from.id, list);
  }
  const byLane = (a: DraftNode, b: DraftNode) => Math.min(...a.lanes) - Math.min(...b.lanes) || a.label.localeCompare(b.label);
  const sizeOf = (node: DraftNode) => boxSize(doc, node.id, KIND_SYMBOL[node.kind]);
  const parkReturn = (node: DraftNode, x: number, y: number) => {
    const size = sizeOf(node);
    const pos = savedPlace(doc, node.id);
    placed.set(node.id, { x: pos?.x ?? x, y: pos?.y ?? y, width: size.width, height: size.height });
    return size;
  };
  let cursor = 56;
  let returnY = contentBottom + 88;
  let bandHeight = 0;
  const claimed = new Set<string>();
  for (const store of [...stores].sort(byLane)) {
    const mine = (docksByStore.get(store.id) ?? []).sort(byLane);
    for (const dock of mine) claimed.add(dock.id);
    const storeSize = sizeOf(store);
    const dockWidth = mine.reduce((width, dock) => Math.max(width, sizeOf(dock).width), 0);
    const span = (mine.length ? dockWidth + HOP : 0) + storeSize.width;
    const stack = mine.slice(1).reduce((sum, dock) => sum + sizeOf(dock).height + 16, 0);
    const height = Math.max(storeSize.height, mine[0] ? sizeOf(mine[0]).height + stack : 0);
    if (cursor > 56 && cursor + span > returnRight) {
      cursor = 56;
      returnY += bandHeight + 48;
      bandHeight = 0;
    }
    let dockY = returnY;
    const dockX = docksRight ? cursor + storeSize.width + HOP : cursor;
    for (const dock of mine) {
      const size = parkReturn(dock, dockX, dockY);
      dockY += size.height + 16;
    }
    parkReturn(store, docksRight || !mine.length ? cursor : cursor + dockWidth + HOP, returnY);
    cursor += span + GROUP_GAP;
    bandHeight = Math.max(bandHeight, height);
  }
  for (const dock of docks.filter((node) => !claimed.has(node.id)).sort(byLane)) {
    const size = sizeOf(dock);
    if (cursor > 56 && cursor + size.width > returnRight) {
      cursor = 56;
      returnY += bandHeight + 48;
      bandHeight = 0;
    }
    parkReturn(dock, cursor, returnY);
    cursor += size.width + GROUP_GAP;
    bandHeight = Math.max(bandHeight, size.height);
  }

  const sheetNodes: SheetNode[] = [...nodes.values()].map((node) => {
    const box = placed.get(node.id)!;
    return {
      id: node.id,
      kind: node.kind,
      symbol: doc.glyphs?.[node.id] ?? KIND_SYMBOL[node.kind],
      label: node.label,
      ...box,
      flowIds: [...node.flowIds],
    };
  });
  const sheetEdges: SheetEdge[] = [...edges.values()].map((edge) => ({
    id: edge.id,
    from: edge.from,
    to: edge.to,
    kind: edge.kind,
    label: [...edge.labels].join(" · "),
    flowIds: [...edge.flowIds],
    ...(edge.pack ? { pack: edge.pack } : {}),
  }));

  const page = sheetBox(doc);
  return { nodes: sheetNodes, edges: sheetEdges, x: page.x, y: page.y, width: page.width, height: page.height };
}

/** A symbol or line stays while any of its flows is still shown. */
export function everyFlowHidden(flowIds: readonly string[], hidden: Readonly<Record<string, true>>): boolean {
  return flowIds.length > 0 && flowIds.every((id) => hidden[id]);
}

export function pathForFlows(sheet: Sheet, flowIds: Iterable<string>) {
  const wanted = new Set(flowIds);
  return {
    nodes: new Set(sheet.nodes.filter((node) => node.flowIds.some((id) => wanted.has(id))).map((node) => node.id)),
    edges: new Set(sheet.edges.filter((edge) => edge.flowIds.some((id) => wanted.has(id))).map((edge) => edge.id)),
  };
}

const MATERIAL_ORDER = ["supplier", "dock", "buffer", "warehouse", "kitting", "sequencing", "line"];
const STORY_ORDER = [...MATERIAL_ORDER, "empties", "emptiesDock"];
const RETURN_KINDS = new Set(["empties", "emptiesDock"]);

function onFlows(edge: SheetEdge, flows: Set<string>) {
  if (!edge.flowIds.length) return true;
  return edge.flowIds.some((id) => flows.has(id));
}

/** Hand-drawn lines have no flow register. Follow every line of one kind and colour that touches the chain. */
function walkDrawn(all: SheetEdge[], seeds: string[], kind: FlowKind, color: string, ink: Record<string, string>, nodes: Set<string>, edges: Set<string>) {
  const queue = [...seeds];
  const seen = new Set(seeds);
  const reached = [...seeds];
  while (queue.length) {
    const id = queue.shift();
    if (!id) break;
    for (const edge of all) {
      if (edge.flowIds.length || edge.kind !== kind || (ink[edge.id] ?? "") !== color) continue;
      if (edge.from !== id && edge.to !== id) continue;
      edges.add(edge.id);
      for (const next of [edge.from, edge.to]) {
        nodes.add(next);
        if (!seen.has(next)) {
          seen.add(next);
          reached.push(next);
          queue.push(next);
        }
      }
    }
  }
  return reached;
}

/** Follow connections of one kind. "out" goes on toward the line or back along a return. "in" walks a return back to where it started. */
function follow(all: SheetEdge[], seeds: string[], kind: FlowKind, flows: Set<string>, nodes: Set<string>, edges: Set<string>, direction: "out" | "in") {
  const queue = [...seeds];
  const seen = new Set(seeds);
  while (queue.length) {
    const id = queue.shift();
    if (!id) break;
    for (const edge of all) {
      if (edge.kind !== kind || !onFlows(edge, flows)) continue;
      const next = direction === "out" ? (edge.from === id ? edge.to : "") : edge.to === id ? edge.from : "";
      if (!next) continue;
      edges.add(edge.id);
      nodes.add(next);
      if (!seen.has(next)) {
        seen.add(next);
        queue.push(next);
      }
    }
  }
}

export type NestBox = { id: string; x: number; y: number; width: number; height: number };

function boxContains(box: NestBox, x: number, y: number) {
  return x >= box.x && x <= box.x + box.width && y >= box.y && y <= box.y + box.height;
}

/** The flow symbol a nested mark belongs to. A mark inside another mark follows that outer mark's symbol. */
export function nestHosts(boxes: NestBox[]) {
  const hosts = new Map<string, string>();
  const byId = new Map(boxes.map((box) => [box.id, box]));
  function hostOf(id: string, seen: Set<string>): string | null {
    if (seen.has(id)) return null;
    const box = byId.get(id);
    if (!box) return null;
    seen.add(id);
    const cx = box.x + box.width / 2;
    const cy = box.y + box.height / 2;
    const holders = boxes
      .filter((other) => other.id !== id && boxContains(other, cx, cy))
      .sort((a, b) => a.width * a.height - b.width * b.height || Number(a.id.startsWith("mark-")) - Number(b.id.startsWith("mark-")));
    const inner = holders[0];
    if (!inner) return null;
    if (!inner.id.startsWith("mark-")) return inner.id;
    return hostOf(inner.id, seen) ?? inner.id;
  }
  for (const box of boxes) {
    if (!box.id.startsWith("mark-")) continue;
    const host = hostOf(box.id, new Set());
    if (host && host !== box.id) hosts.set(box.id, host);
  }
  return hosts;
}

/** The smallest object that contains each object's center. Line icons stay on their line. */
export function containerOf(boxes: NestBox[]) {
  const parent = new Map<string, string>();
  for (const box of boxes) {
    if (box.id.startsWith("icon:")) continue;
    const cx = box.x + box.width / 2;
    const cy = box.y + box.height / 2;
    const area = box.width * box.height;
    const holders = boxes
      .filter((other) => other.id !== box.id && !other.id.startsWith("icon:") && other.width * other.height > area && boxContains(other, cx, cy))
      .sort((a, b) => a.width * a.height - b.width * b.height);
    const inner = holders[0];
    if (inner) parent.set(box.id, inner.id);
  }
  return parent;
}

/** Objects a drag touches. A locked layer that contains the drag is the frame around it, so the drag selects what is inside. */
export function marqueeHits(
  boxes: { id: string; x: number; y: number; width: number; height: number }[],
  band: { x: number; y: number; width: number; height: number },
  fixed?: Record<string, true>,
) {
  return boxes
    .filter((box) => {
      const overlaps = box.x < band.x + band.width && box.x + box.width > band.x && box.y < band.y + band.height && box.y + box.height > band.y;
      if (!overlaps) return false;
      if (!fixed?.[box.id]) return true;
      const around = band.x >= box.x && band.y >= box.y && band.x + band.width <= box.x + box.width && band.y + band.height <= box.y + box.height;
      return !around;
    })
    .map((box) => box.id);
}

/** Lock keeps the current place. Unlock lets the layer move again. */
export function setLayerLock(doc: MifaDocument, ids: string[], locked: boolean): MifaDocument {
  const fixed = { ...(doc.fixed ?? {}) };
  for (const id of ids) {
    if (locked) fixed[id] = true;
    else delete fixed[id];
  }
  return { ...doc, ...(Object.keys(fixed).length ? { fixed } : { fixed: undefined }) };
}

/** From the hovered symbol, along the material path to the production line, then back along the empty return. A hand-drawn line follows the whole connected run of the same colour, including the empty return, and leaves a different colour beside it. */
export function previewPath(sheet: Sheet, focusId: string, extra: SheetEdge[] = [], ink: Record<string, string> = {}) {
  const all = [...sheet.edges, ...extra];
  const focus = sheet.nodes.find((node) => node.id === focusId);
  const edge = all.find((item) => item.id === focusId);
  const nodes = new Set<string>();
  const edges = new Set<string>();
  const markLinked = !focus && extra.some((item) => !item.flowIds.length && (item.from === focusId || item.to === focusId));
  if ((edge && !edge.flowIds.length) || markLinked) {
    const seeds = edge ? [edge] : extra.filter((item) => !item.flowIds.length && (item.from === focusId || item.to === focusId));
    if (edge) {
      edges.add(edge.id);
      nodes.add(edge.from);
      nodes.add(edge.to);
    } else nodes.add(focusId);
    const seenKind = new Set<string>();
    for (const seed of seeds) {
      const color = ink[seed.id] ?? "";
      const key = `${seed.kind}\0${color}`;
      if (seenKind.has(key)) continue;
      seenKind.add(key);
      const start = edge ? [edge.from, edge.to] : [focusId];
      const reached = walkDrawn(extra, start, seed.kind, color, ink, nodes, edges);
      if (seed.kind === "material") walkDrawn(extra, reached, "empty", color, ink, nodes, edges);
    }
    return { nodes, edges, shared: 0 };
  }
  const flows = new Set(focus?.flowIds ?? edge?.flowIds ?? []);
  if (!focus && !edge) {
    if (focusId.startsWith("mark-")) nodes.add(focusId);
    return { nodes, edges, shared: 0 };
  }
  const kind = focus?.kind ?? (edge?.kind === "empty" ? "empties" : edge?.kind === "information" ? "it" : "line");
  if (focus) nodes.add(focus.id);
  if (edge) {
    edges.add(edge.id);
    nodes.add(edge.from);
    nodes.add(edge.to);
  }
  if (kind === "it" || edge?.kind === "information") {
    follow(all, [...nodes], "information", flows, nodes, edges, "out");
    return { nodes, edges, shared: 0 };
  }
  if (RETURN_KINDS.has(kind) || edge?.kind === "empty") {
    follow(all, [...nodes], "empty", flows, nodes, edges, "in");
    follow(all, [...nodes], "empty", flows, nodes, edges, "out");
    return { nodes, edges, shared: flows.size > 1 ? flows.size : 0 };
  }
  const forward = edge ? [edge.to] : focus ? [focus.id] : [];
  follow(all, forward, "material", flows, nodes, edges, "out");
  follow(all, [...nodes], "empty", flows, nodes, edges, "out");
  return { nodes, edges, shared: flows.size > 1 ? flows.size : 0 };
}

/** A piece stays solid on the hovered path, and so does anything sitting inside one of those symbols. A larger shape around the path does not fade the symbols it contains. */
export function previewVisible(id: string, kind: "node" | "edge", path: { nodes: Set<string>; edges: Set<string> } | null, boxes: NestBox[]) {
  if (!path) return true;
  if (kind === "edge") return path.edges.has(id);
  if (path.nodes.has(id)) return true;
  const box = boxes.find((item) => item.id === id);
  if (!box) return false;
  const cx = box.x + box.width / 2;
  const cy = box.y + box.height / 2;
  const area = box.width * box.height;
  return boxes.some((other) => other.id !== id && path.nodes.has(other.id) && other.width * other.height > area && boxContains(other, cx, cy));
}

function storyLabels(sheet: Sheet, flowId: string, path: Set<string>) {
  return sheet.nodes
    .filter((node) => path.has(node.id) && node.flowIds.includes(flowId) && STORY_ORDER.includes(node.kind))
    .sort((a, b) => STORY_ORDER.indexOf(a.kind) - STORY_ORDER.indexOf(b.kind) || a.x - b.x)
    .map((node) => node.label);
}

/** The material steps on a flow, in the order they run, through to the production line and the return. */
export function flowStory(sheet: Sheet, focusId: string, extra: SheetEdge[] = []) {
  const path = previewPath(sheet, focusId, extra);
  const focus = sheet.nodes.find((node) => node.id === focusId) ?? [...sheet.edges, ...extra].find((edge) => edge.id === focusId);
  const seen = new Set<string>();
  const routes: string[][] = [];
  for (const flowId of focus?.flowIds ?? []) {
    const route = storyLabels(sheet, flowId, path.nodes);
    const key = route.join("\0");
    if (!route.length || seen.has(key)) continue;
    seen.add(key);
    routes.push(route);
  }
  const systems = sheet.nodes.filter((node) => path.nodes.has(node.id) && node.kind === "it").map((node) => node.label);
  return {
    title: focus?.label || "Flow",
    steps: routes.length === 1 ? routes[0] : [],
    routes,
    systems,
    shared: routes.length > 1 ? routes.length : 0,
  };
}

function symbolOutline(node: SheetNode) {
  if (node.id.startsWith("mark-") || node.symbol === "production") return { x: node.x, y: node.y, width: node.width, height: node.height };
  const insetX = node.symbol === "stock" ? 0.1 : 0.04;
  const insetY = node.symbol === "supplier" || node.symbol === "stock" ? 0.06 : 0.08;
  return {
    x: node.x + node.width * insetX,
    y: node.y + node.height * insetY,
    width: node.width * (1 - insetX * 2),
    height: node.height * (node.symbol === "supplier" || node.symbol === "stock" ? 0.88 : 0.84),
  };
}

export function edgeRoute(from: SheetNode, to: SheetNode, bend?: LineBend, lane = 0, page: SheetBox = sheetBox(), fan = 0, avoid: SheetNode[] = []) {
  const source = symbolOutline(from);
  const target = symbolOutline(to);
  const guide = bend && !bend.shaped && target.height > source.height + 48 ? { x: bend.x, y: bend.y } : bend;
  const finish = (points: Point[], fromPort: LinePort, toPort: LinePort) => {
    const cleaned = dropColinear(dedupe(points));
    if (departsByStub(cleaned, fromPort.side)) {
      const elbow = openElbow(source, target, guide?.x ?? 0, guide?.y ?? 0);
      if (elbow) return packRoute(elbow, pointToPort(source, elbow[0]), pointToPort(target, elbow[elbow.length - 1]));
    }
    return packRoute(cleaned, fromPort, toPort);
  };
  if (guide?.shaped && guide.from && guide.to) {
    const straightened = straightenFacing(source, target, guide.from, guide.to, guide.corners);
    if (straightened) return packRoute(straightened.points, straightened.from, straightened.to);
    const start = portPoint(source, guide.from);
    const end = portPoint(target, guide.to);
    const cleaned = dropColinear(orthogonalize(dedupe([start, ...(guide.corners ?? []), end])));
    return packRoute(cleaned, guide.from, guide.to);
  }
  if ((guide?.from && guide?.to) || guide?.corners?.length) {
    const fromPort = guide.from ?? portFromApproach(source, guide.corners![0]);
    const toPort = guide.to ?? portFromApproach(target, guide.corners![guide.corners!.length - 1]);
    const jog = guide.corners?.[0] ?? portPoint(source, fromPort);
    const approach = guide.corners?.length ? guide.corners[guide.corners.length - 1] : portPoint(target, toPort);
    const points = routeThrough(portPoint(source, fromPort), portPoint(target, toPort), fromPort.side, toPort.side, jog, approach, source, target);
    return finish(points, fromPort, toPort);
  }
  const fromCenter = { x: source.x + source.width / 2, y: source.y + source.height / 2 };
  const toCenter = { x: target.x + target.width / 2, y: target.y + target.height / 2 };
  const dx = toCenter.x - fromCenter.x;
  const dy = toCenter.y - fromCenter.y;
  const placed = Math.abs(guide?.x ?? 0) > 0.5 || Math.abs(guide?.y ?? 0) > 0.5;
  if (!placed && from.kind !== to.kind && (from.kind === "line" || to.kind === "line")) {
    const beside = routeBesideLine(source, target, from.kind === "line", fan);
    if (beside) {
      const cleared = keepOffSymbols(beside, avoid, source, target);
      return packRoute(cleared, pointToPort(source, cleared[0]), pointToPort(target, cleared[cleared.length - 1]));
    }
  }
  const horizontal = Math.abs(dx) >= Math.abs(dy);
  const laneShift = placed ? 0 : lane * 28;
  const shiftX = (guide?.x ?? 0) + (horizontal ? 0 : laneShift);
  const shiftY = (guide?.y ?? 0) + (horizontal ? laneShift : 0);
  const sharedY = Math.abs(shiftY) < 0.5 ? sharedAxis(fromCenter.y, source.y, source.height, toCenter.y, target.y, target.height) : null;
  const sharedX = Math.abs(shiftX) < 0.5 ? sharedAxis(fromCenter.x, source.x, source.width, toCenter.x, target.x, target.width) : null;
  const canRunStraight = (horizontal && sharedY != null) || (!horizontal && sharedX != null);
  if (!placed && !canRunStraight) {
    const elbow = openElbow(source, target, shiftX, shiftY, fan);
    if (elbow) {
      const cleared = keepOffSymbols(clearTrunk(elbow, avoid, source, target, fan), avoid, source, target);
      return packRoute(cleared, pointToPort(source, cleared[0]), pointToPort(target, cleared[cleared.length - 1]));
    }
  }
  const start = horizontal
    ? {
        x: dx >= 0 ? source.x + source.width : source.x,
        y: sharedY ?? clampPort(fromCenter.y + shiftY, source.y, source.height),
      }
    : { x: sharedX ?? clampPort(fromCenter.x + shiftX, source.x, source.width), y: dy >= 0 ? source.y + source.height : source.y };
  const end = horizontal
    ? { x: dx >= 0 ? target.x : target.x + target.width, y: sharedY ?? clampPort(toCenter.y + shiftY + fan, target.y, target.height) }
    : { x: sharedX ?? clampPort(toCenter.x + shiftX + fan, target.x, target.width), y: dy >= 0 ? target.y : target.y + target.height };
  const midX = clamp((start.x + end.x) / 2 + shiftX, page.x + 8, page.x + page.width - 8);
  const midY = clamp((start.y + end.y) / 2 + shiftY, page.y + 8, page.y + page.height - 8);
  const points = horizontal
    ? [start, { x: midX, y: start.y }, { x: midX, y: end.y }, end]
    : [start, { x: start.x, y: midY }, { x: end.x, y: midY }, end];
  const cleared = keepOffSymbols(points, avoid, source, target);
  return finish(cleared, pointToPort(source, cleared[0]), pointToPort(target, cleared[cleared.length - 1]));
}

/** A symbol beside the production line meets it on the facing side, level with that symbol. The line's own center is the middle of the whole line, so chasing it sends the stroke over the top or under the bottom of a kit or sequencer. */
function routeBesideLine(source: Outline, target: Outline, fromIsLine: boolean, fan: number): Point[] | null {
  const line = fromIsLine ? source : target;
  const other = fromIsLine ? target : source;
  const overlaps = other.y < line.y + line.height - 8 && other.y + other.height > line.y + 8;
  if (!overlaps) return null;
  const lineOnRight = line.x + line.width / 2 >= other.x + other.width / 2;
  const at = clampPort(other.y + other.height / 2 + (fromIsLine ? 0 : fan), line.y, line.height);
  const otherAt = clampPort(at, other.y, other.height);
  const linePoint = { x: lineOnRight ? line.x : line.x + line.width, y: at };
  const otherPoint = { x: lineOnRight ? other.x + other.width : other.x, y: otherAt };
  const start = fromIsLine ? linePoint : otherPoint;
  const end = fromIsLine ? otherPoint : linePoint;
  if (Math.abs(start.y - end.y) < 1) return [start, end];
  const span = lineOnRight ? line.x - (other.x + other.width) : other.x - (line.x + line.width);
  if (span < 28) return [start, end];
  const trunk = lineOnRight ? other.x + other.width + Math.min(20, span / 3) : other.x - Math.min(20, span / 3);
  return dropColinear(dedupe([start, { x: trunk, y: start.y }, { x: trunk, y: end.y }, end]));
}

/** A stable extra step so two lines that dodge the same symbol do not land on top of each other. */
export function channelBias(id: string) {
  let hash = 0;
  for (let index = 0; index < id.length; index += 1) hash = (hash + id.charCodeAt(index) * (index + 1)) % 5;
  return hash * 22;
}

/** Slide a run off any symbol it would cross. The two ends stay on their own symbols. */
export function keepOffSymbols(
  points: { x: number; y: number }[],
  avoid: { x: number; y: number; width: number; height: number }[],
  source: Outline,
  target: Outline,
  spread = 0,
) {
  if (points.length < 2 || avoid.length === 0) return points;
  const current = points.map((point) => ({ ...point }));
  const blocks = (from: { x: number; y: number }, to: { x: number; y: number }) => avoid.filter((box) => crossesBox([from, to], box));
  {
    const next: { x: number; y: number }[] = [{ ...current[0] }];
    let changed = false;
    const push = (point: { x: number; y: number }) => {
      const prev = next[next.length - 1];
      if (!prev || Math.abs(prev.x - point.x) > 0.5 || Math.abs(prev.y - point.y) > 0.5) next.push(point);
    };
    for (let index = 0; index < current.length - 1; index += 1) {
      const from = next[next.length - 1];
      const to = current[index + 1];
      const hits = blocks(from, to);
      if (!hits.length) {
        push(to);
        continue;
      }
      const vertical = Math.abs(to.x - from.x) <= Math.abs(to.y - from.y);
      const pad = 18;
      const cornerInside = index < current.length - 2 && hits.some((box) => to.x > box.x + 1 && to.x < box.x + box.width - 1 && to.y > box.y + 1 && to.y < box.y + box.height - 1);
      const origin = vertical ? from.x : from.y;
      const clearOf = (at: number) => at + Math.sign(at - origin || 1) * spread;
      const choices = vertical
        ? [clearOf(Math.min(...hits.map((box) => box.x)) - pad), clearOf(Math.max(...hits.map((box) => box.x + box.width)) + pad)].sort((a, b) => Math.abs(from.x - a) - Math.abs(from.x - b))
        : [clearOf(Math.min(...hits.map((box) => box.y)) - pad), clearOf(Math.max(...hits.map((box) => box.y + box.height)) + pad)].sort((a, b) => Math.abs(from.y - a) - Math.abs(from.y - b));
      const shifted = choices
        .map((at) => (vertical ? [{ x: at, y: from.y }, { x: at, y: to.y }] : [{ x: from.x, y: at }, { x: to.x, y: at }]))
        .find((side) => {
          const clear = blocks(from, side[0]).length === 0 && blocks(side[0], side[1]).length === 0 && (cornerInside || blocks(side[1], to).length === 0);
          const middleClear = !crossesBox(side, source) && !crossesBox(side, target);
          const jogClear = (cornerInside || !crossesBox([side[1], to], source)) && !crossesBox([from, side[0]], target);
          return clear && middleClear && jogClear && !pathCrosses(next, from, side[0]) && !pathCrosses(next, side[0], side[1]);
        });
      if (!shifted) {
        push(to);
        continue;
      }
      const prev = next.length >= 2 ? next[next.length - 2] : null;
      const turnsBack = prev && (
        (Math.abs(prev.x - from.x) < 0.5 && Math.abs(from.x - shifted[0].x) < 0.5 && (from.y - prev.y) * (shifted[0].y - from.y) < 0) ||
        (Math.abs(prev.y - from.y) < 0.5 && Math.abs(from.y - shifted[0].y) < 0.5 && (from.x - prev.x) * (shifted[0].x - from.x) < 0)
      );
      if (turnsBack) next.pop();
      for (const point of shifted) push(point);
      if (cornerInside) current[index + 1] = shifted[1];
      else push(to);
      changed = true;
    }
    if (!changed) return points;
    return dropColinear(dedupe(next));
  }
}

function pathCrosses(points: { x: number; y: number }[], from: { x: number; y: number }, to: { x: number; y: number }) {
  for (let index = 0; index < points.length - 1; index += 1) {
    const a = points[index];
    const b = points[index + 1];
    const vertical = Math.abs(from.x - to.x) < 0.5;
    const otherVertical = Math.abs(a.x - b.x) < 0.5;
    if (vertical === otherVertical) continue;
    const vx1 = vertical ? from.x : a.x;
    const vy1 = vertical ? Math.min(from.y, to.y) : Math.min(a.y, b.y);
    const vy2 = vertical ? Math.max(from.y, to.y) : Math.max(a.y, b.y);
    const hx1 = vertical ? Math.min(a.x, b.x) : Math.min(from.x, to.x);
    const hx2 = vertical ? Math.max(a.x, b.x) : Math.max(from.x, to.x);
    const hy = vertical ? a.y : from.y;
    if (vx1 > hx1 + 0.5 && vx1 < hx2 - 0.5 && hy > vy1 + 0.5 && hy < vy2 - 0.5) return true;
  }
  return false;
}

const CHANNEL_STEP = 32;

/**
 * Lines that share a channel are drawn as separate lines, including where they leave a symbol and where they arrive.
 * A run with nothing else in its channel is left as it is.
 */
export function divideTrunks(
  routes: { id: string; pack?: "SB" | "LV"; points: { x: number; y: number }[]; from?: Outline; to?: Outline }[],
) {
  type Seg = { id: string; vertical: boolean; perp: number; a: number; b: number; len: number };
  const segs: Seg[] = [];
  for (const route of routes) {
    for (let index = 0; index < route.points.length - 1; index += 1) {
      const from = route.points[index];
      const to = route.points[index + 1];
      const vertical = Math.abs(from.x - to.x) < 0.5 && Math.abs(from.y - to.y) >= 64;
      const horizontal = Math.abs(from.y - to.y) < 0.5 && Math.abs(from.x - to.x) >= 64;
      if (!vertical && !horizontal) continue;
      const a = vertical ? Math.min(from.y, to.y) : Math.min(from.x, to.x);
      const b = vertical ? Math.max(from.y, to.y) : Math.max(from.x, to.x);
      segs.push({ id: route.id, vertical, perp: vertical ? (from.x + to.x) / 2 : (from.y + to.y) / 2, a, b, len: b - a });
    }
  }
  const boxesOf = new Map(routes.map((route) => [route.id, [route.from, route.to].filter((box): box is Outline => Boolean(box))]));
  const shift = new Map<string, { x: number; y: number; xPerp: number; yPerp: number; xLen: number; yLen: number }>();
  const note = (id: string, axis: "x" | "y", delta: number, perp: number, len: number) => {
    const current = shift.get(id) ?? { x: 0, y: 0, xPerp: 0, yPerp: 0, xLen: -1, yLen: -1 };
    const lenKey = axis === "x" ? "xLen" : "yLen";
    if (len <= current[lenKey]) return;
    current[axis] = delta;
    current[axis === "x" ? "xPerp" : "yPerp"] = perp;
    current[lenKey] = len;
    shift.set(id, current);
  };
  for (const vertical of [true, false]) {
    const items = segs.filter((seg) => seg.vertical === vertical);
    const parent = items.map((_, index) => index);
    const find = (index: number): number => (parent[index] === index ? index : (parent[index] = find(parent[index])));
    for (let index = 0; index < items.length; index += 1) {
      for (let other = index + 1; other < items.length; other += 1) {
        const left = items[index];
        const right = items[other];
        if (left.id === right.id || Math.abs(left.perp - right.perp) > 10) continue;
        if (Math.min(left.b, right.b) - Math.max(left.a, right.a) < 64) continue;
        parent[find(index)] = find(other);
      }
    }
    const buckets = new Map<number, Seg[]>();
    items.forEach((seg, index) => {
      const root = find(index);
      const list = buckets.get(root) ?? [];
      list.push(seg);
      buckets.set(root, list);
    });
    for (const group of buckets.values()) {
      const longest = new Map<string, Seg>();
      for (const seg of group) {
        const prev = longest.get(seg.id);
        if (!prev || seg.len > prev.len) longest.set(seg.id, seg);
      }
      const members = [...longest.values()].sort((left, right) => left.perp - right.perp || left.id.localeCompare(right.id));
      if (members.length < 2) continue;
      const mean = members.reduce((sum, seg) => sum + seg.perp, 0) / members.length;
      const boxes = members.flatMap((seg) => boxesOf.get(seg.id) ?? []);
      let openNegative = 480;
      let openPositive = 480;
      for (const box of boxes) {
        const start = vertical ? box.x : box.y;
        const end = start + (vertical ? box.width : box.height);
        if (end <= mean + 1) openNegative = Math.min(openNegative, mean - end);
        else if (start >= mean - 1) openPositive = Math.min(openPositive, start - mean);
        else {
          openNegative = Math.min(openNegative, mean - start);
          openPositive = Math.min(openPositive, end - mean);
        }
      }
      const side = openNegative > openPositive * 1.5 ? -1 : openPositive > openNegative * 1.5 ? 1 : 0;
      members.forEach((seg, index) => {
        const slot = side === 0 ? (index - (members.length - 1) / 2) * CHANNEL_STEP : side * index * CHANNEL_STEP;
        note(seg.id, vertical ? "x" : "y", mean + slot - seg.perp, seg.perp, seg.len);
      });
    }
  }
  const out = new Map<string, { x: number; y: number }[]>();
  for (const route of routes) {
    const moved = shift.get(route.id);
    if (!moved || (!moved.x && !moved.y)) continue;
    out.set(route.id, offsetTrunk(route.points, moved.x, moved.y, route.from, route.to, moved.xPerp, moved.yPerp));
  }
  return out;
}

function offsetTrunk(
  points: { x: number; y: number }[],
  dx: number,
  dy: number,
  from: Outline | undefined,
  to: Outline | undefined,
  xPerp: number,
  yPerp: number,
) {
  if (points.length < 2 || (!dx && !dy)) return points;
  const shifted = points.map((point) => ({ ...point }));
  for (let index = 0; index < points.length - 1; index += 1) {
    const start = points[index];
    const end = points[index + 1];
    const vertical = Math.abs(start.x - end.x) < 0.5 && Math.abs(start.y - end.y) >= 0.5;
    const horizontal = Math.abs(start.y - end.y) < 0.5 && Math.abs(start.x - end.x) >= 0.5;
    if (vertical && dx && Math.abs((start.x + end.x) / 2 - xPerp) <= 10) {
      shifted[index].x += dx;
      shifted[index + 1].x += dx;
    }
    if (horizontal && dy && Math.abs((start.y + end.y) / 2 - yPerp) <= 10) {
      shifted[index].y += dy;
      shifted[index + 1].y += dy;
    }
  }
  const out = [...shifted];
  if (from) out.splice(0, 1, ...landOnSymbol(points[0], out[1], from));
  if (to) {
    const last = out.length - 1;
    out.splice(last, 1, ...landOnSymbol(points[points.length - 1], out[last - 1], to).reverse());
  }
  return dropColinear(dedupe(out));
}

/** Meet the symbol on its edge without folding the line back on itself. */
function landOnSymbol(original: { x: number; y: number }, neighbor: { x: number; y: number }, box: Outline) {
  const inset = Math.min(8, Math.min(box.width, box.height) / 3);
  const withinY = neighbor.y >= box.y + 4 && neighbor.y <= box.y + box.height - 4;
  const withinX = neighbor.x >= box.x + 4 && neighbor.x <= box.x + box.width - 4;
  const toLeft = Math.abs(original.x - box.x);
  const toRight = Math.abs(original.x - (box.x + box.width));
  const toTop = Math.abs(original.y - box.y);
  const toBottom = Math.abs(original.y - (box.y + box.height));
  const onSide = Math.min(toLeft, toRight) <= Math.min(toTop, toBottom) + 0.5 && Math.min(toLeft, toRight) <= 24;
  if (onSide && withinY) return [{ x: toLeft <= toRight ? box.x : box.x + box.width, y: neighbor.y }];
  if (!onSide && withinX && Math.abs(neighbor.y - original.y) < 0.5) {
    const y = toTop <= toBottom ? box.y : box.y + box.height;
    const x = clamp(neighbor.x, box.x + inset, box.x + Math.max(inset, box.width - inset));
    return [{ x, y }];
  }
  if (withinY) return [{ x: neighbor.x <= box.x + box.width / 2 ? box.x : box.x + box.width, y: neighbor.y }];
  const y = neighbor.y < box.y + box.height / 2 ? box.y : box.y + box.height;
  const x = clamp(original.x, box.x + inset, box.x + Math.max(inset, box.width - inset));
  return [{ x, y }, { x, y: neighbor.y }];
}

/** Line that leaves the chosen side and meets the other symbol where it was clicked, including along a long edge. */
export function routeToward(from: SheetNode, to: SheetNode, point: { x: number; y: number }, fromSide?: Side, toSide?: Side, fromPoint?: { x: number; y: number }): LineBend {
  const source = symbolOutline(from);
  const target = symbolOutline(to);
  const toPort = toSide ? portAlong(target, toSide, point) : portOnEdge(target, point);
  if (!fromSide) return slideLineEnd(from, to, undefined, "to", portPoint(target, toPort));
  const fromPort = fromPoint ? portAlong(source, fromSide, fromPoint) : { side: fromSide, at: portMiddle(source, fromSide) };
  const start = portPoint(source, fromPort);
  const end = portPoint(target, toPort);
  const points = routeThrough(start, end, fromPort.side, toPort.side, leadOut(start, fromPort.side), leadOut(end, toPort.side), source, target);
  return shapeBend(from, to, points);
}

function portAlong(box: { x: number; y: number; width: number; height: number }, side: Side, point: { x: number; y: number }): LinePort {
  const across = side === "n" || side === "s";
  return { side, at: snap(clampPort(across ? point.x : point.y, across ? box.x : box.y, across ? box.width : box.height)) };
}

function portMiddle(box: { x: number; y: number; width: number; height: number }, side: Side) {
  const across = side === "n" || side === "s";
  const origin = across ? box.x : box.y;
  const size = across ? box.width : box.height;
  return snap(clampPort(origin + size / 2, origin, size));
}

/** Orthogonal line that leaves the chosen side and arrives on the chosen side. */
export function routeBetweenSides(from: SheetNode, to: SheetNode, fromSide: Side, toSide: Side): LineBend {
  const source = symbolOutline(from);
  const target = symbolOutline(to);
  const fromAcross = fromSide === "n" || fromSide === "s";
  const toAcross = toSide === "n" || toSide === "s";
  const fromMiddle = fromAcross ? source.x + source.width / 2 : source.y + source.height / 2;
  const toMiddle = toAcross ? target.x + target.width / 2 : target.y + target.height / 2;
  const aligned = fromAcross === toAcross
    ? fromAcross
      ? sharedAxis(fromMiddle, source.x, source.width, toMiddle, target.x, target.width)
      : sharedAxis(fromMiddle, source.y, source.height, toMiddle, target.y, target.height)
    : null;
  const fromPort: LinePort = { side: fromSide, at: aligned ?? fromMiddle };
  const toPort: LinePort = { side: toSide, at: aligned ?? toMiddle };
  const start = portPoint(source, fromPort);
  const end = portPoint(target, toPort);
  const points = routeThrough(start, end, fromSide, toSide, leadOut(start, fromSide), leadOut(end, toSide), source, target);
  return shapeBend(from, to, points);
}

/** One corner when the next symbol is off to the side and above or below. Leave the top or bottom and enter the facing side, so the flow keeps running left to right. */
function openElbow(source: Outline, target: Outline, shiftX: number, shiftY: number, fan = 0): Point[] | null {
  const gapRight = target.x - (source.x + source.width);
  const gapLeft = source.x - (target.x + target.width);
  const gapBelow = target.y - (source.y + source.height);
  const gapAbove = source.y - (target.y + target.height);
  const sepX = Math.max(gapRight, gapLeft);
  const sepY = Math.max(gapBelow, gapAbove);
  const toCenter = { x: target.x + target.width / 2, y: target.y + target.height / 2 };
  const verticallyOut = toCenter.y > source.y + source.height || toCenter.y < source.y || sepY > 8;
  const horizontallyOut = toCenter.x > source.x + source.width || toCenter.x < source.x || sepX > 8;
  if (!verticallyOut || !horizontallyOut) return null;
  if (sepX < -12 || sepY < -12) return null;
  const start = {
    x: clampPort(source.x + source.width / 2 + shiftX, source.x, source.width),
    y: gapBelow >= gapAbove ? source.y + source.height : source.y,
  };
  const end = {
    x: gapRight >= gapLeft ? target.x : target.x + target.width,
    y: clampPort(target.y + target.height / 2 + shiftY + fan, target.y, target.height),
  };
  const elbow = { x: start.x, y: end.y };
  const points = dropColinear(dedupe([start, elbow, end]));
  if (crossesBox(points, source) || crossesBox(points, target)) return null;
  return points;
}

/** Slide a shared elbow out of the symbols it would cross, so the corner arrow is not drawn on top of one. */
function clearTrunk(points: Point[], avoid: Outline[], source: Outline, target: Outline, fan: number) {
  if (points.length !== 3 || avoid.length === 0) return points;
  const [start, corner, end] = points;
  if (Math.abs(start.x - corner.x) > 0.5 || Math.abs(corner.y - end.y) > 0.5) return points;
  const hits = avoid.filter((box) => crossesBox(points, box));
  if (!hits.length) return points;
  const goingRight = end.x >= start.x;
  const pad = 16;
  let trunk = goingRight ? Math.max(...hits.map((box) => box.x + box.width)) + pad : Math.min(...hits.map((box) => box.x)) - pad;
  trunk += Math.max(-20, Math.min(20, fan));
  const minX = goingRight ? source.x + source.width + 8 : target.x + target.width + 8;
  const maxX = goingRight ? target.x - 8 : source.x - 8;
  if (maxX - minX < 12) return points;
  trunk = clamp(trunk, minX, maxX);
  const jogged = dropColinear(dedupe([start, { x: trunk, y: start.y }, { x: trunk, y: end.y }, end]));
  if (avoid.some((box) => crossesBox(jogged, box)) || crossesBox(jogged, source) || crossesBox(jogged, target)) return points;
  return jogged;
}

function heldRoute(bend?: LineBend) {
  if (!bend) return false;
  return Boolean(bend.shaped || bend.from || bend.to || bend.corners?.length || Math.abs(bend.x) > 0.5 || Math.abs(bend.y) > 0.5);
}

/** Spread arrows that arrive on the same side so each head has its own place. Straight lines stay put. */
export function arrivalFans(
  items: { id: string; from: SheetNode; to: SheetNode; bend?: LineBend; lane?: number }[],
  page: SheetBox = sheetBox(),
): Map<string, number> {
  const fans = new Map<string, number>();
  const groups = new Map<string, { id: string; at: number; locked: boolean; prefer: number; origin: number; lo: number; hi: number }[]>();
  for (const item of items) {
    const route = edgeRoute(item.from, item.to, item.bend, item.lane ?? 0, page);
    const vertical = route.to.side === "w" || route.to.side === "e";
    const box = symbolOutline(item.to);
    const origin = vertical ? box.y : box.x;
    const size = vertical ? box.height : box.width;
    const inset = Math.min(8, size / 3);
    const start = route.points[0];
    const along = vertical ? start.y : start.x;
    const list = groups.get(`${item.to.id}:${route.to.side}`) ?? [];
    list.push({
      id: item.id,
      at: route.to.at,
      locked: heldRoute(item.bend) || route.points.length <= 2,
      prefer: along <= route.to.at ? -1 : 1,
      origin: along,
      lo: origin + inset,
      hi: origin + size - inset,
    });
    groups.set(`${item.to.id}:${route.to.side}`, list);
  }
  for (const list of groups.values()) {
    for (const [id, at] of spreadSide(list)) {
      const slot = list.find((item) => item.id === id)!;
      fans.set(id, at - slot.at);
    }
  }
  return fans;
}

function spreadSide(list: { id: string; at: number; locked: boolean; origin: number; lo: number; hi: number }[]) {
  const placed = new Map<string, number>();
  if (list.length < 2) {
    for (const slot of list) placed.set(slot.id, slot.at);
    return placed;
  }
  const lo = list[0].lo;
  const hi = list[0].hi;
  const locked = list.filter((slot) => slot.locked);
  const free = list.filter((slot) => !slot.locked);
  for (const slot of locked) placed.set(slot.id, slot.at);
  if (!free.length) return placed;
  const taken = locked.map((slot) => slot.at).sort((a, b) => a - b);
  for (let gap = 28; gap >= 14; gap -= 2) {
    const trial = placeArrivals(free, taken, lo, hi, gap);
    if (!trial) continue;
    for (const [id, at] of trial) placed.set(id, at);
    return placed;
  }
  for (const slot of free) placed.set(slot.id, slot.at);
  return placed;
}

function placeArrivals(free: { id: string; origin: number }[], taken: number[], lo: number, hi: number, gap: number) {
  if (!taken.length) {
    if (free.length > 1 && hi - lo < (free.length - 1) * gap - 0.5) return null;
    const ordered = [...free].sort((a, b) => a.origin - b.origin);
    const step = ordered.length === 1 ? 0 : (hi - lo) / (ordered.length - 1);
    if (ordered.length > 1 && step < gap - 0.5) return null;
    return new Map(ordered.map((slot, index) => [slot.id, lo + step * index]));
  }
  const aboveEnd = taken[0] - gap;
  const belowStart = taken[taken.length - 1] + gap;
  const aboveRoom = openCount(lo, aboveEnd, gap);
  const belowRoom = openCount(belowStart, hi, gap);
  const above = free.filter((slot) => slot.origin <= taken[0]).sort((a, b) => a.origin - b.origin);
  const below = free.filter((slot) => slot.origin > taken[0]).sort((a, b) => b.origin - a.origin);
  if (above.length + below.length > aboveRoom + belowRoom) return null;
  let guard = above.length + below.length;
  while (above.length > aboveRoom && guard-- > 0) below.push(above.pop()!);
  while (below.length > belowRoom && guard-- > 0) above.push(below.pop()!);
  if (above.length > aboveRoom || below.length > belowRoom) return null;
  const placed = new Map<string, number>();
  seats(lo, aboveEnd, above.length).forEach((at, index) => placed.set(above[index].id, at));
  const lower = seats(belowStart, hi, below.length);
  below.forEach((slot, index) => placed.set(slot.id, lower[lower.length - 1 - index]));
  return placed;
}

function openCount(lo: number, hi: number, gap: number) {
  if (hi < lo - 0.5) return 0;
  return Math.floor((hi - lo) / gap + 1e-6) + 1;
}

function seats(lo: number, hi: number, count: number) {
  if (count <= 0) return [];
  if (count === 1) return [clamp((lo + hi) / 2, lo, hi)];
  const step = (hi - lo) / (count - 1);
  return Array.from({ length: count }, (_, index) => lo + step * index);
}

/** A short step off the side, then a long drop, is the router hugging the box. */
function departsByStub(points: Point[], fromSide: Side) {
  if (points.length < 4 || points.length > 6) return false;
  const horizontal = fromSide === "e" || fromSide === "w";
  const stub = horizontal ? Math.abs(points[1].x - points[0].x) : Math.abs(points[1].y - points[0].y);
  const span = horizontal ? Math.abs(points[points.length - 1].x - points[0].x) : Math.abs(points[points.length - 1].y - points[0].y);
  const shared = horizontal ? Math.abs(points[1].x - points[2].x) < 0.5 : Math.abs(points[1].y - points[2].y) < 0.5;
  const drop = horizontal ? Math.abs(points[2].y - points[1].y) : Math.abs(points[2].x - points[1].x);
  return shared && drop > 32 && span > 48 && stub < 28 && stub * 3 < drop;
}

export function bendFromCorner(from: SheetNode, to: SheetNode, bend: LineBend | undefined, index: number, point: { x: number; y: number }): LineBend {
  const source = symbolOutline(from);
  const target = symbolOutline(to);
  const route = edgeRoute(from, to, bend);
  const atEnd = route.corners.length === 0 ? closerTo(point, target, source) : index >= route.corners.length - 1;
  const fromPort = atEnd ? route.from : portFromApproach(source, point);
  const toPort = atEnd ? portFromApproach(target, point) : route.to;
  const jogAt = atEnd ? (route.corners[0] ?? point) : point;
  const approachAt = atEnd ? point : (route.corners[route.corners.length - 1] ?? route.handle);
  const points = routeThrough(portPoint(source, fromPort), portPoint(target, toPort), fromPort.side, toPort.side, jogAt, approachAt, source, target);
  return { x: 0, y: 0, from: fromPort, to: toPort, corners: points.slice(1, -1) };
}

export function straightenConnection(doc: MifaDocument, edgeId: string, from: SheetNode, to: SheetNode): MifaDocument {
  const placed = centerOnLine(from, to);
  let next = doc;
  if (Math.abs(placed.from.x - from.x) > 0.5 || Math.abs(placed.from.y - from.y) > 0.5) next = moveNode(next, from, placed.from);
  if (Math.abs(placed.to.x - to.x) > 0.5 || Math.abs(placed.to.y - to.y) > 0.5) next = moveNode(next, to, placed.to);
  if (!next.bends?.[edgeId]) return next;
  const bends = { ...next.bends };
  delete bends[edgeId];
  return { ...next, bends };
}

function centerOnLine(from: SheetNode, to: SheetNode) {
  const source = symbolOutline(from);
  const target = symbolOutline(to);
  const fromCenter = { x: source.x + source.width / 2, y: source.y + source.height / 2 };
  const toCenter = { x: target.x + target.width / 2, y: target.y + target.height / 2 };
  const horizontal = Math.abs(toCenter.x - fromCenter.x) >= Math.abs(toCenter.y - fromCenter.y);
  const axis = horizontal
    ? sharedCenter(fromCenter.y, source.height, toCenter.y, target.height)
    : sharedCenter(fromCenter.x, source.width, toCenter.x, target.width);
  if (horizontal) {
    return {
      from: { x: from.x, y: from.y + axis - fromCenter.y },
      to: { x: to.x, y: to.y + axis - toCenter.y },
    };
  }
  return {
    from: { x: from.x + axis - fromCenter.x, y: from.y },
    to: { x: to.x + axis - toCenter.x, y: to.y },
  };
}

function sharedCenter(aCenter: number, aSize: number, bCenter: number, bSize: number) {
  if (aSize > bSize + 8) return aCenter;
  if (bSize > aSize + 8) return bCenter;
  return (aCenter + bCenter) / 2;
}

function savedPlace(doc: MifaDocument, id: string) {
  if (doc.locks?.[id]) return undefined;
  return doc.positions[id];
}

function moveNode(doc: MifaDocument, node: SheetNode, at: { x: number; y: number }): MifaDocument {
  const page = sheetBox(doc);
  const x = Math.min(Math.max(page.x, at.x), Math.max(page.x, page.x + page.width - node.width));
  const y = Math.min(Math.max(page.y, at.y), Math.max(page.y, page.y + page.height - node.height));
  if (node.id.startsWith("mark-")) {
    return { ...doc, marks: (doc.marks ?? []).map((mark) => (mark.id === node.id ? { ...mark, x, y } : mark)) };
  }
  return { ...doc, positions: { ...doc.positions, [node.id]: { x, y } } };
}

/** Drop a symbol back on the layout center, and let the icons on its lines sit in the middle again. */
export function lockToCenter(doc: MifaDocument, ids: string[], edges: { id: string; from: string; to: string }[]): MifaDocument {
  const positions = { ...doc.positions };
  const locks = { ...(doc.locks ?? {}) };
  for (const id of ids) {
    delete positions[id];
    locks[id] = true;
  }
  return { ...doc, positions, locks, icons: releaseLineIcons(doc.icons, edges, ids) };
}

/** Keep the symbol where it is, and allow it to be dragged. */
export function unlockNodes(doc: MifaDocument, ids: string[], at: Record<string, { x: number; y: number }>): MifaDocument {
  const locks = { ...(doc.locks ?? {}) };
  const positions = { ...doc.positions };
  for (const id of ids) {
    delete locks[id];
    if (at[id]) positions[id] = at[id];
  }
  return { ...doc, positions, ...(Object.keys(locks).length ? { locks } : { locks: undefined }) };
}

function releaseLineIcons(icons: MifaDocument["icons"], edges: { id: string; from: string; to: string }[], ids: string[]) {
  if (!icons) return icons;
  const held = new Set(ids);
  let next = icons;
  let changed = false;
  for (const edge of edges) {
    if (!held.has(edge.from) && !held.has(edge.to)) continue;
    const prefix = `${edge.id}::`;
    for (const [key, box] of Object.entries(icons)) {
      if (!key.startsWith(prefix) || box.placed === false) continue;
      if (!changed) next = { ...icons };
      next[key] = { ...box, placed: false };
      changed = true;
    }
  }
  return next;
}

/** Remember how a line is drawn before a symbol moves, so the arrow keeps its direction. */
export function pinOpenRoutes(doc: MifaDocument, movedIds: string[], laneOf: (id: string) => number = () => 0): NonNullable<MifaDocument["bends"]> {
  const laid = buildSheet(doc);
  const bends = { ...(doc.bends ?? {}) };
  const page = sheetBox(doc);
  const moved = new Set(movedIds);
  const ends = (fromId: string, toId: string) => ({ from: nodeById(doc, laid, fromId), to: nodeById(doc, laid, toId) });
  const routed = [...laid.edges.map((edge) => ({ id: edge.id, fromId: edge.from, toId: edge.to })), ...(doc.links ?? []).map((link) => ({ id: link.id, fromId: link.from, toId: link.to }))]
    .flatMap((edge) => {
      const pair = ends(edge.fromId, edge.toId);
      if (!pair.from || !pair.to) return [];
      return [{ id: edge.id, from: pair.from, to: pair.to, bend: bends[edge.id], lane: laneOf(edge.id) }];
    });
  const fans = arrivalFans(routed, page);
  const consider = (id: string, fromId: string, toId: string) => {
    if (!moved.has(fromId) && !moved.has(toId)) return;
    const saved = bends[id];
    if (saved?.shaped && saved.from && saved.to) return;
    const from = nodeById(doc, laid, fromId);
    const to = nodeById(doc, laid, toId);
    if (!from || !to) return;
    const avoid = laid.nodes.filter((node) => node.id !== from.id && node.id !== to.id && node.kind !== "line");
    const route = edgeRoute(from, to, saved, laneOf(id), page, fans.get(id) ?? 0, avoid);
    bends[id] = { x: 0, y: 0, shaped: true, from: route.from, to: route.to, ...(route.corners.length ? { corners: route.corners } : {}) };
  };
  for (const edge of laid.edges) consider(edge.id, edge.from, edge.to);
  for (const link of doc.links ?? []) consider(link.id, link.from, link.to);
  return bends;
}

export function centerPortsOnMove(
  doc: MifaDocument,
  movedIds: string[],
  shift: { x: number; y: number } = { x: 0, y: 0 },
  baseline?: MifaDocument["bends"],
): MifaDocument {
  const source = baseline ?? doc.bends;
  if (!source || movedIds.length === 0) return doc;
  const moved = new Set(movedIds);
  const laid = buildSheet(doc);
  let bends = source;
  let changed = false;
  const consider = (id: string, fromId: string, toId: string) => {
    const bend = source[id];
    if (!bend) return;
    const fromMoved = moved.has(fromId);
    const toMoved = moved.has(toId);
    if (!fromMoved && !toMoved) return;
    const from = nodeById(doc, laid, fromId);
    const to = nodeById(doc, laid, toId);
    if (!from || !to) return;
    const next = retargetBend(bend, from, to, fromMoved, toMoved, shift);
    if (next === bend) return;
    if (!changed) bends = { ...source };
    bends[id] = next;
    changed = true;
  };
  for (const edge of laid.edges) consider(edge.id, edge.from, edge.to);
  for (const link of doc.links ?? []) consider(link.id, link.from, link.to);
  if (!changed) return baseline && baseline !== doc.bends ? { ...doc, bends: baseline } : doc;
  return { ...doc, bends };
}

/** Move symbols, notes, and line icons by a fixed step. The arrow stays on the same side. */
export function movePlaced(
  doc: MifaDocument,
  starts: Record<string, { x: number; y: number; width: number; height: number }>,
  dx: number,
  dy: number,
  extras?: { iconStarts?: Record<string, LineIcon>; origin?: MifaDocument; lanes?: (id: string) => number },
): MifaDocument {
  const origin = extras?.origin ?? doc;
  const movedIds = Object.keys(starts).filter((id) => !id.startsWith("icon:"));
  const placed: MifaDocument = {
    ...doc,
    positions: {
      ...doc.positions,
      ...Object.fromEntries(
        Object.entries(starts)
          .filter(([id]) => !id.startsWith("mark-") && !id.startsWith("icon:"))
          .map(([id, box]) => [id, { x: box.x + dx, y: box.y + dy }]),
      ),
    },
    marks: (doc.marks ?? []).map((mark) => (starts[mark.id] ? { ...mark, x: starts[mark.id].x + dx, y: starts[mark.id].y + dy } : mark)),
    icons: {
      ...doc.icons,
      ...Object.fromEntries(
        Object.entries(starts)
          .filter(([id]) => id.startsWith("icon:"))
          .map(([id, box]) => {
            const key = id.slice(5);
            const prev = origin.icons?.[key];
            return [key, { x: box.x + dx, y: box.y + dy, width: box.width, height: box.height, ...(prev?.flip ? { flip: true } : {}), ...(prev?.turn ? { turn: prev.turn } : {}), placed: true as const }];
          }),
      ),
      ...Object.fromEntries(Object.entries(extras?.iconStarts ?? {}).map(([key, box]) => [key, { ...box, x: box.x + dx, y: box.y + dy }])),
    },
  };
  return centerPortsOnMove(placed, movedIds, { x: dx, y: dy }, pinOpenRoutes(origin, movedIds, extras?.lanes));
}

function nodeById(doc: MifaDocument, laid: Sheet, id: string): SheetNode | null {
  const found = laid.nodes.find((node) => node.id === id);
  if (found) return found;
  const mark = doc.marks?.find((item) => item.id === id);
  if (!mark) return null;
  return {
    id: mark.id,
    kind: "it",
    symbol: mark.symbol,
    label: mark.name,
    x: mark.x,
    y: mark.y,
    width: mark.width ?? SYMBOL_SIZE[mark.symbol].width,
    height: mark.height ?? SYMBOL_SIZE[mark.symbol].height,
    flowIds: [],
  };
}

/** Slide both ends onto one axis when a facing line can stay straight. A real step is left alone. */
function preferStraight(source: Outline, target: Outline, from: LinePort, to: LinePort, corners?: Point[]) {
  const fromLevel = from.side === "e" || from.side === "w";
  const toLevel = to.side === "e" || to.side === "w";
  if (fromLevel !== toLevel) return null;
  if ((corners?.length ?? 0) > 2) return null;
  const offset = Math.abs(from.at - to.at);
  if ((corners?.length ?? 0) > 0 && offset > 12) return null;
  const shared = fromLevel
    ? sharedAxis(from.at, source.y, source.height, to.at, target.y, target.height)
    : sharedAxis(from.at, source.x, source.width, to.at, target.x, target.width);
  if (shared == null) return null;
  if (offset < 0.5 && !(corners?.length)) return null;
  return { from: { side: from.side, at: shared }, to: { side: to.side, at: shared } };
}

function retargetBend(bend: LineBend, from: SheetNode, to: SheetNode, fromMoved: boolean, toMoved: boolean, shift: { x: number; y: number }): LineBend {
  const source = symbolOutline(from);
  const target = symbolOutline(to);
  if (!bend.corners?.length && !bend.from && !bend.to) {
    const horizontal = Math.abs(target.x + target.width / 2 - (source.x + source.width / 2)) >= Math.abs(target.y + target.height / 2 - (source.y + source.height / 2));
    const x = horizontal ? bend.x : 0;
    const y = horizontal ? 0 : bend.y;
    if (x === bend.x && y === bend.y) return bend;
    return { ...bend, x, y };
  }
  const fromPort = bend.from ?? (bend.corners?.length ? portFromApproach(source, bend.corners[0]) : undefined);
  const toPort = bend.to ?? (bend.corners?.length ? portFromApproach(target, bend.corners[bend.corners.length - 1]) : undefined);
  const nextFrom = fromPort && fromMoved ? movedPort(fromPort, shift, source) : fromPort;
  const nextTo = toPort && toMoved ? movedPort(toPort, shift, target) : toPort;
  if (nextFrom && nextTo) {
    const straight = preferStraight(source, target, nextFrom, nextTo, bend.corners);
    if (straight) return { ...bend, from: straight.from, to: straight.to, corners: undefined };
  }
  const corners = bend.corners?.map((corner) => (fromMoved && toMoved ? { x: corner.x + shift.x, y: corner.y + shift.y } : { ...corner }));
  if (corners?.length && fromMoved && nextFrom) corners[0] = meetCorner(corners[0], nextFrom, source);
  if (corners?.length && toMoved && nextTo) corners[corners.length - 1] = meetCorner(corners[corners.length - 1], nextTo, target);
  if (corners?.length === 2 && nextFrom && nextTo && fromMoved !== toMoved) {
    const fromLevel = nextFrom.side === "e" || nextFrom.side === "w";
    const toLevel = nextTo.side === "e" || nextTo.side === "w";
    if (fromLevel && toLevel && Math.abs(corners[0].y - nextFrom.at) < 0.5 && Math.abs(corners[1].y - nextTo.at) < 0.5) {
      const x = fromMoved ? corners[0].x : corners[1].x;
      corners[0] = { x, y: corners[0].y };
      corners[1] = { x, y: corners[1].y };
    }
    if (!fromLevel && !toLevel && Math.abs(corners[0].x - nextFrom.at) < 0.5 && Math.abs(corners[1].x - nextTo.at) < 0.5) {
      const y = fromMoved ? corners[0].y : corners[1].y;
      corners[0] = { x: corners[0].x, y };
      corners[1] = { x: corners[1].x, y };
    }
  }
  if (!corners?.length && toMoved && nextTo && nextFrom) {
    const start = portPoint(source, nextFrom);
    const end = portPoint(target, nextTo);
    const straight = nextTo.side === "e" || nextTo.side === "w" ? Math.abs(start.y - end.y) < 0.5 : Math.abs(start.x - end.x) < 0.5;
    if (!straight) {
      const elbow = nextTo.side === "e" || nextTo.side === "w" ? { x: start.x, y: end.y } : { x: end.x, y: start.y };
      return { ...bend, ...(nextFrom ? { from: nextFrom } : {}), to: nextTo, corners: [elbow], shaped: true };
    }
  }
  if (samePort(nextFrom, bend.from) && samePort(nextTo, bend.to) && sameCorners(corners, bend.corners)) return bend;
  return { ...bend, ...(nextFrom ? { from: nextFrom } : {}), ...(nextTo ? { to: nextTo } : {}), ...(corners ? { corners } : {}) };
}

function movedPort(port: LinePort, shift: { x: number; y: number }, box: Outline): LinePort {
  const raw = port.side === "n" || port.side === "s" ? port.at + shift.x : port.at + shift.y;
  const across = port.side === "n" || port.side === "s";
  const origin = across ? box.x : box.y;
  const size = across ? box.width : box.height;
  return { side: port.side, at: clampPort(raw, origin, size) };
}

/** Keep the last step square to the symbol and outside it, so the arrow points into the side. */
function meetCorner(corner: Point, port: LinePort, box: Outline): Point {
  const stub = 24;
  if (port.side === "w") return { x: Math.min(corner.x, box.x - stub), y: port.at };
  if (port.side === "e") return { x: Math.max(corner.x, box.x + box.width + stub), y: port.at };
  if (port.side === "n") return { x: port.at, y: Math.min(corner.y, box.y - stub) };
  return { x: port.at, y: Math.max(corner.y, box.y + box.height + stub) };
}

function samePort(next: LinePort | undefined, previous: LinePort | undefined) {
  if (!next || !previous) return !next && !previous;
  return next.side === previous.side && Math.abs(next.at - previous.at) < 0.5;
}

function sameCorners(next: Point[] | undefined, previous: Point[] | undefined) {
  if (!next || !previous || next.length !== previous.length) return !next?.length && !previous?.length;
  return next.every((point, index) => Math.abs(point.x - previous[index].x) < 0.5 && Math.abs(point.y - previous[index].y) < 0.5);
}

/** Drop one displayed corner and keep the rest of the line where it is. */
export function removeLineCorner(from: SheetNode, to: SheetNode, bend: LineBend | undefined, index: number): LineBend {
  const route = edgeRoute(from, to, bend);
  const at = index + 1;
  if (at <= 0 || at >= route.points.length - 1) return bend ?? { x: 0, y: 0, shaped: true };
  const previous = route.points[at - 1];
  const removed = route.points[at];
  const following = route.points[at + 1];
  const bridged = bridgeAround(previous, following, removed);
  return shapeBend(from, to, [...route.points.slice(0, at - 1), ...bridged, ...route.points.slice(at + 2)]);
}

function bridgeAround(previous: { x: number; y: number }, following: { x: number; y: number }, removed: { x: number; y: number }) {
  if (Math.abs(previous.x - following.x) < 0.5 || Math.abs(previous.y - following.y) < 0.5) return [previous, following];
  const across = { x: following.x, y: previous.y };
  const down = { x: previous.x, y: following.y };
  const same = Math.abs(across.x - removed.x) < 0.5 && Math.abs(across.y - removed.y) < 0.5;
  return [previous, same ? down : across, following];
}

/** Split the segment under the pointer into a short step that can be dragged. */
export function addLineCorner(from: SheetNode, to: SheetNode, bend: LineBend | undefined, at: { x: number; y: number }): LineBend {
  const points = edgeRoute(from, to, bend).points;
  let best = 0;
  let bestDist = Infinity;
  let hit = points[0];
  for (let index = 0; index < points.length - 1; index += 1) {
    const projected = projectSegment(points[index], points[index + 1], at);
    if (projected.dist < bestDist) {
      bestDist = projected.dist;
      best = index;
      hit = projected;
    }
  }
  const start = points[best];
  const end = points[best + 1];
  const horizontal = Math.abs(end.y - start.y) <= Math.abs(end.x - start.x);
  const along = horizontal ? end.x - start.x : end.y - start.y;
  const sign = along >= 0 ? 1 : -1;
  const step = 32;
  const toward = horizontal ? (at.y >= hit.y ? 1 : -1) : (at.x >= hit.x ? 1 : -1);
  const origin = horizontal ? start.x : start.y;
  const limit = horizontal ? end.x : end.y;
  const low = Math.min(origin, limit);
  const high = Math.max(origin, limit);
  const raw = horizontal ? hit.x : hit.y;
  const place = snap(Math.min(high - 8, Math.max(low + 8, raw)));
  const next = snap(place + sign * step);
  const side = horizontal ? snap(start.y + toward * step) : snap(start.x + toward * step);
  const inserted = horizontal
    ? [
        { x: place, y: start.y },
        { x: place, y: side },
        { x: next, y: side },
        { x: next, y: start.y },
      ]
    : [
        { x: start.x, y: place },
        { x: side, y: place },
        { x: side, y: next },
        { x: start.x, y: next },
      ];
  return shapeBend(from, to, [...points.slice(0, best + 1), ...inserted, ...points.slice(best + 1)]);
}

/** Slide one corner. A corner next to a symbol takes that end of the line with it. */
export function dragLineCorner(from: SheetNode, to: SheetNode, bend: LineBend, index: number, point: { x: number; y: number }): LineBend {
  const route = edgeRoute(from, to, bend);
  const points = route.points.map((item) => ({ ...item }));
  const at = index + 1;
  if (at <= 0 || at >= points.length - 1) return bend;
  let target = { x: snap(point.x), y: snap(point.y) };
  const previous = points[at - 1];
  const following = points[at + 1];
  const current = points[at];
  const previousHorizontal = Math.abs(current.y - previous.y) <= Math.abs(current.x - previous.x);
  const nextHorizontal = Math.abs(following.y - current.y) <= Math.abs(following.x - current.x);
  if (at - 1 === 0) {
    const anchor = portPoint(symbolOutline(from), { side: route.from.side, at: previousHorizontal ? target.y : target.x });
    points[0] = anchor;
    target = previousHorizontal ? { x: target.x, y: anchor.y } : { x: anchor.x, y: target.y };
  } else {
    points[at - 1] = previousHorizontal ? { x: previous.x, y: target.y } : { x: target.x, y: previous.y };
  }
  if (at + 1 === points.length - 1) {
    const anchor = portPoint(symbolOutline(to), { side: route.to.side, at: nextHorizontal ? target.y : target.x });
    points[at + 1] = anchor;
    target = nextHorizontal ? { x: target.x, y: anchor.y } : { x: anchor.x, y: target.y };
  } else {
    points[at + 1] = nextHorizontal ? { x: following.x, y: target.y } : { x: target.x, y: following.y };
  }
  points[at] = target;
  return shapeBend(from, to, points);
}

/** Move where a line meets a symbol, along that edge or around onto another side. */
export function slideLineEnd(from: SheetNode, to: SheetNode, bend: LineBend | undefined, which: "from" | "to", point: { x: number; y: number }): LineBend {
  const route = edgeRoute(from, to, bend);
  const box = symbolOutline(which === "from" ? from : to);
  const port = portOnEdge(box, point);
  const tip = portPoint(box, port);
  const points = attachEnd(route.points, which, tip, port.side);
  return shapeBend(from, to, points);
}

function portOnEdge(box: Outline, point: Point): LinePort {
  const chosen = portFromApproach(box, point);
  const across = chosen.side === "n" || chosen.side === "s";
  const origin = across ? box.x : box.y;
  const size = across ? box.width : box.height;
  return { side: chosen.side, at: snap(clampPort(chosen.at, origin, size)) };
}

function leadOut(tip: Point, side: Side): Point {
  const stub = 24;
  if (side === "n") return { x: tip.x, y: tip.y - stub };
  if (side === "s") return { x: tip.x, y: tip.y + stub };
  if (side === "w") return { x: tip.x - stub, y: tip.y };
  return { x: tip.x + stub, y: tip.y };
}

/** Join the moved end to the rest of the line. The other symbol keeps the direction it already had. */
function attachEnd(points: Point[], which: "from" | "to", tip: Point, side: Side): Point[] {
  const outward = leadOut(tip, side);
  if (which === "to") {
    const keep = points.slice(0, -1);
    const previous = keep[keep.length - 1] ?? outward;
    const x = side === "n" || side === "s" ? (Math.abs(previous.x - tip.x) < 1 ? previous.x + 24 : previous.x) : outward.x;
    const y = side === "n" || side === "s" ? outward.y : Math.abs(previous.y - tip.y) < 1 ? previous.y + 24 : previous.y;
    return [...keep, { x, y }, outward, tip];
  }
  const keep = points.slice(1);
  const end = keep[keep.length - 1] ?? outward;
  const beforeEnd = keep.length > 1 ? keep[keep.length - 2] : points[0];
  const horizontal = Math.abs(end.y - beforeEnd.y) <= Math.abs(end.x - beforeEnd.x);
  const elbow = horizontal ? { x: outward.x, y: end.y } : { x: end.x, y: outward.y };
  const same = Math.abs(elbow.x - outward.x) < 1 && Math.abs(elbow.y - outward.y) < 1;
  return [tip, outward, ...(same ? [] : [elbow]), ...keep];
}

/** Move a shaped line without letting the automatic router redraw it. */
export function shiftLine(from: SheetNode, to: SheetNode, bend: LineBend, dx: number, dy: number): LineBend {
  const route = edgeRoute(from, to, bend);
  const points = route.points.map((point, index) => (index === 0 || index === route.points.length - 1 ? point : { x: point.x + dx, y: point.y + dy }));
  if (points.length > 2) {
    const departsHorizontal = Math.abs(route.points[1].y - route.points[0].y) <= Math.abs(route.points[1].x - route.points[0].x);
    points[1] = departsHorizontal ? { x: points[1].x, y: points[0].y } : { x: points[0].x, y: points[1].y };
    const last = points.length - 2;
    const arrivesHorizontal = Math.abs(route.points[last + 1].y - route.points[last].y) <= Math.abs(route.points[last + 1].x - route.points[last].x);
    points[last] = arrivesHorizontal ? { x: points[last].x, y: points[last + 1].y } : { x: points[last + 1].x, y: points[last].y };
  }
  return shapeBend(from, to, points);
}

/** Shift a drawn line. The ends stay on their symbols and slide along the edge. */
export function nudgeLine(from: SheetNode, to: SheetNode, points: { x: number; y: number }[], dx: number, dy: number): LineBend {
  const source = symbolOutline(from);
  const target = symbolOutline(to);
  const moved = points.map((point) => ({ x: point.x + dx, y: point.y + dy }));
  if (!moved.length) return { x: 0, y: 0, shaped: true };
  const fromPort = portAlongEdge(source, moved[0]);
  const toPort = portAlongEdge(target, moved[moved.length - 1]);
  const next = moved.map((point) => ({ ...point }));
  next[0] = portPoint(source, fromPort);
  next[next.length - 1] = portPoint(target, toPort);
  if (next.length > 2) {
    const departsHorizontal = fromPort.side === "e" || fromPort.side === "w";
    next[1] = departsHorizontal ? { x: next[1].x, y: next[0].y } : { x: next[0].x, y: next[1].y };
    const last = next.length - 2;
    const arrivesHorizontal = toPort.side === "e" || toPort.side === "w";
    next[last] = arrivesHorizontal ? { x: next[last].x, y: next[next.length - 1].y } : { x: next[next.length - 1].x, y: next[last].y };
  }
  return shapeBend(from, to, next);
}

function portAlongEdge(box: Outline, point: Point): LinePort {
  const chosen = portFromApproach(box, point);
  const across = chosen.side === "n" || chosen.side === "s";
  const origin = across ? box.x : box.y;
  const size = across ? box.width : box.height;
  return { side: chosen.side, at: clampPort(chosen.at, origin, size) };
}

function shapeBend(from: SheetNode, to: SheetNode, points: { x: number; y: number }[]): LineBend {
  const source = symbolOutline(from);
  const target = symbolOutline(to);
  const fromPort = pointToPort(source, points[0]);
  const toPort = pointToPort(target, points[points.length - 1]);
  const middle = points.slice(1, -1);
  const cleaned = dropColinear(orthogonalize(dedupe([portPoint(source, fromPort), ...middle, portPoint(target, toPort)])));
  const corners = cleaned.slice(1, -1);
  return { x: 0, y: 0, from: fromPort, to: toPort, ...(corners.length ? { corners } : {}), shaped: true };
}

function orthogonalize(points: { x: number; y: number }[]) {
  const out = [points[0]];
  for (let index = 1; index < points.length; index += 1) {
    const previous = out[out.length - 1];
    const next = points[index];
    if (Math.abs(next.x - previous.x) > 0.5 && Math.abs(next.y - previous.y) > 0.5) out.push({ x: next.x, y: previous.y });
    out.push(next);
  }
  return out;
}

function projectSegment(start: { x: number; y: number }, end: { x: number; y: number }, point: { x: number; y: number }) {
  const dx = end.x - start.x;
  const dy = end.y - start.y;
  const length = dx * dx + dy * dy;
  const t = length < 1 ? 0 : Math.min(1, Math.max(0, ((point.x - start.x) * dx + (point.y - start.y) * dy) / length));
  const x = start.x + dx * t;
  const y = start.y + dy * t;
  return { x, y, dist: Math.hypot(point.x - x, point.y - y) };
}

export function bendFromMove(from: SheetNode, to: SheetNode, bend: LineBend | undefined, dx: number, dy: number): LineBend {
  const source = symbolOutline(from);
  const target = symbolOutline(to);
  const route = edgeRoute(from, to, bend);
  const jogAt = route.corners[0] ?? route.handle;
  const approachAt = route.corners[route.corners.length - 1] ?? route.handle;
  const movedJog = { x: jogAt.x + dx, y: jogAt.y + dy };
  const movedApproach = { x: approachAt.x + dx, y: approachAt.y + dy };
  const fromPort = portFromApproach(source, movedJog);
  const toPort = portFromApproach(target, movedApproach);
  const points = routeThrough(portPoint(source, fromPort), portPoint(target, toPort), fromPort.side, toPort.side, movedJog, movedApproach, source, target);
  return { x: 0, y: 0, from: fromPort, to: toPort, corners: points.slice(1, -1) };
}

type Outline = { x: number; y: number; width: number; height: number };
type Point = { x: number; y: number };

function routeThrough(start: Point, end: Point, fromSide: Side, toSide: Side, jogAt: Point, approachAt: Point, source: Outline, target: Outline) {
  const departH = fromSide === "e" || fromSide === "w";
  const arriveH = toSide === "e" || toSide === "w";
  const approach = alignOutside(end, toSide, approachAt);
  const elbow = simpleElbow(start, approach, end, departH, arriveH, jogAt);
  const simple = dropColinear(dedupe(elbow));
  if (legClean(simple, fromSide, toSide, source, target)) return simple;
  const last = simple[simple.length - 1];
  const prev = simple[simple.length - 2];
  const obstacle = crossesBox(simple, target) || !leavesToward(last, prev, toSide) ? target : source;
  const first = skirt(start, approach, end, fromSide, toSide, approachAt, obstacle, source, target);
  if (legClean(first, fromSide, toSide, source, target)) return first;
  const second = skirt(start, approach, end, fromSide, toSide, approachAt, obstacle === target ? source : target, source, target);
  return legClean(second, fromSide, toSide, source, target) ? second : first;
}

function skirt(start: Point, approach: Point, end: Point, fromSide: Side, toSide: Side, hint: Point, box: Outline, source: Outline, target: Outline) {
  const around = dedupe(aroundBox(start, approach, end, fromSide, toSide, hint, box));
  const cleaned = dropColinear(around);
  return legClean(cleaned, fromSide, toSide, source, target) ? cleaned : around;
}

function simpleElbow(start: Point, approach: Point, end: Point, departH: boolean, arriveH: boolean, jogAt: Point) {
  if (departH !== arriveH) {
    const elbow = departH ? { x: approach.x, y: start.y } : { x: start.x, y: approach.y };
    return [start, elbow, approach, end];
  }
  const jog = departH ? jogAt.x : jogAt.y;
  return departH
    ? [start, { x: jog, y: start.y }, { x: jog, y: approach.y }, approach, end]
    : [start, { x: start.x, y: jog }, { x: approach.x, y: jog }, approach, end];
}

function aroundBox(start: Point, approach: Point, end: Point, fromSide: Side, toSide: Side, hint: Point, box: Outline) {
  const gap = 16;
  const departH = fromSide === "e" || fromSide === "w";
  const arriveH = toSide === "e" || toSide === "w";
  if (departH === arriveH) {
    if (departH) {
      const laneY = outsideLane(box, hint, "y");
      const channel = leaveStub(start, fromSide, box, gap);
      return [start, channel, { x: channel.x, y: laneY }, { x: approach.x, y: laneY }, approach, end];
    }
    const laneX = outsideLane(box, hint, "x");
    const channel = leaveStub(start, fromSide, box, gap);
    return [start, channel, { x: laneX, y: channel.y }, { x: laneX, y: approach.y }, approach, end];
  }
  if (departH) {
    const laneX = clearAxis(start.x, fromSide, box.x, box.x + box.width, gap);
    return [start, { x: laneX, y: start.y }, { x: laneX, y: approach.y }, approach, end];
  }
  const laneY = clearAxis(start.y, fromSide, box.y, box.y + box.height, gap);
  return [start, { x: start.x, y: laneY }, { x: approach.x, y: laneY }, approach, end];
}

function leaveStub(start: Point, side: Side, box: Outline, gap: number): Point {
  if (side === "e" || side === "w") return { x: clearAxis(start.x, side, box.x, box.x + box.width, gap), y: start.y };
  return { x: start.x, y: clearAxis(start.y, side, box.y, box.y + box.height, gap) };
}

/** A coordinate just outside the box, on the side the line is travelling. */
function clearAxis(value: number, side: Side, lo: number, hi: number, gap: number) {
  if (side === "e" || side === "s") {
    if (value >= hi - 0.5) return value + gap;
    if (value <= lo) return lo - gap;
    return hi + gap;
  }
  if (value <= lo + 0.5) return value - gap;
  if (value >= hi) return hi + gap;
  return lo - gap;
}

function outsideLane(box: Outline, hint: Point, axis: "x" | "y") {
  const gap = 16;
  if (axis === "y") {
    const above = box.y - gap;
    const below = box.y + box.height + gap;
    if (hint.y <= box.y) return above;
    if (hint.y >= box.y + box.height) return below;
    return Math.abs(hint.y - box.y) <= Math.abs(hint.y - (box.y + box.height)) ? above : below;
  }
  const left = box.x - gap;
  const right = box.x + box.width + gap;
  if (hint.x <= box.x) return left;
  if (hint.x >= box.x + box.width) return right;
  return Math.abs(hint.x - box.x) <= Math.abs(hint.x - (box.x + box.width)) ? left : right;
}

function legClean(points: Point[], fromSide: Side, toSide: Side, source: Outline, target: Outline) {
  if (points.length < 2) return false;
  const end = points[points.length - 1];
  const prev = points[points.length - 2];
  return leavesToward(points[0], points[1], fromSide) && leavesToward(end, prev, toSide) && !crossesBox(points, source) && !crossesBox(points, target);
}

function leavesToward(from: Point, to: Point, side: Side) {
  if (side === "n") return to.y < from.y - 0.5;
  if (side === "s") return to.y > from.y + 0.5;
  if (side === "w") return to.x < from.x - 0.5;
  return to.x > from.x + 0.5;
}

function crossesBox(points: Point[], box: Outline) {
  const inset = { x: box.x + 0.5, y: box.y + 0.5, width: Math.max(0, box.width - 1), height: Math.max(0, box.height - 1) };
  if (inset.width <= 0 || inset.height <= 0) return false;
  for (let i = 0; i < points.length - 1; i += 1) {
    if (segmentInside(points[i], points[i + 1], inset)) return true;
  }
  return false;
}

function closerTo(point: Point, box: Outline, other: Outline) {
  const center = (item: Outline) => ({ x: item.x + item.width / 2, y: item.y + item.height / 2 });
  const here = center(box);
  const there = center(other);
  return Math.hypot(point.x - here.x, point.y - here.y) <= Math.hypot(point.x - there.x, point.y - there.y);
}

function boxesMeet(a: { x: number; y: number; width: number; height: number }, b: { x: number; y: number; width: number; height: number }, pad: number) {
  return a.x < b.x + b.width + pad && a.x + a.width + pad > b.x && a.y < b.y + b.height + pad && a.y + a.height + pad > b.y;
}

/** Turn or mirror a drawing so its nose follows the way the line runs. `facesRight` is how the artwork itself is drawn. A vertical pose is mirrored first, then turned, matching the way the sheet paints it. */
function travelPose(from: { x: number; y: number }, to: { x: number; y: number }, facesRight = true): { vertical: boolean; turn?: QuarterTurn; flip?: boolean } {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const vertical = Math.abs(dx) < Math.abs(dy);
  const wantRight = vertical || dx >= 0;
  const flip = wantRight !== facesRight;
  if (!vertical) return flip ? { vertical: false, flip: true } : { vertical: false };
  return dy >= 0
    ? { vertical: true, turn: 90, ...(flip ? { flip: true as const } : {}) }
    : { vertical: true, turn: 270, ...(flip ? { flip: true as const } : {}) };
}

/** Seat a transport icon on the longest straight run, pointing the way that run goes, clear of anything already sitting there. `natural` is the icon's own size, facing right. */
export function seatLineIcon(
  points: { x: number; y: number }[],
  natural: { width: number; height: number },
  index: number,
  count: number,
  blocked: { x: number; y: number; width: number; height: number }[] = [],
  facesRight = true,
) {
  const legs: { a: { x: number; y: number }; b: { x: number; y: number }; len: number }[] = [];
  for (let i = 0; i < points.length - 1; i += 1) {
    const a = points[i];
    const b = points[i + 1];
    const len = Math.hypot(b.x - a.x, b.y - a.y);
    if (len < 1) continue;
    legs.push({ a, b, len });
  }
  legs.sort((a, b) => b.len - a.len);
  const shifts = [0];
  for (let step = 1; step <= 8; step += 1) shifts.push(step * 24, -step * 24);
  type Seat = { x: number; y: number; width: number; height: number; turn?: QuarterTurn; flip?: boolean };
  const place = (leg: (typeof legs)[number], shift: number): Seat => {
    const pose = travelPose(leg.a, leg.b, facesRight);
    const width = pose.vertical ? natural.height : natural.width;
    const height = pose.vertical ? natural.width : natural.height;
    const stepSize = (pose.vertical ? height : width) + 8;
    const span = count * (pose.vertical ? height : width) + 8 * Math.max(0, count - 1);
    const along = pose.vertical ? (leg.a.y + leg.b.y) / 2 : (leg.a.x + leg.b.x) / 2;
    const cross = pose.vertical ? (leg.a.x + leg.b.x) / 2 : (leg.a.y + leg.b.y) / 2;
    const start = pose.vertical ? Math.min(leg.a.y, leg.b.y) : Math.min(leg.a.x, leg.b.x);
    const end = pose.vertical ? Math.max(leg.a.y, leg.b.y) : Math.max(leg.a.x, leg.b.x);
    let origin = along - span / 2 + shift;
    if (span <= end - start) origin = Math.max(start, Math.min(origin, end - span));
    const at = origin + index * stepSize;
    return {
      x: pose.vertical ? cross - width / 2 : at,
      y: pose.vertical ? at : cross - height / 2,
      width,
      height,
      ...(pose.turn ? { turn: pose.turn } : {}),
      ...(pose.flip ? { flip: true as const } : {}),
    };
  };
  let fallback: Seat | null = null;
  for (const leg of legs) {
    for (const shift of shifts) {
      const box = place(leg, shift);
      if (!fallback) fallback = box;
      if (blocked.some((item) => boxesMeet(box, item, 6))) continue;
      return box;
    }
  }
  const width = natural.width;
  const height = natural.height;
  return fallback ?? { x: points[0]?.x ?? 0, y: points[0]?.y ?? 0, width, height };
}

/** Draw the stroke in pieces so it stops at a symbol instead of cutting through it. */
export function visibleSegments(points: { x: number; y: number }[], boxes: { x: number; y: number; width: number; height: number }[]) {
  const pad = 4;
  const blocked = boxes.map((box) => ({ x: box.x - pad, y: box.y - pad, width: box.width + pad * 2, height: box.height + pad * 2 }));
  const segments: { x1: number; y1: number; x2: number; y2: number }[] = [];
  for (let i = 0; i < points.length - 1; i += 1) {
    const a = points[i];
    const b = points[i + 1];
    let open: [number, number][] = [[0, 1]];
    for (const box of blocked) {
      const hit = segmentInside(a, b, box);
      if (!hit) continue;
      open = open.flatMap(([start, end]) => {
        const from = Math.max(start, hit[0]);
        const to = Math.min(end, hit[1]);
        if (from >= to) return [[start, end] as [number, number]];
        const next: [number, number][] = [];
        if (start < from) next.push([start, from]);
        if (to < end) next.push([to, end]);
        return next;
      });
    }
    for (const [start, end] of open) {
      if (end - start < 0.02) continue;
      const from = { x: a.x + (b.x - a.x) * start, y: a.y + (b.y - a.y) * start };
      const to = { x: a.x + (b.x - a.x) * end, y: a.y + (b.y - a.y) * end };
      if (Math.hypot(to.x - from.x, to.y - from.y) < 1) continue;
      segments.push({ x1: from.x, y1: from.y, x2: to.x, y2: to.y });
    }
  }
  return segments;
}

const TRUNK_GAP = 12;

type RoutePoint = { x: number; y: number };

/** One shared middle run. The lines that use it stay listed so a hover can keep the trunk with them. */
export type LineTrunk = {
  color: string;
  dash: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  edgeIds: string[];
};

/**
 * Overlapping middle runs of the same colour are drawn once. The segment that leaves a symbol and the segment that arrives stay on their own line.
 * A straight line has no middle, so it is left as it is.
 */
export function mergeMiddleRuns(routes: { id: string; color: string; dash?: string; points: RoutePoint[] }[]) {
  const points = new Map<string, RoutePoint[]>(routes.map((route) => [route.id, route.points.map((point) => ({ ...point }))]));
  const skip = new Map<string, Set<number>>();
  type Mid = { id: string; index: number; color: string; dash: string; vertical: boolean; perp: number; a: number; b: number };
  const mids: Mid[] = [];
  for (const route of routes) {
    const dash = route.dash ?? "";
    for (let index = 1; index < route.points.length - 2; index += 1) {
      const from = route.points[index];
      const to = route.points[index + 1];
      const vertical = Math.abs(from.x - to.x) < 0.5;
      const horizontal = Math.abs(from.y - to.y) < 0.5;
      if (!vertical && !horizontal) continue;
      const a = vertical ? Math.min(from.y, to.y) : Math.min(from.x, to.x);
      const b = vertical ? Math.max(from.y, to.y) : Math.max(from.x, to.x);
      if (b - a < 0.5) continue;
      mids.push({ id: route.id, index, color: route.color, dash, vertical, perp: vertical ? (from.x + to.x) / 2 : (from.y + to.y) / 2, a, b });
    }
  }
  const byLane = new Map<string, Mid[]>();
  for (const mid of mids) {
    const key = `${mid.color}\0${mid.dash}\0${mid.vertical ? "v" : "h"}`;
    const list = byLane.get(key) ?? [];
    list.push(mid);
    byLane.set(key, list);
  }
  const trunks: LineTrunk[] = [];
  for (const list of byLane.values()) {
    list.sort((left, right) => left.perp - right.perp);
    const groups: Mid[][] = [];
    let current: Mid[] = [];
    let mean = 0;
    for (const mid of list) {
      if (current.length && Math.abs(mid.perp - mean) <= TRUNK_GAP) {
        current.push(mid);
        mean = current.reduce((sum, item) => sum + item.perp, 0) / current.length;
      } else {
        if (current.length) groups.push(current);
        current = [mid];
        mean = mid.perp;
      }
    }
    if (current.length) groups.push(current);
    for (const group of groups) {
      const axis = Math.round((group.reduce((sum, mid) => sum + mid.perp, 0) / group.length) * 100) / 100;
      const spans: { a: number; b: number; id: string }[] = [];
      for (const mid of group) {
        const line = points.get(mid.id);
        if (!line) continue;
        if (mid.vertical) {
          line[mid.index].x = axis;
          line[mid.index + 1].x = axis;
        } else {
          line[mid.index].y = axis;
          line[mid.index + 1].y = axis;
        }
        const hidden = skip.get(mid.id) ?? new Set<number>();
        hidden.add(mid.index);
        skip.set(mid.id, hidden);
        spans.push({ a: mid.a, b: mid.b, id: mid.id });
      }
      spans.sort((left, right) => left.a - right.a || left.b - right.b);
      const merged: { a: number; b: number; edgeIds: string[] }[] = [];
      for (const span of spans) {
        const last = merged[merged.length - 1];
        if (last && span.a <= last.b + 0.5) {
          last.b = Math.max(last.b, span.b);
          if (!last.edgeIds.includes(span.id)) last.edgeIds.push(span.id);
        } else merged.push({ a: span.a, b: span.b, edgeIds: [span.id] });
      }
      const sample = group[0];
      for (const span of merged) {
        trunks.push(
          sample.vertical
            ? { color: sample.color, dash: sample.dash, x1: axis, y1: span.a, x2: axis, y2: span.b, edgeIds: span.edgeIds }
            : { color: sample.color, dash: sample.dash, x1: span.a, y1: axis, x2: span.b, y2: axis, edgeIds: span.edgeIds },
        );
      }
    }
  }
  return { points, skip, trunks };
}

/** The stroke of a route, leaving out middle segments that a shared trunk already draws. */
export function pathSkipping(points: { x: number; y: number }[], skip: Set<number>, boxes: { x: number; y: number; width: number; height: number }[]) {
  if (!skip.size) return strokeAround(points, boxes);
  let path = "";
  let run: { x: number; y: number }[] = [];
  const last = points.length - 2;
  const flush = () => {
    if (run.length < 2) {
      run = [];
      return;
    }
    const piece = strokeAround(run, boxes);
    if (piece) path += `${path ? " " : ""}${piece}`;
    run = [];
  };
  for (let index = 0; index < points.length - 1; index += 1) {
    if (index !== 0 && index !== last && skip.has(index)) {
      flush();
      continue;
    }
    if (!run.length) run.push(points[index]);
    run.push(points[index + 1]);
  }
  flush();
  return path;
}

export function strokeAround(points: { x: number; y: number }[], boxes: { x: number; y: number; width: number; height: number }[]) {
  let path = "";
  let last: { x: number; y: number } | null = null;
  for (const segment of visibleSegments(points, boxes)) {
    const joined = last !== null && Math.abs(last.x - segment.x1) < 0.5 && Math.abs(last.y - segment.y1) < 0.5;
    path += joined ? ` L ${segment.x2} ${segment.y2}` : `${path ? " " : ""}M ${segment.x1} ${segment.y1} L ${segment.x2} ${segment.y2}`;
    last = { x: segment.x2, y: segment.y2 };
  }
  return path;
}

function segmentInside(a: { x: number; y: number }, b: { x: number; y: number }, box: { x: number; y: number; width: number; height: number }) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const p = [-dx, dx, -dy, dy];
  const q = [a.x - box.x, box.x + box.width - a.x, a.y - box.y, box.y + box.height - a.y];
  let t0 = 0;
  let t1 = 1;
  for (let i = 0; i < 4; i += 1) {
    if (Math.abs(p[i]) < 1e-6) {
      if (q[i] < 0) return null;
      continue;
    }
    const t = q[i] / p[i];
    if (p[i] < 0) t0 = Math.max(t0, t);
    else t1 = Math.min(t1, t);
    if (t0 > t1) return null;
  }
  return [t0, t1] as [number, number];
}

function packRoute(points: { x: number; y: number }[], from: LinePort, to: LinePort) {
  const cleaned = dedupe(points);
  const corners = cleaned.slice(1, -1);
  const mid = cleaned[Math.floor(cleaned.length / 2)] ?? cleaned[0];
  const path = cleaned.map((point, index) => `${index === 0 ? "M" : "L"} ${point.x} ${point.y}`).join(" ");
  return { path, label: mid, handle: mid, corners, from, to, points: cleaned };
}

function dedupe(points: { x: number; y: number }[]) {
  return points.filter((point, index) => index === 0 || Math.abs(point.x - points[index - 1].x) > 0.5 || Math.abs(point.y - points[index - 1].y) > 0.5);
}

function dropColinear(points: { x: number; y: number }[]) {
  return points.filter((point, index) => {
    if (index === 0 || index === points.length - 1) return true;
    const prev = points[index - 1];
    const next = points[index + 1];
    const upright = Math.abs(prev.x - point.x) < 0.5 && Math.abs(point.x - next.x) < 0.5;
    const flat = Math.abs(prev.y - point.y) < 0.5 && Math.abs(point.y - next.y) < 0.5;
    return !upright && !flat;
  });
}

/** A small arrow seated on each bend, pointing the way the line continues. Straight runs have none. */
export function cornerArrowHeads(points: { x: number; y: number }[], towardEnd: boolean) {
  const heads: { x: number; y: number; angle: number }[] = [];
  for (let index = 1; index < points.length - 1; index += 1) {
    const corner = points[index];
    const next = points[towardEnd ? index + 1 : index - 1];
    const dx = next.x - corner.x;
    const dy = next.y - corner.y;
    const length = Math.hypot(dx, dy);
    if (length < 22) continue;
    heads.push({ x: corner.x, y: corner.y, angle: Math.atan2(dy, dx) });
  }
  return heads;
}

/** A point on the arrowhead, back from the tip along the line, where the head can be grabbed. */
export function arrowSeat(tip: { x: number; y: number }, previous: { x: number; y: number }, distance = 14) {
  const dx = tip.x - previous.x;
  const dy = tip.y - previous.y;
  const length = Math.hypot(dx, dy) || 1;
  return { x: tip.x - (dx / length) * distance, y: tip.y - (dy / length) * distance };
}

function portPoint(box: { x: number; y: number; width: number; height: number }, port: LinePort) {
  if (port.side === "n") return { x: clampPort(port.at, box.x, box.width), y: box.y };
  if (port.side === "s") return { x: clampPort(port.at, box.x, box.width), y: box.y + box.height };
  if (port.side === "w") return { x: box.x, y: clampPort(port.at, box.y, box.height) };
  return { x: box.x + box.width, y: clampPort(port.at, box.y, box.height) };
}

function alignOutside(anchor: { x: number; y: number }, side: Side, point: { x: number; y: number }) {
  const stub = 12;
  if (side === "n") return { x: anchor.x, y: Math.min(point.y, anchor.y - stub) };
  if (side === "s") return { x: anchor.x, y: Math.max(point.y, anchor.y + stub) };
  if (side === "w") return { x: Math.min(point.x, anchor.x - stub), y: anchor.y };
  return { x: Math.max(point.x, anchor.x + stub), y: anchor.y };
}

function portFromApproach(box: { x: number; y: number; width: number; height: number }, point: { x: number; y: number }): LinePort {
  const left = point.x < box.x;
  const right = point.x > box.x + box.width;
  const above = point.y < box.y;
  const below = point.y > box.y + box.height;
  if (above && !left && !right) return { side: "n", at: point.x };
  if (below && !left && !right) return { side: "s", at: point.x };
  if (left && !above && !below) return { side: "w", at: point.y };
  if (right && !above && !below) return { side: "e", at: point.y };
  if ((above || below) && (left || right)) {
    const vertical = above ? box.y - point.y : point.y - (box.y + box.height);
    const horizontal = left ? box.x - point.x : point.x - (box.x + box.width);
    if (vertical >= horizontal) return { side: above ? "n" : "s", at: point.x };
    return { side: left ? "w" : "e", at: point.y };
  }
  const distances: { side: Side; gap: number; at: number }[] = [
    { side: "n", gap: Math.abs(point.y - box.y), at: point.x },
    { side: "s", gap: Math.abs(point.y - (box.y + box.height)), at: point.x },
    { side: "w", gap: Math.abs(point.x - box.x), at: point.y },
    { side: "e", gap: Math.abs(point.x - (box.x + box.width)), at: point.y },
  ];
  distances.sort((a, b) => a.gap - b.gap);
  return { side: distances[0].side, at: distances[0].at };
}

function pointToPort(box: { x: number; y: number; width: number; height: number }, point: { x: number; y: number }): LinePort {
  const top = Math.abs(point.y - box.y);
  const bottom = Math.abs(point.y - (box.y + box.height));
  const west = Math.abs(point.x - box.x);
  const east = Math.abs(point.x - (box.x + box.width));
  const nearest = Math.min(top, bottom, west, east);
  if (nearest === top) return { side: "n", at: point.x };
  if (nearest === bottom) return { side: "s", at: point.x };
  if (nearest === west) return { side: "w", at: point.y };
  return { side: "e", at: point.y };
}

function clampPort(value: number, origin: number, size: number) {
  const inset = Math.min(8, size / 3);
  return clamp(value, origin + inset, origin + size - inset);
}

function fitPort(value: number, origin: number, size: number) {
  const inset = Math.min(8, size / 3);
  if (value < origin + inset || value > origin + size - inset) return null;
  return value;
}

/** One coordinate both symbols can meet on, so a facing pair stays a straight line. The shorter side keeps its center when that center lands on the longer side. */
function sharedAxis(fromCenter: number, fromOrigin: number, fromSize: number, toCenter: number, toOrigin: number, toSize: number) {
  const shorter = fromSize <= toSize ? fromCenter : toCenter;
  const longer = shorter === fromCenter ? toCenter : fromCenter;
  if (fitPort(shorter, fromOrigin, fromSize) != null && fitPort(shorter, toOrigin, toSize) != null) return shorter;
  if (fitPort(longer, fromOrigin, fromSize) != null && fitPort(longer, toOrigin, toSize) != null) return longer;
  const lo = Math.max(fromOrigin, toOrigin);
  const hi = Math.min(fromOrigin + fromSize, toOrigin + toSize);
  if (hi - lo >= 8) return (lo + hi) / 2;
  return null;
}

/** A small step between two facing sides is a missed straight line, not a bend the user asked for. */
function straightenFacing(source: Outline, target: Outline, from: LinePort, to: LinePort, corners?: Point[]) {
  const fromLevel = from.side === "e" || from.side === "w";
  const toLevel = to.side === "e" || to.side === "w";
  if (fromLevel !== toLevel) return null;
  const offset = Math.abs(from.at - to.at);
  if (offset < 0.5 || offset > 12) return null;
  const bends = corners ?? [];
  if (bends.length > 2) return null;
  if (bends.length === 2) {
    const riser = fromLevel ? Math.abs(bends[0].x - bends[1].x) < 0.5 : Math.abs(bends[0].y - bends[1].y) < 0.5;
    const splitJog = fromLevel
      ? Math.abs(bends[0].y - from.at) < 0.5 && Math.abs(bends[1].y - to.at) < 0.5
      : Math.abs(bends[0].x - from.at) < 0.5 && Math.abs(bends[1].x - to.at) < 0.5;
    if (!riser && !splitJog) return null;
  }
  const shared = fromLevel
    ? sharedAxis(from.at, source.y, source.height, to.at, target.y, target.height)
    : sharedAxis(from.at, source.x, source.width, to.at, target.x, target.width);
  if (shared == null) return null;
  const fromPort = { side: from.side, at: shared };
  const toPort = { side: to.side, at: shared };
  return { from: fromPort, to: toPort, points: [portPoint(source, fromPort), portPoint(target, toPort)] };
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function isFlow(value: unknown): value is Flow {
  if (!value || typeof value !== "object") return false;
  const flow = value as Partial<Flow>;
  if (typeof flow.id !== "string") return false;
  if (flow.packaging !== "" && flow.packaging !== "SB" && flow.packaging !== "LV") return false;
  if (TEXT_KEYS.some((key) => typeof flow[key] !== "string")) return false;
  if (BOOL_KEYS.some((key) => typeof flow[key] !== "boolean")) return false;
  return true;
}

const SHARED_NUMBER = /(sequencing|warehouse|kitting):(?:LV|SB|X):/g;

/** Sequencing, a warehouse, and a kit are one symbol per number, whichever packaging uses it. */
export function canonicalizeSequencers(doc: MifaDocument): MifaDocument {
  const rewrite = (id: string) => id.replace(SHARED_NUMBER, "$1:");
  const remap = <T>(record: Record<string, T> | undefined): Record<string, T> | undefined => {
    if (!record) return record;
    const entries = Object.entries(record);
    if (!entries.some(([id]) => rewrite(id) !== id)) return record;
    const next: Record<string, T> = {};
    for (const [id, value] of entries) {
      const key = rewrite(id);
      if (key === id) next[key] = value;
    }
    for (const [id, value] of entries) {
      const key = rewrite(id);
      if (key !== id && !(key in next)) next[key] = value;
    }
    return next;
  };
  const positions = remap(doc.positions) ?? doc.positions;
  const glyphs = remap(doc.glyphs);
  const sizes = remap(doc.sizes);
  const bends = remap(doc.bends);
  const strokes = remap(doc.strokes);
  const icons = remap(doc.icons);
  const poses = remap(doc.poses);
  const faces = remap(doc.faces);
  const locks = remap(doc.locks);
  const fixed = remap(doc.fixed);
  const links = doc.links?.map((link) => {
    const from = rewrite(link.from);
    const to = rewrite(link.to);
    return from === link.from && to === link.to ? link : { ...link, from, to };
  });
  const stack = doc.stack
    ? { back: doc.stack.back.map(rewrite), front: doc.stack.front.map(rewrite) }
    : undefined;
  const groups = doc.groups
    ?.map((group) => {
      const members = [...new Set(group.members.map(rewrite))];
      return members.every((id, index) => id === group.members[index]) ? group : { ...group, members };
    })
    .filter((group) => group.members.length > 1);
  const linksChanged = Boolean(doc.links && links?.some((link, index) => link !== doc.links?.[index]));
  const stackChanged = Boolean(doc.stack && stack && (stack.back.some((id, index) => id !== doc.stack?.back[index]) || stack.front.some((id, index) => id !== doc.stack?.front[index])));
  const groupsChanged = Boolean(doc.groups && groups && (groups.length !== doc.groups.length || groups.some((group, index) => group !== doc.groups?.[index])));
  if (
    positions === doc.positions &&
    glyphs === doc.glyphs &&
    sizes === doc.sizes &&
    bends === doc.bends &&
    strokes === doc.strokes &&
    icons === doc.icons &&
    poses === doc.poses &&
    faces === doc.faces &&
    locks === doc.locks &&
    fixed === doc.fixed &&
    !linksChanged &&
    !stackChanged &&
    !groupsChanged
  ) {
    return doc;
  }
  return {
    ...doc,
    positions,
    ...(glyphs ? { glyphs } : {}),
    ...(sizes ? { sizes } : {}),
    ...(bends ? { bends } : {}),
    ...(strokes ? { strokes } : {}),
    ...(icons ? { icons } : {}),
    ...(poses ? { poses } : {}),
    ...(faces ? { faces } : {}),
    ...(locks ? { locks } : {}),
    ...(fixed ? { fixed } : {}),
    ...(links ? { links } : {}),
    ...(stack ? { stack } : {}),
    ...(groups?.length ? { groups } : { groups: undefined }),
    ...(doc.canvas ? { canvas: doc.canvas } : {}),
  };
}

/** Swap the drawing. The new symbol keeps the box it replaces, plus any mirror, turn, or ink already set on it. */
export function replacedMark(mark: Mark, name: string, artwork: string, size: BoxSize): Mark {
  return {
    id: mark.id,
    name,
    symbol: "rectangle",
    artwork,
    x: mark.x,
    y: mark.y,
    width: mark.width ?? size.width,
    height: mark.height ?? size.height,
    ...(mark.flip ? { flip: true } : {}),
    ...(mark.turn ? { turn: mark.turn } : {}),
    ...(mark.color ? { color: mark.color } : {}),
  };
}

export type ObjectAlign = "left" | "center" | "right" | "top" | "middle" | "bottom";

/** Move boxes so the chosen edge lines up. Sizes stay as they are. */
export function alignBoxes<T extends { x: number; y: number; width: number; height: number }>(boxes: T[], edge: ObjectAlign): T[] {
  if (boxes.length < 2) return boxes;
  const left = Math.min(...boxes.map((box) => box.x));
  const top = Math.min(...boxes.map((box) => box.y));
  const right = Math.max(...boxes.map((box) => box.x + box.width));
  const bottom = Math.max(...boxes.map((box) => box.y + box.height));
  const midX = (left + right) / 2;
  const midY = (top + bottom) / 2;
  return boxes.map((box) => {
    if (edge === "left") return { ...box, x: left };
    if (edge === "right") return { ...box, x: right - box.width };
    if (edge === "center") return { ...box, x: midX - box.width / 2 };
    if (edge === "top") return { ...box, y: top };
    if (edge === "bottom") return { ...box, y: bottom - box.height };
    return { ...box, y: midY - box.height / 2 };
  });
}

export function parseMifaDocument(value: unknown): MifaDocument | null {
  if (!value || typeof value !== "object") return null;
  const doc = value as Partial<MifaDocument>;
  if (!doc.project || typeof doc.project !== "object" || !Array.isArray(doc.flows)) return null;
  const project = doc.project as Partial<ProjectInfo>;
  const keys: (keyof ProjectInfo)[] = ["name", "plant", "shop", "scenario", "rate", "shifts", "perDay", "diversity", "updated"];
  if (keys.some((key) => typeof project[key] !== "string")) return null;
  if (!doc.flows.every(isFlow)) return null;
  const positions: MifaDocument["positions"] = {};
  if (doc.positions && typeof doc.positions === "object") {
    for (const [id, point] of Object.entries(doc.positions)) {
      if (!point || typeof point.x !== "number" || typeof point.y !== "number") continue;
      positions[id] = { x: point.x, y: point.y };
    }
  }
  return canonicalizeSequencers({
    project: { ...emptyProject(), ...project } as ProjectInfo,
    flows: doc.flows.map((flow) => ({ ...flow })),
    positions,
    glyphs: readGlyphs(doc.glyphs),
    marks: readMarks(doc.marks),
    sizes: readSizes(doc.sizes),
    bends: readBends(doc.bends),
    strokes: readStrokes(doc.strokes),
    links: readLinks(doc.links),
    stack: readStack(doc.stack),
    icons: readIcons(doc.icons),
    poses: readPoses(doc.poses),
    ...(readFaces(doc.faces) ? { faces: readFaces(doc.faces) } : {}),
    locks: readLocks(doc.locks),
    fixed: readLocks(doc.fixed),
    ...(readCanvas(doc.canvas) ? { canvas: readCanvas(doc.canvas) } : {}),
    ...(readGroups(doc.groups) ? { groups: readGroups(doc.groups) } : {}),
    ...(readLayoutVariant(doc.layoutVariant) !== undefined ? { layoutVariant: readLayoutVariant(doc.layoutVariant) } : {}),
    ...(doc.generated === true ? { generated: true } : {}),
  });
}

function readLayoutVariant(value: unknown): number | undefined {
  if (typeof value !== "number" || !Number.isFinite(value) || value < 0) return undefined;
  return Math.floor(value) % 6;
}

function readGroups(value: unknown): PieceGroup[] | undefined {
  if (!Array.isArray(value)) return undefined;
  const groups: PieceGroup[] = [];
  for (const item of value) {
    if (!item || typeof item !== "object") continue;
    const record = item as { id?: unknown; members?: unknown };
    const id = typeof record.id === "string" ? record.id : "";
    const members = Array.isArray(record.members) ? [...new Set(record.members.filter((member): member is string => typeof member === "string" && member.length > 0))] : [];
    if (!id || members.length < 2) continue;
    groups.push({ id, members });
  }
  return groups.length ? groups : undefined;
}

function readCanvas(value: unknown): SheetBox | undefined {
  if (!value || typeof value !== "object") return undefined;
  const box = value as Partial<SheetBox>;
  if (typeof box.width !== "number" || typeof box.height !== "number" || box.width < MIN_SHEET_WIDTH || box.height < MIN_SHEET_HEIGHT) return undefined;
  return { x: typeof box.x === "number" ? box.x : 0, y: typeof box.y === "number" ? box.y : 0, width: box.width, height: box.height };
}

function readIcons(value: unknown): MifaDocument["icons"] {
  const icons: NonNullable<MifaDocument["icons"]> = {};
  if (!value || typeof value !== "object") return icons;
  for (const [id, box] of Object.entries(value)) {
    if (!box || typeof box.x !== "number" || typeof box.y !== "number" || typeof box.width !== "number" || typeof box.height !== "number") continue;
    if (box.width <= 0 || box.height <= 0) continue;
    const turn = readTurn(box.turn);
    const color = readPaint(box.color);
    const artwork = typeof box.artwork === "string" && ART_BY_ID[box.artwork] ? box.artwork : undefined;
    icons[id] = { x: box.x, y: box.y, width: box.width, height: box.height, ...(box.flip === true ? { flip: true } : {}), ...(turn ? { turn } : {}), ...(color && color !== "none" && color !== "#202124" ? { color } : {}), ...(artwork ? { artwork } : {}), ...(box.placed === false ? { placed: false } : {}), ...(box.placed === true ? { placed: true } : {}) };
  }
  return icons;
}

function readFaces(value: unknown): MifaDocument["faces"] {
  if (!value || typeof value !== "object") return undefined;
  const faces: Record<string, string> = {};
  for (const [id, artwork] of Object.entries(value)) {
    if (typeof artwork !== "string") continue;
    if (!ART_BY_ID[artwork] && artwork !== "process-production-line-in-batches" && artwork !== "process-production-line-in-sequences") continue;
    faces[id] = artwork;
  }
  return Object.keys(faces).length ? faces : undefined;
}

function readLocks(value: unknown): MifaDocument["locks"] {
  if (!value || typeof value !== "object") return undefined;
  const locks: NonNullable<MifaDocument["locks"]> = {};
  for (const [id, locked] of Object.entries(value)) {
    if (locked === true) locks[id] = true;
  }
  return Object.keys(locks).length ? locks : undefined;
}

function readPoses(value: unknown): MifaDocument["poses"] {
  const poses: NonNullable<MifaDocument["poses"]> = {};
  if (!value || typeof value !== "object") return poses;
  for (const [id, pose] of Object.entries(value as Record<string, { flip?: unknown; turn?: unknown; color?: unknown }>)) {
    const turn = readTurn(pose?.turn);
    const flip = pose?.flip === true;
    const color = readPaint(pose?.color);
    const ink = color && color !== "none" && color !== "#202124" ? color : undefined;
    if (!flip && !turn && !ink) continue;
    poses[id] = { ...(flip ? { flip: true } : {}), ...(turn ? { turn } : {}), ...(ink ? { color: ink } : {}) };
  }
  return poses;
}

function readTurn(value: unknown): QuarterTurn | undefined {
  if (value === 90 || value === 180 || value === 270) return value;
  return undefined;
}

function readStack(value: unknown): StackOrder {
  const empty = { back: [] as string[], front: [] as string[] };
  if (!value || typeof value !== "object") return empty;
  const stack = value as Partial<StackOrder>;
  const ids = (list: unknown) => (Array.isArray(list) ? list.filter((id): id is string => typeof id === "string" && id.length > 0) : []);
  return { back: ids(stack.back), front: ids(stack.front) };
}

function readStrokes(value: unknown): Record<string, StrokeStyle> {
  const strokes: Record<string, StrokeStyle> = {};
  if (!value || typeof value !== "object") return strokes;
  for (const [id, style] of Object.entries(value as Record<string, Partial<StrokeStyle>>)) {
    if (typeof style?.color !== "string" || typeof style.dash !== "string") continue;
    const arrow = style.arrow === "end" || style.arrow === "start" || style.arrow === "both" || style.arrow === "none" ? style.arrow : undefined;
    strokes[id] = { color: style.color, dash: style.dash, ...(arrow ? { arrow } : {}) };
  }
  return strokes;
}

function readLinks(value: unknown): DrawnLink[] {
  if (!Array.isArray(value)) return [];
  const kinds = new Set<string>(FLOW_KINDS.map((item) => item.id));
  const links: DrawnLink[] = [];
  for (const item of value) {
    if (!item || typeof item !== "object") continue;
    const link = item as Partial<DrawnLink>;
    if (typeof link.id !== "string" || typeof link.from !== "string" || typeof link.to !== "string") continue;
    if (typeof link.kind !== "string" || !kinds.has(link.kind)) continue;
    links.push({ id: link.id, from: link.from, to: link.to, kind: link.kind as FlowKind, label: typeof link.label === "string" ? link.label : "" });
  }
  return links;
}

function readBends(value: unknown): Record<string, LineBend> {
  const bends: Record<string, LineBend> = {};
  if (!value || typeof value !== "object") return bends;
  for (const [id, point] of Object.entries(value as Record<string, Partial<LineBend>>)) {
    if (typeof point?.x !== "number" || typeof point.y !== "number") continue;
    const corners = Array.isArray(point.corners)
      ? point.corners.filter((corner) => corner && typeof corner.x === "number" && typeof corner.y === "number").map((corner) => ({ x: corner.x, y: corner.y }))
      : [];
    const bend: LineBend = { x: point.x, y: point.y };
    const from = readPort(point.from);
    const to = readPort(point.to);
    if (from) bend.from = from;
    if (to) bend.to = to;
    if (corners.length) bend.corners = corners;
    if (point.shaped === true) bend.shaped = true;
    bends[id] = bend;
  }
  return bends;
}

function readPort(value: unknown): LinePort | undefined {
  if (!value || typeof value !== "object") return undefined;
  const port = value as Partial<LinePort>;
  if (port.side !== "n" && port.side !== "e" && port.side !== "s" && port.side !== "w") return undefined;
  if (typeof port.at !== "number") return undefined;
  return { side: port.side, at: port.at };
}

function readRuns(value: unknown): TextRun[] | undefined {
  if (!Array.isArray(value)) return undefined;
  const runs: TextRun[] = [];
  for (const item of value) {
    if (!item || typeof item !== "object") continue;
    const run = item as Partial<TextRun>;
    if (typeof run.text !== "string" || !run.text) continue;
    const color = readPaint(run.color);
    runs.push({
      text: run.text,
      ...(run.bold === true ? { bold: true } : run.bold === false ? { bold: false } : {}),
      ...(color && color !== "none" ? { color } : {}),
      ...(typeof run.font === "number" && run.font > 0 ? { font: clampFont(run.font) } : {}),
    });
  }
  return runs.length ? runs : undefined;
}

function readPaint(value: unknown): string | undefined {
  if (value === "none") return "none";
  if (typeof value === "string" && /^#[0-9a-fA-F]{6}$/.test(value)) return value.toLowerCase();
  return undefined;
}

function readRadius(value: unknown, width?: number, height?: number): number | undefined {
  if (typeof value !== "number" || !Number.isFinite(value) || value <= 0) return undefined;
  const cap = width && height ? Math.min(width, height) / 2 : value;
  return Math.min(value, cap);
}

function readMarks(value: unknown): Mark[] {
  if (!Array.isArray(value)) return [];
  const ids = new Set<string>(SYMBOLS.map((item) => item.id));
  const marks: Mark[] = [];
  for (const item of value) {
    if (!item || typeof item !== "object") continue;
    const mark = item as Partial<Mark>;
    if (typeof mark.id !== "string" || typeof mark.name !== "string") continue;
    if (typeof mark.symbol !== "string" || !ids.has(mark.symbol)) continue;
    if (typeof mark.x !== "number" || typeof mark.y !== "number") continue;
    const width = typeof mark.width === "number" && mark.width > 0 ? mark.width : undefined;
    const height = typeof mark.height === "number" && mark.height > 0 ? mark.height : undefined;
    const shape = mark.shape === "text" || mark.shape === "rectangle" || mark.shape === "ellipse" || mark.shape === "line" ? mark.shape : undefined;
    const artwork = typeof mark.artwork === "string" && ART_BY_ID[mark.artwork] ? mark.artwork : undefined;
    const turn = readTurn(mark.turn);
    const align = mark.align === "left" || mark.align === "right" ? mark.align : undefined;
    const color = readPaint(mark.color);
    const fill = readPaint(mark.fill);
    const border = readPaint(mark.border);
    const weight = typeof mark.weight === "number" && mark.weight >= 0 && mark.weight <= 8 ? mark.weight : undefined;
    const radius = readRadius(mark.radius, width, height);
    const runs = readRuns(mark.runs);
    const leading = typeof mark.leading === "number" && Number.isFinite(mark.leading) ? clampLeading(mark.leading) : undefined;
    const tracking = typeof mark.tracking === "number" && Number.isFinite(mark.tracking) ? clampTracking(mark.tracking) : undefined;
    const face = mark.face === "serif" || mark.face === "mono" ? mark.face : undefined;
    const dash = mark.dash === "7 4" || mark.dash === "5 4" || mark.dash === "2 3" ? mark.dash : undefined;
    const arrow = mark.arrow === "end" || mark.arrow === "start" || mark.arrow === "both" ? mark.arrow : undefined;
    marks.push({
      id: mark.id,
      name: mark.name,
      symbol: mark.symbol as SymbolId,
      x: mark.x,
      y: mark.y,
      width,
      height,
      shape,
      ...(artwork ? { artwork } : {}),
      ...(mark.flip === true ? { flip: true } : {}),
      ...(turn ? { turn } : {}),
      ...(color && color !== "none" ? { color } : {}),
      ...(align ? { align } : {}),
      ...(mark.bold === true ? { bold: true } : {}),
      ...(typeof mark.font === "number" && mark.font > 0 ? { font: clampFont(mark.font) } : {}),
      ...(leading !== undefined && leading !== 1.25 ? { leading } : {}),
      ...(tracking ? { tracking } : {}),
      ...(face ? { face } : {}),
      ...(runs ? { runs } : {}),
      ...(fill ? { fill } : {}),
      ...(border && border !== "none" ? { border } : {}),
      ...(weight !== undefined && weight !== 1 ? { weight } : {}),
      ...(radius ? { radius } : {}),
      ...(dash ? { dash } : {}),
      ...(arrow ? { arrow } : {}),
    });
  }
  return marks;
}

function readSizes(value: unknown): Record<string, BoxSize> {
  const sizes: Record<string, BoxSize> = {};
  if (!value || typeof value !== "object") return sizes;
  for (const [id, box] of Object.entries(value as Record<string, Partial<BoxSize>>)) {
    if (typeof box?.width !== "number" || typeof box.height !== "number" || box.width <= 0 || box.height <= 0) continue;
    sizes[id] = { width: box.width, height: box.height };
  }
  return sizes;
}

function boxSize(doc: MifaDocument, id: string, symbol: SymbolId): BoxSize {
  const saved = doc.sizes?.[id];
  const base = SYMBOL_SIZE[symbol];
  return { width: saved?.width ?? base.width, height: saved?.height ?? base.height };
}

function readGlyphs(value: unknown): Record<string, SymbolId> {
  const glyphs: Record<string, SymbolId> = {};
  if (!value || typeof value !== "object") return glyphs;
  const ids = new Set<string>(SYMBOLS.map((item) => item.id));
  for (const [id, symbol] of Object.entries(value)) {
    if (typeof symbol === "string" && ids.has(symbol)) glyphs[id] = symbol as SymbolId;
  }
  return glyphs;
}
