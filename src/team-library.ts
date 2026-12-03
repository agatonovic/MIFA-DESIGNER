import { parseArchive, type Archive } from "./archive";

/** The team build reads and writes one library on the server. The public site keeps each browser's own copy. */
export const TEAM = import.meta.env.VITE_TEAM === "1";

export type TeamLibrary = { revision: number; archive: Archive };

export async function loadTeamLibrary(): Promise<TeamLibrary | null> {
  const response = await fetch(libraryUrl(), { cache: "no-store" });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(String(response.status));
  return readTeamLibrary(await response.json());
}

export async function saveTeamLibrary(revision: number, archive: Archive): Promise<{ ok: true; revision: number } | { ok: false; library: TeamLibrary }> {
  const response = await fetch(libraryUrl(), {
    method: "PUT",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ revision, archive }),
  });
  const body = await response.json();
  if (response.status === 409) {
    const library = readTeamLibrary(body);
    if (!library) throw new Error("library");
    return { ok: false, library };
  }
  if (!response.ok) throw new Error(String(response.status));
  const saved = readTeamLibrary(body);
  if (!saved) throw new Error("library");
  return { ok: true, revision: saved.revision };
}

function libraryUrl() {
  return new URL("api/library", document.baseURI).href;
}

function readTeamLibrary(value: unknown): TeamLibrary | null {
  if (!value || typeof value !== "object") return null;
  const body = value as { revision?: unknown; archive?: unknown };
  if (typeof body.revision !== "number") return null;
  const archive = parseArchive(body.archive);
  if (!archive) return null;
  return { revision: body.revision, archive };
}
