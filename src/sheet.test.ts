import { describe, expect, it } from "vitest";
import { connectSymbols, linkNodes, matchPlacedSize, omitSymbols, placeSymbol } from "./canvas";
import { groupPieces, pieceGroup, pruneGroups, ungroupPieces } from "./document";
import { addLineCorner, arrange, arrivalFans, arrowOnScreen, arrowSeat, arrowTowardScreen, cornerArrowHeads, bendFromCorner, bendFromMove, bindFlowLine, bindFlowSymbol, bindTarget, blankFlow, buildSheet, canonicalizeSequencers, centerPortsOnMove, dragLineCorner, edgeRoute, flowInk, packInk, routeBetweenSides, routeToward, pinOpenRoutes, emptyDocument, exampleDocument, fieldForConnection, fieldForNode, boxForPercent, clampFont, flowStory, lockToCenter, movePlaced, nestHosts, nextQuarter, paintLayers, orderedIds, containerOf, lineMarkBox, marqueeHits, setLayerLock, symbolPercent, parseMifaDocument, replacedMark, alignBoxes, nudgeLine, pathForFlows, previewPath, mergeMiddleRuns, pathSkipping, previewVisible, quarterBox, removeLineCorner, placeTextFrame, rangeBold, resizeBox, resizeMembers, resizeSheet, runsText, scaleTextRange, styleTextRange, textFrameSize, textRuns, scaledBox, pasteOrigin, pasteShift, straightMove, unionBox, scaledSymbol, seatLineIcon, divideTrunks, everyFlowHidden, slideLineEnd, straightenConnection, strokeAround, unlockNodes, type SheetNode } from "./document";
import { documentToWorkbook, regenerateLayout, workbookToDocument } from "./excel";
import { ART_BY_ID, SYMBOL_ART, artBounds, artBox, artFacesRight, forkliftWheel, iconArtBox, loadedTransport, transportArtwork } from "./symbol-art";
import { familyDrawings, iconDrawing, libraryDrawings, symbolFamily, SYMBOL_FAMILIES } from "./symbol-variations";
import { BATCH_COLORS, carriedCellStroke, placeArtPath, productionLineMetrics, SEQUENCE_COLORS } from "./symbol-shape";

describe("MIFA sheet built from the flow register", () => {
  const doc = exampleDocument();
  const sheet = buildSheet(doc);

  it("keeps the production line on the right and returns empties to the left", () => {
    const line = sheet.nodes.find((node) => node.kind === "line");
    const kit = sheet.nodes.find((node) => node.kind === "kitting");
    const empties = sheet.nodes.filter((node) => node.kind === "empties");
    const emptyDock = sheet.nodes.find((node) => node.kind === "emptiesDock");
    expect(line).toBeTruthy();
    expect(kit).toBeTruthy();
    expect(line!.x).toBeGreaterThan(kit!.x + 200);
    const supplier = sheet.nodes.find((node) => node.kind === "supplier");
    const dock = sheet.nodes.find((node) => node.kind === "dock");
    expect(dock && supplier && dock.x).toBeGreaterThan((supplier?.x ?? 0) + (supplier?.width ?? 0) + 240);
    const shared = sheet.edges.filter((edge) => edge.from.startsWith("supplier:") && edge.to.startsWith("dock:"));
    expect(shared.map((edge) => edge.pack).sort()).toEqual(["LV", "SB"]);
    expect(flowInk(shared.find((edge) => edge.pack === "SB")!)).toEqual({ stroke: "#00ff00", dash: "" });
    expect(flowInk(shared.find((edge) => edge.pack === "LV")!)).toEqual({ stroke: "#00b0f0", dash: "" });
    expect(flowInk({ kind: "empty", pack: "SB" })).toEqual({ stroke: "#202124", dash: "" });
    expect(flowInk({ kind: "information" })).toEqual({ stroke: "#1b4f9c", dash: "5 4" });
    expect(packInk("buffer", ["SB"])).toBe("#00ff00");
    expect(packInk("warehouse", ["LV"])).toBe("#00b0f0");
    expect(packInk("warehouse", ["SB", "LV"])).toBeUndefined();
    expect(packInk("empties", ["SB"])).toBeUndefined();
    expect(line!.height).toBeGreaterThan(line!.width);
    expect(empties.every((node) => node.x < line!.x)).toBe(true);
    const served = empties.find((node) => sheet.edges.some((edge) => edge.kind === "empty" && edge.from === node.id && edge.to === emptyDock?.id));
    expect(emptyDock && served && emptyDock.x).toBeLessThan(served?.x ?? 0);
    expect(empties.every((node) => node.y > line!.y)).toBe(true);
  });

  it("draws the LV kitting chain and leaves sequencing off that flow", () => {
    const path = pathForFlows(sheet, ["f-lv"]);
    const labels = sheet.nodes.filter((node) => path.nodes.has(node.id)).map((node) => node.label);
    expect(labels).toContain("Kit 1");
    expect(labels).toContain("WH 1");
    expect(labels).not.toContain("Seq 1");
    expect(labels).toContain("WMS");
  });

  it("follows a tall production line at the height of the flow", () => {
    const from: SheetNode = { id: "sequencing:1", kind: "sequencing", symbol: "sequencing", label: "Seq 1", x: 1016, y: 128, width: 148, height: 80, flowIds: ["f-sb"] };
    const line: SheetNode = { id: "line:Line", kind: "line", symbol: "production", label: "Line", x: 2648, y: 8, width: 96, height: 1792, flowIds: ["f-sb"] };
    const route = edgeRoute(from, line);
    const start = route.points[0];
    const end = route.points[route.points.length - 1];
    expect(end.x).toBeCloseTo(line.x);
    expect(end.y).toBeCloseTo(start.y);
    expect(end.y).toBeGreaterThan(line.y);
    expect(end.y).toBeLessThan(from.y + from.height);
    expect(route.corners).toHaveLength(0);
    const remembered = edgeRoute(from, line, {
      x: 0,
      y: 0,
      from: { side: "e", at: 168 },
      to: { side: "w", at: 904 },
      corners: [
        { x: 1711, y: 168 },
        { x: 1711, y: 296 },
      ],
    });
    const arrival = remembered.points[remembered.points.length - 1];
    expect(arrival.y).toBeCloseTo(remembered.points[0].y);
    expect(arrival.x).toBeCloseTo(line.x);
  });

  it("keeps a note nested in a symbol with that symbol during preview", () => {
    const supplier = sheet.nodes.find((node) => node.kind === "supplier")!;
    const dock = sheet.nodes.find((node) => node.kind === "dock")!;
    const note = { id: "mark-note", x: supplier.x + 8, y: supplier.y + 10, width: 40, height: 16 };
    const frame = { id: "mark-frame", x: supplier.x + 4, y: supplier.y + 4, width: supplier.width - 8, height: 28 };
    const loose = { id: "mark-loose", x: dock.x + dock.width + 40, y: dock.y, width: 30, height: 12 };
    const hosts = nestHosts([
      { id: supplier.id, x: supplier.x, y: supplier.y, width: supplier.width, height: supplier.height },
      { id: dock.id, x: dock.x, y: dock.y, width: dock.width, height: dock.height },
      frame,
      note,
      loose,
    ]);
    expect(hosts.get(note.id)).toBe(supplier.id);
    expect(hosts.get(frame.id)).toBe(supplier.id);
    expect(hosts.has(loose.id)).toBe(false);
    const path = previewPath(sheet, supplier.id);
    expect(path.nodes.has(hosts.get(note.id)!)).toBe(true);
    expect(path.nodes.has(hosts.get(frame.id)!)).toBe(true);
    const boxes = [
      ...sheet.nodes.map((node) => ({ id: node.id, x: node.x, y: node.y, width: node.width, height: node.height })),
      frame,
      note,
      loose,
    ];
    expect(previewVisible(note.id, "node", path, boxes)).toBe(true);
    expect(previewVisible(frame.id, "node", path, boxes)).toBe(true);
    expect(previewVisible(loose.id, "node", path, boxes)).toBe(false);
  });

  it("keeps a symbol on the preview path solid when it sits inside a larger shape", () => {
    const boxes = [
      { id: "building", x: 0, y: 0, width: 400, height: 300 },
      { id: "truck", x: 40, y: 40, width: 80, height: 30 },
      { id: "label", x: 50, y: 44, width: 20, height: 10 },
      { id: "other", x: 500, y: 40, width: 40, height: 20 },
    ];
    const path = { nodes: new Set(["truck"]), edges: new Set(["link"]) };
    expect(previewVisible("truck", "node", path, boxes)).toBe(true);
    expect(previewVisible("label", "node", path, boxes)).toBe(true);
    expect(previewVisible("building", "node", path, boxes)).toBe(false);
    expect(previewVisible("other", "node", path, boxes)).toBe(false);
    expect(previewVisible("link", "edge", path, boxes)).toBe(true);
    expect(previewVisible("other-link", "edge", path, boxes)).toBe(false);
  });

  it("continues from the hovered symbol to the line and then back", () => {
    const seq = sheet.nodes.find((node) => node.kind === "sequencing");
    const path = previewPath(sheet, seq!.id);
    const labels = sheet.nodes.filter((node) => path.nodes.has(node.id)).map((node) => node.label);
    expect(labels).toHaveLength(3);
    expect(labels).toEqual(expect.arrayContaining(["Seq 1", "Line", "Empties 2"]));
    expect(flowStory(sheet, seq!.id).steps).toEqual(["Seq 1", "Line", "Empties 2"]);
  });

  it("follows every route that leaves a shared symbol, and the return", () => {
    const supplier = sheet.nodes.find((node) => node.kind === "supplier");
    const path = previewPath(sheet, supplier!.id);
    const labels = sheet.nodes.filter((node) => path.nodes.has(node.id)).map((node) => node.label);
    expect(labels).not.toContain("WMS");
    expect(flowStory(sheet, supplier!.id).routes).toEqual([
      ["Supplier", "Dock 1", "WH 1", "Kit 1", "Line", "Empties 1", "Empty dock 2"],
      ["Supplier", "Dock 1", "WH 2", "Seq 1", "Line", "Empties 2"],
    ]);
    const dock = sheet.nodes.find((node) => node.label === "Dock 1");
    const fromDock = sheet.nodes.filter((node) => previewPath(sheet, dock!.id).nodes.has(node.id)).map((node) => node.label);
    expect(fromDock).not.toContain("Supplier");
    expect(fromDock).toContain("Kit 1");
    expect(fromDock).toContain("Seq 1");
    expect(fromDock).toContain("Line");
  });

  it("follows a hand-drawn line through the whole run of that colour", () => {
    const blank = buildSheet(emptyDocument());
    const links = [
      { id: "a", from: "dock", to: "store", kind: "material" as const, label: "", flowIds: [] as string[] },
      { id: "b", from: "store", to: "seq", kind: "material" as const, label: "", flowIds: [] as string[] },
      { id: "c", from: "seq", to: "line", kind: "material" as const, label: "", flowIds: [] as string[] },
      { id: "d", from: "store", to: "other", kind: "material" as const, label: "", flowIds: [] as string[] },
      { id: "e", from: "line", to: "empties", kind: "empty" as const, label: "", flowIds: [] as string[] },
      { id: "f", from: "store", to: "wms", kind: "information" as const, label: "", flowIds: [] as string[] },
    ];
    const ink = { a: "#00ff00", b: "#00ff00", c: "#00ff00", d: "#00b0f0", e: "#00ff00", f: "#00ff00" };
    const path = previewPath(blank, "a", links, ink);
    expect([...path.edges].sort()).toEqual(["a", "b", "c", "e"]);
    expect(path.nodes.has("dock")).toBe(true);
    expect(path.nodes.has("line")).toBe(true);
    expect(path.nodes.has("empties")).toBe(true);
    expect(path.nodes.has("other")).toBe(false);
    expect(path.edges.has("f")).toBe(false);
    const fromStore = previewPath(blank, "store", links, ink);
    expect([...fromStore.edges].sort()).toEqual(["a", "b", "c", "d", "e", "f"]);
    const alone = previewPath(blank, "mark-note", links, ink);
    expect(alone.nodes.has("mark-note")).toBe(true);
    expect(alone.edges.size).toBe(0);
  });

  it("draws one trunk where middle runs overlap and keeps each line's own ends", () => {
    const merged = mergeMiddleRuns([
      { id: "a", color: "#00ff00", points: [{ x: 0, y: 10 }, { x: 40, y: 10 }, { x: 40, y: 100 }, { x: 120, y: 100 }] },
      { id: "b", color: "#00ff00", points: [{ x: 0, y: 40 }, { x: 44, y: 40 }, { x: 44, y: 80 }, { x: 130, y: 80 }] },
    ]);
    expect(merged.trunks).toHaveLength(1);
    expect([...merged.trunks[0].edgeIds].sort()).toEqual(["a", "b"]);
    expect(merged.trunks[0].y1).toBe(10);
    expect(merged.trunks[0].y2).toBe(100);
    const a = merged.points.get("a")!;
    const b = merged.points.get("b")!;
    expect(a[0]).toEqual({ x: 0, y: 10 });
    expect(a[3]).toEqual({ x: 120, y: 100 });
    expect(b[0]).toEqual({ x: 0, y: 40 });
    expect(b[3]).toEqual({ x: 130, y: 80 });
    expect(a[1].x).toBe(42);
    expect(b[1].x).toBe(42);
    expect(a[1].y).toBe(10);
    expect(b[1].y).toBe(40);
    expect(merged.skip.get("a")?.has(1)).toBe(true);
    expect(merged.skip.get("a")?.has(0)).toBe(false);
    expect(pathSkipping(a, merged.skip.get("a") ?? new Set(), [])).toBe("M 0 10 L 42 10 M 42 100 L 120 100");
  });

  it("does not merge a different colour, or the leg that leaves a symbol", () => {
    const merged = mergeMiddleRuns([
      { id: "a", color: "green", points: [{ x: 0, y: 10 }, { x: 40, y: 10 }, { x: 40, y: 100 }, { x: 80, y: 100 }] },
      { id: "b", color: "blue", points: [{ x: 0, y: 10 }, { x: 40, y: 10 }, { x: 40, y: 100 }, { x: 90, y: 100 }] },
    ]);
    expect(merged.trunks).toHaveLength(2);
    expect(merged.trunks.every((trunk) => trunk.edgeIds.length === 1)).toBe(true);
    expect(merged.points.get("a")?.[0]).toEqual({ x: 0, y: 10 });
    expect(merged.points.get("b")?.[3]).toEqual({ x: 90, y: 100 });
  });

  it("leaves a straight line whole and keeps distant corridors apart", () => {
    const straight = [{ x: 0, y: 10 }, { x: 100, y: 10 }];
    const alone = mergeMiddleRuns([{ id: "a", color: "green", points: straight }]);
    expect(alone.trunks).toHaveLength(0);
    expect(alone.skip.get("a")).toBeUndefined();
    expect(alone.points.get("a")).toEqual(straight);
    const apart = mergeMiddleRuns([
      { id: "a", color: "green", points: [{ x: 0, y: 0 }, { x: 40, y: 0 }, { x: 40, y: 80 }, { x: 10, y: 80 }] },
      { id: "b", color: "green", points: [{ x: 0, y: 20 }, { x: 80, y: 20 }, { x: 80, y: 90 }, { x: 20, y: 90 }] },
    ]);
    expect(apart.trunks).toHaveLength(2);
    expect(apart.points.get("a")?.[1].x).toBe(40);
    expect(apart.points.get("b")?.[1].x).toBe(80);
  });

  it("keeps the shared dock and line on both flows", () => {
    const dock = sheet.nodes.find((node) => node.label === "Dock 1");
    const line = sheet.nodes.find((node) => node.label === "Line");
    expect(dock?.flowIds.sort()).toEqual(["f-lv", "f-sb"]);
    expect(line?.flowIds.sort()).toEqual(["f-lv", "f-sb"]);
  });

  it("leaves a gap between every symbol", () => {
    const hit = sheet.nodes.find((node, index) =>
      sheet.nodes.some(
        (other, otherIndex) =>
          otherIndex > index &&
          node.x < other.x + other.width &&
          node.x + node.width > other.x &&
          node.y < other.y + other.height &&
          node.y + node.height > other.y,
      ),
    );
    expect(hit).toBeUndefined();
  });

  it("puts a new flow on its own row so its symbols stay clear of the rows above", () => {
    const third = blankFlow("3");
    third.id = "f-extra";
    Object.assign(third, {
      building: "Outbound",
      packaging: "SB",
      supplier: "Text",
      dock: "2",
      transportTruck: "Truck",
      warehouse: "3",
      transportToWarehouse: "Forklift",
    });
    const laid = buildSheet({ ...doc, flows: [doc.flows[1], doc.flows[0], third] });
    const box = (label: string) => laid.nodes.find((node) => node.label === label)!;
    const dock1 = box("Dock 1");
    const dock2 = box("Dock 2");
    const wh2 = box("WH 2");
    const wh3 = box("WH 3");
    const seq = box("Seq 1");
    const text = box("Text");
    expect(dock2.y).toBeGreaterThan(dock1.y + dock1.height);
    expect(wh3.y).toBeGreaterThan(wh2.y + wh2.height);
    expect(Math.abs(wh3.x - wh2.x)).toBeLessThan(8);
    expect(text.y).toBeGreaterThan(box("Supplier").y + box("Supplier").height);
    expect(wh2.y).toBeLessThan(seq.y + seq.height);
    expect(seq.y).toBeLessThan(wh2.y + wh2.height);
    const overlaps = laid.nodes.some((node, index) =>
      laid.nodes.some(
        (other, otherIndex) =>
          otherIndex > index &&
          node.x < other.x + other.width &&
          node.x + node.width > other.x &&
          node.y < other.y + other.height &&
          node.y + node.height > other.y,
      ),
    );
    expect(overlaps).toBe(false);
    const crosses = laid.edges.some((edge) => {
      const from = laid.nodes.find((node) => node.id === edge.from)!;
      const to = laid.nodes.find((node) => node.id === edge.to)!;
      const route = edgeRoute(from, to);
      return route.points.slice(0, -1).some((point, index) => {
        const next = route.points[index + 1];
        const x1 = Math.min(point.x, next.x);
        const x2 = Math.max(point.x, next.x);
        const y1 = Math.min(point.y, next.y);
        const y2 = Math.max(point.y, next.y);
        return laid.nodes.some((node) => {
          if (node.id === from.id || node.id === to.id || node.kind === "line") return false;
          const left = Math.max(x1, node.x + 4);
          const right = Math.min(x2, node.x + node.width - 4);
          const top = Math.max(y1, node.y + 4);
          const bottom = Math.min(y2, node.y + node.height - 4);
          return right - left > 8 && bottom - top > 8;
        });
      });
    });
    expect(crosses).toBe(false);
  });

  it("keeps the truck and the forklift apart when two flows share a dock", () => {
    const third = blankFlow("3");
    third.id = "f-share";
    Object.assign(third, { building: "Outbound", packaging: "SB", supplier: "Boxes2", dock: "1", transportTruck: "Truck" });
    const first = { ...doc.flows[1], supplier: "Boxes", dock: "2", warehouse: "1" };
    const second = { ...doc.flows[0], supplier: "Containers", warehouse: "1", kitting: true, kitNumber: "1", sequencing: false };
    const laid = buildSheet({ ...doc, flows: [first, second, third] });
    const taken = laid.nodes.map((node) => ({ x: node.x, y: node.y, width: node.width, height: node.height }));
    const seats: { edge: string; x: number; y: number; width: number; height: number }[] = [];
    for (const edge of laid.edges) {
      const part = edge.label.split(" · ").map((item) => item.trim()).find((item) => transportArtwork(item));
      if (!part) continue;
      const from = laid.nodes.find((node) => node.id === edge.from)!;
      const to = laid.nodes.find((node) => node.id === edge.to)!;
      const route = edgeRoute(from, to);
      const others = laid.edges.filter((item) => item.id !== edge.id).flatMap((item) => {
        const start = laid.nodes.find((node) => node.id === item.from)!;
        const end = laid.nodes.find((node) => node.id === item.to)!;
        return edgeRoute(start, end).points.slice(0, -1).map((point, index) => {
          const next = edgeRoute(start, end).points[index + 1];
          return {
            x: Math.min(point.x, next.x) - 1,
            y: Math.min(point.y, next.y) - 1,
            width: Math.max(2, Math.abs(next.x - point.x) + 2),
            height: Math.max(2, Math.abs(next.y - point.y) + 2),
          };
        });
      });
      const seat = seatLineIcon(route.points, iconArtBox(transportArtwork(part)!), 0, 1, [...taken, ...others]);
      seats.push({ edge: `${from.label}->${to.label}`, ...seat });
      taken.push(seat);
    }
    const hit = seats.some((seat, index) =>
      seats.some(
        (other, otherIndex) =>
          otherIndex > index && seat.x < other.x + other.width && seat.x + seat.width > other.x && seat.y < other.y + other.height && seat.y + seat.height > other.y,
      ),
    );
    expect(hit).toBe(false);
    const truck = seats.find((seat) => seat.edge === "Containers->Dock 1")!;
    const forklift = seats.find((seat) => seat.edge === "Dock 1->WH 1")!;
    expect(forklift.x).toBeGreaterThan(truck.x + truck.width);
    const crosses = laid.edges.some((edge) => {
      const from = laid.nodes.find((node) => node.id === edge.from)!;
      const to = laid.nodes.find((node) => node.id === edge.to)!;
      const route = edgeRoute(from, to);
      return route.points.slice(0, -1).some((point, index) => {
        const next = route.points[index + 1];
        const x1 = Math.min(point.x, next.x);
        const x2 = Math.max(point.x, next.x);
        const y1 = Math.min(point.y, next.y);
        const y2 = Math.max(point.y, next.y);
        return laid.nodes.some((node) => {
          if (node.id === from.id || node.id === to.id || node.kind === "line") return false;
          const left = Math.max(x1, node.x + 4);
          const right = Math.min(x2, node.x + node.width - 4);
          const top = Math.max(y1, node.y + 4);
          const bottom = Math.min(y2, node.y + node.height - 4);
          return right - left > 8 && bottom - top > 8;
        });
      });
    });
    expect(crosses).toBe(false);
  });

  it("gives each arrow its own place when several flows reach one warehouse", () => {
    const third = blankFlow("3");
    third.id = "f-share";
    Object.assign(third, { building: "Outbound", packaging: "SB", supplier: "Boxes2", dock: "3", transportTruck: "forklift", warehouse: "1", transportToWarehouse: "Forklift" });
    const first = { ...doc.flows[1], supplier: "Boxes", dock: "2", warehouse: "1" };
    const second = { ...doc.flows[0], supplier: "Containers", warehouse: "1", kitting: true, kitNumber: "1", sequencing: false };
    const laid = buildSheet({ ...doc, flows: [first, second, third] });
    const node = (id: string) => laid.nodes.find((item) => item.id === id)!;
    const fans = arrivalFans(laid.edges.map((edge) => ({ id: edge.id, from: node(edge.from), to: node(edge.to) })));
    const into = laid.edges.filter((edge) => node(edge.to).label === "WH 1");
    const routes = into.map((edge) => {
      const from = node(edge.from);
      const to = node(edge.to);
      const avoid = laid.nodes.filter((item) => item.id !== from.id && item.id !== to.id && item.kind !== "line");
      const route = edgeRoute(from, to, undefined, 0, laid, fans.get(edge.id) ?? 0, avoid);
      return { from: from.label, route };
    });
    expect(routes.length).toBeGreaterThanOrEqual(3);
    const tips = routes.map((item) => item.route.points[item.route.points.length - 1]);
    for (let i = 0; i < tips.length; i += 1) {
      for (let j = i + 1; j < tips.length; j += 1) {
        expect(Math.hypot(tips[i].x - tips[j].x, tips[i].y - tips[j].y)).toBeGreaterThan(16);
      }
    }
    expect(routes.every((item) => item.route.to.side === "w")).toBe(true);
    const straight = routes.find((item) => item.from === "Dock 1")!;
    expect(straight.route.points).toHaveLength(2);
    const corners = routes.flatMap((item) => cornerArrowHeads(item.route.points, true));
    for (let i = 0; i < corners.length; i += 1) {
      for (let j = i + 1; j < corners.length; j += 1) {
        expect(Math.hypot(corners[i].x - corners[j].x, corners[i].y - corners[j].y)).toBeGreaterThan(16);
      }
    }
    const dock = laid.nodes.find((item) => item.label === "Dock 1")!;
    const onDock = corners.some((corner) => corner.x > dock.x && corner.x < dock.x + dock.width && corner.y > dock.y && corner.y < dock.y + dock.height);
    expect(onDock).toBe(false);
  });

  it("opens a second dock when one flow changes number, and reconnects that flow", () => {
    const laid = buildSheet({
      ...doc,
      flows: doc.flows.map((flow) => (flow.id === "f-lv" ? { ...flow, dock: "3" } : flow)),
    });
    const docks = laid.nodes.filter((node) => node.kind === "dock").map((node) => node.label).sort();
    expect(docks).toEqual(["Dock 1", "Dock 3"]);
    const dock = laid.nodes.find((node) => node.label === "Dock 3")!;
    const supplier = laid.nodes.find((node) => node.kind === "supplier")!;
    const warehouse = laid.nodes.find((node) => node.kind === "warehouse" && node.flowIds.includes("f-lv"))!;
    const line = laid.nodes.find((node) => node.kind === "line")!;
    expect(laid.edges.some((edge) => edge.from === supplier.id && edge.to === dock.id && edge.kind === "material")).toBe(true);
    expect(laid.edges.some((edge) => edge.from === dock.id && edge.to === warehouse.id && edge.kind === "material")).toBe(true);
    expect(supplier.x).toBeLessThan(dock.x);
    expect(dock.x).toBeLessThan(warehouse.x);
    expect(warehouse.x).toBeLessThan(line.x);
    const crowded = laid.nodes.some((node, index) =>
      laid.nodes.some(
        (other, otherIndex) =>
          otherIndex > index &&
          node.x < other.x + other.width &&
          node.x + node.width > other.x &&
          node.y < other.y + other.height &&
          node.y + node.height > other.y,
      ),
    );
    expect(crowded).toBe(false);
  });

  it("names the register column a symbol or a line comes from", () => {
    expect(fieldForNode("dock")).toBe("dock");
    expect(fieldForNode("kitting")).toBe("kitNumber");
    expect(fieldForNode("it")).toBe("system");
    expect(fieldForConnection("supplier", "dock", "material")).toBe("transportTruck");
    expect(fieldForConnection("warehouse", "sequencing", "material")).toBe("transportToSequencing");
    expect(fieldForConnection("sequencing", "line", "material")).toBe("transportSeqToLine");
    expect(fieldForConnection("line", "empties", "empty")).toBe("emptiesFromLine");
    expect(fieldForConnection("it", "warehouse", "information")).toBe("trigger");
    expect(fieldForConnection("empties", "emptiesDock", "empty")).toBeNull();
  });

  it("enters the side of the kit when both flows share the warehouse", () => {
    const seqFlow = { ...doc.flows[1], id: "f-sb", supplier: "Boxes", warehouse: "2", kitting: false, sequencing: true, sequencingNumber: "1" };
    const kitFlow = { ...doc.flows[0], id: "f-lv", supplier: "Containers", warehouse: "2", kitting: true, kitNumber: "1", sequencing: false };
    const laid = buildSheet({ ...doc, flows: [seqFlow, kitFlow], positions: {} });
    const kit = laid.nodes.find((node) => node.kind === "kitting")!;
    const warehouse = laid.nodes.find((node) => node.kind === "warehouse")!;
    const line = laid.nodes.find((node) => node.kind === "line")!;
    const into = edgeRoute(warehouse, kit);
    const onward = edgeRoute(kit, line);
    expect(into.from.side).toBe("s");
    expect(into.to.side).toBe("w");
    expect(into.points[0].y).toBeLessThan(into.points[1].y);
    expect(into.points[into.points.length - 1].x).toBeLessThan(kit.x + kit.width / 2);
    expect(onward.points).toHaveLength(2);
    expect(onward.points[0].y).toBeCloseTo(onward.points[1].y);
  });

  it("uses one kit symbol when both flows share the number", () => {
    const both = {
      ...doc,
      flows: doc.flows.map((flow) => ({ ...flow, direct: false, kitting: true, kitNumber: "1", sequencing: false })),
      positions: { "kitting:LV:1": { x: 420, y: 260 }, "kitting:SB:1": { x: 60, y: 60 } },
    };
    const laid = buildSheet(canonicalizeSequencers(both));
    const kits = laid.nodes.filter((node) => node.kind === "kitting");
    expect(kits).toHaveLength(1);
    expect(kits[0]?.id).toBe("kitting:1");
    expect(kits[0]?.label).toBe("Kit 1");
    expect(kits[0]?.flowIds.sort()).toEqual(["f-lv", "f-sb"]);
    expect(kits[0]?.x).toBe(420);
  });

  it("uses one sequencing symbol when both flows share the number", () => {
    const both = {
      ...doc,
      flows: doc.flows.map((flow) => ({ ...flow, direct: false, sequencing: true, sequencingNumber: "1" })),
      positions: { "sequencing:LV:1": { x: 400, y: 240 }, "sequencing:SB:1": { x: 80, y: 80 } },
    };
    const laid = buildSheet(canonicalizeSequencers(both));
    const seqs = laid.nodes.filter((node) => node.kind === "sequencing");
    expect(seqs).toHaveLength(1);
    expect(seqs[0]?.id).toBe("sequencing:1");
    expect(seqs[0]?.flowIds.sort()).toEqual(["f-lv", "f-sb"]);
    expect(seqs[0]?.x).toBe(400);
  });

  it("uses one warehouse symbol when several flows share the number", () => {
    const shared = {
      ...doc,
      flows: [
        ...doc.flows.map((flow) => ({ ...flow, warehouse: "2" })),
        { ...doc.flows[0], id: "f-x", flowNumber: "3", packaging: "" as const, warehouse: "2", kitting: false, sequencing: false },
      ],
      positions: { "warehouse:LV:2": { x: 500, y: 300 }, "warehouse:SB:2": { x: 40, y: 40 }, "warehouse:X:2": { x: 10, y: 10 } },
    };
    const laid = buildSheet(canonicalizeSequencers(shared));
    const warehouses = laid.nodes.filter((node) => node.kind === "warehouse");
    expect(warehouses).toHaveLength(1);
    expect(warehouses[0]?.id).toBe("warehouse:2");
    expect(warehouses[0]?.label).toBe("WH 2");
    expect(warehouses[0]?.flowIds.sort()).toEqual(["f-lv", "f-sb", "f-x"]);
    expect(warehouses[0]?.x).toBe(500);
  });

  it("holds a locked symbol at the layout center and releases its line icon", () => {
    const seq = sheet.nodes.find((node) => node.kind === "sequencing");
    expect(seq).toBeTruthy();
    const parked = buildSheet({ ...doc, positions: { [seq!.id]: { x: 20, y: 20 } } });
    expect(parked.nodes.find((node) => node.id === seq!.id)?.x).toBe(20);
    const held = buildSheet({ ...doc, positions: { [seq!.id]: { x: 20, y: 20 } }, locks: { [seq!.id]: true } });
    const node = held.nodes.find((item) => item.id === seq!.id);
    expect(node?.x).toBe(seq!.x);
    expect(node?.y).toBe(seq!.y);
    const edge = sheet.edges.find((item) => item.from === seq!.id || item.to === seq!.id);
    expect(edge).toBeTruthy();
    const key = `${edge!.id}::Forklift`;
    const locked = lockToCenter(
      { ...doc, positions: { [seq!.id]: { x: 20, y: 20 } }, icons: { [key]: { x: 10, y: 10, width: 40, height: 24 } } },
      [seq!.id],
      sheet.edges,
    );
    expect(locked.positions[seq!.id]).toBeUndefined();
    expect(locked.locks?.[seq!.id]).toBe(true);
    expect(locked.icons?.[key]).toMatchObject({ placed: false, width: 40, height: 24 });
    const again = workbookToDocument(documentToWorkbook(locked));
    expect(again?.locks?.[seq!.id]).toBe(true);
    expect(again?.positions[seq!.id]).toBeUndefined();
    expect(again?.icons?.[key]?.placed).toBe(false);
    const freed = unlockNodes(locked, [seq!.id], { [seq!.id]: { x: 48, y: 64 } });
    expect(freed.locks).toBeUndefined();
    expect(freed.positions[seq!.id]).toEqual({ x: 48, y: 64 });
  });

  it("places sequencing beside kitting, not after it", () => {
    const both = {
      ...doc,
      flows: doc.flows.map((flow) => ({ ...flow, packaging: "SB" as const, kitting: true, kitNumber: "1", sequencing: true, sequencingNumber: "1" })),
    };
    const laid = buildSheet(both);
    const kit = laid.nodes.find((node) => node.kind === "kitting");
    const seq = laid.nodes.find((node) => node.kind === "sequencing");
    expect(kit && seq && Math.abs(kit.x - seq.x) < 40).toBe(true);
    expect(kit && seq && seq.y).toBeGreaterThan(kit?.y ?? 0);
  });

  it("round-trips the register through Excel", () => {
    const restored = workbookToDocument(documentToWorkbook(doc));
    expect(restored.project.plant).toBe("Plant");
    expect(restored.flows).toHaveLength(2);
    expect(restored.flows[0].supplier).toBe("Supplier");
    expect(restored.flows[0].kitting).toBe(true);
    expect(restored.flows[1].packaging).toBe("SB");
    expect(restored.flows[1].trigger).toBe("Call box");
  });

  it("lays out a flow register when the workbook only sketches a few symbols", () => {
    const sketched = {
      ...exampleDocument(),
      positions: { "it:WMS": { x: 240, y: 32 } },
      bends: { "it:WMS>warehouse:1:information": { x: 12, y: 18, shaped: true as const, corners: [{ x: 400, y: 20 }] } },
      icons: { "supplier:Supplier>dock:1:material::Truck": { x: 1, y: 1, width: 40, height: 20 } },
      strokes: { "supplier:Supplier>dock:1:material:SB": { color: "#5f6368", dash: "7 4" } },
    };
    const imported = workbookToDocument(documentToWorkbook(sketched));
    expect(imported.positions["it:WMS"]).toBeUndefined();
    expect(imported.bends?.["it:WMS>warehouse:1:information"]).toBeUndefined();
    expect(imported.icons?.["supplier:Supplier>dock:1:material::Truck"]).toBeUndefined();
    expect(imported.strokes?.["supplier:Supplier>dock:1:material:SB"]).toBeUndefined();
    const laid = buildSheet(imported);
    const page = imported.canvas ?? { x: 0, y: 0, width: 2800, height: 1800 };
    for (const node of laid.nodes) {
      expect(node.x).toBeGreaterThanOrEqual(page.x);
      expect(node.y).toBeGreaterThanOrEqual(page.y);
      expect(node.x + node.width).toBeLessThanOrEqual(page.x + page.width + 0.5);
      expect(node.y + node.height).toBeLessThanOrEqual(page.y + page.height + 0.5);
    }
    const hit = laid.nodes.some((node, index) =>
      laid.nodes.some(
        (other, otherIndex) =>
          otherIndex > index &&
          node.x < other.x + other.width &&
          node.x + node.width > other.x &&
          node.y < other.y + other.height &&
          node.y + node.height > other.y,
      ),
    );
    expect(hit).toBe(false);
  });

  it("keeps coordinates when the workbook already places the symbols", () => {
    const laid = buildSheet(exampleDocument());
    const positions = Object.fromEntries(laid.nodes.map((node) => [node.id, { x: node.x, y: node.y }]));
    const imported = workbookToDocument(documentToWorkbook({ ...exampleDocument(), positions }));
    expect(imported.positions["supplier:Supplier"]).toEqual(positions["supplier:Supplier"]);
    expect(imported.positions["line:Line"]).toEqual(positions["line:Line"]);
  });

  it("names each building above the symbols that belong to it", () => {
    const flows = ["1", "2", "3", "4"].map((number) => {
      const flow = blankFlow(number);
      Object.assign(flow, {
        building: number < "3" ? "E50" : "E100",
        packaging: "SB",
        supplier: number < "3" ? "Boxes" : "Containers",
        dock: number,
        warehouse: number,
        productionLine: "Assembly",
      });
      return flow;
    });
    const imported = workbookToDocument(documentToWorkbook({ ...exampleDocument(), flows, positions: {} }));
    const names = (imported.marks ?? []).map((mark) => mark.name).sort();
    expect(names).toEqual(["E100", "E50"]);
    const sheet = buildSheet(imported);
    for (const mark of imported.marks ?? []) {
      const own = sheet.nodes.filter((node) => node.flowIds.every((id) => flows.filter((flow) => flow.building === mark.name).some((flow) => flow.id === id)));
      const top = Math.min(...own.map((node) => node.y));
      expect(mark.y).toBeLessThan(top);
    }
  });

  it("lines empty returns up under the process", () => {
    const flows = ["1", "2", "3", "4"].map((number) => {
      const flow = blankFlow(number);
      Object.assign(flow, {
        building: number < "3" ? "E50" : "E100",
        packaging: "SB",
        supplier: "Boxes",
        dock: number,
        warehouse: number,
        productionLine: "Assembly",
        emptiesFromLine: "Tugger",
        emptiesStore: number,
        emptiesDock: number,
      });
      return flow;
    });
    const laid = buildSheet({ ...exampleDocument(), flows, positions: {} });
    const stores = laid.nodes.filter((node) => node.kind === "empties");
    const docks = laid.nodes.filter((node) => node.kind === "emptiesDock");
    const line = laid.nodes.find((node) => node.kind === "line")!;
    expect(stores.every((store) => store.x < line.x && store.y >= line.y + line.height)).toBe(true);
    expect(docks.every((dock) => dock.y >= line.y + line.height)).toBe(true);
    for (const edge of laid.edges.filter((item) => item.kind === "empty" && item.to.startsWith("emptiesDock:"))) {
      const store = stores.find((node) => node.id === edge.from);
      const dock = docks.find((node) => node.id === edge.to);
      const gap = store && dock ? Math.hypot(dock.x + dock.width / 2 - (store.x + store.width / 2), dock.y + dock.height / 2 - (store.y + store.height / 2)) : Infinity;
      expect(gap).toBeLessThan(220);
    }
    const e50 = laid.nodes.find((node) => node.id === "warehouse:1")!;
    const e100 = laid.nodes.find((node) => node.id === "warehouse:3")!;
    expect(e100.y).toBeGreaterThan(e50.y + e50.height + 80);
  });

  it("rejects a document that is not a flow register", () => {
    expect(parseMifaDocument({ nodes: [] })).toBeNull();
  });

  it("accepts a direct flow that skips preparation", () => {
    const flow = blankFlow("1");
    flow.supplier = "Press";
    flow.dock = "4";
    flow.direct = true;
    flow.kitting = true;
    flow.kitNumber = "9";
    flow.productionLine = "Line";
    const laid = buildSheet({ ...doc, flows: [flow], positions: {} });
    expect(laid.nodes.some((node) => node.kind === "kitting")).toBe(false);
    expect(laid.nodes.some((node) => node.kind === "line")).toBe(true);
  });

  it("places a symbol on the sheet and in the same flow", () => {
    const supplier = placeSymbol(emptyDocument(), null, "supplier", { x: 80, y: 200 });
    const dock = placeSymbol(supplier.document, supplier.flowId, "dock", { x: 240, y: 200 });
    const sheet = buildSheet(dock.document);
    expect(dock.document.flows).toHaveLength(1);
    expect(dock.document.flows[0].supplier).toBe("Supplier");
    expect(dock.document.flows[0].dock).toBe("1");
    expect(sheet.nodes.find((node) => node.id === supplier.nodeId)?.x).toBe(80);
    expect(sheet.edges.some((edge) => edge.from === supplier.nodeId && edge.to === "dock:1")).toBe(true);
  });

  it("starts another flow when the same step is placed again", () => {
    const first = placeSymbol(emptyDocument(), null, "supplier", { x: 40, y: 40 });
    const second = placeSymbol(first.document, first.flowId, "supplier", { x: 40, y: 160 });
    expect(second.document.flows).toHaveLength(2);
    expect(second.document.flows[1].supplier).toBe("Supplier 2");
  });

  it("joins an existing dock onto the flow that was drawn", () => {
    const added = placeSymbol(exampleDocument(), null, "production", { x: 20, y: 20 });
    const dock = buildSheet(exampleDocument()).nodes.find((node) => node.label === "Dock 1");
    const linked = linkNodes(added.document, dock!.id, added.nodeId, added.flowId, "material");
    const flow = linked.flows.find((item) => item.id === added.flowId);
    expect(flow?.dock).toBe("1");
    expect(flow?.productionLine).toBe("Line 2");
    const laid = buildSheet(linked);
    expect(laid.edges.some((edge) => edge.from === "dock:1" && edge.to === added.nodeId)).toBe(true);
  });

  it("writes the chosen means of transport onto the link", () => {
    const flow = blankFlow("1");
    flow.supplier = "Supplier";
    flow.dock = "1";
    const doc = { ...emptyDocument(), flows: [flow] };
    const laid = buildSheet(doc);
    const supplier = laid.nodes.find((node) => node.kind === "supplier");
    const dock = laid.nodes.find((node) => node.kind === "dock");
    const linked = linkNodes(doc, supplier!.id, dock!.id, flow.id, "material", "Truck");
    expect(linked.flows[0].transportTruck).toBe("Truck");
  });

  it("keeps placed library symbols through Excel", () => {
    const withMark = {
      ...emptyDocument(),
      flows: [blankFlow("1")],
      marks: [{ id: "mark-1", name: "Heijunka", symbol: "it" as const, x: 40, y: 80 }],
    };
    const restored = workbookToDocument(documentToWorkbook(withMark));
    expect(restored.marks?.[0]).toMatchObject({ name: "Heijunka", symbol: "it", x: 40, y: 80 });
    expect(parseMifaDocument(JSON.parse(JSON.stringify(withMark)))?.marks?.[0].name).toBe("Heijunka");
  });

  it("keeps a traced symbol drawing with the mark", () => {
    const folders = SYMBOL_ART.reduce<Record<string, number>>((counts, art) => ({ ...counts, [art.folder]: (counts[art.folder] ?? 0) + 1 }), {});
    expect(folders).toEqual({ Process: 11, Inventories: 26, Material: 62, Information: 13, SPECIFICS: 8, SPECIF_DESIGN: 12 });
    expect(SYMBOL_ART.every((art) => art.paths.length > 0 || (art.images?.length ?? 0) > 0)).toBe(true);
    expect(SYMBOL_ART.some((art) => art.folder.includes("/"))).toBe(false);
    const withArt = {
      ...emptyDocument(),
      flows: [blankFlow("1")],
      marks: [{ id: "mark-1", name: "Supplier", symbol: "rectangle" as const, x: 8, y: 16, artwork: "process-supplier" }],
    };
    expect(workbookToDocument(documentToWorkbook(withArt)).marks?.[0].artwork).toBe("process-supplier");
    expect(parseMifaDocument(JSON.parse(JSON.stringify(withArt)))?.marks?.[0].artwork).toBe("process-supplier");
  });

  it("replaces a symbol in place and keeps a swapped register drawing", () => {
    const mark = {
      id: "mark-1",
      name: "Truck",
      symbol: "rectangle" as const,
      artwork: "materials-truck-transfer",
      x: 100,
      y: 200,
      width: 80,
      height: 28,
      flip: true as const,
      shape: "text" as const,
    };
    const next = replacedMark(mark, "Supplier", "process-supplier", { width: 40, height: 20 });
    expect(next).toMatchObject({ id: "mark-1", name: "Supplier", artwork: "process-supplier", flip: true, x: 100, y: 200, width: 80, height: 28 });
    expect(next.shape).toBeUndefined();
    expect(next.x + (next.width ?? 0) / 2).toBe(140);
    expect(next.y + (next.height ?? 0) / 2).toBe(214);
    const bare = replacedMark({ id: "m", name: "A", symbol: "rectangle", x: 4, y: 8 }, "B", "process-supplier", { width: 40, height: 20 });
    expect(bare).toMatchObject({ x: 4, y: 8, width: 40, height: 20 });
    const wide = { id: "a", x: 0, y: 10, width: 40, height: 20 };
    const tall = { id: "b", x: 80, y: 0, width: 20, height: 60 };
    expect(alignBoxes([wide, tall], "left").map((box) => box.x)).toEqual([0, 0]);
    expect(alignBoxes([wide, tall], "right").map((box) => box.x)).toEqual([60, 80]);
    expect(alignBoxes([wide, tall], "top").map((box) => box.y)).toEqual([0, 0]);
    expect(alignBoxes([wide, tall], "bottom").map((box) => box.y)).toEqual([40, 0]);
    expect(alignBoxes([wide, tall], "center").map((box) => box.x)).toEqual([30, 40]);
    expect(alignBoxes([wide, tall], "middle").map((box) => box.y)).toEqual([20, 0]);
    expect(alignBoxes([wide], "left")).toEqual([wide]);
    const saved = parseMifaDocument({ ...exampleDocument(), faces: { "dock:1": "process-supplier", dock: "missing-art" } });
    expect(saved?.faces).toEqual({ "dock:1": "process-supplier" });
  });

  it("turns a transport word into its symbol and keeps a moved icon", () => {
    expect(transportArtwork("Truck")?.id).toBe("materials-truck-transfer");
    expect(transportArtwork("Truck large volume full")?.id).toBe("materials-truck-lv-full");
    expect(transportArtwork("Truck large volume empty")?.id).toBe("materials-truck-lv-empty");
    expect(transportArtwork("Truck small boxes")?.id).toBe("materials-truck-sb-full");
    expect(transportArtwork("Truck mixed empty")?.id).toBe("materials-truck-mixed-empty");
    expect(transportArtwork("FORKLIFT")?.id).toBe("materials-forklift-transfer");
    expect(transportArtwork("Tugger")?.id).toBe("materials-tugger-train-transfer-shelf-carts");
    expect(transportArtwork("Thugger")?.id).toBe("materials-tugger-train-transfer-shelf-carts");
    expect(loadedTransport("Truck", "SB", false)?.id).toBe("materials-truck-sb-full");
    expect(loadedTransport("Truck", "LV", true)?.id).toBe("materials-truck-lv-empty");
    expect(loadedTransport("Forklift", "SB", false)?.id).toBe("materials-forklift-sb-full");
    expect(loadedTransport("Forklift", "LV", false)?.id).toBe("material-big-container-delivered-by-forklift-full");
    expect(loadedTransport("Forklift", "LV", true)?.id).toBe("material-big-container-delivered-by-forklift-empty");
    expect(loadedTransport("Thugger", "SB", false)?.id).toBe("material-tugger-train-sb-full");
    expect(loadedTransport("AGV", "LV", false)?.id).toBe("materials-agc-transfer");
    expect(loadedTransport("Truck small boxes", "LV", false)?.id).toBe("materials-truck-sb-full");
    expect(transportArtwork("Kanban")).toBeUndefined();
    const saved = { ...emptyDocument(), flows: [blankFlow("1")], icons: { "a>b:material::Truck": { x: 12, y: 20, width: 80, height: 36 } } };
    expect(workbookToDocument(documentToWorkbook(saved)).icons?.["a>b:material::Truck"]).toEqual({ x: 12, y: 20, width: 80, height: 36 });
  });

  it("keeps the same forklift the same size at 100% with small boxes or a large container", () => {
    const ids = [
      "materials-forklift-transfer",
      "materials-forklift-sb-full",
      "materials-forklift-sb-empty",
      "material-big-container-delivered-by-forklift-full",
      "material-big-container-delivered-by-forklift-empty",
    ];
    const wheelPx = (id: string, box: { width: number }) => {
      const art = ART_BY_ID[id];
      return (box.width / artBounds(art).width) * (forkliftWheel(art) ?? 0);
    };
    const onSheet = ids.map((id) => wheelPx(id, artBox(ART_BY_ID[id])));
    const onLine = ids.map((id) => wheelPx(id, iconArtBox(ART_BY_ID[id])));
    for (const value of onSheet) expect(Math.abs(value - onSheet[0])).toBeLessThan(0.2);
    for (const value of onLine) expect(Math.abs(value - onLine[0])).toBeLessThan(0.05);
    const plain = artBox(ART_BY_ID["materials-forklift-transfer"]);
    const truck = artBox(ART_BY_ID["materials-truck-transfer"]);
    const train = artBox(ART_BY_ID["material-tugger-train-sb-full"]);
    const agc = artBox(ART_BY_ID["materials-agc-transfer"]);
    expect(Math.abs(plain.height - truck.height)).toBeLessThan(2);
    expect(Math.abs(train.height - truck.height)).toBeLessThan(8);
    expect(agc.height).toBeGreaterThan(truck.height * 0.7);
    expect(agc.height).toBeLessThan(truck.height * 1.4);
    expect(artBox(ART_BY_ID["process-supplier"]).width).toBe(132);
    const agcLine = iconArtBox(ART_BY_ID["materials-agc-transfer"]);
    const truckLine = iconArtBox(ART_BY_ID["materials-truck-transfer"]);
    expect(Math.abs(agcLine.height - truckLine.height)).toBeLessThan(8);
    expect(artBox(ART_BY_ID["materials-forklift-sb-full"]).width).toBeGreaterThan(plain.width);
  });

  it("draws a large container bigger than a small box when the forklifts match", () => {
    const cell = (id: string, fill: string) => {
      const art = ART_BY_ID[id];
      const wheel = forkliftWheel(art) ?? 1;
      const path = art.paths.find((item) => item.fill === fill);
      const nums = path?.d.match(/-?\d+(?:\.\d+)?/g)?.map(Number) ?? [];
      const xs = nums.filter((_, index) => index % 2 === 0);
      const ys = nums.filter((_, index) => index % 2 === 1);
      return { width: (Math.max(...xs) - Math.min(...xs)) / wheel, height: (Math.max(...ys) - Math.min(...ys)) / wheel };
    };
    const small = cell("materials-forklift-sb-full", "#00ff00");
    const large = cell("material-big-container-delivered-by-forklift-full", "#00b0f0");
    const largeEmpty = cell("material-big-container-delivered-by-forklift-empty", "#ffffff");
    expect(large.width).toBeGreaterThan(small.width * 3);
    expect(large.height).toBeGreaterThan(small.height * 3);
    expect(Math.abs(largeEmpty.width - large.width)).toBeLessThan(0.05);
    expect(Math.abs(largeEmpty.height - large.height)).toBeLessThan(0.05);
    const truck = ART_BY_ID["materials-truck-mixed-full"];
    const truckSmall = truck.paths.find((item) => item.fill === "#00ff00");
    const truckLarge = truck.paths.find((item) => item.fill === "#00b0f0");
    const span = (d: string) => {
      const nums = d.match(/-?\d+(?:\.\d+)?/g)?.map(Number) ?? [];
      const xs = nums.filter((_, index) => index % 2 === 0);
      const ys = nums.filter((_, index) => index % 2 === 1);
      return { width: Math.max(...xs) - Math.min(...xs), height: Math.max(...ys) - Math.min(...ys) };
    };
    const smallBox = span(truckSmall!.d);
    const largeBox = span(truckLarge!.d);
    expect(largeBox.width).toBeGreaterThan(smallBox.width * 3);
    expect(largeBox.height).toBeGreaterThan(smallBox.height * 3);
    expect(carriedCellStroke(ART_BY_ID["materials-truck-sb-full"])).toBeNull();
    const boxes = ART_BY_ID["materials-truck-sb-full"].paths.filter((path) => path.fill === "#00ff00");
    expect(boxes).toHaveLength(10);
    expect(ART_BY_ID["materials-truck-sb-full"].paths.some((path) => path.fill === null && path.d.startsWith("M 41944.0 41944.0L 221505.8"))).toBe(true);
    expect(ART_BY_ID["materials-truck-sb-empty"].paths.filter((path) => path.fill === "#ffffff" && path.width === 11000)).toHaveLength(10);
  });

  it("seats a transport icon on the straight run and keeps the stroke out of it", () => {
    const points = [
      { x: 0, y: 40 },
      { x: 220, y: 40 },
      { x: 220, y: 180 },
      { x: 340, y: 180 },
    ];
    const seat = seatLineIcon(points, { width: 72, height: 28.8 }, 0, 1);
    expect(seat.y).toBeLessThan(40);
    expect(seat.y + seat.height).toBeGreaterThan(40);
    expect(seat.turn).toBeUndefined();
    expect(seat.flip).toBeUndefined();
    expect(seat.x).toBeGreaterThan(0);
    expect(seat.x + seat.width).toBeLessThan(220);
    const back = seatLineIcon(
      [
        { x: 220, y: 40 },
        { x: 0, y: 40 },
      ],
      { width: 72, height: 28 },
      0,
      1,
    );
    expect(back.flip).toBe(true);
    const down = seatLineIcon(
      [
        { x: 100, y: 0 },
        { x: 100, y: 240 },
      ],
      { width: 80, height: 28 },
      0,
      1,
    );
    expect(down.turn).toBe(90);
    expect(down.width).toBe(28);
    expect(down.height).toBe(80);
    expect(down.x + down.width / 2).toBeCloseTo(100);
    const elbow = seatLineIcon(
      [
        { x: 0, y: 40 },
        { x: 90, y: 40 },
        { x: 90, y: 220 },
      ],
      { width: 72, height: 28.8 },
      0,
      1,
    );
    expect(elbow.turn).toBe(90);
    expect(elbow.x + elbow.width / 2).toBeCloseTo(90);
    const through = strokeAround(
      [
        { x: 0, y: 20 },
        { x: 200, y: 20 },
      ],
      [{ x: 80, y: 0, width: 40, height: 40 }],
    );
    expect(through.startsWith("M 0 20")).toBe(true);
    expect(through.endsWith("L 200 20")).toBe(true);
    expect(through.split("M ").length).toBe(3);
  });

  it("points an empty forklift the way the line already runs", () => {
    const empty = ART_BY_ID["material-big-container-delivered-by-forklift-empty"];
    const full = ART_BY_ID["materials-forklift-sb-full"];
    expect(artFacesRight(empty)).toBe(false);
    expect(artFacesRight(full)).toBe(true);
    expect(artFacesRight(ART_BY_ID["materials-truck-sb-full"])).toBe(true);
    expect(artFacesRight(ART_BY_ID["material-tugger-train-sb-full"])).toBe(true);
    const back = seatLineIcon([{ x: 400, y: 40 }, { x: 40, y: 40 }], iconArtBox(empty), 0, 1, [], false);
    expect(back.flip).toBeUndefined();
    expect(back.turn).toBeUndefined();
    const forward = seatLineIcon([{ x: 40, y: 40 }, { x: 400, y: 40 }], iconArtBox(empty), 0, 1, [], false);
    expect(forward.flip).toBe(true);
    const down = seatLineIcon([{ x: 100, y: 0 }, { x: 100, y: 240 }], { width: 80, height: 28 }, 0, 1, [], false);
    expect(down.turn).toBe(90);
    expect(down.flip).toBe(true);
  });

  it("opens a gap when a green run and a blue run share a channel", () => {
    const box = (id: string, kind: SheetNode["kind"], symbol: SheetNode["symbol"], x: number, y: number, width: number, height: number): SheetNode => ({
      id,
      kind,
      symbol,
      label: id,
      x,
      y,
      width,
      height,
      flowIds: [],
    });
    const nodes = [box("sb", "warehouse", "warehouse", 40, 100, 120, 48), box("lv", "warehouse", "warehouse", 40, 100, 120, 48), box("assembly", "line", "production", 640, 70, 36, 140)];
    const routeOf = (id: "sb" | "lv") => edgeRoute(nodes.find((node) => node.id === id)!, nodes[2]).points;
    const divided = divideTrunks([
      { id: "sb", pack: "SB", points: routeOf("sb") },
      { id: "lv", pack: "LV", points: routeOf("lv") },
    ]);
    const runY = (points: { x: number; y: number }[]) => {
      let span = 0;
      let y = points[0]?.y ?? 0;
      for (let index = 0; index < points.length - 1; index += 1) {
        const from = points[index];
        const to = points[index + 1];
        const along = Math.abs(to.x - from.x);
        if (Math.abs(from.y - to.y) < 0.5 && along > span) {
          span = along;
          y = from.y;
        }
      }
      return y;
    };
    const sb = divided.get("sb") ?? routeOf("sb");
    const lv = divided.get("lv") ?? routeOf("lv");
    expect(Math.abs(runY(sb) - runY(lv))).toBeGreaterThan(30);
    expect(Math.hypot(sb[0].x - lv[0].x, sb[0].y - lv[0].y)).toBeGreaterThan(16);
    expect(Math.hypot(sb[sb.length - 1].x - lv[lv.length - 1].x, sb[sb.length - 1].y - lv[lv.length - 1].y)).toBeGreaterThan(16);
    expect(divideTrunks([{ id: "sb", pack: "SB", points: routeOf("sb") }]).size).toBe(0);
    const shared = [
      { x: 200, y: 80 },
      { x: 160, y: 80 },
      { x: 160, y: 420 },
      { x: 40, y: 420 },
    ];
    const empties = divideTrunks([
      { id: "kit", pack: "SB", points: shared },
      { id: "seq", pack: "SB", points: shared.map((point) => ({ ...point })) },
    ]);
    const kitDrop = empties.get("kit") ?? shared;
    const seqDrop = empties.get("seq") ?? shared;
    const dropX = (points: { x: number; y: number }[]) => points.find((point, index) => points[index + 1] && Math.abs(point.x - points[index + 1].x) < 0.5 && Math.abs(point.y - points[index + 1].y) > 100)?.x ?? 0;
    expect(Math.abs(dropX(kitDrop) - dropX(seqDrop))).toBeGreaterThan(20);
  });

  it("meets a sequencer on its side instead of climbing over it", () => {
    const seq: SheetNode = { id: "seq", kind: "sequencing", symbol: "sequencing", label: "Seq 2", x: 400, y: 640, width: 148, height: 80, flowIds: [] };
    const line: SheetNode = { id: "line", kind: "line", symbol: "production", label: "Assembly", x: 760, y: 0, width: 48, height: 900, flowIds: [] };
    const route = edgeRoute(seq, line, undefined, 0, { x: 0, y: 0, width: 2000, height: 1200 });
    const ys = route.points.map((point) => point.y);
    expect(route.points[route.points.length - 1].x).toBe(line.x);
    expect(Math.min(...ys)).toBeGreaterThan(seq.y - 24);
    expect(Math.max(...ys)).toBeLessThan(seq.y + seq.height + 24);
    const lower: SheetNode = { id: "lower", kind: "kitting", symbol: "kitting", label: "Kit 2", x: 400, y: 280, width: 132, height: 80, flowIds: [] };
    const upper: SheetNode = { id: "upper", kind: "kitting", symbol: "kitting", label: "Kit 1", x: 400, y: 40, width: 132, height: 80, flowIds: [] };
    const store: SheetNode = { id: "store", kind: "empties", symbol: "empty", label: "Empties", x: 40, y: 520, width: 128, height: 76, flowIds: [] };
    const back = edgeRoute(upper, store, undefined, 0, { x: 0, y: 0, width: 2000, height: 1200 }, 0, [lower]);
    const through = back.points.slice(0, -1).some((point, index) => {
      const next = back.points[index + 1];
      const x1 = Math.min(point.x, next.x);
      const x2 = Math.max(point.x, next.x);
      const y1 = Math.min(point.y, next.y);
      const y2 = Math.max(point.y, next.y);
      const left = Math.max(x1, lower.x + 2);
      const right = Math.min(x2, lower.x + lower.width - 2);
      const top = Math.max(y1, lower.y + 2);
      const bottom = Math.min(y2, lower.y + lower.height - 2);
      return right >= left && bottom - top > 4;
    });
    expect(through).toBe(false);
  });

  it("leaves out an empty return the flow never named", () => {
    const direct = blankFlow("1");
    direct.direct = true;
    direct.packaging = "SB";
    direct.supplier = "Boxes";
    direct.productionLine = "Assembly";
    direct.emptiesStore = "1";
    direct.emptiesDock = "1";
    const named = blankFlow("2");
    named.packaging = "SB";
    named.kitting = true;
    named.kitNumber = "1";
    named.productionLine = "Assembly";
    named.emptiesFromKitting = "Tugger";
    named.emptiesStore = "1";
    named.emptiesDock = "1";
    const laid = buildSheet({ ...emptyDocument(), flows: [direct, named] });
    const returns = laid.edges.filter((edge) => edge.kind === "empty");
    expect(returns.some((edge) => edge.from.startsWith("line:"))).toBe(false);
    expect(returns.some((edge) => edge.from.startsWith("kitting:"))).toBe(true);
    const fromLine = blankFlow("3");
    fromLine.productionLine = "Assembly";
    fromLine.emptiesFromLine = "Tugger";
    fromLine.emptiesFromKitting = "Tugger";
    fromLine.kitting = true;
    fromLine.kitNumber = "2";
    fromLine.emptiesStore = "1";
    const doubled = buildSheet({ ...emptyDocument(), flows: [fromLine] });
    expect(doubled.edges.filter((edge) => edge.kind === "empty").map((edge) => edge.from)).toEqual(["kitting:2"]);
    const onlyLine = blankFlow("4");
    onlyLine.productionLine = "Assembly";
    onlyLine.emptiesFromLine = "Tugger";
    onlyLine.emptiesStore = "1";
    const lineReturn = buildSheet({ ...emptyDocument(), flows: [onlyLine] });
    expect(lineReturn.edges.some((edge) => edge.kind === "empty" && edge.from.startsWith("line:"))).toBe(true);
  });

  it("keeps a turned truck turned when it is moved", () => {
    const moved = movePlaced(emptyDocument(), { "icon:hop::Truck": { x: 40, y: 80, width: 28, height: 80 } }, 16, 0, {
      iconStarts: { "hop::Truck": { x: 40, y: 80, width: 28, height: 80, turn: 90, placed: true } },
    });
    expect(moved.icons?.["hop::Truck"]).toMatchObject({ x: 56, y: 80, width: 28, height: 80, turn: 90, placed: true });
  });

  it("removes a corner and centers the symbols on a straight line", () => {
    const from: SheetNode = { id: "mark-a", kind: "it", symbol: "rectangle", label: "", x: 40, y: 40, width: 48, height: 220, flowIds: [] };
    const to: SheetNode = { id: "mark-b", kind: "it", symbol: "rectangle", label: "", x: 280, y: 96, width: 120, height: 64, flowIds: [] };
    const bend = bendFromCorner(from, to, undefined, 0, { x: 160, y: 40 });
    const doc = {
      ...emptyDocument(),
      flows: [blankFlow("1")],
      marks: [
        { id: "mark-a", name: "", symbol: "rectangle" as const, x: 40, y: 40, width: 48, height: 220 },
        { id: "mark-b", name: "", symbol: "rectangle" as const, x: 280, y: 96, width: 120, height: 64 },
      ],
      bends: { "mark-a>mark-b:material": bend },
    };
    const next = straightenConnection(doc, "mark-a>mark-b:material", from, to);
    expect(next.bends?.["mark-a>mark-b:material"]).toBeUndefined();
    expect(next.marks?.find((mark) => mark.id === "mark-a")).toMatchObject({ x: 40, y: 40 });
    const moved = next.marks?.find((mark) => mark.id === "mark-b");
    expect(moved?.y).toBeCloseTo(118);
    const route = edgeRoute(from, { ...to, x: moved!.x, y: moved!.y });
    expect(route.corners).toHaveLength(0);
    expect(route.points[0].y).toBeCloseTo(150);
    expect(route.points[route.points.length - 1].y).toBeCloseTo(150);

    const left: SheetNode = { id: "mark-c", kind: "it", symbol: "rectangle", label: "", x: 0, y: 0, width: 80, height: 60, flowIds: [] };
    const right: SheetNode = { id: "mark-d", kind: "it", symbol: "rectangle", label: "", x: 240, y: 80, width: 80, height: 60, flowIds: [] };
    const paired = straightenConnection(
      {
        ...emptyDocument(),
        flows: [blankFlow("1")],
        marks: [
          { id: "mark-c", name: "", symbol: "rectangle" as const, x: 0, y: 0, width: 80, height: 60 },
          { id: "mark-d", name: "", symbol: "rectangle" as const, x: 240, y: 80, width: 80, height: 60 },
        ],
        bends: { "c>d:material": { x: 24, y: -16 } },
      },
      "c>d:material",
      left,
      right,
    );
    expect(paired.bends?.["c>d:material"]).toBeUndefined();
    expect(paired.marks?.map((mark) => mark.y)).toEqual([40, 40]);
    const even = edgeRoute({ ...left, y: 40 }, { ...right, y: 40 });
    expect(even.corners).toHaveLength(0);
    expect(even.points[0].y).toBeCloseTo(even.points[even.points.length - 1].y);
  });

  it("keeps the arrow pointing into the same side when a symbol moves", () => {
    const from: SheetNode = { id: "mark-a", kind: "it", symbol: "supplier", label: "", x: 0, y: 200, width: 120, height: 80, flowIds: [] };
    const bend = { x: 0, y: 0, shaped: true, from: { side: "n" as const, at: 60 }, to: { side: "w" as const, at: 112 }, corners: [{ x: 60, y: 112 }] };
    const doc = {
      ...emptyDocument(),
      flows: [blankFlow("1")],
      marks: [
        { id: "mark-a", name: "", symbol: "supplier" as const, x: 0, y: 200, width: 120, height: 80 },
        { id: "mark-b", name: "Process", symbol: "rectangle" as const, x: 360, y: 96, width: 140, height: 64 },
      ],
      links: [{ id: "link-1", from: "mark-a", to: "mark-b", kind: "material" as const, label: "" }],
      bends: { "link-1": bend },
    };
    const stayed = centerPortsOnMove(doc, ["mark-b"]);
    expect(stayed.bends?.["link-1"].to).toMatchObject({ side: "w", at: 112 });

    const far = {
      ...doc,
      marks: doc.marks?.map((mark) => (mark.id === "mark-b" ? { ...mark, y: 260 } : mark)),
    };
    const dropped = centerPortsOnMove(far, ["mark-b"], { x: 0, y: 164 }, doc.bends);
    expect(dropped.bends?.["link-1"].to).toMatchObject({ side: "w", at: 276 });
    expect(dropped.bends?.["link-1"].corners?.at(-1)?.y).toBeCloseTo(276);
    const target: SheetNode = { id: "mark-b", kind: "it", symbol: "rectangle", label: "Process", x: 360, y: 260, width: 140, height: 64, flowIds: [] };
    const route = edgeRoute(from, target, dropped.bends?.["link-1"]);
    const end = route.points[route.points.length - 1];
    const before = route.points[route.points.length - 2];
    expect(route.to.side).toBe("w");
    expect(before.y).toBeCloseTo(end.y);
    expect(before.x).toBeLessThan(end.x);

    const plain = {
      ...emptyDocument(),
      flows: [blankFlow("1")],
      marks: [
        { id: "mark-a", name: "", symbol: "rectangle" as const, x: 0, y: 40, width: 80, height: 60 },
        { id: "mark-b", name: "", symbol: "rectangle" as const, x: 240, y: 40, width: 80, height: 60 },
      ],
      links: [{ id: "link-2", from: "mark-a", to: "mark-b", kind: "material" as const, label: "" }],
    };
    const left: SheetNode = { id: "mark-a", kind: "it", symbol: "rectangle", label: "", x: 0, y: 40, width: 80, height: 60, flowIds: [] };
    const right: SheetNode = { id: "mark-b", kind: "it", symbol: "rectangle", label: "", x: 240, y: 120, width: 80, height: 60, flowIds: [] };
    const shifted = centerPortsOnMove(
      { ...plain, marks: plain.marks?.map((mark) => (mark.id === "mark-b" ? { ...mark, y: 120 } : mark)) },
      ["mark-b"],
      { x: 0, y: 80 },
      pinOpenRoutes(plain, ["mark-b"]),
    );
    const followed = edgeRoute(left, right, shifted.bends?.["link-2"]);
    const head = followed.points[followed.points.length - 1];
    const neck = followed.points[followed.points.length - 2];
    expect(followed.to.side).toBe("w");
    expect(neck.y).toBeCloseTo(head.y);
    expect(neck.x).toBeLessThan(head.x);
  });

  it("keeps the arrow entering the side when the other end slides", () => {
    const laid = buildSheet(exampleDocument());
    const supplier = laid.nodes.find((node) => node.kind === "supplier")!;
    const dock = laid.nodes.find((node) => node.kind === "dock")!;
    const before = edgeRoute(supplier, dock);
    const slid = slideLineEnd(supplier, dock, undefined, "from", { x: before.points[0].x + 20, y: before.points[0].y + 24 });
    const after = edgeRoute(supplier, dock, slid);
    const end = after.points[after.points.length - 1];
    const neck = after.points[after.points.length - 2];
    expect(after.from.side).toBe(before.from.side);
    expect(after.points[0].y).toBeGreaterThan(before.points[0].y + 8);
    expect(after.to.side).toBe(before.to.side);
    expect(neck.y).toBeCloseTo(end.y);
    expect(neck.x).toBeLessThan(end.x);
    const far = slideLineEnd(supplier, dock, undefined, "from", { x: before.points[0].x + 20, y: before.points[0].y + 200 });
    const dropped = edgeRoute(supplier, dock, far);
    const farEnd = dropped.points[dropped.points.length - 1];
    const farNeck = dropped.points[dropped.points.length - 2];
    expect(dropped.to.side).toBe("w");
    expect(farNeck.y).toBeCloseTo(farEnd.y);
    expect(farNeck.x).toBeLessThan(farEnd.x);
  });

  it("slides one line down the symbol while the other stays put", () => {
    const source: SheetNode = { id: "mark-a", kind: "it", symbol: "rectangle", label: "", x: 40, y: 80, width: 160, height: 140, flowIds: [] };
    const upper: SheetNode = { id: "mark-b", kind: "it", symbol: "rectangle", label: "", x: 320, y: 40, width: 180, height: 70, flowIds: [] };
    const lower: SheetNode = { id: "mark-c", kind: "it", symbol: "rectangle", label: "", x: 560, y: 80, width: 160, height: 160, flowIds: [] };
    const upperBend = slideLineEnd(source, upper, undefined, "from", { x: source.x + source.width + 12, y: source.y + 24 });
    const lowerBend = slideLineEnd(source, lower, undefined, "from", { x: source.x + source.width + 12, y: source.y + source.height - 24 });
    const upperRoute = edgeRoute(source, upper, upperBend);
    const lowerRoute = edgeRoute(source, lower, lowerBend);
    expect(upperRoute.from.side).toBe("e");
    expect(lowerRoute.from.side).toBe("e");
    expect(lowerRoute.points[0].y).toBeGreaterThan(upperRoute.points[0].y + 40);
    const switched = slideLineEnd(source, lower, lowerBend, "to", { x: lower.x + lower.width / 2, y: lower.y - 30 });
    const turned = edgeRoute(source, lower, switched);
    const tail = turned.points[turned.points.length - 1];
    const approach = turned.points[turned.points.length - 2];
    expect(turned.to.side).toBe("n");
    expect(approach.y).toBeLessThan(tail.y);
    expect(approach.x).toBeCloseTo(tail.x);
  });

  it("stays straight across two symbols when their sides overlap", () => {
    const from: SheetNode = { id: "mark-a", kind: "it", symbol: "rectangle", label: "", x: 0, y: 40, width: 80, height: 28, flowIds: [] };
    const to: SheetNode = { id: "mark-b", kind: "it", symbol: "rectangle", label: "", x: 280, y: 24, width: 88, height: 128, flowIds: [] };
    const route = edgeRoute(from, to);
    expect(route.corners).toHaveLength(0);
    expect(route.to.side).toBe("w");
    expect(route.points[0].y).toBeCloseTo(route.points[route.points.length - 1].y);
    const placed = edgeRoute(from, to, routeBetweenSides(from, to, "e", "w"));
    expect(placed.from.side).toBe("e");
    expect(placed.to.side).toBe("w");
    expect(placed.corners).toHaveLength(0);
    expect(placed.points[0].y).toBeCloseTo(placed.points[placed.points.length - 1].y);
    const jog = {
      x: 0,
      y: 0,
      shaped: true,
      from: { side: "e" as const, at: 54 },
      to: { side: "w" as const, at: 62 },
      corners: [
        { x: 140, y: 54 },
        { x: 140, y: 62 },
      ],
    };
    const healed = edgeRoute(from, to, jog);
    expect(healed.corners).toHaveLength(0);
    expect(healed.points[0].y).toBeCloseTo(healed.points[healed.points.length - 1].y);
    const detour = {
      x: 0,
      y: 0,
      shaped: true,
      from: { side: "e" as const, at: 54 },
      to: { side: "w" as const, at: 120 },
      corners: [
        { x: 140, y: 54 },
        { x: 140, y: 120 },
      ],
    };
    expect(edgeRoute(from, to, detour).corners.length).toBeGreaterThan(0);
  });

  it("keeps a nearly straight line straight when the symbol is nudged sideways", () => {
    const box = { id: "mark-box", name: "SB EMPTIES", symbol: "rectangle" as const, x: 1176, y: 936, width: 208, height: 104 };
    const truck = { id: "mark-truck", name: "Truck", symbol: "rectangle" as const, x: 423, y: 986, width: 80, height: 27 };
    const bend = {
      x: 0,
      y: 0,
      shaped: true as const,
      from: { side: "w" as const, at: 992 },
      to: { side: "e" as const, at: 1000 },
      corners: [
        { x: 1152, y: 992 },
        { x: 1152, y: 1000 },
      ],
    };
    const doc = {
      ...emptyDocument(),
      flows: [blankFlow("1")],
      marks: [box, truck],
      links: [{ id: "link-1", from: box.id, to: truck.id, kind: "material" as const, label: "" }],
      bends: { "link-1": bend },
    };
    const from: SheetNode = { id: box.id, kind: "it", symbol: "rectangle", label: box.name, x: box.x, y: box.y, width: box.width, height: box.height, flowIds: [] };
    const to: SheetNode = { id: truck.id, kind: "it", symbol: "rectangle", label: truck.name, x: truck.x, y: truck.y, width: truck.width, height: truck.height, flowIds: [] };
    expect(edgeRoute(from, to, bend).corners).toHaveLength(0);
    const split = { ...bend, corners: [{ x: 1100, y: 992 }, { x: 1152, y: 1000 }] };
    expect(edgeRoute(from, to, split).corners).toHaveLength(0);
    const moved = movePlaced(doc, { [box.id]: { x: box.x, y: box.y, width: box.width, height: box.height } }, -40, 0);
    const next = moved.bends?.["link-1"];
    const route = edgeRoute({ ...from, x: box.x - 40 }, to, next);
    expect(route.corners).toHaveLength(0);
    expect(route.points[0].y).toBeCloseTo(route.points[route.points.length - 1].y);
    expect(route.from.side).toBe("w");
    expect(route.to.side).toBe("e");
    expect(next?.corners).toBeUndefined();
  });

  it("keeps an intentional step as one riser when a symbol moves sideways", () => {
    const box = { id: "mark-box", name: "", symbol: "rectangle" as const, x: 400, y: 0, width: 200, height: 200 };
    const other = { id: "mark-other", name: "", symbol: "rectangle" as const, x: 40, y: 100, width: 80, height: 80 };
    const bend = {
      x: 0,
      y: 0,
      shaped: true as const,
      from: { side: "w" as const, at: 40 },
      to: { side: "e" as const, at: 130 },
      corners: [
        { x: 376, y: 40 },
        { x: 376, y: 130 },
      ],
    };
    const doc = {
      ...emptyDocument(),
      flows: [blankFlow("1")],
      marks: [box, other],
      links: [{ id: "link-1", from: box.id, to: other.id, kind: "material" as const, label: "" }],
      bends: { "link-1": bend },
    };
    const moved = movePlaced(doc, { [box.id]: { x: box.x, y: box.y, width: box.width, height: box.height } }, -40, 0);
    const from: SheetNode = { id: box.id, kind: "it", symbol: "rectangle", label: "", x: box.x - 40, y: box.y, width: box.width, height: box.height, flowIds: [] };
    const to: SheetNode = { id: other.id, kind: "it", symbol: "rectangle", label: "", x: other.x, y: other.y, width: other.width, height: other.height, flowIds: [] };
    const route = edgeRoute(from, to, moved.bends?.["link-1"]);
    expect(route.corners).toHaveLength(2);
    expect(route.corners[0].x).toBeCloseTo(route.corners[1].x);
    expect(Math.abs(route.corners[0].y - route.corners[1].y)).toBeGreaterThan(12);
    expect(route.from.side).toBe("w");
    expect(route.to.side).toBe("e");
  });

  it("runs a line straight into the center of the symbol it reaches", () => {
    const from: SheetNode = { id: "mark-a", kind: "it", symbol: "rectangle", label: "", x: 0, y: 0, width: 40, height: 200, flowIds: [] };
    const to: SheetNode = { id: "mark-b", kind: "it", symbol: "rectangle", label: "", x: 220, y: 48, width: 120, height: 64, flowIds: [] };
    const route = edgeRoute(from, to);
    const end = route.points[route.points.length - 1];
    const start = route.points[0];
    expect(end.y).toBeCloseTo(to.y + to.height / 2);
    expect(start.y).toBeCloseTo(end.y);
    expect(route.corners).toHaveLength(0);
  });

  it("starts a line on the symbol outline", () => {
    const kit = sheet.nodes.find((node) => node.kind === "kitting");
    const line = sheet.nodes.find((node) => node.kind === "line");
    const route = edgeRoute(kit!, line!);
    const body = kit!.height;
    const right = kit!.x + kit!.width * 0.96;
    const top = kit!.y + body * 0.08;
    const bottom = top + body * 0.84;
    const match = /^M ([0-9.]+) ([0-9.]+)/.exec(route.path);
    expect(match).toBeTruthy();
    expect(Number(match![1])).toBeCloseTo(right, 0);
    expect(Number(match![2])).toBeGreaterThanOrEqual(top);
    expect(Number(match![2])).toBeLessThanOrEqual(bottom);
  });

  it("keeps the sides chosen on the two symbols", () => {
    const from: SheetNode = { id: "mark-warehouse", kind: "it", symbol: "rectangle", label: "", x: 200, y: 40, width: 900, height: 280, flowIds: [] };
    const to: SheetNode = { id: "mark-park", kind: "it", symbol: "rectangle", label: "", x: 180, y: 400, width: 800, height: 260, flowIds: [] };
    const closest = edgeRoute(from, to);
    expect(closest.from.side).toBe("s");
    const bend = routeBetweenSides(from, to, "e", "w");
    const route = edgeRoute(from, to, bend);
    expect(route.from.side).toBe("e");
    expect(route.to.side).toBe("w");
    const start = route.points[0];
    const next = route.points[1];
    const end = route.points[route.points.length - 1];
    const before = route.points[route.points.length - 2];
    expect(next.x).toBeGreaterThan(start.x);
    expect(before.x).toBeLessThan(end.x);
    expect(end.x).toBeCloseTo(to.x);
    const met = edgeRoute(from, to, routeToward(from, to, { x: to.x - 12, y: to.y + 24 }, "e", "w"));
    const metEnd = met.points[met.points.length - 1];
    expect(met.to.side).toBe("w");
    expect(metEnd.x).toBeCloseTo(to.x);
    expect(metEnd.y).toBeCloseTo(to.y + 24);
    expect(Math.abs(metEnd.y - (to.y + to.height / 2))).toBeGreaterThan(40);
    const inside = (point: { x: number; y: number }, box: SheetNode) => point.x > box.x + 1 && point.x < box.x + box.width - 1 && point.y > box.y + 1 && point.y < box.y + box.height - 1;
    for (const point of route.points.slice(1, -1)) {
      expect(inside(point, from)).toBe(false);
      expect(inside(point, to)).toBe(false);
    }
  });

  it("leaves the bottom of a house when the next symbol is just to the right and below", () => {
    const from: SheetNode = { id: "supplier:Supplier", kind: "supplier", symbol: "supplier", label: "Supplier", x: 40, y: 40, width: 132, height: 88, flowIds: [] };
    const to: SheetNode = { id: "dock:1", kind: "dock", symbol: "dock", label: "Dock", x: 210, y: 170, width: 128, height: 76, flowIds: [] };
    const route = edgeRoute(from, to);
    expect(route.from.side).toBe("s");
    expect(route.to.side).toBe("w");
    expect(route.corners).toHaveLength(1);
    const outlineRight = from.x + from.width * 0.96;
    expect(route.points[0].x).toBeLessThan(outlineRight - 20);
    expect(route.points[1].x).toBeCloseTo(route.points[0].x);
    expect(route.points[1].y).toBeGreaterThan(route.points[0].y + 40);
  });

  it("drops out of the bottom when the next symbol is below and to the side", () => {
    const from: SheetNode = { id: "mark-a", kind: "it", symbol: "rectangle", label: "", x: 200, y: 80, width: 140, height: 48, flowIds: [] };
    const to: SheetNode = { id: "mark-b", kind: "it", symbol: "rectangle", label: "", x: 640, y: 260, width: 72, height: 36, flowIds: [] };
    const route = edgeRoute(from, to);
    expect(route.from.side).toBe("s");
    expect(route.to.side).toBe("w");
    expect(route.corners).toHaveLength(1);
    expect(route.points[0].x).toBeCloseTo(270);
    expect(route.points[0].y).toBeCloseTo(128);
    expect(route.points[1]).toMatchObject({ x: 270, y: 278 });
    expect(route.points[2].x).toBeCloseTo(640);
    const shoulder = {
      x: 0,
      y: 0,
      from: { side: "e" as const, at: 104 },
      to: { side: "w" as const, at: 278 },
      corners: [
        { x: 356, y: 104 },
        { x: 356, y: 278 },
      ],
    };
    const healed = edgeRoute(from, to, shoulder);
    expect(healed.from.side).toBe("s");
    expect(healed.to.side).toBe("w");
    expect(healed.corners).toHaveLength(1);
    expect(Math.hypot(healed.points[1].x - healed.points[0].x, healed.points[1].y - healed.points[0].y)).toBeGreaterThan(80);
  });

  it("moves a line with the arrow keys and keeps both ends on their symbols", () => {
    const from: SheetNode = { id: "a", kind: "it", symbol: "rectangle", label: "", x: 0, y: 40, width: 80, height: 60, flowIds: [] };
    const to: SheetNode = { id: "b", kind: "it", symbol: "rectangle", label: "", x: 240, y: 40, width: 80, height: 60, flowIds: [] };
    const before = edgeRoute(from, to);
    const down = edgeRoute(from, to, nudgeLine(from, to, before.points, 0, 8));
    expect(down.points[0].y).toBeGreaterThan(before.points[0].y + 4);
    expect(down.points[down.points.length - 1].y).toBeGreaterThan(before.points[before.points.length - 1].y + 4);
    expect(down.from.side).toBe("e");
    expect(down.to.side).toBe("w");
    const bent = edgeRoute(from, to, nudgeLine(from, to, before.points, 0, 24));
    const jog = bent.points.slice(1, -1);
    const right = edgeRoute(from, to, nudgeLine(from, to, bent.points, 8, 0));
    if (jog.length) expect(right.points[1].x).toBeGreaterThan(bent.points[1].x);
    else expect(right.points[0].y).toBeCloseTo(bent.points[0].y);
  });

  it("turns the arrow onto the side the line is moved to", () => {
    const from: SheetNode = { id: "mark-a", kind: "it", symbol: "rectangle", label: "", x: 0, y: 80, width: 80, height: 60, flowIds: [] };
    const to: SheetNode = { id: "mark-b", kind: "it", symbol: "rectangle", label: "", x: 240, y: 200, width: 80, height: 60, flowIds: [] };
    const automatic = edgeRoute(from, to);
    expect(automatic.corners).toHaveLength(1);
    expect(automatic.from.side).toBe("s");
    expect(automatic.to.side).toBe("w");
    const fromLeft = bendFromCorner(from, to, undefined, automatic.corners.length - 1, { x: 200, y: 230 });
    const entered = edgeRoute(from, to, fromLeft);
    expect(entered.to.side).toBe("w");
    const end = entered.points[entered.points.length - 1];
    const before = entered.points[entered.points.length - 2];
    expect(end.x).toBeCloseTo(240);
    expect(before.x).toBeLessThan(end.x);
    const fromAbove = bendFromCorner(from, to, undefined, automatic.corners.length - 1, { x: 280, y: 140 });
    const dropped = edgeRoute(from, to, fromAbove);
    expect(dropped.to.side).toBe("n");
    const top = dropped.points[dropped.points.length - 1];
    const above = dropped.points[dropped.points.length - 2];
    expect(top.y).toBeCloseTo(200);
    expect(above.y).toBeLessThan(top.y);
    const shifted = bendFromMove(from, to, fromLeft, -40, 0);
    expect(edgeRoute(from, to, shifted).to.side).toBe("w");
    let bend = fromLeft;
    for (const point of [{ x: 180, y: 250 }, { x: 280, y: 140 }, { x: 320, y: 230 }, { x: 260, y: 280 }]) {
      const shown = edgeRoute(from, to, bend);
      bend = bendFromCorner(from, to, bend, Math.max(0, shown.corners.length - 1), point);
      expect(edgeRoute(from, to, bend).corners.length).toBeLessThanOrEqual(4);
    }
    const sides = [
      { side: "n" as const, at: { x: 280, y: 140 } },
      { side: "e" as const, at: { x: 360, y: 230 } },
      { side: "s" as const, at: { x: 280, y: 300 } },
      { side: "w" as const, at: { x: 200, y: 230 } },
    ];
    for (const { side, at } of sides) {
      const turned = bendFromCorner(from, to, undefined, automatic.corners.length - 1, at);
      const route = edgeRoute(from, to, turned);
      const tail = route.points[route.points.length - 1];
      const before = route.points[route.points.length - 2];
      expect(route.to.side).toBe(side);
      if (side === "n") expect(before.y).toBeLessThan(tail.y);
      if (side === "s") expect(before.y).toBeGreaterThan(tail.y);
      if (side === "w") expect(before.x).toBeLessThan(tail.x);
      if (side === "e") expect(before.x).toBeGreaterThan(tail.x);
    }
    const level: SheetNode = { ...to, y: from.y };
    const far = bendFromCorner(from, level, undefined, 0, { x: level.x + level.width + 40, y: level.y + level.height / 2 });
    const farRoute = edgeRoute(from, level, far);
    const farEnd = farRoute.points[farRoute.points.length - 1];
    const farBefore = farRoute.points[farRoute.points.length - 2];
    expect(farRoute.to.side).toBe("e");
    expect(farEnd.x).toBeCloseTo(level.x + level.width);
    expect(farBefore.x).toBeGreaterThan(farEnd.x);
    const stair: SheetNode = { id: "mark-a", kind: "it", symbol: "rectangle", label: "", x: 40, y: 80, width: 80, height: 40, flowIds: [] };
    const landing: SheetNode = { id: "mark-b", kind: "it", symbol: "rectangle", label: "", x: 360, y: 160, width: 80, height: 40, flowIds: [] };
    const extra = {
      x: 0,
      y: 0,
      shaped: true,
      from: { side: "e" as const, at: 100 },
      to: { side: "w" as const, at: 180 },
      corners: [
        { x: 200, y: 100 },
        { x: 200, y: 140 },
        { x: 240, y: 140 },
        { x: 240, y: 180 },
      ],
    };
    const shown = edgeRoute(stair, landing, extra);
    const simplified = removeLineCorner(stair, landing, extra, 1);
    const after = edgeRoute(stair, landing, simplified);
    expect(after.corners.length).toBeLessThan(shown.corners.length);
    expect(after.corners.some((corner) => corner.x === 200 && corner.y === 140)).toBe(false);
    const turned = removeLineCorner(stair, landing, extra, 0);
    expect(edgeRoute(stair, landing, turned).corners.some((corner) => corner.x === 200 && corner.y === 100)).toBe(false);
    expect(edgeRoute(stair, landing, simplified).corners).toEqual(after.corners);
    expect(simplified.shaped).toBe(true);
    const grown = addLineCorner(stair, landing, undefined, { x: 200, y: 100 });
    expect(edgeRoute(stair, landing, grown).corners.length).toBeGreaterThan(0);
    expect(grown.shaped).toBe(true);
    const moved = dragLineCorner(stair, landing, simplified, 0, { x: 160, y: 100 });
    expect(moved.shaped).toBe(true);
    expect(edgeRoute(stair, landing, moved).corners.length).toBeLessThanOrEqual(after.corners.length + 1);
    const kept = { ...emptyDocument(), flows: [blankFlow("1")], bends: { "a>b:material": simplified } };
    expect(workbookToDocument(documentToWorkbook(kept)).bends?.["a>b:material"].shaped).toBe(true);
    expect(parseMifaDocument(JSON.parse(JSON.stringify(kept)))?.bends?.["a>b:material"].corners).toEqual(simplified.corners);
    const crowded = { x: 0, y: 0, from: fromLeft.from, to: fromLeft.to, corners: [{ x: 120, y: 110 }, { x: 128, y: 118 }, { x: 150, y: 140 }, { x: 170, y: 160 }, { x: 190, y: 200 }, { x: 200, y: 230 }] };
    expect(edgeRoute(from, to, crowded).corners.length).toBeLessThanOrEqual(2);
    const saved = { ...emptyDocument(), flows: [blankFlow("1")], bends: { "a>b:material": fromLeft } };
    expect(workbookToDocument(documentToWorkbook(saved)).bends?.["a>b:material"].to).toEqual(fromLeft.to);
    expect(parseMifaDocument(JSON.parse(JSON.stringify(saved)))?.bends?.["a>b:material"].corners?.length).toBeGreaterThan(0);
  });

  it("deletes every symbol in the selection", () => {
    const laid = buildSheet(doc);
    const kit = laid.nodes.find((node) => node.kind === "kitting");
    const dock = laid.nodes.find((node) => node.kind === "dock");
    expect(kit && dock).toBeTruthy();
    const withMark = {
      ...doc,
      marks: [{ id: "mark-1", name: "Note", symbol: "rectangle" as const, x: 12, y: 24 }],
      links: [{ id: "link-1", from: kit!.id, to: dock!.id, kind: "material" as const, label: "Manual" }],
    };
    const next = omitSymbols(withMark, [kit!.id, dock!.id, "mark-1"]);
    const after = buildSheet(next);
    expect(after.nodes.some((node) => node.id === kit!.id)).toBe(false);
    expect(after.nodes.some((node) => node.id === dock!.id)).toBe(false);
    expect(after.nodes.some((node) => node.kind === "supplier")).toBe(true);
    expect(next.marks).toEqual([]);
    expect(next.links).toEqual([]);
  });

  it("slides a line away from its automatic route", () => {
    const edge = sheet.edges.find((item) => item.kind === "material");
    const from = sheet.nodes.find((node) => node.id === edge?.from);
    const to = sheet.nodes.find((node) => node.id === edge?.to);
    expect(from && to && edge).toBeTruthy();
    const automatic = edgeRoute(from!, to!);
    const moved = edgeRoute(from!, to!, { x: 48, y: -24 });
    expect(moved.path).not.toBe(automatic.path);
    const withBend = { ...exampleDocument(), bends: { [edge!.id]: { x: 48, y: -24 } } };
    const restored = workbookToDocument(documentToWorkbook(withBend));
    expect(restored.bends?.[edge!.id]).toEqual({ x: 48, y: -24 });
    expect(parseMifaDocument(JSON.parse(JSON.stringify(withBend)))?.bends?.[edge!.id]).toEqual({ x: 48, y: -24 });
  });

  it("keeps a symbol's flip, rotation, and the text style", () => {
    const saved = {
      ...emptyDocument(),
      flows: [blankFlow("1")],
      marks: [{ id: "mark-1", name: "Note", symbol: "rectangle" as const, x: 12, y: 24, width: 80, height: 40, shape: "text" as const, color: "#c5221f", align: "left" as const, bold: true, font: 24, leading: 1.6, tracking: 2, face: "serif" as const }],
      poses: { "dock:1": { flip: true as const, turn: 90 as const, color: "#c5221f" } },
      icons: { "a>b:material::Forklift": { x: 4, y: 8, width: 40, height: 24, flip: true as const, turn: 180 as const, color: "#00b0f0" } },
    };
    const restored = workbookToDocument(documentToWorkbook(saved));
    expect(restored.marks?.[0]).toMatchObject({ color: "#c5221f", align: "left", bold: true, font: 24, leading: 1.6, tracking: 2, face: "serif" });
    expect(restored.poses?.["dock:1"]).toEqual({ flip: true, turn: 90, color: "#c5221f" });
    expect(restored.icons?.["a>b:material::Forklift"]).toEqual({ x: 4, y: 8, width: 40, height: 24, flip: true, turn: 180, color: "#00b0f0" });
    expect(parseMifaDocument(JSON.parse(JSON.stringify(saved)))?.marks?.[0].bold).toBe(true);
    const sameShape = (next: { width: number; height: number }, prev: { width: number; height: number }) => {
      const ideal = next.width >= next.height ? (next.width * prev.height) / prev.width : (next.height * prev.width) / prev.height;
      return Math.abs(Math.min(next.width, next.height) - ideal) <= 1;
    };
    const grown = scaledBox({ x: 100, y: 100, width: 80, height: 40 }, 2);
    expect(grown).toMatchObject({ x: 64, y: 80, width: 160, height: 80 });
    const truck = { x: 40, y: 80, width: 72, height: 25 };
    const larger = scaledBox(truck, 5 / 4);
    const smaller = scaledBox(truck, 4 / 5);
    expect(larger.width).toBeGreaterThan(truck.width);
    expect(larger.height).toBeGreaterThan(truck.height);
    expect(smaller.width).toBeLessThan(truck.width);
    expect(smaller.height).toBeLessThan(truck.height);
    expect(sameShape(larger, truck)).toBe(true);
    expect(sameShape(smaller, truck)).toBe(true);
    const dock = scaledBox({ x: 0, y: 0, width: 128, height: 76 }, 4 / 5);
    const line = scaledBox({ x: 0, y: 0, width: 48, height: 280 }, 5 / 4);
    expect(dock.width).toBeLessThan(128);
    expect(dock.height).toBeLessThan(76);
    expect(sameShape(dock, { width: 128, height: 76 })).toBe(true);
    expect(line.width).toBeGreaterThan(48);
    expect(line.height).toBeGreaterThan(280);
    expect(sameShape(line, { width: 48, height: 280 })).toBe(true);
    const stretched = scaledSymbol({ x: 40, y: 80, width: 80, height: 40 }, 72, 25, undefined, 4 / 5);
    expect(stretched.width).not.toBe(80);
    expect(stretched.height).not.toBe(40);
    expect(sameShape(stretched, { width: 72, height: 25 })).toBe(true);
    const typed = boxForPercent({ x: 16, y: 24, width: 72, height: 25 }, 72, undefined, 50);
    expect(typed.height).toBeLessThan(28);
    expect(sameShape(typed, truck)).toBe(true);
    const tiny = scaledBox({ x: 0, y: 0, width: 40, height: 16 }, 4 / 5);
    expect(tiny.width).toBe(32);
    expect(tiny.height).toBeLessThan(16);
    expect(sameShape(tiny, { width: 40, height: 16 })).toBe(true);
    const turned = quarterBox({ x: 100, y: 100, width: 80, height: 40 }, 0, 90);
    expect(turned.width).toBe(40);
    expect(turned.height).toBe(80);
    expect(nextQuarter(270)).toBe(0);
    expect(clampFont(7.2)).toBe(8);
    expect(clampFont(24.4)).toBe(24);
    expect(symbolPercent({ width: 132, height: 88 }, 132)).toBe(100);
    expect(symbolPercent({ width: 88, height: 132 }, 132, 90)).toBe(100);
    const half = boxForPercent({ x: 16, y: 24, width: 132, height: 88 }, 132, undefined, 50);
    expect(symbolPercent(half, 132)).toBe(50);
    expect(half).toMatchObject({ width: 66, height: 44 });
  });

  it("binds a data cell to the symbol or line that was clicked", () => {
    const dock = sheet.nodes.find((node) => node.kind === "dock")!;
    const kit = sheet.nodes.find((node) => node.kind === "kitting")!;
    const line = sheet.edges.find((edge) => edge.kind === "material" && edge.label === "Forklift")!;
    const bound = bindFlowSymbol(doc, "f-sb", "warehouse", sheet.nodes.find((node) => node.id === "warehouse:1")!);
    expect(bound?.flows.find((flow) => flow.id === "f-sb")?.warehouse).toBe("1");
    const opened = {
      ...doc,
      flows: doc.flows.map((flow) => (flow.id === "f-sb" ? { ...flow, direct: true, sequencing: false, sequencingNumber: "" } : flow)),
    };
    const sequenced = bindFlowSymbol(opened, "f-sb", "sequencingNumber", sheet.nodes.find((node) => node.kind === "sequencing")!);
    expect(sequenced?.flows.find((flow) => flow.id === "f-sb")).toMatchObject({ sequencingNumber: "1", sequencing: true, direct: false });
    expect(bindFlowSymbol(doc, "f-lv", "dock", kit)).toBeNull();
    expect(bindFlowLine(doc, "f-lv", "transportToKitting", line)?.flows.find((flow) => flow.id === "f-lv")?.transportToKitting).toBe("Forklift");
    expect(bindFlowLine(doc, "f-lv", "emptiesFromLine", line)).toBeNull();
    expect(bindTarget("dock")?.kind).toBe("dock");
    expect(bindTarget("flowNumber")).toBeNull();
    expect(dock.label).toBe("Dock 1");
  });

  it("keeps a circle square while it shrinks, and remembers its fill and border", () => {
    const start = { x: 80, y: 80, width: 96, height: 96 };
    const smaller = resizeBox("se", start, -70, -8, { minWidth: 16, circle: true });
    expect(smaller.width).toBe(smaller.height);
    expect(smaller.width).toBe(24);
    const floor = resizeBox("se", start, -200, -200, { minWidth: 16, circle: true });
    expect(floor).toMatchObject({ width: 16, height: 16 });
    const symbol = resizeBox("se", { x: 0, y: 0, width: 80, height: 60 }, -100, -100, { minWidth: 8, minHeight: 8, ratio: 80 / 60 });
    expect(symbol).toMatchObject({ width: 8, height: 6 });
    const letters = textRuns({ name: "NOLA", bold: true, color: "#c5221f", font: 23 });
    expect(runsText(letters)).toBe("NOLA");
    const measured = textFrameSize(letters, 23, (text, font) => ({ width: text.length * font * 0.6, height: font * 1.25 }));
    expect(measured.height).toBe(Math.ceil(23 * 1.25));
    const rows = textFrameSize([{ text: "ONE\nTWO" }], 14, (_text, font) => ({ width: 40, height: font * 1.25 }));
    expect(rows.height).toBe(Math.ceil(14 * 1.25 * 2));
    const partial = styleTextRange(letters, 1, 3, { bold: false });
    expect(partial.map((run) => run.text).join("")).toBe("NOLA");
    expect(partial[1]).toMatchObject({ text: "OL", bold: false });
    expect(rangeBold(partial, 1, 3)).toBe(false);
    expect(rangeBold(partial, 0, 1)).toBe(true);
    expect(runsText(scaleTextRange(letters, 0, 2, 23, 2))).toBe("NOLA");
    expect(placeTextFrame({ x: 0, y: 0, width: 200, height: 80 }, { width: 40, height: 20 }, "center")).toEqual({ x: 80, y: 30, width: 40, height: 20 });
    const wide = resizeBox("e", { x: 16, y: 24, width: 80, height: 64 }, 48, 20, { minWidth: 8, minHeight: 8, ratio: 80 / 64 });
    expect(wide).toMatchObject({ x: 16, y: 24, width: 128, height: 64 });
    const members = { a: { x: 0, y: 0, width: 80, height: 80 }, b: { x: 80, y: 0, width: 80, height: 80 } };
    const outline = unionBox(Object.values(members));
    expect(outline).toEqual({ x: 0, y: 0, width: 160, height: 80 });
    const stretched = resizeBox("e", outline!, 80, 24, { minWidth: 16, minHeight: 16 });
    expect(resizeMembers(outline!, stretched, members)).toEqual({
      a: { x: 0, y: 0, width: 120, height: 80 },
      b: { x: 120, y: 0, width: 120, height: 80 },
    });
    const free = resizeBox("se", { x: 0, y: 0, width: 80, height: 60 }, -100, -100);
    expect(free).toMatchObject({ width: 40, height: 40 });
    const saved = {
      ...emptyDocument(),
      flows: [blankFlow("1")],
      marks: [{ id: "mark-1", name: "", symbol: "rectangle" as const, x: 16, y: 16, width: 96, height: 96, shape: "ellipse" as const, fill: "none", border: "#1b4f9c", weight: 4 }],
    };
    const restored = parseMifaDocument(JSON.parse(JSON.stringify(saved)));
    expect(restored?.marks?.[0]).toMatchObject({ fill: "none", border: "#1b4f9c", weight: 4, width: 96, height: 96 });
  });

  it("extends the sheet from the edge that is dragged", () => {
    const doc = exampleDocument();
    const wider = resizeSheet(doc, "e", 400, 0);
    expect(wider.canvas).toEqual({ x: 0, y: 0, width: 3200, height: 1800 });
    expect(buildSheet(wider).width).toBe(3200);
    const taller = resizeSheet(doc, "n", 0, -160);
    expect(taller.canvas).toEqual({ x: 0, y: -160, width: 2800, height: 1960 });
    const dock = buildSheet(doc).nodes.find((node) => node.label === "Dock 1");
    expect(buildSheet(taller).nodes.find((node) => node.label === "Dock 1")).toMatchObject({ x: dock?.x, y: dock?.y });
    const saved = parseMifaDocument(JSON.parse(JSON.stringify(wider)));
    expect(saved?.canvas).toEqual(wider.canvas);
    expect(workbookToDocument(documentToWorkbook(wider)).canvas).toEqual(wider.canvas);
  });

  it("keeps text, line color, and a drawn link", () => {
    const withExtras = {
      ...emptyDocument(),
      flows: [blankFlow("1")],
      marks: [{ id: "mark-1", name: "Note", symbol: "rectangle" as const, x: 12, y: 24, width: 80, height: 32, shape: "text" as const }],
      strokes: { "a>b:material": { color: "#c5221f", dash: "8 5" } },
      links: [{ id: "link-1", from: "mark-1", to: "dock:1", kind: "material" as const, label: "Manual" }],
    };
    const restored = workbookToDocument(documentToWorkbook(withExtras));
    expect(restored.marks?.[0]).toMatchObject({ name: "Note", shape: "text" });
    expect(restored.strokes?.["a>b:material"]).toEqual({ color: "#c5221f", dash: "8 5" });
    expect(restored.links?.[0]).toMatchObject({ from: "mark-1", to: "dock:1", label: "Manual" });
    expect(parseMifaDocument(JSON.parse(JSON.stringify(withExtras)))?.links?.[0].id).toBe("link-1");
  });

  it("sends a shape behind the symbols and can bring it to the front", () => {
    const ids = ["supplier:Supplier", "dock:1", "mark-1"];
    const behind = arrange(ids, undefined, "mark-1", "back");
    expect(paintLayers(ids, behind)).toEqual({ back: ["mark-1"], front: ["supplier:Supplier", "dock:1"] });
    const raised = arrange(ids, behind, "mark-1", "front");
    expect(paintLayers(ids, raised).front.at(-1)).toBe("mark-1");
    expect(paintLayers(ids, raised).back).toEqual([]);
    const withNew = paintLayers([...ids, "mark-2"], raised);
    expect(withNew.front.at(-1)).toBe("mark-1");
    expect(withNew.front.at(-2)).toBe("mark-2");
    const saved = { ...emptyDocument(), flows: [blankFlow("1")], stack: behind };
    expect(workbookToDocument(documentToWorkbook(saved)).stack).toEqual(behind);
    expect(parseMifaDocument(JSON.parse(JSON.stringify(saved)))?.stack).toEqual(behind);
    const paint = ["back", "middle", "front"];
    expect(orderedIds(["front", "back", "middle"], paint)).toEqual(["back", "middle", "front"]);
    const parent = containerOf([
      { id: "supplier:1", x: 0, y: 0, width: 200, height: 120 },
      { id: "mark-note", x: 20, y: 20, width: 40, height: 16 },
      { id: "icon:line", x: 80, y: 40, width: 24, height: 16 },
    ]);
    expect(parent.get("mark-note")).toBe("supplier:1");
    expect(parent.has("icon:line")).toBe(false);
    expect(parent.has("supplier:1")).toBe(false);
    const held = setLayerLock(emptyDocument(), ["mark-note"], true);
    expect(held.fixed?.["mark-note"]).toBe(true);
    expect(parseMifaDocument(JSON.parse(JSON.stringify(held)))?.fixed?.["mark-note"]).toBe(true);
    expect(setLayerLock(held, ["mark-note"], false).fixed).toBeUndefined();
    const inside = marqueeHits(
      [
        { id: "mark-room", x: 0, y: 0, width: 400, height: 300 },
        { id: "mark-a", x: 40, y: 40, width: 20, height: 20 },
        { id: "mark-b", x: 80, y: 40, width: 20, height: 20 },
        { id: "mark-lock", x: 200, y: 40, width: 16, height: 16 },
      ],
      { x: 30, y: 30, width: 90, height: 40 },
      { "mark-room": true, "mark-lock": true },
    );
    expect(inside).toEqual(["mark-a", "mark-b"]);
    const around = marqueeHits(
      [
        { id: "mark-room", x: 0, y: 0, width: 400, height: 300 },
        { id: "mark-lock", x: 40, y: 40, width: 16, height: 16 },
      ],
      { x: 20, y: 20, width: 80, height: 80 },
      { "mark-room": true, "mark-lock": true },
    );
    expect(around).toEqual(["mark-lock"]);
    const bounds = { x: 100, y: 40, width: 80, height: 40 };
    expect(pasteOrigin(bounds, "place")).toEqual({ x: 100, y: 40 });
    expect(pasteOrigin(bounds, { x: 400, y: 300 })).toEqual({ x: 360, y: 280 });
    expect(pasteOrigin(bounds, { x: 400, y: 300 }, 2)).toEqual({ x: 384, y: 304 });
    const shift = pasteShift({ x: 10, y: 14 }, { x: 103, y: 51 }, false);
    expect([10, 13].map((x) => x + shift.dx)).toEqual([104, 107]);
    expect([14, 22].map((y) => y + shift.dy)).toEqual([48, 56]);
    expect(pasteShift({ x: 411, y: 126 }, { x: 411, y: 126 }, true)).toEqual({ dx: 0, dy: 0 });
    expect(straightMove(30, 8, false)).toEqual({ dx: 30, dy: 8 });
    expect(straightMove(30, 8, true)).toEqual({ dx: 30, dy: 0 });
    expect(straightMove(6, -20, true)).toEqual({ dx: 0, dy: -20 });
  });

  it("draws one line between the two symbols that were clicked", () => {
    const doc = exampleDocument();
    const sheet = buildSheet(doc);
    const warehouse = sheet.nodes.find((node) => node.id === "warehouse:1");
    const seq = sheet.nodes.find((node) => node.kind === "sequencing");
    const before = sheet.edges.map((edge) => edge.id).sort();
    const throughRegister = buildSheet(linkNodes(doc, warehouse!.id, seq!.id, warehouse!.flowIds[0] ?? null, "material"));
    const invented = throughRegister.edges.map((edge) => edge.id).filter((id) => !before.includes(id));
    expect(invented.sort()).toEqual([`${warehouse!.id}>${seq!.id}:material:LV`, "sequencing:1>line:Line:material:LV"].sort());
    expect(throughRegister.nodes.filter((node) => node.kind === "sequencing")).toHaveLength(1);

    const connected = connectSymbols(doc, warehouse!.id, seq!.id, "material");
    expect(buildSheet(connected.document).edges.map((edge) => edge.id).sort()).toEqual(before);
    expect(connected.document.links).toHaveLength(1);
    expect(connected.document.links?.[0]).toMatchObject({ from: warehouse!.id, to: seq!.id, kind: "material" });
    const doubled = connectSymbols(connected.document, warehouse!.id, seq!.id, "material");
    expect(doubled.document.links).toHaveLength(2);
    expect(doubled.edgeId).not.toBe(connected.edgeId);
    expect(doubled.document.links?.[1]).toMatchObject({ from: warehouse!.id, to: seq!.id, kind: "material" });
    const otherWay = connectSymbols(connected.document, warehouse!.id, seq!.id, "information");
    expect(otherWay.document.links).toHaveLength(2);
    const again = connectSymbols(connected.document, seq!.id, warehouse!.id, "material");
    expect(again.document.links).toHaveLength(2);
    expect(again.edgeId).not.toBe(connected.edgeId);
    expect(again.document.links?.[1]).toMatchObject({ from: seq!.id, to: warehouse!.id });

    const supplierToDock = connectSymbols(doc, "supplier:Supplier", "dock:1", "material");
    expect(supplierToDock.document.links).toHaveLength(1);
    expect(supplierToDock.edgeId).not.toBe("supplier:Supplier>dock:1:material");
  });

  it("points a smaller arrow along the way a bent line leaves each corner", () => {
    const points = [
      { x: 0, y: 0 },
      { x: 80, y: 0 },
      { x: 80, y: 60 },
    ];
    const forward = cornerArrowHeads(points, true);
    expect(forward).toHaveLength(1);
    expect(forward[0].x).toBeCloseTo(80);
    expect(forward[0].y).toBeCloseTo(0);
    expect(forward[0].angle).toBeCloseTo(Math.PI / 2);
    const back = cornerArrowHeads(points, false);
    expect(back[0].x).toBeCloseTo(80);
    expect(back[0].y).toBeCloseTo(0);
    expect(back[0].angle).toBeCloseTo(Math.PI);
    expect(cornerArrowHeads([{ x: 0, y: 0 }, { x: 40, y: 0 }], true)).toHaveLength(0);
  });

  it("puts the grab point on the arrowhead, outside the symbol", () => {
    const tip = { x: 240, y: 230 };
    const seat = arrowSeat(tip, { x: 180, y: 230 });
    expect(seat.y).toBeCloseTo(tip.y);
    expect(seat.x).toBeLessThan(tip.x);
    expect(seat.x).toBeGreaterThan(180);
    const dropped = arrowSeat(tip, { x: 240, y: 160 });
    expect(dropped.x).toBeCloseTo(tip.x);
    expect(dropped.y).toBeLessThan(tip.y);
  });

  it("steps a symbol by one pixel, and a note by a grid step", () => {
    const dock = sheet.nodes.find((node) => node.kind === "dock");
    expect(dock).toBeTruthy();
    const stepped = movePlaced(doc, { [dock!.id]: dock! }, 1, 0);
    expect(stepped.positions[dock!.id]).toEqual({ x: dock!.x + 1, y: dock!.y });
    const mark = { id: "mark-note", symbol: "rectangle" as const, name: "Note", x: 20, y: 30, width: 40, height: 24 };
    const shifted = movePlaced({ ...doc, marks: [mark] }, { [mark.id]: { x: mark.x, y: mark.y, width: mark.width, height: mark.height } }, 0, -8);
    expect(shifted.marks?.[0]).toMatchObject({ x: 20, y: 22 });
  });

  it("shows the arrow button that matches the head on the sheet", () => {
    const left: SheetNode = { id: "mark-a", kind: "it", symbol: "rectangle", label: "", x: 0, y: 40, width: 80, height: 60, flowIds: [] };
    const right: SheetNode = { id: "mark-b", kind: "it", symbol: "rectangle", label: "", x: 240, y: 40, width: 80, height: 60, flowIds: [] };
    const forward = arrowTowardScreen(edgeRoute(left, right).points);
    const back = arrowTowardScreen(edgeRoute(right, left).points);
    expect(forward).toBe("end");
    expect(back).toBe("start");
    expect(arrowOnScreen("start", back)).toBe("end");
    expect(arrowOnScreen("end", back)).toBe("start");
    expect(arrowOnScreen("end", forward)).toBe("end");
  });

  it("offsets a second line so the two arrows can pass each other", () => {
    const from: SheetNode = { id: "mark-a", kind: "it", symbol: "rectangle", label: "", x: 0, y: 40, width: 80, height: 60, flowIds: [] };
    const to: SheetNode = { id: "mark-b", kind: "it", symbol: "rectangle", label: "", x: 240, y: 40, width: 80, height: 60, flowIds: [] };
    const first = edgeRoute(from, to);
    const second = edgeRoute(to, from, undefined, 1);
    expect(first.points[0].y).not.toBeCloseTo(second.points[0].y);
  });

  it("keeps the arrow choice with the line color", () => {
    const saved = { ...emptyDocument(), flows: [blankFlow("1")], strokes: { "a>b:material": { color: "#1b4f9c", dash: "", arrow: "both" as const } } };
    expect(workbookToDocument(documentToWorkbook(saved)).strokes?.["a>b:material"]).toEqual({ color: "#1b4f9c", dash: "", arrow: "both" });
    expect(parseMifaDocument(JSON.parse(JSON.stringify(saved)))?.strokes?.["a>b:material"].arrow).toBe("both");
  });

  it("keeps production-line cars the same size when the line is stretched", () => {
    const narrow = productionLineMetrics(48);
    const wide = productionLineMetrics(96);
    expect(narrow.left).toBe(narrow.right);
    expect(wide.left).toBe(wide.right);
    expect(narrow.left).toBeCloseTo(1.7);
    expect(wide.left).toBe(narrow.left);
    expect(wide.carH).toBeGreaterThan(narrow.carH);
    expect(wide.pitch).toBeGreaterThan(wide.carH);
    expect(Math.ceil(900 / narrow.pitch)).toBeGreaterThan(Math.ceil(400 / narrow.pitch));
    expect(SEQUENCE_COLORS.filter((color) => color === "#969696")).toHaveLength(1);
    expect(SEQUENCE_COLORS.slice(0, 3).every((color) => color === "#d80000")).toBe(true);
    expect(BATCH_COLORS).toEqual(["#d80000", "#3ff200", "#666633", "#009999", "#969696"]);
  });
});

describe("small box stroke", () => {
  it("uses the same line weight on every small box and leaves the vehicle alone", () => {
    const full = SYMBOL_ART.find((art) => art.id === "materials-forklift-sb-full");
    const empty = SYMBOL_ART.find((art) => art.id === "materials-forklift-sb-empty");
    const pallet = SYMBOL_ART.find((art) => art.id === "inventories-small-boxes-pallet-full");
    const cart = SYMBOL_ART.find((art) => art.id === "material-small-boxes-delivered-by-flat-carts-full");
    const truck = SYMBOL_ART.find((art) => art.id === "materials-truck-transfer");
    const big = SYMBOL_ART.find((art) => art.id === "material-big-container-delivered-by-tuggaer-cart-full");
    expect(full && empty && pallet && cart && truck && big).toBeTruthy();
    const ratio = 7372.3 / 87677.5;
    const stroke = carriedCellStroke(full!);
    expect(stroke).toBeLessThan(full!.paths[0].width / 2);
    expect(carriedCellStroke(empty!)).toBeGreaterThan((stroke ?? 0) * 0.9);
    expect(carriedCellStroke(pallet!)).toBeCloseTo(7372.3, 0);
    const cartStroke = carriedCellStroke(cart!);
    const cartCell = cart!.paths.find((path) => path.fill === "#00ff00" && path.d.includes("Z"));
    expect(cartCell).toBeTruthy();
    const nums = cartCell!.d.match(/-?\d+(?:\.\d+)?/g)!.map(Number);
    const xs = [nums[0], nums[2], nums[4], nums[6]];
    const ys = [nums[1], nums[3], nums[5], nums[7]];
    const short = Math.min(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys));
    expect(cartStroke! / short).toBeGreaterThan(ratio * 0.9);
    expect(cartStroke! / short).toBeLessThan(ratio * 1.2);
    expect(cartStroke!).toBeLessThan(cartCell!.width / 4);
    expect(carriedCellStroke(truck!)).toBeNull();
    expect(carriedCellStroke(big!)).toBeNull();
  });
});

describe("line tool", () => {
  it("keeps a flat drag straight and a crossing drag on the other diagonal", () => {
    expect(lineMarkBox({ x: 10, y: 10 }, { x: 14, y: 12 })).toBeNull();
    expect(lineMarkBox({ x: 10, y: 20 }, { x: 100, y: 24 })).toEqual({ x: 8, y: 23, width: 96, height: 2 });
    expect(lineMarkBox({ x: 20, y: 10 }, { x: 22, y: 100 })).toEqual({ x: 23, y: 8, width: 2, height: 96 });
    expect(lineMarkBox({ x: 16, y: 16 }, { x: 80, y: 64 })).toEqual({ x: 16, y: 16, width: 64, height: 48 });
    expect(lineMarkBox({ x: 16, y: 64 }, { x: 80, y: 16 })).toEqual({ x: 16, y: 16, width: 64, height: 48, flip: true });
  });

  it("keeps a line mark through the workbook", () => {
    const doc = {
      ...emptyDocument(),
      marks: [{ id: "mark-line", name: "", symbol: "rectangle" as const, shape: "line" as const, x: 16, y: 23, width: 96, height: 2, fill: "none", weight: 2, flip: true as const, dash: "7 4", arrow: "end" as const }],
    };
    const back = workbookToDocument(documentToWorkbook(doc));
    expect(back.marks?.[0]).toMatchObject({ shape: "line", x: 16, y: 23, width: 96, height: 2, fill: "none", weight: 2, flip: true, dash: "7 4", arrow: "end" });
  });

  it("keeps a rounded rectangle and stops the curve at an oval", () => {
    const doc = {
      ...emptyDocument(),
      marks: [{ id: "mark-box", name: "", symbol: "rectangle" as const, shape: "rectangle" as const, x: 8, y: 8, width: 160, height: 40, radius: 12 }],
    };
    const back = workbookToDocument(documentToWorkbook(doc));
    expect(back.marks?.[0].radius).toBe(12);
    const tooRound = parseMifaDocument({ ...doc, marks: [{ ...doc.marks[0], radius: 80 }] });
    expect(tooRound?.marks?.[0].radius).toBe(20);
    const square = parseMifaDocument({ ...doc, marks: [{ ...doc.marks[0], radius: 0 }] });
    expect(square?.marks?.[0].radius).toBeUndefined();
  });
});

describe("symbol types", () => {
  it("offers one truck, and the load drawings as its types", () => {
    const ids = SYMBOL_FAMILIES.flatMap((family) => family.variations.map((variation) => variation.id));
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids.every((id) => ART_BY_ID[id]?.folder === symbolFamily(id)?.folder)).toBe(true);
    expect(symbolFamily("materials-truck-sb-full")?.id).toBe("truck");
    expect(symbolFamily("materials-forklift-sb-full")?.id).toBe("forklift");
    expect(symbolFamily("material-roll")).toBeNull();
    const material = libraryDrawings(SYMBOL_ART, "Material", "");
    const trucks = material.filter((item) => item.key === "family:truck");
    expect(trucks).toHaveLength(1);
    expect(trucks[0]?.artId).toBe("materials-truck-transfer");
    expect(trucks[0]?.variations).toHaveLength(7);
    expect(material.some((item) => item.artId === "materials-truck-sb-full")).toBe(false);
    expect(material.filter((item) => item.key === "family:forklift")).toHaveLength(1);
    const found = libraryDrawings(SYMBOL_ART, "Material", "small boxes full");
    expect(found.some((item) => item.artId === "materials-truck-sb-full" && item.variations === null)).toBe(true);
    expect(familyDrawings("truck", SYMBOL_ART).map((item) => item.title)).toContain("Small boxes full");
    expect(libraryDrawings(SYMBOL_ART, "Process", "").filter((item) => item.key === "family:production-line")).toHaveLength(1);
    const information = libraryDrawings(SYMBOL_ART, "Information", "");
    expect(information[0]).toMatchObject({ key: "shape:it", title: "IT", shape: "it" });
    expect(information.filter((item) => item.shape === "it")).toHaveLength(1);
    expect(libraryDrawings(SYMBOL_ART, "Process", "").some((item) => item.shape === "it")).toBe(false);
    expect(libraryDrawings(SYMBOL_ART, "Material", "it").some((item) => item.title === "IT")).toBe(true);
    expect(libraryDrawings(SYMBOL_ART, "Material", "forklift").some((item) => item.shape === "it")).toBe(false);
  });

  it("keeps a chosen truck type on the line icon", () => {
    const saved = {
      ...emptyDocument(),
      flows: [blankFlow("1")],
      icons: { "a>b:material::Truck": { x: 4, y: 8, width: 40, height: 24, artwork: "materials-truck-sb-full" } },
    };
    expect(workbookToDocument(documentToWorkbook(saved)).icons?.["a>b:material::Truck"]?.artwork).toBe("materials-truck-sb-full");
    expect(parseMifaDocument(JSON.parse(JSON.stringify(saved)))?.icons?.["a>b:material::Truck"]?.artwork).toBe("materials-truck-sb-full");
    expect(parseMifaDocument({ ...saved, icons: { "a>b:material::Truck": { x: 4, y: 8, width: 40, height: 24, artwork: "missing" } } })?.icons?.["a>b:material::Truck"]?.artwork).toBeUndefined();
    expect(iconDrawing("materials-truck-transfer", "materials-truck-sb-full")).toBe("materials-truck-sb-full");
    expect(iconDrawing("materials-forklift-transfer", "materials-truck-sb-full")).toBe("materials-forklift-transfer");
  });

  it("groups symbols so they stay together until they are ungrouped", () => {
    const doc = emptyDocument();
    const grouped = groupPieces(doc, ["mark-a", "mark-b"]);
    expect(pieceGroup(grouped, "mark-a")?.members).toEqual(["mark-a", "mark-b"]);
    expect(pieceGroup(grouped, "mark-b")?.id).toBe(pieceGroup(grouped, "mark-a")?.id);
    expect(groupPieces(grouped, ["mark-a", "mark-b"])).toBe(grouped);
    const wider = groupPieces(grouped, ["mark-b", "mark-c"]);
    expect(wider.groups).toHaveLength(1);
    expect(pieceGroup(wider, "mark-a")?.members).toEqual(["mark-a", "mark-b", "mark-c"]);
    expect(ungroupPieces(wider, "mark-c").groups).toBeUndefined();
    expect(pruneGroups(grouped.groups, new Set(["mark-a"]))).toBeUndefined();
    expect(omitSymbols(grouped, ["mark-a"]).groups).toBeUndefined();
    expect(parseMifaDocument(JSON.parse(JSON.stringify(grouped)))?.groups?.[0].members).toEqual(["mark-a", "mark-b"]);
  });
});

describe("a new symbol copies the size already on the sheet", () => {
  it("uses the same artwork, and otherwise the same symbol", () => {
    const pieces = [
      { artwork: "materials-forklift-sb-full", width: 80, height: 48 },
      { symbol: "dock" as const, face: true, artwork: "materials-forklift-sb-full", width: 11, height: 11 },
      { artwork: "materials-forklift-sb-full", width: 120, height: 70 },
      { artwork: "materials-forklift-sb-empty", width: 40, height: 30 },
      { symbol: "dock" as const, width: 200, height: 90 },
      { symbol: "dock" as const, shape: "rectangle", width: 10, height: 10 },
    ];
    expect(matchPlacedSize({ artwork: "materials-forklift-sb-full", symbol: "rectangle" }, pieces)).toEqual({ width: 120, height: 70 });
    expect(matchPlacedSize({ artwork: "materials-forklift-sb-full", symbol: "rectangle" }, [...pieces, { artwork: "materials-forklift-sb-full", width: 150, height: 80 }])).toEqual({ width: 150, height: 80 });
    expect(matchPlacedSize({ artwork: "materials-forklift-sb-empty", symbol: "rectangle" }, pieces)).toEqual({ width: 40, height: 30 });
    expect(matchPlacedSize({ symbol: "dock" }, pieces)).toEqual({ width: 200, height: 90 });
    expect(matchPlacedSize({ symbol: "supplier" }, pieces)).toBeNull();
    expect(matchPlacedSize({ artwork: "materials-forklift-sb-full", symbol: "rectangle" }, [{ artwork: "materials-forklift-sb-full", width: 0, height: 40 }])).toBeNull();
  });

  it("keeps that size on a newly stamped symbol", () => {
    const doc = emptyDocument();
    const first = placeSymbol(doc, null, "dock", { x: 40, y: 40 });
    const sized = { ...first.document, sizes: { [first.nodeId]: { width: 210, height: 96 } } };
    const second = placeSymbol(sized, null, "dock", { x: 300, y: 40 });
    const withSize = { ...second.document, sizes: { ...(second.document.sizes ?? {}), [second.nodeId]: { width: 210, height: 96 } } };
    const sheet = buildSheet(withSize);
    const boxes = sheet.nodes.filter((node) => node.symbol === "dock").map((node) => ({ width: node.width, height: node.height }));
    expect(boxes).toEqual([
      { width: 210, height: 96 },
      { width: 210, height: 96 },
    ]);
  });
});

describe("preview flows and another layout", () => {
  it("keeps a symbol that still belongs to a visible flow", () => {
    expect(everyFlowHidden(["f-lv", "f-sb"], { "f-lv": true })).toBe(false);
    expect(everyFlowHidden(["f-lv"], { "f-lv": true })).toBe(true);
    expect(everyFlowHidden([], { "f-lv": true })).toBe(false);
  });

  it("lays the same flows out again and can return to the first arrangement", () => {
    const doc = exampleDocument();
    const first = buildSheet(doc);
    const kit = first.nodes.find((node) => node.kind === "kitting")!;
    const again = regenerateLayout(doc);
    expect(again.layoutVariant).toBe(1);
    expect(again.generated).toBe(true);
    expect(again.positions).toEqual({});
    const moved = buildSheet(again).nodes.find((node) => node.id === kit.id)!;
    expect(moved.y).not.toBe(kit.y);
    const restored = buildSheet({ ...again, layoutVariant: 0 });
    expect(restored.nodes.find((node) => node.id === kit.id)!.y).toBe(kit.y);
    const wider = buildSheet(regenerateLayout(regenerateLayout(again)));
    const line = wider.nodes.find((node) => node.kind === "line")!;
    const baseLine = first.nodes.find((node) => node.kind === "line")!;
    expect(line.x).toBeGreaterThan(baseLine.x);
    const docksRight = buildSheet({ ...doc, layoutVariant: 5 });
    const dock = docksRight.nodes.find((node) => node.kind === "emptiesDock")!;
    const store = docksRight.nodes.find((node) => node.kind === "empties" && docksRight.edges.some((edge) => edge.from === node.id && edge.to === dock.id));
    expect(store).toBeTruthy();
    expect(dock.x).toBeGreaterThan(store!.x);
    const kept = parseMifaDocument({ ...again, layoutVariant: 4, generated: true });
    expect(kept?.layoutVariant).toBe(4);
    expect(kept?.generated).toBe(true);
  });
});

describe("traced symbols stay inside their own pixel box", () => {
  it("moves spreadsheet coordinates into the symbol size", () => {
    expect(placeArtPath("M 100000 100000 L 1400000 400000 Z", { x: 0, y: 0, width: 1500000, height: 500000 }, 40, 16)).toBe("M 2.67 3.2 L 37.33 12.8 Z");
    expect(placeArtPath("m 10 20 l 30 0", { x: 0, y: 0, width: 100, height: 100 }, 50, 50)).toBe("m 5 10 l 15 0");
  });

  it("keeps a forklift drawing inside the box it is painted in", () => {
    const art = ART_BY_ID["materials-forklift-sb-full"];
    const bounds = artBounds(art);
    const width = 80;
    const height = 40;
    for (const path of art.paths) {
      const placed = placeArtPath(path.d, bounds, width, height);
      const nums = placed.match(/-?\d+(?:\.\d+)?/g)?.map(Number) ?? [];
      expect(Math.max(...nums)).toBeLessThanOrEqual(Math.max(width, height) + 0.01);
      expect(Math.min(...nums)).toBeGreaterThanOrEqual(-0.01);
    }
  });
});
