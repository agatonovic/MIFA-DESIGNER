import { parseMifaDocument, type MifaDocument } from "./document";

export type ShareMode = "preview" | "edit";

export type SharedSheet = { mode: ShareMode; doc: MifaDocument };

/** Past this length, some chats stop treating the text as one link. */
export const CHAT_LINK_LIMIT = 2000;

/** The public page. A short link always points here, so a chat can open it. */
export const PUBLIC_SHARE_PAGE = "https://agatonovic.github.io/MIFA-DESIGNER/";

const SHARE_ID = /^[a-z0-9]{8}$/;
const SHARE_KEY = /^[A-Za-z0-9_-]{43}$/;

/** A short link is the public page plus an id and the key that unlocks that saved sheet. */
export function shortShareLink(id: string, key: string) {
  const page = new URL(PUBLIC_SHARE_PAGE);
  page.searchParams.set("s", id);
  page.searchParams.set("k", key);
  return page.href;
}

export function shareParams(href: string): { id: string; key: string } | null {
  const url = new URL(href, PUBLIC_SHARE_PAGE);
  const id = url.searchParams.get("s") ?? "";
  const key = url.searchParams.get("k") ?? "";
  if (!SHARE_ID.test(id) || !SHARE_KEY.test(key)) return null;
  return { id, key };
}

/** The saved file holds the sheet locked. The key stays in the link, not in the file. */
export async function sealShare(doc: MifaDocument, mode: ShareMode) {
  const key = await crypto.subtle.generateKey({ name: "AES-GCM", length: 256 }, true, ["encrypt"]);
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const packed = new TextEncoder().encode(await deflateJson({ mode, doc }));
  const cipher = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, packed));
  const raw = new Uint8Array(await crypto.subtle.exportKey("raw", key));
  return { body: { v: 1 as const, iv: toBase64Url(iv), data: toBase64Url(cipher) }, key: toBase64Url(raw) };
}

export async function openSealedShare(value: unknown, key: string): Promise<SharedSheet | null> {
  if (!value || typeof value !== "object") return null;
  const body = value as { v?: unknown; iv?: unknown; data?: unknown };
  if (body.v !== 1 || typeof body.iv !== "string" || typeof body.data !== "string") return null;
  try {
    const cryptoKey = await crypto.subtle.importKey("raw", fromBase64Url(key), "AES-GCM", false, ["decrypt"]);
    const plain = new Uint8Array(await crypto.subtle.decrypt({ name: "AES-GCM", iv: fromBase64Url(body.iv) }, cryptoKey, fromBase64Url(body.data)));
    return readShareValue(await inflateJson(new TextDecoder().decode(plain)));
  } catch {
    return null;
  }
}

export async function readStoredShare(id: string, key: string, base = "/"): Promise<SharedSheet | null> {
  const root = base.endsWith("/") ? base : `${base}/`;
  const file = (await readJson(`${root}shares/${id}.json`)) ?? (await readJson(`https://raw.githubusercontent.com/agatonovic/MIFA-DESIGNER/shares/${id}.json`));
  if (!file) return null;
  return openSealedShare(file, key);
}

export function openSharedLocation(href: string, base = "/"): Promise<SharedSheet | null> {
  const params = shareParams(href);
  if (params) return readStoredShare(params.id, params.key, base);
  return readShareHash(new URL(href, PUBLIC_SHARE_PAGE).hash);
}

export async function publishShortLink(doc: MifaDocument, mode: ShareMode) {
  const sealed = await sealShare(doc, mode);
  const response = await fetch("/api/share", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(sealed.body),
  });
  if (!response.ok) throw new Error(String(response.status));
  const payload = (await response.json()) as { id?: unknown };
  if (typeof payload.id !== "string" || !SHARE_ID.test(payload.id)) throw new Error("id");
  return shortShareLink(payload.id, sealed.key);
}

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

async function readJson(url: string): Promise<unknown | null> {
  try {
    const response = await fetch(url, { cache: "no-store" });
    if (!response.ok) return null;
    const text = await response.text();
    if (!text.trimStart().startsWith("{")) return null;
    return JSON.parse(text) as unknown;
  } catch {
    return null;
  }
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
