/** Gota & Gulal design reminder: each option is a tactile Indian stationery variation, never a generic color-swap. */

export type CardTheme = "gulal" | "kesar" | "neelam" | "gulabi";
export type WishTone = "sneh" | "masti" | "dooriyan";

export type WishCustomization = {
  theme: CardTheme;
  tone: WishTone;
  recipient: string;
  note: string;
};

export const DEFAULT_CUSTOMIZATION: WishCustomization = {
  theme: "gulal",
  tone: "sneh",
  recipient: "",
  note: "",
};

export const CARD_THEMES: Array<{
  id: CardTheme;
  label: string;
  caption: string;
  colors: string[];
}> = [
  {
    id: "gulal",
    label: "गुलाल",
    caption: "क्लासिक लाल",
    colors: ["#b63a31", "#dca83a"],
  },
  {
    id: "kesar",
    label: "केसर",
    caption: "धूप-सा उजला",
    colors: ["#d67525", "#176f68"],
  },
  {
    id: "neelam",
    label: "नीलम",
    caption: "मेहनकारी नीला",
    colors: ["#176f68", "#c75563"],
  },
  {
    id: "gulabi",
    label: "गुलाबी",
    caption: "फूलों-सी नरमी",
    colors: ["#c75563", "#9e6c36"],
  },
];

export const WISH_TONES: Array<{
  id: WishTone;
  label: string;
  caption: string;
}> = [
  { id: "sneh", label: "स्नेह", caption: "दिल से" },
  { id: "masti", label: "मस्ती", caption: "हँसी के साथ" },
  { id: "dooriyan", label: "दूरियाँ", caption: "दूर रहकर भी" },
];

export const TONE_MESSAGES: Record<WishTone, string> = {
  sneh: "इस रक्षाबंधन, आपका साथ मेरे जीवन की सबसे सुंदर डोर बना रहे। हर खुशी में मुस्कान और हर राह में भरोसा बना रहे।",
  masti:
    "राखी का धागा छोटा सही, पर हमारी नोकझोंक, हँसी और प्यार की कहानी हमेशा लंबी रहे।",
  dooriyan:
    "दूरी चाहे जितनी हो, राखी की यह डोर हर पल आपको मेरे पास और मेरे दिल में रखे।",
};

export function normalizeCustomization(
  input?: Partial<WishCustomization> | null
): WishCustomization {
  const theme = CARD_THEMES.some(option => option.id === input?.theme)
    ? input?.theme!
    : DEFAULT_CUSTOMIZATION.theme;
  const tone = WISH_TONES.some(option => option.id === input?.tone)
    ? input?.tone!
    : DEFAULT_CUSTOMIZATION.tone;
  return {
    theme,
    tone,
    recipient: (input?.recipient || "")
      .normalize("NFC")
      .trim()
      .replace(/\s+/g, " ")
      .slice(0, 40),
    note: (input?.note || "").normalize("NFC").trim().slice(0, 140),
  };
}
