/** Gota & Gulal design reminder: relationship and language choices should feel like selecting the right family voice for a keepsake. */

export type CardTheme = "gulal" | "kesar" | "neelam" | "gulabi";
export type WishTone = "sneh" | "masti" | "dooriyan";
export type Relationship =
  | "sibling"
  | "brother"
  | "sister"
  | "cousin"
  | "friend";
export type MessagePack =
  | "hindi"
  | "hinglish"
  | "bengali"
  | "marathi"
  | "tamil"
  | "telugu"
  | "punjabi";

export type WishCustomization = {
  theme: CardTheme;
  tone: WishTone;
  recipient: string;
  relationship: Relationship;
  pack: MessagePack;
  note: string;
};

export const DEFAULT_CUSTOMIZATION: WishCustomization = {
  theme: "gulal",
  tone: "sneh",
  recipient: "",
  relationship: "sibling",
  pack: "hindi",
  note: "",
};

export const CARD_THEMES = [
  {
    id: "gulal" as const,
    label: "गुलाल",
    caption: "क्लासिक लाल",
    colors: ["#b63a31", "#dca83a"],
  },
  {
    id: "kesar" as const,
    label: "केसर",
    caption: "धूप-सा उजला",
    colors: ["#d67525", "#176f68"],
  },
  {
    id: "neelam" as const,
    label: "नीलम",
    caption: "मेहनकारी नीला",
    colors: ["#176f68", "#c75563"],
  },
  {
    id: "gulabi" as const,
    label: "गुलाबी",
    caption: "फूलों-सी नरमी",
    colors: ["#c75563", "#9e6c36"],
  },
];

export const WISH_TONES = [
  { id: "sneh" as const, label: "स्नेह", caption: "दिल से" },
  { id: "masti" as const, label: "मस्ती", caption: "हँसी के साथ" },
  { id: "dooriyan" as const, label: "दूरियाँ", caption: "दूर रहकर भी" },
];

export const RELATIONSHIPS = [
  {
    id: "sibling" as const,
    label: "Sibling",
    localLabel: "भाई / बहन",
    caption: "भाई या बहन",
  },
  {
    id: "brother" as const,
    label: "Brother",
    localLabel: "भाई",
    caption: "भैया / भाई",
  },
  {
    id: "sister" as const,
    label: "Sister",
    localLabel: "बहन",
    caption: "दीदी / बहन",
  },
  {
    id: "cousin" as const,
    label: "Cousin",
    localLabel: "कज़िन",
    caption: "प्यारा कज़िन",
  },
  {
    id: "friend" as const,
    label: "Friend",
    localLabel: "दोस्त",
    caption: "प्यारा दोस्त",
  },
];

export const MESSAGE_PACKS = [
  { id: "hindi" as const, label: "हिन्दी", caption: "हिंदी में दिल की बात" },
  {
    id: "hinglish" as const,
    label: "Hinglish",
    caption: "देसी अंदाज़, Roman script",
  },
  { id: "bengali" as const, label: "বাংলা", caption: "বাংলার মিষ্টি ছোঁয়া" },
  { id: "marathi" as const, label: "मराठी", caption: "महाराष्ट्रीयन माया" },
  { id: "tamil" as const, label: "தமிழ்", caption: "தமிழின் அன்பு" },
  { id: "telugu" as const, label: "తెలుగు", caption: "తెలుగు ప్రేమ" },
  { id: "punjabi" as const, label: "ਪੰਜਾਬੀ", caption: "ਪਿਆਰ ਭਰੀ ਪੰਜਾਬੀ" },
];

type RegionalMessage = {
  address: Record<Relationship, string>;
  tones: Record<WishTone, string>;
};

export const REGIONAL_MESSAGES: Record<MessagePack, RegionalMessage> = {
  hindi: {
    address: {
      sibling: "प्यारे भाई / बहन",
      brother: "प्यारे भैया",
      sister: "प्यारी बहना",
      cousin: "प्यारे कज़िन",
      friend: "प्यारे दोस्त",
    },
    tones: {
      sneh: "इस रक्षाबंधन, आपका साथ मेरे जीवन की सबसे सुंदर डोर बना रहे। हर खुशी में मुस्कान और हर राह में भरोसा बना रहे।",
      masti:
        "राखी का धागा छोटा सही, पर हमारी नोकझोंक, हँसी और प्यार की कहानी हमेशा लंबी रहे।",
      dooriyan:
        "दूरी चाहे जितनी हो, राखी की यह डोर हर पल आपको मेरे पास और मेरे दिल में रखे।",
    },
  },
  hinglish: {
    address: {
      sibling: "Pyaare Bhai / Behen",
      brother: "Pyaare Bhai",
      sister: "Pyaari Behen",
      cousin: "Pyaare Cousin",
      friend: "Pyaare Dost",
    },
    tones: {
      sneh: "Is Raksha Bandhan, tumhara saath meri zindagi ki sabse khoobsurat dor bana rahe. Har khushi mein muskaan aur har raah mein bharosa bana rahe.",
      masti:
        "Rakhi ka dhaaga chhota sahi, par hamari nok-jhok, hasi aur pyaar ki kahani hamesha lambi rahe.",
      dooriyan:
        "Doori chahe jitni ho, rakhi ki yeh dor har pal tumhe mere paas aur mere dil mein rakhe.",
    },
  },
  bengali: {
    address: {
      sibling: "প্রিয় ভাই / বোন",
      brother: "প্রিয় ভাই",
      sister: "প্রিয় বোন",
      cousin: "প্রিয় কাজিন",
      friend: "প্রিয় বন্ধু",
    },
    tones: {
      sneh: "এই রাখীবন্ধনে, আমাদের ভালোবাসার বন্ধন আরও গভীর হোক। তোমার জীবনে হাসি, শান্তি আর আনন্দ ভরে উঠুক।",
      masti:
        "রাখির সুতো ছোট হলেও, আমাদের দুষ্টুমি, হাসি আর ভালোবাসার গল্প যেন সবসময় বড় হয়।",
      dooriyan:
        "দূরত্ব যতই হোক, রাখির এই বন্ধন তোমাকে সবসময় আমার হৃদয়ের কাছে রাখুক।",
    },
  },
  marathi: {
    address: {
      sibling: "प्रिय भाऊ / बहीण",
      brother: "प्रिय भाऊ",
      sister: "प्रिय ताई",
      cousin: "प्रिय भावंड",
      friend: "प्रिय मित्र",
    },
    tones: {
      sneh: "या रक्षाबंधनाला आपल्या प्रेमाची ही सुंदर वीण अशीच घट्ट राहो. तुझ्या आयुष्यात सुख, हसू आणि समाधान नांदो.",
      masti:
        "राखीचा धागा छोटा असला तरी आपली मस्ती, भांडणं आणि प्रेमाची गोष्ट नेहमी मोठी राहो.",
      dooriyan: "अंतर कितीही असो, राखीची ही ओढ तुला नेहमी माझ्या मनाजवळ ठेवो.",
    },
  },
  tamil: {
    address: {
      sibling: "அன்பு உடன்பிறப்பு",
      brother: "அன்பு அண்ணா",
      sister: "அன்பு அக்கா",
      cousin: "அன்பு உறவினர்",
      friend: "அன்பு நண்பா",
    },
    tones: {
      sneh: "இந்த ரக்ஷா பந்தன், நம் அன்பின் பந்தம் இன்னும் அழகாக மலரட்டும். உங்கள் வாழ்வில் மகிழ்ச்சியும் நிம்மதியும் நிறையட்டும்.",
      masti:
        "ராக்கியின் நூல் சிறியதாக இருந்தாலும், நம் சிரிப்பு, குறும்பு மற்றும் அன்பின் கதை என்றும் நீளட்டும்.",
      dooriyan:
        "தூரம் எவ்வளவு இருந்தாலும், ராக்கியின் இந்த பந்தம் உங்களை என் மனதிற்கு அருகில் வைத்திருக்கட்டும்.",
    },
  },
  telugu: {
    address: {
      sibling: "ప్రియమైన తోబుట్టువు",
      brother: "ప్రియమైన అన్నయ్య",
      sister: "ప్రియమైన అక్క",
      cousin: "ప్రియమైన బంధువు",
      friend: "ప్రియమైన స్నేహితుడా",
    },
    tones: {
      sneh: "ఈ రక్షాబంధన్ రోజున మన ప్రేమ బంధం మరింత అందంగా వికసించాలి. మీ జీవితంలో ఆనందం, నవ్వులు నిండాలి.",
      masti:
        "రాఖీ దారం చిన్నదైనా, మన అల్లరి, నవ్వులు మరియు ప్రేమ కథ ఎప్పటికీ పెద్దదిగా ఉండాలి.",
      dooriyan:
        "దూరం ఎంత ఉన్నా, రాఖీ బంధం మిమ్మల్ని ఎల్లప్పుడూ నా హృదయానికి దగ్గరగా ఉంచాలి.",
    },
  },
  punjabi: {
    address: {
      sibling: "ਪਿਆਰੇ ਭੈਣ-ਭਰਾ",
      brother: "ਪਿਆਰੇ ਵੀਰ ਜੀ",
      sister: "ਪਿਆਰੀ ਭੈਣ ਜੀ",
      cousin: "ਪਿਆਰੇ ਕਜ਼ਨ",
      friend: "ਪਿਆਰੇ ਦੋਸਤ",
    },
    tones: {
      sneh: "ਇਸ ਰੱਖੜੀ 'ਤੇ ਸਾਡੇ ਪਿਆਰ ਦੀ ਡੋਰ ਹੋਰ ਵੀ ਮਜ਼ਬੂਤ ਹੋਵੇ। ਤੁਹਾਡੀ ਜ਼ਿੰਦਗੀ ਹਾਸੇ, ਖੁਸ਼ੀਆਂ ਅਤੇ ਚੜ੍ਹਦੀ ਕਲਾ ਨਾਲ ਭਰੀ ਰਹੇ।",
      masti:
        "ਰੱਖੜੀ ਦਾ ਧਾਗਾ ਭਾਵੇਂ ਛੋਟਾ ਹੈ, ਪਰ ਸਾਡੀ ਮਸਤੀ, ਹਾਸੇ ਅਤੇ ਪਿਆਰ ਦੀ ਕਹਾਣੀ ਹਮੇਸ਼ਾ ਲੰਮੀ ਰਹੇ।",
      dooriyan:
        "ਦੂਰੀ ਭਾਵੇਂ ਕਿੰਨੀ ਵੀ ਹੋਵੇ, ਰੱਖੜੀ ਦੀ ਇਹ ਡੋਰ ਤੁਹਾਨੂੰ ਹਮੇਸ਼ਾ ਮੇਰੇ ਦਿਲ ਦੇ ਨੇੜੇ ਰੱਖੇ।",
    },
  },
};

export function getRelationshipAddress(
  pack: MessagePack,
  relationship: Relationship
) {
  return REGIONAL_MESSAGES[pack].address[relationship];
}

export function getWishMessage(
  pack: MessagePack,
  tone: WishTone,
  relationship: Relationship
) {
  return REGIONAL_MESSAGES[pack].tones[tone];
}

export function normalizeCustomization(
  input?: Partial<WishCustomization> | null
): WishCustomization {
  const theme = CARD_THEMES.some(option => option.id === input?.theme)
    ? input?.theme!
    : DEFAULT_CUSTOMIZATION.theme;
  const tone = WISH_TONES.some(option => option.id === input?.tone)
    ? input?.tone!
    : DEFAULT_CUSTOMIZATION.tone;
  const relationship = RELATIONSHIPS.some(
    option => option.id === input?.relationship
  )
    ? input?.relationship!
    : DEFAULT_CUSTOMIZATION.relationship;
  const pack = MESSAGE_PACKS.some(option => option.id === input?.pack)
    ? input?.pack!
    : DEFAULT_CUSTOMIZATION.pack;
  return {
    theme,
    tone,
    relationship,
    pack,
    recipient: (input?.recipient || "")
      .normalize("NFC")
      .trim()
      .replace(/\s+/g, " ")
      .slice(0, 40),
    note: (input?.note || "").normalize("NFC").trim().slice(0, 140),
  };
}
