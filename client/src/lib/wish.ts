/** Gota & Gulal design reminder: utility logic keeps the ritual frictionless—one name, one crafted link, one shareable keepsake. */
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

export function toWishPath(creator: string) {
  return `/wish/${encodeURIComponent(normalizeCreator(creator))}`;
}

export function absoluteWishUrl(creator: string) {
  return new URL(toWishPath(creator), window.location.origin).toString();
}

export function shareCaption(creator: string, url: string) {
  const name = normalizeCreator(creator) || "आपके अपने";
  return `🪢 शुभ रक्षाबंधन! ❤️\n\n${name} की ओर से आपके लिए एक खास रक्षाबंधन शुभकामना।\n\n🔗 ${url}\n\n✨ अपनी शुभकामना बनाएं और अपनों के साथ शेयर करें।`;
}

export function socialTitle(creator: string) {
  const name = normalizeCreator(creator);
  return name
    ? `${name} की ओर से एक खास रक्षाबंधन शुभकामना`
    : "रिश्तों की डोर — Raksha Bandhan Wishes";
}

export function socialDescription(creator: string) {
  const name = normalizeCreator(creator);
  return name
    ? `${name} ने आपके लिए प्यार से बनी एक निजी रक्षाबंधन शुभकामना भेजी है।`
    : "रक्षा बंधन के लिए अपनी निजी, साझा करने योग्य शुभकामना बनाएँ।";
}
