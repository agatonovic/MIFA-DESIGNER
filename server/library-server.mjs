import { createReadStream, existsSync } from "node:fs";
import { mkdir, readFile, rename, stat, writeFile } from "node:fs/promises";
import { createServer } from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const site = path.join(root, "dist-server");
const dataDir = path.join(root, "library-data");
const dataFile = path.join(dataDir, "library.json");
const port = Number(process.env.PORT || 8080);
const host = process.env.HOST || "0.0.0.0";

const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
};

let chain = Promise.resolve();

const server = createServer((req, res) => {
  const url = new URL(req.url || "/", "http://local");
  if (url.pathname === "/api/library") {
    chain = chain.then(() => handleLibrary(req, res)).catch((error) => {
      console.error(error);
      send(res, 500, { error: "Could not save the library." });
    });
    return;
  }
  void sendFile(url.pathname, res);
});

server.listen(port, host, () => {
  console.log(`MIFA team library at http://${host}:${port}/`);
});

async function handleLibrary(req, res) {
  if (req.method === "GET") {
    const current = await readLibrary();
    if (!current) {
      send(res, 404, { error: "No library yet." });
      return;
    }
    send(res, 200, current);
    return;
  }
  if (req.method === "PUT") {
    const body = JSON.parse(await readBody(req));
    const archive = body?.archive;
    const revision = body?.revision;
    if (!archive || !Array.isArray(archive.folders) || typeof revision !== "number") {
      send(res, 400, { error: "The library was not valid." });
      return;
    }
    const current = await readLibrary();
    if (current && current.revision !== revision) {
      send(res, 409, current);
      return;
    }
    const next = { revision: current ? current.revision + 1 : 1, archive };
    await writeLibrary(next);
    send(res, 200, next);
    return;
  }
  send(res, 405, { error: "Method not allowed." });
}

async function readLibrary() {
  try {
    return JSON.parse(await readFile(dataFile, "utf8"));
  } catch {
    return null;
  }
}

async function writeLibrary(library) {
  await mkdir(dataDir, { recursive: true });
  const temp = `${dataFile}.tmp`;
  await writeFile(temp, JSON.stringify(library));
  await rename(temp, dataFile);
}

async function readBody(req) {
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > 20_000_000) throw new Error("The library is too large.");
    chunks.push(chunk);
  }
  return Buffer.concat(chunks).toString("utf8");
}

async function sendFile(pathname, res) {
  const asked = pathname === "/" ? "/index.html" : pathname;
  const file = path.resolve(site, `.${asked}`);
  const relative = path.relative(site, file);
  const inside = relative !== "" && !relative.startsWith("..") && !path.isAbsolute(relative);
  let info = null;
  if (inside) {
    try {
      info = await stat(file);
    } catch {
      info = null;
    }
  }
  if (!info?.isFile()) {
    const home = path.join(site, "index.html");
    if (!path.extname(asked) && !asked.startsWith("/api/") && existsSync(home)) {
      res.writeHead(200, { "content-type": types[".html"], "cache-control": "no-store" });
      createReadStream(home).pipe(res);
      return;
    }
    send(res, 404, { error: "Not found." });
    return;
  }
  const type = types[path.extname(file)] || "application/octet-stream";
  res.writeHead(200, { "content-type": type, "cache-control": "no-store" });
  createReadStream(file).pipe(res);
}

function send(res, status, body) {
  if (res.headersSent) return;
  res.writeHead(status, { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" });
  res.end(JSON.stringify(body));
}
