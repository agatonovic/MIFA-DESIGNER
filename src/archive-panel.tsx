import { useEffect, useLayoutEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { createPortal } from "react-dom";
import { ChevronDown, ChevronRight, Folder, Pencil, Plus, Trash2, Workflow } from "lucide-react";
import { folderTrail, type Archive, type MifaFolder } from "./archive";
import { Button, Tip } from "./ui";

export function ArchivePanel({
  archive,
  browseFolderId,
  onBrowse,
  onOpen,
  onAddFolder,
  onRenameFolder,
  onRemoveFolder,
  onAddMifa,
  onMoveMifa,
  onMoveFolder,
  onRemoveMifa,
  reveal,
}: {
  archive: Archive;
  browseFolderId: string;
  onBrowse: (folderId: string) => void;
  onOpen: (folderId: string, mifaId: string) => void;
  onAddFolder: (name: string) => void;
  onRenameFolder: (folderId: string, name: string) => void;
  onRemoveFolder: (folderId: string) => void;
  onAddMifa: (folderId: string, name: string) => void;
  onMoveMifa: (mifaId: string, folderId: string) => void;
  onMoveFolder: (folderId: string, targetId: string | null) => void;
  onRemoveMifa: (folderId: string, mifaId: string) => void;
  reveal: number;
}) {
  const [draft, setDraft] = useState<CreateDraft | null>(null);
  const [draftName, setDraftName] = useState("");
  const [renaming, setRenaming] = useState<string | null>(null);
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});
  const [pending, setPending] = useState<PendingDelete | null>(null);
  const [creating, setCreating] = useState(false);
  const [overFolder, setOverFolder] = useState<string | null>(null);
  const [carry, setCarry] = useState<CarriedItem | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const ghostRef = useRef<HTMLDivElement>(null);
  const point = useRef({ x: 0, y: 0 });
  const suppressClick = useRef(false);
  const stopDrag = useRef<(() => void) | null>(null);
  const mifaCount = countSheets(archive.folders);
  const open = (id: string) => (id in collapsed ? !collapsed[id] : id === archive.openFolderId || id === browseFolderId);

  useEffect(() => {
    if (!pending && !creating && !draft) return;
    const close = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setPending(null);
      setCreating(false);
      setDraft(null);
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [pending, creating, draft]);

  useEffect(() => {
    if (!creating) return;
    const close = (event: PointerEvent) => {
      const target = event.target;
      if (target instanceof Node && menuRef.current?.contains(target)) return;
      setCreating(false);
    };
    window.addEventListener("pointerdown", close);
    return () => window.removeEventListener("pointerdown", close);
  }, [creating]);

  useEffect(() => () => stopDrag.current?.(), []);

  useEffect(() => {
    if (!reveal) return;
    const ids = folderTrail(archive.folders, browseFolderId).map((folder) => folder.id);
    setCollapsed((current) => {
      const next = { ...current };
      for (const id of ids) next[id] = false;
      return next;
    });
    const folderId = browseFolderId;
    const frame = window.requestAnimationFrame(() => {
      listRef.current?.querySelector(`[data-folder="${CSS.escape(folderId)}"]`)?.scrollIntoView({ block: "nearest" });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [reveal]);

  function placeGhost(x: number, y: number) {
    point.current = { x, y };
    const node = ghostRef.current;
    if (node) node.style.transform = `translate3d(${x}px, ${y}px, 0) scale(1.03)`;
  }

  function folderAt(x: number, y: number) {
    for (const node of document.elementsFromPoint(x, y)) {
      if (!(node instanceof HTMLElement)) continue;
      if (node.closest("[data-drop-root]")) return "root";
      const zone = node.closest("[data-folder]");
      if (zone instanceof HTMLElement && zone.dataset.folder) return zone.dataset.folder;
    }
    return null;
  }

  useLayoutEffect(() => {
    const node = ghostRef.current;
    if (!node || !carry) return;
    node.style.transform = `translate3d(${point.current.x}px, ${point.current.y}px, 0) scale(1.03)`;
  }, [carry, overFolder]);

  function insideList(x: number, y: number) {
    const list = listRef.current;
    if (!list) return false;
    const frame = list.getBoundingClientRect();
    return x >= frame.left && x <= frame.right && y >= frame.top && y <= frame.bottom;
  }

  function beginDrag(event: ReactPointerEvent<HTMLButtonElement>, item: DragItem) {
    if (event.button !== 0) return;
    const originX = event.clientX;
    const originY = event.clientY;
    const box = event.currentTarget.getBoundingClientRect();
    let active = false;
    let expandTimer = 0;
    let hovered = "";
    const moveGhost = (x: number, y: number) => {
      placeGhost(x + 16, y - 36);
      const list = listRef.current;
      if (list) {
        const frame = list.getBoundingClientRect();
        if (y > frame.bottom - 28) list.scrollTop += 10;
        else if (y < frame.top + 28) list.scrollTop -= 10;
      }
    };
    const aim = (x: number, y: number) => {
      const target = folderAt(x, y);
      let next: string | null = null;
      if (item.kind === "mifa") next = target && target !== "root" && target !== item.folderId ? target : null;
      else if (target === "root" && !item.blocked.includes("root")) next = "root";
      else if (target && target !== "root" && !item.blocked.includes(target)) next = target;
      else if (!target && insideList(x, y) && !item.blocked.includes("root")) next = "root";
      setOverFolder((current) => (current === next ? current : next));
      const waiting = next ?? "";
      if (waiting === hovered) return;
      hovered = waiting;
      window.clearTimeout(expandTimer);
      if (!next || next === "root") return;
      expandTimer = window.setTimeout(() => setCollapsed((current) => ({ ...current, [next]: false })), 420);
    };
    const finish = (x: number, y: number, cancel: boolean) => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("keydown", key);
      window.clearTimeout(expandTimer);
      stopDrag.current = null;
      document.documentElement.style.cursor = "";
      if (!active) return;
      suppressClick.current = true;
      window.setTimeout(() => {
        suppressClick.current = false;
      }, 0);
      const target = cancel ? null : folderAt(x, y);
      setCarry(null);
      setOverFolder(null);
      if (cancel) return;
      if (item.kind === "mifa") {
        if (target && target !== "root" && target !== item.folderId) {
          setCollapsed((current) => ({ ...current, [target]: false }));
          onMoveMifa(item.mifaId, target);
        }
        return;
      }
      if (target && target !== "root" && !item.blocked.includes(target)) {
        setCollapsed((current) => ({ ...current, [target]: false }));
        onMoveFolder(item.folderId, target);
      } else if ((target === "root" || (!target && insideList(x, y))) && !item.blocked.includes("root")) onMoveFolder(item.folderId, null);
    };
    const move = (moveEvent: PointerEvent) => {
      const dx = moveEvent.clientX - originX;
      const dy = moveEvent.clientY - originY;
      if (!active) {
        if (dx * dx + dy * dy < 16) return;
        active = true;
        document.documentElement.style.cursor = "grabbing";
        setCarry({ ...item, width: Math.min(176, Math.max(128, box.width)) });
      }
      moveGhost(moveEvent.clientX, moveEvent.clientY);
      aim(moveEvent.clientX, moveEvent.clientY);
    };
    const up = (upEvent: PointerEvent) => finish(upEvent.clientX, upEvent.clientY, false);
    const key = (keyEvent: KeyboardEvent) => {
      if (keyEvent.key === "Escape") finish(0, 0, true);
    };
    stopDrag.current = () => finish(0, 0, true);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("keydown", key);
  }

  function openDraft(next: CreateDraft) {
    setCreating(false);
    setDraftName("");
    setDraft(next);
  }

  function confirmCreate() {
    if (!draft) return;
    const name = draftName.trim();
    if (!name) return;
    if (draft.kind === "folder") onAddFolder(name);
    else {
      setCollapsed((current) => ({ ...current, [draft.folderId]: false }));
      onAddMifa(draft.folderId, name);
    }
    setDraft(null);
    setDraftName("");
  }

  function confirmDelete() {
    if (!pending) return;
    if (pending.kind === "folder") onRemoveFolder(pending.folderId);
    else if (pending.mifaId) onRemoveMifa(pending.folderId, pending.mifaId);
    setPending(null);
  }


  function renderFolder(folder: MifaFolder) {
    const expanded = open(folder.id);
    const asking = pending?.kind === "folder" && pending.folderId === folder.id;
    const dropHere = overFolder === folder.id;
    const carriedFolder = carry?.kind === "folder" && carry.folderId === folder.id;
    const row = carriedFolder
      ? "group flex items-center border border-dashed border-[#8ab4f8] bg-[#f8fbff] pr-1 opacity-45"
      : dropHere
        ? "group flex items-center pr-1"
        : folder.id === browseFolderId
          ? "group flex items-center bg-[#f4f6f8] pr-1"
          : "group flex items-center pr-1 hover:bg-[#f4f6f8]";
    return (
      <div key={folder.id} data-folder={folder.id} className={dropHere ? "rounded-md bg-[#e8f0fe] ring-1 ring-[#1b4f9c] transition-colors duration-150" : "transition-colors duration-150"}>
        <div className={row}>
          <button
            type="button"
            aria-label={expanded ? `Collapse ${folder.name}` : `Expand ${folder.name}`}
            className="flex size-6 shrink-0 items-center justify-center text-[#5f6368]"
            onClick={() => setCollapsed((current) => ({ ...current, [folder.id]: expanded }))}
          >
            {expanded ? <ChevronDown className="size-3.5" /> : <ChevronRight className="size-3.5" />}
          </button>
          <Folder className="mr-1.5 size-3.5 shrink-0 text-[#5f6368]" />
          {renaming === folder.id ? (
            <input
              aria-label="Folder name"
              autoFocus
              defaultValue={folder.name}
              onBlur={(event) => {
                onRenameFolder(folder.id, event.target.value);
                setRenaming(null);
              }}
              onKeyDown={(event) => {
                if (event.key === "Enter") event.currentTarget.blur();
                if (event.key === "Escape") setRenaming(null);
              }}
              className="h-6 min-w-0 flex-1 rounded border border-[#d0d7de] px-1 text-[13px]"
            />
          ) : (
            <div className="flex min-w-0 flex-1 items-center">
              <Tip label={folder.name}>
                <button
                  type="button"
                  className="min-w-0 cursor-grab touch-none truncate py-1 text-left text-[13px] font-medium select-none"
                  onClick={() => {
                    if (suppressClick.current) {
                      suppressClick.current = false;
                      return;
                    }
                    onBrowse(folder.id);
                    setCollapsed((current) => ({ ...current, [folder.id]: false }));
                  }}
                  onPointerDown={(event) => beginDrag(event, { kind: "folder", folderId: folder.id, name: folder.name, blocked: blockedTargets(archive.folders, folder) })}
                >
                  {folder.name}
                </button>
              </Tip>
            </div>
          )}
          <button
            type="button"
            aria-label={`Rename ${folder.name}`}
            title="Rename"
            className="flex size-6 shrink-0 items-center justify-center rounded text-[#9aa0a6] opacity-0 group-hover:opacity-100 focus-visible:opacity-100 hover:text-[#202124]"
            onClick={() => setRenaming(folder.id)}
          >
            <Pencil className="size-3.5" />
          </button>
          <button
            type="button"
            aria-label={`Delete folder ${folder.name}`}
            title="Delete folder"
            disabled={!canRemoveFolder(archive, folder.id)}
            className={asking ? "flex size-6 shrink-0 items-center justify-center rounded text-[#c5221f]" : "flex size-6 shrink-0 items-center justify-center rounded text-[#9aa0a6] opacity-0 group-hover:opacity-100 focus-visible:opacity-100 hover:text-[#202124] disabled:pointer-events-none"}
            onClick={() => setPending({ kind: "folder", folderId: folder.id, name: folder.name })}
          >
            <Trash2 className="size-3.5" />
          </button>
        </div>
        {expanded ? (
          <div className="ml-[11px] border-l border-[#b7bec8]">
            {(folder.folders ?? []).map((child) => renderFolder(child))}
            {folder.mifas.map((mifa) => {
              const editing = mifa.id === archive.openMifaId;
              const label = mifa.document.project.name || "Untitled MIFA";
              const askingMifa = pending?.kind === "mifa" && pending.mifaId === mifa.id;
              const carried = carry?.kind === "mifa" && carry.mifaId === mifa.id;
              return (
                <div key={mifa.id}>
                  <div className={carried ? "group flex items-center border border-dashed border-[#8ab4f8] bg-[#f8fbff] pr-1 pl-2 opacity-45" : editing ? "group flex items-center bg-[#e8f0fe] pr-1 pl-2" : "group flex items-center pr-1 pl-2 hover:bg-[#f4f6f8]"}>
                    <Tip label={label}>
                      <button
                        type="button"
                        className={editing ? "flex min-w-0 flex-1 cursor-grab touch-none items-center gap-1.5 py-1 text-left text-[13px] text-[#174ea6] select-none" : "flex min-w-0 flex-1 cursor-grab touch-none items-center gap-1.5 py-1 text-left text-[13px] text-[#202124] select-none"}
                        onClick={() => {
                          if (suppressClick.current) {
                            suppressClick.current = false;
                            return;
                          }
                          onOpen(folder.id, mifa.id);
                        }}
                        onPointerDown={(event) => beginDrag(event, { kind: "mifa", mifaId: mifa.id, folderId: folder.id, name: label })}
                      >
                        <Workflow className={editing ? "size-3.5 shrink-0 text-[#174ea6]" : "size-3.5 shrink-0 text-[#9aa0a6]"} />
                        <span className="truncate">{label}</span>
                      </button>
                    </Tip>
                    <button
                      type="button"
                      aria-label={`Delete ${label}`}
                      title="Delete MIFA"
                      disabled={mifaCount <= 1}
                      className={askingMifa ? "flex size-6 shrink-0 items-center justify-center rounded text-[#c5221f]" : "flex size-6 shrink-0 items-center justify-center rounded text-[#9aa0a6] opacity-0 group-hover:opacity-100 focus-visible:opacity-100 hover:text-[#202124] disabled:pointer-events-none"}
                      onClick={() => setPending({ kind: "mifa", folderId: folder.id, mifaId: mifa.id, name: label })}
                    >
                      <Trash2 className="size-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : null}
      </div>
    );
  }

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="relative flex h-9 shrink-0 items-center border-b border-[#d0d7de] px-2">
        <span className="text-[11px] font-semibold tracking-wide text-[#5f6368] uppercase">MIFA's</span>
        <div ref={menuRef} className="relative ml-auto">
          <button
            type="button"
            aria-label="New"
            aria-expanded={creating}
            className="inline-flex h-6 items-center gap-1 rounded-md bg-[#1b4f9c] px-2 text-[12px] font-medium text-white hover:bg-[#163e7a]"
            onClick={() => setCreating((open) => !open)}
          >
            <Plus className="size-3.5" />
            New
          </button>
          {creating ? (
            <div className="absolute top-7 right-0 z-20 w-40 rounded-lg border border-[#d0d7de] bg-white py-1 shadow-lg">
              <button
                type="button"
                className="flex w-full items-center gap-2 px-3 py-1.5 text-left text-[12px] text-[#202124] hover:bg-[#f4f6f8]"
                onClick={() => openDraft({ kind: "folder" })}
              >
                <Folder className="size-3.5 text-[#5f6368]" />
                New folder
              </button>
              <button type="button" className="flex w-full items-center gap-2 px-3 py-1.5 text-left text-[12px] text-[#202124] hover:bg-[#f4f6f8]" onClick={() => openDraft({ kind: "mifa", folderId: browseFolderId })}>
                <Workflow className="size-3.5 text-[#5f6368]" />
                New MIFA
              </button>
            </div>
          ) : null}
        </div>
      </div>
      <div ref={listRef} className="min-h-0 flex-1 overflow-auto py-1">
        {carry?.kind === "folder" && !carry.blocked.includes("root") ? (
          <div data-drop-root="" className={overFolder === "root" ? "mx-1 mb-1 rounded-md bg-[#e8f0fe] px-2 py-1 text-[12px] text-[#174ea6] ring-1 ring-[#1b4f9c]" : "mx-1 mb-1 rounded-md px-2 py-1 text-[12px] text-[#5f6368]"}>
            Move to the top
          </div>
        ) : null}
        {archive.folders.map((folder) => renderFolder(folder))}
      </div>
      {carry
        ? createPortal(
            <div ref={ghostRef} className="pointer-events-none fixed top-0 left-0 z-[80] rounded-md border border-[#8ab4f8] bg-white px-2 py-1 shadow-[0_10px_24px_rgba(32,33,36,0.2)]" style={{ width: carry.width }}>
              <p className="truncate text-[13px] font-medium text-[#174ea6]">{carry.name}</p>
              <p className="truncate text-[10px] text-[#5f6368]">{overFolder === "root" ? "Move to the top" : overFolder ? `Move into ${nameOfFolder(archive.folders, overFolder) ?? "folder"}` : "Drag onto a folder"}</p>
            </div>,
            document.body,
          )
        : null}
      {draft
        ? createPortal(
            <div className="fixed inset-0 z-[90] flex items-center justify-center bg-[#202124]/25 p-6" onPointerDown={() => setDraft(null)}>
              <form
                role="dialog"
                aria-modal="true"
                aria-labelledby="create-library-title"
                className="w-full max-w-sm rounded-lg border border-[#d0d7de] bg-white p-4 shadow-lg"
                onPointerDown={(event) => event.stopPropagation()}
                onSubmit={(event) => {
                  event.preventDefault();
                  confirmCreate();
                }}
              >
                <p id="create-library-title" className="text-sm text-[#202124]">{draft.kind === "folder" ? "New folder" : "New MIFA"}</p>
                {draft.kind === "mifa" ? (
                  <label className="mt-3 block text-[13px] text-[#5f6368]">
                    Folder
                    <select
                      aria-label="Folder"
                      value={draft.folderId}
                      onChange={(event) => setDraft({ kind: "mifa", folderId: event.target.value })}
                      className="mt-1 h-8 w-full rounded-md border border-[#d0d7de] bg-white px-2 text-[13px] text-[#202124]"
                    >
                      {folderChoices(archive.folders).map((folder) => (
                        <option key={folder.id} value={folder.id}>{`${"\u00a0\u00a0".repeat(folder.depth)}${folder.name}`}</option>
                      ))}
                    </select>
                  </label>
                ) : null}
                <label className="mt-3 block text-[13px] text-[#5f6368]">
                  Name
                  <input
                    aria-label={draft.kind === "folder" ? "Folder name" : "MIFA name"}
                    autoFocus
                    value={draftName}
                    placeholder={draft.kind === "folder" ? "Folder name" : "MIFA name"}
                    onChange={(event) => setDraftName(event.target.value)}
                    className="mt-1 h-8 w-full rounded-md border border-[#d0d7de] px-2 text-[13px] text-[#202124] outline-none focus:border-[#1b4f9c]"
                  />
                </label>
                <div className="mt-4 flex justify-end gap-2">
                  <Button variant="outline" type="button" onClick={() => setDraft(null)}>Cancel</Button>
                  <Button type="submit" className="border-transparent bg-[#1b4f9c] text-white hover:bg-[#163e7a]" disabled={!draftName.trim()}>Create</Button>
                </div>
              </form>
            </div>,
            document.body,
          )
        : null}
      {pending
        ? createPortal(
            <div className="fixed inset-0 z-[90] flex items-center justify-center bg-[#202124]/25 p-6" onPointerDown={() => setPending(null)}>
              <div role="dialog" aria-modal="true" aria-labelledby="delete-library-title" className="w-full max-w-sm rounded-lg border border-[#d0d7de] bg-white p-4 shadow-lg" onPointerDown={(event) => event.stopPropagation()}>
                <p id="delete-library-title" className="text-sm text-[#202124]">Delete {pending.name}?</p>
                <p className="mt-1 text-[13px] text-[#5f6368]">{pending.kind === "folder" ? "This removes the folder and everything inside it." : "This removes the sheet from the library."}</p>
                <div className="mt-4 flex justify-end gap-2">
                  <Button variant="outline" onClick={() => setPending(null)}>Cancel</Button>
                  <Button variant="destructive" onClick={confirmDelete}>Delete</Button>
                </div>
              </div>
            </div>,
            document.body,
          )
        : null}
    </div>
  );
}

type DragItem = { kind: "mifa"; mifaId: string; folderId: string; name: string } | { kind: "folder"; folderId: string; name: string; blocked: string[] };
type CarriedItem = DragItem & { width: number };

type PendingDelete = { kind: "folder" | "mifa"; folderId: string; mifaId?: string; name: string };
type CreateDraft = { kind: "folder" } | { kind: "mifa"; folderId: string };

function folderChoices(folders: MifaFolder[], depth = 0): { id: string; name: string; depth: number }[] {
  return folders.flatMap((folder) => [{ id: folder.id, name: folder.name, depth }, ...folderChoices(folder.folders ?? [], depth + 1)]);
}

function countSheets(folders: MifaFolder[]): number {
  return folders.reduce((sum, folder) => sum + folder.mifas.length + countSheets(folder.folders ?? []), 0);
}

function canRemoveFolder(archive: Archive, folderId: string) {
  const all = flattenFolders(archive.folders);
  if (all.length <= 1) return false;
  const folder = all.find((item) => item.id === folderId);
  if (!folder) return false;
  return countSheets(archive.folders) - countSheets([folder]) >= 1;
}

function flattenFolders(folders: MifaFolder[]): MifaFolder[] {
  return folders.flatMap((folder) => [folder, ...flattenFolders(folder.folders ?? [])]);
}

function blockedTargets(folders: MifaFolder[], folder: MifaFolder) {
  const blocked = [folder.id, ...flattenFolders(folder.folders ?? []).map((item) => item.id)];
  const parent = parentOf(folders, folder.id);
  if (parent) blocked.push(parent);
  else blocked.push("root");
  return blocked;
}

function parentOf(folders: MifaFolder[], id: string, parent: string | null = null): string | null | undefined {
  for (const folder of folders) {
    if (folder.id === id) return parent;
    const found = parentOf(folder.folders ?? [], id, folder.id);
    if (found !== undefined) return found;
  }
  return undefined;
}

function nameOfFolder(folders: MifaFolder[], id: string): string | null {
  return flattenFolders(folders).find((folder) => folder.id === id)?.name ?? null;
}

