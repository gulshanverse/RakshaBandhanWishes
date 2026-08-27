/** Gota & Gulal design reminder: an unavailable wish still feels like a warm, crafted invitation back into the celebration. */
import { ArrowRight, Sparkles } from "lucide-react";
import { useLocation } from "wouter";

export default function NotFound() {
  const [, setLocation] = useLocation();

  return (
    <main className="wish-unavailable">
      <div className="wish-unavailable__card">
        <img
          className="wish-unavailable__mark"
          src="/manus-storage/rakhi-mark-web_ea9b9557.webp"
          alt=""
          aria-hidden="true"
        />
        <p className="section-tag">रिश्तों की डोर</p>
        <h1>यह शुभकामना उपलब्ध नहीं है।</h1>
        <p>
          हो सकता है कि लिंक अधूरा हो या नाम सही तरह से साझा न हुआ हो। अपनी नई
          शुभकामना बनाने में बस एक पल लगेगा।
        </p>
        <button type="button" onClick={() => setLocation("/")}>
          <Sparkles size={18} aria-hidden="true" /> अपनी शुभकामना बनाएँ
          <ArrowRight size={18} aria-hidden="true" />
        </button>
      </div>
    </main>
  );
}
