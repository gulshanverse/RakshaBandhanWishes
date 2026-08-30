/**
 * Gota & Gulal design reminder: asymmetrical Indian-craft editorial layout;
 * ivory invitation stock, vermilion emotion, marigold ornament and gentle tactile motion.
 */
import { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  HeartHandshake,
  Link2,
  MessageCircle,
  Share2,
  Sparkles,
} from "lucide-react";
import { toast } from "sonner";
import { useLocation } from "wouter";
import GreetingCard from "@/components/GreetingCard";
import {
  absoluteWishUrl,
  normalizeCreator,
  readCustomizationFromUrl,
  shareCaption,
  socialDescription,
  socialTitle,
  toWishPath,
} from "@/lib/wish";
import {
  CARD_THEMES,
  DEFAULT_CUSTOMIZATION,
  MESSAGE_PACKS,
  RELATIONSHIPS,
  WISH_TONES,
  normalizeCustomization,
  type WishCustomization,
} from "@/lib/themes";

type HomeProps = {
  routeCreator?: string;
};

function legacyCreatorFromUrl() {
  return normalizeCreator(
    new URLSearchParams(window.location.search).get("to")
  );
}

function updateMeta(selector: string, content: string) {
  const element = document.head.querySelector<HTMLMetaElement>(selector);
  if (element) element.content = content;
}

function useSocialMetadata(creator: string, customization: WishCustomization) {
  useEffect(() => {
    const title = socialTitle(creator, customization.recipient);
    const description = socialDescription(creator, customization.recipient);
    const url = creator
      ? absoluteWishUrl(creator, customization)
      : window.location.href;
    document.title = title;
    updateMeta('meta[name="description"]', description);
    updateMeta('meta[property="og:title"]', title);
    updateMeta('meta[property="og:description"]', description);
    updateMeta('meta[property="og:url"]', url);
    updateMeta('meta[name="twitter:title"]', title);
    updateMeta('meta[name="twitter:description"]', description);
    let canonical = document.head.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]'
    );
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = url;
  }, [creator, customization]);
}

export default function Home({ routeCreator }: HomeProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [location, setLocation] = useLocation();
  const [name, setName] = useState(() =>
    normalizeCreator(routeCreator || legacyCreatorFromUrl())
  );
  const [creator, setCreator] = useState(() =>
    normalizeCreator(routeCreator || legacyCreatorFromUrl())
  );
  const [linkCopied, setLinkCopied] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [customization, setCustomization] = useState<WishCustomization>(() =>
    readCustomizationFromUrl()
  );
  const [themeCursor, setThemeCursor] = useState(() => {
    const selected = readCustomizationFromUrl().theme;
    return Math.max(
      0,
      CARD_THEMES.findIndex(option => option.id === selected)
    );
  });

  useSocialMetadata(creator, customization);

  useEffect(() => {
    const fromRoute = normalizeCreator(routeCreator);
    const fromLegacyLink = routeCreator ? "" : legacyCreatorFromUrl();
    const incomingCreator = fromRoute || fromLegacyLink;
    setName(incomingCreator);
    setCreator(incomingCreator);
    setCustomization(readCustomizationFromUrl());

    if (!routeCreator && fromLegacyLink) {
      setLocation(toWishPath(fromLegacyLink), { replace: true });
      return;
    }

    if (incomingCreator) {
      const timer = window.setTimeout(() => {
        document
          .getElementById("your-wish")
          ?.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 160);
      return () => window.clearTimeout(timer);
    }
  }, [routeCreator, location, setLocation]);

  const currentLink = creator
    ? absoluteWishUrl(creator, customization)
    : window.location.href;
  const visibleThemes = [0, 1, 2].map(
    offset => CARD_THEMES[(themeCursor + offset) % CARD_THEMES.length]
  );

  const createWish = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleanName = normalizeCreator(name);

    if (!cleanName) {
      toast.error("पहले अपना नाम लिखिए — फिर हम आपकी शुभकामना सजाएँगे।");
      inputRef.current?.focus();
      return;
    }

    setCreator(cleanName);
    setName(cleanName);
    setLocation(toWishPath(cleanName, customization));
    window.setTimeout(() => {
      document
        .getElementById("your-wish")
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 80);
  };

  const updateCustomization = (updates: Partial<WishCustomization>) => {
    const next = normalizeCustomization({ ...customization, ...updates });
    setCustomization(next);
    if (updates.theme) {
      const nextIndex = CARD_THEMES.findIndex(
        option => option.id === updates.theme
      );
      if (nextIndex >= 0) setThemeCursor(nextIndex);
    }
    if (creator) setLocation(toWishPath(creator, next), { replace: true });
  };

  const browseThemes = (direction: 1 | -1) => {
    const nextIndex =
      (themeCursor + direction + CARD_THEMES.length) % CARD_THEMES.length;
    setThemeCursor(nextIndex);
    updateCustomization({ theme: CARD_THEMES[nextIndex].id });
  };

  const copyLink = async () => {
    const url = creator
      ? absoluteWishUrl(creator, customization)
      : window.location.href;
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      const helper = document.createElement("textarea");
      helper.value = url;
      helper.setAttribute("readonly", "");
      helper.style.position = "fixed";
      helper.style.opacity = "0";
      document.body.appendChild(helper);
      helper.select();
      document.execCommand("copy");
      document.body.removeChild(helper);
    }
    setLinkCopied(true);
    toast.success("आपकी निजी शुभकामना का लिंक कॉपी हो गया।");
    window.setTimeout(() => setLinkCopied(false), 1800);
  };

  const nativeShare = async () => {
    const url = creator
      ? absoluteWishUrl(creator, customization)
      : window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: socialTitle(creator, customization.recipient),
          text: shareCaption(creator, url, customization),
          url,
        });
      } catch (error) {
        if ((error as Error).name !== "AbortError") await copyLink();
      }
    } else {
      await copyLink();
    }
  };

  const downloadCard = async () => {
    if (!cardRef.current) return;
    setIsDownloading(true);
    try {
      await document.fonts.ready;
      const { toPng } = await import("html-to-image");
      const dataUrl = await toPng(cardRef.current, {
        cacheBust: true,
        pixelRatio: 3,
        backgroundColor: "#fff9eb",
        filter: node =>
          !(
            node instanceof HTMLImageElement &&
            node.dataset.exportExclude === "true"
          ),
      });
      const link = document.createElement("a");
      const safeName = (creator || "wishes")
        .replace(/[\\/:*?"<>|]+/g, "-")
        .replace(/\s+/g, "-");
      link.download = `raksha-bandhan-${safeName}.png`;
      link.href = dataUrl;
      link.click();
      toast.success("आपकी हाई-रिज़ॉल्यूशन ग्रीटिंग कार्ड तैयार है।");
    } catch {
      toast.error("कार्ड अभी डाउनलोड नहीं हो पाया। कृपया दोबारा कोशिश करें।");
    } finally {
      setIsDownloading(false);
    }
  };

  const startFresh = () => {
    setName("");
    setCreator("");
    setCustomization(DEFAULT_CUSTOMIZATION);
    setThemeCursor(0);
    setLocation("/");
    window.setTimeout(() => inputRef.current?.focus(), 140);
  };

  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(shareCaption(creator, currentLink, customization))}`;

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="brand" href="/" aria-label="रिश्तों की डोर होम">
          <img
            src="/manus-storage/rakhi-mark-web_ea9b9557.webp"
            alt=""
            aria-hidden="true"
          />
          <span>
            रिश्तों की डोर<small>RAKSHA BANDHAN</small>
          </span>
        </a>
        <a className="header-link" href="#your-wish">
          <span>अपनी शुभकामना</span>
          <ArrowDown size={15} aria-hidden="true" />
        </a>
      </header>

      <main>
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero__texture" aria-hidden="true" />
          <div className="hero__left">
            <div className="eyebrow">
              <span /> राखी की ख़ुशबू, दिल की बात
            </div>
            <h1 id="hero-title">
              नाम जोड़िए,
              <br />
              <em>रिश्ता</em> रोशन कीजिए।
            </h1>
            <p className="hero__intro">
              एक छोटी-सी निजी शुभकामना बनाइए — स्नेह से भरी, खूबसूरती से सजी और
              तुरंत साझा करने के लिए तैयार।
            </p>
            <div className="hero__proof" aria-label="शुभकामना बनाने के चरण">
              <span>
                <b>01</b> नाम लिखें
              </span>
              <i />
              <span>
                <b>02</b> कार्ड सजाएँ
              </span>
              <i />
              <span>
                <b>03</b> प्यार भेजें
              </span>
            </div>
          </div>

          <div className="hero__right" aria-hidden="true">
            <img src="/manus-storage/raksha-hero-web_ca1d7b6d.webp" alt="" />
            <img
              className="hero__medallion"
              src="/manus-storage/rakhi-medallion-web_d735780b.webp"
              alt=""
            />
            <div className="hero__note">
              बनी रहे
              <br />
              <strong>प्यार की डोर</strong>
            </div>
          </div>

          <form className="personalizer" onSubmit={createWish}>
            <div className="personalizer__labels">
              <label htmlFor="creator">आपका नाम क्या है?</label>
              <span>भेजने वाला</span>
            </div>
            <div className="personalizer__field">
              <HeartHandshake size={20} aria-hidden="true" />
              <input
                ref={inputRef}
                id="creator"
                value={name}
                onChange={event => setName(event.target.value)}
                placeholder="यहाँ अपना नाम लिखें"
                maxLength={40}
                autoComplete="name"
                aria-describedby="name-help"
              />
              <button type="submit">
                शुभकामना बनाएँ <Sparkles size={17} aria-hidden="true" />
              </button>
            </div>
            <p id="name-help">Hindi या English, दोनों में नाम लिख सकते हैं।</p>
            <div className="personalizer__recipient">
              <label htmlFor="recipient">
                किसके लिए? <small>(वैकल्पिक)</small>
              </label>
              <input
                id="recipient"
                value={customization.recipient}
                onChange={event =>
                  updateCustomization({ recipient: event.target.value })
                }
                placeholder="भाई, बहन या किसी खास का नाम"
                maxLength={40}
                autoComplete="off"
              />
            </div>
          </form>

          <section className="customizer" aria-labelledby="customizer-title">
            <div className="customizer__heading">
              <div>
                <p className="section-tag">कार्ड सजाइए</p>
                <h2 id="customizer-title">अपनी पसंद का रंग और अंदाज़ चुनें।</h2>
              </div>
              <span className="customizer__stamp">04</span>
            </div>
            <fieldset>
              <legend>कार्ड का रंग</legend>
              <div className="theme-carousel" aria-label="कार्ड थीम ब्राउज़र">
                <button
                  className="theme-carousel__arrow"
                  type="button"
                  aria-label="पिछली थीम"
                  onClick={() => browseThemes(-1)}
                >
                  <ChevronLeft size={16} aria-hidden="true" />
                </button>
                <div
                  className="theme-grid"
                  role="group"
                  aria-label="दिखाई जा रही थीम"
                >
                  {visibleThemes.map(option => (
                    <button
                      key={option.id}
                      className={`theme-option${customization.theme === option.id ? " is-selected" : ""}`}
                      type="button"
                      aria-pressed={customization.theme === option.id}
                      onClick={() => updateCustomization({ theme: option.id })}
                    >
                      <span
                        className="theme-option__swatch"
                        style={{
                          background: `linear-gradient(135deg, ${option.colors[0]} 0 50%, ${option.colors[1]} 50% 100%)`,
                        }}
                      />
                      <span>
                        <strong>{option.label}</strong>
                        <small>{option.caption}</small>
                      </span>
                    </button>
                  ))}
                </div>
                <button
                  className="theme-carousel__arrow"
                  type="button"
                  aria-label="अगली थीम"
                  onClick={() => browseThemes(1)}
                >
                  <ChevronRight size={16} aria-hidden="true" />
                </button>
              </div>
            </fieldset>
            <fieldset>
              <legend>शुभकामना का अंदाज़</legend>
              <div className="tone-list">
                {WISH_TONES.map(option => (
                  <button
                    key={option.id}
                    className={`tone-option${customization.tone === option.id ? " is-selected" : ""}`}
                    type="button"
                    aria-pressed={customization.tone === option.id}
                    onClick={() => updateCustomization({ tone: option.id })}
                  >
                    <strong>{option.label}</strong>
                    <small>{option.caption}</small>
                  </button>
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend>रिश्ता चुनें</legend>
              <div className="relationship-grid">
                {RELATIONSHIPS.map(option => (
                  <button
                    key={option.id}
                    className={`relationship-option${customization.relationship === option.id ? " is-selected" : ""}`}
                    type="button"
                    aria-pressed={customization.relationship === option.id}
                    onClick={() =>
                      updateCustomization({ relationship: option.id })
                    }
                  >
                    <strong>{option.localLabel}</strong>
                    <small>{option.label}</small>
                  </button>
                ))}
              </div>
            </fieldset>
            <label className="pack-select">
              <span>भाषा और क्षेत्र</span>
              <select
                value={customization.pack}
                onChange={event =>
                  updateCustomization({
                    pack: event.target.value as WishCustomization["pack"],
                  })
                }
              >
                {MESSAGE_PACKS.map(option => (
                  <option key={option.id} value={option.id}>
                    {option.label} — {option.caption}
                  </option>
                ))}
              </select>
            </label>
            <label className="customizer__note">
              <span>
                अपनी एक पंक्ति जोड़ें <small>(वैकल्पिक)</small>
              </span>
              <textarea
                value={customization.note}
                maxLength={140}
                rows={2}
                placeholder="जैसे — इस बार मिठाई मेरी तरफ़ से!"
                onChange={event =>
                  updateCustomization({ note: event.target.value })
                }
              />
              <small>{customization.note.length}/140</small>
            </label>
          </section>
        </section>

        <section
          className="keepsake"
          id="your-wish"
          aria-labelledby="keepsake-title"
        >
          <div className="keepsake__pattern" aria-hidden="true" />
          <div className="keepsake__intro">
            <p className="section-tag">आपके नाम की शुभकामना</p>
            <h2 id="keepsake-title">
              यह कार्ड अब
              <br />
              <em>{creator || "आपके"}</em> नाम का है।
            </h2>
            <p>
              इसे किसी भी जगह साझा कीजिए, या अपने पास एक सुंदर याद की तरह सहेज
              लीजिए।
            </p>
            <div className="keepsake__tiny-note">
              <span>✦</span> हर नाम के साथ बनता है अलग लिंक
            </div>
          </div>

          <div className="card-stage">
            <div className="card-stage__glow" aria-hidden="true" />
            <GreetingCard
              ref={cardRef}
              creator={creator}
              recipient={customization.recipient}
              customization={customization}
            />
          </div>

          <div className="share-panel" aria-label="शुभकामना साझा करें">
            <p>प्यार भेजने का समय</p>
            <div className="share-panel__primary">
              <a
                className="share-btn share-btn--whatsapp"
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle size={20} aria-hidden="true" /> WhatsApp
              </a>
              <button
                className="share-btn share-btn--download"
                type="button"
                onClick={downloadCard}
                disabled={isDownloading}
                aria-busy={isDownloading}
              >
                <Download size={19} aria-hidden="true" />{" "}
                {isDownloading ? "तैयार हो रहा है..." : "कार्ड डाउनलोड करें"}
              </button>
            </div>
            <div className="share-panel__secondary">
              <button type="button" onClick={copyLink}>
                {linkCopied ? (
                  <Check size={17} aria-hidden="true" />
                ) : (
                  <Copy size={17} aria-hidden="true" />
                )}
                {linkCopied ? "लिंक कॉपी हुआ" : "लिंक कॉपी करें"}
              </button>
              <button type="button" onClick={nativeShare}>
                <Share2 size={17} aria-hidden="true" /> और साझा करें
              </button>
            </div>
            <div className="share-panel__link">
              <Link2 size={15} aria-hidden="true" />
              <span>
                {creator
                  ? "आपके नाम का निजी लिंक तैयार है"
                  : "नाम जोड़कर निजी लिंक पाएँ"}
              </span>
            </div>
          </div>
        </section>

        <section className="ritual" aria-labelledby="ritual-title">
          <div className="ritual__symbol" aria-hidden="true">
            <span>∞</span>
          </div>
          <div>
            <p className="section-tag">छोटी-सी रस्म, हमेशा का प्यार</p>
            <h2 id="ritual-title">
              राखी केवल धागा नहीं,
              <br />
              एक वादा है।
            </h2>
          </div>
          <p className="ritual__copy">
            साथ निभाने का, दुआओं में याद रखने का, और हर दूरी को प्यार से छोटा कर
            देने का।
          </p>
          <button className="ritual__cta" type="button" onClick={startFresh}>
            अपनी शुभकामना बनाएँ <ArrowDown size={17} aria-hidden="true" />
          </button>
        </section>
      </main>

      <footer className="site-footer">
        <span className="footer-brand">
          <img
            src="/manus-storage/rakhi-mark-web_ea9b9557.webp"
            alt=""
            aria-hidden="true"
          />
          रिश्तों की डोर
        </span>
        <p>स्नेह से बनी एक छोटी-सी राखी की याद</p>
        <span>रक्षा बंधन 2026</span>
      </footer>
    </div>
  );
}
