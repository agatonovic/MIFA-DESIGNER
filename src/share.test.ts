import { describe, expect, it } from "vitest";
import { exampleDocument } from "./document";
import { CHAT_LINK_LIMIT, readShareFile, readShareHash, shareFileText, shareLink } from "./share";

describe("share links", () => {
  const doc = exampleDocument();

  it("packs a sheet into a short link and opens it again", async () => {
    const plain = `https://example.test/#mifa=${encodeURIComponent(JSON.stringify({ mode: "preview", doc }))}`;
    const link = await shareLink(doc, "preview", "https://example.test/");
    expect(link.startsWith("https://example.test/#mifa.")).toBe(true);
    expect(link.length).toBeLessThan(plain.length / 2);
    expect(link.length).toBeLessThan(CHAT_LINK_LIMIT);
    const opened = await readShareHash(link.slice("https://example.test/".length));
    expect(opened?.mode).toBe("preview");
    expect(opened?.doc.project.name).toBe(doc.project.name);
    expect(opened?.doc.flows.map((flow) => flow.id)).toEqual(doc.flows.map((flow) => flow.id));
  });

  it("still opens a link written the old way", async () => {
    const hash = `#mifa=${encodeURIComponent(JSON.stringify({ mode: "edit", doc }))}`;
    const opened = await readShareHash(hash);
    expect(opened?.mode).toBe("edit");
    expect(opened?.doc.flows).toHaveLength(doc.flows.length);
    expect(await readShareHash("#mifa.%%%")).toBeNull();
  });

  it("round-trips a share file", () => {
    const text = shareFileText(doc);
    expect(readShareFile(text)?.project.name).toBe(doc.project.name);
    expect(readShareFile('{"mifa":2}')).toBeNull();
    expect(readShareFile("not json")).toBeNull();
  });
});
