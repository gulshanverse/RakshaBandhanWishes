import { describe, expect, it } from "vitest";
import {
  decodeCreatorSegment,
  normalizeCreator,
  shareCaption,
  toWishPath,
} from "./wish";

describe("personalized wish utilities", () => {
  it("normalizes spaced English and Hindi names", () => {
    expect(normalizeCreator("  Rahul   Sharma ")).toBe("Rahul Sharma");
    expect(normalizeCreator("  आरव   शर्मा ")).toBe("आरव शर्मा");
  });

  it("creates UTF-8-safe named wish paths", () => {
    expect(toWishPath("Parth")).toBe("/wish/Parth");
    expect(toWishPath("पार्थ")).toBe(
      "/wish/%E0%A4%AA%E0%A4%BE%E0%A4%B0%E0%A5%8D%E0%A4%A5"
    );
    expect(decodeCreatorSegment("Rahul%20Sharma")).toBe("Rahul Sharma");
  });

  it("keeps the WhatsApp message personal and invitational", () => {
    const message = shareCaption("Parth", "https://example.com/wish/Parth");
    expect(message).toContain("Parth की ओर से");
    expect(message).toContain("https://example.com/wish/Parth");
    expect(message).toContain("अपनी शुभकामना बनाएं");
  });

  it("rejects malformed URL encoding gracefully", () => {
    expect(decodeCreatorSegment("%E0%A4%ZZ")).toBe("");
  });
});
