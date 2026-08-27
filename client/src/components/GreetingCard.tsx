/**
 * Gota & Gulal design reminder: this keepsake card uses ivory paper, raksha-red
 * sentiment, and crafted Indian ornament. It should feel like a gift, not a UI panel.
 */
import { forwardRef } from "react";
import { HeartHandshake, Sparkles } from "lucide-react";

type GreetingCardProps = {
  creator: string;
};

const GreetingCard = forwardRef<HTMLDivElement, GreetingCardProps>(
  ({ creator }, ref) => {
    const name = creator || "मेरे प्यारे भाई / बहन";
    const isLongName = name.length > 28;

    return (
      <article
        ref={ref}
        className={`greeting-card${isLongName ? " is-long-name" : ""}`}
        aria-label={`${name} की ओर से रक्षा बंधन की शुभकामना`}
      >
        <img
          className="greeting-card__art"
          src="/manus-storage/raksha-card-web_999ddaa3.webp"
          alt=""
          aria-hidden="true"
          data-export-exclude="true"
        />
        <div className="greeting-card__wash" />
        <div className="greeting-card__frame" />
        <div className="greeting-card__ribbon" aria-hidden="true">
          <span />
          <HeartHandshake size={18} strokeWidth={1.8} />
          <span />
        </div>
        <div className="greeting-card__content">
          <p className="greeting-card__kicker">
            <Sparkles size={13} aria-hidden="true" /> रक्षा बंधन 2026
          </p>
          <p className="greeting-card__dear">प्यार भरी शुभकामना</p>
          <h2>{name}</h2>
          <p className="greeting-card__wish">
            इस रक्षाबंधन, आपका साथ मेरे जीवन की सबसे सुंदर डोर बना रहे। हर खुशी
            में मुस्कान और हर राह में भरोसा बना रहे।
          </p>
          <div className="greeting-card__seal" aria-hidden="true">
            <img
              src="/manus-storage/rakhi-mark-web_ea9b9557.webp"
              alt=""
              data-export-exclude="true"
            />
            <span>
              स्नेह की
              <br />
              डोर
            </span>
          </div>
          <p className="greeting-card__signoff">
            रक्षा बंधन की हार्दिक शुभकामनाएँ
          </p>
          <p className="greeting-card__from">
            — {creator || "दिल से, आपके अपने"}
          </p>
        </div>
      </article>
    );
  }
);

GreetingCard.displayName = "GreetingCard";

export default GreetingCard;
