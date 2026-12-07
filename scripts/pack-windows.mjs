import { cp, mkdir, rm } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const site = path.join(root, "dist-server");
const out = path.join(root, "release", "MIFA-windows");

await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });
await cp(site, path.join(out, "site"), { recursive: true });
for (const name of ["server.mjs", "start.bat", "HOW-TO-RUN.txt"]) {
  await cp(path.join(root, "windows", name), path.join(out, name));
}
console.log(`Wrote ${out}`);
