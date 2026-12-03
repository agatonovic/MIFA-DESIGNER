import { execFile } from "node:child_process";
import { Buffer } from "node:buffer";
import { randomBytes } from "node:crypto";
import { access, mkdir, readFile, writeFile } from "node:fs/promises";
import type { IncomingMessage, ServerResponse } from "node:http";
import path from "node:path";
import process from "node:process";
import { promisify } from "node:util";
import type { Plugin } from "vite";

const exec = promisify(execFile);
const REMOTE = "git@github.com:agatonovic/MIFA-DESIGNER.git";
const ID_ALPHABET = "abcdefghijkmnopqrstuvwxyz23456789";

/** Saves a locked sheet on the shares branch and serves it back while this app is running. */
export function shareStore(root: string): Plugin {
  const work = path.join(root, ".share-worktree");
  let chain = Promise.resolve();
  return {
    name: "mifa-share-store",
    apply: "serve",
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const url = req.url?.split("?")[0] ?? "";
        if (req.method === "GET" && url.startsWith("/shares/")) {
          void sendShare(work, url, res);
          return;
        }
        if (req.method === "POST" && url === "/api/share") {
          chain = chain.then(() => acceptShare(root, work, req, res));
          return;
        }
        next();
      });
    },
  };
}

async function sendShare(work: string, url: string, res: ServerResponse) {
  const name = path.basename(url);
  if (!/^[a-z0-9]{8}\.json$/.test(name)) {
    send(res, 404, "");
    return;
  }
  try {
    const body = await readFile(path.join(work, name));
    res.statusCode = 200;
    res.setHeader("content-type", "application/json; charset=utf-8");
    res.setHeader("cache-control", "no-store");
    res.end(body);
  } catch {
    send(res, 404, "");
  }
}

async function acceptShare(root: string, work: string, req: IncomingMessage, res: ServerResponse) {
  try {
    const body = JSON.parse(await readBody(req)) as { v?: unknown; iv?: unknown; data?: unknown };
    if (body.v !== 1 || typeof body.iv !== "string" || typeof body.data !== "string") throw new Error("The share was not a locked sheet.");
    if (!/^[A-Za-z0-9_-]{16}$/.test(body.iv) || !/^[A-Za-z0-9_-]+$/.test(body.data)) throw new Error("The share was not a locked sheet.");
    const id = await saveShare(root, work, JSON.stringify({ v: 1, iv: body.iv, data: body.data }));
    send(res, 200, JSON.stringify({ id }));
  } catch (error) {
    console.error(error);
    send(res, 500, JSON.stringify({ error: "Could not save the sheet." }));
  }
}

async function saveShare(root: string, work: string, text: string) {
  await ensureWorktree(root, work);
  let id = "";
  for (let attempt = 0; attempt < 5; attempt += 1) {
    id = newId();
    try {
      await access(path.join(work, `${id}.json`));
    } catch {
      break;
    }
    id = "";
  }
  if (!id) throw new Error("Could not choose a share id.");
  await writeFile(path.join(work, `${id}.json`), text);
  await git(work, ["add", "--", `${id}.json`]);
  await git(work, ["commit", "-m", "Save a shared sheet."]);
  await git(work, ["push", REMOTE, "HEAD:shares"]);
  return id;
}

async function ensureWorktree(root: string, work: string) {
  if (await exists(path.join(work, ".git"))) {
    await git(work, ["pull", "--rebase", REMOTE, "shares"]);
    return;
  }
  await mkdir(root, { recursive: true });
  const remote = await git(root, ["ls-remote", "--heads", REMOTE, "shares"]);
  if (remote.stdout.includes("refs/heads/shares")) {
    await git(root, ["fetch", REMOTE, "+refs/heads/shares:refs/remotes/origin/shares"]);
    await git(root, ["worktree", "add", work, "origin/shares"]);
    return;
  }
  await git(root, ["worktree", "add", "--orphan", "-b", "shares", work]);
}

function newId() {
  return [...randomBytes(8)].map((byte) => ID_ALPHABET[byte % ID_ALPHABET.length]).join("");
}

async function exists(file: string) {
  try {
    await access(file);
    return true;
  } catch {
    return false;
  }
}

async function readBody(req: IncomingMessage) {
  const chunks: Buffer[] = [];
  let size = 0;
  for await (const chunk of req) {
    const piece = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    size += piece.length;
    if (size > 2_000_000) throw new Error("The sheet is too large to share.");
    chunks.push(piece);
  }
  return Buffer.concat(chunks).toString("utf8");
}

function send(res: ServerResponse, status: number, body: string) {
  if (res.headersSent) return;
  res.statusCode = status;
  res.setHeader("content-type", "application/json; charset=utf-8");
  res.end(body);
}

async function git(cwd: string, args: string[]) {
  try {
    return await exec("git", args, {
      cwd,
      env: { ...process.env, GIT_SSH_COMMAND: "ssh -o BatchMode=yes" },
      maxBuffer: 2_000_000,
    });
  } catch (error) {
    const stderr = error && typeof error === "object" && "stderr" in error ? String(error.stderr) : "";
    throw new Error(`git ${args.join(" ")} failed. ${stderr}`.trim());
  }
}
