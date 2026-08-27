/**
 * Gota & Gulal design reminder: asymmetrical Indian-craft editorial layout;
 * ivory invitation stock, vermilion emotion, marigold ornament and gentle tactile motion.
 */
import { useEffect, useRef, useState } from "react";
import { toPng } from "html-to-image";
import {
  ArrowDown,
  Check,
  Copy,
  Download,
  HeartHandshake,
  Link2,
  MessageCircle,
  Share2,
  Sparkles,
} from "lucide-react";
import { toast } from "sonner";
import GreetingCard from "@/components/GreetingCard";

const DEFAULT_RECIPIENT = "मेरे प्यारे भाई / बहन";

function getRecipientFromUrl() {
  const value = new URLSearchParams(window.location.search).get("to")?.trim();
  return value ? value.slice(0, 48) : "";
}

function createWishUrl(name: string) {
  const url = new URL(window.location.href);
  url.search = "";
  url.searchParams.set("to", name);
  return url.toString();
}

function shareCaption(name: string, url: string) {
  const recipient = name || DEFAULT_RECIPIENT;
  return `प्रिय ${recipient},\n\nआपके लिए एक छोटी-सी राखी की शुभकामना।\nरक्षा बंधन की हार्दिक शुभकामनाएँ!\n\n${url}`;
}

export default function Home() {
  const cardRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [initialRecipient] = useState(getRecipientFromUrl);
  const [name, setName] = useState(initialRecipient);
  const [recipient, setRecipient] = useState(initialRecipient);
  const [linkCopied, setLinkCopied] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  const currentLink = recipient
    ? createWishUrl(recipient)
    : window.location.href;

  useEffect(() => {
    if (initialRecipient) {
      window.setTimeout(() => {
        document
          .getElementById("your-wish")
          ?.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 160);
    }
  }, [initialRecipient]);

  const createWish = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleanName = name.trim().slice(0, 48);

    if (!cleanName) {
      toast.error("पहले नाम लिखिए — फिर हम आपकी शुभकामना सजाएँगे।");
      inputRef.current?.focus();
      return;
    }

    setRecipient(cleanName);
    const url = createWishUrl(cleanName);
    window.history.replaceState({}, "", url);
    window.setTimeout(() => {
      document
        .getElementById("your-wish")
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 80);
  };

  const copyLink = async () => {
    const url = recipient ? createWishUrl(recipient) : window.location.href;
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
    const url = recipient ? createWishUrl(recipient) : window.location.href;
    const text = shareCaption(recipient, url);
    if (navigator.share) {
      try {
        await navigator.share({ title: "रक्षा बंधन की शुभकामना", text, url });
      } catch (error) {
        if ((error as DOMException).name !== "AbortError") copyLink();
      }
    } else {
      copyLink();
    }
  };

  const downloadCard = async () => {
    if (!cardRef.current) return;
    setIsDownloading(true);
    try {
      const dataUrl = await toPng(cardRef.current, {
        cacheBust: true,
        pixelRatio: 3,
        backgroundColor: "#fff9eb",
      });
      const link = document.createElement("a");
      link.download = `raksha-bandhan-${(recipient || "wishes").replace(/[\\/:*?"<>|]+/g, "-").replace(/\s+/g, "-")}.png`;
      link.href = dataUrl;
      link.click();
      toast.success("आपकी ग्रीटिंग कार्ड तैयार है।");
    } catch {
      toast.error("कार्ड अभी डाउनलोड नहीं हो पाया। कृपया दोबारा कोशिश करें।");
    } finally {
      setIsDownloading(false);
    }
  };

  const startFresh = () => {
    setName("");
    setRecipient("");
    window.history.replaceState({}, "", window.location.pathname);
    window.setTimeout(() => inputRef.current?.focus(), 100);
  };

  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(shareCaption(recipient, currentLink))}`;

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="brand" href="/" aria-label="Raksha Bandhan Wishes होम">
          <img
            src="/manus-storage/rakhi-mark-v2_0876d668.png"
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
            <img src="/manus-storage/raksha-hero_fcb85d1f.jpg" alt="" />
            <img
              className="hero__medallion"
              src="/manus-storage/rakhi-medallion-v2_8d271a75.png"
              alt=""
            />
            <div className="hero__note">
              बनी रहे
              <br />
              <strong>प्यार की डोर</strong>
            </div>
          </div>

          <form className="personalizer" onSubmit={createWish}>
            <label htmlFor="recipient">किसके लिए यह शुभकामना है?</label>
            <div className="personalizer__field">
              <HeartHandshake size={20} aria-hidden="true" />
              <input
                ref={inputRef}
                id="recipient"
                value={name}
                onChange={event => setName(event.target.value)}
                placeholder="यहाँ नाम लिखें"
                maxLength={48}
                autoComplete="name"
                aria-describedby="name-help"
              />
              <button type="submit">
                शुभकामना बनाएँ <Sparkles size={17} aria-hidden="true" />
              </button>
            </div>
            <p id="name-help">Hindi या English, दोनों में नाम लिख सकते हैं।</p>
          </form>
        </section>

        <section
          className="keepsake"
          id="your-wish"
          aria-labelledby="keepsake-title"
        >
          <div className="keepsake__pattern" aria-hidden="true" />
          <div className="keepsake__intro">
            <p className="section-tag">आपकी निजी शुभकामना</p>
            <h2 id="keepsake-title">
              यह कार्ड अब
              <br />
              <em>{recipient || "आपके"}</em> नाम का है।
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
            <GreetingCard ref={cardRef} recipient={recipient} />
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
                {recipient
                  ? "आपके नाम का लिंक तैयार है"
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
            src="/manus-storage/rakhi-mark-v2_0876d668.png"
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
