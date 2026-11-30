import { parseMifaDocument, type MifaDocument } from "./document";

export type ShareMode = "preview" | "edit";

export type SharedSheet = { mode: ShareMode; doc: MifaDocument };

/** Past this length, some chats stop treating the text as one link. */
export const CHAT_LINK_LIMIT = 2000;

/** A share link is `#mifa.` plus the sheet, deflated and written in url-safe base64. */
export async function shareLink(doc: MifaDocument, mode: ShareMode, page: string) {
  const packed = await deflateJson({ mode, doc });
  return `${page}#mifa.${packed}`;
}

export async function readShareHash(hash: string): Promise<SharedSheet | null> {
  if (hash.startsWith("#mifa=")) return readLegacyShare(hash.slice("#mifa=".length));
  if (!hash.startsWith("#mifa.")) return null;
  try {
    const json = await inflateJson(hash.slice("#mifa.".length));
    return readShareValue(json);
  } catch {
    return null;
  }
}

export function shareFileText(doc: MifaDocument) {
  return JSON.stringify({ mifa: 1, doc });
}

export function readShareFile(text: string): MifaDocument | null {
  try {
    const parsed = JSON.parse(text) as { mifa?: unknown; doc?: unknown };
    if (parsed?.mifa !== 1) return null;
    return parseMifaDocument(parsed.doc);
  } catch {
    return null;
  }
}

function readLegacyShare(encoded: string): SharedSheet | null {
  try {
    return readShareValue(JSON.parse(decodeURIComponent(encoded)));
  } catch {
    return null;
  }
}

function readShareValue(value: unknown): SharedSheet | null {
  if (!value || typeof value !== "object") return null;
  const payload = value as { mode?: unknown; doc?: unknown };
  const doc = parseMifaDocument(payload.doc);
  if (!doc) return null;
  return { mode: payload.mode === "edit" ? "edit" : "preview", doc };
}

async function deflateJson(value: unknown) {
  const bytes = new TextEncoder().encode(JSON.stringify(value));
  const stream = new Blob([bytes]).stream().pipeThrough(new CompressionStream("deflate"));
  const packed = new Uint8Array(await new Response(stream).arrayBuffer());
  return toBase64Url(packed);
}

async function inflateJson(packed: string) {
  const stream = new Blob([fromBase64Url(packed)]).stream().pipeThrough(new DecompressionStream("deflate"));
  const bytes = new Uint8Array(await new Response(stream).arrayBuffer());
  return JSON.parse(new TextDecoder().decode(bytes)) as unknown;
}

function toBase64Url(bytes: Uint8Array) {
  let binary = "";
  for (let index = 0; index < bytes.length; index += 0x8000) {
    binary += String.fromCharCode(...bytes.subarray(index, index + 0x8000));
  }
  return btoa(binary).replaceAll("+", "-").replaceAll("/", "_").replaceAll("=", "");
}

function fromBase64Url(value: string) {
  const padded = value.replaceAll("-", "+").replaceAll("_", "/") + "=".repeat((4 - (value.length % 4)) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let index = 0; index < binary.length; index += 1) bytes[index] = binary.charCodeAt(index);
  return bytes;
}
