import { describe, expect, it } from "vitest";
import { exampleDocument } from "./document";
import { CHAT_LINK_LIMIT, openSealedShare, readShareFile, readShareHash, sealShare, shareFileText, shareLink, shareParams, shortShareLink } from "./share";

describe("share links", () => {
  const doc = exampleDocument();

  it("makes a short link that opens the same sheet", async () => {
    const sealed = await sealShare(doc, "edit");
    const link = shortShareLink("abcd2345", sealed.key);
    expect(link.startsWith("https://agatonovic.github.io/MIFA-DESIGNER/?s=abcd2345&k=")).toBe(true);
    expect(link.length).toBeLessThan(120);
    expect(shareParams(link)).toEqual({ id: "abcd2345", key: sealed.key });
    const opened = await openSealedShare(sealed.body, sealed.key);
    expect(opened?.mode).toBe("edit");
    expect(opened?.doc.project.name).toBe(doc.project.name);
    expect(opened?.doc.flows.map((flow) => flow.id)).toEqual(doc.flows.map((flow) => flow.id));
    expect(await openSealedShare(sealed.body, "A".repeat(43))).toBeNull();
    expect(shareParams("https://agatonovic.github.io/MIFA-DESIGNER/?s=short")).toBeNull();
  });

  it("packs a sheet into the address and opens it again", async () => {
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
