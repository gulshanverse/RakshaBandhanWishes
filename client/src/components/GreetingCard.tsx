/**
 * Gota & Gulal design reminder: this keepsake card uses ivory paper, raksha-red
 * sentiment, and crafted Indian ornament. It should feel like a gift, not a UI panel.
 */
import { forwardRef } from "react";
import { HeartHandshake, Sparkles } from "lucide-react";

type GreetingCardProps = {
  recipient: string;
};

const GreetingCard = forwardRef<HTMLDivElement, GreetingCardProps>(
  ({ recipient }, ref) => {
    const name = recipient || "मेरे प्यारे भाई / बहन";

    return (
      <article
        ref={ref}
        className="greeting-card"
        aria-label={`रक्षा बंधन की शुभकामना ${name} के लिए`}
      >
        <img
          className="greeting-card__art"
          src="/manus-storage/raksha-card-art-v2_dfefd145.jpg"
          alt=""
          aria-hidden="true"
          crossOrigin="anonymous"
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
          <p className="greeting-card__dear">प्रिय</p>
          <h2>{name}</h2>
          <p className="greeting-card__wish">
            इस रक्षाबंधन, आपका साथ मेरे जीवन की सबसे सुंदर डोर बना रहे। हर खुशी
            में मुस्कान और हर राह में भरोसा बना रहे।
          </p>
          <div className="greeting-card__seal" aria-hidden="true">
            <img src="/manus-storage/rakhi-mark-v2_0876d668.png" alt="" />
            <span>
              स्नेह की
              <br />
              डोर
            </span>
          </div>
          <p className="greeting-card__signoff">
            रक्षा बंधन की हार्दिक शुभकामनाएँ
          </p>
          <p className="greeting-card__from">दिल से, आपके अपने</p>
        </div>
      </article>
    );
  }
);

GreetingCard.displayName = "GreetingCard";

export default GreetingCard;
