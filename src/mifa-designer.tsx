import mifaLogo from "./assets/mifa-logo.png";
import { ArchivePanel } from "./archive-panel";
import { ARCHIVE_KEY, addFolder, addMifa, createArchive, findArchiveFolder, folderTrail, moveFolder, moveMifa, openDocument, parseArchive, remember, removeFolder, removeMifa, renameFolder, restoreVersion, saveVersion, visitFolders, type Archive, type MifaVersion } from "./archive";
import { adoptPublished, applyShippedUpdates, publishedLibrary, readShippedRevisions, SHIPPED_KEY } from "./published-library";
import { linePattern, ProductionLineArt, productionLineBox, SymbolShape, VectorArt } from "./symbol-shape";
import { Button, Input, Tip } from "./ui";
import { cn } from "./cn";
import { STAMPS, connectSymbols, matchPlacedSize, omitSymbols, placeSymbol, retargetNode, type StampId } from "./canvas";
import {
  arrange,
  arrowOnScreen,
  arrowSeat,
  arrowTowardScreen,
  addLineCorner,
  bendFromCorner,
  bendFromMove,
  dragLineCorner,
  slideLineEnd,
  removeLineCorner,
  shiftLine,
  bindFlowLine,
  bindFlowSymbol,
  bindTarget,
  blankFlow,
  buildSheet,
  canonicalizeSequencers,
  cornerArrowHeads,
  movePlaced,
  lockToCenter,
  unlockNodes,
  arrivalFans,
  edgeRoute,
  divideTrunks,
  keepOffSymbols,
  channelBias,
  flowInk,
  packInk,
  routeBetweenSides,
  routeToward,
  fieldForConnection,
  fieldForNode,
  seatLineIcon,
  strokeAround,
  mergeMiddleRuns,
  pathSkipping,
  visibleSegments,
  emptyDocument,
  exampleDocument,
  paintLayers,
  parseMifaDocument,
  createId,
  boxForPercent,
  clampFont,
  clampLeading,
  clampTracking,
  textFamily,
  mergeRuns,
  placeTextFrame,
  rangeBold,
  runsText,
  scaleTextRange,
  styleTextRange,
  textFrameSize,
  textRuns,
  nextQuarter,
  flowStory,
  previewVisible,
  marqueeHits,
  groupPieces,
  ungroupPieces,
  pieceGroup,
  containerOf,
  orderedIds,
  setLayerLock,
  everyFlowHidden,
  previewPath,
  quarterBox,
  resizeSheet,
  resizeBox,
  resizeMembers,
  pasteOrigin,
  pasteShift,
  replacedMark,
  alignBoxes,
  nudgeLine,
  unionBox,
  scaledBox,
  scaledSymbol,
  symbolPercent,
  snap,
  lineMarkBox,
  straightMove,
  SYMBOL_SIZE,
  type ArrowEnds,
  type ObjectAlign,
  type Flow,
  type FlowKind,
  type LineBend,
  type Mark,
  type MifaDocument,
  type ProjectInfo,
  type QuarterTurn,
  type Sheet,
  type SheetBox,
  type SheetEdge,
  type SheetNode,
  type Side,
  type TextAlign,
  type TextFace,
  type TextRun,
} from "./document";
import { downloadWorkbook, FLOW_COLUMNS, FLOW_GROUPS, readWorkbook, regenerateLayout } from "./excel";
import { openSharedLocation, publishShortLink, readShareFile, shareFileText, shareParams } from "./share";
import { TEAM, loadTeamLibrary, saveTeamLibrary } from "./team-library";
import type { LibraryItem } from "./library";
import { ART_BY_ID, SYMBOL_ART, artBounds, artBox, artFacesRight, iconArtBox, loadedTransport, transportArtwork, type SymbolArt } from "./symbol-art";
import { familyDrawings, iconDrawing, libraryDrawings, symbolFamily, type LibraryDrawing } from "./symbol-variations";
import { AlignHorizontalJustifyCenter, AlignHorizontalJustifyEnd, AlignHorizontalJustifyStart, AlignVerticalJustifyCenter, AlignVerticalJustifyEnd, AlignVerticalJustifyStart, ChevronDown, ChevronLeft, ChevronRight, Circle, Download, Eye, EyeOff, FlipVertical2, Hand, Link2, Lock, LockOpen, Minus, MousePointer2, PanelBottom, PanelLeft, Pencil, PenLine, Plus, Redo2, RotateCcw, RotateCw, Save, Settings, Shapes, Share2, Square, Trash2, Type, Undo2, Upload, User, X } from "lucide-react";
import { useEffect, useLayoutEffect, useMemo, useRef, useState, type DragEvent as ReactDragEvent, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";
import { createPortal } from "react-dom";

const STORAGE_KEY = "mifa.canvas.v2";

type LibraryMark = { kind: "library"; archive: Archive };
type HistoryStep = MifaDocument | LibraryMark;
type History = { past: HistoryStep[]; present: MifaDocument; future: HistoryStep[] };

function isLibrary(step: HistoryStep): step is LibraryMark {
  return "kind" in step && step.kind === "library";
}
type Mode = "design" | "preview";
type Tool = "hand" | "select" | "add" | "connect" | "text" | "rectangle" | "ellipse" | "line";

/** Letter keys shared by Figma, Illustrator, and Miro. Space still pans for a moment from any tool. */
const TOOL_KEY: Record<string, Tool> = { v: "select", h: "hand", t: "text", r: "rectangle", o: "ellipse", l: "line" };
type Box = { x: number; y: number; width: number; height: number };
type View = { zoom: number; pan: { x: number; y: number } };

const FLOW_STROKE: Record<FlowKind, { stroke: string; dash?: string }> = {
  material: { stroke: "#202124" },
  information: { stroke: "#1b4f9c", dash: "5 4" },
  empty: { stroke: "#202124" },
};

const LINE_DASHES = [
  { id: "solid", label: "Solid", dash: "" },
  { id: "dashed", label: "Dashed", dash: "7 4" },
  { id: "dotted", label: "Dotted", dash: "5 4" },
  { id: "fine", label: "Fine dots", dash: "2 3" },
] as const;

const LINE_COLORS = [
  { id: "black", label: "Black", color: "#202124" },
  { id: "blue", label: "Blue", color: "#1b4f9c" },
  { id: "gray", label: "Gray", color: "#5f6368" },
  { id: "red", label: "Red", color: "#c5221f" },
  { id: "green", label: "Green", color: "#00ff00" },
  { id: "symbol-blue", label: "Symbol blue", color: "#00b0f0" },
  { id: "orange", label: "Orange", color: "#e37400" },
] as const;

const BOOL_KEYS = new Set<keyof Flow>(["direct", "unloadingBuffer", "kitting", "sequencing"]);

function commitHistory(history: History, next: MifaDocument): History {
  return { past: [...history.past, history.present].slice(-50), present: next, future: [] };
}

function clampZoom(value: number) {
  return Math.min(2.5, Math.max(0.3, value));
}

function measureGlyphs(text: string, font: number, bold: boolean, look?: { leading?: number; tracking?: number; face?: TextFace }) {
  const leading = look?.leading ?? 1.25;
  const tracking = look?.tracking ?? 0;
  if (typeof document === "undefined") return { width: Math.max(8, text.length * font * 0.6 + text.length * tracking), height: font * leading };
  const probe = document.createElement("span");
  probe.textContent = text.length ? text : " ";
  probe.style.position = "absolute";
  probe.style.left = "-9999px";
  probe.style.top = "0";
  probe.style.whiteSpace = "pre";
  probe.style.fontWeight = bold ? "700" : "400";
  probe.style.fontSize = `${font}px`;
  probe.style.lineHeight = String(leading);
  probe.style.letterSpacing = `${tracking}px`;
  probe.style.fontFamily = textFamily(look?.face);
  document.body.appendChild(probe);
  const box = probe.getBoundingClientRect();
  probe.remove();
  return { width: box.width, height: box.height };
}

function measureText(mark: Mark) {
  const look = { leading: mark.leading, tracking: mark.tracking, face: mark.face };
  return (text: string, font: number, bold: boolean) => measureGlyphs(text, font, bold, look);
}

function packText(mark: Mark, runs: TextRun[]): Mark {
  const merged = mergeRuns(runs);
  const name = runsText(merged);
  const next: Mark = { ...mark, name };
  const first = merged[0];
  const uniform = merged.length > 0 && merged.every((run) => run.bold === first?.bold && (run.color ?? "") === (first?.color ?? "") && (run.font ?? 0) === (first?.font ?? 0));
  if (uniform) {
    delete next.runs;
    if (first?.bold === true) next.bold = true;
    else if (first?.bold === false) delete next.bold;
    if (first?.color) next.color = first.color;
    if (first?.font) {
      if (first.font === 14) delete next.font;
      else next.font = first.font;
    }
  } else {
    next.runs = merged;
  }
  return next;
}

function fittedTextMark(mark: Mark, handle = "") {
  const packed = packText(mark, textRuns(mark));
  const size = textFrameSize(textRuns(packed), packed.font ?? 14, measureText(packed));
  const origin = { x: mark.x, y: mark.y, width: mark.width ?? size.width, height: mark.height ?? size.height };
  return { ...packed, ...placeTextFrame(origin, size, mark.align, handle) };
}

function scaledTextMark(mark: Mark, factor: number, slot: { x: number; y: number; width: number; height: number }) {
  const font = clampFont((mark.font ?? 14) * factor);
  const runs = textRuns(mark).map((run) => ({ ...run, font: clampFont((run.font ?? mark.font ?? 14) * factor) }));
  const drafted = packText({ ...mark, font }, runs);
  const size = textFrameSize(textRuns(drafted), drafted.font ?? 14, measureText(drafted));
  return {
    ...drafted,
    x: Math.round(slot.x + (slot.width - size.width) / 2),
    y: Math.round(slot.y + (slot.height - size.height) / 2),
    width: size.width,
    height: size.height,
  };
}

function readSidebarLayout() {
  const fallback = { open: false, width: 260, folders: 280, data: 300, dataOpen: false };
  try {
    const saved = window.localStorage.getItem("mifa.sidebar.v2");
    const raw = JSON.parse(saved || window.localStorage.getItem("mifa.sidebar.v1") || "null") as { open?: boolean; width?: number; folders?: number; data?: number; dataOpen?: boolean } | null;
    const width = Number(raw?.width);
    const folders = Number(raw?.folders);
    const data = Number(raw?.data);
    return {
      open: saved ? raw?.open === true : fallback.open,
      dataOpen: saved ? raw?.dataOpen === true : fallback.dataOpen,
      width: Number.isFinite(width) ? Math.min(520, Math.max(200, width)) : fallback.width,
      folders: Number.isFinite(folders) ? Math.min(720, Math.max(120, folders)) : fallback.folders,
      data: Number.isFinite(data) ? Math.min(720, Math.max(160, data)) : fallback.data,
    };
  } catch {
    return fallback;
  }
}

function savedSheet(archive: Archive, mifaId: string): MifaDocument | null {
  let saved: MifaDocument | null = null;
  visitFolders(archive.folders, (folder) => {
    const mifa = folder.mifas.find((item) => item.id === mifaId);
    if (mifa) saved = mifa.versions[0]?.document ?? null;
  });
  return saved;
}

function savedVersions(archive: Archive, mifaId: string): MifaVersion[] {
  let versions: MifaVersion[] = [];
  visitFolders(archive.folders, (folder) => {
    const mifa = folder.mifas.find((item) => item.id === mifaId);
    if (mifa) versions = mifa.versions;
  });
  return versions;
}

function formatVersionDay(iso: string) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  return `${day}/${month}/${date.getFullYear()}`;
}

function formatVersionWhen(iso: string) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  const time = date.toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" });
  return `${formatVersionDay(iso)}, ${time}`;
}

export function MifaDesigner() {
  const [ready, setReady] = useState(false);
  const [history, setHistory] = useState<History>({ past: [], present: exampleDocument(), future: [] });
  const historyRef = useRef(history);
  historyRef.current = history;
  const cleanSheet = useRef<{ id: string; json: string }>({ id: "", json: "" });
  const [archive, setArchive] = useState<Archive>(() => publishedLibrary());
  const archiveRef = useRef(archive);
  const sidebarLayout = readSidebarLayout();
  const [archiveOpen, setArchiveOpen] = useState(sidebarLayout.open);
  const [sidebarWidth, setSidebarWidth] = useState(sidebarLayout.width);
  const [foldersHeight, setFoldersHeight] = useState(sidebarLayout.folders);
  const [browseFolderId, setBrowseFolderId] = useState<string | null>(null);
  const [mode, setMode] = useState<Mode>("design");
  const [tool, setTool] = useState<Tool>("select");
  const [stamp, setStamp] = useState<StampId>("supplier");
  const [armed, setArmed] = useState<LibraryItem | null>(null);
  const [linkKind, setLinkKind] = useState<FlowKind>("material");
  const [linkFrom, setLinkFrom] = useState<{ id: string; side?: Side; at?: { x: number; y: number } } | null>(null);
  const [portHover, setPortHover] = useState<string | null>(null);
  const [binding, setBinding] = useState<{ flowId: string; column: keyof Flow } | null>(null);
  const [menu, setMenu] = useState<{ x: number; y: number; at: { x: number; y: number }; id: string | null; edgeId: string | null; corner: number | null } | null>(null);
  const [dropAt, setDropAt] = useState<{ x: number; y: number } | null>(null);
  const [selectedFlowId, setSelectedFlowId] = useState<string | null>(null);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [editingTextId, setEditingTextId] = useState<string | null>(null);
  const [textRevision, setTextRevision] = useState(0);
  const textRange = useRef<{ id: string; start: number; end: number } | null>(null);
  const [group, setGroup] = useState<string[]>([]);
  const [marquee, setMarquee] = useState<{ x: number; y: number; width: number; height: number } | null>(null);
  const [lineDraft, setLineDraft] = useState<{ x: number; y: number; width: number; height: number; flip?: true } | null>(null);
  const [selectedEdgeId, setSelectedEdgeId] = useState<string | null>(null);
  const [canPaste, setCanPaste] = useState(false);
  const [hover, setHover] = useState<{ id: string; label: string; flowIds: string[] } | null>(null);
  const [pinned, setPinned] = useState<{ id: string; label: string; flowIds: string[] } | null>(null);
  const pinnedRef = useRef(pinned);
  pinnedRef.current = pinned;
  const [dataOpen, setDataOpen] = useState(sidebarLayout.dataOpen);
  const [dataHeight, setDataHeight] = useState(sidebarLayout.data);
  const [shareOpen, setShareOpen] = useState(false);
  const [versionsOpen, setVersionsOpen] = useState(false);
  const [namingSheet, setNamingSheet] = useState(false);
  const [sidebarReveal, setSidebarReveal] = useState(0);
  const nameBeforeRename = useRef("");
  const [accountOpen, setAccountOpen] = useState(false);
  const [shareLock, setShareLock] = useState(false);
  const [libraryOpen, setLibraryOpen] = useState(false);
  const [replaceIds, setReplaceIds] = useState<string[]>([]);
  const [layerFolded, setLayerFolded] = useState<Record<string, boolean>>({});
  const [hidden, setHidden] = useState<Record<string, true>>({});
  const [view, setView] = useState<View>({ zoom: 1, pan: { x: 32, y: 16 } });
  const formatBarRef = useRef<HTMLDivElement>(null);
  const sidebarRef = useRef<HTMLDivElement>(null);
  const formatBarHeight = useRef(0);
  useLayoutEffect(() => {
    const height = formatBarRef.current?.offsetHeight ?? 0;
    const delta = height - formatBarHeight.current;
    formatBarHeight.current = height;
    if (!delta) return;
    setView((current) => ({ ...current, pan: { x: current.pan.x, y: current.pan.y - delta } }));
  });
  const [notice, setNotice] = useState("");
  const [repeatLink, setRepeatLink] = useState<{ fromId: string; toId: string; fromSide?: Side; toSide?: Side; at?: { x: number; y: number }; fromAt?: { x: number; y: number }; message: string } | null>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const shareRef = useRef<HTMLDivElement>(null);
  const versionsRef = useRef<HTMLDivElement>(null);
  const sharingRef = useRef(false);
  const sharedRef = useRef(false);
  const libraryRevisionRef = useRef(0);
  const teamSavedRef = useRef("");
  const teamTimer = useRef<number | null>(null);
  const teamSaving = useRef(false);
  const teamQueued = useRef<Archive | null>(null);
  const viewRef = useRef(view);
  const spaceRef = useRef(false);
  const panDrag = useRef<{ x: number; y: number; panX: number; panY: number; fromSheet?: boolean; moved?: boolean } | null>(null);
  const canvasRef = useRef<{ edge: string; x: number; y: number; origin: MifaDocument; moved: boolean } | null>(null);
  const pageRef = useRef<Sheet>({ nodes: [], edges: [], x: 0, y: 0, width: 2800, height: 1800 });
  const resizeRef = useRef<{
    id: string;
    handle: string;
    x: number;
    y: number;
    box: { x: number; y: number; width: number; height: number };
    origin: MifaDocument;
    moved: boolean;
    circle: boolean;
    ratio?: number;
    minWidth: number;
    minHeight: number;
    members?: Record<string, { x: number; y: number; width: number; height: number }>;
    text?: { font: number; runs?: TextRun[] };
  } | null>(null);
  const nudgeRef = useRef<{
    origin: MifaDocument;
    starts: Record<string, { x: number; y: number; width: number; height: number }>;
    iconStarts: Record<string, { x: number; y: number; width: number; height: number; flip?: boolean; turn?: QuarterTurn; placed?: boolean }>;
    dx: number;
    dy: number;
    moved: boolean;
    timer: number;
  } | null>(null);
  const lineNudgeRef = useRef<{
    id: string;
    origin: MifaDocument;
    points: { x: number; y: number }[];
    from: SheetNode;
    to: SheetNode;
    dx: number;
    dy: number;
    moved: boolean;
    timer: number;
  } | null>(null);
  const arrowsDown = useRef(new Set<string>());
  const dragRef = useRef<{
    id: string;
    offsetX: number;
    offsetY: number;
    origin: MifaDocument;
    moved: boolean;
    /** The pointer has travelled far enough that the gesture is a drag, not a click. */
    dragging: boolean;
    clientX: number;
    clientY: number;
    sheetX: number;
    sheetY: number;
    width: number;
    height: number;
    starts?: Record<string, { x: number; y: number; width: number; height: number }>;
    iconStarts?: Record<string, { x: number; y: number; width: number; height: number; flip?: boolean; turn?: QuarterTurn; placed?: boolean }>;
  } | null>(null);
  const marqueeRef = useRef<{ x: number; y: number; moved: boolean; box: { x: number; y: number; width: number; height: number }; base: string[]; clickId: string | null } | null>(null);
  const fixedRef = useRef<Record<string, true> | undefined>(undefined);
  const boxesRef = useRef<{ id: string; x: number; y: number; width: number; height: number }[]>([]);
  const concealedRef = useRef<Set<string>>(new Set());
  const bendRef = useRef<{ id: string; index: number; origin: MifaDocument; moved: boolean; x: number; y: number } | null>(null);
  const textOrigin = useRef<MifaDocument | null>(null);
  const tableCellRef = useRef<HTMLTableCellElement | null>(null);
  viewRef.current = view;
  archiveRef.current = archive;

  const doc = useMemo(() => canonicalizeSequencers(history.present), [history.present]);
  fixedRef.current = doc.fixed;
  const sheet = useMemo(() => buildSheet(doc), [doc]);
  pageRef.current = sheet;
  const marks = doc.marks ?? [];
  const drawnEdges: SheetEdge[] = (doc.links ?? []).map((link) => ({ id: link.id, from: link.from, to: link.to, kind: link.kind, label: link.label, flowIds: [] }));
  const layers = paintLayers([...sheet.nodes.map((node) => node.id), ...marks.map((mark) => mark.id)], doc.stack);
  const visibleEdges = [...sheet.edges, ...drawnEdges];
  const lanes = laneMap(visibleEdges);
  const fans = arrivalFans(
    visibleEdges.flatMap((edge) => {
      const from = nodeBox(edge.from);
      const to = nodeBox(edge.to);
      if (!from || !to) return [];
      return [{ id: edge.id, from, to, bend: doc.bends?.[edge.id], lane: lanes.get(edge.id) ?? 0 }];
    }),
    sheet,
  );
  const divided = new Map(
    [...divideTrunks(
      visibleEdges.flatMap((edge) => {
        const bend = doc.bends?.[edge.id];
        if (bend && (bend.shaped || bend.from || bend.to || bend.corners?.length || Math.abs(bend.x) > 0.5 || Math.abs(bend.y) > 0.5)) return [];
        const from = nodeBox(edge.from);
        const to = nodeBox(edge.to);
        if (!from || !to) return [];
        const avoid = sheet.nodes.filter((node) => node.id !== from.id && node.id !== to.id && node.kind !== "line");
        return [{ id: edge.id, pack: edge.pack, from, to, points: edgeRoute(from, to, bend, lanes.get(edge.id) ?? 0, sheet, fans.get(edge.id) ?? 0, avoid).points }];
      }),
    )].map(([id, points]) => {
      const edge = visibleEdges.find((item) => item.id === id);
      const from = edge ? nodeBox(edge.from) : null;
      const to = edge ? nodeBox(edge.to) : null;
      if (!from || !to) return [id, points] as const;
      const avoid = sheet.nodes.filter((node) => node.id !== from.id && node.id !== to.id && node.kind !== "line");
      return [id, keepOffSymbols(points, avoid, from, to, channelBias(id))] as const;
    }),
  );
  const lineIcons = iconsOnLines(doc, visibleEdges, nodeBox, lanes, fans, sheet, sheet.nodes, divided);
  function shownRoute(edgeId: string, from: SheetNode, to: SheetNode) {
    const avoid = sheet.nodes.filter((node) => node.id !== from.id && node.id !== to.id && node.kind !== "line");
    const route = edgeRoute(from, to, doc.bends?.[edgeId], lanes.get(edgeId) ?? 0, sheet, fans.get(edgeId) ?? 0, avoid);
    const points = divided.get(edgeId);
    if (!points) return route;
    const mid = points[Math.floor(points.length / 2)] ?? points[0];
    return { ...route, points, path: points.map((point, index) => `${index === 0 ? "M" : "L"} ${point.x} ${point.y}`).join(" "), corners: points.slice(1, -1), label: mid, handle: mid };
  }
  boxesRef.current = [
    ...sheet.nodes.map((node) => ({ id: node.id, x: node.x, y: node.y, width: node.width, height: node.height })),
    ...marks.map((mark) => ({
      id: mark.id,
      x: mark.x,
      y: mark.y,
      width: mark.width ?? SYMBOL_SIZE[mark.symbol].width,
      height: mark.height ?? SYMBOL_SIZE[mark.symbol].height,
    })),
    ...lineIcons.map((icon) => ({ id: icon.id, x: icon.x, y: icon.y, width: icon.width, height: icon.height })),
  ];
  const layerSections = buildLayerSections(
    doc.flows,
    sheet.nodes,
    marks,
    lineIcons.map((icon) => ({ id: icon.id, edgeId: icon.edgeId, name: icon.art.name })),
    visibleEdges,
    boxesRef.current,
    [...layers.back, ...layers.front, ...lineIcons.map((icon) => icon.id)],
  );
  const groupedBoxes = group.length > 1 ? boxesRef.current.filter((box) => group.includes(box.id)) : [];
  const groupOutline = groupedBoxes.length > 1 ? unionBox(groupedBoxes) : null;
  const groupStretchOnly = groupedBoxes.length > 1 && groupedBoxes.every((box) => {
    const node = sheet.nodes.find((item) => item.id === box.id);
    const mark = marks.find((item) => item.id === box.id);
    return node?.symbol === "production" || mark?.symbol === "production" || linePattern(mark?.artwork);
  });
  const selectedEdge = visibleEdges.find((edge) => edge.id === selectedEdgeId) ?? null;
  const tableFocus = focusInTable(sheet, lineIcons, selectedNodeId, selectedEdgeId, selectedFlowId);
  tableCellRef.current = null;
  const sheetWidth = sheet.width;
  const sheetHeight = sheet.height;
  const previewFocus = mode === "preview" ? pinned ?? hover : null;
  const drawnInk = Object.fromEntries(drawnEdges.map((edge) => [edge.id, doc.strokes?.[edge.id]?.color ?? FLOW_STROKE[edge.kind].stroke]));
  const activePath = previewFocus ? previewPath(sheet, previewFocus.id, drawnEdges, drawnInk) : null;
  const linkedIds = new Set((doc.links ?? []).flatMap((link) => [link.from, link.to]));

  useEffect(() => {
    let legacy: MifaDocument | null = null;
    try {
      legacy = parseMifaDocument(JSON.parse(window.localStorage.getItem(STORAGE_KEY) || "null"));
    } catch {
      /* keep the example */
    }
    let stored: Archive | null = null;
    try {
      stored = parseArchive(JSON.parse(window.localStorage.getItem(ARCHIVE_KEY) || "null"));
    } catch {
      /* start a library from the sheet that is already saved */
    }
    const shortLink = shareParams(window.location.href);
    const sharedPromise = openSharedLocation(window.location.href, import.meta.env.BASE_URL);
    let next = stored ? adoptPublished(stored) : legacy ? adoptPublished(createArchive(legacy)) : publishedLibrary();
    try {
      const refreshed = applyShippedUpdates(next, readShippedRevisions(window.localStorage.getItem(SHIPPED_KEY)));
      next = refreshed.archive;
      // Save the sheet before the revision. In development this effect runs twice,
      // and the second pass has to read the updated library rather than the old one.
      window.localStorage.setItem(ARCHIVE_KEY, JSON.stringify(next));
      window.localStorage.setItem(SHIPPED_KEY, JSON.stringify(refreshed.seen));
    } catch {
      /* keep the library that is already open */
    }
    if (!TEAM) {
      archiveRef.current = next;
      setArchive(next);
      setBrowseFolderId(next.openFolderId);
    }
    let cancel = false;
    void (async () => {
      let archive = next;
      if (TEAM && !shortLink) {
        try {
          const remote = await loadTeamLibrary();
          if (cancel) return;
          if (remote) {
            archive = remote.archive;
            libraryRevisionRef.current = remote.revision;
            teamSavedRef.current = JSON.stringify(archive);
          } else {
            const saved = await saveTeamLibrary(0, archive);
            if (cancel) return;
            if (saved.ok) {
              libraryRevisionRef.current = saved.revision;
              teamSavedRef.current = JSON.stringify(archive);
            } else {
              archive = saved.library.archive;
              libraryRevisionRef.current = saved.library.revision;
              teamSavedRef.current = JSON.stringify(archive);
            }
          }
        } catch {
          if (!cancel) setNotice("Could not open the library on the server.");
        }
      }
      if (cancel) return;
      if (TEAM) {
        archiveRef.current = archive;
        setArchive(archive);
        setBrowseFolderId(archive.openFolderId);
      }
      try {
        const shared = await sharedPromise;
        if (cancel) return;
        sharedRef.current = Boolean(shared);
        setHistory({ past: [], present: shared?.doc ?? openDocument(archive), future: [] });
        if (shared) {
          setMode(shared.mode === "edit" ? "design" : "preview");
          setShareLock(shared.mode === "preview");
        } else if (shortLink) setNotice("That link did not open a sheet.");
        setReady(true);
      } catch {
        if (cancel) return;
        setHistory({ past: [], present: openDocument(archive), future: [] });
        setReady(true);
      }
    })();
    return () => {
      cancel = true;
    };
  }, []);

  useEffect(() => {
    const cell = tableCellRef.current;
    const scroller = cell?.closest("[data-sheet-data]");
    if (!cell || !(scroller instanceof HTMLElement)) return;
    const cellBox = cell.getBoundingClientRect();
    const frame = scroller.getBoundingClientRect();
    if (cellBox.top < frame.top) scroller.scrollTop -= frame.top - cellBox.top;
    else if (cellBox.bottom > frame.bottom) scroller.scrollTop += cellBox.bottom - frame.bottom;
    if (cellBox.left < frame.left) scroller.scrollLeft -= frame.left - cellBox.left;
    else if (cellBox.right > frame.right) scroller.scrollLeft += cellBox.right - frame.right;
  }, [selectedNodeId, selectedEdgeId, selectedFlowId]);

  useEffect(() => {
    if (!ready || sharedRef.current) return;
    const next = remember(archiveRef.current, doc);
    archiveRef.current = next;
    setArchive(next);
    window.localStorage.setItem(ARCHIVE_KEY, JSON.stringify(next));
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(doc));
    scheduleTeamSave(next);
  }, [doc, ready]);

  function commit(recipe: (current: MifaDocument) => MifaDocument) {
    setHistory((current) => {
      const base = canonicalizeSequencers(current.present);
      return commitHistory(current, canonicalizeSequencers(recipe(base)));
    });
  }

  function resetSelection() {
    setSelectedFlowId(null);
    setSelectedNodeId(null);
    setGroup([]);
    setLinkFrom(null);
    setBinding(null);
    setHover(null);
    setSelectedEdgeId(null);
    setMenu(null);
    setDropAt(null);
    setArmed(null);
    setMarquee(null);
  }

  useEffect(() => {
    if (!TEAM || !ready) return;
    const timer = window.setInterval(() => { void pullTeamLibrary(); }, 4000);
    return () => window.clearInterval(timer);
  }, [ready]);

  function scheduleTeamSave(archive: Archive) {
    if (!TEAM || sharedRef.current) return;
    teamQueued.current = archive;
    if (teamTimer.current) window.clearTimeout(teamTimer.current);
    teamTimer.current = window.setTimeout(() => {
      teamTimer.current = null;
      void flushTeamSave();
    }, 400);
  }

  async function flushTeamSave() {
    if (!TEAM || teamSaving.current) return;
    const archive = teamQueued.current;
    teamQueued.current = null;
    if (!archive) return;
    const body = JSON.stringify(archive);
    if (body === teamSavedRef.current) return;
    teamSaving.current = true;
    try {
      const result = await saveTeamLibrary(libraryRevisionRef.current, archive);
      if (result.ok) {
        libraryRevisionRef.current = result.revision;
        teamSavedRef.current = body;
      } else {
        adoptTeamLibrary(result.library, "Someone else saved this library. Showing their copy.");
      }
    } catch {
      setNotice("Could not save the library on the server.");
    } finally {
      teamSaving.current = false;
      if (teamQueued.current) void flushTeamSave();
    }
  }

  async function pullTeamLibrary() {
    if (!TEAM || teamSaving.current || teamQueued.current || teamTimer.current) return;
    if (JSON.stringify(archiveRef.current) !== teamSavedRef.current) return;
    try {
      const remote = await loadTeamLibrary();
      if (!remote || remote.revision === libraryRevisionRef.current) return;
      if (JSON.stringify(archiveRef.current) !== teamSavedRef.current) return;
      adoptTeamLibrary(remote, "");
    } catch {
      /* keep the library already open */
    }
  }

  function adoptTeamLibrary(library: { revision: number; archive: Archive }, notice: string) {
    libraryRevisionRef.current = library.revision;
    teamSavedRef.current = JSON.stringify(library.archive);
    teamQueued.current = null;
    const sameSheet = JSON.stringify(openDocument(archiveRef.current)) === JSON.stringify(openDocument(library.archive));
    archiveRef.current = library.archive;
    setArchive(library.archive);
    if (!sameSheet && !sharedRef.current) {
      setHistory({ past: [], present: openDocument(library.archive), future: [] });
      resetSelection();
    }
    if (notice) setNotice(notice);
  }

  useEffect(() => {
    if (!shareOpen) return;
    function close(event: PointerEvent) {
      if (shareRef.current?.contains(event.target as Node)) return;
      setShareOpen(false);
    }
    window.addEventListener("pointerdown", close);
    return () => window.removeEventListener("pointerdown", close);
  }, [shareOpen]);

  useEffect(() => {
    if (!versionsOpen) return;
    function close(event: PointerEvent) {
      if (versionsRef.current?.contains(event.target as Node)) return;
      setVersionsOpen(false);
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setVersionsOpen(false);
    }
    window.addEventListener("pointerdown", close);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("pointerdown", close);
      window.removeEventListener("keydown", onKey);
    };
  }, [versionsOpen]);

  useEffect(() => {
    setVersionsOpen(false);
  }, [history.present]);

  function leaveShare() {
    if (!sharedRef.current && !shareLock) return;
    sharedRef.current = false;
    setShareLock(false);
    const url = new URL(window.location.href);
    if (url.hash.startsWith("#mifa")) url.hash = "";
    url.searchParams.delete("s");
    url.searchParams.delete("k");
    const search = url.searchParams.toString();
    const next = `${url.pathname}${search ? `?${search}` : ""}${url.hash}`;
    const current = `${window.location.pathname}${window.location.search}${window.location.hash}`;
    if (next !== current) window.history.replaceState(null, "", next);
  }

  function writeArchive(next: Archive, switchSheet: boolean) {
    archiveRef.current = next;
    setArchive(next);
    window.localStorage.setItem(ARCHIVE_KEY, JSON.stringify(next));
    scheduleTeamSave(next);
    if (!switchSheet) return;
    leaveShare();
    resetSelection();
  }

  function applyArchive(next: Archive, switchSheet: boolean) {
    writeArchive(next, switchSheet);
    if (!switchSheet) return;
    const cleared: History = { past: [], present: openDocument(next), future: [] };
    historyRef.current = cleared;
    setHistory(cleared);
  }

  function recordLibraryChange(next: Archive) {
    const before = archiveRef.current;
    if (next === before) return;
    const switched = next.openMifaId !== before.openMifaId;
    writeArchive(next, switched);
    const current = historyRef.current;
    const mark: LibraryMark = { kind: "library", archive: before };
    const recorded: History = {
      past: [...current.past, mark].slice(-50),
      present: switched ? openDocument(next) : current.present,
      future: [],
    };
    historyRef.current = recorded;
    setHistory(recorded);
  }

  function replace(next: MifaDocument) {
    leaveShare();
    setHistory((current) => commitHistory(current, next));
    resetSelection();
    setNotice("");
  }

  function createFolder(name: string) {
    const next = addFolder(archiveRef.current, name);
    applyArchive(next, false);
    setBrowseFolderId(next.folders.at(-1)?.id ?? next.openFolderId);
  }

  function moveStoredFolder(folderId: string, targetId: string | null) {
    const before = archiveRef.current;
    const next = moveFolder(before, folderId, targetId);
    if (next === before) return;
    recordLibraryChange(next);
    if (targetId) setBrowseFolderId(targetId);
  }

  function moveStoredMifa(mifaId: string, folderId: string) {
    const before = archiveRef.current;
    const next = moveMifa(before, mifaId, folderId);
    if (next === before) return;
    recordLibraryChange(next);
    setBrowseFolderId(folderId);
  }

  function createMifa(folderId: string, name: string) {
    const document = emptyDocument();
    document.project.name = name.trim() || "Untitled MIFA";
    const next = addMifa(archiveRef.current, folderId, document);
    applyArchive(next, true);
    setBrowseFolderId(folderId);
    setArchiveOpen(true);
    setNotice("Started a new MIFA");
  }

  function saveCurrentVersion() {
    const next = saveVersion(archiveRef.current, doc);
    cleanSheet.current = { id: next.openMifaId, json: JSON.stringify(doc) };
    applyArchive(next, false);
    setNotice("");
  }

  function revealInSidebar(folderId: string) {
    setArchiveOpen(true);
    setBrowseFolderId(folderId);
    setSidebarReveal((count) => count + 1);
  }

  function restoreSaved(versionId: string) {
    const next = restoreVersion(archiveRef.current, versionId);
    if (!next) return;
    applyArchive(next, true);
    setNotice("Restored a saved version");
  }

  function openStoredMifa(folderId: string, mifaId: string) {
    const previous = archiveRef.current.openMifaId;
    const next = { ...archiveRef.current, openFolderId: folderId, openMifaId: mifaId };
    applyArchive(next, next.openMifaId !== previous);
    if (next.openMifaId !== previous) {
      setNotice("");
      setRepeatLink(null);
    }
    setBrowseFolderId(folderId);
  }

  function deleteStoredFolder(folderId: string) {
    const next = removeFolder(archiveRef.current, folderId);
    recordLibraryChange(next);
    setBrowseFolderId((current) => (current === folderId ? next.openFolderId : current));
  }

  function deleteStoredMifa(folderId: string, mifaId: string) {
    recordLibraryChange(removeMifa(archiveRef.current, folderId, mifaId));
  }

  function undo() {
    const current = historyRef.current;
    const previous = current.past.at(-1);
    if (!previous) return;
    if (isLibrary(previous)) {
      const after = archiveRef.current;
      const restored: History = {
        past: current.past.slice(0, -1),
        present: openDocument(previous.archive),
        future: [{ kind: "library", archive: after }, ...current.future],
      };
      historyRef.current = restored;
      writeArchive(previous.archive, previous.archive.openMifaId !== after.openMifaId);
      setHistory(restored);
      return;
    }
    setHistory((state) => {
      const step = state.past.at(-1);
      if (!step || isLibrary(step)) return state;
      const restored = { past: state.past.slice(0, -1), present: step, future: [state.present, ...state.future] };
      historyRef.current = restored;
      return restored;
    });
  }

  function redo() {
    const current = historyRef.current;
    const step = current.future[0];
    if (!step) return;
    if (isLibrary(step)) {
      const before = archiveRef.current;
      const mark: LibraryMark = { kind: "library", archive: before };
      const restored: History = {
        past: [...current.past, mark].slice(-50),
        present: openDocument(step.archive),
        future: current.future.slice(1),
      };
      historyRef.current = restored;
      writeArchive(step.archive, step.archive.openMifaId !== before.openMifaId);
      setHistory(restored);
      return;
    }
    setHistory((state) => {
      const next = state.future[0];
      if (!next || isLibrary(next)) return state;
      const restored = { past: [...state.past, state.present], present: next, future: state.future.slice(1) };
      historyRef.current = restored;
      return restored;
    });
  }

  const clipboard = useRef<{ items: Mark[]; pasteCount: number; grouped?: boolean } | null>(null);
  const pointerRef = useRef<{ x: number; y: number; over: boolean } | null>(null);
  const lineDraftRef = useRef<{ from: { x: number; y: number } } | null>(null);
  const actions = useRef({ undo, redo, removeSelection: () => {}, dismiss: () => {}, chooseTool: (_next: Tool) => {}, groupSelection: () => {}, ungroupSelection: () => {}, copy: (): boolean => false, paste: (_at?: { x: number; y: number } | "place"): boolean => false, nudge: (_dx: number, _dy: number): boolean => false, finishNudge: () => {} });
  actions.current.undo = undo;
  actions.current.redo = redo;
  actions.current.removeSelection = () => {
    if (selectedEdgeId && (doc.links ?? []).some((link) => link.id === selectedEdgeId)) {
      const id = selectedEdgeId;
      commit((current) => ({ ...current, links: (current.links ?? []).filter((link) => link.id !== id) }));
      setSelectedEdgeId(null);
      return;
    }
    if (selectedEdgeId) {
      const id = selectedEdgeId;
      commit((current) => {
        const bends = { ...(current.bends ?? {}) };
        delete bends[id];
        return { ...current, bends };
      });
      return;
    }
    const ids = group.length ? group : selectedNodeId ? [selectedNodeId] : [];
    if (!ids.length) return;
    commit((current) => omitSymbols(current, ids));
    setSelectedNodeId(null);
    setGroup([]);
    setEditingTextId(null);
    setSelectedFlowId(null);
  };
  actions.current.dismiss = () => {
    if (repeatLink) {
      setRepeatLink(null);
      return;
    }
    const cancelTool = Boolean(linkFrom || binding || armed || libraryOpen || tool !== "select" || lineDraftRef.current);
    lineDraftRef.current = null;
    setLineDraft(null);
    setMenu(null);
    setDropAt(null);
    setLibraryOpen(false);
    setReplaceIds([]);
    setLinkFrom(null);
    setBinding(null);
    setArmed(null);
    setTool("select");
    if (cancelTool) return;
    setSelectedNodeId(null);
    setSelectedEdgeId(null);
    setGroup([]);
    setEditingTextId(null);
    setSelectedFlowId(null);
  };
  actions.current.chooseTool = (next) => {
    if (mode !== "design") return;
    setTool(next);
    setRepeatLink(null);
    setLinkFrom(null);
    setArmed(null);
    setMenu(null);
    setDropAt(null);
    setReplaceIds([]);
    setLibraryOpen(false);
  };
  actions.current.groupSelection = () => {
    if (mode !== "design") return;
    const ids = group.length ? group : selectedNodeId ? [selectedNodeId] : [];
    const next = groupPieces(doc, ids);
    if (next === doc) return;
    commit(() => next);
    setGroup(next.groups?.at(-1)?.members ?? ids);
    setSelectedNodeId(null);
    setSelectedEdgeId(null);
    setMenu(null);
  };
  actions.current.ungroupSelection = () => {
    if (mode !== "design") return;
    const ids = group.length ? group : selectedNodeId ? [selectedNodeId] : [];
    const id = ids.find((item) => pieceGroup(doc, item));
    if (!id) return;
    const members = pieceGroup(doc, id)?.members ?? [];
    commit((current) => ungroupPieces(current, id));
    setGroup(members);
    setSelectedNodeId(members.length === 1 ? members[0] : null);
    setMenu(null);
  };
  actions.current.copy = () => {
    const ids = orderedIds(group.length ? group : selectedNodeId ? [selectedNodeId] : [], [...layers.back, ...layers.front, ...lineIcons.map((icon) => icon.id)]);
    const items = ids.map((id) => snapshotSymbol(doc, sheet.nodes, lineIcons, id)).filter((item): item is Mark => item !== null);
    if (!items.length) return false;
    const stored = pieceGroup(doc, ids[0]);
    const grouped = Boolean(stored && stored.members.length === ids.length && stored.members.every((id) => ids.includes(id)));
    clipboard.current = { items, pasteCount: 0, grouped };
    setCanPaste(true);
    return true;
  };
  actions.current.paste = (at?: { x: number; y: number } | "place") => {
    const clip = clipboard.current;
    if (mode !== "design" || !clip?.items.length) return false;
    const boxes = clip.items.map((item) => ({
      x: item.x,
      y: item.y,
      width: item.width ?? SYMBOL_SIZE[item.symbol].width,
      height: item.height ?? SYMBOL_SIZE[item.symbol].height,
    }));
    const bounds = unionBox(boxes);
    if (!bounds) return false;
    const inPlace = at === "place";
    if (!inPlace) clip.pasteCount += 1;
    const point = inPlace ? "place" : (at ?? pastePoint());
    const origin = pasteOrigin(bounds, point, inPlace ? 1 : clip.pasteCount);
    const page = pageRef.current;
    const fitted = fitOnSheet(origin.x, origin.y, bounds.width, bounds.height, page);
    const { dx, dy } = pasteShift(bounds, fitted, inPlace);
    const copies = clip.items.map((item) => ({ ...item, id: createId("mark"), x: item.x + dx, y: item.y + dy }));
    commit((current) => {
      const marks = [...(current.marks ?? []), ...copies];
      if (!clip.grouped || copies.length < 2) return { ...current, marks };
      return { ...current, marks, groups: [...(current.groups ?? []), { id: createId("group"), members: copies.map((item) => item.id) }] };
    });
    setSelectedNodeId(copies.length === 1 ? copies[0].id : null);
    setGroup(copies.map((item) => item.id));
    setSelectedEdgeId(null);
    setSelectedFlowId(null);
    setEditingTextId(null);
    setMenu(null);
    return true;
  };
  function nudgeSelectedLine(dx: number, dy: number) {
    const id = selectedEdgeId;
    if (!id) return false;
    let burst = lineNudgeRef.current;
    if (!burst || burst.id !== id) {
      const ends = endsOf(doc, id);
      if (!ends) return false;
      const route = shownRoute(id, ends.from, ends.to);
      burst = { id, origin: doc, points: route.points.map((point) => ({ x: point.x, y: point.y })), from: ends.from, to: ends.to, dx: 0, dy: 0, moved: false, timer: 0 };
      lineNudgeRef.current = burst;
    }
    const nextX = burst.dx + dx;
    const nextY = burst.dy + dy;
    const bend = nudgeLine(burst.from, burst.to, burst.points, nextX, nextY);
    burst.dx = nextX;
    burst.dy = nextY;
    burst.moved = true;
    const step = burst;
    setHistory((current) => ({
      ...current,
      present: { ...step.origin, bends: { ...step.origin.bends, [step.id]: bend } },
    }));
    window.clearTimeout(step.timer);
    step.timer = window.setTimeout(() => actions.current.finishNudge(), 400);
    return true;
  }
  actions.current.nudge = (dx: number, dy: number) => {
    if (mode !== "design" || editingTextId || binding || linkFrom || dragRef.current) return false;
    const ids = (group.length ? group : selectedNodeId ? [selectedNodeId] : []).filter((id) => !doc.locks?.[id] && !doc.fixed?.[id]);
    if (!ids.length) return nudgeSelectedLine(dx, dy);
    let burst = nudgeRef.current;
    if (!burst) {
      const starts: Record<string, { x: number; y: number; width: number; height: number }> = {};
      for (const id of ids) {
        const found = boxesRef.current.find((item) => item.id === id);
        if (found) starts[id] = found;
      }
      if (!Object.keys(starts).length) return false;
      const moved = new Set(Object.keys(starts).filter((id) => !id.startsWith("mark-") && !id.startsWith("icon:")));
      const iconStarts: NonNullable<NonNullable<typeof nudgeRef.current>["iconStarts"]> = {};
      for (const edge of visibleEdges) {
        if (!moved.has(edge.from) && !moved.has(edge.to)) continue;
        const prefix = `${edge.id}::`;
        for (const [key, saved] of Object.entries(doc.icons ?? {})) {
          if (!key.startsWith(prefix) || saved.placed === false || starts[`icon:${key}`]) continue;
          iconStarts[key] = saved;
        }
      }
      for (const icon of lineIcons) {
        const edge = visibleEdges.find((item) => item.id === icon.edgeId);
        if (!edge || (!moved.has(edge.from) && !moved.has(edge.to))) continue;
        const key = icon.id.slice(5);
        if (iconStarts[key] || starts[icon.id]) continue;
        const saved = doc.icons?.[key];
        iconStarts[key] = {
          x: icon.x,
          y: icon.y,
          width: icon.width,
          height: icon.height,
          ...(icon.flip ? { flip: true } : {}),
          ...(icon.turn ? { turn: icon.turn } : {}),
          ...(saved?.placed === true ? { placed: true } : {}),
        };
      }
      for (const icon of lineIcons) {
        if (!starts[icon.id]) continue;
        iconStarts[icon.id.slice(5)] = rememberedIcon(icon);
      }
      burst = { origin: doc, starts, iconStarts, dx: 0, dy: 0, moved: false, timer: 0 };
      nudgeRef.current = burst;
    }
    let nextX = burst.dx + dx;
    let nextY = burst.dy + dy;
    for (const box of Object.values(burst.starts)) {
      nextX = Math.min(sheet.x + sheet.width - box.width - box.x, Math.max(sheet.x - box.x, nextX));
      nextY = Math.min(sheet.y + sheet.height - box.height - box.y, Math.max(sheet.y - box.y, nextY));
    }
    if (nextX === burst.dx && nextY === burst.dy) return burst.moved;
    burst.dx = nextX;
    burst.dy = nextY;
    burst.moved = true;
    const step = burst;
    setHistory((current) => ({
      ...current,
      present: movePlaced(current.present, step.starts, step.dx, step.dy, {
        origin: step.origin,
        iconStarts: step.iconStarts,
        lanes: (id) => lanes.get(id) ?? 0,
      }),
    }));
    window.clearTimeout(step.timer);
    step.timer = window.setTimeout(() => actions.current.finishNudge(), 400);
    return true;
  };
  actions.current.finishNudge = () => {
    const burst = nudgeRef.current;
    const line = lineNudgeRef.current;
    if (burst) {
      window.clearTimeout(burst.timer);
      nudgeRef.current = null;
      if (burst.moved) setHistory((current) => ({ past: [...current.past, burst.origin].slice(-50), present: current.present, future: [] }));
    }
    if (line) {
      window.clearTimeout(line.timer);
      lineNudgeRef.current = null;
      if (line.moved) setHistory((current) => ({ past: [...current.past, line.origin].slice(-50), present: current.present, future: [] }));
    }
  };

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      const target = event.target;
      if (target instanceof HTMLElement && (target.tagName === "INPUT" || target.tagName === "SELECT" || target.tagName === "TEXTAREA" || target.isContentEditable)) return;
      if (event.code === "Space") {
        spaceRef.current = true;
        event.preventDefault();
      }
      if (!event.metaKey && !event.ctrlKey && !event.altKey && event.key.length === 1) {
        const next = TOOL_KEY[event.key.toLowerCase()];
        if (next) {
          event.preventDefault();
          actions.current.chooseTool(next);
        }
      }
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "g") {
        event.preventDefault();
        if (event.shiftKey) actions.current.ungroupSelection();
        else actions.current.groupSelection();
      }
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "z") {
        event.preventDefault();
        if (event.shiftKey) actions.current.redo();
        else actions.current.undo();
      }
      if ((event.metaKey || event.ctrlKey) && !event.shiftKey && event.key.toLowerCase() === "c" && actions.current.copy()) event.preventDefault();
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "v" && actions.current.paste(event.shiftKey ? "place" : undefined)) event.preventDefault();
      if (event.key === "Backspace" || event.key === "Delete") {
        event.preventDefault();
        actions.current.removeSelection();
      }
      if (event.key === "Escape") actions.current.dismiss();
      if (event.key === "ArrowLeft" || event.key === "ArrowRight" || event.key === "ArrowUp" || event.key === "ArrowDown") {
        if (event.metaKey || event.ctrlKey || event.altKey) return;
        const step = event.shiftKey ? 8 : 1;
        const dx = event.key === "ArrowLeft" ? -step : event.key === "ArrowRight" ? step : 0;
        const dy = event.key === "ArrowUp" ? -step : event.key === "ArrowDown" ? step : 0;
        if (!actions.current.nudge(dx, dy)) return;
        arrowsDown.current.add(event.key);
        event.preventDefault();
      }
    }
    function onKeyUp(event: KeyboardEvent) {
      if (event.code === "Space") spaceRef.current = false;
      if (!event.key.startsWith("Arrow")) return;
      arrowsDown.current.delete(event.key);
      if (arrowsDown.current.size === 0) actions.current.finishNudge();
    }
    window.addEventListener("keydown", onKey);
    window.addEventListener("keyup", onKeyUp);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("keyup", onKeyUp);
    };
  }, []);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    function onWheel(event: WheelEvent) {
      event.preventDefault();
      const current = viewRef.current;
      if (event.ctrlKey || event.metaKey) {
        const zoom = clampZoom(current.zoom * Math.exp(-event.deltaY * 0.01));
        const rect = viewport!.getBoundingClientRect();
        const ox = event.clientX - rect.left;
        const oy = event.clientY - rect.top;
        const scale = zoom / current.zoom;
        const next = { zoom, pan: { x: ox - (ox - current.pan.x) * scale, y: oy - (oy - current.pan.y) * scale } };
        viewRef.current = next;
        setView(next);
        return;
      }
      const dx = event.shiftKey && !event.deltaX ? event.deltaY : event.deltaX;
      const dy = event.shiftKey && !event.deltaX ? 0 : event.deltaY;
      const next = { zoom: current.zoom, pan: { x: current.pan.x - dx, y: current.pan.y - dy } };
      viewRef.current = next;
      setView(next);
    }
    function onMove(event: PointerEvent) {
      const viewport = viewportRef.current;
      pointerRef.current = { x: event.clientX, y: event.clientY, over: Boolean(viewport?.contains(event.target as Node)) };
      const drawing = lineDraftRef.current;
      if (drawing) {
        const point = sheetPoint(event);
        const box = Math.hypot(point.x - drawing.from.x, point.y - drawing.from.y) < 8 ? null : lineMarkBox(drawing.from, point);
        setLineDraft(box);
        return;
      }
      const extending = canvasRef.current;
      if (extending) {
        const zoom = viewRef.current.zoom || 1;
        const dx = (event.clientX - extending.x) / zoom;
        const dy = (event.clientY - extending.y) / zoom;
        if (Math.hypot(dx, dy) > 2) extending.moved = true;
        const next = resizeSheet(extending.origin, extending.edge, dx, dy);
        setHistory((current) => ({ ...current, present: next }));
        return;
      }
      const resizing = resizeRef.current;
      if (resizing) {
        const zoom = viewRef.current.zoom || 1;
        const dx = (event.clientX - resizing.x) / zoom;
        const dy = (event.clientY - resizing.y) / zoom;
        if (Math.hypot(dx, dy) > 2) resizing.moved = true;
        const box = fitBox(resizeBox(resizing.handle, resizing.box, dx, dy, { minWidth: resizing.minWidth, minHeight: resizing.minHeight, circle: resizing.circle, ratio: resizing.ratio }), pageRef.current);
        if (resizing.members) {
          const placed = resizeMembers(resizing.box, box, resizing.members);
          const side = resizing.handle === "n" || resizing.handle === "e" || resizing.handle === "s" || resizing.handle === "w";
          let present = applyMembers(resizing.origin, placed);
          present = {
            ...present,
            marks: (present.marks ?? []).map((mark) => {
              const from = resizing.members?.[mark.id];
              const to = placed[mark.id];
              if (!from || !to || mark.shape !== "text") return mark;
              const origin = resizing.origin.marks?.find((item) => item.id === mark.id) ?? mark;
              const sx = from.width > 0 ? to.width / from.width : 1;
              const sy = from.height > 0 ? to.height / from.height : 1;
              const factor = !side ? Math.max(sx, sy) : resizing.handle === "n" || resizing.handle === "s" ? sy : sx;
              return scaledTextMark(origin, factor, to);
            }),
          };
          setHistory((current) => ({ ...current, present }));
          return;
        }
        if (resizing.text) {
          const origin = resizing.origin.marks?.find((mark) => mark.id === resizing.id);
          if (origin?.shape === "text") {
            const sx = resizing.box.width > 0 ? box.width / resizing.box.width : 1;
            const sy = resizing.box.height > 0 ? box.height / resizing.box.height : 1;
            const side = resizing.handle === "n" || resizing.handle === "e" || resizing.handle === "s" || resizing.handle === "w";
            const factor = !side ? Math.max(sx, sy) : resizing.handle === "n" || resizing.handle === "s" ? sy : sx;
            const font = clampFont(resizing.text.font * factor);
            const runs = (resizing.text.runs ?? textRuns(origin)).map((run) => ({ ...run, font: clampFont((run.font ?? resizing.text?.font ?? 14) * factor) }));
            const drafted = packText({ ...origin, font }, runs);
            const size = textFrameSize(textRuns(drafted), drafted.font ?? 14, measureText(drafted));
            const frame = placeTextFrame(resizing.box, size, origin.align, resizing.handle);
            setHistory((current) => ({
              ...current,
              present: {
                ...resizing.origin,
                marks: (resizing.origin.marks ?? []).map((mark) => (mark.id === origin.id ? { ...drafted, ...frame } : mark)),
              },
            }));
            return;
          }
        }
        setHistory((current) => ({ ...current, present: applyBox(current.present, resizing.id, box) }));
        return;
      }
      const band = marqueeRef.current;
      if (band) {
        const point = sheetPoint(event);
        const x = point.x;
        const y = point.y;
        if (Math.hypot(x - band.x, y - band.y) > 16) band.moved = true;
        band.box = { x: Math.min(band.x, x), y: Math.min(band.y, y), width: Math.abs(x - band.x), height: Math.abs(y - band.y) };
        setMarquee(band.box);
        return;
      }
      const bending = bendRef.current;
      if (bending) {
        const point = sheetPoint(event);
        const origin = sheetPoint({ clientX: bending.x, clientY: bending.y });
        const x = point.x;
        const y = point.y;
        const x0 = origin.x;
        const y0 = origin.y;
        if (Math.hypot(x - x0, y - y0) > 2) bending.moved = true;
        if (!bending.moved) return;
        const ends = endsOf(bending.origin, bending.id);
        if (!ends) return;
        const base = bending.origin.bends?.[bending.id];
        const shaped = Boolean(base?.shaped && (bending.index < 0 || edgeRoute(ends.from, ends.to, base).corners.length > 0));
        const next = bending.index <= -2
          ? slideLineEnd(ends.from, ends.to, base, bending.index === -2 ? "from" : "to", { x: snap(x), y: snap(y) })
          : shaped
            ? bending.index < 0
              ? shiftLine(ends.from, ends.to, base!, x - x0, y - y0)
              : dragLineCorner(ends.from, ends.to, base!, bending.index, { x, y })
            : bending.index < 0
              ? bendFromMove(ends.from, ends.to, base, x - x0, y - y0)
              : bendFromCorner(ends.from, ends.to, base, bending.index, { x: snap(x), y: snap(y) });
        setHistory((current) => ({
          ...current,
          present: { ...current.present, bends: { ...current.present.bends, [bending.id]: next } },
        }));
        return;
      }
      const drag = panDrag.current;
      if (!drag) return;
      if (Math.hypot(event.clientX - drag.x, event.clientY - drag.y) > 4) drag.moved = true;
      if (drag.fromSheet && !drag.moved) return;
      const next = { zoom: viewRef.current.zoom, pan: { x: drag.panX + event.clientX - drag.x, y: drag.panY + event.clientY - drag.y } };
      viewRef.current = next;
      setView(next);
    }
    function onUp() {
      const drawing = lineDraftRef.current;
      if (drawing) {
        lineDraftRef.current = null;
        setLineDraft(null);
        const pointer = pointerRef.current;
        const to = pointer ? sheetPoint({ clientX: pointer.x, clientY: pointer.y }) : drawing.from;
        const box = lineMarkBox(drawing.from, to) ?? { x: snap(drawing.from.x), y: Math.max(0, snap(drawing.from.y) - 1), width: 120, height: 2 };
        const mark: Mark = {
          id: createId("mark"),
          name: "",
          symbol: "rectangle",
          shape: "line",
          x: box.x,
          y: Math.max(0, box.y),
          width: Math.max(box.width, 2),
          height: Math.max(box.height, 2),
          fill: "none",
          weight: 2,
          ...(box.flip ? { flip: true } : {}),
        };
        setHistory((current) => ({
          past: [...current.past, current.present].slice(-50),
          present: { ...current.present, marks: [...(current.present.marks ?? []), mark] },
          future: [],
        }));
        setSelectedNodeId(mark.id);
        setGroup([mark.id]);
        setSelectedEdgeId(null);
        setSelectedFlowId(null);
        setLinkFrom(null);
        setTool("select");
        return;
      }
      const extending = canvasRef.current;
      if (extending) {
        canvasRef.current = null;
        if (extending.moved) {
          const origin = extending.origin;
          setHistory((current) => (current.present === origin ? current : { past: [...current.past, origin].slice(-50), present: current.present, future: [] }));
        }
      }
      const resizing = resizeRef.current;
      if (resizing) {
        resizeRef.current = null;
        if (resizing.moved) {
          const origin = resizing.origin;
          setHistory((current) => ({ past: [...current.past, origin].slice(-50), present: current.present, future: [] }));
        }
      }
      const bending = bendRef.current;
      if (bending) {
        bendRef.current = null;
        if (bending.moved) {
          const origin = bending.origin;
          setHistory((current) => ({ past: [...current.past, origin].slice(-50), present: current.present, future: [] }));
        }
      }
      const band = marqueeRef.current;
      if (band) {
        marqueeRef.current = null;
        setMarquee(null);
        if (!band.moved) {
          if (band.clickId) {
            setSelectedNodeId(band.clickId);
            setGroup([band.clickId]);
            setSelectedEdgeId(null);
            setSelectedFlowId(pageRef.current.nodes.find((node) => node.id === band.clickId)?.flowIds[0] ?? null);
            setLinkFrom(null);
            return;
          }
          if (band.base.length) return;
          setSelectedFlowId(null);
          setSelectedNodeId(null);
          setGroup([]);
          setSelectedEdgeId(null);
          setLinkFrom(null);
          setArmed(null);
        } else {
          const found = marqueeHits(boxesRef.current, band.box, fixedRef.current).filter((id) => id !== band.clickId && !concealedRef.current.has(id));
          const hits = [...band.base, ...found.filter((id) => !band.base.includes(id))];
          setGroup(hits);
          setSelectedNodeId(hits.length === 1 ? hits[0] : null);
          setSelectedEdgeId(null);
          setSelectedFlowId(hits.length === 1 ? (pageRef.current.nodes.find((node) => node.id === hits[0])?.flowIds[0] ?? null) : null);
          setLinkFrom(null);
        }
      }
      const drag = panDrag.current;
      panDrag.current = null;
      if (drag) document.documentElement.classList.remove("mifa-grabbing");
    }
    viewport.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    return () => {
      viewport.removeEventListener("wheel", onWheel);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      document.documentElement.classList.remove("mifa-grabbing");
    };
  }, [ready, mode]);

  useEffect(() => {
    if (!ready) return;
    const marks = doc.marks ?? [];
    let changed = false;
    const next = marks.map((mark) => {
      if (mark.shape !== "text") return mark;
      const fitted = fittedTextMark(mark);
      const close = (left: number, right: number) => Math.abs(left - right) <= 2;
      if (close(fitted.x, mark.x) && close(fitted.y, mark.y) && close(fitted.width ?? 0, mark.width ?? 0) && close(fitted.height ?? 0, mark.height ?? 0)) return mark;
      changed = true;
      return fitted;
    });
    if (!changed) return;
    setHistory((current) => ({ ...current, present: { ...current.present, marks: next } }));
  }, [doc, ready]);

  function patchProject(key: keyof ProjectInfo, value: string) {
    setHistory((current) => ({
      ...current,
      present: { ...current.present, project: { ...current.present.project, [key]: value } },
    }));
  }

  function patchFlow(id: string, key: keyof Flow, value: string | boolean) {
    setHistory((current) => ({
      ...current,
      present: {
        ...current.present,
        flows: current.present.flows.map((flow) => (flow.id === id ? { ...flow, [key]: value } : flow)),
      },
    }));
  }

  function addFlow() {
    const flow = blankFlow(String(doc.flows.length + 1));
    flow.building = doc.project.shop;
    commit((current) => ({ ...current, flows: [...current.flows, flow] }));
    setSelectedFlowId(flow.id);
    setSelectedNodeId(null);
  }

  function deleteFlow(id: string) {
    commit((current) => ({ ...current, flows: current.flows.filter((flow) => flow.id !== id) }));
    setSelectedFlowId((current) => (current === id ? null : current));
    setSelectedNodeId(null);
  }

  function sheetPoint(event: { clientX: number; clientY: number }) {
    const rect = viewportRef.current?.getBoundingClientRect();
    const zoom = viewRef.current.zoom || 1;
    const pan = viewRef.current.pan;
    if (!rect) return { x: 0, y: 0 };
    return { x: (event.clientX - rect.left - pan.x) / zoom, y: (event.clientY - rect.top - pan.y) / zoom };
  }

  function pastePoint() {
    const viewport = viewportRef.current;
    const rect = viewport?.getBoundingClientRect();
    const pointer = pointerRef.current;
    if (pointer?.over) return sheetPoint({ clientX: pointer.x, clientY: pointer.y });
    if (rect) return sheetPoint({ clientX: rect.left + rect.width / 2, clientY: rect.top + rect.height / 2 });
    const page = pageRef.current;
    return { x: page.x + page.width / 2, y: page.y + page.height / 2 };
  }

  function chooseLibrary(item: LibraryItem) {
    if (item.artwork) {
      setArmed(item);
      setTool("add");
      setLinkFrom(null);
      setMode("design");
      return;
    }
    setArmed(item);
    if (item.link) {
      setLinkKind(item.link.kind);
      setTool("select");
      setLinkFrom(null);
      setMode("design");
      return;
    }
    if (item.stamp && tool === "select" && selectedNodeId && selectedFlowId && !selectedNodeId.startsWith("mark-")) {
      const node = sheet.nodes.find((entry) => entry.id === selectedNodeId);
      if (node) {
        const placed = retargetNode(doc, node.id, selectedFlowId, item.stamp, { x: node.x, y: node.y });
        commit(() => placed.document);
        setSelectedFlowId(placed.flowId);
        setSelectedNodeId(placed.nodeId);
        setGroup([placed.nodeId]);
        setStamp(item.stamp);
        setArmed(null);
        setTool("select");
        setMode("design");
        return;
      }
    }
    if (item.stamp) setStamp(item.stamp);
    setTool("add");
    setLinkFrom(null);
    setMode("design");
  }

  function sizeOnSheet(item: LibraryItem | null) {
    const symbol = item?.symbol ?? STAMPS.find((entry) => entry.id === stamp)?.symbol ?? "rectangle";
    const preferred = new Set([selectedNodeId, ...group].filter((id): id is string => Boolean(id)));
    const pieces = [
      ...lineIcons.map((icon) => ({ id: icon.id, artwork: icon.art.id, width: icon.width, height: icon.height })),
      ...sheet.nodes.map((node) => ({ id: node.id, artwork: doc.faces?.[node.id], symbol: node.symbol, face: Boolean(doc.faces?.[node.id]), width: node.width, height: node.height })),
      ...marks
        .filter((mark) => mark.width && mark.height)
        .map((mark) => ({ id: mark.id, artwork: mark.artwork, symbol: mark.symbol, shape: mark.shape, width: mark.width ?? 0, height: mark.height ?? 0 })),
    ];
    return matchPlacedSize(
      { artwork: item?.artwork, symbol },
      [...pieces.filter((piece) => !preferred.has(piece.id)), ...pieces.filter((piece) => preferred.has(piece.id))],
    );
  }

  function placeChosen(item: LibraryItem | null, point: { x: number; y: number }) {
    if (item?.link) return;
    const remembered = sizeOnSheet(item);
    const size = remembered ?? (item ? chosenSize(item) : SYMBOL_SIZE[STAMPS.find((entry) => entry.id === stamp)?.symbol ?? "rectangle"]);
    if (item?.artwork && ART_BY_ID[item.artwork]) {
      const mark: Mark = { id: createId("mark"), name: item.name, symbol: "rectangle", artwork: item.artwork, x: snap(point.x), y: snap(point.y), width: size.width, height: size.height };
      commit((current) => ({ ...current, marks: [...(current.marks ?? []), mark] }));
      setSelectedNodeId(mark.id);
      setGroup([mark.id]);
      setSelectedFlowId(null);
      setSelectedEdgeId(null);
      setArmed(null);
      setTool("select");
      return;
    }
    if (item && !item.stamp) {
      const mark = { id: createId("mark"), name: "", symbol: item.symbol, x: snap(point.x), y: snap(point.y), width: size.width, height: size.height };
      commit((current) => ({ ...current, marks: [...(current.marks ?? []), mark] }));
      setSelectedNodeId(mark.id);
      setGroup([mark.id]);
      setSelectedFlowId(null);
      setSelectedEdgeId(null);
      setArmed(null);
      setTool("select");
      return;
    }
    const placed = placeSymbol(doc, selectedFlowId, item?.stamp ?? stamp, point);
    commit(() =>
      remembered
        ? { ...placed.document, sizes: { ...(placed.document.sizes ?? {}), [placed.nodeId]: { width: remembered.width, height: remembered.height } } }
        : placed.document,
    );
    setSelectedFlowId(placed.flowId);
    setSelectedNodeId(placed.nodeId);
    setGroup([placed.nodeId]);
    setSelectedEdgeId(null);
    if (item?.stamp) setStamp(item.stamp);
    setArmed(null);
    setTool("select");
  }

  function canReplace(id: string | null) {
    if (!id) return false;
    const mark = marks.find((item) => item.id === id);
    if (mark) return Boolean(mark.artwork) || !mark.shape;
    return sheet.nodes.some((node) => node.id === id);
  }

  function replaceTargets(id: string) {
    const ids = group.includes(id) && group.length > 1 ? group : [id];
    return ids.filter((item) => canReplace(item));
  }

  function replaceSymbol(ids: string[], item: LibraryItem) {
    if (!item.artwork || ids.length === 0) return;
    const artwork = item.artwork;
    const size = chosenSize(item);
    const chosen = new Set(ids);
    commit((current) => {
      let marksChanged = false;
      const marks = (current.marks ?? []).map((mark) => {
        if (!chosen.has(mark.id)) return mark;
        marksChanged = true;
        return replacedMark(mark, item.name, artwork, size);
      });
      const faces = { ...(current.faces ?? {}) };
      let facesChanged = false;
      const laid = buildSheet(current);
      for (const id of ids) {
        if ((current.marks ?? []).some((mark) => mark.id === id)) continue;
        if (!laid.nodes.some((node) => node.id === id)) continue;
        faces[id] = artwork;
        facesChanged = true;
      }
      if (!marksChanged && !facesChanged) return current;
      return { ...current, ...(marksChanged ? { marks } : {}), ...(facesChanged ? { faces } : {}) };
    });
    setSelectedNodeId(ids[0] ?? null);
    setGroup(ids);
    setSelectedEdgeId(null);
    setReplaceIds([]);
    setLibraryOpen(false);
    setArmed(null);
    setTool("select");
  }

  function nodeBox(id: string): SheetNode | null {
    const node = sheet.nodes.find((item) => item.id === id);
    if (node) return node;
    const mark = marks.find((item) => item.id === id);
    if (!mark) return null;
    const width = mark.width ?? SYMBOL_SIZE[mark.symbol].width;
    const height = mark.height ?? SYMBOL_SIZE[mark.symbol].height;
    return { id: mark.id, kind: "it", symbol: mark.symbol, label: mark.name, x: mark.x, y: mark.y, width, height, flowIds: [] };
  }

  function screenArrow(edge: SheetEdge) {
    const from = nodeBox(edge.from);
    const to = nodeBox(edge.to);
    if (!from || !to) return "end" as const;
    return arrowTowardScreen(shownRoute(edge.id, from, to).points);
  }

  function lookOf(edge: SheetEdge) {
    const base = flowInk(edge);
    const over = doc.strokes?.[edge.id];
    return { stroke: over?.color ?? base.stroke, dash: over ? over.dash : base.dash, arrow: over?.arrow ?? "end" as ArrowEnds };
  }

  function symbolInk(node: SheetNode) {
    return doc.poses?.[node.id]?.color ?? packInk(node.kind, doc.flows.filter((flow) => node.flowIds.includes(flow.id)).map((flow) => flow.packaging));
  }

  function paintEdge(patch: Partial<{ color: string; dash: string; arrow: ArrowEnds }>) {
    if (!selectedEdgeId) return;
    const edge = visibleEdges.find((item) => item.id === selectedEdgeId);
    if (!edge) return;
    const base = FLOW_STROKE[edge.kind];
    const current = doc.strokes?.[edge.id] ?? { color: base.stroke, dash: base.dash ?? "" };
    const id = edge.id;
    const arrow = patch.arrow ?? current.arrow;
    const next = { color: patch.color ?? current.color, dash: patch.dash ?? current.dash, ...(arrow ? { arrow } : {}) };
    commit((currentDoc) => ({
      ...currentDoc,
      strokes: { ...currentDoc.strokes, [id]: next },
    }));
  }

  function pieceName(id: string) {
    const mark = (doc.marks ?? []).find((item) => item.id === id);
    const named = mark?.name.replace(/\s+/g, " ").trim();
    if (named) return named;
    return sheet.nodes.find((node) => node.id === id)?.label.trim() ?? "";
  }

  function placeLink(fromId: string, toId: string, fromSide?: Side, toSide?: Side, at?: { x: number; y: number }, fromAt?: { x: number; y: number }) {
    const label = armed?.link?.kind === linkKind ? armed.link.label : "";
    const connected = connectSymbols(doc, fromId, toId, linkKind, label);
    const from = nodeBox(fromId);
    const to = nodeBox(toId);
    const bend = from && to && at ? routeToward(from, to, at, fromSide, toSide, fromAt) : from && to && fromSide && toSide ? routeBetweenSides(from, to, fromSide, toSide) : null;
    if (bend && connected.edgeId) {
      commit(() => ({ ...connected.document, bends: { ...connected.document.bends, [connected.edgeId]: bend } }));
    } else if (connected.document !== doc) commit(() => connected.document);
    setSelectedFlowId(null);
    setSelectedNodeId(null);
    setGroup([]);
    setSelectedEdgeId(connected.edgeId || null);
    setLinkFrom(null);
    setArmed(null);
    setMenu(null);
    setTool("select");
  }

  function finishLink(fromId: string, toId: string, fromSide?: Side, toSide?: Side, at?: { x: number; y: number }, fromAt?: { x: number; y: number }) {
    const existing = visibleEdges.find((edge) => edge.from === fromId && edge.to === toId && edge.kind === linkKind);
    if (existing) {
      const fromName = pieceName(fromId);
      const toName = pieceName(toId);
      setRepeatLink({
        fromId,
        toId,
        fromSide,
        toSide,
        at,
        fromAt,
        message: fromName && toName ? `${fromName} is already connected to ${toName}.` : "Those two are already connected.",
      });
      setSelectedFlowId(existing.flowIds[0] ?? null);
      setSelectedNodeId(null);
      setGroup([]);
      setSelectedEdgeId(existing.id);
      setLinkFrom(null);
      setMenu(null);
      setTool("select");
      return;
    }
    placeLink(fromId, toId, fromSide, toSide, at, fromAt);
  }

  function openMenu(event: { preventDefault: () => void; stopPropagation: () => void; clientX: number; clientY: number }, id: string | null) {
    event.preventDefault();
    event.stopPropagation();
    if (id) {
      const members = pieceGroup(doc, id)?.members;
      const bundled = members && members.length > 1 ? members : null;
      const inside = Boolean(bundled && group.length === 1 && group[0] === id);
      const next = group.includes(id) && group.length > 1 ? group : !inside && bundled ? bundled : [id];
      setGroup(next);
      setSelectedNodeId(next.length === 1 ? next[0] : null);
      setSelectedEdgeId(null);
      const node = sheet.nodes.find((item) => item.id === id);
      setSelectedFlowId(next.length === 1 ? (node?.flowIds[0] ?? null) : null);
    }
    setMenu({ x: Math.min(event.clientX, window.innerWidth - 220), y: Math.min(event.clientY, window.innerHeight - 280), at: sheetPoint(event), id, edgeId: null, corner: null });
  }

  function openEdgeMenu(event: { preventDefault: () => void; stopPropagation: () => void; clientX: number; clientY: number }, edgeId: string, corner: number | null) {
    event.preventDefault();
    event.stopPropagation();
    const edge = visibleEdges.find((item) => item.id === edgeId);
    setSelectedEdgeId(edgeId);
    setSelectedNodeId(null);
    setGroup([]);
    setLinkFrom(null);
    setSelectedFlowId(edge?.flowIds[0] ?? null);
    setMenu({ x: Math.min(event.clientX, window.innerWidth - 220), y: Math.min(event.clientY, window.innerHeight - 280), at: sheetPoint(event), id: null, edgeId, corner });
  }

  function lineCorners(edgeId: string) {
    const edge = visibleEdges.find((item) => item.id === edgeId);
    const from = edge && nodeBox(edge.from);
    const to = edge && nodeBox(edge.to);
    if (!from || !to) return [];
    return shownRoute(edgeId, from, to).corners;
  }

  function editLine(edgeId: string, produce: (from: SheetNode, to: SheetNode, bend: LineBend | undefined) => LineBend | null) {
    const edge = visibleEdges.find((item) => item.id === edgeId);
    const from = edge && nodeBox(edge.from);
    const to = edge && nodeBox(edge.to);
    if (!from || !to) return;
    commit((current) => {
      const next = produce(from, to, current.bends?.[edgeId]);
      const bends = { ...(current.bends ?? {}) };
      if (!next) delete bends[edgeId];
      else bends[edgeId] = next;
      return { ...current, bends };
    });
    setMenu(null);
    setSelectedEdgeId(edgeId);
  }

  function restack(id: string, where: "front" | "back") {
    setMenu(null);
    commit((current) => {
      const laid = buildSheet(current);
      const ids = [...laid.nodes.map((node) => node.id), ...(current.marks ?? []).map((mark) => mark.id)];
      return { ...current, stack: arrange(ids, current.stack, id, where) };
    });
  }

  function deleteSymbol(id: string) {
    const ids = group.includes(id) && group.length > 1 ? group : [id];
    commit((current) => omitSymbols(current, ids));
    setMenu(null);
    setSelectedNodeId(null);
    setGroup([]);
    setEditingTextId(null);
    setSelectedFlowId(null);
  }

  function onPort(id: string, side: Side, at?: { x: number; y: number }) {
    if (mode !== "design") return;
    setLibraryOpen(false);
    setDropAt(null);
    setTool("select");
    if (!linkFrom || linkFrom.id === id || !linkFrom.side) {
      if (linkFrom && linkFrom.id !== id && !linkFrom.side) return;
      setLinkFrom(linkFrom?.id === id && linkFrom.side === side ? null : { id, side, at });
      setSelectedNodeId(id);
      setGroup([id]);
      setSelectedEdgeId(null);
      return;
    }
    finishLink(linkFrom.id, id, linkFrom.side, side, at, linkFrom.at);
  }

  function aimLine(edgeId: string, which: "from" | "to", side: Side) {
    const edge = visibleEdges.find((item) => item.id === edgeId);
    const from = edge && nodeBox(edge.from);
    const to = edge && nodeBox(edge.to);
    if (!edge || !from || !to) return;
    const route = shownRoute(edgeId, from, to);
    const bend = routeBetweenSides(from, to, which === "from" ? side : route.from.side, which === "to" ? side : route.to.side);
    commit((current) => ({ ...current, bends: { ...current.bends, [edgeId]: bend } }));
    setSelectedEdgeId(edgeId);
    setSelectedNodeId(null);
    setGroup([]);
  }

  function placeBasic(shape: "text" | "rectangle" | "ellipse", point: { x: number; y: number }) {
    const size = shape === "text" ? { width: 160, height: 40 } : shape === "ellipse" ? { width: 96, height: 96 } : { width: 128, height: 72 };
    const mark: Mark = {
      id: createId("mark"),
      name: shape === "text" ? "Text" : shape === "rectangle" ? "" : "",
      symbol: "rectangle",
      shape,
      x: snap(point.x),
      y: snap(point.y),
      width: size.width,
      height: size.height,
    };
    commit((current) => ({ ...current, marks: [...(current.marks ?? []), mark] }));
    setSelectedNodeId(mark.id);
    setGroup([mark.id]);
    setEditingTextId(shape === "text" ? mark.id : null);
    setSelectedFlowId(null);
    setSelectedEdgeId(null);
    setArmed(null);
    setTool("select");
  }

  function beginLine(point: { x: number; y: number }, event: { clientX: number; clientY: number }) {
    lineDraftRef.current = { from: point };
    setLineDraft(null);
    pointerRef.current = { x: event.clientX, y: event.clientY, over: true };
  }

  function nodeUnder(x: number, y: number) {
    for (const element of document.elementsFromPoint(x, y)) {
      const host = element.closest("[data-node]");
      const id = host?.getAttribute("data-node");
      if (!id) continue;
      const node = sheet.nodes.find((item) => item.id === id);
      if (node) return node;
    }
    return null;
  }

  function useBinding(target: SheetNode | SheetEdge) {
    if (!binding) return false;
    const column = FLOW_COLUMNS.find((item) => item.key === binding.column);
    const next = "from" in target ? bindFlowLine(doc, binding.flowId, binding.column, target) : bindFlowSymbol(doc, binding.flowId, binding.column, target);
    if (!next) {
      const expect = bindTarget(binding.column);
      const name = expect?.role === "line" ? `${expect.kind} line` : `${expect?.kind ?? "matching"} symbol`;
      setNotice(`${column?.header ?? "This cell"} needs a ${name}.`);
      return true;
    }
    commit(() => next);
    setNotice(`${column?.header ?? "Cell"} uses ${target.label}.`);
    setBinding(null);
    setSelectedFlowId(binding.flowId);
    setLinkFrom(null);
    if ("from" in target) {
      setSelectedEdgeId(target.id);
      setSelectedNodeId(null);
      setGroup([]);
    } else {
      setSelectedNodeId(target.id);
      setGroup([target.id]);
      setSelectedEdgeId(null);
    }
    return true;
  }

  function symbolAt(point: { x: number; y: number }) {
    const order = [...layers.back, ...layers.front];
    for (let index = order.length - 1; index >= 0; index -= 1) {
      const id = order[index];
      if (pieceHidden("node", id)) continue;
      const mark = marks.find((item) => item.id === id);
      if (mark?.shape === "line") continue;
      const box = boxesRef.current.find((item) => item.id === id);
      if (!box || box.width < 1 || box.height < 1) continue;
      if (point.x >= box.x && point.x <= box.x + box.width && point.y >= box.y && point.y <= box.y + box.height) return id;
    }
    return null;
  }

  function onEdgePointerDown(event: ReactPointerEvent<SVGPathElement | HTMLDivElement>, id: string, index = -1) {
    if (mode === "preview") {
      if (event.button !== 0) return;
      event.stopPropagation();
      const edge = visibleEdges.find((item) => item.id === id);
      showFlow({ id, label: edge?.label || "Line", flowIds: edge?.flowIds ?? [] }, true);
      return;
    }
    if (mode !== "design" || spaceRef.current || tool === "hand" || event.button !== 0) return;
    event.stopPropagation();
    event.preventDefault();
    if (linkFrom) {
      const point = sheetPoint(event);
      const hit = symbolAt(point);
      if (hit && hit !== linkFrom.id) finishLink(linkFrom.id, hit, linkFrom.side, undefined, point, linkFrom.at);
      return;
    }
    const edge = visibleEdges.find((item) => item.id === id);
    if (edge && binding && bindTarget(binding.column)?.role === "symbol") {
      const attached = index === -2 ? edge.from : index === -3 ? edge.to : "";
      const node = sheet.nodes.find((item) => item.id === attached) ?? nodeUnder(event.clientX, event.clientY);
      if (node) {
        useBinding(node);
        return;
      }
    }
    if (edge && useBinding(edge)) return;
    if (tool === "add") {
      placeChosen(armed, sheetPoint(event));
      return;
    }
    if (tool !== "select") return;
    if (index >= 0 && event.detail >= 2) {
      bendRef.current = null;
      const from = edge && nodeBox(edge.from);
      const to = edge && nodeBox(edge.to);
      if (from && to && shownRoute(id, from, to).corners.length > index) editLine(id, (start, end, bend) => removeLineCorner(start, end, bend, index));
      setSelectedEdgeId(id);
      setSelectedNodeId(null);
      setGroup([]);
      setLinkFrom(null);
      setSelectedFlowId(edge?.flowIds[0] ?? null);
      return;
    }
    setSelectedEdgeId(id);
    setSelectedNodeId(null);
    setGroup([]);
    setLinkFrom(null);
    setSelectedFlowId(edge?.flowIds[0] ?? null);
    bendRef.current = { id, index, origin: doc, moved: false, x: event.clientX, y: event.clientY };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function onSheetEdge(edge: string, event: ReactPointerEvent<HTMLDivElement>) {
    canvasRef.current = { edge, x: event.clientX, y: event.clientY, origin: doc, moved: false };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function beginMarquee(point: { x: number; y: number }, extend: boolean, clickId: string | null) {
    marqueeRef.current = {
      x: point.x,
      y: point.y,
      moved: false,
      box: { x: point.x, y: point.y, width: 0, height: 0 },
      base: extend ? (group.length ? group : selectedNodeId ? [selectedNodeId] : []) : [],
      clickId,
    };
    setMarquee(marqueeRef.current.box);
  }

  function clearPreviewFocus() {
    pinnedRef.current = null;
    setPinned(null);
    setHover(null);
  }

  function showFlow(next: { id: string; label: string; flowIds: string[] } | null, lock = false) {
    if (mode !== "preview") return;
    if (lock) {
      pinnedRef.current = next;
      setPinned(next);
      setHover(null);
      return;
    }
    if (pinnedRef.current) return;
    setHover(next);
  }

  function onSheetPointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    if (event.button === 2) return;
    setMenu(null);
    if (mode === "preview") {
      clearPreviewFocus();
      return;
    }
    if (mode !== "design" || spaceRef.current || tool === "hand" || event.button === 1) return;
    if ((event.target as HTMLElement).closest?.("svg")) return;
    setLibraryOpen(false);
    setDropAt(null);
    if (binding) {
      setBinding(null);
      return;
    }
    if (tool === "line") {
      beginLine(sheetPoint(event), event);
      return;
    }
    if (tool === "text" || tool === "rectangle" || tool === "ellipse") {
      placeBasic(tool, sheetPoint(event));
      return;
    }
    if (tool === "add") {
      placeChosen(armed, sheetPoint(event));
      return;
    }
    if (tool === "select") {
      beginMarquee(sheetPoint(event), event.shiftKey || event.metaKey || event.ctrlKey, null);
      return;
    }
    setSelectedFlowId(null);
    setSelectedNodeId(null);
    setLinkFrom(null);
  }

  function onNodePointerDown(event: ReactPointerEvent<HTMLDivElement>, node: SheetNode) {
    if (spaceRef.current || event.button === 1 || event.button === 2 || (mode === "design" && tool === "hand" && event.button === 0)) return;
    event.stopPropagation();
    if (mode === "preview") {
      showFlow({ id: node.id, label: node.label, flowIds: node.flowIds }, true);
      return;
    }
    setMenu(null);
    if (useBinding(node)) return;
    if (linkFrom && linkFrom.id !== node.id) {
      finishLink(linkFrom.id, node.id, linkFrom.side, undefined, sheetPoint(event), linkFrom.at);
      return;
    }
    setSelectedEdgeId(null);
    if (tool === "line") {
      beginLine(sheetPoint(event), event);
      return;
    }
    if (tool === "text" || tool === "rectangle" || tool === "ellipse") {
      placeBasic(tool, sheetPoint(event));
      return;
    }
    if (tool === "add") {
      placeChosen(armed, sheetPoint(event));
      return;
    }
    if (tool !== "select") {
      setTool("select");
      setArmed(null);
    }
    setSelectedEdgeId(null);
    if (event.shiftKey || event.metaKey || event.ctrlKey) {
      event.preventDefault();
      toggleSelection(node.id);
      return;
    }
    const point = sheetPoint(event);
    const bundled = bundledSelection(node.id, event.detail);
    if (bundled) {
      setGroup(bundled);
      setSelectedNodeId(bundled.length === 1 ? bundled[0] : null);
      setSelectedEdgeId(null);
      setSelectedFlowId(bundled.length === 1 ? (node.flowIds[0] ?? null) : null);
      setLinkFrom(null);
      setEditingTextId(null);
      if (doc.fixed?.[node.id] || doc.locks?.[node.id]) return;
      beginMove(node.id, point, { x: node.x, y: node.y, width: node.width, height: node.height }, { x: event.clientX, y: event.clientY }, bundled);
      event.currentTarget.setPointerCapture(event.pointerId);
      return;
    }
    if (doc.fixed?.[node.id]) {
      beginMarquee(point, false, node.id);
      return;
    }
    beginMove(node.id, point, { x: node.x, y: node.y, width: node.width, height: node.height }, { x: event.clientX, y: event.clientY });
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function toggleSelection(id: string) {
    const current = group.length ? group : selectedNodeId ? [selectedNodeId] : [];
    const next = current.includes(id) ? current.filter((item) => item !== id) : [...current, id];
    setGroup(next);
    setSelectedNodeId(next.length === 1 ? next[0] : null);
    setSelectedEdgeId(null);
    setSelectedFlowId(next.length === 1 ? (sheet.nodes.find((node) => node.id === next[0])?.flowIds[0] ?? null) : null);
    setLinkFrom(null);
    setEditingTextId(null);
  }

  function groupOffer(id: string) {
    const picked = group.includes(id) && group.length > 1 ? group : [id];
    const stored = pieceGroup(doc, id);
    const exact = Boolean(stored && picked.length === stored.members.length && stored.members.every((member) => picked.includes(member)));
    return { canGroup: picked.length > 1 && !exact, canUngroup: Boolean(stored) };
  }

  function bundledSelection(id: string, detail: number) {
    const members = pieceGroup(doc, id)?.members;
    const bundled = members && members.length > 1 ? members : null;
    if (detail >= 2) return bundled ? [id] : null;
    if (bundled && !(group.length === 1 && group[0] === id)) return bundled;
    return null;
  }

  function rememberedIcon(icon: { id: string; x: number; y: number; width: number; height: number; flip?: boolean; turn?: QuarterTurn }) {
    const saved = doc.icons?.[icon.id.slice(5)];
    const turn = icon.turn ?? saved?.turn;
    const flip = icon.flip ?? saved?.flip;
    return {
      x: icon.x,
      y: icon.y,
      width: icon.width,
      height: icon.height,
      ...(flip ? { flip: true as const } : {}),
      ...(turn ? { turn } : {}),
      ...(saved?.color ? { color: saved.color } : {}),
      ...(saved?.artwork ? { artwork: saved.artwork } : {}),
      placed: true as const,
    };
  }

  function beginMove(id: string, point: { x: number; y: number }, box: { x: number; y: number; width: number; height: number }, pointer: { x: number; y: number }, memberIds?: string[]) {
    const ids = memberIds ?? (group.includes(id) && group.length > 1 ? group : [id]);
    if (ids.length === 1) {
      setSelectedNodeId(id);
      setGroup([id]);
      setSelectedFlowId(sheet.nodes.find((node) => node.id === id)?.flowIds[0] ?? null);
    }
    if (doc.locks?.[id] || doc.fixed?.[id]) return;
    const starts: Record<string, { x: number; y: number; width: number; height: number }> = {};
    for (const itemId of ids) {
      if (doc.locks?.[itemId] || doc.fixed?.[itemId]) continue;
      const found = boxesRef.current.find((item) => item.id === itemId);
      if (found) starts[itemId] = found;
    }
    if (!starts[id]) return;
    const moved = new Set(Object.keys(starts).filter((itemId) => !itemId.startsWith("mark-") && !itemId.startsWith("icon:")));
    const iconStarts: NonNullable<NonNullable<typeof dragRef.current>["iconStarts"]> = {};
    for (const edge of visibleEdges) {
      if (!moved.has(edge.from) && !moved.has(edge.to)) continue;
      const prefix = `${edge.id}::`;
      for (const [key, saved] of Object.entries(doc.icons ?? {})) {
        if (!key.startsWith(prefix) || saved.placed === false || starts[`icon:${key}`]) continue;
        iconStarts[key] = saved;
      }
    }
    for (const icon of lineIcons) {
      const edge = visibleEdges.find((item) => item.id === icon.edgeId);
      if (!edge || (!moved.has(edge.from) && !moved.has(edge.to))) continue;
      const key = icon.id.slice(5);
      if (iconStarts[key] || starts[icon.id]) continue;
      const saved = doc.icons?.[key];
      iconStarts[key] = {
        x: icon.x,
        y: icon.y,
        width: icon.width,
        height: icon.height,
        ...(icon.flip ? { flip: true as const } : {}),
        ...(icon.turn ? { turn: icon.turn } : {}),
        ...(saved?.placed === true ? { placed: true as const } : {}),
      };
    }
    for (const icon of lineIcons) {
      if (!starts[icon.id]) continue;
      iconStarts[icon.id.slice(5)] = rememberedIcon(icon);
    }
    dragRef.current = { id, offsetX: point.x - box.x, offsetY: point.y - box.y, origin: doc, moved: false, dragging: false, clientX: pointer.x, clientY: pointer.y, sheetX: point.x, sheetY: point.y, width: box.width, height: box.height, starts, iconStarts };
  }

  function onNodePointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    const drag = dragRef.current;
    if (!drag?.starts) return;
    if (!drag.dragging) {
      if (Math.hypot(event.clientX - drag.clientX, event.clientY - drag.clientY) < 6) return;
      const here = sheetPoint(event);
      drag.sheetX = here.x;
      drag.sheetY = here.y;
      drag.dragging = true;
      return;
    }
    const point = sheetPoint(event);
    const primary = drag.starts[drag.id];
    if (!primary) return;
    const straight = straightMove(point.x - drag.sheetX, point.y - drag.sheetY, event.shiftKey);
    let dx = snap(primary.x + straight.dx) - primary.x;
    let dy = snap(primary.y + straight.dy) - primary.y;
    for (const box of Object.values(drag.starts)) {
      dx = Math.min(sheet.x + sheet.width - box.width - box.x, Math.max(sheet.x - box.x, dx));
      dy = Math.min(sheet.y + sheet.height - box.height - box.y, Math.max(sheet.y - box.y, dy));
    }
    if (dx === 0 && dy === 0) return;
    drag.moved = true;
    const starts = drag.starts;
    setHistory((current) => ({
      ...current,
      present: movePlaced(current.present, starts, dx, dy, {
        origin: drag.origin,
        iconStarts: drag.iconStarts,
        lanes: (id) => lanes.get(id) ?? 0,
      }),
    }));
  }

  function onNodePointerUp() {
    const drag = dragRef.current;
    dragRef.current = null;
    if (!drag?.moved) return;
    const origin = drag.origin;
    setHistory((current) => ({ past: [...current.past, origin].slice(-50), present: current.present, future: [] }));
  }

  function onViewportPointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    const handDrag = mode === "design" && tool === "hand" && event.button === 0;
    if (event.button !== 1 && !spaceRef.current && !handDrag) return;
    if (handDrag && (event.target as HTMLElement).closest?.("[data-canvas-controls], input, textarea, select")) return;
    event.preventDefault();
    panDrag.current = { x: event.clientX, y: event.clientY, panX: viewRef.current.pan.x, panY: viewRef.current.pan.y };
    document.documentElement.classList.add("mifa-grabbing");
  }

  const layerParent = containerOf(boxesRef.current);
  const nodeById = new Map(sheet.nodes.map((node) => [node.id, node]));
  const edgeById = new Map(visibleEdges.map((edge) => [edge.id, edge]));
  function layerHidden(id: string) {
    const seen = new Set<string>();
    let current: string | undefined = id;
    while (current && !seen.has(current)) {
      if (hidden[current]) return true;
      const node = nodeById.get(current);
      if (node && everyFlowHidden(node.flowIds, hidden)) return true;
      seen.add(current);
      current = layerParent.get(current);
    }
    return false;
  }
  function pieceHidden(kind: "node" | "edge", id: string) {
    if (kind === "node") return layerHidden(id);
    if (hidden[id]) return true;
    const edge = edgeById.get(id);
    if (!edge) return false;
    if (everyFlowHidden(edge.flowIds, hidden)) return true;
    return layerHidden(edge.from) || layerHidden(edge.to);
  }
  function toggleHidden(ids: string[]) {
    setHidden((current) => {
      const next = { ...current };
      const covering = ids.length > 0 && ids.every((id) => next[id]);
      for (const id of ids) {
        if (covering) delete next[id];
        else next[id] = true;
      }
      return next;
    });
  }
  const concealed = new Set<string>();
  for (const box of boxesRef.current) if (layerHidden(box.id)) concealed.add(box.id);
  for (const edge of visibleEdges) if (pieceHidden("edge", edge.id)) concealed.add(edge.id);
  concealedRef.current = concealed;
  function opacityFor(kind: "node" | "edge", id: string) {
    if (pieceHidden(kind, id)) return 0;
    return previewVisible(id, kind, activePath, boxesRef.current.filter((box) => !box.id.startsWith("icon:"))) ? 1 : 0.05;
  }

  async function copyShare(permission: "preview" | "edit") {
    if (sharingRef.current) return;
    sharingRef.current = true;
    setShareOpen(false);
    setNotice("Making a short link…");
    try {
      const url = await publishShortLink(doc, permission);
      try {
        await navigator.clipboard.writeText(url);
        setNotice(permission === "preview" ? "Preview link copied." : "Edit link copied.");
      } catch {
        setNotice("Could not copy the link.");
      }
    } catch {
      setNotice("Could not make a short link from here. Attach a share file instead.");
    } finally {
      sharingRef.current = false;
    }
  }

  function downloadShareFile() {
    const name = (doc.project.name.trim() || "MIFA").replace(/[^\w.-]+/g, "_");
    const blob = new Blob([shareFileText(doc)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${name}.mifa`;
    link.click();
    URL.revokeObjectURL(url);
    setShareOpen(false);
    setNotice("Share file downloaded. Attach it in the chat, then drop it on this page to open it.");
  }

  async function openShareFile(file: File) {
    const shared = readShareFile(await file.text());
    if (!shared) {
      setNotice("Could not read that share file.");
      return;
    }
    replace(shared);
    setNotice(`Opened ${file.name}`);
  }

  async function onImport(file: File) {
    if (/\.mifa$/i.test(file.name) || file.type === "application/json") {
      await openShareFile(file);
      return;
    }
    try {
      replace(readWorkbook(await file.arrayBuffer()));
      setNotice(`Imported ${file.name}`);
    } catch (error) {
      setNotice(error instanceof Error ? error.message : "Could not read that workbook.");
    }
  }

  function onFileDrop(event: ReactDragEvent<HTMLDivElement>) {
    const file = event.dataTransfer.files[0];
    if (!file) return;
    event.preventDefault();
    void onImport(file);
  }

  function zoomBy(factor: number) {
    const current = viewRef.current;
    const viewport = viewportRef.current?.getBoundingClientRect();
    const zoom = clampZoom(current.zoom * factor);
    const ox = (viewport?.width ?? 0) / 2;
    const oy = (viewport?.height ?? 0) / 2;
    const scale = zoom / current.zoom;
    const next = { zoom, pan: { x: ox - (ox - current.pan.x) * scale, y: oy - (oy - current.pan.y) * scale } };
    viewRef.current = next;
    setView(next);
  }

  useEffect(() => {
    if (mode === "preview") return;
    pinnedRef.current = null;
    setPinned(null);
    setHover(null);
  }, [mode]);

  useEffect(() => {
    window.localStorage.setItem("mifa.sidebar.v2", JSON.stringify({ open: archiveOpen, dataOpen, width: sidebarWidth, folders: foldersHeight, data: dataHeight }));
  }, [archiveOpen, dataOpen, sidebarWidth, foldersHeight, dataHeight]);

  useEffect(() => {
    if (!accountOpen) return;
    const close = () => setAccountOpen(false);
    window.addEventListener("pointerdown", close);
    return () => window.removeEventListener("pointerdown", close);
  }, [accountOpen]);

  if (!ready) return <div className="h-full bg-[#f4f6f8]" />;

  if (cleanSheet.current.id !== archive.openMifaId) {
    const saved = savedSheet(archive, archive.openMifaId);
    cleanSheet.current = { id: archive.openMifaId, json: JSON.stringify(saved ?? doc) };
  }
  const versionChanged = JSON.stringify(doc) !== cleanSheet.current.json;
  const versions = savedVersions(archive, archive.openMifaId);
  const latestVersion = versions[0];
  const crumbs = folderTrail(archive.folders, archive.openFolderId);
  const project = doc.project;

  function renderPiece(id: string) {
    const node = sheet.nodes.find((item) => item.id === id);
    if (node) {
  return (
        <div
          key={node.id}
          role="button"
          tabIndex={0}
          aria-label={node.label}
          data-node={node.id}
          data-piece={node.id}
          title={doc.fixed?.[node.id] ? "Locked" : doc.locks?.[node.id] ? "Locked at the center of the flow" : undefined}
          className={cn(
            "pointer-events-auto absolute",
            mode === "design" && linkFrom && linkFrom.id !== node.id && "cursor-crosshair ring-2 ring-[#1b4f9c]",
            mode === "design" && binding && "cursor-crosshair",
            mode === "design" && (tool === "add" || tool === "text" || tool === "rectangle" || tool === "ellipse" || tool === "line") && "cursor-crosshair",
            mode === "design" && tool === "select" && !linkFrom && !binding && !doc.locks?.[node.id] && !doc.fixed?.[node.id] && "cursor-grab active:cursor-grabbing",
          )}
          style={{
            left: node.x,
            top: node.y,
            width: node.width,
            height: node.height,
            opacity: opacityFor("node", node.id),
            pointerEvents: pieceHidden("node", node.id) ? "none" : undefined,
            transition: "opacity 140ms ease",
          }}
          onPointerDown={(event) => onNodePointerDown(event, node)}
          onContextMenu={(event) => mode === "design" && openMenu(event, node.id)}
          onPointerMove={onNodePointerMove}
          onPointerUp={onNodePointerUp}
          onPointerEnter={() => {
            if (mode === "preview") showFlow({ id: node.id, label: node.label, flowIds: node.flowIds });
            if (linkFrom) setPortHover(node.id);
          }}
          onPointerLeave={(event) => {
            if (mode === "preview") showFlow(null);
            if (!linkFrom) return;
            const next = event.relatedTarget instanceof Element ? event.relatedTarget : null;
            if (next?.closest(`[data-ports="${node.id}"]`)) return;
            setPortHover((current) => (current === node.id ? null : current));
          }}
        >
          {doc.faces?.[node.id] ? (
            <SwappedSymbol
              artwork={doc.faces[node.id]}
              width={node.width}
              height={node.height}
              label={node.label}
              pose={doc.poses?.[node.id]}
              color={symbolInk(node)}
              selected={selectedNodeId === node.id || group.includes(node.id)}
              zoom={view.zoom}
            />
          ) : (
            <SymbolShape
              symbol={node.symbol}
              width={node.width}
              height={node.height}
              label={node.label}
              pose={doc.poses?.[node.id]}
              color={symbolInk(node)}
              selected={selectedNodeId === node.id || group.includes(node.id)}
              armed={linkFrom?.id === node.id && selectedNodeId !== node.id}
            />
          )}
        </div>
      );
    }
    const mark = marks.find((item) => item.id === id);
    if (!mark) return null;
    return (
      <div
        key={mark.id}
        role="button"
        tabIndex={0}
        data-piece={mark.id}
        aria-label={mark.name || (mark.shape === "ellipse" ? "Circle" : mark.shape === "line" ? "Line" : mark.shape === "text" ? "Text" : mark.shape === "rectangle" ? "Rectangle" : "Symbol")}
        className={cn(
          mode === "preview" && !linkedIds.has(mark.id) ? "pointer-events-none absolute" : "pointer-events-auto absolute",
          mode === "design" && linkFrom && linkFrom.id !== mark.id && "cursor-crosshair ring-2 ring-[#1b4f9c]",
          mode === "design" && (tool === "add" || tool === "text" || tool === "rectangle" || tool === "ellipse" || tool === "line") && "cursor-crosshair",
          mode === "design" && tool === "select" && !linkFrom && !doc.fixed?.[mark.id] && "cursor-grab active:cursor-grabbing",
        )}
        style={{
          left: mark.x,
          top: mark.y,
          width: mark.width ?? SYMBOL_SIZE[mark.symbol].width,
          height: mark.height ?? SYMBOL_SIZE[mark.symbol].height,
          opacity: opacityFor("node", mark.id),
          pointerEvents: pieceHidden("node", mark.id) ? "none" : undefined,
          transition: "opacity 140ms ease",
        }}
        onContextMenu={(event) => mode === "design" && openMenu(event, mark.id)}
        onPointerEnter={() => {
          if (mode === "preview") showFlow({ id: mark.id, label: mark.name || "Symbol", flowIds: [] });
          if (linkFrom) setPortHover(mark.id);
        }}
        onPointerLeave={(event) => {
          if (mode === "preview") showFlow(null);
          if (!linkFrom) return;
          const next = event.relatedTarget instanceof Element ? event.relatedTarget : null;
          if (next?.closest(`[data-ports="${mark.id}"]`)) return;
          setPortHover((current) => (current === mark.id ? null : current));
        }}
        onPointerDown={(event) => {
          if (spaceRef.current || event.button === 1 || event.button === 2 || (mode === "design" && tool === "hand" && event.button === 0)) return;
          event.stopPropagation();
          if (mode === "preview") {
            showFlow({ id: mark.id, label: mark.name || "Symbol", flowIds: [] }, true);
            return;
          }
          if (mode !== "design") return;
          setMenu(null);
          if (binding) {
            setNotice("Click a symbol that belongs to the flow.");
            return;
          }
          if (linkFrom && linkFrom.id !== mark.id && mark.shape !== "line") {
            finishLink(linkFrom.id, mark.id, linkFrom.side, undefined, sheetPoint(event), linkFrom.at);
            return;
          }
          setSelectedEdgeId(null);
          if (tool === "line") {
            beginLine(sheetPoint(event), event);
            return;
          }
          if (tool === "text" || tool === "rectangle" || tool === "ellipse") {
            placeBasic(tool, sheetPoint(event));
            return;
          }
          if (tool === "add") {
            placeChosen(armed, sheetPoint(event));
            return;
          }
          if (tool !== "select") {
            setTool("select");
            setArmed(null);
          }
          if (event.shiftKey || event.metaKey || event.ctrlKey) {
            event.preventDefault();
            toggleSelection(mark.id);
            return;
          }
          const width = mark.width ?? SYMBOL_SIZE[mark.symbol].width;
          const height = mark.height ?? SYMBOL_SIZE[mark.symbol].height;
          const point = sheetPoint(event);
          const bundled = bundledSelection(mark.id, event.detail);
          if (bundled) {
            setGroup(bundled);
            setSelectedNodeId(bundled.length === 1 ? bundled[0] : null);
            setSelectedEdgeId(null);
            setLinkFrom(null);
            setEditingTextId(event.detail >= 2 && mark.shape === "text" ? mark.id : null);
            if (doc.fixed?.[mark.id]) return;
            beginMove(mark.id, point, { x: mark.x, y: mark.y, width, height }, { x: event.clientX, y: event.clientY }, bundled);
            event.currentTarget.setPointerCapture(event.pointerId);
            return;
          }
          if (doc.fixed?.[mark.id]) {
            beginMarquee(point, false, mark.id);
            return;
          }
          beginMove(mark.id, point, { x: mark.x, y: mark.y, width, height }, { x: event.clientX, y: event.clientY });
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onDoubleClick={(event) => {
          if (mark.shape !== "text" || mode !== "design") return;
          event.stopPropagation();
          setSelectedNodeId(mark.id);
          setGroup([mark.id]);
          setEditingTextId(mark.id);
        }}
        onPointerMove={onNodePointerMove}
        onPointerUp={onNodePointerUp}
      >
        {mark.artwork && linePattern(mark.artwork) ? (
          <Posed width={mark.width ?? 48} height={mark.height ?? 280} pose={mark}>
            <ProductionLineArt
              width={innerSize(mark.width ?? 48, mark.height ?? 280, mark.turn).width}
              height={innerSize(mark.width ?? 48, mark.height ?? 280, mark.turn).height}
              pattern={linePattern(mark.artwork) ?? "sequence"}
              frame={selectedNodeId === mark.id || group.includes(mark.id)}
              ink={mark.color}
            />
          </Posed>
        ) : mark.artwork && ART_BY_ID[mark.artwork] ? (
          <Posed width={mark.width ?? 128} height={mark.height ?? 72} pose={mark}>
            <VectorArt art={ART_BY_ID[mark.artwork]} width={innerSize(mark.width ?? 128, mark.height ?? 72, mark.turn).width} height={innerSize(mark.width ?? 128, mark.height ?? 72, mark.turn).height} selected={selectedNodeId === mark.id || group.includes(mark.id)} ink={mark.color} zoom={view.zoom} />
          </Posed>
        ) : mark.shape ? (
          <>
            {mark.shape === "line" ? (
              <span
                className="absolute"
                style={{
                  left: (mark.width ?? 2) < 16 ? ((mark.width ?? 2) - 16) / 2 : 0,
                  top: (mark.height ?? 2) < 16 ? ((mark.height ?? 2) - 16) / 2 : 0,
                  width: Math.max(mark.width ?? 2, 16),
                  height: Math.max(mark.height ?? 2, 16),
                }}
              />
            ) : null}
            <BasicShape
            shape={mark.shape}
            width={mark.width ?? 128}
            height={mark.height ?? 72}
            flip={mark.flip}
            name={mark.name}
            color={mark.color}
            align={mark.align}
            bold={mark.bold}
            font={mark.font}
            leading={mark.leading}
            tracking={mark.tracking}
            face={mark.face}
            fill={mark.fill}
            border={mark.border}
            weight={mark.weight}
            radius={mark.radius}
            dash={mark.dash}
            arrow={mark.arrow}
            runs={mark.runs}
            revision={textRevision}
            editing={editingTextId === mark.id}
            onChange={(runs) => {
              setHistory((current) => ({
                ...current,
                present: {
                  ...current.present,
                  marks: (current.present.marks ?? []).map((item) => (item.id === mark.id ? fittedTextMark(packText(item, runs)) : item)),
                },
              }));
            }}
            onFocus={() => {
              textOrigin.current = doc;
            }}
            onBlur={() => {
              setEditingTextId((current) => (current === mark.id ? null : current));
              const origin = textOrigin.current;
              textOrigin.current = null;
              if (!origin || origin.marks?.find((item) => item.id === mark.id)?.name === mark.name) return;
              setHistory((current) => ({ past: [...current.past, origin].slice(-50), present: current.present, future: [] }));
            }}
          />
          </>
        ) : (
          <SymbolShape
            symbol={mark.symbol}
            width={mark.width ?? SYMBOL_SIZE[mark.symbol].width}
            height={mark.height ?? SYMBOL_SIZE[mark.symbol].height}
            pose={mark}
            color={mark.color}
            armed={selectedNodeId === mark.id || group.includes(mark.id)}
          />
        )}
      </div>
    );
  }

  const chosen = group.length ? group : selectedNodeId ? [selectedNodeId] : [];
  const picked = chosen.map((id) => describeObject(doc, sheet.nodes, marks, lineIcons, id));
  const kind = picked.length > 0 && picked.every((item) => item && item.kind === picked[0]?.kind) ? picked[0]!.kind : null;
  const textItems = kind === "text" ? picked.filter((item): item is ObjectPick => item !== null) : [];
  const shapeItems = kind === "shape" ? picked.filter((item): item is ObjectPick => item !== null) : [];
  const symbolItems = kind === "symbol" ? picked.filter((item): item is ObjectPick => item !== null) : [];
  const flowSymbols = symbolItems.length > 0 && symbolItems.every((item) => !item.id.startsWith("mark-") && !item.id.startsWith("icon:"));

  function resizePicked(items: ObjectPick[], factor: number) {
    commit((current) => items.reduce((next, item) => applyBox(next, item.id, scaledPick(item, factor)), current));
  }

  function alignPicked(edge: ObjectAlign) {
    const boxes = (group.length > 1 ? group : [])
      .map((id) => describeObject(doc, sheet.nodes, marks, lineIcons, id))
      .filter((item): item is ObjectPick => item !== null)
      .map((item) => ({ id: item.id, x: item.box.x, y: item.box.y, width: item.box.width, height: item.box.height }));
    if (boxes.length < 2) return;
    const moved = alignBoxes(boxes, edge);
    commit((current) => moved.reduce((next, box) => applyBox(next, box.id, box), current));
    setMenu(null);
  }

  function scaledPick(item: ObjectPick, factor: number) {
    const laidOut = !item.id.startsWith("mark-") && !item.id.startsWith("icon:");
    if (laidOut) return scaledBox(item.box, factor, sheet);
    return scaledSymbol(item.box, item.natural.width, item.natural.height, item.pose.turn, factor, sheet);
  }

  function setTextSize(items: ObjectPick[], font: number) {
    const range = activeTextRange();
    if (range && items.length === 1 && items[0]?.id === range.id) {
      const next = clampFont(font);
      writeTextRuns(range.id, (mark) => styleTextRange(textRuns(mark), range.start, range.end, { font: next === 14 ? null : next }));
      return;
    }
    writeTextFont(items, () => font);
  }

  function stepTextSize(items: ObjectPick[], factor: number) {
    const range = activeTextRange();
    if (range && items.length === 1 && items[0]?.id === range.id) {
      writeTextRuns(range.id, (mark) => scaleTextRange(textRuns(mark), range.start, range.end, mark.font ?? 14, factor));
      return;
    }
    writeTextFont(items, (item) => (item.font ?? 14) * factor);
  }

  function writeTextFont(items: ObjectPick[], fontFor: (item: ObjectPick) => number) {
    const nextFont = new Map(items.map((item) => [item.id, clampFont(fontFor(item))]));
    commit((current) => ({
      ...current,
      marks: (current.marks ?? []).map((mark) => {
        const font = nextFont.get(mark.id);
        if (font == null || mark.shape !== "text") return mark;
        const runs = textRuns(mark).map((run) => ({ ...run, font }));
        const next = packText(mark, runs);
        if (font === 14) delete next.font;
        else next.font = font;
        return fittedTextMark(next);
      }),
    }));
  }

  function varySymbols(items: ObjectPick[], artwork: string) {
    const art = ART_BY_ID[artwork];
    if (!art) return;
    const family = symbolFamily(artwork);
    if (!family) return;
    commit((current) =>
      items.reduce((next, item) => {
        if (item.artwork === artwork || symbolFamily(item.artwork)?.id !== family.id) return next;
        if (item.id.startsWith("mark-")) {
          const natural = artBox(art);
          const sized = boxForPercent(item.box, natural.width, item.pose.turn, symbolPercent(item.box, item.natural.width, item.pose.turn), sheet, natural.height);
          return {
            ...next,
            marks: (next.marks ?? []).map((mark) => {
              if (mark.id !== item.id || mark.shape) return mark;
              const known = !mark.name.trim() || mark.name === family.name || family.variations.some((variation) => ART_BY_ID[variation.id]?.name === mark.name);
              return { ...mark, name: known ? art.name : mark.name, artwork, x: snap(sized.x), y: snap(sized.y), width: sized.width, height: sized.height };
            }),
          };
        }
        if (item.id.startsWith("icon:")) {
          const key = item.id.slice(5);
          const seeded = next.icons?.[key] ? next : applyBox(next, item.id, item.box);
          const prev = seeded.icons?.[key];
          if (!prev) return next;
          const natural = iconArtBox(art);
          const sized = boxForPercent(item.box, natural.width, item.pose.turn, symbolPercent(item.box, item.natural.width, item.pose.turn), sheet, natural.height);
          return { ...seeded, icons: { ...seeded.icons, [key]: { ...prev, x: sized.x, y: sized.y, width: sized.width, height: sized.height, artwork } } };
        }
        if (!buildSheet(next).nodes.some((node) => node.id === item.id)) return next;
        return { ...next, faces: { ...(next.faces ?? {}), [item.id]: artwork } };
      }, current),
    );
  }

  function setSymbolSize(items: ObjectPick[], percent: number) {
    commit((current) =>
      items.reduce((next, item) => {
        const laidOut = !item.id.startsWith("mark-") && !item.id.startsWith("icon:");
        const height = laidOut ? undefined : item.natural.height;
        return applyBox(next, item.id, boxForPercent(item.box, item.natural.width, item.pose.turn, percent, sheet, height));
      }, current),
    );
  }

  function flipPicked(items: ObjectPick[]) {
    const on = items.every((item) => item.pose.flip);
    commit((current) =>
      items.reduce((next, item) => {
        const seeded = item.id.startsWith("icon:") && !next.icons?.[item.id.slice(5)] ? applyBox(next, item.id, item.box) : next;
        return writePose(seeded, item.id, { flip: !on, turn: item.pose.turn });
      }, current),
    );
  }

  function toggleLayerLock(ids: string[]) {
    const locking = ids.some((id) => !doc.fixed?.[id]);
    commit((current) => setLayerLock(current, ids, locking));
  }

  function holdSymbols(items: ObjectPick[]) {
    const ids = items.map((item) => item.id).filter((id) => !id.startsWith("mark-") && !id.startsWith("icon:"));
    if (!ids.length) return;
    const edges = visibleEdges.map((edge) => ({ id: edge.id, from: edge.from, to: edge.to }));
    if (ids.every((id) => doc.locks?.[id])) {
      const at: Record<string, { x: number; y: number }> = {};
      for (const id of ids) {
        const node = sheet.nodes.find((item) => item.id === id);
        if (node) at[id] = { x: node.x, y: node.y };
      }
      commit((current) => unlockNodes(current, ids, at));
      return;
    }
    commit((current) => lockToCenter(current, ids, edges));
  }

  function rotatePicked(items: ObjectPick[]) {
    commit((current) =>
      items.reduce((next, item) => {
        const from = item.pose.turn ?? 0;
        const to = nextQuarter(from);
        return writePose(applyBox(next, item.id, quarterBox(item.box, from, to, sheet)), item.id, { flip: item.pose.flip, turn: to });
      }, current),
    );
  }

  function paintShape(patch: { fill?: string; border?: string; weight?: number; dash?: string; arrow?: ArrowEnds; radius?: number | "full" | { step: number } }) {
    const ids = new Set(shapeItems.map((item) => item.id));
    const { radius, ...look } = patch;
    commit((current) => ({
      ...current,
      marks: (current.marks ?? []).map((mark) => {
        if (!ids.has(mark.id)) return mark;
        const next = { ...mark, ...look };
        if (mark.shape !== "line") {
          delete next.dash;
          delete next.arrow;
        }
        if (!next.fill || next.fill.toLowerCase() === "#ffffff") delete next.fill;
        if (!next.border || next.border.toLowerCase() === "#202124") delete next.border;
        if (next.weight === undefined || next.weight === 1) delete next.weight;
        if (!next.dash) delete next.dash;
        if (!next.arrow || next.arrow === "none") delete next.arrow;
        if (radius !== undefined && mark.shape === "rectangle") {
          const limit = Math.min(mark.width ?? 128, mark.height ?? 72) / 2;
          const requested = radius === "full" ? limit : typeof radius === "number" ? radius : (mark.radius ?? 0) + radius.step;
          const rounded = Math.round(Math.min(Math.max(0, requested), limit));
          if (rounded > 0) next.radius = rounded;
          else delete next.radius;
        }
        return next;
      }),
    }));
  }

  function activeTextRange() {
    const range = textRange.current;
    if (!range || range.id !== editingTextId || range.end <= range.start) return null;
    return range;
  }

  function writeTextRuns(id: string, runsFor: (mark: Mark) => TextRun[]) {
    setTextRevision((revision) => revision + 1);
    commit((current) => ({
      ...current,
      marks: (current.marks ?? []).map((mark) => (mark.id === id && mark.shape === "text" ? fittedTextMark(packText(mark, runsFor(mark))) : mark)),
    }));
  }

  function paintText(patch: { color?: string; align?: TextAlign; bold?: boolean; leading?: number; tracking?: number; face?: TextFace | null }) {
    const range = activeTextRange();
    if (range && (patch.bold !== undefined || patch.color !== undefined) && patch.align === undefined && patch.leading === undefined && patch.tracking === undefined && patch.face === undefined && textItems.length === 1 && textItems[0]?.id === range.id) {
      writeTextRuns(range.id, (mark) => {
        const runs = textRuns(mark);
        if (patch.bold !== undefined) return styleTextRange(runs, range.start, range.end, { bold: !rangeBold(runs, range.start, range.end) });
        if (patch.color !== undefined) return styleTextRange(runs, range.start, range.end, { color: !patch.color || patch.color.toLowerCase() === "#202124" ? null : patch.color });
        return runs;
      });
      return;
    }
    const ids = new Set(textItems.map((item) => item.id));
    commit((current) => ({
      ...current,
      marks: (current.marks ?? []).map((mark) => {
        if (!ids.has(mark.id) || mark.shape !== "text") return mark;
        const styled = textRuns(mark).map((run) => {
          const next = { ...run };
          if (patch.bold !== undefined) {
            if (patch.bold) next.bold = true;
            else delete next.bold;
          }
          if (patch.color !== undefined) {
            if (patch.color && patch.color.toLowerCase() !== "#202124") next.color = patch.color;
            else delete next.color;
          }
          return next;
        });
        const { face: _face, ...rest } = patch;
        const next = packText({ ...mark, ...rest, ...(patch.face === "serif" || patch.face === "mono" ? { face: patch.face } : {}) }, styled);
        if (!next.color || next.color.toLowerCase() === "#202124") delete next.color;
        if (!next.align || next.align === "center") delete next.align;
        if (!next.bold) delete next.bold;
        if (patch.leading !== undefined) {
          const leading = clampLeading(patch.leading);
          if (leading === 1.25) delete next.leading;
          else next.leading = leading;
        }
        if (patch.tracking !== undefined) {
          const tracking = clampTracking(patch.tracking);
          if (tracking === 0) delete next.tracking;
          else next.tracking = tracking;
        }
        if (patch.face !== undefined) {
          if (!patch.face || patch.face === "sans") delete next.face;
          else next.face = patch.face;
        }
        return fittedTextMark(next);
      }),
    }));
  }

  const merged = mergeMiddleRuns(
    visibleEdges.flatMap((edge) => {
      const from = nodeBox(edge.from);
      const to = nodeBox(edge.to);
      if (!from || !to) return [];
      const look = lookOf(edge);
      return [{ id: edge.id, color: look.stroke, dash: look.dash, points: shownRoute(edge.id, from, to).points }];
    }),
  );

  return (
    <div
      className="flex h-full min-h-0 flex-col bg-[#f4f6f8] text-[#202124]"
      onDragOver={(event) => {
        if (event.dataTransfer.types.includes("Files")) event.preventDefault();
      }}
      onDrop={onFileDrop}
    >
      <header className="relative z-50 flex h-14 shrink-0 items-center gap-2 border-b border-[#d0d7de] bg-white px-3">
        <img src={mifaLogo} alt="MIFA" className="pointer-events-none absolute top-1/2 left-1/2 z-0 h-12 w-auto -translate-x-1/2 -translate-y-1/2 select-none" />
        <div className="relative z-10 flex min-w-0 max-w-[calc(50%-5rem)] flex-1 items-center gap-2 overflow-hidden">
        <Button variant={archiveOpen ? "secondary" : "outline"} size="icon-sm" className="size-8 shrink-0" title={archiveOpen ? "Hide sidebar" : "Show sidebar"} aria-label={archiveOpen ? "Hide sidebar" : "Show sidebar"} aria-pressed={archiveOpen} onClick={() => setArchiveOpen((open) => !open)}>
          <PanelLeft />
        </Button>
        <nav aria-label="Sheet location" className="group/crumbs flex min-w-0 items-center">
          {crumbs.map((folder, index) => (
            <span key={folder.id} className="flex min-w-0 items-center">
              {index > 0 ? <span className="px-0.5 text-[13px] text-[#9aa0a6]">/</span> : null}
              <button type="button" title={folder.name} className="max-w-36 truncate rounded px-1 py-1 text-[13px] text-[#5f6368] hover:bg-[#f4f6f8] hover:text-[#202124]" onClick={() => revealInSidebar(folder.id)}>
                {folder.name}
              </button>
            </span>
          ))}
          <span className="px-0.5 text-[13px] text-[#9aa0a6]">/</span>
          {namingSheet ? (
            <Input
              aria-label="MIFA name"
              autoFocus
              value={project.name}
              onChange={(event) => patchProject("name", event.target.value)}
              onBlur={() => setNamingSheet(false)}
              onKeyDown={(event) => {
                if (event.key === "Enter") event.currentTarget.blur();
                if (event.key === "Escape") {
                  patchProject("name", nameBeforeRename.current);
                  setNamingSheet(false);
                }
              }}
              className="h-8 w-44 border-transparent px-1 font-medium focus-visible:ring-0"
            />
          ) : (
            <button type="button" title={project.name || "Untitled MIFA"} className="max-w-52 truncate rounded px-1 py-1 text-left text-[13px] font-medium hover:bg-[#f4f6f8]" onClick={() => setArchiveOpen(false)}>
              {project.name || "Untitled MIFA"}
            </button>
          )}
          {namingSheet ? null : (
            <button
              type="button"
              aria-label="Rename MIFA"
              title="Rename"
              className="flex size-6 shrink-0 items-center justify-center rounded text-[#9aa0a6] opacity-0 group-hover/crumbs:opacity-100 focus-visible:opacity-100 hover:text-[#202124]"
              onClick={() => {
                nameBeforeRename.current = project.name;
                setNamingSheet(true);
              }}
            >
              <Pencil className="size-3.5" />
            </button>
          )}
        </nav>
        {notice && !notice.startsWith("Saved ") ? <p className="truncate text-[12px] text-[#5f6368]">{notice}</p> : null}
        {doc.generated || (doc.flows.length > 0 && Object.keys(doc.positions).length * 2 < sheet.nodes.length) ? (
          <button
            type="button"
            className="mr-1 flex h-8 items-center rounded-md px-2 text-[13px] font-medium text-[#1b4f9c] hover:bg-[#e8f0fe]"
            title="Lay this sheet out again. Undo restores this arrangement."
            onClick={() => {
              setHistory((current) => commitHistory(current, regenerateLayout(current.present)));
              setSelectedNodeId(null);
              setSelectedEdgeId(null);
              setGroup([]);
            }}
          >
            Lay out again
          </button>
        ) : null}
        <Button variant="ghost" size="icon-sm" aria-label="Undo" title="Undo (⌘Z)" disabled={!history.past.length} onClick={undo}>
          <Undo2 />
        </Button>
        <Button variant="ghost" size="icon-sm" aria-label="Redo" title="Redo (⇧⌘Z)" disabled={!history.future.length} onClick={redo}>
          <Redo2 />
        </Button>
        </div>
        <div className="relative z-10 ml-auto flex min-w-0 max-w-[calc(50%-5rem)] items-center gap-1">
          {versionChanged ? (
            <button type="button" className="mr-1 flex h-8 items-center gap-1.5 rounded-md px-2 text-[13px] font-medium text-[#1b4f9c] hover:bg-[#e8f0fe]" onClick={saveCurrentVersion}>
              <Save className="size-3.5" />
              Save version
            </button>
          ) : (
            <div className="relative mr-1" ref={versionsRef}>
              {latestVersion ? (
                <button type="button" aria-expanded={versionsOpen} className="flex h-8 max-w-72 items-center truncate rounded-md px-2 text-[13px] text-[#5f6368] hover:bg-[#f4f6f8]" onClick={() => setVersionsOpen((open) => !open)}>
                  {versions.length === 1 ? "1 saved version" : `${versions.length} saved versions`}, last save {formatVersionDay(latestVersion.savedAt)}
                </button>
              ) : (
                <p className="truncate px-2 text-[13px] whitespace-nowrap text-[#5f6368]">No saved versions</p>
              )}
              {versionsOpen && latestVersion ? (
                <div className="absolute top-full right-0 z-50 mt-1 max-h-80 w-72 overflow-auto rounded-lg border border-[#d0d7de] bg-white p-1 shadow-lg" onPointerDown={(event) => event.stopPropagation()}>
                  {versions.map((version) => (
                    <div key={version.id} className="flex items-center gap-2 rounded-md px-2 py-1.5 hover:bg-[#f4f6f8]">
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[13px]">{version.name || "Untitled MIFA"}</p>
                        <p className="text-[11px] text-[#5f6368]">{formatVersionWhen(version.savedAt)}</p>
                      </div>
                      <button
                        type="button"
                        aria-label={`Restore ${version.name || "version"}`}
                        title="Restore"
                        className="flex size-6 shrink-0 items-center justify-center rounded text-[#5f6368] hover:text-[#202124]"
                        onClick={() => {
                          setVersionsOpen(false);
                          restoreSaved(version.id);
                        }}
                      >
                        <RotateCcw className="size-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              ) : null}
            </div>
          )}
          <div className="ml-1 flex items-center gap-0.5 rounded-lg bg-[#e8eaed] p-0.5">
            <Tip label={shareLock ? "This link is for looking only" : "Edit"}>
            <button
              type="button"
                aria-label="Edit"
                disabled={shareLock}
                className={cn("flex size-7 items-center justify-center rounded-md", mode === "design" ? "bg-white shadow-sm" : "text-[#5f6368]", shareLock && "cursor-default opacity-40")}
              onClick={() => {
                  if (shareLock) return;
                setMode("design");
                  setHover(null);
              }}
            >
                <PenLine className="size-4" />
            </button>
            </Tip>
            <Tip label="Preview">
            <button
              type="button"
                aria-label="Preview"
                className={cn("flex size-7 items-center justify-center rounded-md", mode === "preview" ? "bg-white shadow-sm" : "text-[#5f6368]")}
              onClick={() => setMode("preview")}
            >
                <Eye className="size-4" />
            </button>
            </Tip>
          </div>
          <div className="relative" ref={shareRef}>
            <button
              type="button"
              aria-label="Share"
              aria-expanded={shareOpen}
              title="Share this sheet"
              className={cn("flex h-8 items-center gap-1.5 rounded-md bg-[#1b4f9c] px-3 text-[13px] font-medium text-white", shareOpen && "bg-[#174ea6]")}
              onClick={() => setShareOpen((open) => !open)}
            >
              <Share2 className="size-3.5" />
              Share
            </button>
            {shareOpen ? (
              <div className="absolute top-full right-0 z-50 mt-1 w-72 rounded-lg border border-[#d0d7de] bg-white p-1 shadow-lg">
                <button type="button" className="block w-full rounded-md px-2 py-1.5 text-left hover:bg-[#e8eaed]" onClick={() => void copyShare("preview")}>
                  <span className="block text-sm font-medium">Preview link</span>
                  <span className="block text-[12px] text-[#5f6368]">A short link. Opens this sheet to look at.</span>
                </button>
                <button type="button" className="block w-full rounded-md px-2 py-1.5 text-left hover:bg-[#e8eaed]" onClick={() => void copyShare("edit")}>
                  <span className="block text-sm font-medium">Edit link</span>
                  <span className="block text-[12px] text-[#5f6368]">A short link. Opens this sheet ready to change.</span>
                </button>
                <button type="button" className="block w-full rounded-md px-2 py-1.5 text-left hover:bg-[#e8eaed]" onClick={downloadShareFile}>
                  <span className="block text-sm font-medium">File for chat</span>
                  <span className="block text-[12px] text-[#5f6368]">A small file to attach. Drop it on this page to open the sheet.</span>
                </button>
              </div>
            ) : null}
          </div>
        </div>
      </header>
      <div className="relative flex min-h-0 flex-1">
      {archiveOpen || mode === "design" ? (
      <div className="relative flex h-full shrink-0" style={{ width: (archiveOpen ? sidebarWidth : 0) + (mode === "design" ? 64 : 0) }}>
      {archiveOpen ? (
        <div ref={sidebarRef} aria-label={mode === "preview" ? "Folders and flows" : "Folders and layers"} className="relative flex h-full min-h-0 shrink-0 flex-col overflow-hidden border-r border-[#d0d7de] bg-white pb-11" style={{ width: sidebarWidth }}>
          <div className="flex min-h-0 flex-col" style={mode === "design" || doc.flows.length ? { height: foldersHeight, maxHeight: "calc(100% - 140px)" } : { flex: 1 }}>
            <ArchivePanel
              archive={archive}
              browseFolderId={browseFolderId && findArchiveFolder(archive, browseFolderId) ? browseFolderId : archive.openFolderId}
              onBrowse={setBrowseFolderId}
              onOpen={openStoredMifa}
              onAddFolder={createFolder}
              onRenameFolder={(folderId, name) => applyArchive(renameFolder(archiveRef.current, folderId, name), false)}
              onRemoveFolder={deleteStoredFolder}
              onAddMifa={createMifa}
              onMoveMifa={moveStoredMifa}
              onMoveFolder={moveStoredFolder}
              onRemoveMifa={deleteStoredMifa}
              reveal={sidebarReveal}
            />
          </div>
          {mode === "design" || doc.flows.length > 0 ? (
            <>
              <div
                role="separator"
                aria-orientation="horizontal"
                aria-label={mode === "preview" ? "Resize folders and flows" : "Resize folders and layers"}
                className="flex h-2 shrink-0 cursor-row-resize items-center hover:bg-[#e8f0fe]"
                onPointerDown={(event) => {
                  const handle = event.currentTarget;
                  const startY = event.clientY;
                  const start = foldersHeight;
                  handle.setPointerCapture(event.pointerId);
                  handle.onpointermove = (move) => {
                    const room = (sidebarRef.current?.clientHeight ?? 480) - 140;
                    setFoldersHeight(Math.min(room, Math.max(120, start + move.clientY - startY)));
                  };
                  handle.onpointerup = () => {
                    handle.onpointermove = null;
                    handle.onpointerup = null;
                  };
                }}
              >
                <div className="h-px w-full bg-[#d0d7de]" />
              </div>
              <div className="flex min-h-[120px] min-w-0 flex-1 flex-col">
                {mode === "preview" ? (
                  <FlowPanel
                    flows={doc.flows}
                    hidden={hidden}
                    pinned={pinned?.flowIds ?? []}
                    onToggle={(id) => toggleHidden([id])}
                    onShow={(flow) => {
                      setHidden((current) => {
                        if (!current[flow.id]) return current;
                        const next = { ...current };
                        delete next[flow.id];
                        return next;
                      });
                      const node = sheet.nodes.find((item) => item.flowIds.includes(flow.id));
                      if (node) showFlow({ id: node.id, label: node.label, flowIds: node.flowIds }, true);
                    }}
                  />
                ) : (
                <LayerPanel
                  sections={layerSections}
                  selected={group.length ? group : selectedNodeId ? [selectedNodeId] : []}
                  fixed={doc.fixed}
                  hidden={hidden}
                  folded={layerFolded}
                  onToggleFold={(id) => setLayerFolded((current) => ({ ...current, [id]: !current[id] }))}
                  onToggleHidden={(id) => toggleHidden([id])}
                  onSelect={(id, extend) => {
                    if (extend) toggleSelection(id);
                    else {
                      setSelectedNodeId(id);
                      setGroup([id]);
                      setSelectedEdgeId(null);
                      setSelectedFlowId(sheet.nodes.find((node) => node.id === id)?.flowIds[0] ?? null);
                      setEditingTextId(null);
                      setLinkFrom(null);
                    }
                  }}
                  onLock={(id) => toggleLayerLock([id])}
                />
                )}
              </div>
            </>
          ) : null}
          <div
            role="separator"
            aria-orientation="vertical"
            aria-label="Resize sidebar"
            className="absolute top-0 right-0 z-10 h-full w-1.5 cursor-col-resize hover:bg-[#1b4f9c]/30"
            onPointerDown={(event) => {
              const handle = event.currentTarget;
              const startX = event.clientX;
              const start = sidebarWidth;
              handle.setPointerCapture(event.pointerId);
              handle.onpointermove = (move) => setSidebarWidth(Math.min(520, Math.max(200, start + move.clientX - startX)));
              handle.onpointerup = () => {
                handle.onpointermove = null;
                handle.onpointerup = null;
              };
            }}
          />
        </div>
      ) : null}
      {mode === "design" ? (
        <SymbolRail
          tool={tool}
          armed={armed}
          libraryOpen={libraryOpen}
          onSelect={() => actions.current.chooseTool("select")}
          onHand={() => actions.current.chooseTool("hand")}
          onSymbols={() => {
            setDropAt(null);
            setReplaceIds([]);
            setLibraryOpen((open) => !open);
          }}
          onBasic={(next) => actions.current.chooseTool(next)}
        />
      ) : null}
      <AccountBar wide={archiveOpen} open={accountOpen} onToggle={() => setAccountOpen((open) => !open)} />
      </div>
      ) : null}
      {libraryOpen && mode === "design" ? (
        <div className="absolute top-0 bottom-0 z-40 w-[680px] border-r border-[#d0d7de] bg-white shadow-lg" style={{ left: (archiveOpen ? sidebarWidth : 0) + 64 }}>
          <SymbolLibrary
            heading={replaceIds.length ? "Replace symbol" : "Symbols"}
            armedId={armed?.id ?? null}
            onClose={() => {
              setDropAt(null);
              setReplaceIds([]);
              setLibraryOpen(false);
            }}
            onPick={(item) => {
              if (replaceIds.length) {
                replaceSymbol(replaceIds, item);
                return;
              }
              const at = dropAt;
              setDropAt(null);
              setLibraryOpen(false);
              if (at && !item.link) {
                placeChosen(item, at);
                return;
              }
              chooseLibrary(item);
            }}
            onDrop={(item, client) => {
              if (replaceIds.length) {
                replaceSymbol(replaceIds, item);
                return;
              }
              const viewport = viewportRef.current;
              const hit = document.elementFromPoint(client.clientX, client.clientY);
              if (!viewport || !hit || !viewport.contains(hit)) return;
              const point = sheetPoint(client);
              const size = sizeOnSheet(item) ?? chosenSize(item);
              placeChosen(item, { x: point.x - size.width / 2, y: point.y - size.height / 2 });
            }}
          />
        </div>
      ) : null}
      <div className="flex min-h-0 min-w-0 flex-1 flex-col">
      {mode === "design" && (binding || linkFrom || textItems.length || shapeItems.length || symbolItems.length || selectedEdge || (group.length > 1 && picked.some(Boolean))) ? (
        <div ref={formatBarRef} className="flex min-h-11 shrink-0 flex-wrap items-center border-b border-[#d0d7de] bg-white">
          {group.length > 1 && picked.filter(Boolean).length > 1 && !binding && !linkFrom ? <AlignButtons onAlign={alignPicked} /> : null}
          {binding ? (
            <div className="flex items-center gap-3 px-3 text-sm">
              Click the {bindTarget(binding.column)?.role === "line" ? "line" : "symbol"} this {FLOW_COLUMNS.find((column) => column.key === binding.column)?.header ?? "cell"} should use.
              <button type="button" className="font-medium text-[#1b4f9c]" onClick={() => setBinding(null)}>
                Cancel
              </button>
            </div>
          ) : linkFrom ? (
            <div className="flex items-center gap-3 px-3 text-sm">
              {linkFrom.side ? "Click anywhere along the side this line should reach." : "Click anywhere along the side this line should leave."}
              <button type="button" className="font-medium text-[#1b4f9c]" onClick={() => setLinkFrom(null)}>
                Cancel
              </button>
            </div>
          ) : textItems.length ? (
            <TextStyleBar
              onMouseDownCapture={() => {
                const range = textSelection();
                textRange.current = editingTextId && range && range.end > range.start ? { id: editingTextId, start: range.start, end: range.end } : null;
              }}
              color={sameValue(textItems.map((item) => (item.color ?? "#202124").toLowerCase())) ?? ""}
              align={sameValue(textItems.map((item) => item.align ?? "center"))}
              bold={textItems.every((item) => item.bold)}
              size={sameValue(textItems.map((item) => item.font ?? 14))}
              leading={sameValue(textItems.map((item) => item.leading ?? 1.25))}
              tracking={sameValue(textItems.map((item) => item.tracking ?? 0))}
              face={sameValue(textItems.map((item) => item.face ?? "sans"))}
              onSmaller={() => stepTextSize(textItems, 4 / 5)}
              onLarger={() => stepTextSize(textItems, 5 / 4)}
              onSize={(font) => setTextSize(textItems, font)}
              onLeading={(leading) => paintText({ leading })}
              onTracking={(tracking) => paintText({ tracking })}
              onFace={(face) => paintText({ face })}
              onAlign={(align) => paintText({ align })}
              onBold={() => paintText({ bold: !textItems.every((item) => item.bold) })}
              onColor={(color) => paintText({ color })}
            />
          ) : shapeItems.length ? (
            <ShapeStyleBar
              line={shapeItems.every((item) => (doc.marks ?? []).some((mark) => mark.id === item.id && mark.shape === "line"))}
              fill={sameValue(shapeItems.map((item) => (item.fill ?? "#ffffff").toLowerCase())) ?? ""}
              border={sameValue(shapeItems.map((item) => (item.border ?? "#202124").toLowerCase())) ?? ""}
              weight={sameValue(shapeItems.map((item) => item.weight ?? 1))}
              dash={sameValue(shapeItems.map((item) => item.dash ?? "")) ?? ""}
              arrow={sameValue(shapeItems.map((item) => item.arrow ?? "none")) ?? ""}
              round={shapeItems.every((item) => (doc.marks ?? []).some((mark) => mark.id === item.id && mark.shape === "rectangle"))}
              radius={sameValue(shapeItems.map((item) => item.radius ?? 0))}
              oval={shapeItems.every((item) => (item.radius ?? 0) >= Math.min(item.box.width, item.box.height) / 2 - 0.5)}
              onFill={(fill) => paintShape({ fill })}
              onBorder={(border) => paintShape({ border, ...(shapeItems.every((item) => (item.weight ?? 1) === 0) ? { weight: 1 } : {}) })}
              onWeight={(weight) => paintShape({ weight })}
              onDash={(dash) => paintShape({ dash })}
              onArrow={(arrow) => paintShape({ arrow })}
              onRadius={(radius) => paintShape({ radius })}
              onRounder={() => paintShape({ radius: { step: 2 } })}
              onSharper={() => paintShape({ radius: { step: -2 } })}
              onOval={() => paintShape({ radius: "full" })}
            />
          ) : symbolItems.length ? (
            <SymbolStyleBar
              variations={(() => {
                const family = symbolFamily(symbolItems[0]?.artwork);
                if (!family || symbolItems.some((item) => symbolFamily(item.artwork)?.id !== family.id)) return null;
                return family.variations;
              })()}
              variation={sameValue(symbolItems.map((item) => item.artwork ?? ""))}
              onVariation={(artwork) => varySymbols(symbolItems, artwork)}
              flipped={symbolItems.every((item) => item.pose.flip)}
              size={sameValue(symbolItems.map((item) => symbolPercent(item.box, item.natural.width, item.pose.turn)))}
              onSmaller={() => resizePicked(symbolItems, 4 / 5)}
              onLarger={() => resizePicked(symbolItems, 5 / 4)}
              onSize={(percent) => setSymbolSize(symbolItems, percent)}
              onFlip={() => flipPicked(symbolItems)}
              onRotate={() => rotatePicked(symbolItems)}
              color={sameValue(symbolItems.map((item) => (item.color ?? "#202124").toLowerCase())) ?? ""}
              onColor={(color) => {
                commit((current) =>
                  symbolItems.reduce((next, item) => {
                    const seeded = item.id.startsWith("icon:") && !next.icons?.[item.id.slice(5)] ? applyBox(next, item.id, item.box) : next;
                    return writeInk(seeded, item.id, color);
                  }, current),
                );
              }}
              locked={flowSymbols ? symbolItems.every((item) => doc.locks?.[item.id]) : null}
              onLock={() => holdSymbols(symbolItems)}
            />
          ) : selectedEdge ? (
            <LineStyleBar
              dash={lookOf(selectedEdge).dash}
              color={lookOf(selectedEdge).stroke}
              arrow={arrowOnScreen(lookOf(selectedEdge).arrow, screenArrow(selectedEdge))}
              onDash={(dash) => paintEdge({ dash })}
              onColor={(color) => paintEdge({ color })}
              onArrow={(arrow) => paintEdge({ arrow: arrowOnScreen(arrow, screenArrow(selectedEdge)) })}
            />
          ) : null}
        </div>
      ) : null}
      <div
        ref={viewportRef}
        className={cn(
          "relative min-h-0 flex-1 overflow-hidden",
          mode === "design" && tool === "hand" && "cursor-grab [&_button]:cursor-grab [&_[data-canvas-controls]_button]:cursor-pointer",
        )}
        style={{ touchAction: "none" }}
        onPointerDown={onViewportPointerDown}
      >
        <div className="absolute top-0 left-0" style={{ left: view.pan.x + sheet.x * view.zoom, top: view.pan.y + sheet.y * view.zoom }}>
        <div
          ref={sheetRef}
            className={cn(
              "relative bg-white shadow-sm select-none",
              mode === "design" && (tool === "add" || tool === "text" || tool === "rectangle" || tool === "ellipse" || tool === "line") && "cursor-crosshair",
            )}
          style={{
              width: sheetWidth,
              height: sheetHeight,
              // Zooming in redraws the sheet so lines stay sharp. Zooming out uses a
              // scale instead: the browser will not shrink text below its minimum size,
              // so a zoom would leave the labels sitting on top of the symbols.
              ...(view.zoom < 1
                ? { transform: `scale(${view.zoom})`, transformOrigin: "0 0" }
                : { zoom: view.zoom }),
            backgroundImage: "radial-gradient(#d5dbe3 1px, transparent 1px)",
            backgroundSize: "16px 16px",
          }}
            onPointerDown={onSheetPointerDown}
            onContextMenu={(event) => mode === "design" && openMenu(event, null)}
        >
          <TitleBlock project={project} />
            <div className="absolute" style={{ left: -sheet.x, top: -sheet.y, width: sheetWidth, height: sheetHeight }}>
            <div className="pointer-events-none absolute inset-0">
              {layers.back.map((id) => renderPiece(id))}
            </div>
            <svg className="absolute inset-0 z-[3] h-full w-full overflow-visible" style={{ pointerEvents: "none" }}>
            <defs>
                {[...new Set(visibleEdges.map((edge) => lookOf(edge).stroke))].map((color) => (
                  <g key={color}>
                    <marker id={`arrow-end-${markerId(color)}`} markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                      <path d="M0,0 L8,4 L0,8 Z" fill={color} />
                </marker>
                    <marker id={`arrow-start-${markerId(color)}`} markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto-start-reverse">
                      <path d="M0,0 L8,4 L0,8 Z" fill={color} />
                    </marker>
                  </g>
              ))}
            </defs>
              {merged.trunks.map((trunk, index) => {
                if (trunk.edgeIds.every((id) => pieceHidden("edge", id))) return null;
                const boxes = lineIcons.filter((icon) => trunk.edgeIds.includes(icon.edgeId));
                const d = strokeAround(
                  [
                    { x: trunk.x1, y: trunk.y1 },
                    { x: trunk.x2, y: trunk.y2 },
                  ],
                  boxes,
                );
                if (!d) return null;
                const hot = Boolean(activePath && trunk.edgeIds.some((id) => activePath.edges.has(id)));
                const solid = trunk.edgeIds.some((id) => opacityFor("edge", id) === 1);
                return (
                  <path
                    key={`trunk-${trunk.color}-${index}`}
                    d={d}
                    fill="none"
                    stroke={trunk.color}
                    strokeWidth={hot ? 2.4 / Math.max(view.zoom, 0.05) : 1.7}
                    strokeDasharray={trunk.dash || undefined}
                    strokeLinejoin="miter"
                    strokeLinecap="butt"
                    strokeMiterlimit={2}
                    style={{ pointerEvents: "none", opacity: solid ? 1 : 0.05, transition: "opacity 140ms ease" }}
                  />
                );
              })}
              {visibleEdges.map((edge) => {
                const from = nodeBox(edge.from);
                const to = nodeBox(edge.to);
              if (!from || !to) return null;
                const route = shownRoute(edge.id, from, to);
                const style = lookOf(edge);
                const selected = selectedEdgeId === edge.id;
                const marker = markerId(style.stroke);
                const strokeWidth = activePath?.edges.has(edge.id) ? 2.4 / Math.max(view.zoom, 0.05) : 1.7;
                const icons = lineIcons.filter((icon) => icon.edgeId === edge.id);
                const snapped = merged.points.get(edge.id) ?? route.points;
                const skip = selected ? new Set<number>() : merged.skip.get(edge.id) ?? new Set<number>();
                const painted = selected ? route.points : snapped;
                const drawn = pathSkipping(painted, skip, icons) || route.path;
                const hit = strokeAround(painted, icons) || route.path;
              return (
                <g
                  key={edge.id}
                  style={{ opacity: opacityFor("edge", edge.id), transition: "opacity 140ms ease", pointerEvents: pieceHidden("edge", edge.id) ? "none" : "auto" }}
                    onPointerEnter={() => showFlow({ id: edge.id, label: edge.label || "Line", flowIds: edge.flowIds })}
                    onPointerLeave={() => showFlow(null)}
                >
                  <path
                    d={hit || route.path}
                      role="button"
                      aria-label={`${edge.kind === "empty" ? "Empty return" : edge.kind === "information" ? "Information" : "Material"} line${edge.label ? `, ${edge.label}` : ""}`}
                      fill="none"
                      stroke="#202124"
                      strokeOpacity={0}
                      strokeWidth={uiPx(view.zoom, 22)}
                      strokeLinecap="butt"
                      style={{ pointerEvents: "stroke", cursor: mode === "design" && tool === "select" ? "grab" : undefined }}
                      onPointerDown={(event) => onEdgePointerDown(event, edge.id)}
                      onContextMenu={(event) => mode === "design" && openEdgeMenu(event, edge.id, null)}
                    >
                      {mode === "design" ? <title>Right-click for line options</title> : null}
                    </path>
                    {selected ? <path d={strokeAround(route.points, icons) || route.path} fill="none" stroke="#1b4f9c" strokeWidth={uiPx(view.zoom, 6)} opacity={0.2} style={{ pointerEvents: "none" }} /> : null}
                    <path
                      d={drawn || route.path}
                    fill="none"
                    stroke={style.stroke}
                      strokeWidth={strokeWidth}
                      strokeDasharray={style.dash || undefined}
                      strokeLinejoin="miter"
                      strokeLinecap="butt"
                      strokeMiterlimit={2}
                      style={{ pointerEvents: "none" }}
                      markerEnd={style.arrow === "end" || style.arrow === "both" ? `url(#arrow-end-${marker})` : undefined}
                      markerStart={style.arrow === "start" || style.arrow === "both" ? `url(#arrow-start-${marker})` : undefined}
                  />
                    {style.arrow && style.arrow !== "none"
                      ? cornerArrowHeads(painted, style.arrow !== "start").map((head, index) => (
                          <polygon key={`turn-${index}`} points={turnArrowPoints(head, 11, 8, strokeWidth, 0.5 / (Math.max(view.zoom, 0.05) * (window.devicePixelRatio || 1)))} fill={style.stroke} style={{ pointerEvents: "none" }} />
                        ))
                      : null}
                </g>
              );
            })}
          </svg>
            <div className="pointer-events-none absolute inset-0 z-[2]">
            {layers.front.map((id) => renderPiece(id))}
            </div>
            {mode === "design" && tool === "select" && selectedNodeId && !doc.fixed?.[selectedNodeId] && !doc.locks?.[selectedNodeId] ? (
              <ResizeHandles
                zoom={view.zoom}
                box={boxFor(sheet.nodes, marks, selectedNodeId, lineIcons)}
                handles={
                  sheet.nodes.find((node) => node.id === selectedNodeId)?.symbol === "production" ||
                  marks.find((mark) => mark.id === selectedNodeId)?.symbol === "production" ||
                  linePattern(marks.find((mark) => mark.id === selectedNodeId)?.artwork)
                    ? ["n", "s"]
                    : undefined
                }
                onResizeStart={(handle, event) => {
                  const box = boxFor(sheet.nodes, marks, selectedNodeId, lineIcons);
                  if (!box) return;
                  event.stopPropagation();
                  event.preventDefault();
                  const shaped = marks.find((mark) => mark.id === selectedNodeId);
                  const node = sheet.nodes.find((item) => item.id === selectedNodeId);
                  const drawnLine = shaped?.shape === "line";
                  const basic = shaped?.shape === "rectangle" || shaped?.shape === "ellipse";
                  const writing = shaped?.shape === "text";
                  const stretch = node?.symbol === "production" || shaped?.symbol === "production" || linePattern(shaped?.artwork);
                  resizeRef.current = {
                    id: selectedNodeId,
                    handle,
                    x: event.clientX,
                    y: event.clientY,
                    box,
                    origin: doc,
                    moved: false,
                    circle: shaped?.shape === "ellipse",
                    ratio: basic || drawnLine || stretch || writing ? undefined : box.width / Math.max(box.height, 1),
                    minWidth: drawnLine ? 2 : basic ? 16 : writing ? 8 : stretch ? 40 : 8,
                    minHeight: drawnLine ? 2 : basic ? 16 : writing ? 8 : stretch ? 40 : 8,
                    ...(writing ? { text: { font: shaped.font ?? 14, runs: shaped.runs } } : {}),
                  };
                  event.currentTarget.setPointerCapture(event.pointerId);
                }}
              />
            ) : null}
            {mode === "design"
              ? boxesRef.current
                  .filter((item) => {
                    if (item.id.startsWith("icon:")) return false;
                    if ((doc.marks ?? []).some((mark) => mark.id === item.id && mark.shape === "line")) return false;
                    if (selectedEdge && (item.id === selectedEdge.from || item.id === selectedEdge.to)) return true;
                    return Boolean(linkFrom) || item.id === selectedNodeId;
                  })
                  .map((item) => {
                    const lineEnd = selectedEdge && !linkFrom && (item.id === selectedEdge.from || item.id === selectedEdge.to);
                    const fromBox = selectedEdge ? nodeBox(selectedEdge.from) : null;
                    const toBox = selectedEdge ? nodeBox(selectedEdge.to) : null;
                    const aimed = lineEnd && fromBox && toBox ? shownRoute(selectedEdge.id, fromBox, toBox) : null;
                    const hint = lineEnd && item.id === selectedEdge?.from ? "Leave from this side" : lineEnd && item.id === selectedEdge?.to ? "Arrive on this side" : "Draw a line";
                    return (
                    <EdgePorts
                      key={`port-${item.id}`}
                      id={item.id}
                      box={item}
                      zoom={view.zoom}
                      armed={!linkFrom && (item.id === selectedNodeId || Boolean(lineEnd))}
                      revealed={Boolean(linkFrom) && portHover === item.id}
                      reach={Boolean(linkFrom)}
                      chosen={linkFrom?.id === item.id ? linkFrom.side ?? null : aimed && item.id === selectedEdge?.from ? aimed.from.side : aimed && item.id === selectedEdge?.to ? aimed.to.side : null}
                      hint={hint}
                      onConnect={(side, event) => {
                        if (lineEnd && selectedEdge) {
                          aimLine(selectedEdge.id, item.id === selectedEdge.from ? "from" : "to", side);
                          return;
                        }
                        onPort(item.id, side, sheetPoint(event));
                      }}
                      onHover={(over) => setPortHover((current) => (over ? item.id : current === item.id ? null : current))}
                    />
                    );
                  })
              : null}
            {groupOutline ? (
              <>
                <div className="pointer-events-none absolute z-20 border border-[#1b4f9c]" style={{ left: groupOutline.x, top: groupOutline.y, width: groupOutline.width, height: groupOutline.height }} />
                {mode === "design" && tool === "select" ? (
                  <ResizeHandles
                    zoom={view.zoom}
                    box={groupOutline}
                    handles={groupStretchOnly ? ["n", "s"] : undefined}
                    onResizeStart={(handle, event) => {
                      const boxes = boxesRef.current.filter((box) => group.includes(box.id) && !doc.locks?.[box.id] && !doc.fixed?.[box.id]);
                      const outline = unionBox(boxes);
                      if (!outline || boxes.length < 2) return;
                      event.stopPropagation();
                      event.preventDefault();
                      resizeRef.current = {
                        id: boxes[0].id,
                        handle,
                        x: event.clientX,
                        y: event.clientY,
                        box: outline,
                        origin: doc,
                        moved: false,
                        circle: false,
                        minWidth: 16,
                        minHeight: 16,
                        members: Object.fromEntries(boxes.map((box) => [box.id, { x: box.x, y: box.y, width: box.width, height: box.height }])),
                      };
                      event.currentTarget.setPointerCapture(event.pointerId);
                    }}
                  />
                ) : null}
              </>
            ) : null}
            {marquee && (marquee.width > 0 || marquee.height > 0) ? (
              <div className="pointer-events-none absolute z-30 border border-[#1b4f9c] bg-[#1b4f9c]/10" style={{ left: marquee.x, top: marquee.y, width: marquee.width, height: marquee.height }} />
            ) : null}
            {lineDraft && lineDraft.width > 0 ? (
              <svg className="pointer-events-none absolute z-30 overflow-visible" style={{ left: lineDraft.x, top: lineDraft.y }} width={lineDraft.width} height={lineDraft.height} aria-hidden="true">
                <line {...lineEnds(lineDraft.width, lineDraft.height, lineDraft.flip, 2)} stroke="#202124" strokeLinecap="round" />
              </svg>
            ) : null}
            {mode === "design" && tool === "select"
              ? visibleEdges.flatMap((edge) => {
                  if (pieceHidden("edge", edge.id)) return [];
                  const from = nodeBox(edge.from);
                  const to = nodeBox(edge.to);
                  if (!from || !to) return [];
                  const route = shownRoute(edge.id, from, to);
                  const selected = edge.id === selectedEdgeId;
                  const arrow = lookOf(edge).arrow;
                  const start = route.points[0];
                  const end = route.points[route.points.length - 1];
                  const heads: { key: string; at: { x: number; y: number }; index: number; label: string }[] = [];
                  if (arrow === "start" || arrow === "both") heads.push({ key: "start", at: arrowSeat(start, route.points[1] ?? end), index: -2, label: "Move line start" });
                  else if (selected) heads.push({ key: "start", at: start, index: -2, label: "Move line start" });
                  if (arrow === "end" || arrow === "both") heads.push({ key: "end", at: arrowSeat(end, route.points[route.points.length - 2] ?? start), index: -3, label: "Move line end" });
                  else if (selected) heads.push({ key: "end", at: end, index: -3, label: "Move line end" });
                  const corners = selected ? (route.corners.length ? route.corners : [route.handle]) : [];
                  const grip = uiPx(view.zoom, selected ? 18 : 16);
                  const mark = uiPx(view.zoom, selected ? 10 : 8);
                  const hair = uiPx(view.zoom, 1);
                  const lineName = `${edge.kind === "empty" ? "Empty return" : edge.kind === "information" ? "Information" : "Material"} line${edge.label ? `, ${edge.label}` : ""}`;
                  const hits = visibleSegments(route.points, lineIcons.filter((icon) => icon.edgeId === edge.id)).map((segment, index) => {
                    const dx = segment.x2 - segment.x1;
                    const dy = segment.y2 - segment.y1;
                    const length = Math.hypot(dx, dy);
                    if (length < 2) return null;
                    return (
                      <div
                        key={`${edge.id}-hit-${index}`}
              role="button"
                        aria-label={lineName}
                        title="Drag to move this line. Right-click for line options."
                        className="absolute z-[15] cursor-grab active:cursor-grabbing"
              style={{
                          left: (segment.x1 + segment.x2) / 2,
                          top: (segment.y1 + segment.y2) / 2,
                          width: length,
                          height: uiPx(view.zoom, 22),
                          transform: `translate(-50%, -50%) rotate(${(Math.atan2(dy, dx) * 180) / Math.PI}deg)`,
                        }}
                        onPointerDown={(event) => onEdgePointerDown(event, edge.id)}
                        onContextMenu={(event) => openEdgeMenu(event, edge.id, null)}
                      />
                    );
                  });
                  return [
                    ...hits,
                    ...heads.map((head) => (
                      <div
                        key={`${edge.id}-${head.key}`}
                        aria-label={head.label}
                        title="Drag the arrow around the symbol to change the side it points to."
                        className="absolute z-30 flex -translate-x-1/2 -translate-y-1/2 cursor-grab items-center justify-center active:cursor-grabbing"
                        style={{ left: head.at.x, top: head.at.y, width: grip, height: grip }}
                        onPointerDown={(event) => onEdgePointerDown(event, edge.id, head.index)}
                      >
                        {selected ? (
                          <span className="rounded-sm border border-[#1b4f9c] bg-white" style={{ width: mark, height: mark, borderWidth: hair }} />
                        ) : (
                          <span className="rounded-full hover:bg-[#1b4f9c]/20" style={{ width: mark, height: mark }} />
                        )}
                      </div>
                    )),
                    ...corners.map((corner, index) => (
                      <div
                        key={`${edge.id}-corner-${index}`}
                        aria-label="Move corner"
                        title={route.corners.length ? "Drag to move this corner. Double-click to remove it." : "Drag to bend this line. Right-click for line options."}
                        className="absolute z-20 -translate-x-1/2 -translate-y-1/2 cursor-grab rounded-full border border-[#1b4f9c] bg-white active:cursor-grabbing"
                        style={{ left: corner.x, top: corner.y, width: mark, height: mark, borderWidth: hair }}
                        onPointerDown={(event) => onEdgePointerDown(event, edge.id, index)}
                        onContextMenu={(event) => openEdgeMenu(event, edge.id, route.corners.length ? index : null)}
                      />
                    )),
                  ];
                })
              : null}
            {lineIcons.map((icon) => (
              <div
                key={icon.id}
              role="button"
              tabIndex={0}
                aria-label={icon.art.name}
                className={cn("absolute z-[12]", mode === "design" && tool === "select" && !doc.fixed?.[icon.id] && "cursor-grab active:cursor-grabbing")}
                style={{ left: icon.x, top: icon.y, width: icon.width, height: icon.height, opacity: opacityFor("edge", icon.edgeId), pointerEvents: pieceHidden("edge", icon.edgeId) ? "none" : undefined }}
                onPointerEnter={() => {
                  const edge = visibleEdges.find((item) => item.id === icon.edgeId);
                  if (edge) showFlow({ id: edge.id, label: edge.label || "Line", flowIds: edge.flowIds });
                }}
                onPointerLeave={() => showFlow(null)}
                onPointerDown={(event) => {
                  if (event.button !== 0) return;
                  if (spaceRef.current || (mode === "design" && tool === "hand")) return;
                  if (mode === "preview") {
                    event.stopPropagation();
                    const edge = visibleEdges.find((item) => item.id === icon.edgeId);
                    showFlow({ id: icon.edgeId, label: edge?.label || "Line", flowIds: edge?.flowIds ?? [] }, true);
                    return;
                  }
                  if (mode === "design" && tool === "line") {
                    event.stopPropagation();
                    beginLine(sheetPoint(event), event);
                    return;
                  }
                  if (mode === "design" && (tool === "text" || tool === "rectangle" || tool === "ellipse")) {
                    event.stopPropagation();
                    placeBasic(tool, sheetPoint(event));
                    return;
                  }
                  if (mode === "design" && tool === "add") {
                    event.stopPropagation();
                    placeChosen(armed, sheetPoint(event));
                    return;
                  }
                  if (mode !== "design" || (tool !== "select" && !binding)) return;
                  event.stopPropagation();
                  if (binding) {
                    const under = bindTarget(binding.column)?.role === "symbol" ? nodeUnder(event.clientX, event.clientY) : null;
                    if (under) {
                      useBinding(under);
                      return;
                    }
                    const edge = visibleEdges.find((item) => item.id === icon.edgeId);
                    if (edge) useBinding(edge);
                    return;
                  }
                  setSelectedEdgeId(null);
                  setLinkFrom(null);
                  if (event.shiftKey || event.metaKey || event.ctrlKey) {
                    event.preventDefault();
                    toggleSelection(icon.id);
                    return;
                  }
                  beginMove(icon.id, sheetPoint(event), icon, { x: event.clientX, y: event.clientY });
                  event.currentTarget.setPointerCapture(event.pointerId);
                }}
              onPointerMove={onNodePointerMove}
              onPointerUp={onNodePointerUp}
              >
                <Posed width={icon.width} height={icon.height} pose={icon}>
                  <VectorArt art={icon.art} width={innerSize(icon.width, icon.height, icon.turn).width} height={innerSize(icon.width, icon.height, icon.turn).height} selected={selectedNodeId === icon.id || group.includes(icon.id)} ink={icon.color} zoom={view.zoom} />
                </Posed>
            </div>
          ))}
          <svg className="pointer-events-none absolute inset-0 z-10 h-full w-full overflow-visible">
              {visibleEdges.map((edge) => {
                const caption = edge.label
                  .split(" · ")
                  .map((part) => part.trim())
                  .filter((part) => part && !transportArtwork(part))
                  .join(" · ");
                if (!caption) return null;
                const from = nodeBox(edge.from);
                const to = nodeBox(edge.to);
              if (!from || !to) return null;
                const route = shownRoute(edge.id, from, to);
                const textWidth = Math.max(28, caption.length * 6.4 + 12);
              return (
                <g key={edge.id} transform={`translate(${route.label.x} ${route.label.y})`} style={{ opacity: opacityFor("edge", edge.id), pointerEvents: pieceHidden("edge", edge.id) ? "none" : undefined }}>
                  <rect x={-textWidth / 2} y={-10} width={textWidth} height={18} rx={3} fill="#fff" stroke="#d0d7de" />
                  <text y={3} textAnchor="middle" fill="#202124" fontSize={11} fontFamily="inherit">
                      {caption}
                  </text>
                </g>
              );
            })}
          </svg>
            </div>
            <div className="pointer-events-none absolute bottom-4 left-4 flex items-center gap-2 rounded-md border border-[#d0d7de] bg-white/95 px-1.5 py-1">
              <LineGlyph kind="material" title="Material" />
              <LineGlyph kind="information" title="Information" />
              <LineGlyph kind="empty" title="Empty return" />
          </div>
            {mode === "design" && tool !== "hand" ? <SheetEdges zoom={view.zoom} onResizeStart={onSheetEdge} /> : null}
        </div>
        </div>
        <div data-canvas-controls className="absolute right-3 bottom-3 z-50 flex w-8 flex-col items-stretch gap-2">
          <div className="flex flex-col overflow-hidden rounded-lg border border-[#d0d7de] bg-white shadow-sm">
            <Tip label="Zoom in">
              <button type="button" aria-label="Zoom in" className="flex h-8 w-full items-center justify-center text-[#202124] hover:bg-[#f4f6f8]" onClick={() => zoomBy(1.15)}>
                <Plus className="size-4" />
              </button>
            </Tip>
            <Tip label="Reset zoom">
              <button
                type="button"
                className="flex h-5 w-full items-center justify-center border-y border-[#d0d7de] text-[9px] leading-none font-medium tabular-nums text-[#5f6368] hover:bg-[#f4f6f8]"
                aria-label="Reset zoom"
                onClick={() => {
                  const next = { zoom: 1, pan: { x: 32, y: 16 } };
                  viewRef.current = next;
                  setView(next);
                }}
              >
                {Math.round(view.zoom * 100)}
              </button>
            </Tip>
            <Tip label="Zoom out">
              <button type="button" aria-label="Zoom out" className="flex h-8 w-full items-center justify-center text-[#202124] hover:bg-[#f4f6f8]" onClick={() => zoomBy(1 / 1.15)}>
                <Minus className="size-4" />
              </button>
            </Tip>
          </div>
          {mode === "design" && !dataOpen ? (
            <Button variant="outline" size="icon-sm" className="size-8 bg-white shadow-sm" title="Show the data bar" aria-label="Show data bar" aria-pressed={false} onClick={() => setDataOpen(true)}>
              <PanelBottom />
            </Button>
          ) : null}
        </div>
        {previewFocus ? <FlowNote sheet={sheet} hover={previewFocus} links={drawnEdges} /> : null}
      </div>

      {mode === "design" && dataOpen ? (
        <section className="relative flex shrink-0 flex-col border-t border-[#d0d7de] bg-white" style={{ height: dataHeight }}>
        <div
          role="separator"
          aria-orientation="horizontal"
          aria-label="Resize data bar"
          title="Drag to resize the data bar"
          className="absolute -top-1 right-0 left-0 z-20 h-2 cursor-row-resize hover:bg-[#1b4f9c]/30"
          onPointerDown={(event) => {
            event.preventDefault();
            const handle = event.currentTarget;
            const startY = event.clientY;
            const start = dataHeight;
            handle.setPointerCapture(event.pointerId);
            handle.onpointermove = (move) => setDataHeight(Math.min(720, Math.max(160, start + startY - move.clientY)));
            handle.onpointerup = () => {
              handle.onpointermove = null;
              handle.onpointerup = null;
            };
          }}
        />
        <div className="flex items-center gap-1.5 overflow-x-auto border-b border-[#d0d7de] px-3 py-1.5">
          <Field label="Plant" value={project.plant} onChange={(value) => patchProject("plant", value)} width="w-40" />
          <Field label="Shop" value={project.shop} onChange={(value) => patchProject("shop", value)} width="w-36" />
          <label className="relative grid h-8 w-[5.5rem] shrink-0 content-center rounded-lg border border-[#d0d7de] bg-white px-1.5 focus-within:border-[#1b4f9c] focus-within:ring-3 focus-within:ring-[#1b4f9c]/30">
            <span className="truncate text-[9px] leading-[10px] font-medium tracking-wide text-[#5f6368] uppercase">Scenario</span>
            <select
              aria-label="Scenario"
              value={project.scenario}
              onChange={(event) => patchProject("scenario", event.target.value)}
              className="h-[13px] w-full appearance-none bg-transparent pr-3 text-left text-[13px] leading-[13px] text-[#202124] outline-none"
            >
              {["Current", "Future", "Ideal"].map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-1 bottom-1 size-3 text-[#5f6368]" />
          </label>
          <Field label="veh/h" value={project.rate} onChange={(value) => patchProject("rate", value)} width="w-16" />
          <Field label="Shifts" value={project.shifts} onChange={(value) => patchProject("shifts", value)} width="w-14" />
          <Field label="veh/day" value={project.perDay} onChange={(value) => patchProject("perDay", value)} width="w-[4.5rem]" />
          <Field label="Diversity" value={project.diversity} onChange={(value) => patchProject("diversity", value)} width="w-44" />
          <Field label="Updated" value={project.updated} onChange={(value) => patchProject("updated", value)} width="w-28" />
          <div className="ml-auto flex shrink-0 items-center gap-1">
              <input
                ref={fileRef}
                type="file"
                accept=".xlsx,.xls,.mifa"
                className="hidden"
                onChange={(event) => {
                  const file = event.target.files?.[0];
                  event.target.value = "";
                  if (file) void onImport(file);
                }}
              />
              <Button variant="outline" size="icon-sm" className="size-8" title="Import Excel" aria-label="Import Excel" onClick={() => fileRef.current?.click()}>
                <Upload />
              </Button>
              <Button variant="outline" size="icon-sm" className="size-8" title="Export Excel" aria-label="Export Excel" onClick={() => downloadWorkbook(doc)}>
                <Download />
              </Button>
              <Button variant="outline" size="icon-sm" className="size-8" title="Add flow" aria-label="Add flow" onClick={addFlow}>
                <Plus />
              </Button>
              <Button variant="secondary" size="icon-sm" className="size-8" title="Hide the data bar" aria-label="Hide data bar" aria-pressed onClick={() => setDataOpen(false)}>
                <PanelBottom />
              </Button>
          </div>
        </div>
        <div data-sheet-data="" className="min-h-0 flex-1 overflow-auto">
          <table className="min-h-full border-collapse text-left text-[12px]">
            <thead className="sticky top-0 z-10 bg-[#f4f6f8]">
              <tr>
                {FLOW_GROUPS.map((group) => (
                  <th key={group.name} colSpan={group.count} className="border-r border-b border-[#d0d7de] px-2 py-1 text-[10px] font-semibold tracking-wide text-[#5f6368] uppercase">
                    {group.name}
                  </th>
                ))}
                <th className="border-b border-[#d0d7de]" />
              </tr>
              <tr>
                {FLOW_COLUMNS.map((column) => (
                    <th
                      key={column.key}
                      title={column.header}
                      className={cn(
                        "border-r border-b border-[#d0d7de] px-2 py-1 font-medium whitespace-nowrap text-[#202124]",
                        tableFocus.column === column.key && "bg-[#c6dafc] text-[#174ea6]",
                      )}
                    >
                    {column.short}
                  </th>
                ))}
                <th className="border-b border-[#d0d7de] px-2 py-1" />
              </tr>
            </thead>
            <tbody>
              {doc.flows.map((flow) => {
                  const rowOn = tableFocus.flows.includes(flow.id);
                return (
                    <tr
                      key={flow.id}
                      className={cn(rowOn && "bg-[#e8f0fe]")}
                      onClick={() => {
                        setSelectedFlowId(flow.id);
                        setSelectedNodeId(null);
                        setSelectedEdgeId(null);
                        setGroup([]);
                      }}
                    >
                      {FLOW_COLUMNS.map((column) => {
                        const cellOn = rowOn && tableFocus.column === column.key;
                        return (
                          <td
                            key={column.key}
                            ref={
                              cellOn
                                ? (element) => {
                                    if (element && !tableCellRef.current) tableCellRef.current = element;
                                  }
                                : undefined
                            }
                            className={cn(
                              "group relative border-r border-b border-[#e6e9ed] px-1 py-0.5 align-middle",
                              bindTarget(column.key) && "pr-6",
                              tableFocus.column === column.key && "bg-[#e8f0fe]",
                              cellOn && "bg-[#c6dafc] outline outline-2 -outline-offset-2 outline-[#1b4f9c]",
                              binding?.flowId === flow.id && binding.column === column.key && "bg-[#d2e3fc]",
                            )}
                          >
                        <FlowCell flow={flow} column={column.key} onChange={(value) => patchFlow(flow.id, column.key, value)} />
                            {mode === "design" && bindTarget(column.key) ? (
                              <Tip label="Bind to a symbol">
                                <button
                                  type="button"
                                  aria-label={`Bind ${column.header}`}
                                  aria-pressed={binding?.flowId === flow.id && binding.column === column.key}
                                  className={cn(
                                    "absolute top-1/2 right-0.5 flex size-5 -translate-y-1/2 items-center justify-center rounded text-[#1b4f9c]",
                                    binding?.flowId === flow.id && binding.column === column.key
                                      ? "bg-[#1b4f9c] text-white"
                                      : "opacity-0 group-hover:opacity-100 hover:bg-[#e8f0fe]",
                                  )}
                                  onClick={(event) => {
                                    event.stopPropagation();
                                    setSelectedFlowId(flow.id);
                                    setSelectedNodeId(null);
                                    setSelectedEdgeId(null);
                                    setGroup([]);
                                    setLinkFrom(null);
                                    setTool("select");
                                    setArmed(null);
                                    setBinding({ flowId: flow.id, column: column.key });
                                    setNotice("");
                                  }}
                                >
                                  <Link2 className="size-3" />
                                </button>
                              </Tip>
                            ) : null}
                      </td>
                        );
                      })}
                    <td className="border-b border-[#e6e9ed] px-1">
                        <Tip label="Delete flow">
                          <button type="button" aria-label="Delete flow" className="flex size-6 items-center justify-center rounded text-[#c5221f] hover:bg-[#c5221f]/10" onClick={() => deleteFlow(flow.id)}>
                            <Trash2 className="size-3.5" />
                      </button>
                        </Tip>
                    </td>
                  </tr>
                );
              })}
              <tr aria-hidden="true" className="h-full">
                {FLOW_COLUMNS.map((column) => (
                  <td key={column.key} className="border-r border-[#e6e9ed]" />
                ))}
                <td />
              </tr>
            </tbody>
          </table>
        </div>
      </section>
      ) : null}
      </div>
      </div>
      {menu ? (
        <div
          className="fixed z-50 w-52 rounded-lg border border-[#d0d7de] bg-white py-1 shadow-lg"
          style={{ left: menu.x, top: menu.y }}
          onPointerDown={(event) => event.stopPropagation()}
        >
          {menu.edgeId ? (
            <>
              <MenuItem label="Add a corner" onClick={() => menu.edgeId && editLine(menu.edgeId, (from, to, bend) => addLineCorner(from, to, bend, menu.at))} />
              {menu.corner !== null ? (
                <MenuItem label="Remove this corner" onClick={() => menu.edgeId && menu.corner !== null && editLine(menu.edgeId, (from, to, bend) => removeLineCorner(from, to, bend, menu.corner!))} />
              ) : lineCorners(menu.edgeId).length ? (
                <MenuItem
                  label="Remove nearest corner"
                  onClick={() => {
                    const edgeId = menu.edgeId;
                    if (!edgeId) return;
                    const corners = lineCorners(edgeId);
                    let nearest = 0;
                    let distance = Infinity;
                    corners.forEach((corner, index) => {
                      const gap = Math.hypot(corner.x - menu.at.x, corner.y - menu.at.y);
                      if (gap < distance) {
                        distance = gap;
                        nearest = index;
                      }
                    });
                    editLine(edgeId, (start, end, bend) => removeLineCorner(start, end, bend, nearest));
                  }}
                />
              ) : null}
              {doc.bends?.[menu.edgeId] ? <MenuItem label="Reset the line" onClick={() => menu.edgeId && editLine(menu.edgeId, () => null)} /> : null}
              {(doc.links ?? []).some((link) => link.id === menu.edgeId) ? (
                <MenuItem
                  label="Delete line"
                  onClick={() => {
                    const edgeId = menu.edgeId;
                    if (!edgeId) return;
                    commit((current) => {
                      const bends = { ...(current.bends ?? {}) };
                      delete bends[edgeId];
                      return { ...current, links: (current.links ?? []).filter((link) => link.id !== edgeId), bends };
                    });
                    setMenu(null);
                    setSelectedEdgeId(null);
                  }}
                />
              ) : null}
            </>
          ) : null}
          {!menu.edgeId && menu.id && linkFrom && linkFrom.id !== menu.id ? <MenuItem label="Connect the line here" onClick={() => { const id = menu.id; setMenu(null); if (id) finishLink(linkFrom.id, id); }} /> : null}
          {!menu.edgeId && menu.id ? <MenuItem label="Draw a line" onClick={() => { const id = menu.id; setMenu(null); if (!id) return; setLinkFrom({ id }); setSelectedNodeId(id); setGroup([id]); setSelectedEdgeId(null); setTool("select"); }} /> : null}
          {!menu.edgeId && menu.id && replaceTargets(menu.id).length ? (
            <MenuItem
              label="Replace symbol"
              onClick={() => {
                const id = menu.id;
                setMenu(null);
                if (!id) return;
                const ids = replaceTargets(id);
                if (!ids.length) return;
                setReplaceIds(ids);
                setDropAt(null);
                setArmed(null);
                setLinkFrom(null);
                setLibraryOpen(true);
                setTool("select");
              }}
            />
          ) : null}
          {!menu.edgeId && menu.id && group.includes(menu.id) && group.length > 1 ? <AlignMenu onAlign={alignPicked} /> : null}
          {!menu.edgeId && menu.id && groupOffer(menu.id).canGroup ? <MenuItem label="Group" shortcut={commandKey("G")} onClick={() => actions.current.groupSelection()} /> : null}
          {!menu.edgeId && menu.id && groupOffer(menu.id).canUngroup ? <MenuItem label="Ungroup" shortcut={commandKey("⇧G")} onClick={() => actions.current.ungroupSelection()} /> : null}
          {!menu.edgeId && menu.id ? <MenuItem label="Copy" onClick={() => actions.current.copy()} /> : null}
          {!menu.edgeId && menu.id ? (
            <MenuItem
              label={(group.includes(menu.id) && group.length > 1 ? group : [menu.id]).every((id) => doc.fixed?.[id]) ? "Unlock" : "Lock"}
              onClick={() => {
                const id = menu.id;
                if (!id) return;
                toggleLayerLock(group.includes(id) && group.length > 1 ? group : [id]);
                setMenu(null);
              }}
            />
          ) : null}
          {!menu.edgeId && canPaste ? <MenuItem label="Paste" shortcut={commandKey("V")} onClick={() => actions.current.paste(menu.at)} /> : null}
          {!menu.edgeId && canPaste ? <MenuItem label="Paste in place" shortcut={commandKey("⇧V")} onClick={() => actions.current.paste("place")} /> : null}
          {!menu.edgeId && menu.id ? <MenuItem label="Bring to front" onClick={() => menu.id && restack(menu.id, "front")} /> : null}
          {!menu.edgeId && menu.id ? <MenuItem label="Send to back" onClick={() => menu.id && restack(menu.id, "back")} /> : null}
          {!menu.edgeId && menu.id ? <MenuItem label="Delete" onClick={() => menu.id && deleteSymbol(menu.id)} /> : null}
          {!menu.edgeId && !menu.id && linkFrom ? <MenuItem label="Cancel line" onClick={() => { setLinkFrom(null); setMenu(null); }} /> : null}
          {!menu.edgeId && !menu.id ? <MenuItem label="Add symbol" onClick={() => { setDropAt(menu.at); setMenu(null); setLibraryOpen(true); setTool("select"); setArmed(null); setLinkFrom(null); }} /> : null}
        </div>
      ) : null}
      {repeatLink ? (
        <div className="fixed inset-0 z-[90] flex items-center justify-center bg-[#202124]/25 p-6" onPointerDown={() => setRepeatLink(null)}>
          <div role="dialog" aria-labelledby="repeat-link-title" aria-modal="true" className="w-full max-w-sm rounded-lg border border-[#d0d7de] bg-white p-4 shadow-lg" onPointerDown={(event) => event.stopPropagation()}>
            <p id="repeat-link-title" className="text-sm text-[#202124]">{repeatLink.message}</p>
            <p className="mt-1 text-[13px] text-[#5f6368]">Add another line between them?</p>
            <div className="mt-4 flex justify-end gap-2">
              <Button variant="outline" onClick={() => setRepeatLink(null)}>Cancel</Button>
              <button type="button" className="h-8 rounded-lg bg-[#1b4f9c] px-3 text-sm font-medium text-white hover:bg-[#163e7a]" onClick={() => { const pending = repeatLink; setRepeatLink(null); placeLink(pending.fromId, pending.toId, pending.fromSide, pending.toSide, pending.at, pending.fromAt); }}>Add the line</button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function commandKey(key: string) {
  const mac = typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform);
  return mac ? `⌘${key}` : `Ctrl+${key.replace("⇧", "Shift+")}`;
}

const OBJECT_ALIGNS: { id: ObjectAlign; label: string; Icon: typeof AlignHorizontalJustifyStart }[] = [
  { id: "left", label: "Align left", Icon: AlignHorizontalJustifyStart },
  { id: "center", label: "Align center", Icon: AlignHorizontalJustifyCenter },
  { id: "right", label: "Align right", Icon: AlignHorizontalJustifyEnd },
  { id: "top", label: "Align top", Icon: AlignVerticalJustifyStart },
  { id: "middle", label: "Align middle", Icon: AlignVerticalJustifyCenter },
  { id: "bottom", label: "Align bottom", Icon: AlignVerticalJustifyEnd },
];

function AlignButtons({ onAlign }: { onAlign: (edge: ObjectAlign) => void }) {
  return (
    <div className="flex items-center gap-0.5 px-1">
      {OBJECT_ALIGNS.map((item) => (
        <Tip key={item.id} label={item.label}>
          <button type="button" aria-label={item.label} className="flex size-7 items-center justify-center rounded-md hover:bg-[#e8eaed]" onClick={() => onAlign(item.id)}>
            <item.Icon className="size-3.5" />
          </button>
        </Tip>
      ))}
      <span className="mx-1 h-5 w-px bg-[#d0d7de]" />
    </div>
  );
}

function AlignMenu({ onAlign }: { onAlign: (edge: ObjectAlign) => void }) {
  return (
    <div className="px-2 py-1">
      <p className="px-1 pb-1 text-[11px] font-medium text-[#5f6368]">Align</p>
      <div className="flex">
        {OBJECT_ALIGNS.map((item) => (
          <Tip key={item.id} label={item.label}>
            <button type="button" aria-label={item.label} className="flex size-7 items-center justify-center rounded-md hover:bg-[#e8f0fe]" onClick={() => onAlign(item.id)}>
              <item.Icon className="size-3.5" />
            </button>
          </Tip>
        ))}
      </div>
    </div>
  );
}

function MenuItem({ label, shortcut, onClick }: { label: string; shortcut?: string; onClick: () => void }) {
  return (
    <Tip label={shortcut ? `${label} (${shortcut})` : label}>
      <button type="button" className="flex w-full items-center justify-between gap-4 px-3 py-1.5 text-left text-sm hover:bg-[#e8f0fe]" onClick={onClick}>
        <span>{label}</span>
        {shortcut ? <span className="text-xs text-[#5f6368]">{shortcut}</span> : null}
      </button>
    </Tip>
  );
}

function endsOf(doc: MifaDocument, id: string) {
  const laid = buildSheet(doc);
  const linked = (doc.links ?? []).find((link) => link.id === id);
  const edge = laid.edges.find((item) => item.id === id);
  const fromId = edge?.from ?? linked?.from;
  const toId = edge?.to ?? linked?.to;
  if (!fromId || !toId) return null;
  const node = (nodeId: string): SheetNode | null => {
    const found = laid.nodes.find((item) => item.id === nodeId);
    if (found) return found;
    const mark = doc.marks?.find((item) => item.id === nodeId);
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
  };
  const from = node(fromId);
  const to = node(toId);
  if (!from || !to) return null;
  return { from, to };
}

function snapshotSymbol(
  doc: MifaDocument,
  nodes: SheetNode[],
  icons: { id: string; art: SymbolArt; x: number; y: number; width: number; height: number; flip?: boolean; turn?: QuarterTurn; color?: string }[],
  id: string,
): Mark | null {
  const mark = doc.marks?.find((item) => item.id === id);
  if (mark) return { ...mark };
  const node = nodes.find((item) => item.id === id);
  if (node) {
    const pose = doc.poses?.[id];
    return {
      id: node.id,
      name: node.label,
      symbol: node.symbol,
      x: node.x,
      y: node.y,
      width: node.width,
      height: node.height,
      ...(pose?.flip ? { flip: true } : {}),
      ...(pose?.turn ? { turn: pose.turn } : {}),
      ...(pose?.color ? { color: pose.color } : {}),
    };
  }
  const icon = icons.find((item) => item.id === id);
  if (!icon) return null;
  return {
    id: icon.id,
    name: icon.art.name,
    symbol: "rectangle",
    artwork: icon.art.id,
    x: icon.x,
    y: icon.y,
    width: icon.width,
    height: icon.height,
    ...(icon.flip ? { flip: true } : {}),
    ...(icon.turn ? { turn: icon.turn } : {}),
    ...(icon.color ? { color: icon.color } : {}),
  };
}

function fitOnSheet(x: number, y: number, width: number, height: number, page: SheetBox) {
  return {
    x: Math.min(Math.max(page.x, x), Math.max(page.x, page.x + page.width - width)),
    y: Math.min(Math.max(page.y, y), Math.max(page.y, page.y + page.height - height)),
  };
}

function fitBox(box: { x: number; y: number; width: number; height: number }, page: SheetBox) {
  const width = Math.min(box.width, page.width);
  const height = Math.min(box.height, page.height);
  return { ...fitOnSheet(box.x, box.y, width, height, page), width, height };
}

function boxFor(
  nodes: SheetNode[],
  marks: { id: string; symbol: SheetNode["symbol"]; x: number; y: number; width?: number; height?: number }[],
  id: string | null,
  icons: { id: string; x: number; y: number; width: number; height: number }[] = [],
) {
  if (!id) return null;
  const icon = icons.find((item) => item.id === id);
  if (icon) return { x: icon.x, y: icon.y, width: icon.width, height: icon.height };
  const node = nodes.find((item) => item.id === id);
  if (node) return { x: node.x, y: node.y, width: node.width, height: node.height };
  const mark = marks.find((item) => item.id === id);
  if (!mark) return null;
  return {
    x: mark.x,
    y: mark.y,
    width: mark.width ?? SYMBOL_SIZE[mark.symbol].width,
    height: mark.height ?? SYMBOL_SIZE[mark.symbol].height,
  };
}

function applyMembers(doc: MifaDocument, placed: Record<string, { x: number; y: number; width: number; height: number }>) {
  return Object.entries(placed).reduce((next, [id, box]) => applyBox(next, id, box), doc);
}

function applyBox(doc: MifaDocument, id: string, box: { x: number; y: number; width: number; height: number }): MifaDocument {
  if (id.startsWith("icon:")) {
    const key = id.slice(5);
    const prev = doc.icons?.[key];
    return { ...doc, icons: { ...doc.icons, [key]: { ...box, ...(prev?.flip ? { flip: true } : {}), ...(prev?.turn ? { turn: prev.turn } : {}), ...(prev?.color ? { color: prev.color } : {}), ...(prev?.artwork ? { artwork: prev.artwork } : {}), ...(prev?.placed === false ? { placed: false as const } : {}), ...(prev?.placed === true ? { placed: true as const } : {}) } } };
  }
  if (id.startsWith("mark-")) {
    return { ...doc, marks: (doc.marks ?? []).map((mark) => (mark.id === id ? { ...mark, ...box } : mark)) };
  }
  return {
    ...doc,
    positions: { ...doc.positions, [id]: { x: box.x, y: box.y } },
    sizes: { ...(doc.sizes ?? {}), [id]: { width: box.width, height: box.height } },
  };
}

const RESIZE_HANDLES = ["nw", "n", "ne", "e", "se", "s", "sw", "w"] as const;

/** A length inside the zoomed sheet that stays the same size on screen. */
function uiPx(zoom: number, px: number) {
  return px / Math.max(zoom, 0.05);
}

function ResizeHandles({
  box,
  handles,
  zoom,
  onResizeStart,
}: {
  box: { x: number; y: number; width: number; height: number } | null;
  handles?: readonly (typeof RESIZE_HANDLES)[number][];
  zoom: number;
  onResizeStart: (handle: string, event: ReactPointerEvent<HTMLDivElement>) => void;
}) {
  if (!box) return null;
  const size = uiPx(zoom, 10);
  const border = uiPx(zoom, 1);
  const cursor: Record<(typeof RESIZE_HANDLES)[number], string> = {
    nw: "nwse-resize",
    se: "nwse-resize",
    ne: "nesw-resize",
    sw: "nesw-resize",
    n: "ns-resize",
    s: "ns-resize",
    e: "ew-resize",
    w: "ew-resize",
  };
  const point: Record<(typeof RESIZE_HANDLES)[number], { left: number; top: number }> = {
    nw: { left: box.x, top: box.y },
    n: { left: box.x + box.width / 2, top: box.y },
    ne: { left: box.x + box.width, top: box.y },
    e: { left: box.x + box.width, top: box.y + box.height / 2 },
    se: { left: box.x + box.width, top: box.y + box.height },
    s: { left: box.x + box.width / 2, top: box.y + box.height },
    sw: { left: box.x, top: box.y + box.height },
    w: { left: box.x, top: box.y + box.height / 2 },
  };
  return (
    <>
      {(handles ?? RESIZE_HANDLES).map((handle) => (
        <Tip key={handle} label="Resize">
          <div
            aria-label={`Resize ${handle}`}
            className="absolute z-20 -translate-x-1/2 -translate-y-1/2 rounded-sm border border-[#1b4f9c] bg-white"
            style={{ left: point[handle].left, top: point[handle].top, width: size, height: size, borderWidth: border, cursor: cursor[handle] }}
            onPointerDown={(event) => onResizeStart(handle, event)}
          />
        </Tip>
      ))}
    </>
  );
}

type LayerBranch = { id: string; name: string; children: LayerBranch[] };
type LayerSection = { id: string; title: string; rows: LayerBranch[] };

function pieceName(id: string, nodes: SheetNode[], marks: Mark[], icons: { id: string; name: string }[]) {
  const node = nodes.find((item) => item.id === id);
  if (node) return node.label || "Symbol";
  const icon = icons.find((item) => item.id === id);
  if (icon) return icon.name;
  const mark = marks.find((item) => item.id === id);
  if (!mark) return "Layer";
  if (mark.name.trim()) return mark.name.trim();
  if (mark.shape === "text") return "Text";
  if (mark.shape === "ellipse") return "Circle";
  if (mark.shape === "line") return "Line";
  if (mark.shape === "rectangle") return "Rectangle";
  return mark.artwork ? "Symbol" : "Layer";
}

function flowTitle(flow: Flow) {
  const number = flow.flowNumber.trim() || "—";
  const detail = [flow.packaging, flow.supplier.trim()].filter(Boolean).join(" ");
  return detail ? `Flow ${number} · ${detail}` : `Flow ${number}`;
}

function buildLayerSections(
  flows: Flow[],
  nodes: SheetNode[],
  marks: Mark[],
  icons: { id: string; edgeId: string; name: string }[],
  edges: { id: string; flowIds: string[] }[],
  boxes: { id: string; x: number; y: number; width: number; height: number }[],
  paint: string[],
): LayerSection[] {
  const parent = containerOf(boxes);
  const children = new Map<string, string[]>();
  for (const [id, host] of parent) {
    const list = children.get(host) ?? [];
    list.push(id);
    children.set(host, list);
  }
  const rank = new Map(paint.map((id, index) => [id, index]));
  const frontFirst = (ids: string[]) => [...ids].sort((a, b) => (rank.get(b) ?? 0) - (rank.get(a) ?? 0));
  const tree = (id: string): LayerBranch => ({
    id,
    name: pieceName(id, nodes, marks, icons),
    children: frontFirst(children.get(id) ?? []).map(tree),
  });
  const claimed = new Set<string>();
  const claim = (id: string) => {
    if (claimed.has(id)) return;
    claimed.add(id);
    for (const child of children.get(id) ?? []) claim(child);
  };
  const sections: LayerSection[] = [];
  for (const flow of flows) {
    const roots = nodes.filter((node) => node.flowIds.includes(flow.id) && !parent.has(node.id) && !claimed.has(node.id)).map((node) => node.id);
    const onLines = icons
      .filter((icon) => edges.find((edge) => edge.id === icon.edgeId)?.flowIds.includes(flow.id) && !parent.has(icon.id) && !claimed.has(icon.id))
      .map((icon) => icon.id);
    const rows = [...roots, ...frontFirst(onLines)];
    if (!rows.length) continue;
    rows.forEach(claim);
    sections.push({ id: flow.id, title: flowTitle(flow), rows: rows.map(tree) });
  }
  const loose = frontFirst(boxes.map((box) => box.id).filter((id) => !claimed.has(id) && !parent.has(id)));
  if (loose.length) sections.push({ id: "sheet", title: "On the sheet", rows: loose.map(tree) });
  return sections;
}

function FlowPanel({
  flows,
  hidden,
  pinned,
  onToggle,
  onShow,
}: {
  flows: Flow[];
  hidden: Record<string, true>;
  pinned: string[];
  onToggle: (id: string) => void;
  onShow: (flow: Flow) => void;
}) {
  const concealed = flows.filter((flow) => hidden[flow.id]).length;
  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="flex h-9 shrink-0 items-center justify-between border-b border-[#d0d7de] px-3">
        <p className="text-[11px] font-semibold tracking-wide text-[#5f6368] uppercase">Flows</p>
        {concealed ? (
          <button type="button" className="text-[12px] font-medium text-[#1b4f9c] hover:underline" onClick={() => flows.forEach((flow) => hidden[flow.id] && onToggle(flow.id))}>
            Show all
          </button>
        ) : null}
      </div>
      <div className="min-h-0 flex-1 overflow-auto py-1">
        {flows.map((flow) => {
          const title = flowTitle(flow);
          const off = Boolean(hidden[flow.id]);
          const on = pinned.includes(flow.id);
          return (
            <div key={flow.id} className={cn("group flex items-center pr-1", on ? "bg-[#e8f0fe]" : "hover:bg-[#f4f6f8]", off && "opacity-45")}>
              <button type="button" className={cn("min-w-0 flex-1 truncate py-1.5 pl-3 text-left text-[13px]", on && "font-medium text-[#174ea6]")} onClick={() => onShow(flow)}>
                {title}
              </button>
              <button type="button" aria-label={off ? `Show ${title}` : `Hide ${title}`} aria-pressed={off} className="flex size-6 shrink-0 items-center justify-center rounded text-[#5f6368] hover:text-[#202124]" onClick={() => onToggle(flow.id)}>
                {off ? <EyeOff className="size-3.5" /> : <Eye className="size-3.5" />}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function LayerPanel({
  sections,
  selected,
  fixed,
  hidden,
  folded,
  onToggleFold,
  onToggleHidden,
  onSelect,
  onLock,
}: {
  sections: LayerSection[];
  selected: string[];
  fixed?: Record<string, true>;
  hidden: Record<string, true>;
  folded: Record<string, boolean>;
  onToggleFold: (id: string) => void;
  onToggleHidden: (id: string) => void;
  onSelect: (id: string, extend: boolean) => void;
  onLock: (id: string) => void;
}) {
  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="flex h-9 shrink-0 items-center border-b border-[#d0d7de] px-2">
        <p className="text-[11px] font-semibold tracking-wide text-[#5f6368] uppercase">Layers</p>
      </div>
      <div className="min-h-0 flex-1 overflow-auto py-1">
        {sections.length ? (
          sections.map((section) => (
            <section key={section.id}>
              <p className="px-3 pt-2 pb-1 text-[10px] font-semibold tracking-wide text-[#5f6368] uppercase">{section.title}</p>
              {section.rows.map((row) => (
                <LayerBranchRow key={row.id} row={row} depth={0} selected={selected} fixed={fixed} hidden={hidden} folded={folded} onToggleFold={onToggleFold} onToggleHidden={onToggleHidden} onSelect={onSelect} onLock={onLock} />
              ))}
            </section>
          ))
        ) : (
          <p className="px-3 py-2 text-sm text-[#5f6368]">Nothing on the sheet yet.</p>
        )}
      </div>
    </div>
  );
}

function LayerBranchRow({
  row,
  depth,
  selected,
  fixed,
  hidden,
  folded,
  onToggleFold,
  onToggleHidden,
  onSelect,
  onLock,
}: {
  row: LayerBranch;
  depth: number;
  selected: string[];
  fixed?: Record<string, true>;
  hidden: Record<string, true>;
  folded: Record<string, boolean>;
  onToggleFold: (id: string) => void;
  onToggleHidden: (id: string) => void;
  onSelect: (id: string, extend: boolean) => void;
  onLock: (id: string) => void;
}) {
  const open = !folded[row.id];
  const on = selected.includes(row.id);
  const locked = Boolean(fixed?.[row.id]);
  const off = Boolean(hidden[row.id]);
  return (
    <>
      <div className={cn("group flex items-center pr-1", on ? "bg-[#e8f0fe]" : "hover:bg-[#f4f6f8]", off && "opacity-45")} style={{ paddingLeft: 8 + depth * 14 }}>
        {row.children.length ? (
          <button type="button" aria-label={open ? `Collapse ${row.name}` : `Expand ${row.name}`} className="flex size-5 shrink-0 items-center justify-center rounded text-[#5f6368]" onClick={() => onToggleFold(row.id)}>
            {open ? <ChevronDown className="size-3.5" /> : <ChevronRight className="size-3.5" />}
          </button>
        ) : (
          <span className="size-5 shrink-0" />
        )}
        <button type="button" className={cn("min-w-0 flex-1 truncate py-1 text-left text-[13px]", on && "font-medium text-[#174ea6]")} onClick={(event) => onSelect(row.id, event.shiftKey || event.metaKey || event.ctrlKey)}>
          {row.name}
        </button>
        <button type="button" aria-label={off ? `Show ${row.name}` : `Hide ${row.name}`} aria-pressed={off} className="flex size-6 shrink-0 items-center justify-center rounded text-[#5f6368] hover:text-[#202124]" onClick={() => onToggleHidden(row.id)}>
          {off ? <EyeOff className="size-3.5" /> : <Eye className="size-3.5" />}
        </button>
        <button type="button" aria-label={locked ? `Unlock ${row.name}` : `Lock ${row.name}`} aria-pressed={locked} className={cn("flex size-6 shrink-0 items-center justify-center rounded", locked ? "text-[#1b4f9c]" : "text-[#9aa0a6] hover:text-[#202124]")} onClick={() => onLock(row.id)}>
          {locked ? <Lock className="size-3.5" /> : <LockOpen className="size-3.5" />}
        </button>
      </div>
      {open ? row.children.map((child) => <LayerBranchRow key={child.id} row={child} depth={depth + 1} selected={selected} fixed={fixed} hidden={hidden} folded={folded} onToggleFold={onToggleFold} onToggleHidden={onToggleHidden} onSelect={onSelect} onLock={onLock} />) : null}
    </>
  );
}

function SymbolRail({
  tool,
  armed,
  libraryOpen,
  onSelect,
  onHand,
  onSymbols,
  onBasic,
}: {
  tool: Tool;
  armed: LibraryItem | null;
  libraryOpen: boolean;
  onSelect: () => void;
  onHand: () => void;
  onSymbols: () => void;
  onBasic: (tool: "text" | "rectangle" | "ellipse" | "line") => void;
}) {
  const hint =
    tool === "hand"
      ? "Drag to move around the sheet. Hold Space to do that from any other tool."
      : tool === "add"
      ? "Click the sheet once to place it. Select returns after that."
      : tool === "text"
        ? "Click to place text, even on a symbol. Select returns after that."
        : tool === "line"
          ? "Drag a straight line, or click for a short one. Select returns after that."
          : tool === "rectangle" || tool === "ellipse"
            ? "Click the sheet once to place the shape. Select returns after that."
            : armed?.link
            ? `Click a side, then another symbol. The line is ${armed.name}.`
            : "Drag to move a symbol. Click a side to draw a line.";
  return (
    <aside className="flex w-16 shrink-0 flex-col items-center border-r border-[#d0d7de] bg-white pt-2 pb-14">
      <RailButton label="Hand" shortcut="H" active={tool === "hand"} onClick={onHand}>
        <Hand />
      </RailButton>
      <RailButton label="Select" shortcut="V" active={tool === "select"} onClick={onSelect}>
        <MousePointer2 />
      </RailButton>
      <RailButton label="Symbols" active={libraryOpen} onClick={onSymbols}>
        <Shapes />
      </RailButton>
      <RailButton label="Text" shortcut="T" active={tool === "text"} onClick={() => onBasic("text")}>
        <Type />
      </RailButton>
      <RailButton label="Rect" title="Rectangle" shortcut="R" active={tool === "rectangle"} onClick={() => onBasic("rectangle")}>
        <Square />
      </RailButton>
      <RailButton label="Circle" title="Circle" shortcut="O" active={tool === "ellipse"} onClick={() => onBasic("ellipse")}>
        <Circle />
      </RailButton>
      <RailButton label="Line" shortcut="L" active={tool === "line"} onClick={() => onBasic("line")}>
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <line x1="2.5" y1="13" x2="13.5" y2="3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      </RailButton>
      <div className="mt-auto flex flex-col items-center gap-2 px-1.5 pb-2">
        {armed ? (
          <div className="flex flex-col items-center gap-1" title={armed.name}>
            {armed.artwork && linePattern(armed.artwork) ? (
              <ProductionLineArt width={18} height={52} pattern={linePattern(armed.artwork) ?? "sequence"} />
            ) : armed.artwork && ART_BY_ID[armed.artwork] ? (
              <VectorArt art={ART_BY_ID[armed.artwork]} {...fittedArt(ART_BY_ID[armed.artwork], 40, 30)} />
            ) : armed.link ? (
              <LineGlyph kind={armed.link.kind} />
            ) : armed.symbol === "production" ? (
              <ProductionLineArt width={18} height={52} />
            ) : (
              <SymbolShape symbol={armed.symbol} width={40} height={30} />
            )}
            <span className="text-center text-[10px] leading-tight text-[#202124]">{armed.name}</span>
          </div>
        ) : null}
        <p className="text-center text-[10px] leading-snug text-[#5f6368]">{hint}</p>
      </div>
    </aside>
  );
}

const SYMBOL_NAV: { id: string; name: string; children?: { id: string; name: string }[] }[] = [
  { id: "Process", name: "Process" },
  { id: "Inventories", name: "Inventories" },
  { id: "Material", name: "Material" },
  { id: "Information", name: "Information" },
  { id: "Others", name: "Others" },
  { id: "SPECIFICS", name: "SPECIFICS" },
  { id: "SPECIF_DESIGN", name: "SPECIF_DESIGN" },
];

function chosenSize(item: LibraryItem) {
  if (item.artwork && linePattern(item.artwork)) return productionLineBox();
  if (item.artwork && ART_BY_ID[item.artwork]) return artBox(ART_BY_ID[item.artwork]);
  return SYMBOL_SIZE[item.symbol];
}

function artLibraryItem(art: SymbolArt): LibraryItem {
  const family = art.folder === "Inventories" || art.folder === "Material" || art.folder === "Information" ? art.folder : "Process";
  return { id: `art:${art.id}`, name: art.name, fr: art.folder, family, symbol: "rectangle", artwork: art.id };
}

function libraryTile(drawing: LibraryDrawing): LibraryItem {
  if (drawing.shape === "it") return { id: drawing.key, name: drawing.name, fr: "Système d'information", family: "Information", symbol: "it", stamp: "it" };
  const art = ART_BY_ID[drawing.artId];
  if (!art) return { id: drawing.key, name: drawing.name, fr: drawing.folder, family: "Process", symbol: "rectangle", artwork: drawing.artId };
  return { ...artLibraryItem(art), id: drawing.key, name: drawing.name };
}

function SymbolLibrary({
  heading = "Symbols",
  armedId,
  onPick,
  onDrop,
  onClose,
}: {
  heading?: string;
  armedId: string | null;
  onPick: (item: LibraryItem) => void;
  onDrop: (item: LibraryItem, client: { clientX: number; clientY: number }) => void;
  onClose: () => void;
}) {
  const [folder, setFolder] = useState("Process");
  const [query, setQuery] = useState("");
  const [browsing, setBrowsing] = useState<string | null>(null);
  const [ghost, setGhost] = useState<{ item: LibraryItem; x: number; y: number } | null>(null);
  const drag = useRef<{ item: LibraryItem; x: number; y: number; moved: boolean } | null>(null);
  const swallowClick = useRef(false);
  const q = query.trim().toLowerCase();
  const drawings = browsing ? familyDrawings(browsing, SYMBOL_ART) : libraryDrawings(SYMBOL_ART, folder, q);
  const browsingFamily = browsing ? symbolFamily(drawings[0]?.artId) : null;

  useEffect(() => {
    if (!ghost) return;
    const previous = document.body.style.cursor;
    document.body.style.cursor = "grabbing";
    return () => {
      document.body.style.cursor = previous;
    };
  }, [ghost]);

  function onTilePointerDown(event: ReactPointerEvent<HTMLButtonElement>, item: LibraryItem) {
    if (event.button !== 0) return;
    drag.current = { item, x: event.clientX, y: event.clientY, moved: false };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function onTilePointerMove(event: ReactPointerEvent<HTMLButtonElement>) {
    const current = drag.current;
    if (!current) return;
    if (!current.moved && Math.hypot(event.clientX - current.x, event.clientY - current.y) < 4) return;
    current.moved = true;
    setGhost({ item: current.item, x: event.clientX, y: event.clientY });
  }

  function onTilePointerUp(event: ReactPointerEvent<HTMLButtonElement>) {
    const current = drag.current;
    drag.current = null;
    setGhost(null);
    if (!current?.moved) return;
    swallowClick.current = true;
    onDrop(current.item, { clientX: event.clientX, clientY: event.clientY });
  }

  return (
    <div className="flex h-full flex-col bg-white">
      <div className="flex items-center justify-between border-b border-[#d0d7de] px-3 py-2">
        <span className="text-sm font-medium">{heading}</span>
        <Tip label="Close symbols">
          <button type="button" aria-label="Close symbols" className="flex size-7 items-center justify-center rounded-md hover:bg-[#e8eaed]" onClick={onClose}>
            <X className="size-4" />
          </button>
        </Tip>
      </div>
      <div className="border-b border-[#d0d7de] px-3 py-2">
        <Input aria-label="Search symbols" placeholder="Search symbols" value={query} onChange={(event) => { setQuery(event.target.value); setBrowsing(null); }} className="h-8" />
      </div>
      <div className="flex min-h-0 flex-1">
        <nav aria-label="Symbol folders" className="w-52 shrink-0 overflow-auto border-r border-[#d0d7de] py-2">
          {SYMBOL_NAV.map((group) => (
            <div key={group.id}>
              <FolderButton name={group.name} selected={!q && folder === group.id} onClick={() => { setFolder(group.id); setQuery(""); setBrowsing(null); }} />
              {group.children?.map((child) => (
                <FolderButton key={child.id} name={child.name} nested selected={!q && folder === child.id} onClick={() => { setFolder(child.id); setQuery(""); setBrowsing(null); }} />
              ))}
            </div>
          ))}
        </nav>
        <div className="min-h-0 flex-1 overflow-auto p-3">
          {browsingFamily ? (
            <div className="mb-2 flex items-center gap-1">
              <button type="button" aria-label="Back" className="flex size-7 items-center justify-center rounded-md hover:bg-[#e8eaed]" onClick={() => setBrowsing(null)}>
                <ChevronLeft className="size-4" />
              </button>
              <span className="text-sm font-medium text-[#202124]">{browsingFamily.name}</span>
            </div>
          ) : null}
          {drawings.length ? (
            <div className="grid grid-cols-2 gap-2">
              {drawings.map((drawing) => {
                const item = libraryTile(drawing);
                const types = drawing.variations?.length ?? 0;
                return (
                  <Tip key={drawing.key} label={types ? `${drawing.title}, ${types} types` : drawing.title}>
                    <button
                      type="button"
                      aria-label={types ? `${drawing.title}, ${types} types` : drawing.title}
                      aria-pressed={armedId === item.id}
                      onPointerDown={(event) => onTilePointerDown(event, item)}
                      onPointerMove={onTilePointerMove}
                      onPointerUp={onTilePointerUp}
                      onClick={() => {
                        if (swallowClick.current) {
                          swallowClick.current = false;
                          return;
                        }
                        if (drawing.variations) {
                          setBrowsing(drawing.key.slice("family:".length));
                          return;
                        }
                        onPick(item);
                      }}
                      className={cn(
                        "flex h-full cursor-grab flex-col items-center gap-2 rounded-lg border bg-white px-2 py-3 text-center active:cursor-grabbing",
                        armedId === item.id ? "border-[#1b4f9c] ring-1 ring-[#1b4f9c]" : "border-[#d0d7de] hover:bg-[#f8f9fa]",
                      )}
                    >
                      <span className="flex h-14 items-center justify-center">
                        <SymbolPreview item={item} width={88} height={52} />
                      </span>
                      <span className="text-[13px] leading-tight text-[#202124]">{drawing.title}</span>
                      <span className="text-[11px] leading-tight text-[#5f6368]">{types ? `${types} types` : q ? drawing.folder : ""}</span>
                    </button>
                  </Tip>
                );
              })}
            </div>
          ) : (
            <p className="px-2 py-6 text-sm text-[#5f6368]">{q ? "No symbols match that search." : "No symbols in this folder yet."}</p>
          )}
        </div>
      </div>
      {ghost
        ? createPortal(
            <div className="pointer-events-none fixed z-[80]" style={{ left: ghost.x, top: ghost.y, transform: "translate(-50%, -50%)" }}>
              <div className="rounded-lg border border-[#1b4f9c] bg-white/90 p-2 shadow-md">
                <SymbolPreview item={ghost.item} width={72} height={48} />
              </div>
            </div>,
            document.body,
          )
        : null}
    </div>
  );
}

function SwappedSymbol({
  artwork,
  width,
  height,
  label,
  pose,
  color,
  selected,
  zoom,
}: {
  artwork: string;
  width: number;
  height: number;
  label: string;
  pose?: { flip?: boolean; turn?: QuarterTurn };
  color?: string;
  selected: boolean;
  zoom: number;
}) {
  const pattern = linePattern(artwork);
  const art = ART_BY_ID[artwork];
  const body = Math.max(8, label ? height - 22 : height);
  const fit = art ? fittedArt(art, width, body) : { width, height: body };
  return (
    <div className="flex h-full w-full flex-col">
      <div className="flex min-h-0 flex-1 items-center justify-center">
        <Posed width={fit.width} height={fit.height} pose={pose}>
          {pattern ? (
            <ProductionLineArt width={Math.min(28, fit.width)} height={fit.height} pattern={pattern} frame={selected} ink={color} />
          ) : art ? (
            <VectorArt art={art} width={fit.width} height={fit.height} selected={selected} ink={color} zoom={zoom} />
          ) : null}
        </Posed>
      </div>
      {label ? <span className="truncate text-center text-[11px] leading-[22px] text-[#202124]">{label}</span> : null}
    </div>
  );
}

function fittedArt(art: SymbolArt, width: number, height: number) {
  const bounds = artBounds(art);
  const fit = Math.min(width / bounds.width, height / bounds.height);
  return { width: bounds.width * fit, height: bounds.height * fit };
}

function SymbolPreview({ item, width, height }: { item: LibraryItem; width: number; height: number }) {
  const art = item.artwork ? ART_BY_ID[item.artwork] : undefined;
  const pattern = item.artwork ? linePattern(item.artwork) : item.symbol === "production" ? "sequence" : null;
  if (pattern) return <ProductionLineArt width={Math.min(28, width)} height={height} pattern={pattern} />;
  if (art) return <VectorArt art={art} {...fittedArt(art, width, height)} />;
  if (item.link) return <LineGlyph kind={item.link.kind} />;
  return <SymbolShape symbol={item.symbol} width={width} height={height} />;
}

function FolderButton({ name, selected, nested = false, onClick }: { name: string; selected: boolean; nested?: boolean; onClick: () => void }) {
  return (
    <Tip label={name}>
      <button
        type="button"
        aria-current={selected ? "page" : undefined}
        className={cn("block w-full truncate px-3 py-1.5 text-left text-sm", nested && "pl-6 text-[13px]", selected ? "bg-[#e8f0fe] font-medium text-[#1b4f9c]" : "text-[#202124] hover:bg-[#f4f6f8]")}
        onClick={onClick}
      >
        {name}
      </button>
    </Tip>
  );
}

type ObjectPick = {
  id: string;
  kind: "text" | "symbol" | "shape";
  box: Box;
  natural: { width: number; height: number };
  pose: { flip?: boolean; turn?: QuarterTurn };
  color?: string;
  artwork?: string;
  align?: TextAlign;
  bold?: boolean;
  font?: number;
  leading?: number;
  tracking?: number;
  face?: TextFace;
  fill?: string;
  border?: string;
  weight?: number;
  radius?: number;
  dash?: string;
  arrow?: ArrowEnds;
};

function describeObject(
  doc: MifaDocument,
  nodes: SheetNode[],
  marks: Mark[],
  icons: { id: string; art?: SymbolArt; x: number; y: number; width: number; height: number; flip?: boolean; turn?: QuarterTurn; color?: string }[],
  id: string,
): ObjectPick | null {
  const icon = icons.find((item) => item.id === id);
  if (icon) {
    const natural = icon.art ? iconArtBox(icon.art) : { width: icon.width, height: icon.height };
    return { id, kind: "symbol", box: icon, natural, pose: { flip: icon.flip, turn: icon.turn }, color: icon.color, artwork: icon.art?.id };
  }
  const mark = marks.find((item) => item.id === id);
  if (mark) {
    const box = {
      x: mark.x,
      y: mark.y,
      width: mark.width ?? SYMBOL_SIZE[mark.symbol].width,
      height: mark.height ?? SYMBOL_SIZE[mark.symbol].height,
    };
    const art = mark.artwork ? ART_BY_ID[mark.artwork] : undefined;
    const natural = art ? artBox(art) : SYMBOL_SIZE[mark.symbol];
    if (mark.shape === "rectangle" || mark.shape === "ellipse" || mark.shape === "line") {
      return { id, kind: "shape", box, natural: { width: box.width, height: box.height }, pose: {}, fill: mark.fill, border: mark.border, weight: mark.weight, radius: mark.radius, dash: mark.dash, arrow: mark.arrow };
    }
    if (mark.shape === "text") return { id, kind: "text", box, natural, pose: {}, color: mark.color, align: mark.align, bold: mark.bold, font: mark.font, leading: mark.leading, tracking: mark.tracking, face: mark.face };
    return { id, kind: "symbol", box, natural, pose: { flip: mark.flip, turn: mark.turn }, color: mark.color, artwork: mark.artwork };
  }
  const node = nodes.find((item) => item.id === id);
  if (!node) return null;
  return { id, kind: "symbol", box: node, natural: SYMBOL_SIZE[node.symbol], pose: doc.poses?.[id] ?? {}, color: doc.poses?.[id]?.color, artwork: doc.faces?.[id] };
}

function writeInk(doc: MifaDocument, id: string, color: string): MifaDocument {
  const ink = color.toLowerCase() === "#202124" ? undefined : color.toLowerCase();
  if (id.startsWith("icon:")) {
    const key = id.slice(5);
    const box = doc.icons?.[key];
    if (!box) return doc;
    const next = { ...box };
    if (ink) next.color = ink;
    else delete next.color;
    return { ...doc, icons: { ...doc.icons, [key]: next } };
  }
  if (id.startsWith("mark-")) {
    return {
      ...doc,
      marks: (doc.marks ?? []).map((mark) => {
        if (mark.id !== id || mark.shape) return mark;
        const next = { ...mark };
        if (ink) next.color = ink;
        else delete next.color;
        return next;
      }),
    };
  }
  const poses = { ...(doc.poses ?? {}) };
  const next = { ...poses[id] };
  if (ink) next.color = ink;
  else delete next.color;
  if (!next.flip && !next.turn && !next.color) delete poses[id];
  else poses[id] = next;
  return { ...doc, poses };
}

function writePose(doc: MifaDocument, id: string, pose: { flip?: boolean; turn?: QuarterTurn }): MifaDocument {
  const flip = pose.flip ? true : undefined;
  const turn = pose.turn || undefined;
  if (id.startsWith("icon:")) {
    const key = id.slice(5);
    const box = doc.icons?.[key];
    if (!box) return doc;
    const next = { ...box };
    if (flip) next.flip = true;
    else delete next.flip;
    if (turn) next.turn = turn;
    else delete next.turn;
    return { ...doc, icons: { ...doc.icons, [key]: next } };
  }
  if (id.startsWith("mark-")) {
    return {
      ...doc,
      marks: (doc.marks ?? []).map((mark) => {
        if (mark.id !== id) return mark;
        const next = { ...mark };
        if (flip) next.flip = true;
        else delete next.flip;
        if (turn) next.turn = turn;
        else delete next.turn;
        return next;
      }),
    };
  }
  const poses = { ...(doc.poses ?? {}) };
  const color = poses[id]?.color;
  if (!flip && !turn && !color) delete poses[id];
  else poses[id] = { ...(flip ? { flip } : {}), ...(turn ? { turn } : {}), ...(color ? { color } : {}) };
  return { ...doc, poses };
}

function sameValue<T>(values: T[]): T | null {
  if (!values.length || values.some((value) => value !== values[0])) return null;
  return values[0];
}

function innerSize(width: number, height: number, turn: QuarterTurn | undefined) {
  return turn === 90 || turn === 270 ? { width: height, height: width } : { width, height };
}

function Posed({ width, height, pose, children }: { width: number; height: number; pose?: { flip?: boolean; turn?: QuarterTurn }; children: ReactNode }) {
  const turn = pose?.turn ?? 0;
  const inner = innerSize(width, height, turn);
  if (!turn && !pose?.flip) return children;
  return (
    <div className="grid h-full w-full place-items-center">
      <div style={{ width: inner.width, height: inner.height, transform: `rotate(${turn}deg) scaleX(${pose?.flip ? -1 : 1})` }}>{children}</div>
    </div>
  );
}

function SizeField({
  value,
  unit,
  label,
  decrease = "Smaller",
  increase = "Larger",
  onSmaller,
  onLarger,
  onValue,
}: {
  value: number | null;
  unit: string;
  label: string;
  decrease?: string;
  increase?: string;
  onSmaller: () => void;
  onLarger: () => void;
  onValue: (value: number) => void;
}) {
  const [draft, setDraft] = useState<string | null>(null);
  const shown = draft ?? (value == null ? "" : String(value));

  function commitDraft() {
    const raw = draft;
    setDraft(null);
    if (raw == null) return;
    const parsed = Number(raw);
    if (!raw.trim() || !Number.isFinite(parsed)) return;
    onValue(parsed);
  }

  return (
    <div className="flex items-center gap-0.5 rounded-md border border-[#e6e9ee] bg-[#f7f8fa] pr-0.5 pl-2">
      <span className="pr-1 text-[11px] font-medium whitespace-nowrap text-[#3c4043]">{label}</span>
      <Tip label={decrease}>
        <button
          type="button"
          aria-label={decrease}
          className="flex size-7 items-center justify-center rounded-md hover:bg-[#e8eaed]"
          onMouseDown={(event) => event.preventDefault()}
          onClick={() => {
            setDraft(null);
            onSmaller();
          }}
        >
          <Minus className="size-3.5" />
        </button>
      </Tip>
      <Tip label={label}>
        <span className="flex h-7 items-center rounded-md px-0.5 hover:bg-[#e8eaed] focus-within:bg-white focus-within:ring-1 focus-within:ring-[#1b4f9c]">
          <input
            aria-label={label}
            inputMode="numeric"
            value={shown}
            placeholder="—"
            className="h-7 w-11 bg-transparent text-center text-[12px] font-medium tabular-nums outline-none"
            onChange={(event) => setDraft(event.target.value)}
            onFocus={(event) => event.currentTarget.select()}
            onBlur={commitDraft}
            onKeyDown={(event) => {
              if (event.key === "Enter") event.currentTarget.blur();
              if (event.key === "Escape") setDraft(null);
            }}
          />
          <span className="pr-1 text-[10px] text-[#5f6368]">{unit}</span>
        </span>
      </Tip>
      <Tip label={increase}>
        <button
          type="button"
          aria-label={increase}
          className="flex size-7 items-center justify-center rounded-md hover:bg-[#e8eaed]"
          onMouseDown={(event) => event.preventDefault()}
          onClick={() => {
            setDraft(null);
            onLarger();
          }}
        >
          <Plus className="size-3.5" />
        </button>
      </Tip>
    </div>
  );
}

function ColorSwatches({
  colors,
  value,
  onColor,
  prefix = "",
  hollow = false,
}: {
  colors: readonly { id: string; label: string; color: string }[];
  value: string;
  onColor: (color: string) => void;
  prefix?: string;
  hollow?: boolean;
}) {
  const known = colors.some((item) => item.color === value);
  const name = (label: string) => (prefix ? `${prefix} ${label.toLowerCase()}` : label);
  return (
    <>
      {colors.map((item) => (
        <Tip key={item.id} label={name(item.label)}>
          <button
            type="button"
            aria-label={name(item.label)}
            aria-pressed={value === item.color}
            className={cn("size-5 rounded-full border", hollow ? "border-2 bg-white" : "", value === item.color ? "border-[#1b4f9c] ring-2 ring-[#1b4f9c]" : "border-[#d0d7de]")}
            style={hollow ? { borderColor: item.color } : { background: item.color }}
            onClick={() => onColor(item.color)}
          />
        </Tip>
      ))}
      <Tip label={name("Custom color")}>
        <label
          className={cn("relative size-5 overflow-hidden rounded-full border", hollow ? "border-2 bg-white" : "", value && !known ? "border-[#1b4f9c] ring-2 ring-[#1b4f9c]" : "border-[#d0d7de]")}
          style={hollow ? { borderColor: value && !known ? value : "#5f6368" } : { background: value && !known ? value : "conic-gradient(#c5221f, #e37400, #ffe500, #00ff00, #00b0f0, #1b4f9c, #c5221f)" }}
        >
          <input
            aria-label={name("Custom color")}
            type="color"
            value={/^#[0-9a-fA-F]{6}$/.test(value) ? value : "#202124"}
            className="absolute inset-0 cursor-pointer opacity-0"
            onChange={(event) => onColor(event.target.value.toLowerCase())}
          />
        </label>
      </Tip>
    </>
  );
}

function TextStyleBar({
  size,
  leading,
  tracking,
  face,
  color,
  align,
  bold,
  onSmaller,
  onLarger,
  onSize,
  onLeading,
  onTracking,
  onFace,
  onAlign,
  onBold,
  onColor,
  onMouseDownCapture,
}: {
  size: number | null;
  leading: number | null;
  tracking: number | null;
  face: TextFace | null;
  color: string;
  align: TextAlign | null;
  bold: boolean;
  onSmaller: () => void;
  onLarger: () => void;
  onSize: (size: number) => void;
  onLeading: (leading: number) => void;
  onTracking: (tracking: number) => void;
  onFace: (face: TextFace) => void;
  onAlign: (align: TextAlign) => void;
  onBold: () => void;
  onColor: (color: string) => void;
  onMouseDownCapture?: () => void;
}) {
  const aligns: { id: TextAlign; label: string }[] = [
    { id: "left", label: "Align left" },
    { id: "center", label: "Align center" },
    { id: "right", label: "Align right" },
  ];
  return (
    <div className="flex min-h-11 flex-wrap items-center gap-1 px-2 py-1" onMouseDownCapture={onMouseDownCapture}>
      <SizeField value={size} unit="px" label="Text size" onSmaller={onSmaller} onLarger={onLarger} onValue={onSize} />
      <SizeField value={leading} unit="×" label="Line spacing" decrease="Smaller line spacing" increase="Larger line spacing" onSmaller={() => onLeading((leading ?? 1.25) - 0.1)} onLarger={() => onLeading((leading ?? 1.25) + 0.1)} onValue={onLeading} />
      <SizeField value={tracking} unit="px" label="Letter spacing" decrease="Tighter letters" increase="Looser letters" onSmaller={() => onTracking((tracking ?? 0) - 1)} onLarger={() => onTracking((tracking ?? 0) + 1)} onValue={onTracking} />
      <label className="flex items-center gap-1 rounded-md border border-[#e6e9ee] bg-[#f7f8fa] pr-1 pl-2">
        <span className="text-[11px] font-medium text-[#3c4043]">Font</span>
        <select
          aria-label="Font"
          value={face ?? ""}
          className="h-7 bg-transparent pr-1 text-[12px] font-medium outline-none"
          style={{ fontFamily: textFamily(face ?? "sans") }}
          onChange={(event) => onFace(event.target.value as TextFace)}
        >
          {face == null ? <option value="">—</option> : null}
          <option value="sans">Sans</option>
          <option value="serif">Serif</option>
          <option value="mono">Mono</option>
        </select>
      </label>
      <span className="mx-1 h-5 w-px bg-[#d0d7de]" />
      {aligns.map((item) => (
        <Tip key={item.id} label={item.label}>
          <button
            type="button"
            aria-label={item.label}
            aria-pressed={align === item.id}
            className={cn("flex size-7 items-center justify-center rounded-md", align === item.id ? "bg-[#e8f0fe]" : "hover:bg-[#e8eaed]")}
            onClick={() => onAlign(item.id)}
          >
            <AlignGlyph align={item.id} />
          </button>
        </Tip>
      ))}
      <Tip label="Bold">
        <button type="button" aria-label="Bold" aria-pressed={bold} className={cn("flex size-7 items-center justify-center rounded-md text-sm font-bold", bold ? "bg-[#e8f0fe]" : "hover:bg-[#e8eaed]")} onClick={onBold}>
          B
        </button>
      </Tip>
      <span className="mx-1 h-5 w-px bg-[#d0d7de]" />
      <span className="text-[11px] font-medium text-[#3c4043]">Color</span>
      <ColorSwatches colors={LINE_COLORS} value={color} onColor={onColor} />
    </div>
  );
}

function FlowNote({ sheet, hover, links }: { sheet: Sheet; hover: { id: string; label: string; flowIds: string[] }; links: SheetEdge[] }) {
  const story = flowStory(sheet, hover.id, links);
  const edge = sheet.edges.find((item) => item.id === hover.id);
  const ends = new Set(
    edge
      ? [sheet.nodes.find((node) => node.id === edge.from)?.label, sheet.nodes.find((node) => node.id === edge.to)?.label].filter((label): label is string => Boolean(label))
      : [hover.label],
  );
  const lineName = sheet.nodes.find((node) => node.kind === "line" && story.routes.some((route) => route.includes(node.label)))?.label;
  const reached = lineName && !ends.has(lineName) ? lineName : "";
  return (
    <aside className="pointer-events-none absolute top-3 right-3 z-30 w-72 rounded-lg border border-[#d0d7de] bg-white p-3 shadow-sm" aria-live="polite">
      <p className="text-sm font-medium text-[#202124]">{hover.label}</p>
      {story.routes.map((route) => (
        <p key={route.join("→")} className="mt-1 text-[13px] leading-5 text-[#3c4043]">
          {route.map((step, index) => {
            const previous = route[index - 1];
            const marked = ends.has(step);
            const link = Boolean(edge && previous && ends.has(step) && ends.has(previous));
            return (
              <span key={`${step}-${index}`}>
                {index > 0 ? <span className={link ? "font-medium text-[#1b4f9c]" : undefined}> → </span> : null}
                <span className={marked ? "rounded bg-[#d2e3fc] px-1 font-medium text-[#1b4f9c]" : undefined}>{step}</span>
              </span>
            );
          })}
        </p>
      ))}
      {reached ? <p className="mt-1 text-[12px] text-[#5f6368]">Material reaches {reached}.</p> : null}
      {story.systems.length ? <p className="mt-1 text-[12px] text-[#5f6368]">Information from {story.systems.join(", ")}.</p> : null}
    </aside>
  );
}

function SymbolStyleBar({
  variations,
  variation,
  onVariation,
  size,
  flipped,
  locked,
  color,
  onSmaller,
  onLarger,
  onSize,
  onFlip,
  onRotate,
  onColor,
  onLock,
}: {
  variations: { id: string; name: string }[] | null;
  variation: string | null;
  onVariation: (artwork: string) => void;
  size: number | null;
  flipped: boolean;
  locked: boolean | null;
  color: string;
  onSmaller: () => void;
  onLarger: () => void;
  onSize: (size: number) => void;
  onFlip: () => void;
  onRotate: () => void;
  onColor: (color: string) => void;
  onLock: () => void;
}) {
  return (
    <div className="flex min-h-11 flex-wrap items-center gap-1 px-2 py-1">
      {variations ? (
        <label className="flex items-center gap-1 rounded-md border border-[#e6e9ee] bg-[#f7f8fa] pr-1 pl-2">
          <span className="text-[11px] font-medium text-[#3c4043]">Type</span>
          <select
            aria-label="Symbol type"
            value={variation && variations.some((item) => item.id === variation) ? variation : ""}
            onChange={(event) => {
              if (event.target.value) onVariation(event.target.value);
            }}
            className="h-7 max-w-52 bg-transparent text-[12px] text-[#202124]"
          >
            {variation && variations.some((item) => item.id === variation) ? null : <option value="">Mixed</option>}
            {variations.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </select>
        </label>
      ) : null}
      <SizeField value={size} unit="%" label="Symbol size" onSmaller={onSmaller} onLarger={onLarger} onValue={onSize} />
      <span className="mx-1 h-5 w-px bg-[#d0d7de]" />
      <Tip label="Flip horizontal">
        <button type="button" aria-label="Flip horizontal" aria-pressed={flipped} className={cn("flex size-7 items-center justify-center rounded-md", flipped ? "bg-[#e8f0fe]" : "hover:bg-[#e8eaed]")} onClick={onFlip}>
          {/* Left–right flip. Lucide names this picture by its vertical mirror line. */}
          <FlipVertical2 className="size-3.5" />
        </button>
      </Tip>
      <Tip label="Rotate">
        <button type="button" aria-label="Rotate" className="flex size-7 items-center justify-center rounded-md hover:bg-[#e8eaed]" onClick={onRotate}>
          <RotateCw className="size-3.5" />
        </button>
      </Tip>
      <span className="mx-1 h-5 w-px bg-[#d0d7de]" />
      <span className="text-[11px] font-medium text-[#3c4043]">Color</span>
      <ColorSwatches colors={LINE_COLORS} value={color} onColor={onColor} />
      {locked === null ? null : (
        <>
          <span className="mx-1 h-5 w-px bg-[#d0d7de]" />
          <Tip label={locked ? "Unlock to move this symbol" : "Lock to the center of the flow"}>
            <button type="button" aria-label={locked ? "Unlock" : "Lock to center"} aria-pressed={locked} className={cn("flex size-7 items-center justify-center rounded-md", locked ? "bg-[#e8f0fe]" : "hover:bg-[#e8eaed]")} onClick={onLock}>
              {locked ? <Lock className="size-3.5" /> : <LockOpen className="size-3.5" />}
            </button>
          </Tip>
        </>
      )}
    </div>
  );
}

function AlignGlyph({ align }: { align: TextAlign }) {
  const rows = align === "left" ? [14, 10, 8] : align === "right" ? [10, 8, 6] : [10, 8, 6];
  const start = align === "left" ? 2 : align === "right" ? 16 : 9;
  return (
    <svg width="18" height="12" viewBox="0 0 18 12" aria-hidden="true">
      {rows.map((length, index) => {
        const x1 = align === "right" ? start - length : align === "center" ? start - length / 2 : start;
        return <line key={index} x1={x1} y1={2 + index * 4} x2={x1 + length} y2={2 + index * 4} stroke="#202124" strokeWidth="1.4" />;
      })}
    </svg>
  );
}

function LineStyleBar({
  dash,
  color,
  arrow,
  onDash,
  onColor,
  onArrow,
}: {
  dash: string;
  color: string;
  arrow: ArrowEnds;
  onDash: (dash: string) => void;
  onColor: (color: string) => void;
  onArrow: (arrow: ArrowEnds) => void;
}) {
  const arrows: { id: ArrowEnds; label: string }[] = [
    { id: "none", label: "No arrow" },
    { id: "end", label: "Arrow forward" },
    { id: "start", label: "Arrow back" },
    { id: "both", label: "Arrows both ways" },
  ];
  return (
    <div className="flex min-h-11 flex-wrap items-center gap-1 px-2 py-1">
      {arrows.map((item) => (
        <Tip key={item.id} label={item.label}>
          <button
            type="button"
            aria-label={item.label}
            aria-pressed={arrow === item.id}
            className={cn("flex h-7 w-8 items-center justify-center rounded-md", arrow === item.id ? "bg-[#e8f0fe]" : "hover:bg-[#e8eaed]")}
            onClick={() => onArrow(item.id)}
          >
            <ArrowGlyph mode={item.id} color={color} />
          </button>
        </Tip>
      ))}
      <span className="mx-1 h-5 w-px bg-[#d0d7de]" />
      {LINE_DASHES.map((item) => (
        <Tip key={item.id} label={item.label}>
          <button
            type="button"
            aria-label={item.label}
            aria-pressed={dash === item.dash}
            className={cn("flex h-7 w-10 items-center justify-center rounded-md", dash === item.dash ? "bg-[#e8f0fe]" : "hover:bg-[#e8eaed]")}
            onClick={() => onDash(item.dash)}
          >
            <svg width="28" height="8" aria-hidden="true">
              <line x1="1" y1="4" x2="27" y2="4" stroke={color} strokeWidth="1.8" strokeDasharray={item.dash || undefined} />
            </svg>
          </button>
        </Tip>
      ))}
      <span className="mx-1 h-5 w-px bg-[#d0d7de]" />
      <span className="text-[11px] font-medium text-[#3c4043]">Color</span>
      <ColorSwatches colors={LINE_COLORS} value={color.toLowerCase()} onColor={onColor} />
    </div>
  );
}

function PortArrow({ side, chosen, size }: { side: "n" | "e" | "s" | "w"; chosen: boolean; size: number }) {
  const turn = side === "e" ? 0 : side === "s" ? 90 : side === "w" ? 180 : -90;
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true" className="pointer-events-none absolute top-1/2 left-1/2" style={{ transform: `translate(-50%, -50%) rotate(${turn}deg)` }}>
      <path d="M2.4 8 H8" fill="none" stroke="#1b4f9c" strokeWidth={chosen ? 2.2 : 1.6} strokeLinecap="round" />
      <path d="M6.6 4.2 L12.6 8 L6.6 11.8 Z" fill={chosen ? "#1b4f9c" : "#fff"} stroke="#1b4f9c" strokeWidth="1.3" strokeLinejoin="round" />
    </svg>
  );
}

function EdgePorts({
  id,
  box,
  zoom,
  armed,
  revealed,
  reach = false,
  chosen,
  hint = "Draw a line",
  onConnect,
  onHover,
}: {
  id: string;
  box: Box;
  zoom: number;
  armed: boolean;
  revealed?: boolean;
  reach?: boolean;
  chosen?: Side | null;
  hint?: string;
  onConnect: (side: Side, event: ReactPointerEvent<HTMLDivElement>) => void;
  onHover?: (over: boolean) => void;
}) {
  const gap = uiPx(zoom, 18);
  const hit = uiPx(zoom, 32);
  const band = uiPx(zoom, 28);
  const arrow = uiPx(zoom, 16);
  const sides = {
    n: { left: box.x + box.width / 2, top: box.y - gap },
    s: { left: box.x + box.width / 2, top: box.y + box.height + gap },
    e: { left: box.x + box.width + gap, top: box.y + box.height / 2 },
    w: { left: box.x - gap, top: box.y + box.height / 2 },
  } as const;
  const span = {
    n: { left: box.x, top: box.y - band, width: box.width, height: band + uiPx(zoom, 16) },
    s: { left: box.x, top: box.y + box.height - uiPx(zoom, 16), width: box.width, height: band + uiPx(zoom, 16) },
    e: { left: box.x + box.width - uiPx(zoom, 16), top: box.y, width: band + uiPx(zoom, 16), height: box.height },
    w: { left: box.x - band, top: box.y, width: band + uiPx(zoom, 16), height: box.height },
  } as const;
  return (
    <>
      {(Object.keys(sides) as (keyof typeof sides)[]).map((side) => {
        const point = sides[side];
        const area = reach ? span[side] : { left: point.left - hit / 2, top: point.top - hit / 2, width: hit, height: hit };
        return (
          <Tip key={side} label={hint}>
          <div
            role="button"
            aria-label={`${hint} ${side}`}
            data-ports={id}
            className="absolute z-30 cursor-crosshair"
            style={area}
            onPointerEnter={() => onHover?.(true)}
            onPointerLeave={(event) => {
              const next = event.relatedTarget instanceof Element ? event.relatedTarget : null;
              if (next?.closest(`[data-piece="${id}"], [data-ports="${id}"]`)) return;
              onHover?.(false);
            }}
            onPointerDown={(event) => {
              event.stopPropagation();
              event.preventDefault();
              onConnect(side, event);
            }}
          >
            {armed || revealed || chosen === side ? (
              <span
                className="pointer-events-none absolute"
                style={{
                  left: (reach ? point.left - area.left : area.width / 2) - arrow / 2,
                  top: (reach ? point.top - area.top : area.height / 2) - arrow / 2,
                  width: arrow,
                  height: arrow,
                }}
              >
                <PortArrow side={side} chosen={chosen === side} size={arrow} />
              </span>
            ) : null}
          </div>
          </Tip>
        );
      })}
    </>
  );
}

function runStyle(run: TextRun, base: { color: string; fontWeight: number; fontSize: number }) {
  return {
    color: run.color ?? base.color,
    fontWeight: run.bold ? 700 : run.bold === false ? 400 : base.fontWeight,
    fontSize: run.font ?? base.fontSize,
  };
}

function readEditorRuns(root: HTMLElement, base: { bold?: boolean; color?: string; font?: number }): TextRun[] {
  const runs: TextRun[] = [];
  function push(text: string, style: { bold?: boolean; color?: string; font?: number }) {
    if (!text) return;
    const color = style.color && style.color.toLowerCase() !== base.color?.toLowerCase() ? style.color : undefined;
    const font = style.font && style.font !== base.font ? style.font : undefined;
    const bold = Boolean(style.bold) === Boolean(base.bold) ? undefined : Boolean(style.bold);
    runs.push({ text, ...(bold === true ? { bold: true } : bold === false ? { bold: false } : {}), ...(color ? { color } : {}), ...(font ? { font } : {}) });
  }
  function walk(node: Node, style: { bold?: boolean; color?: string; font?: number }, leadingBreak: boolean) {
    if (node.nodeType === Node.TEXT_NODE) {
      push(node.textContent?.replace(/\u00a0/g, " ") ?? "", style);
      return;
    }
    if (!(node instanceof HTMLElement)) return;
    if (node.tagName === "BR") {
      push("\n", style);
      return;
    }
    const block = node.tagName === "DIV" || node.tagName === "P";
    if (block && leadingBreak) push("\n", style);
    const next = node.tagName === "SPAN"
      ? {
          bold: node.dataset.bold === "1" ? true : node.dataset.bold === "0" ? false : style.bold,
          color: node.dataset.color || style.color,
          font: node.dataset.font ? Number(node.dataset.font) : style.font,
        }
      : style;
    node.childNodes.forEach((child, index) => walk(child, next, index > 0));
  }
  root.childNodes.forEach((child, index) => walk(child, base, index > 0));
  return mergeRuns(runs);
}

function writeEditorRuns(root: HTMLElement, runs: TextRun[]) {
  root.replaceChildren();
  for (const run of runs) {
    const parts = run.text.split("\n");
    parts.forEach((part, index) => {
      if (index > 0) root.append(document.createElement("br"));
      if (!part) return;
      const span = document.createElement("span");
      if (run.bold) span.dataset.bold = "1";
      if (run.color) span.dataset.color = run.color;
      if (run.font) span.dataset.font = String(run.font);
      if (run.bold) span.style.fontWeight = "700";
      if (run.color) span.style.color = run.color;
      if (run.font) span.style.fontSize = `${run.font}px`;
      span.textContent = part;
      root.append(span);
    });
  }
}

function editorOffset(root: HTMLElement, target: Node | null, offset: number) {
  if (!target) return 0;
  let count = 0;
  function walk(node: Node): boolean {
    if (node === target) {
      if (node.nodeType === Node.TEXT_NODE) count += Math.min(offset, node.textContent?.length ?? 0);
      else {
        for (let index = 0; index < offset && index < node.childNodes.length; index += 1) walk(node.childNodes[index]);
      }
      return true;
    }
    if (node.nodeType === Node.TEXT_NODE) {
      count += node.textContent?.length ?? 0;
      return false;
    }
    if (node instanceof HTMLElement && node.tagName === "BR") {
      count += 1;
      return false;
    }
    for (const child of node.childNodes) {
      if (walk(child)) return true;
    }
    return false;
  }
  walk(root);
  return count;
}

function textSelection() {
  const root = document.querySelector<HTMLElement>('[aria-label="Text"][contenteditable="true"]');
  const selection = window.getSelection();
  if (!root || !selection || selection.rangeCount === 0) return null;
  if (!selection.anchorNode || !root.contains(selection.anchorNode) || !selection.focusNode || !root.contains(selection.focusNode)) return null;
  const start = editorOffset(root, selection.anchorNode, selection.anchorOffset);
  const end = editorOffset(root, selection.focusNode, selection.focusOffset);
  return { start: Math.min(start, end), end: Math.max(start, end) };
}

function insertPlainText(editor: HTMLElement, text: string) {
  const selection = window.getSelection();
  if (!selection || selection.rangeCount === 0) return;
  const range = selection.getRangeAt(0);
  if (!editor.contains(range.startContainer)) return;
  range.deleteContents();
  const lines = text.replace(/\r\n/g, "\n").split("\n");
  const fragment = document.createDocumentFragment();
  lines.forEach((line, index) => {
    if (index > 0) fragment.append(document.createElement("br"));
    if (line) fragment.append(document.createTextNode(line));
  });
  const last = fragment.lastChild;
  range.insertNode(fragment);
  if (last) {
    const next = document.createRange();
    next.setStartAfter(last);
    next.collapse(true);
    selection.removeAllRanges();
    selection.addRange(next);
  }
  editor.dispatchEvent(new InputEvent("input", { bubbles: true }));
}

function TextEditor({
  runs,
  revision,
  style,
  onChange,
  onFocus,
  onBlur,
}: {
  runs: TextRun[];
  revision: number;
  style: { color: string; textAlign: TextAlign; fontWeight: number; fontSize: number; lineHeight: number; letterSpacing?: string; fontFamily: string; whiteSpace: "pre" };
  onChange: (runs: TextRun[]) => void;
  onFocus: () => void;
  onBlur: () => void;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const runsRef = useRef(runs);
  runsRef.current = runs;
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const caret = textSelection();
    writeEditorRuns(node, runsRef.current);
    node.focus();
    const selection = window.getSelection();
    if (!selection) return;
    const range = document.createRange();
    if (caret && caret.end > caret.start) {
      const point = (at: number) => {
        let left = at;
        const walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);
        let current = walker.nextNode();
        while (current) {
          const length = current.textContent?.length ?? 0;
          if (left <= length) return { node: current, offset: left };
          left -= length;
          current = walker.nextNode();
        }
        return { node, offset: node.childNodes.length };
      };
      const from = point(caret.start);
      const to = point(caret.end);
      range.setStart(from.node, from.offset);
      range.setEnd(to.node, to.offset);
    } else {
      range.selectNodeContents(node);
      range.collapse(false);
    }
    selection.removeAllRanges();
    selection.addRange(range);
    onFocus();
  }, [revision]);
  return (
    <span
      ref={ref}
      role="textbox"
      aria-label="Text"
      contentEditable
      suppressContentEditableWarning
      spellCheck={false}
      onInput={(event) => onChange(readEditorRuns(event.currentTarget, { bold: style.fontWeight >= 700, color: style.color, font: style.fontSize }))}
      onPaste={(event) => {
        event.preventDefault();
        insertPlainText(event.currentTarget, event.clipboardData.getData("text/plain"));
      }}
      onBlur={onBlur}
      onKeyDown={(event) => {
        if (event.key === "Enter" && !event.shiftKey) {
          event.preventDefault();
          insertPlainText(event.currentTarget, "\n");
        }
        if (event.key !== "Escape") return;
        event.preventDefault();
        event.currentTarget.blur();
      }}
      onPointerDown={(event) => event.stopPropagation()}
      className="outline-none"
      style={style}
    />
  );
}

function lineEnds(width: number, height: number, flip?: boolean, weight?: number) {
  const strokeWidth = weight ?? 1;
  const horizontal = height <= strokeWidth + 1 && width >= height;
  const vertical = width <= strokeWidth + 1 && height > width;
  return {
    x1: vertical ? width / 2 : flip ? width : 0,
    y1: horizontal ? height / 2 : flip ? height : 0,
    x2: vertical ? width / 2 : flip ? 0 : width,
    y2: horizontal ? height / 2 : flip ? 0 : height,
    strokeWidth,
  };
}

function BasicShape({
  shape,
  width,
  height,
  flip,
  name,
  color,
  align,
  bold,
  font,
  leading,
  tracking,
  face,
  fill,
  border,
  weight,
  radius,
  dash,
  arrow,
  runs,
  revision,
  editing,
  onChange,
  onFocus,
  onBlur,
}: {
  shape: "text" | "rectangle" | "ellipse" | "line";
  width: number;
  height: number;
  flip?: boolean;
  name: string;
  color?: string;
  align?: TextAlign;
  bold?: boolean;
  font?: number;
  leading?: number;
  tracking?: number;
  face?: TextFace;
  fill?: string;
  border?: string;
  weight?: number;
  radius?: number;
  dash?: string;
  arrow?: ArrowEnds;
  runs?: TextRun[];
  revision: number;
  editing: boolean;
  onChange: (runs: TextRun[]) => void;
  onFocus: () => void;
  onBlur: () => void;
}) {
  if (shape === "text") {
    const fontSize = clampFont(font ?? 14);
    const base = { color: color ?? "#202124", fontWeight: bold ? 700 : 400, fontSize };
    const style = { color: base.color, textAlign: align ?? "center", fontWeight: base.fontWeight, fontSize, lineHeight: leading ?? 1.25, letterSpacing: tracking ? `${tracking}px` : undefined, fontFamily: textFamily(face), whiteSpace: "pre" } as const;
    const letters = textRuns({ name, bold, color, font, runs });
    return (
      <div className="h-full w-full overflow-visible" style={{ textAlign: style.textAlign, whiteSpace: "pre", lineHeight: style.lineHeight, letterSpacing: style.letterSpacing, fontFamily: style.fontFamily }}>
        {editing ? (
          <TextEditor runs={letters} revision={revision} style={style} onChange={onChange} onFocus={onFocus} onBlur={onBlur} />
        ) : (
          <span style={style}>
            {letters.map((run, index) => (
              <span key={`${index}-${run.text}`} style={runStyle(run, base)}>
                {run.text}
              </span>
            ))}
          </span>
        )}
      </div>
    );
  }
  if (shape === "line") {
    const ends = lineEnds(width, height, flip, weight ?? 1);
    const ink = (weight ?? 1) <= 0 ? "none" : (border ?? "#202124");
    const head = arrow === "end" || arrow === "both";
    const tail = arrow === "start" || arrow === "both";
    return (
      <svg width={width} height={height} className="overflow-visible" aria-hidden="true">
        <defs>
          <marker id="drawn-arrow-end" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill={ink} />
          </marker>
          <marker id="drawn-arrow-start" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto-start-reverse">
            <path d="M0,0 L8,4 L0,8 Z" fill={ink} />
          </marker>
        </defs>
        <line {...lineEnds(width, height, flip, Math.max(weight ?? 1, 14))} stroke="transparent" />
        <line {...ends} stroke={ink} strokeLinecap={dash || arrow ? "butt" : "round"} strokeDasharray={dash || undefined} markerEnd={head ? "url(#drawn-arrow-end)" : undefined} markerStart={tail ? "url(#drawn-arrow-start)" : undefined} />
      </svg>
    );
  }
  const stroke = weight ?? 1;
  const inset = stroke / 2;
  const paint = fill === "none" ? "none" : (fill ?? "#ffffff");
  const line = stroke <= 0 ? "none" : (border ?? "#202124");
  return (
    <svg width={width} height={height} aria-hidden="true">
      {shape === "ellipse" ? (
        <ellipse cx={width / 2} cy={height / 2} rx={Math.max(0, width / 2 - inset)} ry={Math.max(0, height / 2 - inset)} fill={paint} stroke={line} strokeWidth={stroke} />
      ) : (
        <rect x={inset} y={inset} width={Math.max(0, width - stroke)} height={Math.max(0, height - stroke)} rx={Math.min(Math.max(0, radius ?? 0), Math.max(0, width - stroke) / 2, Math.max(0, height - stroke) / 2)} fill={paint} stroke={line} strokeWidth={stroke} />
      )}
    </svg>
  );
}

const SHAPE_FILLS = [{ id: "white", label: "White", color: "#ffffff" }, ...LINE_COLORS] as const;
const SHAPE_WEIGHTS = [1, 2, 4] as const;

function ShapeStyleBar({
  line: lineOnly,
  fill,
  border,
  weight,
  dash = "",
  arrow = "",
  round = false,
  radius = null,
  oval = false,
  onFill,
  onBorder,
  onWeight,
  onDash,
  onArrow,
  onRadius,
  onSharper,
  onRounder,
  onOval,
}: {
  line?: boolean;
  fill: string;
  border: string;
  weight: number | null;
  dash?: string;
  arrow?: ArrowEnds | "";
  round?: boolean;
  radius?: number | null;
  oval?: boolean;
  onFill: (fill: string) => void;
  onBorder: (border: string) => void;
  onWeight: (weight: number) => void;
  onDash?: (dash: string) => void;
  onArrow?: (arrow: ArrowEnds) => void;
  onRadius?: (radius: number) => void;
  onSharper?: () => void;
  onRounder?: () => void;
  onOval?: () => void;
}) {
  const arrows: { id: ArrowEnds; label: string }[] = [
    { id: "none", label: "No arrow" },
    { id: "end", label: "Arrow forward" },
    { id: "start", label: "Arrow back" },
    { id: "both", label: "Arrows both ways" },
  ];
  return (
    <div className="flex min-h-11 flex-wrap items-center gap-1 px-2 py-1">
      {lineOnly ? (
        <>
          {arrows.map((item) => (
            <Tip key={item.id} label={item.label}>
              <button
                type="button"
                aria-label={item.label}
                aria-pressed={arrow === item.id}
                className={cn("flex h-7 w-8 items-center justify-center rounded-md", arrow === item.id ? "bg-[#e8f0fe]" : "hover:bg-[#e8eaed]")}
                onClick={() => onArrow?.(item.id)}
              >
                <ArrowGlyph mode={item.id} color={border || "#202124"} />
              </button>
            </Tip>
          ))}
          <span className="mx-1 h-5 w-px bg-[#d0d7de]" />
          {LINE_DASHES.map((item) => (
            <Tip key={item.id} label={item.label}>
              <button
                type="button"
                aria-label={item.label}
                aria-pressed={dash === item.dash}
                className={cn("flex h-7 w-10 items-center justify-center rounded-md", dash === item.dash ? "bg-[#e8f0fe]" : "hover:bg-[#e8eaed]")}
                onClick={() => onDash?.(item.dash)}
              >
                <svg width="28" height="8" aria-hidden="true">
                  <line x1="1" y1="4" x2="27" y2="4" stroke={border || "#202124"} strokeWidth="1.8" strokeDasharray={item.dash || undefined} />
                </svg>
              </button>
            </Tip>
          ))}
          <span className="mx-1 h-5 w-px bg-[#d0d7de]" />
        </>
      ) : null}
      {lineOnly ? null : (
        <>
          <span className="px-1 text-[11px] text-[#5f6368]">Fill</span>
          <Tip label="No fill">
            <button
              type="button"
              aria-label="No fill"
              aria-pressed={fill === "none"}
              className={cn("flex size-5 items-center justify-center rounded-full border text-[11px]", fill === "none" ? "border-[#1b4f9c] ring-2 ring-[#1b4f9c]" : "border-[#d0d7de]")}
              onClick={() => onFill("none")}
            >
              ∅
            </button>
          </Tip>
          <ColorSwatches colors={SHAPE_FILLS} value={fill} onColor={onFill} prefix="Fill" />
          <span className="mx-1 h-5 w-px bg-[#d0d7de]" />
        </>
      )}
      <span className="px-1 text-[11px] text-[#5f6368]">{lineOnly ? "Line" : "Border"}</span>
      <ColorSwatches colors={LINE_COLORS} value={weight === 0 ? "" : border} onColor={onBorder} prefix={lineOnly ? "Line" : "Border"} hollow />
      <span className="mx-1 h-5 w-px bg-[#d0d7de]" />
      <Tip label={lineOnly ? "No line" : "No border"}>
        <button
          type="button"
          aria-label={lineOnly ? "No line" : "No border"}
          aria-pressed={weight === 0}
          className={cn("flex h-7 items-center rounded-md px-1.5 text-[12px]", weight === 0 ? "bg-[#e8f0fe]" : "hover:bg-[#e8eaed]")}
          onClick={() => onWeight(0)}
        >
          None
        </button>
      </Tip>
      {SHAPE_WEIGHTS.map((item) => (
        <Tip key={item} label={`${lineOnly ? "Line" : "Border"} ${item}px`}>
          <button
            type="button"
            aria-label={`${lineOnly ? "Line" : "Border"} ${item}px`}
            aria-pressed={weight === item}
            className={cn("flex h-7 w-8 items-center justify-center rounded-md", weight === item ? "bg-[#e8f0fe]" : "hover:bg-[#e8eaed]")}
            onClick={() => onWeight(item)}
          >
            <span className="w-4 rounded-full bg-[#202124]" style={{ height: item }} />
          </button>
        </Tip>
      ))}
      {round && !lineOnly ? (
        <>
          <span className="mx-1 h-5 w-px bg-[#d0d7de]" />
          <SizeField
            label="Corners"
            unit="px"
            decrease="Sharper corners"
            increase="Rounder corners"
            value={radius}
            onSmaller={() => onSharper?.()}
            onLarger={() => onRounder?.()}
            onValue={(value) => onRadius?.(value)}
          />
          <Tip label="Oval ends">
            <button
              type="button"
              aria-label="Oval ends"
              aria-pressed={oval}
              className={cn("flex h-7 items-center rounded-md px-2 text-[12px]", oval ? "bg-[#e8f0fe]" : "hover:bg-[#e8eaed]")}
              onClick={() => onOval?.()}
            >
              Oval
            </button>
          </Tip>
        </>
      ) : null}
    </div>
  );
}

function AccountBar({ wide, open, onToggle }: { wide: boolean; open: boolean; onToggle: () => void }) {
  return (
    <div className="absolute right-0 bottom-0 left-0 z-30 border-t border-r border-[#d0d7de] bg-white" onPointerDown={(event) => event.stopPropagation()}>
      {open ? (
        <div className="absolute bottom-full left-2 z-40 mb-2 w-60 rounded-lg border border-[#d0d7de] bg-white p-3 shadow-lg">
          <p className="text-[11px] font-semibold tracking-wide text-[#5f6368] uppercase">Account</p>
          <div className="mt-2 flex items-center gap-2">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#e8eaed] text-[#5f6368]">
              <User className="size-4" />
            </span>
            <span className="min-w-0">
              <span className="block truncate text-sm">Not signed in</span>
              <span className="block truncate text-[12px] text-[#5f6368]">This computer</span>
            </span>
          </div>
        </div>
      ) : null}
      <div className={wide ? "flex h-11 items-center gap-2 px-2" : "flex h-11 items-center justify-center gap-1 px-1"}>
        <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-[#e8eaed] text-[#5f6368]" title="Not signed in">
          <User className="size-4" />
        </span>
        {wide ? <span className="min-w-0 flex-1 truncate text-[13px]">Not signed in</span> : null}
        <button type="button" aria-label="Settings" aria-expanded={open} title="Settings" className="flex size-7 shrink-0 items-center justify-center rounded-md text-[#5f6368] hover:bg-[#e8eaed]" onClick={onToggle}>
          <Settings className="size-4" />
        </button>
      </div>
    </div>
  );
}

function RailButton({ label, title, shortcut, active, onClick, children }: { label: string; title?: string; shortcut?: string; active: boolean; onClick: () => void; children: ReactNode }) {
  const name = title ?? label;
  return (
    <Tip label={shortcut ? `${name} (${shortcut})` : name}>
      <button
        type="button"
        aria-label={name}
        aria-keyshortcuts={shortcut}
        aria-pressed={active}
        className={cn(
          "flex w-full flex-col items-center gap-0.5 rounded-md py-1 text-[10px] leading-none [&_svg]:size-4",
          active ? "bg-[#e8f0fe] text-[#1b4f9c]" : "text-[#202124] hover:bg-[#e8eaed]",
        )}
        onClick={onClick}
      >
        {children}
        <span>{label}</span>
      </button>
    </Tip>
  );
}

function turnArrowPoints(head: { x: number; y: number; angle: number }, length = 11, width = 8, stroke = 1.7, overlap = 0) {
  const ux = Math.cos(head.angle);
  const uy = Math.sin(head.angle);
  const px = -uy;
  const py = ux;
  const along = -(stroke / 2) - overlap;
  const ox = head.x + ux * along;
  const oy = head.y + uy * along;
  const tipX = ox + ux * length;
  const tipY = oy + uy * length;
  return `${tipX},${tipY} ${ox + px * (width / 2)},${oy + py * (width / 2)} ${ox - px * (width / 2)},${oy - py * (width / 2)}`;
}

function ArrowGlyph({ mode, color }: { mode: ArrowEnds; color: string }) {
  const head = (x: number, pointRight: boolean) => (pointRight ? `M${x},2 L${x + 6},6 L${x},10` : `M${x + 6},2 L${x},6 L${x + 6},10`);
  return (
    <svg width="22" height="12" viewBox="0 0 22 12" aria-hidden="true">
      <line x1={mode === "start" || mode === "both" ? 7 : 2} y1="6" x2={mode === "end" || mode === "both" ? 15 : 20} y2="6" stroke={color} strokeWidth="1.6" />
      {mode === "end" || mode === "both" ? <path d={head(14, true)} fill="none" stroke={color} strokeWidth="1.6" /> : null}
      {mode === "start" || mode === "both" ? <path d={head(2, false)} fill="none" stroke={color} strokeWidth="1.6" /> : null}
    </svg>
  );
}

function focusInTable(
  sheet: { nodes: SheetNode[]; edges: SheetEdge[] },
  icons: { id: string; edgeId: string }[],
  nodeId: string | null,
  edgeId: string | null,
  flowId: string | null,
) {
  const connection = (edge: SheetEdge) => {
    const from = sheet.nodes.find((node) => node.id === edge.from);
    const to = sheet.nodes.find((node) => node.id === edge.to);
    return { flows: edge.flowIds, column: from && to ? fieldForConnection(from.kind, to.kind, edge.kind) : null };
  };
  const node = nodeId ? sheet.nodes.find((item) => item.id === nodeId) : undefined;
  if (node) return { flows: node.flowIds, column: fieldForNode(node.kind) };
  if (nodeId?.startsWith("icon:")) {
    const icon = icons.find((item) => item.id === nodeId);
    const edge = icon && sheet.edges.find((item) => item.id === icon.edgeId);
    if (edge) return connection(edge);
  }
  if (edgeId) {
    const edge = sheet.edges.find((item) => item.id === edgeId);
    if (edge) return connection(edge);
  }
  if (flowId) return { flows: [flowId], column: null };
  return { flows: [] as string[], column: null };
}

function iconSeat(saved: { x: number; y: number; width: number; height: number; placed?: boolean } | undefined, seat: { x: number; y: number; width: number; height: number }) {
  if (saved && saved.placed !== false) return saved;
  if (!saved) return seat;
  return { x: seat.x + (seat.width - saved.width) / 2, y: seat.y + (seat.height - saved.height) / 2, width: saved.width, height: saved.height };
}

function iconsOnLines(
  doc: MifaDocument,
  edges: SheetEdge[],
  nodeBox: (id: string) => SheetNode | null,
  lanes: Map<string, number>,
  fans: Map<string, number>,
  page: SheetBox,
  blocked: SheetNode[] = [],
  divided: Map<string, { x: number; y: number }[]> = new Map(),
) {
  const icons: { id: string; edgeId: string; art: SymbolArt; x: number; y: number; width: number; height: number; flip?: boolean; turn?: QuarterTurn; color?: string }[] = [];
  const taken: { x: number; y: number; width: number; height: number }[] = blocked.map((box) => ({ x: box.x, y: box.y, width: box.width, height: box.height }));
  const routes = new Map<string, { x: number; y: number }[]>();
  for (const edge of edges) {
    const from = nodeBox(edge.from);
    const to = nodeBox(edge.to);
    if (from && to) {
      const avoid = blocked.filter((node) => node.id !== from.id && node.id !== to.id && node.kind !== "line");
      routes.set(edge.id, divided.get(edge.id) ?? edgeRoute(from, to, doc.bends?.[edge.id], lanes.get(edge.id) ?? 0, page, fans.get(edge.id) ?? 0, avoid).points);
    }
  }
  type Run = {
    edge: SheetEdge;
    points: { x: number; y: number }[];
    art: SymbolArt;
    key: string;
    index: number;
    count: number;
    posed: boolean;
    saved: NonNullable<MifaDocument["icons"]>[string] | undefined;
    leg: { vertical: boolean; perp: number; a: number; b: number; len: number };
  };
  const runs: Run[] = [];
  for (const edge of edges) {
    const parts = edge.label
      .split(" · ")
      .map((part) => part.trim())
      .filter((part) => transportArtwork(part));
    const points = routes.get(edge.id);
    if (!parts.length || !points) continue;
    const leg = longestRun(points);
    if (!leg) continue;
    parts.forEach((part, index) => {
      const labeled = loadedTransport(part, edge.pack ?? "", edge.kind === "empty") ?? transportArtwork(part)!;
      const key = `${edge.id}::${part}`;
      const saved = doc.icons?.[key];
      const art = ART_BY_ID[iconDrawing(labeled.id, saved?.artwork)] ?? labeled;
      runs.push({ edge, points, art, key, index, count: parts.length, posed: Boolean(saved && saved.placed !== false), saved, leg });
    });
  }
  runs.sort((a, b) => b.leg.len - a.leg.len);
  const claims: { artId: string; vertical: boolean; perp: number; a: number; b: number }[] = [];
  const sharesRun = (artId: string, leg: { vertical: boolean; perp: number; a: number; b: number }) =>
    claims.some(
      (claim) =>
        claim.artId === artId &&
        claim.vertical === leg.vertical &&
        Math.abs(claim.perp - leg.perp) < 22 &&
        Math.min(claim.b, leg.b) - Math.max(claim.a, leg.a) > 36,
    );
  for (const run of runs) {
    const legs = straightRuns(run.points);
    if (!run.posed && legs.some((leg) => sharesRun(run.art.id, leg))) continue;
    for (const leg of legs) claims.push({ artId: run.art.id, ...leg });
    const seated = seatLineIcon(run.points, iconArtBox(run.art), run.index, run.count, taken, artFacesRight(run.art));
    const seat = iconSeat(run.saved, seated);
    const flip = run.posed ? run.saved?.flip : seated.flip;
    const turn = run.posed ? run.saved?.turn : seated.turn;
    taken.push(seat);
    icons.push({
      id: `icon:${run.key}`,
      edgeId: run.edge.id,
      art: run.art,
      x: seat.x,
      y: seat.y,
      width: seat.width,
      height: seat.height,
      ...(flip ? { flip: true } : {}),
      ...(turn ? { turn } : {}),
      ...(run.saved?.color ? { color: run.saved.color } : {}),
    });
  }
  return icons;
}

function straightRuns(points: { x: number; y: number }[]) {
  const runs: { vertical: boolean; perp: number; a: number; b: number; len: number }[] = [];
  for (let index = 0; index < points.length - 1; index += 1) {
    const from = points[index];
    const to = points[index + 1];
    const len = Math.hypot(to.x - from.x, to.y - from.y);
    if (len < 48) continue;
    const vertical = Math.abs(to.x - from.x) <= Math.abs(to.y - from.y);
    runs.push({
      vertical,
      perp: vertical ? (from.x + to.x) / 2 : (from.y + to.y) / 2,
      a: vertical ? Math.min(from.y, to.y) : Math.min(from.x, to.x),
      b: vertical ? Math.max(from.y, to.y) : Math.max(from.x, to.x),
      len,
    });
  }
  return runs;
}

function longestRun(points: { x: number; y: number }[]) {
  return straightRuns(points).sort((a, b) => b.len - a.len)[0] ?? null;
}

function laneMap(edges: SheetEdge[]) {
  const order: string[][] = [];
  const index = new Map<string, number>();
  for (const edge of edges) {
    const key = [edge.from, edge.to].sort().join("\0");
    const at = index.get(key);
    if (at === undefined) {
      index.set(key, order.length);
      order.push([edge.id]);
    } else order[at].push(edge.id);
  }
  const lanes = new Map<string, number>();
  for (const ids of order) {
    ids.forEach((id, place) => {
      const step = Math.ceil(place / 2);
      lanes.set(id, place === 0 ? 0 : place % 2 === 1 ? step : -step);
    });
  }
  return lanes;
}

function markerId(color: string) {
  return color.replace(/[^a-z0-9]/gi, "").toLowerCase() || "line";
}

function LineGlyph({ kind, title }: { kind: FlowKind; title?: string }) {
  const style = FLOW_STROKE[kind];
  return (
    <svg width="22" height="12" viewBox="0 0 22 12" style={{ width: 22, height: 12 }} aria-hidden={title ? undefined : true} role={title ? "img" : undefined} aria-label={title}>
      <title>{title}</title>
      <line x1="1" y1="6" x2="15" y2="6" stroke={style.stroke} strokeWidth="1.6" strokeDasharray={style.dash} />
      <path d="M13 2.5 L20 6 L13 9.5" fill="none" stroke={style.stroke} strokeWidth="1.6" />
    </svg>
  );
}

const SHEET_EDGES = [
  { id: "n", cursor: "ns-resize" },
  { id: "s", cursor: "ns-resize" },
  { id: "e", cursor: "ew-resize" },
  { id: "w", cursor: "ew-resize" },
  { id: "nw", cursor: "nwse-resize" },
  { id: "ne", cursor: "nesw-resize" },
  { id: "se", cursor: "nwse-resize" },
  { id: "sw", cursor: "nesw-resize" },
] as const;

function SheetEdges({ zoom, onResizeStart }: { zoom: number; onResizeStart: (edge: string, event: ReactPointerEvent<HTMLDivElement>) => void }) {
  const band = 10 / Math.max(zoom, 0.05);
  const place: Record<(typeof SHEET_EDGES)[number]["id"], { left?: number; right?: number; top?: number; bottom?: number; width?: number; height?: number }> = {
    n: { left: band, right: band, top: -band / 2, height: band },
    s: { left: band, right: band, bottom: -band / 2, height: band },
    e: { top: band, bottom: band, right: -band / 2, width: band },
    w: { top: band, bottom: band, left: -band / 2, width: band },
    nw: { left: -band / 2, top: -band / 2, width: band, height: band },
    ne: { right: -band / 2, top: -band / 2, width: band, height: band },
    se: { right: -band / 2, bottom: -band / 2, width: band, height: band },
    sw: { left: -band / 2, bottom: -band / 2, width: band, height: band },
  };
  return (
    <>
      {SHEET_EDGES.map((edge) => (
        <div
          key={edge.id}
          aria-label={`Extend the sheet ${edge.id}`}
          title="Drag to extend the sheet"
          className="absolute z-40 hover:bg-[#1b4f9c]/35"
          style={{ ...place[edge.id], cursor: edge.cursor }}
          onPointerDown={(event) => {
            if (event.button !== 0) return;
            event.stopPropagation();
            event.preventDefault();
            onResizeStart(edge.id, event);
          }}
        />
      ))}
    </>
  );
}

function TitleBlock({ project }: { project: ProjectInfo }) {
  const line = [project.rate && `${project.rate} veh/h`, project.shifts && `${project.shifts} shifts`, project.perDay && `${project.perDay} veh/day`].filter(Boolean).join(" · ");
  return (
    <div className="pointer-events-none absolute top-4 left-4 max-w-md text-[#202124]">
      <p className="text-[11px] tracking-wide text-[#5f6368] uppercase">{[project.plant, project.shop].filter(Boolean).join(" · ") || "MIFA"}</p>
      <p className="text-sm font-semibold">{project.name}</p>
      <p className="text-[12px] text-[#5f6368]">
        {[project.scenario, line, project.diversity].filter(Boolean).join(" · ")}
        {project.updated ? ` · ${project.updated}` : ""}
      </p>
    </div>
  );
}

function Field({ label, value, onChange, width = "w-28" }: { label: string; value: string; onChange: (value: string) => void; width?: string }) {
  return (
    <label className={cn("grid h-8 shrink-0 content-center rounded-lg border border-[#d0d7de] bg-white px-1.5 focus-within:border-[#1b4f9c] focus-within:ring-3 focus-within:ring-[#1b4f9c]/30", width)}>
      <span className="truncate text-[9px] leading-[10px] font-medium tracking-wide text-[#5f6368] uppercase">{label}</span>
      <input
        aria-label={label}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-[13px] w-full min-w-0 bg-transparent text-[13px] leading-[13px] text-[#202124] outline-none"
      />
    </label>
  );
}

const FLOW_BANDS = FLOW_GROUPS.map((group, index, groups) => {
  const start = groups.slice(0, index).reduce((sum, item) => sum + item.count, 0);
  return { name: group.name, columns: FLOW_COLUMNS.slice(start, start + group.count) };
});

function lanePieces(flow: Flow, column: (typeof FLOW_COLUMNS)[number], nodes: SheetNode[], edges: SheetEdge[]) {
  const target = bindTarget(column.key);
  if (!target) return [];
  if (target.role === "symbol") {
    return nodes
      .filter((node) => node.kind === target.kind && node.flowIds.includes(flow.id))
      .map((node) => ({ id: node.id, name: node.label || column.short, role: "node" as const }));
  }
  return edges
    .filter((edge) => {
      if (edge.kind !== target.kind || !edge.flowIds.includes(flow.id)) return false;
      const from = nodes.find((node) => node.id === edge.from);
      const to = nodes.find((node) => node.id === edge.to);
      return Boolean(from && to && fieldForConnection(from.kind, to.kind, edge.kind) === column.key);
    })
    .map((edge) => ({ id: edge.id, name: edge.label || column.short, role: "edge" as const }));
}

const PLAIN_LAYER_NAMES = new Set(["Supplier", "Symbol", "Layer", "Text", "Line", "Circle", "Rectangle"]);

function clusterBands(ids: string[], byId: Map<string, { id: string; x: number; y: number; width: number; height: number }>) {
  const boxes = ids.map((id) => byId.get(id)).filter((box): box is { id: string; x: number; y: number; width: number; height: number } => box !== undefined && !box.id.startsWith("icon:"));
  const sorted = [...boxes].sort((a, b) => a.y - b.y || a.x - b.x);
  const bands: (typeof boxes)[] = [];
  for (const box of sorted) {
    const slice = { top: box.y, bottom: box.y + Math.min(box.height, 96) };
    const band = bands.find((members) =>
      members.some((other) => {
        const otherSlice = { top: other.y, bottom: other.y + Math.min(other.height, 96) };
        return Math.max(slice.top, otherSlice.top) - Math.min(slice.bottom, otherSlice.bottom) < 40;
      }),
    );
    if (band) band.push(box);
    else bands.push([box]);
  }
  return bands
    .sort((a, b) => Math.min(...a.map((box) => box.y)) - Math.min(...b.map((box) => box.y)))
    .map((band) => [...band].sort((a, b) => a.x - b.x).map((box) => box.id));
}

function bandHeading(ids: string[], byId: Map<string, { x: number }>, nameOf: (id: string) => string, skip: string) {
  const texts = ids
    .map((id) => ({ name: nameOf(id).trim(), x: byId.get(id)?.x ?? 0 }))
    .filter((item) => item.name.length >= 3 && item.name.length <= 42 && item.name === item.name.toUpperCase() && !item.name.includes("=") && item.name !== skip && !PLAIN_LAYER_NAMES.has(item.name))
    .sort((a, b) => a.x - b.x);
  if (texts[0]) return texts[0].name;
  for (const id of ids) {
    const name = nameOf(id);
    if (name && name !== skip && !PLAIN_LAYER_NAMES.has(name) && !name.includes("=") && name.length >= 4) return name;
  }
  return "Flow";
}

function FlowLanes({
  flows,
  nodes,
  edges,
  marks,
  icons,
  boxes,
  fixed,
  hidden,
  folded,
  selectedNodeId,
  selectedEdgeId,
  selectedFlowId,
  group,
  binding,
  onToggleFold,
  onToggleHidden,
  onLock,
  onFlow,
  onPiece,
  onPatch,
  onDelete,
  onBind,
}: {
  flows: Flow[];
  nodes: SheetNode[];
  edges: SheetEdge[];
  marks: Mark[];
  icons: { id: string; edgeId: string; name: string }[];
  boxes: { id: string; x: number; y: number; width: number; height: number }[];
  fixed?: Record<string, true>;
  hidden: Record<string, true>;
  folded: Record<string, boolean>;
  selectedNodeId: string | null;
  selectedEdgeId: string | null;
  selectedFlowId: string | null;
  group: string[];
  binding: { flowId: string; column: keyof Flow } | null;
  onToggleFold: (id: string) => void;
  onToggleHidden: (ids: string[]) => void;
  onLock: (id: string) => void;
  onFlow: (id: string) => void;
  onPiece: (id: string, flowId: string | null, role: "node" | "edge") => void;
  onPatch: (id: string, key: keyof Flow, value: string | boolean) => void;
  onDelete: (id: string) => void;
  onBind: (flowId: string, column: keyof Flow) => void;
}) {
  const [openFields, setOpenFields] = useState<string | null>(null);
  const byId = new Map(boxes.map((box) => [box.id, box]));
  const parents = containerOf(boxes);
  const children = new Map<string, string[]>();
  for (const [id, host] of parents) {
    if (id.startsWith("icon:")) continue;
    const list = children.get(host) ?? [];
    list.push(id);
    children.set(host, list);
  }
  const nameOf = (id: string) => pieceName(id, nodes, marks, icons);
  function pieceLabel(id: string, skip: string) {
    const own = bandHeading([id], byId, nameOf, skip);
    if (own !== "Flow") return own;
    const nested = bandHeading(children.get(id) ?? [], byId, nameOf, skip);
    if (nested !== "Flow") return nested;
    const name = nameOf(id);
    if (name && name !== skip && !PLAIN_LAYER_NAMES.has(name) && !name.includes("=") && name.length >= 4) return name;
    return "";
  }
  function titleFor(ids: string[], skip: string) {
    const labels: string[] = [];
    for (const id of ids) {
      const label = pieceLabel(id, skip);
      if (label && label !== skip && !labels.includes(label)) labels.push(label);
    }
    const upper = labels.filter((label) => label === label.toUpperCase());
    const chosen = (upper.length ? upper : labels).slice(0, ids.length > 4 ? 1 : 2);
    if (chosen.length) return chosen.join(" · ");
    return ids.length === 1 ? nameOf(ids[0]) : "Flow";
  }
  function layerChip(id: string) {
    const name = pieceLabel(id, "") || nameOf(id);
    const nested = (children.get(id)?.length ?? 0) > 0;
    const open = nested && Boolean(folded[id]);
    const off = Boolean(hidden[id]);
    const locked = Boolean(fixed?.[id]);
    const selected = selectedNodeId === id || group.includes(id);
    const flowId = nodes.find((node) => node.id === id)?.flowIds[0] ?? null;
    return (
      <div key={id} className={cn("flex max-w-48 shrink-0 items-center rounded border", selected ? "border-[#1b4f9c] bg-[#e8f0fe]" : "border-[#e6e9ed] bg-white", off && "opacity-45")}>
        <button type="button" aria-label={off ? `Show ${name}` : `Hide ${name}`} aria-pressed={off} className="flex size-6 shrink-0 items-center justify-center text-[#5f6368]" onClick={() => onToggleHidden([id])}>
          {off ? <EyeOff className="size-3.5" /> : <Eye className="size-3.5" />}
        </button>
        {nested ? (
          <button type="button" aria-label={open ? `Collapse ${name}` : `Expand ${name}`} className="flex size-5 shrink-0 items-center justify-center text-[#5f6368]" onClick={() => onToggleFold(id)}>
            {open ? <ChevronDown className="size-3" /> : <ChevronRight className="size-3" />}
          </button>
        ) : null}
        <button type="button" aria-pressed={selected} className="min-w-0 flex-1 truncate px-1 py-1 text-left text-[11px]" onClick={() => onPiece(id, flowId, "node")}>
          {name}
        </button>
        <button type="button" aria-label={locked ? `Unlock ${name}` : `Lock ${name}`} aria-pressed={locked} className={cn("flex size-6 shrink-0 items-center justify-center rounded", locked ? "text-[#1b4f9c]" : "text-[#9aa0a6]")} onClick={() => onLock(id)}>
          {locked ? <Lock className="size-3" /> : <LockOpen className="size-3" />}
        </button>
      </div>
    );
  }
  function lineChip(id: string) {
    const edge = edges.find((item) => item.id === id);
    const name = edge?.label || (edge?.kind === "empty" ? "Empty return" : edge?.kind === "information" ? "Information" : "Line");
    const off = Boolean(hidden[id]);
    const selected = selectedEdgeId === id;
    return (
      <div key={id} className={cn("flex max-w-36 shrink-0 flex-col gap-0.5", off && "opacity-45")}>
        <div className={cn("flex items-center rounded border", selected ? "border-[#1b4f9c] bg-[#1b4f9c] text-white" : "border-[#f6d2ce] bg-[#fce8e6] text-[#a50e0e]")}>
          <button type="button" aria-label={off ? `Show ${name}` : `Hide ${name}`} aria-pressed={off} className="flex size-6 shrink-0 items-center justify-center" onClick={() => onToggleHidden([id])}>
            {off ? <EyeOff className="size-3.5" /> : <Eye className="size-3.5" />}
          </button>
          <button type="button" aria-pressed={selected} className="min-w-0 flex-1 truncate px-1 py-1 text-left text-[11px]" onClick={() => onPiece(id, edge?.flowIds[0] ?? null, "edge")}>
            {name}
          </button>
        </div>
        {icons
          .filter((icon) => icon.edgeId === id)
          .map((icon) => (
            <button key={icon.id} type="button" aria-pressed={selectedNodeId === icon.id} className={cn("truncate rounded px-1.5 py-0.5 text-left text-[10px]", selectedNodeId === icon.id ? "bg-[#1b4f9c] text-white" : "bg-[#f7f8fa] text-[#3c4043]")} onClick={() => onPiece(icon.id, edge?.flowIds[0] ?? null, "node")}>
              {icon.name}
            </button>
          ))}
      </div>
    );
  }
  function bandView(ids: string[], depth: number, skip: string): ReactNode {
    if (!ids.length) return null;
    const title = titleFor(ids, skip);
    const members = new Set(ids);
    const sequence = [
      ...ids.map((id) => ({ kind: "node" as const, id, x: byId.get(id)?.x ?? 0 })),
      ...edges
        .filter((edge) => members.has(edge.from) && members.has(edge.to))
        .map((edge) => ({ kind: "edge" as const, id: edge.id, x: ((byId.get(edge.from)?.x ?? 0) + (byId.get(edge.to)?.x ?? 0)) / 2 })),
    ].sort((a, b) => a.x - b.x);
    const off = ids.every((id) => hidden[id]);
    const hosts = ids.filter((id) => folded[id] && (children.get(id)?.length ?? 0) > 0);
    return (
      <div key={ids.join(":")} className="border-b border-[#e6e9ed]" style={{ marginLeft: depth ? 14 : 0 }}>
        <div className="flex items-center gap-1 px-2 pt-1.5">
          <button type="button" aria-label={off ? `Show ${title}` : `Hide ${title}`} aria-pressed={off} className="flex size-6 items-center justify-center rounded text-[#5f6368]" onClick={() => onToggleHidden(ids)}>
            {off ? <EyeOff className="size-3.5" /> : <Eye className="size-3.5" />}
          </button>
          <span className="truncate text-[12px] font-medium text-[#202124]">{title}</span>
        </div>
        <div className="flex items-start gap-1 overflow-x-auto px-2 py-1">
          {sequence.map((piece) => (piece.kind === "edge" ? lineChip(piece.id) : layerChip(piece.id)))}
        </div>
        {hosts.map((id) => (
          <div key={id} className="mb-1 border-l border-[#d0d7de]">
            {clusterBands(children.get(id) ?? [], byId).map((band) => bandView(band, depth + 1, pieceLabel(id, "") || title))}
          </div>
        ))}
      </div>
    );
  }
  const topIds = boxes.map((box) => box.id).filter((id) => !id.startsWith("icon:") && !parents.has(id));
  const drawing = clusterBands(topIds, byId);
  return (
    <div className="flex min-w-0 flex-col">
      {flows.map((flow) => {
        const title = flowTitle(flow);
        const off = Boolean(hidden[flow.id]);
        const fields = openFields === flow.id || binding?.flowId === flow.id;
        const shown = new Set(FLOW_BANDS.flatMap((band) => band.columns.flatMap((column) => lanePieces(flow, column, nodes, edges).map((piece) => piece.id))));
        const extra = nodes.filter((node) => node.flowIds.includes(flow.id) && !shown.has(node.id));
        return (
          <div key={flow.id} className={cn("border-b border-[#e6e9ed]", selectedFlowId === flow.id && "bg-[#f4f8fe]")}>
            <div className="flex flex-wrap items-center gap-2 px-2 py-1.5">
              <button type="button" aria-label={off ? `Show ${title}` : `Hide ${title}`} aria-pressed={off} className="flex size-6 items-center justify-center rounded text-[#5f6368]" onClick={() => onToggleHidden([flow.id])}>
                {off ? <EyeOff className="size-3.5" /> : <Eye className="size-3.5" />}
              </button>
              <button type="button" className="text-left text-[12px] font-medium text-[#202124]" onClick={() => onFlow(flow.id)}>
                {title}
              </button>
              <input aria-label="supplier" value={flow.supplier} onChange={(event) => onPatch(flow.id, "supplier", event.target.value)} placeholder="Supplier" className="h-7 w-36 rounded border border-[#e6e9ed] px-1.5 text-[12px] outline-none" />
              <button type="button" aria-expanded={fields} className={cn("h-7 rounded px-2 text-[12px]", fields ? "bg-[#e8f0fe] font-medium text-[#1b4f9c]" : "text-[#3c4043] hover:bg-[#e8eaed]")} onClick={() => setOpenFields(fields && binding?.flowId !== flow.id ? null : flow.id)}>
                Fields
              </button>
              <button type="button" aria-label="Delete flow" className="text-[11px] text-[#c5221f]" onClick={() => onDelete(flow.id)}>
                Delete
              </button>
            </div>
            {fields ? (
            <div className="flex min-w-max border-t border-[#e6e9ed]">
            {FLOW_BANDS.map((band) => (
              <section key={band.name} className="flex shrink-0 flex-col border-r border-[#e6e9ed] px-1 py-1">
                <p className="px-1 text-[10px] font-semibold tracking-wide text-[#5f6368] uppercase">{band.name}</p>
                <div className="flex">
                  {band.columns.map((column) => {
                    const pieces = lanePieces(flow, column, nodes, edges);
                    const bound = binding?.flowId === flow.id && binding.column === column.key;
                    return (
                      <div key={column.key} className={cn("flex w-36 flex-col gap-1 px-1 py-1", bound && "rounded bg-[#d2e3fc]")}>
                        <div className="flex items-center justify-between gap-1">
                          <span className="truncate text-[10px] font-medium text-[#3c4043]" title={column.header}>
                            {column.short}
                          </span>
                          {bindTarget(column.key) ? (
                            <button type="button" aria-label={`Bind ${column.header}`} aria-pressed={bound} className={cn("flex size-5 items-center justify-center rounded text-[#1b4f9c]", bound ? "bg-[#1b4f9c] text-white" : "hover:bg-[#e8f0fe]")} onClick={() => onBind(flow.id, column.key)}>
                              <Link2 className="size-3" />
                            </button>
                          ) : null}
                        </div>
                        <FlowCell flow={flow} column={column.key} onChange={(value) => onPatch(flow.id, column.key, value)} />
                        {pieces.map((piece) => (
                          <div key={piece.id} className="flex flex-col gap-0.5">
                            <button
                              type="button"
                              aria-pressed={piece.role === "edge" ? selectedEdgeId === piece.id : selectedNodeId === piece.id || group.includes(piece.id)}
                              className={cn(
                                "truncate rounded px-1.5 py-0.5 text-left text-[11px]",
                                (piece.role === "edge" ? selectedEdgeId === piece.id : selectedNodeId === piece.id || group.includes(piece.id))
                                  ? "bg-[#1b4f9c] text-white"
                                  : piece.role === "edge"
                                    ? "bg-[#fce8e6] text-[#a50e0e] hover:bg-[#f6d2ce]"
                                    : "bg-[#e8f0fe] text-[#174ea6] hover:bg-[#d2e3fc]",
                              )}
                              onClick={() => onPiece(piece.id, flow.id, piece.role)}
                            >
                              {piece.name}
                            </button>
                            {piece.role === "edge"
                              ? icons
                                  .filter((icon) => icon.edgeId === piece.id)
                                  .map((icon) => (
                                    <button
                                      key={icon.id}
                                      type="button"
                                      aria-pressed={selectedNodeId === icon.id}
                                      className={cn("truncate rounded px-1.5 py-0.5 text-left text-[10px]", selectedNodeId === icon.id ? "bg-[#1b4f9c] text-white" : "bg-[#f7f8fa] text-[#3c4043] hover:bg-[#e8eaed]")}
                                      onClick={() => onPiece(icon.id, flow.id, "node")}
                                    >
                                      {icon.name}
                                    </button>
                                  ))
                              : null}
                          </div>
                        ))}
                      </div>
                    );
                  })}
                </div>
              </section>
            ))}
            {extra.length ? (
              <section className="flex w-40 shrink-0 flex-col gap-1 px-2 py-2">
                <p className="text-[10px] font-semibold tracking-wide text-[#5f6368] uppercase">Also</p>
                {extra.map((node) => (
                  <button key={node.id} type="button" aria-pressed={selectedNodeId === node.id} className={cn("truncate rounded px-1.5 py-0.5 text-left text-[11px]", selectedNodeId === node.id ? "bg-[#1b4f9c] text-white" : "bg-[#e8f0fe] text-[#174ea6]")} onClick={() => onPiece(node.id, flow.id, "node")}>
                    {node.label || "Symbol"}
                  </button>
                ))}
              </section>
            ) : null}
            </div>
            ) : null}
          </div>
        );
      })}
      <div className="px-3 pt-2 pb-1">
        <p className="text-[10px] font-semibold tracking-wide text-[#5f6368] uppercase">On the drawing</p>
        <p className="text-[12px] text-[#5f6368]">Each row is a flow across the sheet, left to right. Open a building to see the flows inside it. The eye shows or hides that flow or layer.</p>
      </div>
      {drawing.length ? drawing.map((band) => bandView(band, 0, "")) : <p className="px-3 py-2 text-[12px] text-[#5f6368]">Nothing on the sheet yet.</p>}
    </div>
  );
}

function FlowCell({ flow, column, onChange }: { flow: Flow; column: keyof Flow; onChange: (value: string | boolean) => void }) {
  if (BOOL_KEYS.has(column)) {
    const checked = Boolean(flow[column]);
    return <input aria-label={column} type="checkbox" checked={checked} onChange={(event) => onChange(event.target.checked)} />;
  }
  if (column === "packaging") {
    return (
      <select aria-label="Packaging type" value={flow.packaging} onChange={(event) => onChange(event.target.value)} className="h-7 w-16 bg-transparent text-[12px]">
        <option value="">—</option>
        <option value="SB">SB</option>
        <option value="LV">LV</option>
      </select>
    );
  }
  return (
    <input aria-label={column} value={String(flow[column] ?? "")} onChange={(event) => onChange(event.target.value)} className="h-7 w-28 bg-transparent px-1 text-[12px] outline-none" />
  );
}
