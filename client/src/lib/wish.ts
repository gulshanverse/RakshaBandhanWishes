/** Gota & Gulal design reminder: utility logic keeps the ritual frictionless—one name, one crafted link, one shareable keepsake. */
import {
  DEFAULT_CUSTOMIZATION,
  getRelationshipAddress,
  getWishMessage,
  normalizeCustomization,
  type WishCustomization,
} from "./themes";

export const MAX_CREATOR_LENGTH = 40;

export function normalizeCreator(value: string | null | undefined) {
  if (!value) return "";
  return value
    .normalize("NFC")
    .trim()
    .replace(/\s+/g, " ")
    .slice(0, MAX_CREATOR_LENGTH);
}

export function decodeCreatorSegment(value: string | undefined) {
  if (!value) return "";
  try {
    return normalizeCreator(decodeURIComponent(value));
  } catch {
    return "";
  }
}

export function toWishPath(
  creator: string,
  customization?: Partial<WishCustomization>
) {
  const cleanCreator = normalizeCreator(creator);
  const next = normalizeCustomization(customization);
  const params = new URLSearchParams();
  if (next.theme !== DEFAULT_CUSTOMIZATION.theme)
    params.set("theme", next.theme);
  if (next.tone !== DEFAULT_CUSTOMIZATION.tone) params.set("tone", next.tone);
  if (next.recipient) params.set("to", next.recipient);
  if (next.relationship !== DEFAULT_CUSTOMIZATION.relationship)
    params.set("rel", next.relationship);
  if (next.pack !== DEFAULT_CUSTOMIZATION.pack) params.set("lang", next.pack);
  if (next.note) params.set("note", next.note);
  const query = params.toString();
  return `/wish/${encodeURIComponent(cleanCreator)}${query ? `?${query}` : ""}`;
}

export function absoluteWishUrl(
  creator: string,
  customization?: Partial<WishCustomization>
) {
  return new URL(
    toWishPath(creator, customization),
    window.location.origin
  ).toString();
}

export function readCustomizationFromUrl() {
  const params = new URLSearchParams(window.location.search);
  return normalizeCustomization({
    theme: (params.get("theme") || undefined) as
      | WishCustomization["theme"]
      | undefined,
    tone: (params.get("tone") || undefined) as
      | WishCustomization["tone"]
      | undefined,
    recipient: params.get("to") || "",
    relationship: (params.get("rel") || undefined) as
      | WishCustomization["relationship"]
      | undefined,
    pack: (params.get("lang") || undefined) as
      | WishCustomization["pack"]
      | undefined,
    note: params.get("note") || "",
  });
}

export function shareCaption(
  creator: string,
  url: string,
  recipientOrCustomization: string | Partial<WishCustomization> = ""
) {
  const next = normalizeCustomization(
    typeof recipientOrCustomization === "string"
      ? { recipient: recipientOrCustomization }
      : recipientOrCustomization
  );
  const name = normalizeCreator(creator) || "आपके अपने";
  const address = next.recipient
    ? `${getRelationshipAddress(next.pack, next.relationship)} ${next.recipient}`
    : "आपके लिए";
  const message = getWishMessage(next.pack, next.tone, next.relationship);
  return `🪢 शुभ रक्षाबंधन! ❤️\n\n${name} की ओर से ${address} एक खास रक्षाबंधन शुभकामना।\n\n${message}\n\n🔗 ${url}\n\n✨ अपनी शुभकामना बनाएं और अपनों के साथ शेयर करें।`;
}

export function socialTitle(creator: string, recipient = "") {
  const name = normalizeCreator(creator);
  const to = normalizeCreator(recipient);
  return name
    ? `${name} की ओर से${to ? ` ${to} के लिए` : ""} एक खास रक्षाबंधन शुभकामना`
    : "रिश्तों की डोर — Raksha Bandhan Wishes";
}

export function socialDescription(creator: string, recipient = "") {
  const name = normalizeCreator(creator);
  const to = normalizeCreator(recipient);
  return name
    ? `${name} ने${to ? ` ${to} के लिए` : " आपके लिए"} प्यार से बनी एक निजी रक्षाबंधन शुभकामना भेजी है।`
    : "रक्षा बंधन के लिए अपनी निजी, साझा करने योग्य शुभकामना बनाएँ।";
}
