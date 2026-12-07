import { createId, parseMifaDocument, type MifaDocument } from "./document";

export const ARCHIVE_KEY = "mifa.archive.v1";

export type MifaVersion = {
  id: string;
  savedAt: string;
  name: string;
  document: MifaDocument;
};

export type MifaEntry = {
  id: string;
  document: MifaDocument;
  versions: MifaVersion[];
};

export type MifaFolder = {
  id: string;
  name: string;
  mifas: MifaEntry[];
  folders?: MifaFolder[];
};

export type Archive = {
  folders: MifaFolder[];
  openFolderId: string;
  openMifaId: string;
};

export function createArchive(document: MifaDocument, folderName = "Factory"): Archive {
  const folderId = createId("folder");
  const mifaId = createId("mifa");
  return {
    folders: [{ id: folderId, name: folderName, mifas: [{ id: mifaId, document: copyDocument(document), versions: [] }], folders: [] }],
    openFolderId: folderId,
    openMifaId: mifaId,
  };
}

export function parseArchive(value: unknown): Archive | null {
  if (!value || typeof value !== "object") return null;
  const raw = value as Partial<Archive>;
  if (!Array.isArray(raw.folders) || typeof raw.openFolderId !== "string" || typeof raw.openMifaId !== "string") return null;
  const folders = readFolders(raw.folders);
  if (!folders.some((folder) => folder.mifas.length)) return null;
  return settle({ folders, openFolderId: raw.openFolderId, openMifaId: raw.openMifaId });
}

export function openDocument(archive: Archive): MifaDocument {
  return copyDocument(requireOpen(settle(archive)).mifa.document);
}

export function remember(archive: Archive, document: MifaDocument): Archive {
  const current = settle(archive);
  const open = requireOpen(current);
  return mapMifa(current, open.folder.id, open.mifa.id, (mifa) => ({ ...mifa, document: copyDocument(document) }));
}

export function saveVersion(archive: Archive, document: MifaDocument): Archive {
  const current = remember(archive, document);
  const open = requireOpen(current);
  const snapshot = copyDocument(document);
  const newest = open.mifa.versions[0];
  if (newest && sameDocument(newest.document, snapshot)) return current;
  const version: MifaVersion = { id: createId("ver"), savedAt: new Date().toISOString(), name: document.project.name, document: snapshot };
  return mapMifa(current, open.folder.id, open.mifa.id, (mifa) => ({ ...mifa, versions: [version, ...mifa.versions] }));
}

export function restoreVersion(archive: Archive, versionId: string): Archive | null {
  const open = requireOpen(settle(archive));
  const version = open.mifa.versions.find((item) => item.id === versionId);
  if (!version) return null;
  const backedUp = saveVersion(archive, open.mifa.document);
  return remember(backedUp, version.document);
}

export function addFolder(archive: Archive, name: string): Archive {
  const current = settle(archive);
  const folder: MifaFolder = { id: createId("folder"), name: name.trim() || "Folder", mifas: [], folders: [] };
  return { ...current, folders: [...current.folders, folder] };
}

export function renameFolder(archive: Archive, folderId: string, name: string): Archive {
  const trimmed = name.trim();
  if (!trimmed || !findArchiveFolder(archive, folderId)) return archive;
  return { ...archive, folders: mapFolders(archive.folders, (folder) => (folder.id === folderId ? { ...folder, name: trimmed } : folder)) };
}

export function removeFolder(archive: Archive, folderId: string): Archive {
  const all = collectFolders(archive.folders);
  if (all.length <= 1) return archive;
  const target = findArchiveFolder(archive, folderId);
  if (!target) return archive;
  if (countMifas(archive.folders) - countMifas([target]) < 1) return archive;
  const detached = detachFolder(archive.folders, folderId);
  if (!detached) return archive;
  const next = { ...archive, folders: detached.folders };
  const open = findOpen(next);
  if (!open) return archive;
  return { ...next, openFolderId: open.folder.id, openMifaId: open.mifa.id };
}

export function moveFolder(archive: Archive, folderId: string, targetId: string | null): Archive {
  if (folderId === targetId) return archive;
  const place = parentFolder(archive.folders, folderId);
  if (!place) return archive;
  if ((place.parent?.id ?? null) === targetId) return archive;
  const moving = place.folder;
  if (targetId && (folderContains(moving, targetId) || !findArchiveFolder(archive, targetId))) return archive;
  const detached = detachFolder(archive.folders, folderId);
  if (!detached) return archive;
  const folders = targetId ? insertFolder(detached.folders, targetId, detached.folder) : [...detached.folders, detached.folder];
  return { ...archive, folders };
}

export function addMifa(archive: Archive, folderId: string, document: MifaDocument): Archive {
  if (!findArchiveFolder(archive, folderId)) return archive;
  const mifa: MifaEntry = { id: createId("mifa"), document: copyDocument(document), versions: [] };
  return {
    ...archive,
    openFolderId: folderId,
    openMifaId: mifa.id,
    folders: mapFolders(archive.folders, (folder) => (folder.id === folderId ? { ...folder, mifas: [...folder.mifas, mifa] } : folder)),
  };
}

export function renameMifa(archive: Archive, folderId: string, mifaId: string, name: string): Archive {
  return mapMifa(archive, folderId, mifaId, (mifa) => ({ ...mifa, document: { ...mifa.document, project: { ...mifa.document.project, name } } }));
}

export function moveMifa(archive: Archive, mifaId: string, folderId: string): Archive {
  const from = folderHolding(archive.folders, mifaId);
  const entry = from?.mifas.find((mifa) => mifa.id === mifaId);
  if (!from || !entry || from.id === folderId || !findArchiveFolder(archive, folderId)) return archive;
  return {
    ...archive,
    openFolderId: archive.openMifaId === mifaId ? folderId : archive.openFolderId,
    folders: mapFolders(archive.folders, (folder) => {
      if (folder.id === from.id) return { ...folder, mifas: folder.mifas.filter((mifa) => mifa.id !== mifaId) };
      if (folder.id === folderId) return { ...folder, mifas: [...folder.mifas, entry] };
      return folder;
    }),
  };
}

export function removeMifa(archive: Archive, folderId: string, mifaId: string): Archive {
  if (countMifas(archive.folders) <= 1) return archive;
  const next = {
    ...archive,
    folders: mapFolders(archive.folders, (folder) => (folder.id === folderId ? { ...folder, mifas: folder.mifas.filter((mifa) => mifa.id !== mifaId) } : folder)),
  };
  const open = findOpen(next);
  if (!open) return archive;
  return { ...next, openFolderId: open.folder.id, openMifaId: open.mifa.id };
}

function settle(archive: Archive): Archive {
  const open = findOpen(archive);
  if (!open) return archive;
  if (open.folder.id === archive.openFolderId && open.mifa.id === archive.openMifaId) return archive;
  return { ...archive, openFolderId: open.folder.id, openMifaId: open.mifa.id };
}

function findOpen(archive: Archive) {
  const folder = findArchiveFolder(archive, archive.openFolderId);
  const mifa = folder?.mifas.find((item) => item.id === archive.openMifaId);
  if (folder && mifa) return { folder, mifa };
  let found: { folder: MifaFolder; mifa: MifaEntry } | null = null;
  visitFolders(archive.folders, (candidate) => {
    if (!found && candidate.mifas[0]) found = { folder: candidate, mifa: candidate.mifas[0] };
  });
  return found;
}

function requireOpen(archive: Archive) {
  const open = findOpen(archive);
  if (!open) throw new Error("Archive has no MIFA");
  return open;
}

function mapMifa(archive: Archive, folderId: string, mifaId: string, change: (mifa: MifaEntry) => MifaEntry): Archive {
  return {
    ...archive,
    folders: mapFolders(archive.folders, (folder) => (folder.id === folderId ? { ...folder, mifas: folder.mifas.map((mifa) => (mifa.id === mifaId ? change(mifa) : mifa)) } : folder)),
  };
}

export function visitFolders(folders: MifaFolder[], visit: (folder: MifaFolder) => void) {
  for (const folder of folders) {
    visit(folder);
    visitFolders(folder.folders ?? [], visit);
  }
}

export function mapFolders(folders: MifaFolder[], change: (folder: MifaFolder) => MifaFolder): MifaFolder[] {
  return folders.map((folder) => change({ ...folder, folders: mapFolders(folder.folders ?? [], change) }));
}

export function folderTrail(folders: MifaFolder[], id: string): MifaFolder[] {
  const path: MifaFolder[] = [];
  const walk = (items: MifaFolder[]): boolean => {
    for (const folder of items) {
      path.push(folder);
      if (folder.id === id || walk(folder.folders ?? [])) return true;
      path.pop();
    }
    return false;
  };
  walk(folders);
  return path;
}

export function findArchiveFolder(archive: Archive, folderId: string): MifaFolder | null {
  let found: MifaFolder | null = null;
  visitFolders(archive.folders, (folder) => {
    if (!found && folder.id === folderId) found = folder;
  });
  return found;
}

function readFolders(value: unknown): MifaFolder[] {
  if (!Array.isArray(value)) return [];
  return value.flatMap((folder) => {
    if (!folder || typeof folder !== "object") return [];
    const item = folder as Partial<MifaFolder>;
    if (typeof item.id !== "string" || typeof item.name !== "string" || !Array.isArray(item.mifas)) return [];
    const mifas = item.mifas.flatMap((mifa) => {
      if (!mifa || typeof mifa !== "object") return [];
      const entry = mifa as Partial<MifaEntry>;
      const document = parseMifaDocument(entry.document);
      if (typeof entry.id !== "string" || !document) return [];
      const versions = (entry.versions ?? []).flatMap((version) => {
        if (!version || typeof version !== "object") return [];
        const saved = version as Partial<MifaVersion>;
        const snapshot = parseMifaDocument(saved.document);
        if (typeof saved.id !== "string" || typeof saved.savedAt !== "string" || typeof saved.name !== "string" || !snapshot) return [];
        return [{ id: saved.id, savedAt: saved.savedAt, name: saved.name, document: snapshot }];
      });
      return [{ id: entry.id, document, versions }];
    });
    return [{ id: item.id, name: item.name, mifas, folders: readFolders(item.folders) }];
  });
}

function collectFolders(folders: MifaFolder[]): MifaFolder[] {
  return folders.flatMap((folder) => [folder, ...collectFolders(folder.folders ?? [])]);
}

function countMifas(folders: MifaFolder[]): number {
  return folders.reduce((sum, folder) => sum + folder.mifas.length + countMifas(folder.folders ?? []), 0);
}

function folderContains(folder: MifaFolder, id: string): boolean {
  return (folder.folders ?? []).some((child) => child.id === id || folderContains(child, id));
}

function folderHolding(folders: MifaFolder[], mifaId: string): MifaFolder | null {
  let found: MifaFolder | null = null;
  visitFolders(folders, (folder) => {
    if (!found && folder.mifas.some((mifa) => mifa.id === mifaId)) found = folder;
  });
  return found;
}

function parentFolder(folders: MifaFolder[], id: string, parent: MifaFolder | null = null): { parent: MifaFolder | null; folder: MifaFolder } | null {
  for (const folder of folders) {
    if (folder.id === id) return { parent, folder };
    const nested = parentFolder(folder.folders ?? [], id, folder);
    if (nested) return nested;
  }
  return null;
}

function detachFolder(folders: MifaFolder[], id: string): { folders: MifaFolder[]; folder: MifaFolder } | null {
  const index = folders.findIndex((folder) => folder.id === id);
  if (index >= 0) return { folder: folders[index], folders: folders.filter((folder) => folder.id !== id) };
  for (let i = 0; i < folders.length; i += 1) {
    const nested = detachFolder(folders[i].folders ?? [], id);
    if (!nested) continue;
    const next = folders.slice();
    next[i] = { ...folders[i], folders: nested.folders };
    return { folder: nested.folder, folders: next };
  }
  return null;
}

function insertFolder(folders: MifaFolder[], targetId: string, child: MifaFolder): MifaFolder[] {
  return folders.map((folder) => {
    if (folder.id === targetId) return { ...folder, folders: [...(folder.folders ?? []), child] };
    return { ...folder, folders: insertFolder(folder.folders ?? [], targetId, child) };
  });
}

function copyDocument(document: MifaDocument): MifaDocument {
  return JSON.parse(JSON.stringify(document)) as MifaDocument;
}

function sameDocument(left: MifaDocument, right: MifaDocument) {
  return JSON.stringify(left) === JSON.stringify(right);
}
