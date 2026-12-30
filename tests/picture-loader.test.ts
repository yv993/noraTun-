import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { photos, plans } from "@/lib/imageRegistry";
import pictureLoader from "@/lib/pictureLoader";
// @ts-expect-error a plain .mjs file, it has no types
import nextConfig from "@/next.config.mjs";
// @ts-expect-error a plain .mjs file, it has no types
import { deviceSizes, imageSizes } from "@/scripts/picture-widths.mjs";

// The free conversion limit ran out on 2026-12-26 and pictures went missing.
// Nothing may go back to asking /_next/image.
describe("pictureLoader", () => {
  it("gives every plan and photo a ready-made file, never the conversion address", () => {
    const all = [...Object.entries(plans), ...Object.entries(photos)];
    expect(all.length).toBeGreaterThan(90);
    for (const [name, img] of all) {
      expect(pictureLoader({ src: img.src, width: 1080 })).toBe(`/pics/${name}-1080.webp?v=1a2b3c4d`);
      expect(existsSync(`assets/plans/${name}.webp`) || existsSync(`assets/photos/${name}.jpg`)).toBe(true);
    }
  });

  it("leaves a picture it does not know at its own address", () => {
    expect(pictureLoader({ src: "/icon-512.png", width: 640 })).toBe("/icon-512.png?w=640");
  });

  it("asks only for widths that scripts/pictures.mjs makes", () => {
    expect(nextConfig.images).toMatchObject({ loader: "custom", loaderFile: "./lib/pictureLoader.ts", deviceSizes, imageSizes });
  });
});
