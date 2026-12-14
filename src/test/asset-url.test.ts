import { describe, expect, it } from "vitest";
import { assetUrl } from "@/lib/asset-url";
import { media, servicePhotos } from "@/lib/media";

describe("Portable image URLs", () => {
  it("loads Lovable asset paths from their public host, not the Vercel host", () => {
    expect(assetUrl("/__l5e/assets-v1/example/photo.webp")).toBe(
      "https://nostromo-signal-harbor.lovable.app/__l5e/assets-v1/example/photo.webp",
    );
  });

  it("preserves external and ordinary local URLs", () => {
    expect(assetUrl("https://example.com/photo.webp")).toBe("https://example.com/photo.webp");
    expect(assetUrl("/favicon.png")).toBe("/favicon.png");
  });

  it("resolves every shared photograph independently of the deployment host", () => {
    for (const url of [media.poster, ...media.details, ...Object.values(servicePhotos)]) {
      expect(new URL(url, "https://example.vercel.app").origin).toBe(
        "https://nostromo-signal-harbor.lovable.app",
      );
    }
  });
});